import fs from 'node:fs';
import path from 'node:path';
import { randomBytes, randomUUID } from 'node:crypto';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { CITATION_BRACKETS } from '../../server/graphChat.mjs';
import { ROOT_DIR, sha256, writeJsonAtomic } from './lib.mjs';

const MODES = ['file_search', 'graph_pack', 'graph_tools'];
const CORES = ['correct', 'partial', 'wrong', 'abstain'];
const PASSES = [1, 2];
const BUNDLE_SIZE = 16;
const MASK = new RegExp(`\\s*${CITATION_BRACKETS.source}(?: \\(확인 안 됨\\))?`, CITATION_BRACKETS.flags);
const ALREADY_BUILT = '이미 만든 판정 묶음이 있습니다. 다시 만들려면 --force 를 주세요(진행 중인 판정은 못 쓰게 됩니다).';
const BAD_WORK = '판정 폴더는 저장소 밖에 두어야 합니다.';
const BAD_VERDICTS = '판정 파일에 오류가 있습니다. check 를 먼저 통과시키세요.';
const USAGE = [
  'build --answers <평가 출력 폴더> --gold <정답 파일>[,<정답 파일>] --work <판정 폴더> [--seed <글자>] [--force]',
  'check --answers <평가 출력 폴더> --work <판정 폴더> [--pass 1]',
  'review --answers <평가 출력 폴더> --work <판정 폴더> [--sample 15]',
  'summary --answers <평가 출력 폴더> --work <판정 폴더> --gold <정답 파일>[,<정답 파일>] [--allow-pending]',
].map(line => 'node scripts/graph/kg-eval-judge.mjs ' + line).join('\n');

const readText = file => fs.readFileSync(file, 'utf8');
const readJson = file => JSON.parse(readText(file));
const readJsonl = file => readText(file).split('\n').filter(line => line.trim()).map(line => JSON.parse(line));
const hasAnswer = result => typeof result.response?.answer === 'string' && !!result.response.answer.trim();
const answerKey = ({ question_id, mode }) => `${question_id}|${mode}`;
const bundleNumber = index => String(Math.floor(index / BUNDLE_SIZE) + 1).padStart(2, '0');
const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;

function orderedBy(list, rank) {
  return Array.from(list, value => ({ value, rank: rank(value) }))
    .sort((a, b) => compare(a.rank, b.rank)).map(entry => entry.value);
}

function writeTextAtomic(file, text) {
  const temp = file + '.' + randomUUID() + '.tmp';
  try {
    fs.writeFileSync(temp, text, { flag: 'wx' });
    fs.renameSync(temp, file);
  } finally {
    fs.rmSync(temp, { force: true });
  }
}

function inside(dir, target) {
  const relative = path.relative(dir, target);
  return relative !== '..' && !relative.startsWith('..' + path.sep) && !path.isAbsolute(relative);
}

// Resolve existing ancestors too, so a new directory under a symlink is checked before mkdir.
function resolvedWork(dir) {
  if (fs.lstatSync(dir, { throwIfNoEntry: false })) return fs.realpathSync(dir);
  return path.join(resolvedWork(path.dirname(dir)), path.basename(dir));
}

function readInputs({ answers, gold }) {
  const goldById = new Map();
  for (const file of gold.split(',')) {
    for (const { question_id, answer, note, evidence } of readJsonl(file)) {
      goldById.set(question_id, { answer, note, evidence: evidence.map(({ scene_id, line_start, line_end, quote, required }) =>
        ({ scene_id, line_start, line_end, quote, required })) });
    }
  }
  const results = [];
  for (const name of fs.readdirSync(answers).sort()) {
    if (!/^[\w-]+__(?:file_search|graph_pack|graph_tools)\.json$/.test(name)) continue;
    const result = readJson(path.join(answers, name));
    if (!goldById.has(result.question_id)) throw Error(`정답에 없는 문항입니다: ${result.question_id}`);
    if (name !== `${result.question_id}__${result.mode}.json`) throw Error(`${name}: unknown_item`);
    results.push(result);
  }
  return { goldById, results };
}

function prepareWork(work, answers, force) {
  const passDirs = PASSES.map(pass => path.join(work, 'pass' + pass));
  const files = ['review.jsonl', 'rows.jsonl', 'review_sample.json'].map(name => path.join(work, name));
  for (const dir of passDirs) {
    if (inside(dir, answers)) throw Error(USAGE);
    if (!force) {
      const stat = fs.lstatSync(dir, { throwIfNoEntry: false });
      if (stat && (!stat.isDirectory() || fs.readdirSync(dir).some(name => /^(?:bundle_\d+\.json|verdicts_\d+\.jsonl)$/.test(name)))) {
        throw Error(ALREADY_BUILT);
      }
    }
  }
  if (force) {
    for (const dir of passDirs) fs.rmSync(dir, { recursive: true, force: true });
    for (const file of files) fs.rmSync(file, { force: true });
  } else if (files.some(file => fs.lstatSync(file, { throwIfNoEntry: false }))) {
    throw Error(ALREADY_BUILT);
  }
}

async function build(options, output) {
  const { answers, work, force, seed = randomBytes(8).toString('hex') } = options;
  const keyFile = path.join(answers, 'judge_key.json');
  if (fs.existsSync(keyFile) && !force) throw Error(ALREADY_BUILT);
  const { goldById, results } = readInputs(options);
  const groups = Map.groupBy(results.filter(hasAnswer), result => result.question_id);
  prepareWork(work, answers, force);
  const items = [];
  for (const pass of PASSES) {
    const dir = path.join(work, 'pass' + pass);
    fs.mkdirSync(dir, { recursive: true });
    const ids = orderedBy(groups.keys(), id => sha256(`${seed}|${pass}|${id}`));
    for (let start = 0; start < ids.length; start += BUNDLE_SIZE) {
      const bundle = bundleNumber(start);
      const questions = ids.slice(start, start + BUNDLE_SIZE).map(question_id => {
        const entries = groups.get(question_id).map(result => ({
          result, item_id: `J${pass}_` + sha256(`${seed}|${pass}|${answerKey(result)}`).slice(0, 10),
        })).sort((a, b) => compare(a.item_id, b.item_id));
        const blindAnswers = entries.map(({ result, item_id }) => {
          const { type, mode, httpStatus, response } = result;
          items.push({ item_id, pass, question_id, type, mode, httpStatus, failureCode: response.failureCode ?? null });
          return { item_id, text: response.answer.replace(MASK, '') };
        });
        return { question: entries[0].result.question, gold: goldById.get(question_id), answers: blindAnswers };
      });
      await writeJsonAtomic(path.join(dir, `bundle_${bundle}.json`), { pass, bundle, questions });
    }
  }
  await writeJsonAtomic(keyFile, { seed, items });
  output.write(`묶음: 문항 ${groups.size} · 답 ${items.length / 2} · 묶음 파일 ${Math.ceil(groups.size / BUNDLE_SIZE)}개씩 두 차례\n`);
}

const VERDICT_KEYS = new Set(['item_id', 'core', 'contradiction', 'unsure', 'quote']);
const squash = text => text.replace(/\s+/gu, '');

function checkPass(key, work, pass) {
  const dir = path.join(work, 'pass' + pass);
  const items = key.items.filter(item => item.pass === pass);
  const ids = orderedBy(new Set(items.map(item => item.question_id)), id => sha256(`${key.seed}|${pass}|${id}`));
  const bundles = new Map(ids.map((id, i) => [id, bundleNumber(i)]));
  const expected = new Map(items.map(item => [item.item_id, `verdicts_${bundles.get(item.question_id)}.jsonl`]));
  const blind = new Map();
  for (const bundle of new Set(bundles.values())) {
    for (const question of readJson(path.join(dir, `bundle_${bundle}.json`)).questions) {
      for (const { item_id, text } of question.answers) blind.set(item_id, { question, text });
    }
  }

  const verdicts = new Map();
  const errors = [];
  for (const name of fs.readdirSync(dir).filter(name => /^verdicts_\d+\.jsonl$/.test(name)).sort()) {
    const lines = readText(path.join(dir, name)).split('\n');
    if (lines.at(-1) === '') lines.pop();
    for (const [index, line] of lines.entries()) {
      let row;
      try { row = JSON.parse(line); } catch { /* Report malformed rows and continue checking the file. */ }
      const id = typeof row?.item_id === 'string' ? row.item_id : '-';
      const error = code => errors.push(`${name}:${index + 1} ${id} ${code}`);
      if (!row || typeof row !== 'object' || Array.isArray(row)) { error('bad_json'); continue; }
      if (Object.keys(row).some(field => !VERDICT_KEYS.has(field))) error('extra_key');
      if (expected.get(id) !== name || !blind.has(id)) { error('unknown_item'); continue; }
      if (verdicts.has(id)) error('duplicate');
      verdicts.set(id, row);
      if (!CORES.includes(row.core)) error('bad_core');
      if (typeof row.contradiction !== 'boolean' || typeof row.unsure !== 'boolean') error('bad_flag');
      if (row.contradiction === true || row.quote !== undefined) {
        if (typeof row.quote !== 'string' || !squash(row.quote)) error('quote_missing');
        else if (!squash(blind.get(id).text).includes(squash(row.quote))) error('quote_not_in_answer');
      }
    }
  }
  for (const [id, name] of expected) {
    if (!verdicts.has(id)) errors.push(`${name}:- ${id} missing`);
  }
  return { pass, items, blind, verdicts, errors };
}

function reviewState(key, passes, work, sampleOption) {
  if (passes.some(pass => pass.errors.length)) throw Error(BAD_VERDICTS);
  const [first, second] = passes;
  const secondIds = new Map(second.items.map(item => [answerKey(item), item.item_id]));
  const decisions = new Map(first.items.map(item => {
    const id = answerKey(item);
    const pass1 = first.verdicts.get(item.item_id);
    const pass2 = second.verdicts.get(secondIds.get(id));
    const agreed = pass1.core === pass2.core && pass1.contradiction === pass2.contradiction;
    return [id, { item, pass1, pass2, agreed, ...first.blind.get(item.item_id) }];
  }));
  const mandatory = [];
  const candidates = [];
  for (const [id, { agreed, pass1, pass2 }] of decisions) {
    if (!agreed || pass1.unsure || pass2.unsure) mandatory.push(id);
    else candidates.push(id);
  }
  // summary has no --sample argument. Keep the reviewer's choice with their private progress.
  const sampleFile = path.join(work, 'review_sample.json');
  const count = sampleOption ?? (fs.existsSync(sampleFile) ? readJson(sampleFile) : 15);
  const sample = new Set(orderedBy(candidates, id => sha256(`${key.seed}|sample|${id}`)).slice(0, count));
  const selected = orderedBy([...mandatory, ...sample], id => sha256(`${key.seed}|review|${id}`));
  const reviewFile = path.join(work, 'review.jsonl');
  const reviews = new Map();
  if (fs.existsSync(reviewFile)) {
    for (const row of readJsonl(reviewFile)) {
      const id = answerKey(row);
      if (!decisions.has(id) || !CORES.includes(row.core) || typeof row.contradiction !== 'boolean') throw Error(BAD_VERDICTS);
      reviews.set(id, { core: row.core, contradiction: row.contradiction });
    }
  }
  return { decisions, sample, reviews, reviewFile, sampleFile, pending: selected.filter(id => !reviews.has(id)) };
}

const CORE_PROMPT = '핵심 답은? 1 맞음 · 2 일부 · 3 틀림 · 4 답 안 함 · s 건너뜀 · q 그만';
const CONTRADICTION_PROMPT = '정답과 어긋나는 단정이 있나? y 있음 · n 없음';
const DIVIDER = '────────────────────────────────────────';

async function review(state, sample, input, output) {
  const { decisions, reviewFile, sampleFile, pending } = state;
  if (sample !== undefined) await writeJsonAtomic(sampleFile, sample);
  if (!pending.length) { output.write('확인할 항목이 없습니다.\n'); return; }

  const reader = createInterface({ input, crlfDelay: Infinity });
  const lines = reader[Symbol.asyncIterator]();
  async function ask(prompt, allowed) {
    for (;;) {
      output.write(prompt + '\n');
      const { done, value } = await lines.next();
      if (done) return null;
      const choice = value.trim();
      if (allowed.includes(choice)) return choice;
    }
  }
  let completed = 0;
  try {
    for (const [index, id] of pending.entries()) {
      const { item, question: { question, gold }, text } = decisions.get(id);
      output.write(`[${index + 1}/${pending.length}]\n질문: ${question}\n정답: ${gold.answer}\n`);
      if (gold.note) output.write(`메모: ${gold.note}\n`);
      for (const e of gold.evidence) {
        output.write(`근거: ${e.scene_id} L${e.line_start}-${e.line_end} (${e.required ? '필수' : '보조'}) "${e.quote}"\n`);
      }
      output.write(`${DIVIDER}\n${text}\n${DIVIDER}\n`);
      const choice = await ask(CORE_PROMPT, ['1', '2', '3', '4', 's', 'q']);
      if (choice === null || choice === 'q') break;
      if (choice === 's') continue;
      const flag = await ask(CONTRADICTION_PROMPT, ['y', 'n']);
      if (flag === null) break;
      const row = { question_id: item.question_id, mode: item.mode, core: CORES[Number(choice) - 1], contradiction: flag === 'y' };
      const { O_APPEND, O_CREAT, O_NOFOLLOW, O_WRONLY } = fs.constants;
      fs.appendFileSync(reviewFile, JSON.stringify(row) + '\n', { flag: O_APPEND | O_CREAT | O_NOFOLLOW | O_WRONLY });
      completed++;
    }
  } finally {
    reader.close();
  }
  output.write(`확인 끝: 이번에 ${completed}개 · 남은 것 ${pending.length - completed}개\n`);
}

function coreCounts() {
  return Object.fromEntries([...CORES, 'undecided'].map(core => [core, 0]));
}

function totals() {
  return { questions: 0, missing: 0, failed: 0, ...coreCounts(), contradiction: 0,
    failedWithAnswer: coreCounts(), citedRequiredAny: 0, citedRequiredAll: 0, chapterSourceAnswers: 0 };
}

const isSuccess = status => status >= 200 && status < 300;

function countRow(group, row) {
  if (row.httpStatus === null) { group.missing++; return; }
  group.questions++;
  if (!isSuccess(row.httpStatus)) {
    group.failed++;
    if (row.final) group.failedWithAnswer[row.final.core]++;
    return;
  }
  if (row.final) group[row.final.core]++;
  if (row.final?.contradiction) group.contradiction++;
  if (row.citedRequiredAny) group.citedRequiredAny++;
  if (row.citedRequiredAll) group.citedRequiredAll++;
  if (row.chapterSource) group.chapterSourceAnswers++;
}

function sourceCoverage(result, gold) {
  const sources = result?.response?.sources ?? [];
  const scenes = new Set(result?.mode === 'file_search'
    ? sources.filter(s => s.target?.kind === 'scene').map(s => s.target.scriptId)
    : (result?.response?.citations ?? []).filter(c => c.status === 'shown' || c.status === 'ref_only').map(c => c.sceneId));
  const required = gold.evidence.filter(e => e.required === true);
  return {
    citedRequiredAny: required.some(e => scenes.has(e.scene_id)),
    citedRequiredAll: required.length > 0 && required.every(e => scenes.has(e.scene_id)),
    chapterSource: sources.some(s => s.target?.kind === 'chapter'),
  };
}

function finalVerdict(decision, review) {
  if (review) return review;
  if (!decision) return null;
  if (!decision.agreed) return { core: 'undecided', contradiction: null };
  const { core, contradiction } = decision.pass1;
  return { core, contradiction };
}

function comparePair(pair, a, b) {
  if (!isSuccess(a.httpStatus) || !isSuccess(b.httpStatus)) return;
  const aCorrect = a.final?.core === 'correct';
  const bCorrect = b.final?.core === 'correct';
  if (aCorrect && bCorrect) pair.bothCorrect++;
  else if (aCorrect) pair.aOnly++;
  else if (bCorrect) pair.bOnly++;
  else pair.neither++;
}

function reliability({ decisions, reviews, sample }) {
  let sameCore = 0, sameFlag = 0, sampleReviewed = 0, sampleOverturned = 0;
  for (const [id, { pass1, pass2 }] of decisions) {
    if (pass1.core === pass2.core) sameCore++;
    if (pass1.contradiction === pass2.contradiction) sameFlag++;
    if (sample.has(id) && reviews.has(id)) {
      sampleReviewed++;
      if (reviews.get(id).core !== pass1.core) sampleOverturned++;
    }
  }
  return { passAgreementCore: decisions.size ? sameCore / decisions.size : null,
    passAgreementContradiction: decisions.size ? sameFlag / decisions.size : null,
    reviewed: reviews.size, sampleReviewed, sampleOverturned };
}

function markdownTable(rows) {
  const columns = Object.keys(rows[0]);
  const lines = [columns, columns.map(() => '---'), ...rows.map(row => columns.map(column => row[column] ?? ''))];
  return lines.map(line => '| ' + line.join(' | ') + ' |').join('\n');
}

function summaryMarkdown({ byMode, byModeType, pairs, reliability }) {
  function flat({ failedWithAnswer, ...counts }) {
    for (const [core, n] of Object.entries(failedWithAnswer)) counts['failedWithAnswer.' + core] = n;
    return counts;
  }
  const modes = MODES.map(mode => ({ mode, ...flat(byMode[mode]) }));
  const types = MODES.flatMap(mode => Object.entries(byModeType[mode]).map(([type, group]) => ({ mode, type, ...flat(group) })));
  return [modes, types, pairs, [reliability]].filter(rows => rows.length).map(markdownTable).join('\n\n') + '\n';
}

async function summary(options, state, output) {
  const { pending, decisions, reviews } = state;
  if (pending.length && !options['allow-pending']) {
    throw Error(`사용자 확인이 남았습니다(${pending.length}개). review 를 먼저 끝내세요.`);
  }
  const { goldById, results } = readInputs(options);
  const byAnswer = new Map(results.map(result => [answerKey(result), result]));
  const types = new Map(results.map(result => [result.question_id, result.type]));
  // Results may still be arriving. Never join a saved verdict to a new or replaced answer.
  const answersChanged = '판정 묶음을 만든 뒤 답이 바뀌었습니다. build --force 로 다시 만들어야 합니다(판정을 처음부터 다시 받습니다).';
  for (const [id, decision] of decisions) {
    const result = byAnswer.get(id);
    if (!result || !hasAnswer(result) || result.response.answer.replace(MASK, '') !== decision.text) throw Error(answersChanged);
  }
  if (results.some(result => hasAnswer(result) && !decisions.has(answerKey(result)))) throw Error(answersChanged);

  const byMode = Object.fromEntries(MODES.map(mode => [mode, totals()]));
  const byModeType = Object.fromEntries(MODES.map(mode => [mode, Object.create(null)]));
  const pairs = MODES.flatMap((a, i) => MODES.slice(i + 1).map(b => ({ a, b, bothCorrect: 0, aOnly: 0, bOnly: 0, neither: 0 })));
  const rows = [];
  for (const question_id of [...goldById.keys()].sort()) {
    const type = types.get(question_id) ?? 'unknown';
    const questionRows = new Map();
    for (const mode of MODES) {
      const id = answerKey({ question_id, mode });
      const result = byAnswer.get(id);
      const decision = decisions.get(id);
      const review = reviews.get(id) ?? null;
      const row = { question_id, mode, type, httpStatus: result?.httpStatus ?? null,
        pass1: decision?.pass1 ?? null, pass2: decision?.pass2 ?? null, review, final: finalVerdict(decision, review),
        ...sourceCoverage(result, goldById.get(question_id)) };
      rows.push(row);
      questionRows.set(mode, row);
      countRow(byMode[mode], row);
      countRow(byModeType[mode][type] ??= totals(), row);
    }
    for (const pair of pairs) comparePair(pair, questionRows.get(pair.a), questionRows.get(pair.b));
  }
  const report = { byMode, byModeType, pairs, reliability: reliability(state) };
  writeTextAtomic(path.join(options.work, 'rows.jsonl'), rows.map(row => JSON.stringify(row) + '\n').join(''));
  await writeJsonAtomic(path.join(options.answers, 'judge_summary.json'), report);
  writeTextAtomic(path.join(options.answers, 'judge_summary.md'), summaryMarkdown(report));
  for (const [mode, n] of Object.entries(byMode)) {
    output.write(`${mode}: 맞음 ${n.correct} · 일부 ${n.partial} · 틀림 ${n.wrong} · 답 안 함 ${n.abstain} · 실패 ${n.failed} (문항 ${n.questions})\n`);
  }
}

export async function main(args, { input = process.stdin, output = process.stdout } = {}) {
  const { positionals, values } = parseArgs({ args, allowPositionals: true, options: {
    answers: { type: 'string' }, gold: { type: 'string' }, work: { type: 'string' }, seed: { type: 'string' },
    force: { type: 'boolean' }, pass: { type: 'string' }, sample: { type: 'string' }, 'allow-pending': { type: 'boolean' },
  } });
  const [command] = positionals;
  if (positionals.length !== 1 || !['build', 'check', 'review', 'summary'].includes(command) || !values.answers || !values.work ||
      (['build', 'summary'].includes(command) && !values.gold)) throw Error(USAGE);
  if (values.pass !== undefined && (command !== 'check' || !['1', '2'].includes(values.pass))) throw Error(USAGE);
  if (values.sample !== undefined) {
    if (command !== 'review' || !/^\d+$/.test(values.sample) || !Number.isSafeInteger(Number(values.sample))) throw Error(USAGE);
    values.sample = Number(values.sample);
  }
  const work = path.resolve(values.work);
  values.work = resolvedWork(work);
  if (inside(ROOT_DIR, work) || inside(ROOT_DIR, values.work)) throw Error(BAD_WORK);
  values.answers = fs.realpathSync(values.answers);
  if (inside(values.answers, values.work)) throw Error(USAGE);
  if (command === 'build') {
    await build(values, output);
    return 0;
  }
  const key = readJson(path.join(values.answers, 'judge_key.json'));
  const passes = (values.pass ? [Number(values.pass)] : PASSES).map(pass => checkPass(key, values.work, pass));
  if (command === 'check') {
    for (const { pass, verdicts, items, errors } of passes) {
      output.write(`pass ${pass}: 판정 ${verdicts.size}/${items.length} · 오류 ${errors.length}\n`);
      for (const error of errors) output.write(error + '\n');
    }
    return passes.some(pass => pass.errors.length) ? 1 : 0;
  }
  const state = reviewState(key, passes, values.work, values.sample);
  if (command === 'review') await review(state, values.sample, input, output);
  else await summary(values, state, output);
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { process.exitCode = await main(process.argv.slice(2)); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
