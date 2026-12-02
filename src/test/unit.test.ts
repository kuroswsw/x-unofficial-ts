import { test } from 'node:test';
import assert from 'node:assert/strict';
import { oauth1Header } from '../oauth1.js';
import { operationsFromStrings } from '../operations.js';
import { HttpClient, newSession } from '../http.js';
import { login } from '../login.js';
import { LoginChallengeError } from '../errors.js';

test('OAuth1 signature matches the RFC 5849 / Twitter docs example', () => {
  // Example from Twitter's "Creating a signature" documentation.
  const h = oauth1Header(
    'POST',
    'https://api.twitter.com/1.1/statuses/update.json?include_entities=true',
    {
      consumerKey: 'xvz1evFS4wEEPTGEFPHBog',
      consumerSecret: 'kAcSOqF21Fu85e7zjz7ZN2U4ZRhfV3WpwPAoE3Z7kBw',
      token: '370773112-GmHxMAgYyLbNEtIKZeRNFsMKPR9EyMZeS9weJAEb',
      tokenSecret: 'LswwdoUaIvS8ltyTt5jkRh4J50vUPVVHtR2YPi5kE',
    },
    { status: 'Hello Ladies + Gentlemen, a signed OAuth request!' },
    { nonce: 'kYjzVBB8Y0ZFabxSWbWovY3uYSQ2pTgmZeNu2VS4cg', timestamp: '1318622958' },
  );
  assert.match(h, /oauth_signature="hCtSmYh%2BiHYCEqBWrE7C7hYmtUk%3D"/);
});

test('operationsFromStrings keeps only GraphQL documents', () => {
  const ops = operationsFromStrings(['query Foo($a: Int) { foo(a: $a) { id } }', 'mutation Bar { bar }', 'query', 'queryId', 'hello']);
  assert.deepEqual(Object.keys(ops).sort(), ['Bar', 'Foo']);
  assert.equal(ops.Bar!.kind, 'mutation');
});

function fakeFetch(responses: unknown[]): { fetch: typeof fetch; bodies: any[] } {
  const bodies: any[] = [];
  const f = (async (_url: unknown, init?: RequestInit) => {
    bodies.push(init?.body ? JSON.parse(String(init.body)) : null);
    return new Response(JSON.stringify(responses.shift()), { status: 200 });
  }) as typeof fetch;
  return { fetch: f, bodies };
}

test('login walks identifier -> password -> open_account', async () => {
  const { fetch, bodies } = fakeFetch([
    { guest_token: 'g' },
    { flow_token: 't1', subtasks: [{ subtask_id: 'LoginEnterUserIdentifier', enter_text: {} }] },
    { flow_token: 't2', subtasks: [{ subtask_id: 'LoginEnterPassword', enter_password: {} }] },
    { flow_token: 't3', subtasks: [{ subtask_id: 'LoginSuccess', open_account: { oauth_token: 'ot', oauth_token_secret: 'os', user: { id_str: '42', screen_name: 'me' } } }] },
  ]);
  const http = new HttpClient({ bearerToken: 'b' }, newSession(), undefined, fetch);
  const r = await login(http, { identifier: 'me', password: 'pw' });
  assert.equal(r.userId, '42');
  assert.equal(bodies[2].subtask_inputs[0].enter_text.text, 'me');
  assert.equal(bodies[3].subtask_inputs[0].enter_password.password, 'pw');
});

test('login stops on device/human verification subtasks', async () => {
  const { fetch } = fakeFetch([
    { guest_token: 'g' },
    { flow_token: 't1', subtasks: [{ subtask_id: 'LoginJsInstrumentationSubtask', js_instrumentation: {} }] },
  ]);
  const http = new HttpClient({ bearerToken: 'b' }, newSession(), undefined, fetch);
  await assert.rejects(login(http, { identifier: 'me', password: 'pw' }), LoginChallengeError);
});

import { operationsFromBundle } from '../web/bundle.js';
import { XWebClient } from '../web/client.js';

test('operationsFromBundle parses queryId/operationName/metadata', () => {
  const js = 'e.exports={queryId:"abc-123",operationName:"UserByScreenName",operationType:"query",metadata:{featureSwitches:["f1","f2"],fieldToggles:["t1"]}};x={queryId:"m1",operationName:"CreateTweet",operationType:"mutation"}';
  const ops = operationsFromBundle(js);
  assert.deepEqual(ops[0], { queryId: 'abc-123', name: 'UserByScreenName', kind: 'query', featureSwitches: ['f1', 'f2'], fieldToggles: ['t1'] });
  assert.equal(ops[1]!.kind, 'mutation');
});

test('XWebClient sends GET for queries with features and csrf header', async () => {
  let seen: { url: string; init?: RequestInit } | undefined;
  const f = (async (url: unknown, init?: RequestInit) => {
    seen = { url: String(url), init };
    return new Response(JSON.stringify({ data: { ok: 1 } }), { status: 200 });
  }) as typeof fetch;
  const x = new XWebClient({
    session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: 'auth_token=A; ct0=C', userAgent: 'UA', capturedAt: '' },
    operations: { operations: { UserByScreenName: { name: 'UserByScreenName', queryId: 'Q', kind: 'query', featureSwitches: ['f1'], fieldToggles: [] } }, featureValues: { f1: true }, observed: {} },
    fetch: f,
  });
  assert.deepEqual(await x.userByScreenName('X'), { ok: 1 });
  const u = new URL(seen!.url);
  assert.equal(u.pathname, '/i/api/graphql/Q/UserByScreenName');
  assert.deepEqual(JSON.parse(u.searchParams.get('features')!), { f1: true });
  assert.equal((seen!.init!.headers as any)['x-csrf-token'], 'C');
});

import { importHar } from '../web/har.js';

test('importHar extracts session, request shape and Relay ids; client replays that shape', async () => {
  const har = {
    log: {
      entries: [
        {
          request: {
            method: 'POST',
            url: 'https://x.com/i/api/graphql/ID1/UserByScreenName',
            headers: [
              { name: 'authorization', value: 'Bearer BB' },
              { name: 'cookie', value: 'auth_token=AT; ct0=CT; twid=u%3D42' },
              { name: 'x-client-transaction-id', value: 'SHOULD-NOT-BE-KEPT' },
              { name: 'user-agent', value: 'UA' },
            ],
            postData: { text: JSON.stringify({ id: 'ID1', variables: { screen_name: 'a' }, features: { f: true } }) },
          },
          response: { status: 200 },
        },
        {
          request: { method: 'GET', url: 'https://abs.twimg.com/x-web/x-web/abc.js', headers: [] },
          response: { status: 200, content: { text: 'w={id:`ZZZZZZZZZZZZZZZZZZZZZZ`,name:`useFollowMutation`}' } },
        },
      ],
    },
  };
  const r = importHar(har as any);
  assert.equal(r.session?.userId, '42');
  assert.equal(r.session?.ct0, 'CT');
  assert.ok(!JSON.stringify(r).includes('SHOULD-NOT-BE-KEPT'));
  assert.deepEqual(r.ops.operations.UserByScreenName!.request, { method: 'POST', url: 'https://x.com/i/api/graphql/ID1/UserByScreenName', keys: ['id', 'variables', 'features'] });
  assert.equal(r.ops.operations.useFollowMutation!.kind, 'mutation');

  let body: any;
  const f = (async (_u: unknown, init?: RequestInit) => {
    body = JSON.parse(String(init!.body));
    return new Response(JSON.stringify({ data: {} }), { status: 200 });
  }) as typeof fetch;
  await new XWebClient({ session: r.session!, operations: r.ops, fetch: f }).userByScreenName('b');
  assert.deepEqual(body, { id: 'ID1', variables: { screen_name: 'b' }, features: { f: true } });
});

test('XWebClient.tweet throws when X returns 200 with errors and no tweet', async () => {
  const f = (async () =>
    new Response(JSON.stringify({ data: { create_tweet: {} }, errors: [{ code: 226, message: 'automated' }] }), { status: 200 })) as typeof fetch;
  const x = new XWebClient({
    session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: '', userAgent: 'UA', capturedAt: '' },
    operations: { operations: { CreateTweet: { name: 'CreateTweet', queryId: 'Q', kind: 'mutation', featureSwitches: [], fieldToggles: [] } }, featureValues: {}, observed: {} },
    fetch: f,
  });
  await assert.rejects(x.tweet('hi'), /226 automated/);
});
