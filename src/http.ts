import { randomUUID } from 'node:crypto';
import { XApiError } from './errors.js';
import { oauth1Header, type OAuth1Credentials } from './oauth1.js';

export const API_BASE = 'https://api.x.com';

/**
 * App-level credentials. These belong to X and are NOT shipped with this
 * library; supply values you are entitled to use (e.g. your own developer app).
 */
export interface AppCredentials {
  /** App bearer token, used for guest-token activation and the login flow. */
  bearerToken?: string;
  consumerKey?: string;
  consumerSecret?: string;
}

/** Everything needed to resume an authenticated session. Treat as a secret. */
export interface Session {
  userId?: string;
  screenName?: string;
  oauthToken?: string;
  oauthTokenSecret?: string;
  guestToken?: string;
  /** Persisted device identity, mirrors the X-Twitter-Client-DeviceID / X-Client-UUID headers. */
  deviceId: string;
  clientUuid: string;
  /** Value of the `kdt` known-device token returned after login, if any. */
  kdt?: string;
}

export interface DeviceProfile {
  /** e.g. "12.48.0-prod.01" (taken from the analysed build by default). */
  clientVersion: string;
  /** e.g. "TwitterAndroid/12.48.0-prod.01 (312480001-r-1) Pixel 8/14 (Google;Pixel 8;google;shiba;0;;1;2016)" */
  userAgent: string;
  language: string;
  timezone: string;
}

export const DEFAULT_DEVICE: DeviceProfile = {
  clientVersion: '12.48.0-prod.01',
  userAgent: 'TwitterAndroid/12.48.0-prod.01 (312480001-r-1) Android/14',
  language: 'ja',
  timezone: 'Asia/Tokyo',
};

export function newSession(): Session {
  return { deviceId: randomUUID().replace(/-/g, '').slice(0, 16), clientUuid: randomUUID() };
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'DELETE';
  query?: Record<string, string | number | boolean | undefined>;
  json?: unknown;
  form?: Record<string, string>;
  /** "user" signs with OAuth1 user tokens; "app" uses bearer (+ guest token). */
  auth?: 'user' | 'app';
  headers?: Record<string, string>;
}

export class HttpClient {
  constructor(
    readonly app: AppCredentials,
    public session: Session,
    readonly device: DeviceProfile = DEFAULT_DEVICE,
    private readonly fetchImpl: typeof fetch = fetch,
  ) {}

  private baseHeaders(): Record<string, string> {
    return {
      'User-Agent': this.device.userAgent,
      'X-Twitter-Client': 'TwitterAndroid',
      'X-Twitter-Client-Version': this.device.clientVersion,
      'X-Twitter-Client-Language': this.device.language,
      'X-Twitter-Client-DeviceID': this.session.deviceId,
      'X-Client-UUID': this.session.clientUuid,
      'X-Twitter-API-Version': '5',
      'X-Twitter-Active-User': 'yes',
      'Accept-Language': this.device.language,
      Timezone: this.device.timezone,
      Accept: 'application/json',
      ...(this.session.kdt ? { kdt: this.session.kdt } : {}),
    };
  }

  async request<T = unknown>(path: string, opts: RequestOptions = {}): Promise<{ data: T; headers: Headers }> {
    const method = opts.method ?? (opts.json || opts.form ? 'POST' : 'GET');
    const url = new URL(path.startsWith('http') ? path : API_BASE + (path.startsWith('/') ? path : '/' + path));
    for (const [k, v] of Object.entries(opts.query ?? {})) if (v !== undefined) url.searchParams.set(k, String(v));

    const headers: Record<string, string> = { ...this.baseHeaders(), ...opts.headers };
    // Per-request anti-bot header: real clients send a fresh random UUID with every request.
    headers['X-Client-Transaction-Id'] = randomUUID();
    let body: string | undefined;
    if (opts.json !== undefined) {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(opts.json);
    } else if (opts.form) {
      headers['Content-Type'] = 'application/x-www-form-urlencoded';
      body = new URLSearchParams(opts.form).toString();
    }

    const auth = opts.auth ?? (this.session.oauthToken ? 'user' : 'app');
    if (auth === 'user') {
      headers.Authorization = oauth1Header(method, url.toString(), this.userCreds(), opts.form ?? {});
    } else {
      if (!this.app.bearerToken) throw new Error('app.bearerToken is required for unauthenticated (guest/login) requests');
      headers.Authorization = `Bearer ${this.app.bearerToken}`;
      if (this.session.guestToken) headers['X-Guest-Token'] = this.session.guestToken;
    }

    const res = await this.fetchImpl(url, { method, headers, body });
    const kdt = res.headers.get('kdt');
    if (kdt) this.session.kdt = kdt;
    const text = await res.text();
    let data: unknown = text;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      /* non-JSON body */
    }
    if (!res.ok) throw new XApiError(`${method} ${url.pathname} -> HTTP ${res.status}`, res.status, data);
    return { data: data as T, headers: res.headers };
  }

  private userCreds(): OAuth1Credentials {
    const { consumerKey, consumerSecret } = this.app;
    if (!consumerKey || !consumerSecret) throw new Error('app.consumerKey / app.consumerSecret are required for user requests');
    if (!this.session.oauthToken || !this.session.oauthTokenSecret) throw new Error('Not logged in');
    return { consumerKey, consumerSecret, token: this.session.oauthToken, tokenSecret: this.session.oauthTokenSecret };
  }

  async activateGuest(): Promise<string> {
    const { data } = await this.request<{ guest_token: string }>('/1.1/guest/activate.json', { method: 'POST', auth: 'app' });
    this.session.guestToken = data.guest_token;
    return data.guest_token;
  }
}
