/* The color year. Hue and chroma are HCT values, the color space of Material You. */
export type HueChroma = [hue: number, chroma: number];
export type Role = 'p' | 's' | 't';
export interface Key {
  day: number;
  name: string;
  note: string;
  /** Primary hues are "unwrapped" (they can pass 360), so the hue always moves the way we want. */
  p: HueChroma;
  s: HueChroma;
  t: HueChroma;
}

export const DAYS = 365;
export const mod = (a: number, n: number) => ((a % n) + n) % n;

const key = (day: number, name: string, note: string, p: HueChroma, s: HueChroma, t: HueChroma): Key => ({
  day,
  name,
  note,
  p,
  s,
  t,
});

export const KEYS: Key[] = [
  key(
    14,
    'Frost',
    'Ice blue, slate and a little violet from the early dusk.',
    [250, 34],
    [245, 14],
    [300, 30],
  ),
  key(40, 'Almond blossom', 'The first pale pink on bare branches.', [325, 34], [300, 14], [250, 30]),
  key(62, 'Peach blossom', 'Full pink, with the first green under it.', [362, 46], [355, 20], [135, 38]),
  key(81, 'Equinox', 'Apricot light. Day and night are equal.', [410, 46], [400, 22], [96, 46]),
  key(102, 'Daffodil', 'A short yellow moment, with orange at its center.', [455, 48], [440, 24], [48, 52]),
  key(124, 'New leaf', 'Bright yellow-green, with the last blossom.', [486, 48], [480, 24], [355, 42]),
  key(147, 'Meadow', 'Deep green grass with red poppies.', [502, 48], [495, 24], [25, 58]),
  key(171, 'Long light', 'Sea green, with gold from the late sun.', [535, 46], [530, 22], [92, 56]),
  key(198, 'High sun', 'Sea blue with a sharp yellow sun.', [582, 50], [575, 24], [92, 62]),
  key(212, 'Still water', 'Warm, clear sea on the hottest days.', [571, 40], [560, 20], [84, 60]),
  key(227, 'Wild sage', 'Grey-green leaves in the heat.', [524, 24], [516, 14], [62, 58]),
  key(241, 'Olive grove', 'Olive trees on baked red earth.', [480, 38], [474, 22], [45, 56]),
  key(258, 'Dry grass', 'Straw fields after a dry summer.', [442, 46], [434, 24], [30, 46]),
  key(274, 'Harvest', 'Amber, with red vine leaves.', [424, 54], [415, 26], [24, 46]),
  key(294, 'Turning leaves', 'Orange, with dark red and gold.', [408, 62], [390, 28], [88, 54]),
  key(317, 'Fallen leaves', 'Russet and wet brown earth.', [385, 46], [400, 20], [85, 38]),
  key(336, 'Bare branches', 'Mulberry and grey bark.', [340, 32], [345, 12], [60, 28]),
  key(354, 'Long night', 'Dark violet sky and red berries.', [290, 38], [280, 16], [15, 40]),
];

const shortWay = (d: number) => mod(d + 180, 360) - 180;
const mix = (a: HueChroma, b: HueChroma, t: number, turn: number): HueChroma => [
  mod(a[0] + turn * t, 360),
  a[1] + (b[1] - a[1]) * t,
];

/** The three colors of a day (0 to 364), and the nearest key. */
export function colorsOn(day: number): Record<Role, HueChroma> & { near: Key } {
  const i = KEYS.findLastIndex((k) => k.day <= day);
  const a = KEYS.at(i)!; // -1 is the last key, which is correct for the first days of January
  const b = KEYS[(i + 1) % KEYS.length]!;
  const t = mod(day - a.day, DAYS) / mod(b.day - a.day, DAYS);
  const turn = b.p[0] - a.p[0];
  return {
    p: mix(a.p, b.p, t, Math.abs(turn) > 180 ? shortWay(turn) : turn),
    s: mix(a.s, b.s, t, shortWay(b.s[0] - a.s[0])),
    t: mix(a.t, b.t, t, shortWay(b.t[0] - a.t[0])),
    near: t < 0.5 ? a : b,
  };
}

/** The same date in the south is half a year later in the seasons. */
export const seasonDay = (day: number, south: boolean) => (south ? mod(day + 182, DAYS) : day);

export const dayOfYear = (d: Date) =>
  Math.min(DAYS - 1, Math.round((Date.UTC(2025, d.getMonth(), d.getDate()) - Date.UTC(2025, 0, 1)) / 864e5));
