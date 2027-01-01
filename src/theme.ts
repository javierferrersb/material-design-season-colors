import {
  DynamicScheme,
  Hct,
  MaterialDynamicColors as M,
  SchemeTonalSpot,
  TonalPalette,
  Variant,
  hexFromArgb,
} from '@material/material-color-utilities';
import { colorsOn, type HueChroma, type Role } from './year';

export type Source = 'three' | 'one';

const palette = (c: HueChroma) => TonalPalette.fromHueAndChroma(c[0], c[1]);

const ROLES = {
  p: M.primary,
  op: M.onPrimary,
  pc: M.primaryContainer,
  opc: M.onPrimaryContainer,
  s: M.secondary,
  os2: M.onSecondary,
  s2: M.secondaryContainer,
  os3: M.onSecondaryContainer,
  t: M.tertiary,
  ot: M.onTertiary,
  tc: M.tertiaryContainer,
  otc: M.onTertiaryContainer,
  sf: M.surface,
  os: M.onSurface,
  osv: M.onSurfaceVariant,
  sc: M.surfaceContainer,
  sch: M.surfaceContainerHigh,
  schh: M.surfaceContainerHighest,
  o: M.outline,
  ov: M.outlineVariant,
};
/** `pi` and `ti` are "ink": the dark primary and tertiary, for icons and lines on a surface. */
export type Theme = Record<keyof typeof ROLES | 'pi' | 'ti', string>;

/* Material fills buttons with tone 40 in light mode. For yellow, tone 40 is olive brown.
   So yellow hues move up to tone 82, and the text on them becomes dark. */
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
export const yellowness = (hue: number) => smooth(52, 86, hue) * (1 - smooth(104, 130, hue));

function fill([hue, chroma]: HueChroma) {
  const w = yellowness(hue);
  if (w === 0) return null;
  const tone = 40 + 42 * w,
    colors = palette([hue, chroma + 14 * w]);
  // White passes 4.5:1 up to tone 49. Above that, use the darkest tones.
  return {
    fill: hexFromArgb(colors.tone(tone)),
    on: hexFromArgb(colors.tone(tone < 49.5 ? 100 : tone < 60 ? 0 : 10)),
  };
}

function scheme(day: number, dark: boolean, source: Source) {
  const c = colorsOn(day),
    seed = Hct.from(c.p[0], c.p[1], 50);
  if (source === 'one') return new SchemeTonalSpot(seed, dark, 0);
  return new DynamicScheme({
    sourceColorHct: seed,
    variant: Variant.TONAL_SPOT,
    contrastLevel: 0,
    isDark: dark,
    primaryPalette: palette(c.p),
    secondaryPalette: palette(c.s),
    tertiaryPalette: palette(c.t),
    neutralPalette: palette([c.p[0], 7]),
    neutralVariantPalette: palette([c.p[0], 10]),
  });
}

export function themeOn(day: number, dark: boolean, source: Source): Theme {
  const m = scheme(day, dark, source),
    out = {} as Theme;
  for (const k in ROLES)
    out[k as keyof typeof ROLES] = hexFromArgb(ROLES[k as keyof typeof ROLES].getArgb(m));
  out.pi = out.p;
  out.ti = out.t;
  if (!dark) {
    const p = fill([m.primaryPalette.hue, m.primaryPalette.chroma]),
      t = fill([m.tertiaryPalette.hue, m.tertiaryPalette.chroma]);
    if (p) {
      out.p = p.fill;
      out.op = p.on;
    }
    if (t) {
      out.t = t.fill;
      out.ot = t.on;
    }
  }
  return out;
}

export function paint(el: HTMLElement, theme: Theme, dark: boolean) {
  for (const k in theme) el.style.setProperty('--' + k, theme[k as keyof Theme]);
  el.style.colorScheme = dark ? 'dark' : 'light';
}

/** One color of the year strip. */
export function stripColor(day: number, role: Role, source: Source) {
  const m = scheme(day, false, source);
  const [colors, tone] = {
    p: [m.primaryPalette, 64],
    s: [m.secondaryPalette, 62],
    t: [m.tertiaryPalette, 54],
  }[role] as [TonalPalette, number];
  const lift = role === 's' ? 0 : yellowness(colors.hue) * 16;
  return hexFromArgb(colors.tone(tone + lift));
}
