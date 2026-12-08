#!/usr/bin/env node
/**
 *   node dist/cli/web.js import-har x.com.har   # HAR exported from YOUR normal browser after logging in by hand (recommended)
 *   node dist/cli/web.js capture   # opens an automated Edge; X may restrict logins from it
 *   node dist/cli/web.js check     # read-only calls using the captured session
 *
 * Files (gitignored): web-session.json or web-session-<account>.json (secret),
 * sessions.json (index of logged-in accounts), web-operations.json, .x-browser-profile/
 * X_ACCOUNT selects the per-account session file (web-session-<account>.json);
 * X_WEB_SESSION overrides the path entirely.
 * Output shows only status, response shape and error messages, never tokens or content.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { captureWebSession } from '../web/capture.js';
import { importHar } from '../web/har.js';
import type { WebSession } from '../web/types.js';
import { createInterface } from 'node:readline';

function ask(q: string, hidden = false): Promise<string> {
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  if (hidden) (rl as any)._writeToOutput = (s: string) => process.stdout.write(s.includes(q) ? s : '');
  return new Promise(res => rl.question(q, a => (rl.close(), hidden && process.stdout.write('\n'), res(a.trim()))));
}
import { XWebClient } from '../web/client.js';
import { XApiError } from '../errors.js';

const [mode] = process.argv.slice(2);
const sessionFile = process.env.X_WEB_SESSION ?? (process.env.X_ACCOUNT ? `web-session-${process.env.X_ACCOUNT}.json` : 'web-session.json');
const operationsFile = process.env.X_WEB_OPERATIONS ?? 'web-operations.json';

export function shape(v: unknown, depth = 0): unknown {
  if (Array.isArray(v)) return depth > 3 ? `[${v.length}]` : [`len=${v.length}`, ...(v.length ? [shape(v[0], depth + 1)] : [])];
  if (v && typeof v === 'object') {
    if (depth > 3) return `{${Object.keys(v).slice(0, 6).join(',')}}`;
    return Object.fromEntries(Object.entries(v).slice(0, 8).map(([k, x]) => [k, shape(x, depth + 1)]));
  }
  return typeof v;
}

async function main() {
  if (mode === 'capture') {
    const { session, ops } = await captureWebSession({
      userDataDir: '.x-browser-profile',
      channel: (process.env.X_BROWSER as 'msedge' | 'chrome') ?? 'msedge',
      sessionFile,
      operationsFile,
      log: m => console.log(m),
    });
    console.log(`${session ? '✓ セッション保存: ' + sessionFile : '✗ ログイン状態を取得できませんでした'} / オペレーション ${Object.keys(ops.operations).length} 件 (実通信で確認 ${Object.keys(ops.observed).length} 件) → ${operationsFile}`);
    return;
  }
  if (mode === 'import-har') {
    const file = process.argv[3];
    if (!file) throw new Error('usage: web.js import-har <x.com.har>');
    const base = existsSync(operationsFile) ? JSON.parse(readFileSync(operationsFile, 'utf8')) : undefined;
    const { session, ops, shapes } = importHar(JSON.parse(readFileSync(file, 'utf8')), base);
    writeFileSync(operationsFile, JSON.stringify(ops, null, 1));
    if (session) writeFileSync(sessionFile, JSON.stringify(session, null, 2), { mode: 0o600 });
    console.log('リクエストの形:');
    for (const s of shapes) console.log('  ' + s);
    console.log(`${session ? `✓ セッション保存 (userId=${session.userId ?? '?'}) → ${sessionFile}` : '✗ HAR にログイン済みの GraphQL リクエストがありません'}`);
    console.log(`オペレーション ${Object.keys(ops.operations).length} 件 (実通信 ${Object.keys(ops.observed).length} 件) → ${operationsFile}`);
    console.log(`HAR ファイル (${file}) にはログイン情報が含まれます。取り込みが済んだら削除してください。`);
    return;
  }
  if (mode === 'import-cookies') {
    // Paste values from YOUR browser's DevTools. Input is hidden; nothing is printed back.
    const authToken = await ask('auth_token (Application → Cookies → https://x.com): ', true);
    const ct0 = await ask('ct0: ', true);
    const bearer = (await ask('authorization ヘッダー (Network → graphql のリクエスト → Request Headers): ', true)).replace(/^Bearer\s+/i, '');
    const twid = await ask('twid (省略可): ', true);
    const ua = await ask('User-Agent (省略可、Request Headers の user-agent): ');
    if (!authToken || !ct0 || !bearer) throw new Error('auth_token / ct0 / authorization は必須です');
    const session: WebSession = {
      bearerToken: bearer,
      authToken,
      ct0,
      cookieHeader: `auth_token=${authToken}; ct0=${ct0}${twid ? `; twid=${twid}` : ''}`,
      userAgent: ua || 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36 Edg/140.0.0.0',
      userId: /u(?:%3D|=)(\d+)/.exec(twid)?.[1],
      language: 'ja',
      capturedAt: new Date().toISOString(),
    };
    writeFileSync(sessionFile, JSON.stringify(session, null, 2), { mode: 0o600 });
    console.log(`✓ セッション保存 (userId=${session.userId ?? '?'}) → ${sessionFile}`);
    return;
  }
  if (mode === 'check') {
    if (!existsSync(sessionFile)) throw new Error(`${sessionFile} がありません。先に capture を実行してください`);
    const x = new XWebClient({ session: sessionFile, operations: operationsFile });
    const me = await x.ownUserId();
    writeFileSync(sessionFile, JSON.stringify(x.session, null, 2), { mode: 0o600 });
    const checks: [string, () => Promise<unknown>][] = [
      ['me (Viewer)', () => x.me()],
      ['userByScreenName(X)', () => x.userByScreenName('X')],
      ['userById(self)', () => x.userById(me)],
      ['userTweets(self)', () => x.userTweets(me, 5)],
      ['homeTimeline', () => x.homeTimeline(5)],
      ['latestTimeline', () => x.latestTimeline(5)],
      ['search', () => x.search('typescript', { count: 5 })],
      ['userLikes(self)', () => x.userLikes(undefined, 5)],
      ['userLikes(other: @X)', () => x.userLikes('783214', 5)],
      ['followers(self)', () => x.followers(me, 5)],
      ['following(self)', () => x.following(me, 5)],
      ['bookmarks', () => x.bookmarks(5)],
    ];
    for (const [name, fn] of checks) {
      try {
        console.log(`✓ ${name}: ${JSON.stringify(shape(await fn())).slice(0, 300)}`);
      } catch (e) {
        if (e instanceof XApiError) {
          const b = e.body as any;
          const msg = b?.errors?.map((x: any) => `${x.code ?? ''} ${x.message}`.trim()).join(' | ') ?? (typeof b === 'string' ? b.slice(0, 150) : JSON.stringify(shape(b)));
          console.log(`✗ ${name}: ${e.message.replace(/^.*-> /, '')} ${msg}`);
        } else console.log(`✗ ${name}: ${(e as Error).message}`);
      }
    }
    return;
  }
  console.error('usage: web.js import-har <file.har> | import-cookies | capture | check');
  process.exitCode = 1;
}

main().catch(e => {
  console.error(e instanceof Error ? e.message : e);
  process.exitCode = 1;
});
