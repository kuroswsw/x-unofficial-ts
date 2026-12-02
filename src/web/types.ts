/** Credentials taken from YOUR OWN logged-in browser session on x.com. Treat as a secret. */
export interface WebSession {
  /** Value of the Authorization header the x.com web app sends (without "Bearer "). */
  bearerToken: string;
  /** Cookie `auth_token`. */
  authToken: string;
  /** Cookie `ct0`, echoed as the x-csrf-token header. */
  ct0: string;
  /** Full Cookie header for x.com, as the browser sent it. */
  cookieHeader: string;
  userAgent: string;
  /** Numeric user id from the `twid` cookie ("u%3D123" -> "123"). */
  userId?: string;
  language?: string;
  capturedAt: string;
}

export interface WebOperation {
  name: string;
  queryId: string;
  kind: 'query' | 'mutation';
  /** Feature switch names this operation expects (from the JS bundle). */
  featureSwitches: string[];
  fieldToggles: string[];
  /**
   * How the browser actually sent it, when observed (HAR / capture). If set,
   * the client copies this shape instead of guessing.
   */
  request?: {
    method: 'GET' | 'POST';
    /** Absolute URL without query string, e.g. https://x.com/i/api/graphql/<id>/<name> */
    url: string;
    /** Query-string parameter names (GET) or top-level JSON body keys (POST). */
    keys: string[];
  };
  /** Example variables seen in a real request (for reference only). */
  exampleVariables?: Record<string, unknown>;
}

export interface WebOperationSet {
  operations: Record<string, WebOperation>;
  /** Feature switch values seen in real requests / the page's initial state. */
  featureValues: Record<string, boolean>;
  /** Exact `features` / `fieldToggles` the browser sent per operation, when observed. */
  observed: Record<string, { features?: Record<string, unknown>; fieldToggles?: Record<string, unknown> }>;
}
