import './style.css';
import './apps.css';
import { APPS, dateOf, icon, phone, setDates } from './apps';
import { dragStrip } from './strip';
import { paint, stripColor, themeOn, type Source } from './theme';
import { DAYS, KEYS, colorsOn, dayOfYear, mod, seasonDay, type Role } from './year';

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const FOUR = [
  ['Winter', 'Frost'],
  ['Spring', 'New leaf'],
  ['Summer', 'High sun'],
  ['Autumn', 'Turning leaves'],
] as const;
const YEAR_MS = 24000;

const state = {
  day: dayOfYear(new Date()),
  src: 'three',
  mode: matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light',
  hemi: 'north',
  app: 'Messages',
};
type Choice = 'src' | 'mode' | 'hemi' | 'app';
const dark = () => state.mode === 'dark';
const source = () => state.src as Source;
const season = (day: number) => seasonDay(day, state.hemi === 'south');

const choice = (id: Choice, label: string, options: [string, string][]) =>
  `<fieldset class="seg" id="${id}"><legend class="sr">${label}</legend>${options
    .map(
      ([v, text]) =>
        `<label><input type="radio" name="${id}" value="${v}" ${v === state[id] ? 'checked' : ''}><span>${text}</span></label>`,
    )
    .join('')}</fieldset>`;

function drawDay() {
  const d = season(state.day),
    { near } = colorsOn(d),
    theme = themeOn(d, dark(), source());
  const text = dateOf(state.day).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });
  paint(document.documentElement, theme, dark());
  setDates($('apps'), state.day, state.hemi === 'south');
  document.querySelector<HTMLMetaElement>('meta[name=theme-color]')!.content = theme.pc;
  $('date').textContent = text;
  $('name').textContent = near.name;
  $('note').textContent = near.note;
  const input = $<HTMLInputElement>('day');
  input.value = String(state.day);
  input.setAttribute('aria-valuetext', `${text}, ${near.name}`);
}

function drawStrip() {
  const stops = (r: Role) =>
    Array.from({ length: 74 }, (_, i) => stripColor(season(Math.min(DAYS - 1, i * 5)), r, source())).join();
  $('bands').innerHTML = (['p', 's', 't'] as const)
    .map((r) => `<div style="background:linear-gradient(90deg,${stops(r)})"></div>`)
    .join('');
}

function drawFour() {
  $('four').innerHTML = FOUR.map(
    ([name, key]) =>
      `<figure>${phone(state.app)}<figcaption>${name}: ${key.toLowerCase()}</figcaption></figure>`,
  ).join('');
  [...$('four').children].forEach((el, i) => {
    const day = KEYS.find((k) => k.name === FOUR[i]![1])!.day;
    setDates(el, day, false);
    paint(el.firstElementChild as HTMLElement, themeOn(day, dark(), source()), dark());
  });
}

/* Many pointer events can arrive in one frame. Paint once. */
let frame = 0;
function setDay(day: number) {
  state.day = day;
  frame ||= requestAnimationFrame(() => {
    frame = 0;
    drawDay();
  });
}

let playing = 0;
function play(on: boolean) {
  cancelAnimationFrame(playing);
  playing = 0;
  $('play').innerHTML =
    `${icon(on ? 'pause' : 'play_arrow').replace('<i', '<i aria-hidden="true"')}<span>${on ? 'Pause' : 'Play the year'}</span>`;
  if (!on) return;
  let last = performance.now(),
    pos = state.day;
  const step = (now: number) => {
    // A hidden tab stops the frames. Do not jump over that time.
    pos = mod(pos + (Math.min(100, Math.max(0, now - last)) * DAYS) / YEAR_MS, DAYS);
    last = now;
    const day = Math.floor(pos);
    if (day !== state.day) {
      state.day = day;
      drawDay();
    }
    playing = requestAnimationFrame(step);
  };
  playing = requestAnimationFrame(step);
}
const pick = (day: number) => {
  if (playing) play(false);
  setDay(mod(day, DAYS));
};

$('ctl').insertAdjacentHTML(
  'beforeend',
  choice('src', 'Color source', [
    ['three', 'Three colors'],
    ['one', 'One seed'],
  ]) +
    choice('mode', 'Theme', [
      ['light', 'Light'],
      ['dark', 'Dark'],
    ]) +
    choice('hemi', 'Hemisphere', [
      ['north', 'North'],
      ['south', 'South'],
    ]),
);
$('pick').innerHTML = choice(
  'app',
  'App',
  Object.keys(APPS).map((a) => [a, a]),
);
$('months').innerHTML = MONTHS.map((m) => `<span>${m}</span>`).join('');
$('apps').innerHTML = Object.keys(APPS)
  .map((n) => `<figure>${phone(n)}<figcaption>${n}</figcaption></figure>`)
  .join('');

$('play').addEventListener('click', () => play(!playing));
$('prev').addEventListener('click', () => pick(state.day - 1));
$('next').addEventListener('click', () => pick(state.day + 1));
$('day').addEventListener('input', (e) => pick(+(e.target as HTMLInputElement).value));
dragStrip($('year'), $<HTMLInputElement>('day'), DAYS, pick);
for (const id of ['src', 'mode', 'hemi', 'app'] as const) {
  $(id).addEventListener('change', (e) => {
    state[id] = (e.target as HTMLInputElement).value;
    if (id === 'app') return drawFour();
    drawStrip();
    drawDay();
    drawFour();
  });
}

play(false);
drawStrip();
drawDay();
drawFour();
