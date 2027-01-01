/* Drag or tap the year strip. A finger that moves up or down scrolls the page and does not change the date. */
const THUMB = 12,
  SLOP = 6;

export function dayAt(x: number, left: number, width: number, days: number) {
  const t = (x - left - THUMB / 2) / (width - THUMB);
  return Math.round(Math.min(1, Math.max(0, t)) * (days - 1));
}

export function dragStrip(
  strip: HTMLElement,
  input: HTMLInputElement,
  days: number,
  onDay: (day: number) => void,
) {
  let id = -1,
    startX = 0,
    active = false;
  const move = (e: PointerEvent) => {
    const r = strip.getBoundingClientRect();
    onDay(dayAt(e.clientX, r.left, r.width, days));
  };
  strip.addEventListener('pointerdown', (e) => {
    if (id !== -1 || e.button !== 0) return;
    id = e.pointerId;
    startX = e.clientX;
    active = e.pointerType === 'mouse';
    strip.setPointerCapture(id);
    if (active) {
      e.preventDefault();
      input.focus({ preventScroll: true });
      move(e);
    }
  });
  strip.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return;
    active ||= Math.abs(e.clientX - startX) > SLOP;
    if (active) move(e);
  });
  strip.addEventListener('pointerup', (e) => {
    if (e.pointerId === id) {
      move(e);
      id = -1;
    }
  });
  strip.addEventListener('pointercancel', (e) => {
    if (e.pointerId === id) id = -1;
  });
}
