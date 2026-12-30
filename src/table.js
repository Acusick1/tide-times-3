const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function dayLabel(day) {
  return `${WEEKDAYS[new Date(`${day}T00:00:00Z`).getUTCDay()]} ${day.slice(8)}/${day.slice(5, 7)}`;
}

export function formatTable(station, days) {
  const lines = [`Tides for ${station}`, '', 'Day        Time   Tide  Height'];
  for (const [day, events] of days) {
    events.forEach((event, i) => {
      const label = i === 0 ? dayLabel(day) : '';
      const height = `${event.height.toFixed(1)} m`;
      lines.push(`${label.padEnd(10)} ${event.time.slice(11, 16)}  ${event.type.padEnd(4)}  ${height}`);
    });
  }
  if (days.size === 0) lines.push('No predictions available.');
  return lines.join('\n');
}
