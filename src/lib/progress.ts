/**
 * The saved-progress format. One cookie holds all of this, base64url encoded:
 *
 *   byte 0       format version
 *   byte 1       flags (bit 0: pronunciation hidden)
 *   bytes 2-3    number of item slots
 *   bytes 4-7    save counter
 *   bytes 8-9    last day studied
 *   bytes 10-11  days studied in total
 *   bytes 12-19  finished lessons, one bit each (64)
 *   then 4 bytes per item slot: 13-bit day last answered, 8-bit difficulty,
 *     11-bit stability (0 means the card is still locked)
 *   last 4 bytes CRC-32 of everything before them
 *
 * Version 1 had 2 bytes per slot: 3-bit stage, 13-bit due day.
 *
 * Numbers are big-endian. If this layout ever changes, raise VERSION and keep
 * reading the old one. Items are found by position, so their `n` is permanent.
 */
import { fromStage, MAX_STABILITY, MIN_STABILITY, type ItemState } from './schedule.ts';

export const COOKIE = 'burmese-progress';
export const VERSION = 2;
/** 400 days, the longest life browsers allow. */
export const MAX_AGE = 34_560_000;
/** Name, "=" and value must stay under the 4,096-byte cookie limit. */
export const MAX_ENCODED = 3_900;

const HEADER = 20;
const MAX_LESSONS = 64;

export interface Progress {
  hideSay: boolean;
  saves: number;
  lastDay: number;
  daysStudied: number;
  lessons: Set<number>;
  items: Map<number, ItemState>;
}

export function emptyProgress(): Progress {
  return { hideSay: false, saves: 0, lastDay: 0, daysStudied: 0, lessons: new Set(), items: new Map() };
}

/** Stability is stored on a log scale, in steps of just under 1%. */
const STEPS = 0x7ff - 1;
const RANGE = Math.log(MAX_STABILITY / MIN_STABILITY);

const pack = ({ stability, difficulty, last }: ItemState): number =>
  ((Math.min(last, 0x1fff) << 19) |
    (Math.round(((difficulty - 1) / 9) * 0xff) << 11) |
    (1 + Math.round((Math.log(stability / MIN_STABILITY) / RANGE) * STEPS))) >>> 0;

const unpack = (packed: number): ItemState => ({
  stability: MIN_STABILITY * Math.exp((((packed & 0x7ff) - 1) / STEPS) * RANGE),
  difficulty: 1 + (((packed >>> 11) & 0xff) / 0xff) * 9,
  last: packed >>> 19,
});

export function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

export function encode(p: Progress): string {
  const slots = Math.max(-1, ...p.items.keys()) + 1;
  const bytes = new Uint8Array(HEADER + slots * 4 + 4);
  const view = new DataView(bytes.buffer);
  bytes[0] = VERSION;
  bytes[1] = p.hideSay ? 1 : 0;
  view.setUint16(2, slots);
  view.setUint32(4, p.saves);
  view.setUint16(8, p.lastDay);
  view.setUint16(10, p.daysStudied);
  for (const bit of p.lessons) {
    if (bit < MAX_LESSONS) bytes[12 + (bit >> 3)]! |= 1 << (bit & 7);
  }
  for (const [n, state] of p.items) view.setUint32(HEADER + n * 4, pack(state));
  view.setUint32(bytes.length - 4, crc32(bytes.subarray(0, -4)));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** Returns null for anything that isn't a complete, undamaged save. */
export function decode(text: string): Progress | null {
  if (!/^[A-Za-z0-9_-]+$/.test(text) || text.length > MAX_ENCODED) return null;
  let bytes: Uint8Array;
  try {
    bytes = Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
  } catch {
    return null;
  }
  if (bytes.length < HEADER + 4 || (bytes[0] !== 1 && bytes[0] !== VERSION)) return null;
  const width = bytes[0] === 1 ? 2 : 4;
  const view = new DataView(bytes.buffer);
  const slots = view.getUint16(2);
  if (bytes.length !== HEADER + slots * width + 4) return null;
  if (view.getUint32(bytes.length - 4) !== crc32(bytes.subarray(0, -4))) return null;

  const p = emptyProgress();
  p.hideSay = (bytes[1]! & 1) === 1;
  p.saves = view.getUint32(4);
  p.lastDay = view.getUint16(8);
  p.daysStudied = view.getUint16(10);
  for (let bit = 0; bit < MAX_LESSONS; bit++) {
    if (bytes[12 + (bit >> 3)]! & (1 << (bit & 7))) p.lessons.add(bit);
  }
  for (let n = 0; n < slots; n++) {
    if (width === 2) {
      const old = view.getUint16(HEADER + n * 2);
      if (old >> 13) p.items.set(n, fromStage(old >> 13, old & 0x1fff));
    } else {
      const packed = view.getUint32(HEADER + n * 4);
      if (packed & 0x7ff) p.items.set(n, unpack(packed));
    }
  }
  return p;
}

export function recordDay(p: Progress, today: number): void {
  if (p.daysStudied === 0 || p.lastDay !== today) p.daysStudied = Math.min(p.daysStudied + 1, 0xffff);
  p.lastDay = today;
}

export const BACKUP_PREFIX = 'BL1.';

export function readCookie(header: string): string | null {
  for (const part of header.split(';')) {
    const at = part.indexOf('=');
    if (at > 0 && part.slice(0, at).trim() === COOKIE) return part.slice(at + 1).trim();
  }
  return null;
}

export const cookieFor = (value: string, path: string, maxAge = MAX_AGE): string =>
  `${COOKIE}=${value}; Path=${path}; Max-Age=${maxAge}; SameSite=Lax`;
