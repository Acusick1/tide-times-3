import { test } from 'node:test';
import assert from 'node:assert/strict';
import { launchWindows, formatWindows } from '../src/windows.js';

const high = (time, height) => ({ time: `2027-01-02T${time}`, type: 'High', height });

test('two hours either side of a big enough high water', () => {
  assert.deepEqual(launchWindows([high('05:30', 4.6), high('18:00', 3.1)]), [{ from: '03:30', to: '07:30' }]);
});

test('says when there is not enough water', () => {
  assert.match(formatWindows(new Map([['2027-01-02', [high('05:30', 2)]]])), /not enough water/);
});
