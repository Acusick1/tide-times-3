import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createClient, TideError } from '../src/client.js';
import { readConfig } from '../src/config.js';

const reply = (status, body) => ({ ok: status < 300, status, json: async () => body });

test('asks for the station and number of days', async () => {
  let asked;
  const http = async (url) => {
    asked = url;
    return reply(200, { predictions: [] });
  };
  await createClient({ apiKey: 'k', baseUrl: 'https://tides.internal/v2', http }).predictions('harbour east', 2);
  assert.equal(asked.href, 'https://tides.internal/v2/stations/harbour%20east/predictions?days=2');
});

test('turns an error status into a TideError', async () => {
  const http = async () => reply(503);
  const client = createClient({ apiKey: 'k', baseUrl: 'https://tides.internal', http });
  await assert.rejects(client.predictions('x', 1), (e) => e instanceof TideError && e.status === 503);
});

test('needs a key', () => {
  assert.throws(() => readConfig({}), /TIDES_API_KEY/);
});

test('explains an unknown station', async () => {
  const client = createClient({ apiKey: 'k', baseUrl: 'https://tides.internal', http: async () => reply(404) });
  await assert.rejects(client.predictions('x', 1), /No such station/);
});

test('will not send the key over plain http', () => {
  const env = { TIDES_API_KEY: 'k', TIDES_API_URL: 'http://tides.internal' };
  assert.throws(() => readConfig(env), /https/);
});
