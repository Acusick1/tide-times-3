import { test } from 'node:test';
import assert from 'node:assert/strict';
import { byDay } from '../src/predictions.js';
import { formatTable } from '../src/table.js';

const payload = {
  predictions: [
    { time: '2027-01-02T11:48', type: 'L', height: '0.9' },
    { time: '2027-01-02T05:31', type: 'H', height: '4.62' },
  ],
};

test('groups by day in time order', () => {
  const events = byDay(payload).get('2027-01-02');
  assert.deepEqual(events.map((e) => e.type), ['High', 'Low']);
});

test('prints the day once', () => {
  const text = formatTable('harbour-east', byDay(payload));
  assert.equal(text.match(/Sat 02\/01/g).length, 1);
  assert.match(text, /05:31 {2}High {2}4\.6 m/);
});

test('copes with an empty reply', () => {
  assert.match(formatTable('x', byDay({})), /No predictions/);
});
