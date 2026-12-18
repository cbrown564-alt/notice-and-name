// Exact 4465ccd9, host/web-js/ts-fetch.js, owned(). WebKit can return
// the original native Promise from AnswerPromise.resolve(). It has no
// ownership metadata, so even a first read fails before ENOENT is handled.
// Wrap native promises explicitly. Preserve Exact's own promises and their
// existing background state. Remove when upgrading to a fixed runtime.
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const bundle = new URL('../dist/app.js', import.meta.url);
const source = await readFile(bundle, 'utf8');
const owned = /([\w$]+)=([\w$]+)\.resolve\(\1\),(?=\1\.own\.bg\|\|=)/g;
const matches = [...source.matchAll(owned)];
if (matches.length !== 1)
  throw new Error('Exact web runtime changed. Recheck first save in WebKit before updating the storage workaround.');
const [, value, type] = matches[0];
const wrap = `${value}=${value} instanceof ${type}?${value}:new ${type}(resolve=>resolve(${value})),`;
// Exact's release watcher rebuilds on a page load, bypassing this step.
// Mark this as a customised test build and record the actual file digest.
const marker = new URL('../dist/.exact-build.json', import.meta.url);
const build = JSON.parse(await readFile(marker, 'utf8'));
const file = build.files.find(entry => entry.name === 'app.js');
const digest = text => createHash('sha256').update(text).digest('hex');
if (!build.release || file?.sha256 !== digest(source))
  throw new Error('Expected a fresh Exact web build. Run bun run build.');
const result = source.replace(owned, () => wrap);
file.sha256 = digest(result);
file.bytes = Buffer.byteLength(result);
build.release = false;
await writeFile(bundle, result);
await writeFile(marker, JSON.stringify(build) + '\n');
