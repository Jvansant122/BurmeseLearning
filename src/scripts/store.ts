/**
 * Browser side of saved progress. The cookie is the only copy: every change
 * reads it again first, so two open tabs don't overwrite each other's work.
 */
import { BACKUP_PREFIX, cookieFor, decode, emptyProgress, encode, readCookie, type Progress } from '../lib/progress.ts';
import { HOME } from '../lib/url.ts';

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

/** Writes the cookie and reports whether the browser really kept it. */
function write(value: string, maxAge?: number): boolean {
  // Limited to this site's folder: other sites can share the same github.io address.
  document.cookie = cookieFor(value, HOME, maxAge) + (location.protocol === 'https:' ? '; Secure' : '');
  return readCookie(document.cookie) === value;
}

/** Applies a change to the saved progress. Never replaces a damaged save. */
export function save(change: (p: Progress) => void): boolean {
  const saved = load();
  if (saved.state === 'damaged') return false;
  const p = saved.state === 'ok' ? saved.progress : emptyProgress();
  change(p);
  p.saves = (p.saves + 1) >>> 0;
  return write(encode(p));
}

export const backupCode = (): string | null => {
  const saved = load();
  return saved.state === 'ok' ? BACKUP_PREFIX + encode(saved.progress) : null;
};

export function readBackup(text: string): Progress | null {
  const code = text.trim();
  return code.startsWith(BACKUP_PREFIX) ? decode(code.slice(BACKUP_PREFIX.length)) : null;
}

export const restore = (p: Progress): boolean => write(encode(p));

export function remove(): boolean {
  write('', 0);
  return load().state === 'none';
}

/**
 * Restarts the cookie's life on every visit. Safari deletes cookies made by a
 * page after seven days without a visit, whatever expiry they ask for, unless
 * the site was added to the Home Screen. The backup code covers that gap.
 */
export function renew(): void {
  const raw = readCookie(document.cookie);
  if (raw && decode(raw)) write(raw);
}
