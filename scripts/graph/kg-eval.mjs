import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { request } from 'undici';
import { setTimeout as wait } from 'node:timers/promises';

const USD_PER_MILLION = { input: 0.75, cached: 0.0375, outputAndThoughts: 3.75 };
const MODES = ['file_search', 'graph_pack', 'graph_tools'];
const HELP = `node scripts/graph/kg-eval.mjs run --base <dev API 주소> --questions data/graph/gate/questions.jsonl \\
  --modes file_search,graph_pack,graph_tools --out data/graph/gate/runs/answers/<이름> [--ids G001,G003] [--resume]
node scripts/graph/kg-eval.mjs summary --out data/graph/gate/runs/answers/<이름>
--resume 은 이미 있는 결과를 건너뛰되, 공급자 혼잡(429·503)으로 실패한 것은 다시 묻는다.

dev 서버의 질문 제한(10분에 10번, 1분에 6번, 하루 100번)
ASK_RATE_LIMIT_MAX_REQUESTS=300 ASK_GLOBAL_RATE_LIMIT_MAX_REQUESTS=300 ASK_DAILY_LIMIT_MAX_REQUESTS=300 npm run dev
DEV_GRAPH_PACK_CHARS=15000 / DEV_GRAPH_PACK_CHARS=30000`;

async function writeAtomic(filename, data) {
  const temp = filename + '.' + randomUUID() + '.tmp';
  try {
    await fs.writeFile(temp, data);
    await fs.rename(temp, filename);
  } finally {
    await fs.rm(temp, { force: true });
  }
}

async function postQuestion(url, prompt, mode) {
  const start = performance.now();
  for (;;) {
    const res = await request(url, { method: 'POST', headersTimeout: 0, bodyTimeout: 0, headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ prompt, mode }) });
    const text = await res.body.text();
    const retry = res.headers['retry-after'];
    if (res.statusCode === 429 && typeof retry === 'string') {
      const ms = /^\d+(?:\.\d+)?$/.test(retry) ? Number(retry) * 1000 : Date.parse(retry) - Date.now();
      if (Number.isFinite(ms)) {
        await wait(Math.max(0, ms));
        continue;
      }
    }
    let response;
    try { response = JSON.parse(text); } catch { response = text; }
    return { response, elapsedMs: Math.round(performance.now() - start), httpStatus: res.statusCode };
  }
}

async function needsRequest(filename) {
  try {
    const saved = JSON.parse(await fs.readFile(filename, 'utf8'));
    return saved?.httpStatus === 429 || saved?.httpStatus === 503;
  } catch (error) {
    if (error.code === 'ENOENT' || error instanceof SyntaxError) return true;
    throw error;
  }
}

async function run({ questions, base, out, ids, resume }, modes) {
  const selected = ids ? new Set(ids.split(',')) : null;
  const rows = (await fs.readFile(questions, 'utf8')).split(/\r?\n/).filter(line => line.trim()).map(line => {
    const { question_id, type, question } = JSON.parse(line);
    return { question_id, type, question };
  });
  await fs.mkdir(out, { recursive: true });
  const pending = [];
  const seenFiles = new Set();
  for (const { question_id, type, question } of rows) {
    if (selected && !selected.has(question_id)) continue;
    if (typeof question_id !== 'string' || !/^[\w-]+$/.test(question_id) || typeof question !== 'string') throw Error(HELP);
    for (const mode of modes) {
      const filename = path.join(out, `${question_id}__${mode}.json`);
      if (resume) {
        if (seenFiles.has(filename)) continue;
        seenFiles.add(filename);
        if (!(await needsRequest(filename))) continue;
      }
      pending.push({ filename, question_id, type, question, mode });
    }
  }
  let success = 0;
  for (const [index, { filename, ...entry }] of pending.entries()) {
    const result = await postQuestion(new URL('/api/ask', base), entry.question, entry.mode);
    await writeAtomic(filename, JSON.stringify({ ...entry, ...result }, null, 2) + '\n');
    if (result.httpStatus >= 200 && result.httpStatus < 300) success++;
    const seconds = (result.elapsedMs / 1000).toFixed(1);
    console.error(`[${index + 1}/${pending.length}] ${entry.question_id} ${entry.mode} → ${result.httpStatus} (${seconds}초)`);
  }
  console.error(`끝: 성공 ${success} · 실패 ${pending.length - success}`);
}

const sum = list => list.reduce((total, value) => total + value, 0);
const mean = list => sum(list) / list.length;
function summarize({ mode, budget, rows }) {
  const elapsed = rows.map(r => r.elapsedMs).sort((a, b) => a - b);
  const middle = Math.floor(elapsed.length / 2);
  const rounds = [];
  const calls = [];
  const tokens = { prompt: 0, cached: 0, toolUse: 0, thoughts: 0, output: 0 };
  const citations = { shown: 0, refOnly: 0, outside: 0, unknownScene: 0, quoteMiss: 0, none: 0 };
  let success = 0;
  for (const { response, httpStatus, mode } of rows) {
    const ok = httpStatus >= 200 && httpStatus < 300;
    if (ok) success++;
    rounds.push(response?.graph?.rounds ?? (mode === 'file_search' && (ok || response?.tokenUsage) ? 1 : 0));
    calls.push(response?.graph?.toolCalls?.length ?? 0);
    const usage = response?.tokenUsage;
    tokens.prompt += usage?.promptTokenCount ?? 0;
    tokens.cached += usage?.cachedContentTokenCount ?? 0;
    tokens.toolUse += usage?.toolUsePromptTokenCount ?? 0;
    tokens.thoughts += usage?.thoughtsTokenCount ?? 0;
    tokens.output += usage?.candidatesTokenCount ?? 0;
    const counts = response?.citationSummary;
    for (const key of ['shown', 'refOnly', 'outside', 'quoteMiss']) citations[key] += counts?.[key] ?? 0;
    if (counts?.status === 'none') citations.none++;
    citations.unknownScene += response?.citations?.filter(c => c.status === 'unknown_scene').length ?? 0;
  }
  const estimatedUsd = ((tokens.prompt - tokens.cached + tokens.toolUse) * USD_PER_MILLION.input + tokens.cached * USD_PER_MILLION.cached
    + (tokens.output + tokens.thoughts) * USD_PER_MILLION.outputAndThoughts) / 1e6;
  return {
    mode, packCharsBudget: budget,
    questions: rows.length, success, failure: rows.length - success,
    roundsMean: mean(rounds), roundsMax: Math.max(...rounds), toolCallsMean: mean(calls), toolCallsMax: Math.max(...calls),
    ...tokens, estimatedUsd, ...citations,
    elapsedMsMedian: (elapsed[middle] + elapsed[Math.floor((elapsed.length - 1) / 2)]) / 2, elapsedMsMax: elapsed.at(-1),
  };
}

async function summary(out) {
  const groups = new Map();
  const names = (await fs.readdir(out)).filter(f => /^[\w-]+__(file_search|graph_pack|graph_tools)\.json$/.test(f));
  const rows = [];
  const budgets = new Set();
  for (const name of names.sort()) {
    const row = JSON.parse(await fs.readFile(path.join(out, name), 'utf8'));
    rows.push(row);
    if (row.response?.graph) budgets.add(row.response.graph.packCharsBudget);
  }
  const runBudget = budgets.size === 1 ? [...budgets][0] : null;
  for (const row of rows) {
    const budget = row.mode === 'file_search' ? null : row.response?.graph?.packCharsBudget ?? runBudget;
    const key = JSON.stringify([row.mode, budget]);
    if (!groups.has(key)) groups.set(key, { mode: row.mode, budget, rows: [] });
    groups.get(key).rows.push(row);
  }
  const results = [...groups.values()].map(summarize);
  await writeAtomic(path.join(out, 'summary.json'), JSON.stringify(results, null, 2) + '\n');
  const columns = Object.keys(results[0] ?? { mode: '', packCharsBudget: null, questions: 0 });
  const table = [columns, columns.map(() => '---'), ...results.map(row => columns.map(k => row[k] ?? ''))];
  await writeAtomic(path.join(out, 'summary.md'), table.map(row => '| ' + row.join(' | ') + ' |').join('\n') + '\n');
}

export async function main(args) {
  const { values, positionals } = parseArgs({ args, allowPositionals: true, options: {
    base: { type: 'string' }, out: { type: 'string' }, questions: { type: 'string' }, modes: { type: 'string' },
    ids: { type: 'string' }, resume: { type: 'boolean' }, help: { type: 'boolean', short: 'h' },
  } });
  if (values.help) { console.log(HELP); return; }
  if (positionals.length !== 1 || !values.out) throw Error(HELP);
  if (positionals[0] === 'summary') return summary(values.out);
  const modes = values.modes?.split(',') ?? MODES;
  if (positionals[0] !== 'run' || !values.base || !values.questions || !modes.every(mode => MODES.includes(mode))) throw Error(HELP);
  await run(values, modes);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { await main(process.argv.slice(2)); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
