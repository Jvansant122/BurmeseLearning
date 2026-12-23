/** A sentence the learner puts in order from tiles. */
export interface Tile { my: string; say: string }

export interface Build {
  en: string;
  tiles: Tile[];
  /** A tile that doesn't belong, so the right ending has to be chosen. */
  extra?: Tile;
  /** Other orders that are also right, as positions in `tiles`. */
  also?: number[][];
}

const tile = (text: string): Tile => {
  const [my = '', say = ''] = text.split('|');
  return { my, say };
};

/** `build('I will eat', 'စား|sáh မယ်|meh')`: Burmese|pronunciation, in the right order. */
export const build = (en: string, tiles: string, more: { extra?: string; also?: number[][] } = {}): Build => ({
  en,
  tiles: tiles.split(' ').map(tile),
  ...(more.extra && { extra: tile(more.extra) }),
  ...(more.also && { also: more.also }),
});

/** Whether tiles picked in this order make a right answer. Compares the text, because two tiles can match. */
export const isRight = (b: Build, picked: Tile[]): boolean => {
  const said = picked.map((t) => t.my).join('|');
  return [b.tiles.map((_, i) => i), ...(b.also ?? [])].some((order) => order.map((i) => b.tiles[i]!.my).join('|') === said);
};
