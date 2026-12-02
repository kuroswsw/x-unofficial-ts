import type { WebOperation } from './types.js';

// Classic web client: {queryId:"…",operationName:"…",operationType:"query",metadata:{…}}
const OP_RE = /queryId:"([\w-]+)",operationName:"(\w+)",operationType:"(query|mutation)"/g;
// x-web (Relay) client: {id:`…`,name:`useFoo_Query`} persisted operation ids
const RELAY_RE = /\{id:[`"']([\w-]{16,32})[`"'],name:[`"'](\w+?)[`"']\}/g;

const list = (s: string | undefined) => (s ? [...s.matchAll(/"([\w-]+)"/g)].map(m => m[1]!) : []);

/** Pull GraphQL operation descriptors out of an x.com client JS bundle (classic or x-web/Relay). */
export function operationsFromBundle(js: string): WebOperation[] {
  const out: WebOperation[] = [];
  for (const m of js.matchAll(OP_RE)) {
    const tail = js.slice(m.index! + m[0].length, m.index! + m[0].length + 4000);
    const meta = /^,metadata:\{featureSwitches:\[([^\]]*)\],fieldToggles:\[([^\]]*)\]/.exec(tail);
    out.push({ queryId: m[1]!, name: m[2]!, kind: m[3] as WebOperation['kind'], featureSwitches: list(meta?.[1]), fieldToggles: list(meta?.[2]) });
  }
  for (const m of js.matchAll(RELAY_RE)) {
    const name = m[2]!;
    out.push({ queryId: m[1]!, name, kind: /Mutation$/.test(name) ? 'mutation' : 'query', featureSwitches: [], fieldToggles: [] });
  }
  return out;
}
