#!/usr/bin/env node
/**
 * Extract the GraphQL operations embedded in YOUR OWN copy of the X Android app.
 *
 *   npx x-extract-operations path/to/x.xapk [operations.json]
 *
 * The output is X's code and is gitignored; do not redistribute it.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dexFilesFrom, dexStrings } from '../apk.js';
import { operationsFromStrings } from '../operations.js';

const [input, output = 'operations.json'] = process.argv.slice(2);
if (!input) {
  console.error('usage: x-extract-operations <x.apk|x.xapk> [operations.json]');
  process.exit(1);
}

const dexes = dexFilesFrom(readFileSync(input));
const ops = operationsFromStrings(
  (function* () {
    for (const d of dexes) yield* dexStrings(d);
  })(),
);
writeFileSync(output, JSON.stringify(ops, null, 1));
const kinds = Object.values(ops).reduce<Record<string, number>>((a, o) => ((a[o.kind] = (a[o.kind] ?? 0) + 1), a), {});
console.log(`${dexes.length} dex files -> ${Object.keys(ops).length} operations ${JSON.stringify(kinds)} -> ${output}`);
