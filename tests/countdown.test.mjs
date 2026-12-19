import test from 'node:test';
import assert from 'node:assert/strict';
import { getCountdown, weddingInstant } from '../src/countdown.js';

test('countdown preserves the Orlando ceremony instant across time zones', () => {
  const sameInstant = Date.parse('2027-04-15T09:52:00-07:00');
  assert.equal(sameInstant, Date.parse('2027-04-15T12:52:00-04:00'));
  assert.deepEqual(getCountdown(sameInstant), { days: 1, hours: 3, minutes: 8 });
  assert.deepEqual(getCountdown(Date.parse('2027-04-16T15:15:00-04:00')), { days: 0, hours: 0, minutes: 45 });
  assert.deepEqual(getCountdown(weddingInstant), { days: 0, hours: 0, minutes: 0 });
  assert.deepEqual(getCountdown(weddingInstant + 3_600_000), { days: 0, hours: 0, minutes: 0 });
});
