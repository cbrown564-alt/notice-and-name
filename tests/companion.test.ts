import { expect, test } from 'bun:test';
import { answer } from '../app.ts';
import { chapters, concepts, pathways, prompts } from '../content.ts';
import type { Storage, Store } from '../app.contract.d.ts';

function fixture(initial: string) {
  const file = { raw: initial, blocked: false, full: false };
  const fs = {
    async readFile() {
      if (file.blocked) throw new Error('unavailable');
      return new TextEncoder().encode(file.raw).buffer;
    },
    async atomicWriteFile(_path: string, bytes: Uint8Array) {
      if (file.blocked) throw new Error('unavailable');
      if (file.full) throw new Error('No space');
      file.raw = new TextDecoder().decode(bytes);
    },
  };
  const storage = { fs } as unknown as Storage;
  const store = {} as Store;
  return {
    file,
    storage,
    read: () => answer('loadNotes', [true], store, storage),
    choices: (unlocked = true) => answer('loadChoices', [unlocked], store, storage),
    choose: () => answer('writeChoices', [['asking'], ['angling'], [], ['example'], 'partner', 'asking', true], store, storage),
    readLocked: () => answer('loadNotes', [false], store, storage),
    write: (text: string, id = '', topic = '', intent = '') =>
      answer('writeEntry', [id, 'phrase', 'asking', text, '', topic, intent], store, storage),
    reflect: (text: string, id: string, topic: string, day: string) =>
      answer('writeEntry', [id, 'note', 'angling', text, day, topic, ''], store, storage),
    remove: (id: string) => answer('removeNote', [id], store, storage),
    erase: () => answer('eraseNotes', [], store, storage),
  };
}

const old = { id: '7', conceptId: 'angling', text: 'A small tilt', day: '12 December' };
const mapped = { ...old, kind: 'note', topic: 'touch', intent: '' };

test('legacy notes are preserved, deleted IDs stay retired and stale edits cannot restore them', async () => {
  const f = fixture(JSON.stringify([old]));
  expect(await f.read()).toEqual([mapped]);
  expect(f.file.raw).toEqual(JSON.stringify([old]));
  await f.write('A little slower?');
  await f.remove('8');
  await f.write('A pause?');
  expect((await f.write('Stale', '8')).ok).toBe(false);
  expect(await f.read()).toEqual([
    { id: '9', kind: 'phrase', conceptId: 'asking', text: 'A pause?', day: '', topic: 'saying', intent: '' },
    mapped,
  ]);
  await f.erase();
  expect((await f.write('Stale', '9')).ok).toBe(false);
  expect(await f.read()).toEqual([]);
});

test('unavailable storage does not become an empty list or a successful erase', async () => {
  const f = fixture(JSON.stringify([old]));
  f.file.full = true;
  await expect(f.write('Draft')).rejects.toThrow('No space');
  expect(f.file.raw).toBe(JSON.stringify([old]));
  f.file.full = false;
  f.file.blocked = true;
  await expect(f.read()).rejects.toThrow();
  await expect(f.write('Unsaved')).rejects.toThrow();
  await expect(f.erase()).rejects.toThrow();
  f.file.blocked = false;
  expect(await f.read()).toEqual([mapped]);
  await f.write('Try again');
  expect((await f.read()).length).toBe(2);
});

test('existing phrases stay unlabelled and moving a thought keeps its origin, date and order', async () => {
  const phrase = { ...old, id: '8', conceptId: 'asking', kind: 'phrase', text: 'Can we pause?' };
  const initial = JSON.stringify({ next: 9, entries: [phrase, { ...old, kind: 'note' }] });
  const f = fixture(initial);
  expect(await f.read()).toEqual([{ ...phrase, topic: 'saying', intent: '' }, mapped]);
  expect(f.file.raw).toBe(initial);
  await f.write(phrase.text, '8', 'curve', 'boundary');
  await f.reflect('Quiet helped.', '7', 'attention', '17 December');
  expect(await fixture(f.file.raw).read()).toEqual([
    { ...phrase, topic: 'curve', intent: 'boundary' },
    { ...mapped, text: 'Quiet helped.', topic: 'attention' },
  ]);
  const unchanged = f.file.raw;
  await expect(f.write('Test', '', 'unknown')).rejects.toThrow();
  await expect(f.write('Test', '', 'touch', 'invalid')).rejects.toThrow();
  expect(f.file.raw).toBe(unchanged);
  await f.erase();
  expect(JSON.parse(f.file.raw)).toEqual({ next: 1, entries: [], choices: emptyChoices });
});

test('bad data refuses ordinary writes but allows deliberate erasure', async () => {
  for (const initial of ['bad json', '[{}]', JSON.stringify([old, old])]) {
    const f = fixture(initial);
    await expect(f.write('Try again')).rejects.toThrow();
    expect(f.file.raw).toBe(initial);
    await f.erase();
    expect(await f.read()).toEqual([]);
  }
});

test('an interrupted upgrade, edit, removal or erase preserves the last readable file', async () => {
  const f = fixture(JSON.stringify([old]));
  for (const attempt of [() => f.write('New'), () => f.reflect('Change', '7', 'touch', ''),
    () => f.remove('7'), () => f.erase()]) {
    f.file.full = true;
    await expect(attempt()).rejects.toThrow('No space');
    expect(f.file.raw).toBe(JSON.stringify([old]));
    expect(await fixture(f.file.raw).read()).toEqual([mapped]);
  }
  f.file.full = false;
  await f.write('New');
  const reopened = fixture(f.file.raw);
  expect(await reopened.read()).toEqual([expect.objectContaining({ id: '8', text: 'New' }), mapped]);
  await reopened.erase();
  expect(await fixture(reopened.file.raw).read()).toEqual([]);
});

test('exhausted IDs never turn a readable file into a corrupt one', async () => {
  const raw = JSON.stringify({ next: Number.MAX_SAFE_INTEGER, entries: [mapped] });
  const f = fixture(raw);
  await expect(f.write('New')).rejects.toThrow('Invalid next id');
  expect(f.file.raw).toBe(raw);
  expect(await f.read()).toEqual([mapped]);
});

test('locked privacy state never touches saved notes on disk until unlocked', async () => {
  const f = fixture(JSON.stringify([old]));
  f.file.blocked = true;
  expect(await f.readLocked()).toEqual([]);
  f.file.blocked = false;
  expect(await f.read()).toEqual([mapped]);
});

test('atlas order, IDs, sources and routes agree', () => {
  const ids = concepts.map(c => c.id);
  for (const list of [chapters, concepts, pathways, prompts, concepts.flatMap(c => c.phrases)]) {
    expect(new Set(list.map(v => v.id)).size).toBe(list.length);
  }
  expect(chapters.flatMap(c => c.conceptIds)).toEqual(ids);
  for (const ch of chapters) expect(concepts.filter(c => c.chapter === ch.id).map(c => c.id)).toEqual(ch.conceptIds);
  for (const c of concepts) {
    expect(c.source.trim()).not.toBe('');
    if (c.stat.value) expect(c.stat.source.trim()).not.toBe('');
    for (const id of c.related) expect(ids).toContain(id);
  }
  for (const p of prompts) expect(ids).toContain(p.conceptId);
  for (const w of pathways) {
    expect(w.conceptIds.length).toBeGreaterThan(0);
    expect(new Set(w.conceptIds).size).toBe(w.conceptIds.length);
    for (const id of w.conceptIds) expect(ids).toContain(id);
  }
});

const emptyChoices = {
  resonates: [], curious: [], passed: [], kept: [], remembered: '', position: '', welcomed: false,
};

test('migrating choices preserves legacy notes and survives edits, relaunch and erasure', async () => {
  const initial = JSON.stringify([old]);
  const f = fixture(initial);
  expect((await f.choices()).stored).toBe(false);
  expect(f.file.raw).toBe(initial);
  f.file.full = true;
  await expect(f.choose()).rejects.toThrow('No space');
  expect(f.file.raw).toBe(initial);
  f.file.full = false;
  await f.choose();
  expect(await f.read()).toEqual([mapped]);
  await f.write('A quiet minute');
  await f.remove('7');
  const reopened = fixture(f.file.raw);
  expect(await reopened.choices()).toEqual({
    ready: true, stored: true, resonates: ['asking'], curious: ['angling'], passed: [],
    kept: ['example'], remembered: 'partner', position: 'asking', welcomed: true,
  });
  reopened.file.blocked = true;
  expect(await reopened.choices(false)).toEqual({ ...emptyChoices, ready: false, stored: false });
  reopened.file.blocked = false;
  await reopened.erase();
  expect(await fixture(reopened.file.raw).choices()).toEqual({ ...emptyChoices, ready: true, stored: true });
  expect(await reopened.read()).toEqual([]);
});

test('malformed choices cannot be silently overwritten by a note or preference update', async () => {
  const initial = JSON.stringify({ next: 1, entries: [], choices: { ...emptyChoices, kept: [42] } });
  const f = fixture(initial);
  await expect(f.choices()).rejects.toThrow('Invalid choices');
  await expect(f.choose()).rejects.toThrow('Invalid choices');
  await expect(f.write('test')).rejects.toThrow('Invalid choices');
  expect(f.file.raw).toBe(initial);
  await f.erase();
  expect((await f.choices()).kept).toEqual([]);
});
