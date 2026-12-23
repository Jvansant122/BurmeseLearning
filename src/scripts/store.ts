/**
 * Browser side of saved progress. The cookie is the only copy: every change
 * reads it again first, so two open tabs don't overwrite each other's work.
 */
import { BACKUP_PREFIX, cookieFor, decode, emptyProgress, encode, readCookie, type Progress } from '../lib/progress.ts';

export type Saved =
  | { state: 'none' }
  | { state: 'damaged' }
  | { state: 'ok'; progress: Progress };

export function load(): Saved {
  const raw = readCookie(document.cookie);
  if (raw === null || raw === '') return { state: 'none' };
  const progress = decode(raw);
  return progress ? { state: 'ok', progress } : { state: 'damaged' };
}

export const current = (): Progress => {
  const saved = load();
  return saved.state === 'ok' ? saved.progress : emptyProgress();
};

/** Writes a save and reports whether the browser really kept it. */
async function write(value: string): Promise<boolean> {
  try {
    const res = await fetch('/api/progress', { method: 'POST', body: value });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    // Offline or no server: a script-made cookie still works, and the next
    // online visit replaces it with a long-lasting one.
    document.cookie = cookieFor(value);
  }
  return readCookie(document.cookie) === value;
}

// Saves run one at a time so quick answers can't overtake each other.
let queue: Promise<unknown> = Promise.resolve();

/** Applies a change to the saved progress. Never replaces a damaged save. */
export function save(change: (p: Progress) => void): Promise<boolean> {
  const run = queue.then(async () => {
    const saved = load();
    if (saved.state === 'damaged') return false;
    const p = saved.state === 'ok' ? saved.progress : emptyProgress();
    change(p);
    p.saves = (p.saves + 1) >>> 0;
    return write(encode(p));
  });
  queue = run.catch(() => undefined);
  return run;
}

export const backupCode = (): string | null => {
  const saved = load();
  return saved.state === 'ok' ? BACKUP_PREFIX + encode(saved.progress) : null;
};

export function readBackup(text: string): Progress | null {
  const code = text.trim();
  return code.startsWith(BACKUP_PREFIX) ? decode(code.slice(BACKUP_PREFIX.length)) : null;
}

export const restore = (p: Progress): Promise<boolean> => write(encode(p));

export async function remove(): Promise<boolean> {
  try {
    await fetch('/api/progress', { method: 'DELETE' });
  } catch {
    // Handled by the line below.
  }
  document.cookie = cookieFor('', 0);
  return load().state === 'none';
}

export function renew(): void {
  if (load().state === 'ok') void fetch('/api/progress').catch(() => undefined);
}
