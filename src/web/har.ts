import { operationsFromBundle } from './bundle.js';
import type { WebOperationSet, WebSession } from './types.js';

/**
 * Import from a HAR file you exported yourself from your normal browser's
 * DevTools (Network tab -> "Export HAR (with sensitive data)") after logging in
 * to x.com by hand. No browser automation is involved.
 *
 * Per-request anti-bot headers (x-client-transaction-id etc.) are ignored; the client generates a fresh one per request.
 */

interface HarHeader { name: string; value: string }
interface HarEntry {
  request: { method: string; url: string; headers: HarHeader[]; cookies?: { name: string; value: string }[]; postData?: { mimeType?: string; text?: string } };
  response: { status: number; content?: { mimeType?: string; text?: string; encoding?: string } };
}

const GQL_RE = /^https:\/\/(?:[\w-]+\.)?(?:x|twitter)\.com\/(?:i\/api\/)?graphql\/([\w-]+)\/(\w+)/;

const header = (e: HarEntry, n: string) => e.request.headers.find(h => h.name.toLowerCase() === n)?.value;
const json = (s: string | null | undefined): any => {
  if (!s) return undefined;
  try {
    return JSON.parse(s);
  } catch {
    return undefined;
  }
};

export interface HarImport {
  session?: WebSession;
  ops: WebOperationSet;
  /** One line per distinct request shape, to see how the current web app talks to the API. */
  shapes: string[];
}

export function importHar(har: { log: { entries: HarEntry[] } }, base?: WebOperationSet): HarImport {
  const ops: WebOperationSet = base ?? { operations: {}, featureValues: {}, observed: {} };
  const shapes = new Set<string>();
  let session: WebSession | undefined;

  for (const e of har.log.entries) {
    const { url, method } = e.request;

    // JS bundles saved in the HAR: harvest operation ids.
    const body = e.response.content?.text;
    if (body && /\.js(\?|$)/.test(url) && /twimg\.com/.test(url)) {
      const text = e.response.content?.encoding === 'base64' ? Buffer.from(body, 'base64').toString('utf8') : body;
      for (const op of operationsFromBundle(text)) ops.operations[op.name] ??= op;
    }

    const m = GQL_RE.exec(url);
    if (!m) continue;
    const [, queryId, name] = m;
    const u = new URL(url);
    const post = method === 'POST' ? json(e.request.postData?.text) : undefined;
    const keys = method === 'POST' ? Object.keys(post ?? {}) : [...u.searchParams.keys()];
    const variables = method === 'POST' ? post?.variables : json(u.searchParams.get('variables'));
    const features = method === 'POST' ? post?.features : json(u.searchParams.get('features'));
    const fieldToggles = method === 'POST' ? post?.fieldToggles : json(u.searchParams.get('fieldToggles'));

    shapes.add(`${method} ${u.origin}${u.pathname.replace(queryId!, '<id>').replace(name!, '<name>')} keys=[${keys.join(',')}] -> ${e.response.status}`);

    const prev = ops.operations[name!];
    ops.operations[name!] = {
      name: name!,
      queryId: queryId!,
      kind: method === 'POST' ? 'mutation' : 'query',
      featureSwitches: features ? Object.keys(features) : prev?.featureSwitches ?? [],
      fieldToggles: fieldToggles ? Object.keys(fieldToggles) : prev?.fieldToggles ?? [],
      request: { method: method === 'POST' ? 'POST' : 'GET', url: u.origin + u.pathname, keys },
      exampleVariables: variables,
    };
    ops.observed[name!] = { features, fieldToggles };
    for (const [k, v] of Object.entries(features ?? {})) if (typeof v === 'boolean') ops.featureValues[k] = v;

    const auth = header(e, 'authorization');
    const cookieHeader = header(e, 'cookie') ?? e.request.cookies?.map(c => `${c.name}=${c.value}`).join('; ') ?? '';
    const cookie = (n: string) => new RegExp(`(?:^|;\\s*)${n}=([^;]+)`).exec(cookieHeader)?.[1];
    const authToken = cookie('auth_token');
    const ct0 = cookie('ct0') ?? header(e, 'x-csrf-token');
    if (auth?.startsWith('Bearer ') && authToken && ct0) {
      session = {
        bearerToken: auth.slice(7),
        authToken,
        ct0,
        cookieHeader,
        userAgent: header(e, 'user-agent') ?? '',
        userId: /u%3D(\d+)|u=(\d+)/.exec(cookie('twid') ?? '')?.slice(1).find(Boolean),
        language: header(e, 'x-twitter-client-language'),
        capturedAt: new Date().toISOString(),
      };
    }
  }
  return { session, ops, shapes: [...shapes].sort() };
}
