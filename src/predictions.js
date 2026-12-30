/** Turn the provider's payload into events in time order, grouped by day. */
export function byDay(payload) {
  const events = (payload.predictions ?? [])
    .map((p) => ({ time: p.time, type: p.type === 'H' ? 'High' : 'Low', height: Number(p.height) }))
    .sort((a, b) => a.time.localeCompare(b.time));

  const days = new Map();
  for (const event of events) {
    const day = event.time.slice(0, 10);
    if (!days.has(day)) days.set(day, []);
    days.get(day).push(event);
  }
  return days;
}
