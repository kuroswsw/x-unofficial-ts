import { test } from 'node:test';
import assert from 'node:assert/strict';
import { oauth1Header } from '../oauth1.js';
import { operationsFromStrings } from '../operations.js';
import { HttpClient, newSession } from '../http.js';
import { login } from '../login.js';
import { LoginChallengeError, XApiError } from '../errors.js';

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

test('HttpClient sends a fresh X-Client-Transaction-Id UUID per request', async () => {
  const ids: string[] = [];
  const f = (async (_u: unknown, init?: RequestInit) => {
    ids.push((init!.headers as any)['X-Client-Transaction-Id']);
    return new Response(JSON.stringify({ guest_token: 'g' }), { status: 200 });
  }) as typeof fetch;
  const http = new HttpClient({ bearerToken: 'b' }, newSession(), undefined, f);
  await http.activateGuest();
  await http.activateGuest();
  for (const id of ids) assert.match(id, /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  assert.notEqual(ids[0], ids[1]);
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
  // base64 of 70 random bytes: 94 base64 chars + '==' padding, like the real web app.
  assert.match((seen!.init!.headers as any)['x-client-transaction-id'], /^[A-Za-z0-9+/]{94}==$/);
});

test('XWebClient sends a fresh x-client-transaction-id (base64 of 70 random bytes) per request', async () => {
  const ids: string[] = [];
  const f = (async (_u: unknown, init?: RequestInit) => {
    ids.push((init!.headers as any)['x-client-transaction-id']);
    return new Response(JSON.stringify({ data: {} }), { status: 200 });
  }) as typeof fetch;
  const x = new XWebClient({
    session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: '', userAgent: 'UA', capturedAt: '' },
    operations: { operations: { UserByScreenName: { name: 'UserByScreenName', queryId: 'Q', kind: 'query', featureSwitches: [], fieldToggles: [] } }, featureValues: {}, observed: {} },
    fetch: f,
  });
  await x.userByScreenName('a');
  await x.userByScreenName('b');
  for (const id of ids) assert.match(id, /^[A-Za-z0-9+/]{94}==$/);
  assert.notEqual(ids[0], ids[1]);
});

test('XWebClient retries an empty-404 GET query as POST (SearchTimeline shape)', async () => {
  const methods: string[] = [];
  const f = (async (_u: unknown, init?: RequestInit) => {
    methods.push(init?.method ?? 'GET');
    if (init?.method === 'GET') return new Response('', { status: 404 });
    return new Response(JSON.stringify({ data: { search_by_raw_query: {} } }), { status: 200 });
  }) as typeof fetch;
  const x = new XWebClient({
    session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: '', userAgent: 'UA', capturedAt: '' },
    operations: { operations: { SearchTimeline: { name: 'SearchTimeline', queryId: 'Q', kind: 'query', featureSwitches: [], fieldToggles: [] } }, featureValues: {}, observed: {} },
    fetch: f,
  });
  assert.deepEqual(await x.search('typescript'), { search_by_raw_query: {} });
  assert.deepEqual(methods, ['GET', 'POST']);
});

test('XWebClient.followers prefers BlueVerifiedFollowers when it is in the operation set', async () => {
  let name = '';
  const f = (async (url: unknown) => {
    name = new URL(String(url)).pathname.split('/').pop() ?? '';
    return new Response(JSON.stringify({ data: { user: {} } }), { status: 200 });
  }) as typeof fetch;
  const ops = {
    operations: {
      Followers: { name: 'Followers', queryId: 'OLD', kind: 'query', featureSwitches: [], fieldToggles: [] },
      BlueVerifiedFollowers: { name: 'BlueVerifiedFollowers', queryId: 'NEW', kind: 'query', featureSwitches: [], fieldToggles: [] },
    } as any,
    featureValues: {},
    observed: {},
  };
  const x = new XWebClient({ session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: '', userAgent: 'UA', capturedAt: '' }, operations: ops, fetch: f });
  await x.followers('123');
  assert.equal(name, 'BlueVerifiedFollowers');
});

test('XWebClient mutation bodies always include features and fieldToggles, even when empty', async () => {
  let body: any;
  const f = (async (_u: unknown, init?: RequestInit) => {
    body = JSON.parse(String(init!.body));
    return new Response(JSON.stringify({ data: { create_retweet: {} } }), { status: 200 });
  }) as typeof fetch;
  const x = new XWebClient({
    session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: '', userAgent: 'UA', capturedAt: '' },
    operations: { operations: { CreateRetweet: { name: 'CreateRetweet', queryId: 'Q', kind: 'mutation', featureSwitches: [], fieldToggles: [] } }, featureValues: {}, observed: {} },
    fetch: f,
  });
  await x.retweet('123');
  assert.deepEqual(Object.keys(body).sort(), ['features', 'fieldToggles', 'queryId', 'variables']);
  assert.deepEqual(body.features, {});
  assert.deepEqual(body.fieldToggles, {});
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
    retries: 0,
  });
  await assert.rejects(x.tweet('hi'), /226 automated/);
});

test('XWebClient retries 226 "automated" on mutations and succeeds when it clears', async () => {
  let calls = 0;
  const f = (async () => {
    calls++;
    if (calls < 3) return new Response(JSON.stringify({ data: {}, errors: [{ code: 226, message: 'automated' }] }), { status: 200 });
    return new Response(JSON.stringify({ data: { create_tweet: { tweet_results: { result: { rest_id: '123' } } } } }), { status: 200 });
  }) as typeof fetch;
  const x = new XWebClient({
    session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: '', userAgent: 'UA', capturedAt: '' },
    operations: { operations: { CreateTweet: { name: 'CreateTweet', queryId: 'Q', kind: 'mutation', featureSwitches: [], fieldToggles: [] } }, featureValues: {}, observed: {} },
    fetch: f,
    retries: 3,
    retryBaseDelayMs: 1,
  });
  const r = await x.tweet('hi');
  assert.equal(r.id, '123');
  assert.equal(calls, 3);
});

test('XWebClient re-logs in on 344 "daily limit" and retries the mutation', async () => {
  let calls = 0;
  let relogins = 0;
  const f = (async () => {
    calls++;
    if (calls === 1) return new Response(JSON.stringify({ data: {}, errors: [{ code: 344, message: 'daily limit' }] }), { status: 200 });
    return new Response(JSON.stringify({ data: { create_tweet: { tweet_results: { result: { rest_id: '456' } } } } }), { status: 200 });
  }) as typeof fetch;
  const x = new XWebClient({
    session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: '', userAgent: 'UA', capturedAt: '' },
    operations: { operations: { CreateTweet: { name: 'CreateTweet', queryId: 'Q', kind: 'mutation', featureSwitches: [], fieldToggles: [] } }, featureValues: {}, observed: {} },
    fetch: f,
    reloginDelayMs: 1,
    relogin: async () => {
      relogins++;
      return { bearerToken: 'B', authToken: 'A2', ct0: 'C2', cookieHeader: 'auth_token=A2; ct0=C2', userAgent: 'UA', capturedAt: '' };
    },
  });
  const r = await x.tweet('hi');
  assert.equal(r.id, '456');
  assert.equal(relogins, 1);
  assert.equal(calls, 2);
  assert.equal(x.session.authToken, 'A2');
});

test('XWebClient re-logs in at most 3 times on a persistent 344, then throws', async () => {
  let relogins = 0;
  const f = (async () =>
    new Response(JSON.stringify({ data: {}, errors: [{ code: 344, message: 'daily limit' }] }), { status: 200 })) as typeof fetch;
  const x = new XWebClient({
    session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: '', userAgent: 'UA', capturedAt: '' },
    operations: { operations: { CreateTweet: { name: 'CreateTweet', queryId: 'Q', kind: 'mutation', featureSwitches: [], fieldToggles: [] } }, featureValues: {}, observed: {} },
    fetch: f,
    reloginDelayMs: 1,
    relogin: () => {
      relogins++;
    },
  });
  await assert.rejects(x.tweet('hi'), /344 daily limit/);
  assert.equal(relogins, 3);
});

test('XWebClient.tweet rides out fresh-session warm-up silent rejections', async () => {
  let calls = 0;
  const f = (async () => {
    calls++;
    return calls < 3
      ? new Response(JSON.stringify({ data: { create_tweet: { tweet_results: {} } } }), { status: 200 })
      : new Response(JSON.stringify({ data: { create_tweet: { tweet_results: { result: { rest_id: '789' } } } } }), { status: 200 });
  }) as typeof fetch;
  const x = new XWebClient({
    session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: '', userAgent: 'UA', capturedAt: '' },
    operations: { operations: { CreateTweet: { name: 'CreateTweet', queryId: 'Q', kind: 'mutation', featureSwitches: [], fieldToggles: [] } }, featureValues: {}, observed: {} },
    fetch: f,
    silentRetryDelayMs: 1,
  });
  const r = await x.tweet('hi');
  assert.equal(r.id, '789');
  assert.equal(calls, 3);
});

test('XWebClient.tweet re-logs in after 5 persistent silent rejections and succeeds', async () => {
  let calls = 0;
  let relogins = 0;
  const f = (async () => {
    calls++;
    if (relogins === 0) return new Response(JSON.stringify({ data: { create_tweet: { tweet_results: {} } } }), { status: 200 });
    return new Response(JSON.stringify({ data: { create_tweet: { tweet_results: { result: { rest_id: '789' } } } } }), { status: 200 });
  }) as typeof fetch;
  const x = new XWebClient({
    session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: '', userAgent: 'UA', capturedAt: '' },
    operations: { operations: { CreateTweet: { name: 'CreateTweet', queryId: 'Q', kind: 'mutation', featureSwitches: [], fieldToggles: [] } }, featureValues: {}, observed: {} },
    fetch: f,
    silentRetryDelayMs: 1,
    reloginDelayMs: 1,
    relogin: () => {
      relogins++;
    },
  });
  const r = await x.tweet('hi');
  assert.equal(r.id, '789');
  assert.equal(relogins, 1);
  assert.equal(calls, 6); // 5 silent rejections, then success on the fresh session
});

test('XWebClient.tweet throws after 5 silent rejections without a relogin hook', async () => {
  let calls = 0;
  const f = (async () =>
    (calls++, new Response(JSON.stringify({ data: { create_tweet: { tweet_results: {} } } }), { status: 200 }))) as typeof fetch;
  const x = new XWebClient({
    session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: '', userAgent: 'UA', capturedAt: '' },
    operations: { operations: { CreateTweet: { name: 'CreateTweet', queryId: 'Q', kind: 'mutation', featureSwitches: [], fieldToggles: [] } }, featureValues: {}, observed: {} },
    fetch: f,
    silentRetryDelayMs: 1,
  });
  await assert.rejects(x.tweet('hi'), /returned no tweet/);
  assert.equal(calls, 5);
});

test('XWebClient.getTweet extracts the focal tweet from the nested timeline response', async () => {
  const f = (async () =>
    new Response(
      JSON.stringify({
        data: {
          threaded_conversation_with_injections_v2: {
            instructions: [
              { type: 'TimelineClearCache', entries: [] },
              {
                type: 'TimelineAddEntries',
                entries: [
                  {
                    content: {
                      itemContent: {
                        tweet_results: {
                          result: {
                            rest_id: '123',
                            legacy: { full_text: 'hello', user_id_str: '42', created_at: 'Wed Dec 09 22:00:00 +0000 2026' },
                            core: { user_results: { result: { core: { screen_name: 'someone' } } } },
                          },
                        },
                      },
                    },
                  },
                ],
              },
            ],
          },
        },
      }),
      { status: 200 },
    )) as typeof fetch;
  const x = new XWebClient({
    session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: '', userAgent: 'UA', capturedAt: '' },
    operations: {
      operations: { TweetDetail: { name: 'TweetDetail', queryId: 'T', kind: 'query', featureSwitches: [], fieldToggles: [] } },
      featureValues: {},
      observed: {},
    },
    fetch: f,
  });
  const t = await x.getTweet('123');
  assert.equal(t?.id, '123');
  assert.equal(t?.text, 'hello');
  assert.equal(t?.authorId, '42');
  assert.equal(t?.author, 'someone');
  assert.equal(t?.createdAt, 'Wed Dec 09 22:00:00 +0000 2026');
});

test('XWebClient.getTweet returns undefined for a deleted tweet (empty timeline)', async () => {
  const f = (async () =>
    new Response(
      JSON.stringify({ data: { threaded_conversation_with_injections_v2: { instructions: [{ type: 'TimelineClearCache', entries: [] }] } } }),
      { status: 200 },
    )) as typeof fetch;
  const x = new XWebClient({
    session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: '', userAgent: 'UA', capturedAt: '' },
    operations: {
      operations: { TweetDetail: { name: 'TweetDetail', queryId: 'T', kind: 'query', featureSwitches: [], fieldToggles: [] } },
      featureValues: {},
      observed: {},
    },
    fetch: f,
  });
  assert.equal(await x.getTweet('999'), undefined);
});

test('XWebClient throws 344 as-is without a relogin hook', async () => {
  const f = (async () =>
    new Response(JSON.stringify({ data: {}, errors: [{ code: 344, message: 'daily limit' }] }), { status: 200 })) as typeof fetch;
  const x = new XWebClient({
    session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: '', userAgent: 'UA', capturedAt: '' },
    operations: { operations: { CreateTweet: { name: 'CreateTweet', queryId: 'Q', kind: 'mutation', featureSwitches: [], fieldToggles: [] } }, featureValues: {}, observed: {} },
    fetch: f,
  });
  await assert.rejects(x.tweet('hi'), /344 daily limit/);
});

import { textFor } from '../login.js';

test('GET that answers an empty 404 is retried as a full POST (features, fieldToggles, queryId)', async () => {
  const calls: { method: string; url: string; body?: any }[] = [];
  const f = (async (u: unknown, init?: RequestInit) => {
    calls.push({ method: init!.method!, url: String(u), body: init?.body ? JSON.parse(String(init.body)) : undefined });
    return calls.length === 1 ? new Response('', { status: 404 }) : new Response(JSON.stringify({ data: { ok: 1 } }), { status: 200 });
  }) as typeof fetch;
  const x = new XWebClient({
    session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: '', userAgent: 'UA', capturedAt: '' },
    operations: { operations: { SearchTimeline: { name: 'SearchTimeline', queryId: 'S', kind: 'query', featureSwitches: [], fieldToggles: [] } }, featureValues: {}, observed: {} },
    fetch: f,
  });
  assert.deepEqual(await x.search('ts', { count: 1 }), { ok: 1 });
  assert.equal(calls[1]!.method, 'POST');
  assert.equal(new URL(calls[1]!.url).search, '');
  assert.deepEqual(Object.keys(calls[1]!.body).sort(), ['features', 'fieldToggles', 'queryId', 'variables']);
  assert.equal(calls[1]!.body.queryId, 'S');
});

test('an observed GET that 404s is not retried as POST', async () => {
  let n = 0;
  const f = (async () => (n++, new Response('', { status: 404 }))) as typeof fetch;
  const x = new XWebClient({
    session: { bearerToken: 'B', authToken: 'A', ct0: 'C', cookieHeader: '', userAgent: 'UA', capturedAt: '' },
    operations: { operations: { UserByScreenName: { name: 'UserByScreenName', queryId: 'Q', kind: 'query', featureSwitches: [], fieldToggles: [], request: { method: 'GET', url: 'https://x.com/i/api/graphql/Q/UserByScreenName', keys: ['variables'] } } }, featureValues: {}, observed: {} },
    fetch: f,
  });
  await assert.rejects(x.userByScreenName('a'), XApiError);
  assert.equal(n, 1);
});

test('textFor routes by subtask_id only, not by prompt text', async () => {
  const p = { identifier: 'me', password: 'pw', twoFactorCode: () => '123456', alternateIdentifier: () => 'me@example.com' };
  assert.equal(await textFor('LoginEnterUserIdentifierSSO', { subtask_id: 'x', enter_text: { hint_text: 'Enter your code or challenge' } }, p), 'me');
  assert.equal(await textFor('LoginTwoFactorAuthChallenge', { subtask_id: 'x', enter_text: {} }, p), '123456');
  assert.equal(await textFor('LoginAcid', { subtask_id: 'x', enter_text: {} }, p), '123456');
  assert.equal(await textFor('LoginEnterAlternateIdentifierSubtask', { subtask_id: 'x', enter_text: {} }, p), 'me@example.com');
});
