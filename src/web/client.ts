import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { XApiError, OperationNotFoundError } from '../errors.js';
import type { WebOperation, WebOperationSet, WebSession } from './types.js';

export const WEB_API = 'https://x.com/i/api';

export interface XWebClientOptions {
  session: WebSession | string;
  operations: WebOperationSet | string;
  fetch?: typeof fetch;
  /**
   * Extra attempts for mutating (POST) operations that X rejects with 226
   * "This request looks like it might be automated". That rejection is
   * intermittent (the same request succeeds seconds later), so it is retried
   * with growing backoff (5s, 10s, 20s, ...). Default 3, i.e. up to 4 attempts.
   */
  retries?: number;
  /** Base delay in ms for the 226 retry backoff (doubles per attempt). Default 5000. */
  retryBaseDelayMs?: number;
  /**
   * Invoked when a mutating call is rejected with 344 "daily limit". That
   * limit is per-session, so re-logging in clears it: the callback should
   * obtain a fresh session (e.g. run a browser login script that rewrites the
   * session file). If the session was loaded from a file path the client
   * reloads that file automatically afterwards; alternatively the callback
   * may return a `WebSession` object to use directly. Without this hook a
   * 344 is thrown as-is.
   */
  relogin?: () => Promise<WebSession | void> | WebSession | void;
  /**
   * Wait this long (ms) before a re-login; the wait doubles after each
   * re-login that is itself rejected with 344 (60s, 120s, 240s). Hitting the
   * 344 limit puts a cooldown on the account itself: fresh sessions created
   * for several minutes after the 344 are also rejected (observed 2026-12-08/09:
   * sessions at +1.5/+3/+4 min were 344, one at +5 min posted fine). Default 60000.
   */
  reloginDelayMs?: number;
  /**
   * Delay between CreateTweet attempts that X silently rejected (200 + empty
   * `tweet_results`). A fresh session rejects its first 1-4 calls while it
   * warms up; an exhausted session rejects every call, which is how the
   * per-session limit often presents itself instead of an explicit 344.
   * After 5 consecutive silent rejections the client re-logs in (if a
   * `relogin` hook is set) and retries. Default 3000.
   */
  silentRetryDelayMs?: number;
}

/** True if `v` contains at least one non-null, non-object leaf (i.e. real data, not `{}` / `{a:{}}` / `{a:null}`). */
const hasValue = (v: unknown): boolean =>
  v !== null && v !== undefined && (typeof v !== 'object' || Object.values(v as object).some(hasValue));

const load = <T>(v: T | string): T => (typeof v === 'string' ? (JSON.parse(readFileSync(v, 'utf8')) as T) : v);

/** True when a GraphQL response (or error body) carries a 226 "automated" or 344 "daily limit" authorization error. */
const hasErrorCode = (body: unknown, code: number): boolean =>
  !!body && typeof body === 'object' && ((body as { errors?: { code?: number }[] }).errors?.some(e => e.code === code) ?? false);
const is226 = (body: unknown): boolean => hasErrorCode(body, 226);
const is344 = (body: unknown): boolean => hasErrorCode(body, 344);

/**
 * Client for the x.com web app's private API, authenticated with your own
 * browser session (see `captureWebSession`). Like the real web app, it sends
 * a fresh random `x-client-transaction-id` (base64 of 70 random bytes, like
 * the real web app) with every request.
 */
export class XWebClient {
  readonly session: WebSession;
  readonly ops: WebOperationSet;
  private readonly fetchImpl: typeof fetch;
  private readonly retries: number;
  private readonly retryBaseDelayMs: number;
  private readonly relogin?: () => Promise<WebSession | void> | WebSession | void;
  private readonly reloginDelayMs: number;
  private readonly silentRetryDelayMs: number;
  private readonly sessionPath?: string;

  constructor(opts: XWebClientOptions) {
    this.session = load(opts.session);
    this.ops = load(opts.operations);
    this.fetchImpl = opts.fetch ?? fetch;
    this.retries = opts.retries ?? 3;
    this.retryBaseDelayMs = opts.retryBaseDelayMs ?? 5000;
    this.relogin = opts.relogin;
    this.reloginDelayMs = opts.reloginDelayMs ?? 60000;
    this.silentRetryDelayMs = opts.silentRetryDelayMs ?? 3000;
    this.sessionPath = typeof opts.session === 'string' ? opts.session : undefined;
  }

  /** Re-read the session file after a re-login rewrote it. */
  private reloadSession() {
    if (this.sessionPath) Object.assign(this.session, load(this.sessionPath));
  }

  headers(): Record<string, string> {
    const s = this.session;
    return {
      authorization: `Bearer ${s.bearerToken}`,
      cookie: s.cookieHeader,
      'x-csrf-token': s.ct0,
      'x-twitter-auth-type': 'OAuth2Session',
      'x-twitter-active-user': 'yes',
      'x-twitter-client-language': s.language ?? 'ja',
      'user-agent': s.userAgent,
      'content-type': 'application/json',
      accept: '*/*',
      origin: 'https://x.com',
      referer: 'https://x.com/',
      // Per-request anti-bot header: the web app sends a fresh base64 of 70
      // random bytes (94 chars) with every request. Mutating requests like
      // CreateTweet are silently rejected (200 + empty `tweet_results`) if
      // this is not in the same format.
      'x-client-transaction-id': randomBytes(70).toString('base64'),
    };
  }

  private async send<T>(url: URL, init: RequestInit): Promise<T> {
    const res = await this.fetchImpl(url, { ...init, headers: { ...this.headers(), ...(init.headers as Record<string, string>) } });
    const text = await res.text();
    let data: unknown = text;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      /* non-JSON */
    }
    if (!res.ok) {
      // X answers 404 with an empty body for some unknown/mismatched GraphQL endpoints.
      const hint =
        res.status === 404 && url.pathname.includes('/graphql/') && (!text || text === '{}')
          ? ' (empty 404: the endpoint or its request shape may have changed, or it requires a header the real client sends)'
          : '';
      throw new XApiError(`${init.method ?? 'GET'} ${url.pathname} -> HTTP ${res.status}${hint}`, res.status, data);
    }
    return data as T;
  }

  operation(name: string): WebOperation {
    const op = this.ops.operations[name];
    if (!op) throw new OperationNotFoundError(name);
    return op;
  }

  /** features/fieldToggles for an op: what the browser actually sent, else known values (missing -> false). */
  private extras(op: WebOperation) {
    const seen = this.ops.observed[op.name];
    const features =
      seen?.features ??
      (op.featureSwitches.length ? Object.fromEntries(op.featureSwitches.map(f => [f, this.ops.featureValues[f] ?? false])) : undefined);
    const fieldToggles =
      seen?.fieldToggles ?? (op.fieldToggles.length ? Object.fromEntries(op.fieldToggles.map(f => [f, false])) : undefined);
    return { features, fieldToggles };
  }

  async graphql<T = any>(name: string, variables: Record<string, unknown> = {}): Promise<T> {
    const op = this.operation(name);
    const { features, fieldToggles } = this.extras(op);
    // Prefer the exact URL/method/keys observed in real browser traffic; fall back to the classic layout.
    const req = op.request ?? {
      method: op.kind === 'query' ? 'GET' : 'POST',
      url: `${WEB_API}/graphql/${op.queryId}/${op.name}`,
      keys: op.kind === 'query' ? ['variables', 'features', 'fieldToggles'] : ['variables', 'features', 'fieldToggles', 'queryId'],
    };
    const url = new URL(req.url);
    const vars = Object.fromEntries(Object.entries(variables).filter(([, v]) => v !== undefined));
    const values: Record<string, unknown> = { variables: vars, features, fieldToggles, queryId: op.queryId, id: op.queryId, operationName: op.name };
    const pick = (keys: string[]) => Object.fromEntries(keys.filter(k => values[k] !== undefined).map(k => [k, values[k]]));
    type Res = { data?: T; errors?: { message: string; code?: number }[] };
    // POST bodies always carry features/fieldToggles (X answers an empty 404 when the keys are
    // missing, even if empty) and queryId, like the web app's own POSTs.
    const doPost = (keys: string[]) => {
      values.features ??= {};
      values.fieldToggles ??= {};
      return this.send<Res>(new URL(req.url), { method: 'POST', body: JSON.stringify(pick(keys)) });
    };
    let res!: Res;
    if (req.method === 'GET') {
      for (const [k, v] of Object.entries(pick(req.keys))) url.searchParams.set(k, typeof v === 'string' ? v : JSON.stringify(v));
      try {
        res = await this.send(url, { method: 'GET' });
      } catch (e) {
        // Some queries (e.g. SearchTimeline) answer an empty 404 to GET; the web app sends them as POST.
        // Retry only when no real request shape was observed: an observed GET that 404s is a genuine failure.
        const emptyNotFound = e instanceof XApiError && e.status === 404 && (e.body === null || e.body === undefined || e.body === '');
        if (emptyNotFound && !op.request) res = await doPost(['variables', 'features', 'fieldToggles', 'queryId']);
        else throw e;
      }
    } else {
      // Mutating calls can be rejected with 226 "This request looks like it
      // might be automated" (intermittent: the identical request succeeds
      // seconds later, observed 2026-12-08) or 344 "daily limit"
      // (per-session: re-logging in clears it, observed 2026-12-08 — but a
      // fresh session created immediately after the 344 is rejected too, so
      // wait a bit before re-logging in). Retry 226 with growing backoff;
      // hand 344 to the optional `relogin` hook.
      let relogins = 0;
      for (let attempt = 0; ; attempt++) {
        const exhausted = attempt >= this.retries;
        let body: unknown;
        let thrown: XApiError | undefined;
        try {
          res = await doPost(req.keys);
          body = res;
        } catch (e) {
          if (!(e instanceof XApiError) || (!is226(e.body) && !is344(e.body))) throw e;
          thrown = e;
          body = e.body;
        }
        if (!is226(body) && !is344(body)) break;
        if (is344(body)) {
          if (!this.relogin || relogins >= 3)
            throw thrown ?? new XApiError('344 daily limit (pass a `relogin` hook to re-login automatically)', 200, body);
          relogins++;
          const delay = this.reloginDelayMs * 2 ** (relogins - 1); // 60s, 120s, 240s
          console.error(`[XWebClient] 344 daily limit: re-login ${relogins}/3 in ${delay}ms`);
          await new Promise(r => setTimeout(r, delay));
          const fresh = await this.relogin();
          if (fresh) Object.assign(this.session, fresh);
          else this.reloadSession();
          continue;
        }
        if (exhausted) break;
        await new Promise(r => setTimeout(r, this.retryBaseDelayMs * 2 ** attempt));
      }
    }
    // X often answers 200 with `errors` and an empty `data` (e.g. a rejected post), so treat that as a failure too.
    if (res.errors?.length && !hasValue(res.data)) throw new XApiError(res.errors.map(e => `${e.code ?? ''} ${e.message}`.trim()).join('; '), 200, res);
    return res.data as T;
  }

  /** REST v1.1 / v2 under x.com/i/api. `form` is sent as x-www-form-urlencoded. */
  rest<T = any>(path: string, opts: { method?: 'GET' | 'POST'; query?: Record<string, string>; form?: Record<string, string> } = {}): Promise<T> {
    const url = new URL(WEB_API + (path.startsWith('/') ? path : '/' + path));
    for (const [k, v] of Object.entries(opts.query ?? {})) url.searchParams.set(k, v);
    return this.send<T>(url, {
      method: opts.method ?? (opts.form ? 'POST' : 'GET'),
      ...(opts.form ? { body: new URLSearchParams(opts.form).toString(), headers: { 'content-type': 'application/x-www-form-urlencoded' } } : {}),
    });
  }

  // ---- read ---------------------------------------------------------------

  /** The logged-in account (`/1.1/account/settings.json` returns 404 for web sessions now). */
  me() {
    return this.graphql('Viewer', { withCommunitiesMemberships: true });
  }
  /** Own numeric user id: from the twid cookie, else looked up via `Viewer` and cached on the session. */
  async ownUserId(): Promise<string> {
    if (!this.session.userId) {
      const v = await this.me();
      const id = v?.viewer?.user_results?.result?.rest_id;
      if (!id) throw new Error('Could not resolve own user id from Viewer');
      this.session.userId = id;
    }
    return this.session.userId!;
  }
  userByScreenName(screenName: string) {
    return this.graphql('UserByScreenName', { screen_name: screenName });
  }
  userById(userId: string) {
    return this.graphql('UserByRestId', { userId });
  }
  userTweets(userId: string, count = 20, cursor?: string) {
    return this.graphql('UserTweets', { userId, count, cursor, includePromotedContent: false, withVoice: true });
  }
  /** Defaults to your own likes. Likes are private on X: other users' ids return an empty timeline. */
  async userLikes(userId?: string, count = 20, cursor?: string) {
    return this.graphql('Likes', { userId: userId ?? (await this.ownUserId()), count, cursor, includePromotedContent: false, withVoice: true });
  }
  followers(userId: string, count = 20, cursor?: string) {
    // The current web app fetches the followers tab via BlueVerifiedFollowers; the old
    // Followers queryId answers an empty 404. Same response shape (user.followers timeline).
    if (this.ops.operations['BlueVerifiedFollowers']) {
      return this.graphql('BlueVerifiedFollowers', { userId, count, cursor, includePromotedContent: false, withGrokTranslatedBio: true });
    }
    return this.graphql('Followers', { userId, count, cursor, includePromotedContent: false });
  }
  following(userId: string, count = 20, cursor?: string) {
    return this.graphql('Following', { userId, count, cursor, includePromotedContent: false });
  }
  tweetDetail(tweetId: string, cursor?: string) {
    // withBirdwatchNotes is now a required variable (422 GRAPHQL_VALIDATION_FAILED without it).
    return this.graphql('TweetDetail', { focalTweetId: tweetId, cursor, with_rux_injections: false, includePromotedContent: false, withVoice: true, withBirdwatchNotes: false });
  }
  /**
   * The tweet with `tweetId`, extracted from the TweetDetail timeline
   * response, or `undefined` if it no longer exists (deleted tweets answer
   * with an empty timeline).
   */
  async getTweet(tweetId: string): Promise<{ id: string; text: string; authorId: string; author: string; createdAt: string; raw: any } | undefined> {
    const d = await this.graphql('TweetDetail', { focalTweetId: tweetId, with_rux_injections: false, includePromotedContent: false, withVoice: true, withBirdwatchNotes: false });
    // The tweet sits in the timeline entries (instructions[].entries[].content.itemContent),
    // not at the top level; a thread contains several, so pick the focal one by id.
    const entries = d?.threaded_conversation_with_injections_v2?.instructions?.flatMap((i: any) => i.entries ?? []) ?? [];
    const r = entries.map((e: any) => e?.content?.itemContent?.tweet_results?.result).find((t: any) => t?.rest_id === tweetId);
    if (!r) return undefined;
    return {
      id: r.rest_id,
      text: r.legacy?.full_text ?? '',
      authorId: r.legacy?.user_id_str ?? '',
      author: r.core?.user_results?.result?.core?.screen_name ?? r.legacy?.user_id_str ?? '',
      createdAt: r.legacy?.created_at ?? '',
      raw: r,
    };
  }
  likers(tweetId: string, count = 20, cursor?: string) {
    return this.graphql('Favoriters', { tweetId, count, cursor, includePromotedContent: false });
  }
  retweeters(tweetId: string, count = 20, cursor?: string) {
    return this.graphql('Retweeters', { tweetId, count, cursor, includePromotedContent: false });
  }
  homeTimeline(count = 20, cursor?: string) {
    return this.graphql('HomeTimeline', { count, cursor, includePromotedContent: false, latestControlAvailable: true });
  }
  latestTimeline(count = 20, cursor?: string) {
    return this.graphql('HomeLatestTimeline', { count, cursor, includePromotedContent: false, latestControlAvailable: true });
  }
  search(rawQuery: string, opts: { product?: 'Top' | 'Latest' | 'People' | 'Media'; count?: number; cursor?: string } = {}) {
    return this.graphql('SearchTimeline', { rawQuery, count: opts.count ?? 20, cursor: opts.cursor, querySource: 'typed_query', product: opts.product ?? 'Latest' });
  }
  bookmarks(count = 20, cursor?: string) {
    return this.graphql('Bookmarks', { count, cursor, includePromotedContent: false });
  }

  // ---- write --------------------------------------------------------------

  /**
   * Posts a tweet and returns its id. X silently rejects (200 + empty
   * `tweet_results`) the first 1-4 CreateTweet calls of a fresh session
   * while it warms up, and *every* call of an exhausted one — that is how
   * the per-session limit often presents itself instead of an explicit 344.
   * So: retry up to 5 times; if the rejections persist, re-login once (via
   * the `relogin` hook, after `reloginDelayMs`) and retry. Throws if X
   * accepted the request but created nothing.
   */
  async tweet(text: string, opts: { replyTo?: string; quoteUrl?: string } = {}): Promise<{ id: string; raw: any }> {
    const variables = {
      tweet_text: text,
      dark_request: false,
      media: { media_entities: [], possibly_sensitive: false },
      semantic_annotation_ids: [],
      ...(opts.replyTo ? { reply: { in_reply_to_tweet_id: opts.replyTo, exclude_reply_user_ids: [] } } : {}),
      ...(opts.quoteUrl ? { attachment_url: opts.quoteUrl } : {}),
    };
    let last: XApiError | undefined;
    for (let relogins = 0; ; relogins++) {
      for (let t = 0; t < 5; t++) {
        const raw = await this.graphql('CreateTweet', variables); // 226/344 are handled inside graphql()
        const id = raw?.create_tweet?.tweet_results?.result?.rest_id ?? raw?.notetweet_create?.tweet_results?.result?.rest_id;
        if (id) return { id, raw };
        last = new XApiError('CreateTweet returned no tweet (the post was not created)', 200, raw);
        if (t < 4) await new Promise(r => setTimeout(r, this.silentRetryDelayMs));
      }
      // 5 silent rejections in a row: the session is exhausted, not warming up.
      if (!this.relogin || relogins >= 1) throw last!;
      console.error('[XWebClient] CreateTweet silently rejected 5x: re-logging in');
      await new Promise(r => setTimeout(r, this.reloginDelayMs));
      const fresh = await this.relogin();
      if (fresh) Object.assign(this.session, fresh);
      else this.reloadSession();
    }
  }
  deleteTweet(tweetId: string) {
    return this.graphql('DeleteTweet', { tweet_id: tweetId, dark_request: false });
  }
  like(tweetId: string) {
    return this.graphql('FavoriteTweet', { tweet_id: tweetId });
  }
  unlike(tweetId: string) {
    return this.graphql('UnfavoriteTweet', { tweet_id: tweetId, dark_request: false });
  }
  retweet(tweetId: string) {
    return this.graphql('CreateRetweet', { tweet_id: tweetId, dark_request: false });
  }
  unretweet(tweetId: string) {
    return this.graphql('DeleteRetweet', { source_tweet_id: tweetId, dark_request: false });
  }
  bookmark(tweetId: string) {
    return this.graphql('CreateBookmark', { tweet_id: tweetId });
  }
  unbookmark(tweetId: string) {
    return this.graphql('DeleteBookmark', { tweet_id: tweetId });
  }
  follow(userId: string) {
    return this.rest('/1.1/friendships/create.json', { form: { user_id: userId, include_profile_interstitial_type: '1', skip_status: 'true' } });
  }
  unfollow(userId: string) {
    return this.rest('/1.1/friendships/destroy.json', { form: { user_id: userId, include_profile_interstitial_type: '1', skip_status: 'true' } });
  }
}
