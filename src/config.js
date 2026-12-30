const DEFAULT_URL = 'https://api.tides.internal/v2';

export function readConfig(env = process.env) {
  const apiKey = env.TIDES_API_KEY;
  if (!apiKey) throw new Error('TIDES_API_KEY is not set');
  const baseUrl = (env.TIDES_API_URL ?? DEFAULT_URL).replace(/\/+$/, '');
  if (!baseUrl.startsWith('https://')) {
    // never send the key in the clear
    throw new Error('TIDES_API_URL must be an https address');
  }
  return { apiKey, baseUrl };
}
