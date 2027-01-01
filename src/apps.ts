/* The app mockups. They are pictures: each returns HTML for a screen of 412 x 900 dp, the size of a Pixel.
   apps.css scales the screen down, so all sizes here are real Android sizes.

   Only the parts that Material You controls use the color roles from theme.ts. Photos, album art, contact
   avatars and calendar events keep their own colors, as in the real apps.
   Use --p / --t for a filled shape, and --pi / --ti for an icon or a line on a surface. */
import cover from './art/cover.jpg';
import river from './art/river.jpg';
import { seasonDay } from './year';

export const icon = (n: string, c = '') => `<i${c && ` class="${c}"`}>${n}</i>`;
const icons = (...names: string[]) => names.map((n) => icon(n)).join('');

const status = /* HTML */ `<div class="status">
  <span>9:30</span><span class="cam"></span
  ><span>${icons('wifi', 'signal_cellular_alt', 'battery_full')}</span>
</div>`;

const navBar = (items: [string, string, string?][]) =>
  /* HTML */ `<div class="navbar">
    ${items
      .map(
        ([ic, text, badge], i) =>
          /* HTML */ `<div class="${i ? '' : 'on'}">
            <span>${icon(ic)}${badge ? `<em>${badge}</em>` : ''}</span>${text}
          </div>`,
      )
      .join('')}
  </div>`;

/* ---------- home screen ---------- */
const homeIcon = ([ic, text]: [string, string?]) =>
  `<div class="app"><span>${icon(ic)}</span>${text ? `<small>${text}</small>` : ''}</div>`;

const home = () =>
  /* HTML */ `<svg class="wall" viewBox="0 0 412 900" preserveAspectRatio="none">
      <rect width="412" height="900" fill="var(--pc)" />
      <circle cx="292" cy="300" r="118" fill="var(--tc)" />
      <path d="M0 470C90 400 150 430 230 480S360 500 412 440V900H0Z" fill="var(--s2)" />
      <path d="M0 600C70 530 170 540 250 590S370 620 412 580V900H0Z" fill="var(--p)" opacity=".2" />
      <path d="M0 760C110 700 210 715 290 742S380 742 412 726V900H0Z" fill="var(--p)" />
    </svg>
    <div class="home">
      ${status}
      <div class="glance">
        <div data-date="long"></div>
        <div>${icon('partly_cloudy_day')}<span data-date="temp"></span></div>
      </div>
      <div class="grid">
        ${(
          [
            ['mail', 'Mail'],
            ['calendar_month', 'Calendar'],
            ['photo_library', 'Photos'],
            ['map', 'Maps'],
            ['schedule', 'Clock'],
            ['calculate', 'Calculator'],
            ['music_note', 'Music'],
            ['settings', 'Settings'],
          ] as [string, string][]
        )
          .map(homeIcon)
          .join('')}
      </div>
      <div class="grid dock">
        ${([['call'], ['chat'], ['language'], ['photo_camera']] as [string][]).map(homeIcon).join('')}
      </div>
      <div class="homesearch">${icon('search')}<span></span>${icons('mic', 'center_focus_weak')}</div>
    </div>`;

/* ---------- notification shade ---------- */
const tile = (ic: string, on: boolean, title = '', sub = '') =>
  /* HTML */ `<div class="tile ${on ? 'on' : ''} ${title ? 'wide' : ''}">
    ${icon(ic)}${title && `<div><b>${title}</b><small>${sub}</small></div>`}
  </div>`;

const notice = (ic: string, app: string, time: string, title: string, text: string) =>
  /* HTML */ `<div class="notice">
    <span class="dot">${icon(ic)}</span>
    <div>
      <small>${app} · ${time}</small>
      <b>${title}</b>
      <p>${text}</p>
    </div>
    ${icon('keyboard_arrow_down', 'chev')}
  </div>`;

const shade = () =>
  /* HTML */ `${status}
    <div class="shade">
      <div class="clockrow"><b>9:30</b><span data-date="long"></span></div>
      <div class="bright">
        <div>${icon('brightness_6')}</div>
        <span></span>
        <div></div>
      </div>
      <div class="tiles">
        ${tile('wifi', true, 'Internet', 'Home')}${tile('bluetooth', true, 'Bluetooth', 'Headphones')}
        ${tile('flashlight_on', false)}${tile('do_not_disturb_on', false)}${tile('screen_rotation', true)}${tile('battery_saver', false)}
        ${tile('airplanemode_active', false, 'Flight mode', 'Off')}${tile('nightlight', false, 'Night light', 'Off')}
      </div>
      <div class="foot">${icon('edit')}<span></span>${icons('settings', 'power_settings_new')}</div>
      <div class="media">
        <img src="${cover}" alt="" />
        <div>
          <div class="mhead">${icon('music_note')}<span>${icon('headphones')}Headphones</span></div>
          <div class="mrow">
            <div>
              <b>Slow Morning</b>
              <p>Paper Boats</p>
            </div>
            <span class="mplay">${icon('pause')}</span>
          </div>
          <div class="mbar">
            ${icon('skip_previous')}<span><u></u></span>${icon('skip_next')}
          </div>
        </div>
      </div>
      <div class="notices">
        ${notice('chat', 'Messages', '4 min', 'Lucía Romero', 'Are we still on for the walk?')}
        ${notice('calendar_month', 'Calendar', '30 min', 'Dentist', 'Today at 10:30 · Calle Mayor 12')}
      </div>
      <div class="clear"><span>History</span><span>Clear all</span></div>
    </div>`;

/* ---------- messages ---------- */
const messages = () =>
  /* HTML */ `${status}
    <div class="appbar chat">
      ${icon('arrow_back')}<span class="face" style="background:#7b5ea7">L</span
      ><b>Lucía Romero</b>${icons('videocam', 'call', 'more_vert')}
    </div>
    <div class="thread">
      <time>Today · 09:12</time>
      <p class="in first">Good morning! I am at the river</p>
      <img class="in" src="${river}" alt="" />
      <p class="in last">Look at the light 😍</p>
      <p class="out first">Wow, that is beautiful</p>
      <p class="out last">Are you there on Saturday too? I want to take some photos</p>
      <p class="in only">Yes! Meet at the bridge at 8?</p>
      <p class="out only">Perfect, I will bring coffee</p>
      <small>09:26 · Read</small>
    </div>
    <div class="compose">
      <div>${icon('add_circle')}<span>RCS message</span>${icons('mood', 'image')}</div>
      <span class="send">${icon('mic')}</span>
    </div>`;

/* ---------- calendar ---------- */
/* Calendar apps keep the color of each calendar, so these are fixed: [background, text]. */
const EVENT = { blue: '#039be5', green: '#0b8043', red: '#d50000', purple: '#8e24aa', orange: '#ef6c00' };
type EventColor = keyof typeof EVENT;
const event = (c: EventColor, title: string, time: string) =>
  `<div class="event" style="background:color-mix(in srgb,${EVENT[c]} 82%,#000)"><b>${title}</b><span>${time}</span></div>`;
const agenda = (n: number, events: string) =>
  /* HTML */ `<div class="agenda ${n ? '' : 'now'}">
    <div data-date="day${n}"></div>
    <div>${events}</div>
  </div>`;

const calendar = () =>
  /* HTML */ `${status}
    <div class="appbar cal">
      ${icon('menu')}<b><span data-date="month"></span>${icon('arrow_drop_up')}</b>${icon('search')}<span
        class="today"
        data-date="num"
      ></span
      ><span class="face" style="background:#00796b">J</span>
    </div>
    <div class="month" data-date="grid"></div>
    <div class="agendas">
      ${agenda(0, event('blue', 'Swim training', '07:00 – 08:15') + event('purple', 'Dentist', '10:30 – 11:00 · Calle Mayor 12') + event('green', 'Lunch with Marta', '14:00 – 15:30'))}
      ${agenda(1, event('blue', 'Project review', '12:00 – 12:45') + event('orange', 'Film night', '21:30 – 23:30'))}
      ${agenda(2, event('green', 'Walk by the river', '08:00 – 11:00'))}
    </div>
    <div class="fab">${icon('add')}</div>`;

/* ---------- clock ---------- */
const alarm = (time: string, label: string, days: string, on: boolean) =>
  /* HTML */ `<div class="alarm ${on ? 'on' : ''}">
    <div>
      ${label && `<small>${label}</small>`}
      <div class="time">${time}</div>
      <small>${days}</small>
    </div>
    <div class="side">
      ${icon('keyboard_arrow_down')}<span class="switch">${on ? icon('check') : '<i></i>'}</span>
    </div>
  </div>`;

const clock = () =>
  /* HTML */ `${status}
    <div class="appbar big"><b>Alarm</b>${icon('more_vert')}</div>
    <div class="alarms">
      ${alarm('06:45', 'Swim', 'Mon, Wed, Fri', true)}${alarm('07:30', '', 'Tue, Thu', true)}${alarm('09:15', 'Weekend', 'Sat, Sun', false)}${alarm('14:00', 'Nap', 'Not scheduled', false)}
    </div>
    <div class="fab mid">${icon('add')}</div>
    ${navBar([
      ['alarm', 'Alarm'],
      ['schedule', 'Clock'],
      ['hourglass_empty', 'Timer'],
      ['timer', 'Stopwatch'],
      ['bed', 'Bedtime'],
    ])}`;

/* ---------- calculator ---------- */
const KEYPAD = [
  'AC',
  '( )',
  '%',
  '÷',
  '7',
  '8',
  '9',
  '×',
  '4',
  '5',
  '6',
  '−',
  '1',
  '2',
  '3',
  '+',
  '0',
  '.',
  'del',
  '=',
];
const keyClass = (i: number) => (i === 0 ? 'ac' : i === 19 ? 'eq' : i < 3 || i % 4 === 3 ? 'op' : '');

const calculator = () =>
  /* HTML */ `<div class="display">
      ${status}
      <div class="appbar">${icon('history')}<b></b>${icon('more_vert')}</div>
      <div class="sum">365÷4<span></span></div>
      <div class="result">91.25</div>
    </div>
    <div class="sci">
      <span>√</span><span>π</span><span>^</span><span>!</span>${icon('keyboard_arrow_down')}
    </div>
    <div class="keys">
      ${KEYPAD.map((k, i) => `<div class="${keyClass(i)}">${k === 'del' ? icon('backspace') : k}</div>`).join('')}
    </div>`;

/* ---------- mail ---------- */
type Letter = [
  initial: string,
  color: string,
  from: string,
  time: string,
  subject: string,
  text: string,
  unread?: boolean,
];
const LETTERS: Letter[] = [
  [
    'M',
    '#c2185b',
    'Marta Ruiz',
    '09:21',
    'Photos from Sunday',
    'Here are the ones from the beach. The last',
    true,
  ],
  [
    'C',
    '#1976d2',
    'City Library',
    '08:12',
    'Your book is due on Friday',
    'You can renew it online until',
    true,
  ],
  [
    'T',
    '#00796b',
    'Train tickets',
    '07:55',
    'Your trip to Valencia',
    'Your tickets are attached. Coach 4, seat',
  ],
  [
    'Á',
    '#f57c00',
    'Álvaro, me 3',
    'Yesterday',
    'Re: The new color idea',
    'I like the version with the sea blue',
  ],
  [
    'N',
    '#388e3c',
    'Garden nursery',
    'Yesterday',
    'What to plant this week',
    'Our short list for small balconies',
  ],
  ['S', '#5c6bc0', 'Swim club', 'Mon', 'Pool closed on Monday', 'The 25 m pool is closed for repairs'],
  ['P', '#7b5ea7', 'Paula Vidal', 'Sun', 'Dinner next week?', 'We found a small place near the market'],
];
const STAR =
  '<svg class="star" viewBox="0 0 24 24"><path d="m12 4 2.4 5.2 5.6.7-4.1 3.9 1 5.6-4.9-2.8-4.9 2.8 1-5.6L4 9.9l5.6-.7z"/></svg>';
const letter = ([initial, color, from, time, subject, text, unread]: Letter, i: number) =>
  /* HTML */ `<div class="letter ${unread ? 'unread' : ''}">
    <span class="face" style="background:${color}">${initial}</span>
    <div>
      <div class="from"><span>${from}</span><small>${time}</small></div>
      <div class="subject">${subject}</div>
      <div class="text"><span>${text}</span>${i === 2 ? icon('star', 'star') : STAR}</div>
    </div>
  </div>`;

const mail = () =>
  /* HTML */ `${status}
    <div class="mailsearch">
      ${icon('menu')}<span>Search in mail</span><span class="face" style="background:#00796b">J</span>
    </div>
    <div class="label">Primary</div>
    ${LETTERS.map(letter).join('')}
    <div class="fab text">${icon('edit')}Compose</div>
    ${navBar([
      ['mail', 'Mail', '2'],
      ['videocam', 'Meet'],
    ])}`;

/* ---------- music ---------- */
const music = () =>
  /* HTML */ `${status}
    <div class="appbar">
      ${icon('keyboard_arrow_down')}<b class="center"><small>Playing from</small>Morning mix</b
      >${icon('more_vert')}
    </div>
    <img class="cover" src="${cover}" alt="" />
    <div class="song">
      <div>
        <b>Slow Morning</b>
        <p>Paper Boats</p>
      </div>
      ${icon('favorite', 'liked')}
    </div>
    <svg class="wave" viewBox="0 0 364 20">
      <path d="M3 10q9-11 18 0t18 0 18 0 18 0 18 0 18 0 18 0 18 0" />
      <path class="rest" d="M163 10H358" />
      <rect x="151" width="4" height="20" rx="2" />
      <circle cx="360" cy="10" r="2" />
    </svg>
    <div class="times"><span>1:24</span><span>3:31</span></div>
    <div class="controls">
      <span>${icon('skip_previous')}</span><span class="play">${icon('pause')}</span
      ><span>${icon('skip_next')}</span>
    </div>
    <div class="extras">${icons('shuffle', 'repeat', 'cast', 'playlist_add')}</div>
    <div class="upnext"><span class="on">Up next</span><span>Lyrics</span><span>Related</span></div>`;

export const APPS: Record<string, () => string> = {
  'Home screen': home,
  'Quick settings': shade,
  Messages: messages,
  Calendar: calendar,
  Clock: clock,
  Calculator: calculator,
  Mail: mail,
  Music: music,
};

export const phone = (n: string) =>
  /* HTML */ `<div class="ph" aria-hidden="true">
    <div class="scr a-${n.split(' ')[0]!.toLowerCase()}">
      ${APPS[n]!()}
      <div class="handle"></div>
    </div>
  </div>`;

/* ---------- dates inside the apps ---------- */
/* 2027 has 365 days, so each day of the strip is one real date. */
export const dateOf = (day: number) => new Date(Date.UTC(2027, 0, 1 + day));
/* To make a formatter is slow, so make each one only once. */
const format = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { ...o, timeZone: 'UTC' });
const LONG = format({ weekday: 'short', day: 'numeric', month: 'short' });
const MONTH = format({ month: 'long' });
const WEEKDAY = format({ weekday: 'short' });

export function monthGrid(day: number) {
  const d = dateOf(day),
    today = d.getUTCDate(),
    month = d.getUTCMonth();
  const blanks = (new Date(Date.UTC(2027, month, 1)).getUTCDay() + 6) % 7;
  const length = new Date(Date.UTC(2027, month + 1, 0)).getUTCDate();
  return (
    [...'MTWTFSS'].map((x) => `<small>${x}</small>`).join('') +
    '<span></span>'.repeat(blanks) +
    Array.from({ length }, (_, i) => `<span${i + 1 === today ? ' class="now"' : ''}>${i + 1}</span>`).join('')
  );
}

/** Put the date of the year strip into the apps: the home screen, the notification shade and the calendar. */
export function setDates(root: ParentNode, day: number, south: boolean) {
  const d = dateOf(day);
  const values: Record<string, () => string> = {
    long: () => LONG.format(d),
    month: () => MONTH.format(d),
    num: () => String(d.getUTCDate()),
    // A simple curve: about 10° in January and 30° in July.
    temp: () => `${Math.round(20 - 10 * Math.cos(((seasonDay(day, south) - 20) / 365) * 2 * Math.PI))}°C`,
    grid: () => monthGrid(day),
  };
  for (const n of [0, 1, 2]) {
    const e = dateOf(day + n);
    values[`day${n}`] = () => `<small>${WEEKDAY.format(e)}</small><b>${e.getUTCDate()}</b>`;
  }
  for (const el of root.querySelectorAll<HTMLElement>('[data-date]'))
    el.innerHTML = values[el.dataset.date!]!();
}
