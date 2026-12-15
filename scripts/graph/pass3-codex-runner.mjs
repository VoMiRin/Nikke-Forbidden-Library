// Pass 3 GPT 검증 러너(설계 2.5절, R1·R7)
// - codex exec를 읽기 전용 샌드박스·승인 없음·출력 스키마로 묶음마다 돌린다. 규칙·묶음·발췌를 프롬프트에 한 번에 넣는다
// - 검증 실패면 같은 세션(codex exec resume)에 오류 목록만 보내 다시 받는다(최대 2회)
// - 크레딧은 codex 출력에 없다. 토큰 4종만 run_log.jsonl에 남기고, 크레딧은 사용자가 확인한 잔액 차이로 맞춘다(status --balance-diff)
// 사용: node scripts/graph/pass3-codex-runner.mjs --run=<run> [--pass=1|2] [--bundles=a,b | --tier=1,2] [--concurrency=4]
//         [--model=gpt-6.2-astra] [--reasoning=xhigh|high|medium] [--forbid-show] [--max-retries=2] [--limit=N] [--force] [--dry]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { ROOT_DIR } from './lib.mjs';
import { relPath } from './pass2-lib.mjs';
import { PASS3_SHARD_SCHEMA_VERSION, RULES_PATH, RUN_RE, SCHEMA_PATH, makeCtx, pathsOf, runValidate, shardPath, stampPath } from './pass3.mjs';

const __filename = fileURLToPath(import.meta.url);
const DEFAULT_MODEL = 'gpt-6.2-astra';

const argValue = (args, name) => {
  const a = args.find((x) => x.startsWith(`--${name}=`));
  return a ? a.slice(name.length + 3) : null;
};

/** codex CLI: CODEX_BIN, PATH, VS Code 확장 동봉본 순서로 찾는다 */
export const findCodex = () => {
  if (process.env.CODEX_BIN) return process.env.CODEX_BIN;
  for (const dir of (process.env.PATH ?? '').split(path.delimiter)) {
    const p = path.join(dir, 'codex');
    if (dir && fs.existsSync(p)) return p;
  }
  const ext = path.join(os.homedir(), '.vscode-server', 'extensions');
  if (fs.existsSync(ext)) {
    const hits = fs.readdirSync(ext).filter((d) => d.startsWith('openai.chatgpt-')).sort()
      .map((d) => path.join(ext, d, 'bin', 'linux-x86_64', 'codex')).filter((p) => fs.existsSync(p));
    if (hits.length) return hits.at(-1);
  }
  throw new Error('codex CLI를 찾지 못했다. CODEX_BIN 환경 변수로 경로를 준다');
};

export const buildPrompt = ({ bundle, bundleText, excerptText, rulesText, forbidShow }) => [
  '너는 NIKKE 대본 지식 그래프 Pass 3 검증자다. 아래 규칙대로 묶음의 기록을 원문 발췌와 하나씩 대조해 판정하고, 지정된 JSON 스키마의 출력만 낸다.',
  forbidShow
    ? '- 어떤 셸 명령도 실행하지 마라. 파일을 읽지 마라. 아래 묶음과 발췌만으로 판정한다.'
    : '- 발췌만으로 앞뒤 문맥을 정할 수 없는 기록에 한해 `node scripts/graph/pass3.mjs show <scene_id> <시작줄> <끝줄>` 또는 `node scripts/graph/pass3.mjs entity <이름>`만 실행해라. 발췌에 이미 있는 줄은 다시 읽지 마라. 다른 파일은 읽지 말고, 아무것도 쓰거나 고치지 마라.',
  '- 설명·이유 문장은 쓰지 않는다. 판단 이유는 issues의 칸·코드·근거 줄과 proposed로만 드러낸다.',
  `- 출력: schema_version "${PASS3_SHARD_SCHEMA_VERSION}", bundle_id "${bundle.bundle_id}", kind "${bundle.kind}", verdicts에 기록 ${bundle.records.length}건을 모두 한 번씩.`,
  '',
  '=== 규칙 ===',
  rulesText.trim(),
  '',
  '=== 묶음 JSON ===',
  bundleText.trim(),
  '',
  '=== 원문 발췌 ===',
  excerptText.trim(),
  '',
].join('\n');

// 오류를 기록 ID로 모은다. 기록에 붙지 않는 오류(형식·묶음 단위)가 있으면 null → 전체를 다시 낸다
export const failingIdsOf = (errors, ids) => {
  const set = new Set(ids);
  const out = new Set();
  for (const e of errors) {
    const id = String(e.where ?? '').split('.')[0];
    if (!set.has(id)) return null;
    out.add(id);
  }
  return [...out];
};

export const buildRetryPrompt = (errors, n, partialIds = null) => [
  partialIds
    ? `도구 검증에서 기록 ${partialIds.length}건(${partialIds.join(', ')})에 오류 ${errors.length}개가 나왔다. 그 기록만 원문을 다시 보고 고쳐, verdicts에 이 ${partialIds.length}건의 판정만 담은 JSON을 낸다. 다른 기록은 넣지 않는다(앞서 낸 판정을 그대로 쓴다).`
    : `도구 검증에서 오류 ${errors.length}개가 나왔다. 오류가 난 판정만 원문을 다시 보고 고쳐, 기록 ${n}건 전체를 담은 JSON을 다시 낸다. 오류가 없는 판정은 그대로 둔다.`,
  ...errors.slice(0, 80).map((e) => `- ${e.code} ${e.where}: ${e.msg}`),
  ...(errors.length > 80 ? [`- … 오류 ${errors.length - 80}개 더(같은 종류를 함께 고친다)`] : []),
].join('\n');

/** codex exec --json 이벤트 → thread_id, 사용량, 명령 실행 수 */
export const parseEvents = (text) => {
  let threadId = null;
  let usage = null;
  let commands = 0;
  const errors = [];
  for (const line of text.split('\n')) {
    if (!line.trim()) continue;
    let ev;
    try { ev = JSON.parse(line); } catch { continue; }
    if (ev.type === 'thread.started') threadId = ev.thread_id;
    if (ev.type === 'turn.completed' && ev.usage) usage = ev.usage;
    if (ev.type === 'item.completed' && ev.item?.type === 'command_execution') commands += 1;
    if (ev.type === 'error' || ev.type === 'turn.failed') errors.push(ev.message ?? ev.error?.message ?? JSON.stringify(ev).slice(0, 300));
  }
  return { threadId, usage, commands, errors };
};

export const runCodex = ({ bin, args, input, eventsPath, cwd }) => new Promise((resolve) => {
  const t0 = Date.now();
  const child = spawn(bin, args, { cwd, stdio: ['pipe', 'pipe', 'pipe'] });
  const out = fs.createWriteStream(eventsPath);
  let stderr = '';
  child.stdout.pipe(out);
  child.stderr.on('data', (d) => { stderr += d; });
  child.stdin.end(input);
  child.on('close', (code) => {
    out.end(() => resolve({ code, stderr, ms: Date.now() - t0 }));
  });
});

const appendJsonl = (p, obj) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.appendFileSync(p, `${JSON.stringify(obj)}\n`); };

export const runBundle = async ({ P, id, opts, ctx, bin, log = console.log }) => {
  const bundleFile = path.join(P.bundles, `${id}.json`);
  const excerptFile = path.join(P.bundles, `${id}.excerpts.txt`);
  const bundleText = fs.readFileSync(bundleFile, 'utf8');
  const bundle = JSON.parse(bundleText);
  const prompt = buildPrompt({ bundle, bundleText, excerptText: fs.readFileSync(excerptFile, 'utf8'), rulesText: fs.readFileSync(RULES_PATH, 'utf8'), forbidShow: opts.forbidShow });
  fs.mkdirSync(P.raw, { recursive: true });
  fs.mkdirSync(P.shards, { recursive: true });
  const cwd = opts.forbidShow ? fs.mkdtempSync(path.join(os.tmpdir(), 'pass3-noshow-')) : ROOT_DIR;
  const common = ['--json', '-m', opts.model, '-c', `model_reasoning_effort="${opts.reasoning}"`, '-c', 'approval_policy="never"', '--output-schema', SCHEMA_PATH];
  let threadId = null;
  let last = null;
  let partialIds = null;
  for (let attempt = 0; attempt <= opts.maxRetries; attempt++) {
    const tag = `${id}.a${attempt}`;
    const outPath = path.join(P.raw, `${tag}.out.json`);
    const eventsPath = path.join(P.raw, `${tag}.events.jsonl`);
    let args;
    let input;
    if (attempt === 0) {
      args = ['exec', ...common, '-s', 'read-only', '-C', cwd, '--skip-git-repo-check', '-o', outPath, '-'];
      input = prompt;
    } else {
      if (!threadId) break;
      args = ['exec', 'resume', threadId, ...common, '--skip-git-repo-check', '-o', outPath, '-'];
      partialIds = failingIdsOf(last.errors, bundle.records.map((r) => r.link_id));
      input = buildRetryPrompt(last.errors, bundle.records.length, partialIds);
    }
    const r = await runCodex({ bin, args, input, eventsPath, cwd });
    const ev = parseEvents(fs.readFileSync(eventsPath, 'utf8'));
    threadId = ev.threadId ?? threadId;
    let status = 'no_output';
    let res = null;
    if (fs.existsSync(outPath) && fs.statSync(outPath).size) {
      let merged = false;
      if (attempt > 0 && partialIds && last?.shard) {
        // 일부만 다시 낸 출력: 앞 판정에 기록 ID로 갈아 끼운다(형식이 깨졌으면 그대로 두어 검증이 잡게 한다)
        try {
          const part = JSON.parse(fs.readFileSync(outPath, 'utf8'));
          if (Array.isArray(part.verdicts)) {
            const byId = new Map(part.verdicts.map((v) => [v.link_id, v]));
            const base = last.shard.verdicts.map((v) => byId.get(v.link_id) ?? v);
            const known = new Set(base.map((v) => v.link_id));
            for (const v of part.verdicts) if (!known.has(v.link_id)) base.push(v);
            fs.writeFileSync(shardPath(P, id), `${JSON.stringify({ ...last.shard, verdicts: base }, null, 1)}\n`);
            merged = true;
          }
        } catch { /* 아래에서 원 출력 그대로 검증 */ }
      }
      if (!merged) fs.copyFileSync(outPath, shardPath(P, id));
      res = runValidate(P, id, ctx);
      status = res.status;
    }
    const row = {
      at: new Date().toISOString(), bundle_id: id, attempt, thread_id: threadId, exit_code: r.code, ms: r.ms,
      model: opts.model, reasoning: opts.reasoning, forbid_show: opts.forbidShow, records: bundle.records.length,
      usage: ev.usage, commands: ev.commands, status, partial_retry: attempt > 0 ? (partialIds?.length ?? 'all') : undefined, errors: res?.errors?.length ?? null,
      error_codes: res ? [...new Set(res.errors.map((e) => e.code))] : null, codex_errors: ev.errors.slice(0, 3),
      stderr_tail: r.code ? r.stderr.slice(-400) : undefined,
    };
    row.final_status = status === 'pass' ? 'pass' : (attempt === opts.maxRetries || !threadId || status === 'no_output') ? 'fail' : undefined;
    appendJsonl(P.runLog, row);
    log(`[${status}] ${id} 시도 ${attempt + 1}: ${Math.round(r.ms / 1000)}초, 입력 ${ev.usage?.input_tokens ?? '?'}(캐시 ${ev.usage?.cached_input_tokens ?? '?'}), 출력 ${ev.usage?.output_tokens ?? '?'}, 명령 ${ev.commands}${res && res.status !== 'pass' ? `, 오류 ${res.errors.length}(${row.error_codes.join(',')})` : ''}${r.code ? `, 종료 코드 ${r.code}` : ''}`);
    if (status === 'pass') return { id, status };
    if (status === 'no_output') { if (r.code) log(`  stderr: ${r.stderr.slice(-300)}`); return { id, status }; }
    last = res;
  }
  return { id, status: 'fail' };
};

export const pool = async (items, n, fn) => {
  const out = [];
  let i = 0;
  const worker = async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(n, items.length)) }, worker));
  return out;
};

const main = async () => {
  const args = process.argv.slice(2);
  const run = argValue(args, 'run');
  if (!run || !RUN_RE.test(run)) throw new Error('--run=<run>이 필요하다');
  const P = pathsOf(run, argValue(args, 'pass') !== null ? Number(argValue(args, 'pass')) : 1);
  const plan = JSON.parse(fs.readFileSync(P.plan, 'utf8'));
  let ids = argValue(args, 'bundles') ? argValue(args, 'bundles').split(',').map((x) => x.trim()).filter(Boolean) : plan.bundles.map((b) => b.bundle_id);
  if (argValue(args, 'tier')) {
    const tiers = new Set(argValue(args, 'tier').split(',').map(Number));
    ids = ids.filter((id) => tiers.has(plan.bundles.find((b) => b.bundle_id === id)?.tier));
  }
  for (const id of ids) if (!plan.bundles.some((b) => b.bundle_id === id)) throw new Error(`계획에 없는 묶음 ${id}`);
  if (!args.includes('--force')) ids = ids.filter((id) => !fs.existsSync(stampPath(P, id)));
  if (argValue(args, 'limit')) ids = ids.slice(0, Number(argValue(args, 'limit')));
  const opts = {
    model: argValue(args, 'model') ?? DEFAULT_MODEL,
    reasoning: argValue(args, 'reasoning') ?? 'xhigh',
    forbidShow: args.includes('--forbid-show'),
    maxRetries: argValue(args, 'max-retries') !== null ? Number(argValue(args, 'max-retries')) : 2,
  };
  const concurrency = Number(argValue(args, 'concurrency') ?? 4);
  console.log(`[runner] ${run} 판정 ${P.pass}회차: 묶음 ${ids.length}개(${ids.slice(0, 8).join(', ')}${ids.length > 8 ? ' …' : ''}), 모델 ${opts.model} ${opts.reasoning}, show ${opts.forbidShow ? '차단' : '허용'}, 동시 ${concurrency}, 재시도 ${opts.maxRetries}`);
  if (args.includes('--dry') || !ids.length) return;
  const bin = findCodex();
  const ctx = makeCtx();
  const results = await pool(ids, concurrency, (id) => runBundle({ P, id, opts, ctx, bin }));
  const n = (s) => results.filter((r) => r.status === s).length;
  console.log(`[runner] 통과 ${n('pass')}, 실패 ${n('fail')}, 출력 없음 ${n('no_output')} → ${relPath(P.runLog)}`);
  if (n('pass') !== results.length) process.exitCode = 1;
};

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((e) => {
    console.error(`[pass3-runner] ${e.message}`);
    process.exitCode = 1;
  });
}
