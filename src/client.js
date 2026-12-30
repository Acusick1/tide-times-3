export class TideError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'TideError';
    this.status = status;
  }
}

/**
 * `http` is anything shaped like fetch, so tests can pass their own.
 */
const TIMEOUT_MS = 10_000;

const EXPLAIN = {
  404: 'No such station',
  429: 'Too many requests, try again in a few minutes',
};

export function createClient({ apiKey, baseUrl, http = globalThis.fetch }) {
  async function get(path, query) {
    const url = new URL(`${baseUrl}${path}`);
    for (const [name, value] of Object.entries(query)) {
      url.searchParams.set(name, value);
    }

    let response;
    try {
      response = await http(url, {
        headers: { Accept: 'application/json', 'X-Api-Token': apiKey },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch (error) {
      throw new TideError(`Could not reach the tide service: ${error.message}`);
    }

    if (!response.ok) {
      const message = EXPLAIN[response.status] ?? `Tide service returned ${response.status}`;
      throw new TideError(message, response.status);
    }
    return response.json();
  }

  return {
    predictions(station, days) {
      return get(`/stations/${encodeURIComponent(station)}/predictions`, { days });
    },
  };
}
