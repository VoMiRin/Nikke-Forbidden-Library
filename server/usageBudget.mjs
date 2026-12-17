import { createHash } from 'node:crypto';
import { BlockList, isIP, SocketAddress } from 'node:net';
import { setTimeout as sleep } from 'node:timers/promises';
import googleProxyRanges from './googleProxyRanges.json' with { type: 'json' };

const RESERVE_MICROS = 130_000;
const OUTPUT_MICROS = 3.75;
const KST = 9 * 60 * 60_000;
const DAY = 86_400_000;

const messages = {
  DAILY_LIMIT: '오늘 준비된 질문을 모두 썼습니다. 한국 시간 자정에 다시 열립니다.',
  MONTHLY_BUDGET: '이번 달 준비된 질문을 모두 썼습니다. 다음 달 1일에 다시 열립니다.',
  PERSON_LIMIT: '하루에 한 사람이 물을 수 있는 질문을 모두 썼습니다. 내일 다시 물어봐 주세요.',
};

export function usageMicros({ promptTokenCount = 0, cachedContentTokenCount = 0, toolUsePromptTokenCount = 0,
  candidatesTokenCount = 0, thoughtsTokenCount = 0 }) {
  return (promptTokenCount - cachedContentTokenCount + toolUsePromptTokenCount) * 0.75
    + cachedContentTokenCount * 0.0375 + (candidatesTokenCount + thoughtsTokenCount) * OUTPUT_MICROS;
}

// Price each new prompt (including tool history) without assuming any cache hits.
// maxOutputTokens covers both thinking and the visible candidate.
export function remainingOutputTokens(usage, inputTokens) {
  if (!Number.isSafeInteger(inputTokens) || inputTokens <= 0 || usage.incomplete) return 0;
  const remaining = RESERVE_MICROS - usageMicros(usage) - usageMicros({ promptTokenCount: inputTokens });
  return Math.max(0, Math.floor(remaining / OUTPUT_MICROS));
}

export function hasCompleteUsage(usage) {
  const { promptTokenCount: prompt, cachedContentTokenCount: cached = 0, toolUsePromptTokenCount: tool = 0,
    candidatesTokenCount: output = 0, thoughtsTokenCount: thoughts = 0, totalTokenCount: total } = usage;
  return [prompt, cached, tool, output, thoughts].every(n => Number.isSafeInteger(n) && n >= 0)
    && prompt > 0 && cached <= prompt && (total == null || total === prompt + tool + output + thoughts);
}

function positive(env, key, fallback, scale = 1) {
  const value = Number(env[key] ?? fallback) * scale;
  if (!(value > 0 && Number.isSafeInteger(value))) throw new Error('Invalid ' + key);
  return value;
}

function period(now) {
  const date = new Date(now + KST);
  const day = date.toISOString().slice(0, 10);
  const midnight = (Math.floor((now + KST) / DAY) + 1) * DAY - KST;
  const nextMonth = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1) - KST;
  return { day, month: day.slice(0, 7), limit(status) {
    const until = status === 'MONTHLY_BUDGET' ? nextMonth : midnight;
    return { status, error: messages[status], retryAfter: Math.ceil((until - now) / 1000) };
  } };
}

function readCounter(rows, name, field) {
  const matches = rows.filter(row => row.missing === name || row.found?.name === name);
  if (matches.length !== 1) throw new Error('Invalid usage document');
  const [row] = matches;
  if (row.missing === name && !row.found) return 0;
  const value = row.found?.fields?.[field]?.integerValue;
  const n = Number(value);
  if (typeof value !== 'string' || !/^\d+$/.test(value) || !Number.isSafeInteger(n)) throw new Error('Invalid usage counter');
  return n;
}

const counter = (name, field, value) => ({
  update: { name, fields: { [field]: { integerValue: String(value) } } },
  updateMask: { fieldPaths: [field] },
});

const increment = (document, fieldPath, amount) => ({
  transform: { document, fieldTransforms: [{ fieldPath, increment: { integerValue: String(amount) } }] },
});

async function reserveFirestore(post, day, month, dailyMax, monthlyMax) {
  for (let attempt = 0; ; attempt++) {
    let transaction;
    try {
      // batchGet opens a read/write transaction and returns its ID in the first row.
      const rows = await post('batchGet', { documents: [day, month], newTransaction: { readWrite: {} } });
      transaction = rows[0]?.transaction;
      if (typeof transaction !== 'string' || !transaction || rows.some(row => row.error)) throw new Error('Invalid transaction');
      const count = readCounter(rows, day, 'count');
      const cost = readCounter(rows, month, 'micros');
      if (count >= dailyMax || cost + RESERVE_MICROS > monthlyMax) {
        await post('rollback', { transaction });
        return count >= dailyMax ? 'DAILY_LIMIT' : 'MONTHLY_BUDGET';
      }
      await post('commit', { transaction, writes: [
        counter(day, 'count', count + 1), counter(month, 'micros', cost + RESERVE_MICROS),
      ] });
      return null;
    } catch (error) {
      if (transaction) await post('rollback', { transaction }).catch(() => {});
      // Only a confirmed abort is safe to retry. A lost commit response may have charged us.
      if (error.status !== 'ABORTED' || attempt >= 5) throw error;
      // Up to six requests can start in the same minute. Avoid lockstep retries.
      await sleep(10 * (2 ** attempt) * (1 + Math.random()));
    }
  }
}

export function createUsageBudget({ env = process.env, development = false, now = Date.now, documents, post }) {
  const dailyMax = positive(env, 'ASK_DAILY_QUESTIONS', 20);
  const monthlyMax = positive(env, 'ASK_MONTHLY_BUDGET_USD', 45, 1e6);
  const personMax = positive(env, 'ASK_PERSON_DAILY_QUESTIONS', 5);
  const memory = new Map();
  let personDay;
  const people = new Map();

  async function reserve(ip) {
    const clock = period(now());
    const day = documents + '/aiUsage/day_' + clock.day;
    const month = documents + '/aiUsage/month_' + clock.month;
    if (personDay !== clock.day) {
      people.clear();
      personDay = clock.day;
    }
    const count = people.get(ip) ?? 0;
    if (!development && count >= personMax) return clock.limit('PERSON_LIMIT');
    people.set(ip, count + 1);
    const releasePerson = () => {
      if (personDay !== clock.day) return;
      const left = people.get(ip) - 1;
      if (left) people.set(ip, left);
      else people.delete(ip);
    };
    try {
      if (development) {
        memory.set(day, (memory.get(day) ?? 0) + 1);
        memory.set(month, (memory.get(month) ?? 0) + RESERVE_MICROS);
      } else {
        const status = await reserveFirestore(post, day, month, dailyMax, monthlyMax);
        if (status) {
          releasePerson();
          return clock.limit(status);
        }
      }
    } catch (error) {
      releasePerson();
      throw error;
    }

    let settled = false;
    return { async settle(usage, failed) {
      if (settled) return;
      settled = true;
      const actual = usageMicros(usage);
      // Missing usage is not evidence of a free call, even if another round reported tokens.
      if (usage.incomplete || !Number.isFinite(actual) || actual < 0 || (!actual && (!failed || usage.totalTokenCount))) return;
      const refund = failed && !actual && !usage.totalTokenCount;
      const delta = Math.ceil(actual) - RESERVE_MICROS;
      if (refund) releasePerson();
      if (development) {
        if (refund) memory.set(day, memory.get(day) - 1);
        memory.set(month, memory.get(month) + delta);
      } else {
        const writes = [increment(month, 'micros', delta)];
        if (refund) writes.push(increment(day, 'count', -1));
        await post('commit', { writes });
      }
    } };
  }
  return { reserve };
}

// Google-owned fetchers only. See docs/OPERATIONS.md for the source and refresh procedure.
const googleProxies = new BlockList();
for (const range of googleProxyRanges) {
  const [network, prefix] = range.split('/');
  googleProxies.addSubnet(network, Number(prefix), isIP(network) === 6 ? 'ipv6' : 'ipv4');
}

function canonicalIp(value) {
  if (typeof value !== 'string') return null;
  const ip = value.trim();
  const family = isIP(ip);
  if (family === 4) return ip;
  if (family !== 6 || ip.includes('%')) return null;
  const { address } = new SocketAddress({ address: ip, family: 'ipv6' });
  return address.startsWith('::ffff:') && address.includes('.') ? address.slice(7) : address;
}

const hostingDomains = new Set([
  'nikkeforbiddenlibrary.com', 'www.nikkeforbiddenlibrary.com',
  'nikkeforbiddenlibrary.web.app', 'nikkeforbiddenlibrary.firebaseapp.com',
]);

// Hosting pins a tagged Run URL. That URL is also public, so the host and
// Fastly headers alone cannot establish that the request came from Hosting.
function hostingClient(headers, proxy, forwarded) {
  if (!/^fh-[a-f0-9]+---[a-z0-9.-]+\.run\.app$/i.test(headers.host)) return null;
  const host = headers['x-forwarded-host']?.toLowerCase().replace(/:443$/, '');
  if (!hostingDomains.has(host) && !/^nikkeforbiddenlibrary--[a-z0-9-]+\.web\.app$/.test(host)) return null;
  if (!googleProxies.check(proxy, isIP(proxy) === 6 ? 'ipv6' : 'ipv4')) return null;
  const client = canonicalIp(forwarded);
  return client && client === canonicalIp(headers['fastly-client-ip']) ? client : null;
}

export function clientKey(request, managed = Boolean(process.env.K_SERVICE)) {
  const peer = request.socket.remoteAddress ?? 'unknown';
  if (!managed) return peer;
  const chain = request.headers['x-forwarded-for']?.split(',') ?? [];
  // Run appends its observed peer on the right. Only step back one more hop
  // for a verified Hosting rewrite. Never use arbitrary client-supplied prefixes.
  const last = canonicalIp(chain.at(-1));
  const client = last && chain.length >= 2 ? hostingClient(request.headers, last, chain.at(-2)) : null;
  return 'proxy:' + createHash('sha256').update(client ?? last ?? peer).digest('hex');
}

const MINUTE = 60_000;
const MAX_CLIENTS = 10_000;
export function createRequestLimits({ searchLimit = 120, searchWindow = MINUTE, now = Date.now } = {}) {
  const clients = new Map();
  // Churn in the short-lived counters must not evict an hour-long ban.
  const bans = new Map();
  const global = {};
  let nextSweep = 0;

  function take(counter, maximum, window, time) {
    if (!counter.end || counter.end <= time) {
      counter.end = time + window;
      counter.count = 0;
    }
    if (counter.count >= maximum) return Math.ceil((counter.end - time) / 1000);
    counter.count++;
    return null;
  }

  function blocked(ip) {
    const time = now();
    if (time >= nextSweep) {
      for (const [key, state] of clients) if (state.expires <= time) clients.delete(key);
      for (const [key, until] of bans) if (until <= time) bans.delete(key);
      nextSweep = time + MINUTE;
    }
    return (bans.get(ip) ?? 0) > time;
  }

  function takeRequest(ip, route) {
    const time = now();
    const mcp = route === 'mcp';
    if (mcp) {
      const retry = take(global, 300, MINUTE, time);
      if (retry) return retry;
    }
    let state = clients.get(ip);
    if (!state) {
      if (clients.size >= MAX_CLIENTS) clients.delete(clients.keys().next().value);
      state = { search: {}, mcp: {}, strikes: [], expires: 0 };
      clients.set(ip, state);
    }
    const counter = mcp ? state.mcp : state.search;
    const retry = take(counter, mcp ? 60 : searchLimit, mcp ? MINUTE : searchWindow, time);
    state.expires = Math.max(state.expires, counter.end);
    if (retry && route !== 'result') {
      state.strikes = state.strikes.filter(at => at > time - 10 * MINUTE);
      state.strikes.push(time);
      state.expires = Math.max(state.expires, time + 10 * MINUTE);
      if (state.strikes.length > 30) {
        if (bans.size >= MAX_CLIENTS) bans.delete(bans.keys().next().value);
        bans.set(ip, time + 60 * MINUTE);
        clients.delete(ip);
      }
    }
    return retry;
  }
  return { blocked, takeRequest };
}
