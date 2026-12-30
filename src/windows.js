// The slipway only has enough water for a while either side of high water.
const HOURS_EITHER_SIDE = 2;
const MIN_HEIGHT = 3.5;

const clock = (minutes) => {
  const wrapped = ((minutes % 1440) + 1440) % 1440;
  const h = String(Math.floor(wrapped / 60)).padStart(2, '0');
  return `${h}:${String(wrapped % 60).padStart(2, '0')}`;
};

/** Launch windows for one day's events. Small high tides don't count. */
export function launchWindows(events, { hours = HOURS_EITHER_SIDE, minHeight = MIN_HEIGHT } = {}) {
  return events
    .filter((e) => e.type === 'High' && e.height >= minHeight)
    .map((e) => {
      const [h, m] = e.time.slice(11, 16).split(':').map(Number);
      const middle = h * 60 + m;
      return { from: clock(middle - hours * 60), to: clock(middle + hours * 60) };
    });
}

export function formatWindows(days) {
  const lines = ['', 'Launching'];
  for (const [day, events] of days) {
    const spans = launchWindows(events).map((w) => `${w.from} to ${w.to}`);
    lines.push(`${day}  ${spans.join(', ') || 'not enough water'}`);
  }
  return lines.join('\n');
}
