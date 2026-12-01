import { inflateRawSync } from 'node:zlib';

/** Minimal ZIP reader (central directory + stored/deflate entries). Enough for APK / XAPK. */
export interface ZipEntry {
  name: string;
  read(): Buffer;
}

export function readZip(buf: Buffer): ZipEntry[] {
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error('Not a ZIP file (no end-of-central-directory record)');
  let count = buf.readUInt16LE(eocd + 10);
  let cdOff = buf.readUInt32LE(eocd + 16);

  // ZIP64 (large XAPKs)
  if (cdOff === 0xffffffff || count === 0xffff) {
    const loc = eocd - 20;
    if (buf.readUInt32LE(loc) !== 0x07064b50) throw new Error('ZIP64 locator missing');
    const z64 = Number(buf.readBigUInt64LE(loc + 8));
    count = Number(buf.readBigUInt64LE(z64 + 32));
    cdOff = Number(buf.readBigUInt64LE(z64 + 48));
  }

  const entries: ZipEntry[] = [];
  let p = cdOff;
  for (let i = 0; i < count; i++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error('Bad central directory entry');
    const method = buf.readUInt16LE(p + 10);
    let csize = buf.readUInt32LE(p + 20);
    const nlen = buf.readUInt16LE(p + 28);
    const elen = buf.readUInt16LE(p + 30);
    const clen = buf.readUInt16LE(p + 32);
    let lho = buf.readUInt32LE(p + 42);
    const name = buf.toString('utf8', p + 46, p + 46 + nlen);
    // ZIP64 extra field
    let e = p + 46 + nlen;
    const eEnd = e + elen;
    const usize32 = buf.readUInt32LE(p + 24);
    while (e + 4 <= eEnd) {
      const id = buf.readUInt16LE(e);
      const sz = buf.readUInt16LE(e + 2);
      if (id === 0x0001) {
        let q = e + 4;
        if (usize32 === 0xffffffff) q += 8;
        if (csize === 0xffffffff) (csize = Number(buf.readBigUInt64LE(q))), (q += 8);
        if (lho === 0xffffffff) lho = Number(buf.readBigUInt64LE(q));
      }
      e += 4 + sz;
    }
    const size = csize, off = lho;
    entries.push({
      name,
      read() {
        const dataStart = off + 30 + buf.readUInt16LE(off + 26) + buf.readUInt16LE(off + 28);
        const raw = buf.subarray(dataStart, dataStart + size);
        if (method === 0) return raw;
        if (method === 8) return inflateRawSync(raw);
        throw new Error(`Unsupported compression method ${method} for ${name}`);
      },
    });
    p += 46 + nlen + elen + clen;
  }
  return entries;
}

/** Yield every string in a DEX file's string table. */
export function* dexStrings(dex: Buffer): Generator<string> {
  if (dex.toString('latin1', 0, 4) !== 'dex\n') throw new Error('Not a DEX file');
  const n = dex.readUInt32LE(0x38);
  const off = dex.readUInt32LE(0x3c);
  for (let k = 0; k < n; k++) {
    let p = dex.readUInt32LE(off + 4 * k);
    while (dex[p]! & 0x80) p++; // skip ULEB128 utf16 length
    p++;
    const end = dex.indexOf(0, p);
    yield dex.toString('utf8', p, end);
  }
}

/** Given an .apk or .xapk buffer, return all DEX buffers of the base app. */
export function dexFilesFrom(buf: Buffer): Buffer[] {
  const entries = readZip(buf);
  const dex = entries.filter(e => /^classes\d*\.dex$/.test(e.name));
  if (dex.length) return dex.map(e => e.read());
  // XAPK: pick the base APK (the largest non-config .apk)
  const apks = entries.filter(e => e.name.endsWith('.apk') && !e.name.startsWith('config.'));
  if (!apks.length) throw new Error('No classes*.dex or base .apk found');
  return apks.flatMap(a => dexFilesFrom(a.read()));
}
