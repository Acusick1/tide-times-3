import { readConfig } from './config.js';
import { createClient } from './client.js';
import { byDay } from './predictions.js';
import { formatTable } from './table.js';
import { formatWindows } from './windows.js';

const [station, days = '3'] = process.argv.slice(2);

async function main() {
  const count = Number(days);
  if (!station || !Number.isInteger(count) || count < 1 || count > 7) {
    console.error('usage: node src/cli.js <station> [days 1-7]');
    return 2;
  }
  const client = createClient(readConfig());
  const payload = await client.predictions(station, count);
  const tides = byDay(payload);
  console.log(formatTable(station, tides));
  if (tides.size > 0) console.log(formatWindows(tides));
  return 0;
}

main().then(
  (code) => {
    process.exitCode = code;
  },
  (error) => {
    console.error(error.message);
    process.exitCode = 1;
  },
);
