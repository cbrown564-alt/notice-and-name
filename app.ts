// Personal phrases and field notes share one atomic file. Exact stores
// bookmarks, explicit reactions and the optional path bookmark separately.
import type { Answer, Result, Sources, Storage } from './app.contract.d.ts';
import { chapters, concepts, pathways, prompts } from './content.ts';

const FILE = 'app:/data/notes.json';
export const grants = `fs.read ${FILE}\nfs.write ${FILE}\ndevice.local-auth purpose.lock`;
type Note = Result<'loadNotes'>[number];
type Choices = Omit<Result<'loadChoices'>, 'ready' | 'stored'>;
type Book = { next: number; entries: Note[]; choices?: Choices };
const emptyChoices: Choices = {
  resonates: [], curious: [], passed: [], kept: [], remembered: '', position: '', welcomed: false,
};

function checkChoices(value: Choices): Choices {
  if (!value || ![value.resonates, value.curious, value.passed, value.kept].every(
    list => Array.isArray(list) && list.every(id => typeof id === 'string')) ||
    typeof value.remembered !== 'string' || typeof value.position !== 'string' ||
    typeof value.welcomed !== 'boolean') throw new Error('Invalid choices');
  return value;
}
const topicFor = new Map(concepts.map(c => [c.id, c.chapter]));
const topics = new Set(chapters.map(c => c.id));

// The drawing stays the source even if the reader files an entry elsewhere.
// Never infer a boundary or a request from the words in an existing entry.
function grouping(kind: string, conceptId: string, topic = '', intent = '') {
  const group = topic === '' ? topicFor.get(conceptId) || 'saying' : topic;
  if (!topics.has(group) || (intent !== '' &&
      (kind !== 'phrase' || !['ask', 'boundary', 'reassure'].includes(intent))))
    throw new Error('Invalid grouping');
  return { topic: group, intent };
}

async function load(storage: Storage): Promise<Book> {
  const bytes = await storage.fs.readFile(FILE).catch(e => {
    if (e.code === 'ENOENT' || e.code === 'bake') return undefined;
    throw e;
  });
  if (!bytes) return { next: 1, entries: [] };
  const data = JSON.parse(new TextDecoder().decode(bytes));
  // The original file was a bare array of notes. Upgrade on the first write.
  const legacy = Array.isArray(data);
  const rows = legacy ? data : data.entries;
  const seen = new Set<string>();
  let next = 1;
  const entries = rows.map((row: Note) => {
    const { id, conceptId, text, day } = row;
    const kind = legacy ? 'note' : row.kind;
    if (![id, conceptId, text, day].every(x => typeof x === 'string') ||
        !/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id)) || seen.has(id) ||
        (kind !== 'note' && kind !== 'phrase')) throw new Error('Invalid entry');
    seen.add(id);
    next = Math.max(next, Number(id) + 1);
    return { id, conceptId, text, day, kind, ...grouping(kind, conceptId, row.topic, row.intent) };
  });
  if (!legacy && (!Number.isSafeInteger(data.next) || data.next < next)) throw new Error('Invalid next id');
  const book: Book = { next: legacy ? next : data.next, entries };
  if (!legacy && data.choices !== undefined) book.choices = checkChoices(data.choices);
  return book;
}

async function save(storage: Storage, book: Book): Promise<Result<'writeEntry'>> {
  await storage.fs.atomicWriteFile(FILE, new TextEncoder().encode(JSON.stringify(book)));
  return { ok: true, error: '' };
}

const sources: Sources = {
  library: (): Result<'library'> => ({ chapters, concepts, pathways, prompts }),
  loadNotes: async ([unlocked]: [boolean?], _store, storage) =>
    unlocked === false ? [] : (await load(storage)).entries,
  loadChoices: async ([unlocked], _store, storage) => {
    const choices = unlocked ? (await load(storage)).choices : undefined;
    return { ...(choices ?? emptyChoices), ready: unlocked, stored: !!choices };
  },
  writeChoices: async ([resonates, curious, passed, kept, remembered, position, welcomed], _store, storage) => {
    const book = await load(storage);
    book.choices = checkChoices({ resonates, curious, passed, kept, remembered, position, welcomed });
    return save(storage, book);
  },
  // The view admits one change at a time, including erase. Never upsert an edit.
  writeEntry: async ([id, kind, conceptId, text, day, topic, intent], _store, storage) => {
    const book = await load(storage);
    const group = grouping(kind, conceptId, topic, intent);
    if (!text.trim() || !['note', 'phrase'].includes(kind)) throw new Error('Invalid entry');
    if (kind === 'phrase' && book.entries.some(n => n.kind === kind && n.id !== id && n.text === text))
      return { ok: false, error: 'Already in Yours. Change the wording or cancel.' };
    if (id) {
      const entry = book.entries.find(n => n.id === id && n.conceptId === conceptId && n.kind === kind);
      if (!entry) return { ok: false, error: 'This entry was removed. Cancel to close the editor.' };
      Object.assign(entry, { text, ...group });
    } else {
      // Never write a counter that the next load would reject.
      if (!Number.isSafeInteger(book.next + 1)) throw new Error('Invalid next id');
      book.entries.unshift({ id: String(book.next++), kind, conceptId, text, day, ...group });
    }
    return save(storage, book);
  },
  removeNote: async ([id], _store, storage) => {
    const book = await load(storage);
    return save(storage, { ...book, entries: book.entries.filter(n => n.id !== id) });
  },
  // An explicit empty snapshot prevents re-import if the process exits
  // after replacing the file but before clearing legacy preferences.
  eraseNotes: (_args, _store, storage) => save(storage, { next: 1, entries: [], choices: emptyChoices }),
};

export const answer: Answer = (source, args, store, storage, native) =>
  sources[source](args, store, storage, native);
