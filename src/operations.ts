import { readFileSync } from 'node:fs';
import { OperationNotFoundError } from './errors.js';

export interface Operation {
  name: string;
  kind: 'query' | 'mutation' | 'subscription';
  /** Full GraphQL document as embedded in the app. */
  document: string;
}

/** Map of operation name -> operation. Produced by `x-extract-operations`. */
export type OperationSet = Record<string, Operation>;

export function loadOperations(file: string): OperationSet {
  return JSON.parse(readFileSync(file, 'utf8')) as OperationSet;
}

export function getOperation(ops: OperationSet, name: string): Operation {
  const op = ops[name];
  if (!op) throw new OperationNotFoundError(name);
  return op;
}

const OP_RE = /^(query|mutation|subscription)\s+([A-Za-z_][A-Za-z0-9_]*)/;

/** Pick GraphQL documents out of a list of strings (e.g. a dex string table). */
export function operationsFromStrings(strings: Iterable<string>): OperationSet {
  const out: OperationSet = {};
  for (const s of strings) {
    const m = OP_RE.exec(s);
    if (!m || !s.includes('{')) continue;
    const [, kind, name] = m;
    out[name!] = { name: name!, kind: kind as Operation['kind'], document: s };
  }
  return out;
}
