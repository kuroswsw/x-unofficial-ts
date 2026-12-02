#!/usr/bin/env node
/**
 * Check the library against the real X servers.
 *
 *   node dist/cli/verify.js login  [session.json]   # run this yourself: prompts for your password
 *   node dist/cli/verify.js check  [session.json]   # read-only calls with the saved session
 *
 * Env: X_BEARER, X_CONSUMER_KEY, X_CONSUMER_SECRET, X_OPERATIONS (default operations.json)
 *
 * Output shows only status, top-level keys and error messages, never tokens or timeline content.
 */
import { createInterface } from 'node:readline';
import { existsSync } from 'node:fs';
import { XClient } from '../client.js';
import { LoginChallengeError, LoginFlowError, XApiError } from '../errors.js';
import { payloadKey, type Subtask } from '../login.js';

const [mode, sessionFile = 'session.json'] = process.argv.slice(2);
const app = { bearerToken: process.env.X_BEARER, consumerKey: process.env.X_CONSUMER_KEY, consumerSecret: process.env.X_CONSUMER_SECRET };
const operations = process.env.X_OPERATIONS ?? 'operations.json';

function ask(q: string, hidden = false): Promise<string> {
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  if (hidden) (rl as any)._writeToOutput = (s: string) => process.stdout.write(s.includes(q) ? s : '');
  return new Promise(res => rl.question(q, a => (rl.close(), hidden && process.stdout.write('\n'), res(a.trim()))));
}

function shape(v: unknown, depth = 0): unknown {
  if (Array.isArray(v)) return depth > 2 ? `[${v.length}]` : [`len=${v.length}`, ...(v.length ? [shape(v[0], depth + 1)] : [])];
  if (v && typeof v === 'object') {
    if (depth > 2) return `{${Object.keys(v).slice(0, 8).join(',')}}`;
    return Object.fromEntries(Object.entries(v).slice(0, 12).map(([k, x]) => [k, shape(x, depth + 1)]));
  }
  return typeof v;
}

function report(name: string, e: unknown) {
  if (e instanceof XApiError) {
    const body = e.body as any;
    const msgs = body?.errors?.map((x: any) => `${x.code ?? ''} ${x.message}`.trim()) ?? [typeof body === 'string' ? body.slice(0, 200) : JSON.stringify(shape(body))];
    console.log(`✗ ${name}: HTTP ${e.status} ${msgs.join(' | ')}`);
  } else console.log(`✗ ${name}: ${(e as Error).message}`);
}

async function main() {
  if (mode === 'login') {
    const x = new XClient({ app, operations });
    const identifier = await ask('ユーザー名 / メール / 電話番号: ');
    const password = await ask('パスワード: ', true);
    try {
      await x.login({
        identifier,
        password,
        twoFactorCode: () => ask('確認コード: '),
        alternateIdentifier: () => ask('メールアドレスか電話番号: '),
        onSubtask: (s: Subtask) => console.log(`  subtask: ${s.subtask_id} (${payloadKey(s)})`),
      });
      x.saveSession(sessionFile);
      console.log(`✓ ログイン成功 userId=${x.session.userId} → ${sessionFile}`);
    } catch (e) {
      if (e instanceof LoginChallengeError) console.log(`✗ 端末/人間確認で停止: ${e.subtaskType} (${e.subtaskId})`);
      else if (e instanceof LoginFlowError) console.log(`✗ ${e.message}\n  ${JSON.stringify(shape(e.response))}`);
      else report('login', e);
      process.exitCode = 1;
    }
    return;
  }

  if (mode === 'check') {
    if (!existsSync(sessionFile)) throw new Error(`${sessionFile} がありません。先に login を実行してください`);
    const x = new XClient({ app, operations, session: XClient.loadSession(sessionFile) });
    const me = x.session.userId!;
    const checks: [string, () => Promise<unknown>][] = [
      ['ViewerUserQuery', () => x.graphql('ViewerUserQuery')],
      ['getUsersByIds(self)', () => x.getUsersByIds([me])],
      ['getUsersByScreenNames', () => x.getUsersByScreenNames([x.session.screenName ?? 'X'])],
      ['homeTimeline', () => x.homeTimeline(5)],
      ['latestTimeline', () => x.latestTimeline(5)],
      ['search', () => x.search('typescript', { count: 5 })],
      ['userTweets(self)', () => x.userTweets(me, 5)],
      ['userLikes(self)', () => x.userLikes(me, 5)],
      ['userLikes(other: @X)', () => x.userLikes('783214', 5)],
      ['notifications', () => x.notifications(5)],
      ['REST account/settings', () => x.rest('/1.1/account/settings.json')],
    ];
    for (const [name, fn] of checks) {
      try {
        const r = await fn();
        console.log(`✓ ${name}: ${JSON.stringify(shape(r)).slice(0, 400)}`);
      } catch (e) {
        report(name, e);
      }
    }
    return;
  }

  console.error('usage: verify.js login|check [session.json]');
  process.exitCode = 1;
}

main().catch(e => {
  console.error(e instanceof Error ? e.message : e);
  process.exitCode = 1;
});
