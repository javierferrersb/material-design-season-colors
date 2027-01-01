/* The app mockups. They are pictures: each returns HTML that uses the color roles from theme.ts.
   Use --p / --t for a filled shape, and --pi / --ti for an icon or a line on a surface. */
export const icon = (n: string) => `<i>${n}</i>`;
const av = (t: string, c: string) => /* HTML */ `<div class="av ${c}">${t}</div>`;
const bar = /* HTML */ `<div class="st">
  <span>9:41</span><span>${icon('signal_cellular_alt')}${icon('wifi')}${icon('battery_full')}</span>
</div>`;
const tabs = (a: [string, string][], on: number) =>
  /* HTML */ `<div class="tabs">
    ${a.map((x, i) => `<div class="${i === on ? 'on' : ''}">${icon(x[0])}${x[1]}</div>`).join('')}
  </div>`;
const row = (a: string, b: string, c: string, right = '') =>
  /* HTML */ `<div class="r pd" style="padding-block:8px">
    ${a}
    <div class="g1">
      <b>${b}</b><small style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c}</small>
    </div>
    ${right}
  </div>`;
const tile = (ic: string, a: string, b: string, on = false) =>
  /* HTML */ `<div
    class="r ${on ? 'P' : 'H'}"
    style="border-radius:${on ? 18 : 30}px;padding:0 12px;height:58px;gap:9px"
  >
    ${icon(ic)}
    <div><b>${a}</b><small>${b}</small></div>
  </div>`;
const slide = (ic: string, w: number) =>
  /* HTML */ `<div class="r" style="gap:4px;height:44px">
    <div class="P r" style="width:${w}%;height:100%;border-radius:16px 5px 5px 16px;padding-left:12px">
      ${icon(ic)}
    </div>
    <div style="width:4px;height:52px;border-radius:2px;background:var(--pi)"></div>
    <div class="SC g1" style="height:100%;border-radius:5px 16px 16px 5px"></div>
  </div>`;
export const APPS: Record<string, () => string> = {
  'Home screen': () =>
    /* HTML */ `<svg
        viewBox="0 0 274 586"
        preserveAspectRatio="none"
        style="position:absolute;inset:0;width:100%;height:100%"
      >
        <rect width="274" height="586" fill="var(--pc)" />
        <circle cx="214" cy="150" r="92" fill="var(--tc)" />
        <path d="M0 330Q70 250 150 320T274 290V586H0Z" fill="var(--s2)" />
        <path d="M0 430Q90 340 180 420T274 400V586H0Z" fill="var(--p)" opacity=".55" />
        <path d="M0 520Q110 440 274 510V586H0Z" fill="var(--p)" />
      </svg>
      <div style="position:relative;display:flex;flex-direction:column;height:100%;color:var(--opc)">
        ${bar}
        <div class="pd" style="padding-top:22px">
          <div style="font-size:58px;line-height:.95;font-weight:600;letter-spacing:-.04em">9:41</div>
          <div style="font-size:15px;font-weight:500;margin-top:6px">12° and clear</div>
        </div>
        <div
          style="margin:auto 14px 14px;display:grid;grid-template-columns:repeat(4,1fr);gap:16px 10px;justify-items:center"
        >
          ${['photo_camera', 'map', 'music_note', 'calendar_month', 'mail', 'schedule', 'calculate', 'settings'].map((x) => /* HTML */ `<div class="av PC" style="width:50px;height:50px;background:var(--sf);color:var(--pi)">${icon(x)}</div>`).join('')}
        </div>
        <div class="srch" style="margin:0 14px 26px;background:var(--sf);color:var(--pi)">
          ${icon('search')}<span style="margin-left:auto">${icon('mic')}</span>
        </div>
      </div>`,
  'Quick settings': () =>
    /* HTML */ `${bar}
      <div class="pd" style="display:grid;gap:9px;padding-top:8px">
        <div class="r sp" style="font-size:17px"><b>9:41</b>${icon('settings')}</div>
        ${slide('brightness_6', 62)}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${tile('wifi', 'Internet', 'Home', true)}${tile('bluetooth', 'Bluetooth', 'Headphones', true)}${tile('flashlight_on', 'Flashlight', 'Off')}${tile('do_not_disturb_on', 'Modes', 'Off')}${tile('contrast', 'Dark theme', 'Automatic')}${tile('battery_saver', 'Battery saver', 'Off')}
        </div>
        <div class="TC" style="border-radius:24px;padding:14px">
          <div class="r">
            ${av(icon('music_note'), 'T')}
            <div class="g1"><b>Slow Morning</b><small>Paper Boats</small></div>
            ${av(icon('pause'), 'T')}
          </div>
          <div
            style="height:4px;border-radius:2px;margin-top:14px;background:linear-gradient(90deg,var(--ti) 40%,var(--ov) 0)"
          ></div>
        </div>
        <div class="C" style="border-radius:24px;padding:4px 0">
          ${row(av('L', 'PC'), 'Lucía', 'Are we still on for the walk?')}${row(av(icon('event'), 'SC'), 'Dentist', 'Tomorrow at 10:30')}
        </div>
      </div>`,
  Messages: () =>
    /* HTML */ `${bar}
      <div class="r pd" style="padding-block:6px 10px">
        ${icon('arrow_back')}${av('L', 'TC')}<b class="g1" style="font-size:16px">Lucía</b
        >${icon('videocam')}${icon('call')}
      </div>
      <div class="pd" style="display:flex;flex-direction:column;flex:1">
        <small style="text-align:center;margin:8px">Today, 9:12</small>
        <div class="bub H">Did you see the trees by the river?</div>
        <div class="bub H">They changed in one week</div>
        <div class="bub P me" style="margin-top:12px">I know! I took the long way home for it</div>
        <div class="bub P me">Walk on Saturday?</div>
        <div class="bub H" style="margin-top:12px;padding:5px;width:180px">
          <svg viewBox="0 0 170 96" style="display:block;border-radius:16px;width:100%">
            <rect width="170" height="96" fill="var(--tc)" />
            <circle cx="128" cy="30" r="15" fill="var(--t)" />
            <path d="M0 70Q45 34 90 66T170 54V96H0Z" fill="var(--s)" />
            <path d="M0 86Q60 58 170 82V96H0Z" fill="var(--p)" />
          </svg>
        </div>
        <div class="bub H">Yes. Meet here at 10</div>
        <div class="bub P me" style="margin-top:12px">Perfect</div>
      </div>
      <div class="srch" style="margin-bottom:24px">
        ${icon('add_circle')}Message<span class="av P" style="margin-left:auto"
          >${icon('send').replace('<i', '<i style="font-size:16px"')}</span
        >
      </div>`,
  Calendar: () => {
    const ev: Record<number, string> = { 3: 'PC', 8: 'TC', 9: 'TC', 14: 'SC', 21: 'PC', 25: 'TC', 28: 'SC' };
    return /* HTML */ `${bar}
      <div class="r pd" style="padding-block:6px 10px;font-size:20px">
        ${icon('menu')}<b class="g1">This month</b>${icon('search')}${av('J', 'T')}
      </div>
      <div class="pd" style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;row-gap:3px">
        ${[...'MTWTFSS'].map((x) => `<small>${x}</small>`).join('')}${Array.from({ length: 35 }, (_, i) => {
          const n = i - 1;
          return n < 1 || n > 31
            ? '<span></span>'
            : `<span class="${n == 17 ? 'P' : ev[n] || ''}" style="width:32px;height:32px;line-height:32px;margin:auto;border-radius:${n == 17 ? '50%' : '11px'};font-weight:${n == 17 ? 700 : 400}">${n}</span>`;
        }).join('')}
      </div>
      <div class="pd" style="display:grid;gap:6px;margin-top:14px">
        ${[
          ['PC', 'Swim training', '7:00 – 8:15'],
          ['TC', 'Lunch with Marta', '14:00 – 15:30'],
          ['SC', 'Project review', '17:00 – 17:45'],
          ['P', 'Film night', '21:30'],
        ]
          .map(
            (e) =>
              /* HTML */ `<div class="${e[0]}" style="border-radius:14px;padding:8px 13px">
                <b>${e[1]}</b><small>${e[2]}</small>
              </div>`,
          )
          .join('')}
      </div>
      <div class="fab PC" style="bottom:26px;background:var(--t);color:var(--ot)">${icon('add')}</div>`;
  },
  Clock: () =>
    /* HTML */ `${bar}
      <div class="pd" style="font-size:24px;padding-block:10px 12px"><b>Alarms</b></div>
      <div class="pd" style="display:grid;gap:8px">
        ${[
          ['6:45', 'Mon to Fri', 1],
          ['8:30', 'Saturday', 1],
          ['9:15', 'Sunday', 0],
          ['22:30', 'Bedtime', 1],
        ]
          .map(
            (a) =>
              `<div class="r sp ${a[2] ? 'PC' : 'C'}" style="border-radius:24px;padding:12px 16px"><div><div style="font-size:32px;line-height:1.1;font-weight:500;letter-spacing:-.02em">${a[0]}</div><small>${a[1]}</small></div><div style="width:46px;height:28px;border-radius:14px;padding:4px;background:var(${a[2] ? '--p' : '--schh'});${a[2] ? '' : 'box-shadow:inset 0 0 0 2px var(--o)'}"><div style="width:20px;height:20px;border-radius:50%;margin-left:${a[2] ? 18 : 0}px;background:var(${a[2] ? '--op' : '--o'})"></div></div></div>`,
          )
          .join('')}
      </div>
      <div class="fab T" style="left:50%;right:auto;translate:-50%;border-radius:26px;padding:16px 26px">
        ${icon('add')}
      </div>
      ${tabs(
        [
          ['alarm', 'Alarm'],
          ['schedule', 'Clock'],
          ['hourglass_empty', 'Timer'],
          ['timer', 'Stopwatch'],
        ],
        0,
      )}`,
  Calculator: () =>
    /* HTML */ `${bar}
      <div
        style="flex:1;background:var(--sch);border-radius:0 0 28px 28px;padding:20px;text-align:right;display:flex;flex-direction:column;justify-content:flex-end"
      >
        <div style="font-size:22px;color:var(--osv)">365 ÷ 4</div>
        <div style="font-size:54px;line-height:1.1;letter-spacing:-.03em">91.25</div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px;padding:14px 12px 26px">
        ${['AC', '( )', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '⌫', '='].map((k, i) => /* HTML */ `<div class="${i == 0 ? 'TC' : i == 19 ? 'P' : i % 4 == 3 || i < 3 ? 'SC' : 'C'}" style="height:57px;display:grid;place-items:center;font-size:22px;border-radius:${i == 19 ? 18 : 29}px">${k}</div>`).join('')}
      </div>`,
  Mail: () =>
    /* HTML */ `${bar}
      <div class="srch">${icon('menu')}Search in mail${av('J', 'P')}</div>
      ${[
        ['M', 'PC', 'Marta Ruiz', 'Photos from Sunday'],
        ['C', 'TC', 'City Library', 'Your book is due on Friday'],
        ['T', 'SC', 'Train tickets', 'Your trip to Valencia'],
        ['A', 'P', 'Álvaro', 'Re: the new color idea'],
        ['N', 'TC', 'Nursery', 'What to plant this week'],
        ['S', 'T', 'Swim club', 'Pool closed on Monday'],
      ]
        .map((m, i) =>
          row(
            av(m[0]!, m[1]!),
            m[2]!,
            m[3]!,
            `<small>${['9:30', '8:12', '7:55', 'Tue', 'Tue', 'Mon', 'Sun'][i]}</small>`,
          ),
        )
        .join('')}
      <div class="fab PC">${icon('edit')}Compose</div>
      ${tabs(
        [
          ['mail', 'Mail'],
          ['chat_bubble', 'Chat'],
          ['videocam', 'Meet'],
        ],
        0,
      )}`,
  Music: () =>
    /* HTML */ `${bar}
      <div class="r sp pd" style="padding-block:6px 12px">
        ${icon('keyboard_arrow_down')}<b>Now playing</b>${icon('more_vert')}
      </div>
      <div class="pd">
        <svg viewBox="0 0 246 246" style="display:block;width:100%;border-radius:28px">
          <rect width="246" height="246" fill="var(--p)" />
          <circle cx="123" cy="123" r="92" fill="var(--pc)" />
          <circle cx="123" cy="123" r="62" fill="var(--t)" />
          <circle cx="123" cy="123" r="34" fill="var(--tc)" />
          <path d="M0 178Q70 128 130 176T246 164V246H0Z" fill="var(--s)" />
        </svg>
        <div class="r sp" style="margin-top:18px">
          <div>
            <div style="font-size:22px;font-weight:600">Slow Morning</div>
            <small style="font-size:14px">Paper Boats</small>
          </div>
          <span style="color:var(--ti)">${icon('favorite')}</span>
        </div>
        <svg viewBox="0 0 246 16" style="display:block;width:100%;margin-top:14px">
          <path
            d="M2 8q7-9 14 0t14 0 14 0 14 0 14 0 14 0 14 0"
            fill="none"
            stroke="var(--pi)"
            stroke-width="4"
            stroke-linecap="round"
          />
          <path d="M112 8H244" stroke="var(--s2)" stroke-width="4" stroke-linecap="round" />
          <rect x="103" width="4" height="16" rx="2" fill="var(--pi)" />
        </svg>
        <div class="r sp"><small>1:24</small><small>3:31</small></div>
        <div class="r" style="gap:7px;margin-top:12px;height:68px">
          <div class="SC" style="flex:1;height:100%;border-radius:34px;display:grid;place-items:center">
            ${icon('skip_previous')}
          </div>
          <div class="P" style="flex:1.6;height:100%;border-radius:22px;display:grid;place-items:center">
            ${icon('pause')}
          </div>
          <div class="SC" style="flex:1;height:100%;border-radius:34px;display:grid;place-items:center">
            ${icon('skip_next')}
          </div>
        </div>
      </div>`,
};
export const phone = (n: string) =>
  /* HTML */ `<div class="ph" aria-hidden="true">
    ${APPS[n]!()}
    <div class="nav" style="${n === 'Home screen' ? 'background:var(--op)' : ''}"></div>
  </div>`;
