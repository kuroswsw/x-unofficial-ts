import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { operationsFromBundle } from './bundle.js';
import type { WebOperationSet, WebSession } from './types.js';

export interface CaptureOptions {
  /** Separate browser profile so your normal browser profile is untouched. */
  userDataDir: string;
  /** "msedge" or "chrome": an installed browser, nothing is downloaded. */
  channel?: 'msedge' | 'chrome';
  sessionFile: string;
  operationsFile: string;
  log?: (msg: string) => void;
}

const BUNDLE_RE = /^https:\/\/abs\.twimg\.com\/responsive-web\/client-web[^/]*\/.+\.js$/;
const GQL_RE = /^https:\/\/(x|twitter)\.com\/i\/api\/graphql\/([\w-]+)\/(\w+)/;

function parseJsonParam(v: string | null): Record<string, unknown> | undefined {
  if (!v) return undefined;
  try {
    return JSON.parse(v);
  } catch {
    return undefined;
  }
}

/**
 * Opens a real browser window on x.com. YOU log in there by hand; this only
 * listens to the browser's own traffic to x.com and records:
 *   - the cookies / bearer / user agent the web app uses (-> sessionFile)
 *   - GraphQL queryIds + feature switches from the JS bundles and requests (-> operationsFile)
 * Per-request anti-bot headers (x-client-transaction-id etc.) are deliberately not recorded; the client generates a fresh one per request.
 * Resolves when you close the browser window.
 */
export async function captureWebSession(opts: CaptureOptions): Promise<{ session?: WebSession; ops: WebOperationSet }> {
  const { chromium } = await import('playwright-core');
  const log = opts.log ?? (() => {});
  const ops: WebOperationSet = existsSync(opts.operationsFile)
    ? JSON.parse(readFileSync(opts.operationsFile, 'utf8'))
    : { operations: {}, featureValues: {}, observed: {} };
  let session: WebSession | undefined;
  let bearer: string | undefined;
  let userAgent = '';
  let language: string | undefined;

  // Edge exits immediately in headed mode when --user-data-dir is relative, so always pass an absolute path.
  const ctx = await chromium.launchPersistentContext(resolve(opts.userDataDir), { channel: opts.channel ?? 'msedge', headless: false, viewport: null });

  const save = () => {
    writeFileSync(opts.operationsFile, JSON.stringify(ops, null, 1));
    if (session) writeFileSync(opts.sessionFile, JSON.stringify(session, null, 2), { mode: 0o600 });
  };

  const refreshSession = async () => {
    if (!bearer) return;
    const cookies = await ctx.cookies('https://x.com');
    const get = (n: string) => cookies.find(c => c.name === n)?.value;
    const authToken = get('auth_token');
    const ct0 = get('ct0');
    if (!authToken || !ct0) return;
    const twid = decodeURIComponent(get('twid') ?? '');
    const first = !session;
    session = {
      bearerToken: bearer,
      authToken,
      ct0,
      cookieHeader: cookies.map(c => `${c.name}=${c.value}`).join('; '),
      userAgent,
      userId: /u=(\d+)/.exec(twid)?.[1],
      language,
      capturedAt: new Date().toISOString(),
    };
    save();
    if (first) log(`✓ ログイン状態を取得しました (userId=${session.userId ?? '?'})。少し操作してからウィンドウを閉じてください`);
  };

  ctx.on('request', req => {
    const url = req.url();
    const m = GQL_RE.exec(url);
    if (!m) return;
    const h = req.headers();
    if (h.authorization?.startsWith('Bearer ')) bearer = h.authorization.slice(7);
    userAgent = h['user-agent'] ?? userAgent;
    language = h['x-twitter-client-language'] ?? language;
    const [, , queryId, name] = m;
    const u = new URL(url);
    let features = parseJsonParam(u.searchParams.get('features'));
    let fieldToggles = parseJsonParam(u.searchParams.get('fieldToggles'));
    if (req.method() === 'POST') {
      const body = parseJsonParam(req.postData());
      features ??= body?.features as Record<string, unknown> | undefined;
      fieldToggles ??= body?.fieldToggles as Record<string, unknown> | undefined;
    }
    ops.observed[name!] = { features, fieldToggles };
    for (const [k, v] of Object.entries(features ?? {})) if (typeof v === 'boolean') ops.featureValues[k] = v;
    ops.operations[name!] ??= { name: name!, queryId: queryId!, kind: req.method() === 'POST' ? 'mutation' : 'query', featureSwitches: Object.keys(features ?? {}), fieldToggles: Object.keys(fieldToggles ?? {}) };
    ops.operations[name!]!.queryId = queryId!;
    void refreshSession();
  });

  ctx.on('response', async res => {
    if (!BUNDLE_RE.test(res.url())) return;
    try {
      const found = operationsFromBundle(await res.text());
      // Never replace an operation we already know: it may carry the real request shape from HAR/traffic.
      for (const op of found) ops.operations[op.name] ??= op;
      if (found.length) log(`  JSバンドルから ${found.length} 件 (合計 ${Object.keys(ops.operations).length})`);
      save();
    } catch {
      /* body unavailable (e.g. served from cache) */
    }
  });

  const page = ctx.pages()[0] ?? (await ctx.newPage());
  await page.goto('https://x.com/home');
  log('ブラウザでご自身でログインしてください。終わったらウィンドウを閉じると保存して終了します。');

  // Feature switch values from the page's initial state (best effort).
  page.on('load', async () => {
    try {
      const fv = await page.evaluate(() => {
        const out: Record<string, boolean> = {};
        const walk = (o: any, d: number) => {
          if (!o || typeof o !== 'object' || d > 6) return;
          for (const [k, v] of Object.entries(o)) {
            if (v && typeof v === 'object' && typeof (v as any).value === 'boolean') out[k] = (v as any).value;
            else walk(v, d + 1);
          }
        };
        walk((window as any).__INITIAL_STATE__?.featureSwitch, 0);
        return out;
      });
      Object.assign(ops.featureValues, fv);
    } catch {
      /* page navigated */
    }
  });

  await new Promise<void>(res => ctx.on('close', () => res()));
  save();
  return { session, ops };
}
