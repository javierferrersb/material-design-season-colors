import { readFileSync } from 'node:fs';
import { Hct, argbFromHex } from '@material/material-color-utilities';
import { describe, expect, it } from 'vitest';
import { APPS, monthGrid, phone } from '../src/apps';
import { dayAt } from '../src/strip';
import { themeOn, type Theme } from '../src/theme';
import { DAYS, KEYS, seasonDay } from '../src/year';

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (h: string) => {
  const [r, g, b] = rgb(h).map((v) => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m) as [number, number];
  return (x + 0.05) / (y + 0.05);
};
const days = Array.from({ length: DAYS }, (_, d) => d);
const TEXT: [keyof Theme, keyof Theme][] = [
  ['op', 'p'],
  ['opc', 'pc'],
  ['os2', 's'],
  ['os3', 's2'],
  ['ot', 't'],
  ['otc', 'tc'],
  ['os', 'sf'],
  ['osv', 'sf'],
  ['osv', 'schh'],
  ['os', 'schh'],
];
const INK: [keyof Theme, keyof Theme][] = [
  ['pi', 'sf'],
  ['ti', 'sf'],
  ['ti', 'tc'],
];

for (const dark of [false, true])
  for (const source of ['three', 'one'] as const) {
    describe(`${dark ? 'dark' : 'light'}, ${source}`, () => {
      const year = days.map((d) => themeOn(d, dark, source));
      it('has readable text and icons on every day', () => {
        const worst = (pairs: typeof TEXT) =>
          Math.min(...year.flatMap((t) => pairs.map(([a, b]) => contrast(t[a], t[b]))));
        process.stdout.write(
          `${dark} ${source} text ${worst(TEXT).toFixed(2)} ink ${worst(INK).toFixed(2)}\n`,
        );
        expect(worst(TEXT)).toBeGreaterThanOrEqual(4.5);
        expect(worst(INK)).toBeGreaterThanOrEqual(3);
      });
      it('never jumps from one day to the next', () => {
        const steps = (['pc', 'p', 'tc', 't', 'sf'] as const).map((k) => {
          const s = days.map((d) => {
            const a = rgb(year[d]![k]),
              b = rgb(year[(d + 1) % DAYS]![k]);
            return Math.max(...a.map((v, i) => Math.abs(v - b[i]!)));
          });
          const m = Math.max(...s);
          return [k, m, s.indexOf(m)] as const;
        });
        process.stdout.write(
          `${dark} ${source} ${steps.map((s) => `${s[0]} ${s[1]} day ${s[2]}`).join(', ')}\n`,
        );
        expect(steps.find((s) => s[0] === 'pc')![1]).toBeLessThanOrEqual(14);
      });
    });
  }

const hct = (h: string) => Hct.fromInt(argbFromHex(h));
it('keeps yellow buttons bright in light mode', () => {
  const summer = themeOn(198, false, 'three'),
    spring = themeOn(102, false, 'three');
  for (const c of [summer.t, spring.p]) {
    expect(hct(c).tone).toBeGreaterThan(75);
    expect(hct(c).chroma).toBeGreaterThan(45);
  }
});
it('keeps late August colorful', () => {
  for (let d = 220; d < 254; d++) expect(hct(themeOn(d, false, 'three').pc).chroma).toBeGreaterThan(20);
});
it('has keys in date order, and the south half a year away', () => {
  expect(KEYS.map((k) => k.day)).toEqual(KEYS.map((k) => k.day).sort((a, b) => a - b));
  expect(seasonDay(14, true)).toBe(196);
  expect(seasonDay(300, true)).toBe(117);
});
it('maps the ends of the strip to the ends of the year', () => {
  expect([
    dayAt(0, 0, 400, DAYS),
    dayAt(400, 0, 400, DAYS),
    dayAt(200, 0, 400, DAYS),
    dayAt(-50, 0, 400, DAYS),
  ]).toEqual([0, 364, 182, 0]);
});
it('asks Google Fonts for each icon in use', () => {
  const html = readFileSync('index.html', 'utf8'),
    list = html.match(/icon_names=([\w,]+)/)![1]!.split(',');
  const used = new Set(
    [...(Object.keys(APPS).map(phone).join('') + html).matchAll(/<i(?: [^>]*)?>([a-z_0-9]+)<\/i>/g)].map(
      (m) => m[1]!,
    ),
  );
  expect([...used, 'pause', 'play_arrow'].filter((n) => !list.includes(n))).toEqual([]);
  expect(list).toEqual([...list].sort());
});

it('keeps photos, album art, avatars and events in fixed colors', () => {
  for (const file of ['river', 'cover']) expect(phone('Messages') + phone('Music')).toContain(`${file}.jpg`);
  const fixed = Object.keys(APPS).flatMap((n) => phone(n).match(/class="(face|event)" style="[^"]*"/g) ?? []);
  expect(fixed.length).toBeGreaterThan(10);
  expect(fixed.filter((s) => s.includes('var('))).toEqual([]);
  const css = readFileSync('src/apps.css', 'utf8');
  for (const [, rule] of css.matchAll(/\.(?:media|mplay|mbar|mhead)[^{]*\{([^}]*)\}/g))
    expect(rule).not.toContain('var(--');
});
it('draws the month of the chosen day', () => {
  const march = monthGrid(62); // 4 March 2027, a Thursday
  expect(march).toContain('<span class="now">4</span>');
  expect(march.match(/<span><\/span>/g) ?? []).toHaveLength(0); // 1 March 2027 is a Monday
  expect(march).toContain('<span>31</span>');
});
