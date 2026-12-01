import { createHmac, randomBytes } from 'node:crypto';

export interface OAuth1Credentials {
  consumerKey: string;
  consumerSecret: string;
  token?: string;
  tokenSecret?: string;
}

/** RFC 3986 percent-encoding as required by OAuth 1.0a. */
export function percentEncode(s: string): string {
  return encodeURIComponent(s).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
}

/**
 * Build an OAuth 1.0a (HMAC-SHA1) Authorization header.
 * `formParams` must contain the body parameters only when the body is
 * application/x-www-form-urlencoded; JSON bodies are not signed.
 */
export function oauth1Header(
  method: string,
  url: string,
  creds: OAuth1Credentials,
  formParams: Record<string, string> = {},
  now: { nonce?: string; timestamp?: string } = {},
): string {
  const u = new URL(url);
  const oauth: Record<string, string> = {
    oauth_consumer_key: creds.consumerKey,
    oauth_nonce: now.nonce ?? randomBytes(16).toString('hex'),
    oauth_signature_method: 'HMAC-SHA1',
    oauth_timestamp: now.timestamp ?? Math.floor(Date.now() / 1000).toString(),
    oauth_version: '1.0',
  };
  if (creds.token) oauth.oauth_token = creds.token;

  const pairs: [string, string][] = [];
  u.searchParams.forEach((v, k) => pairs.push([percentEncode(k), percentEncode(v)]));
  for (const [k, v] of Object.entries({ ...formParams, ...oauth })) pairs.push([percentEncode(k), percentEncode(v)]);
  pairs.sort(([a, av], [b, bv]) => (a < b ? -1 : a > b ? 1 : av < bv ? -1 : av > bv ? 1 : 0));
  const paramString = pairs.map(([k, v]) => `${k}=${v}`).join('&');

  const baseUrl = `${u.protocol}//${u.host}${u.pathname}`;
  const base = [method.toUpperCase(), percentEncode(baseUrl), percentEncode(paramString)].join('&');
  const key = `${percentEncode(creds.consumerSecret)}&${percentEncode(creds.tokenSecret ?? '')}`;
  oauth.oauth_signature = createHmac('sha1', key).update(base).digest('base64');

  return (
    'OAuth ' +
    Object.keys(oauth)
      .sort()
      .map(k => `${percentEncode(k)}="${percentEncode(oauth[k]!)}"`)
      .join(', ')
  );
}
