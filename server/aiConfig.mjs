import fs from 'node:fs/promises';
import path from 'node:path';
import { parseEnv } from 'node:util';

const CHAT_MODEL = 'gemini-helium';

const usableKey = value => {
  const key = value?.trim();
  return key && key !== 'PLACEHOLDER_API_KEY' && !key.includes('YOUR_') ? key : '';
};

export const loadAiConfig = async ({ rootDir, env = process.env, development = false }) => {
  if (development) {
    if (env.NODE_ENV === 'production' || env.K_SERVICE) {
      throw new Error('Development AI settings cannot be used in production.');
    }
    let local = {};
    try {
      local = parseEnv(await fs.readFile(path.join(rootDir, '.env.development.local'), 'utf8'));
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    // Never substitute an operational key when the development key is missing.
    const apiKey = usableKey(env.DEV_GEMINI_API_KEY ?? local.DEV_GEMINI_API_KEY);
    if (!apiKey) {
      throw new Error('Set DEV_GEMINI_API_KEY in .env.development.local before running npm run dev.');
    }
    return {
      apiKey,
      model: CHAT_MODEL,
      graphSettings: {
        db: env.DEV_GRAPH_DB ?? local.DEV_GRAPH_DB,
        packChars: env.DEV_GRAPH_PACK_CHARS ?? local.DEV_GRAPH_PACK_CHARS,
        thinkingLevel: env.DEV_GRAPH_THINKING_LEVEL ?? local.DEV_GRAPH_THINKING_LEVEL,
      },
      requestConfig: {
        serviceTier: 'flex',
        httpOptions: {
          timeout: 0,
          // A server-side hint, not a guarantee that Google will wait this long.
          headers: { 'X-Server-Timeout': '3600' },
        },
      },
    };
  }

  const candidates = [
    env.GEMINI_API_KEY,
    env.GOOGLE_API_KEY,
    ...(env.GEMINI_API_KEYS ?? '').split(/[,\s]+/),
    ...Array.from({ length: 10 }, (_, index) => env[`GEMINI_API_KEY_${index + 1}`]),
  ];
  return {
    apiKey: candidates.map(usableKey).find(Boolean) || '',
    model: CHAT_MODEL,
    graphSettings: { db: path.join(rootDir, 'data/graph/kg/nikke_graph.db') },
    requestConfig: { serviceTier: 'flex', httpOptions: { timeout: 240_000 } },
  };
};
