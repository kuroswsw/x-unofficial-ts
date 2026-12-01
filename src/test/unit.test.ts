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
