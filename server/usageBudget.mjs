import { createHash } from 'node:crypto';

const RESERVE_MICROS = 130_000;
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
    + cachedContentTokenCount * 0.0375 + (candidatesTokenCount + thoughtsTokenCount) * 3.75;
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
  if (rows.some(row => row.missing === name)) return 0;
  const value = rows.find(row => row.found?.name === name)?.found.fields?.[field]?.integerValue;
  const n = Number(value);
  if (value == null || value === '' || !Number.isSafeInteger(n) || n < 0) throw new Error('Invalid usage counter');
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
      if (!transaction) throw new Error('Missing transaction');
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
      if (error.status !== 'ABORTED' || attempt >= 3) throw error;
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
      // A total with no billable breakdown cannot be priced. Keep the reservation.
      if (!Number.isFinite(actual) || actual < 0 || (!actual && usage.totalTokenCount)) return;
      const refund = failed && !actual && !usage.totalTokenCount;
      const delta = Math.round(actual) - RESERVE_MICROS;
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

// A direct socket cannot assert a forwarded address. Behind managed ingress,
// keep the chain together until the Hosting and direct Run hops are verified.
// An arbitrary leftmost entry must never select somebody else's ban record.
export function clientKey(request, managed = Boolean(process.env.K_SERVICE)) {
  const peer = request.socket.remoteAddress ?? 'unknown';
  const chain = request.headers['x-forwarded-for'];
  if (!managed || !chain) return peer;
  return 'proxy:' + createHash('sha256').update(chain.split(',').map(s => s.trim()).join(',')).digest('hex');
}

const MINUTE = 60_000;
const MAX_CLIENTS = 10_000;
export function createRequestLimits({ searchLimit = 120, searchWindow = MINUTE, now = Date.now } = {}) {
  const clients = new Map();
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
      nextSweep = time + MINUTE;
    }
    return (clients.get(ip)?.blockedUntil ?? 0) > time;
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
        state.blockedUntil = state.expires = time + 60 * MINUTE;
        state.strikes = [];
      }
    }
    return retry;
  }
  return { blocked, takeRequest };
}
