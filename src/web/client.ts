import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { XApiError, OperationNotFoundError } from '../errors.js';
import type { WebOperation, WebOperationSet, WebSession } from './types.js';

export const WEB_API = 'https://x.com/i/api';

export interface XWebClientOptions {
  session: WebSession | string;
  operations: WebOperationSet | string;
  fetch?: typeof fetch;
}

/** True if `v` contains at least one non-null, non-object leaf (i.e. real data, not `{}` / `{a:{}}` / `{a:null}`). */
const hasValue = (v: unknown): boolean =>
  v !== null && v !== undefined && (typeof v !== 'object' || Object.values(v as object).some(hasValue));

const load = <T>(v: T | string): T => (typeof v === 'string' ? (JSON.parse(readFileSync(v, 'utf8')) as T) : v);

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

  constructor(opts: XWebClientOptions) {
    this.session = load(opts.session);
    this.ops = load(opts.operations);
    this.fetchImpl = opts.fetch ?? fetch;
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
    let res: Res;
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
      res = await doPost(req.keys);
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

  /** Posts a tweet and returns its id. Throws if X accepted the request but created nothing. */
  async tweet(text: string, opts: { replyTo?: string; quoteUrl?: string } = {}): Promise<{ id: string; raw: any }> {
    const raw = await this.graphql('CreateTweet', {
      tweet_text: text,
      dark_request: false,
      media: { media_entities: [], possibly_sensitive: false },
      semantic_annotation_ids: [],
      ...(opts.replyTo ? { reply: { in_reply_to_tweet_id: opts.replyTo, exclude_reply_user_ids: [] } } : {}),
      ...(opts.quoteUrl ? { attachment_url: opts.quoteUrl } : {}),
    });
    const id = raw?.create_tweet?.tweet_results?.result?.rest_id ?? raw?.notetweet_create?.tweet_results?.result?.rest_id;
    if (!id) throw new XApiError('CreateTweet returned no tweet (the post was not created)', 200, raw);
    return { id, raw };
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
