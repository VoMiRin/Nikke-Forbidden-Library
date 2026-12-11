import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { main } from './graph/kg-eval-judge.mjs';

const cli = fileURLToPath(new URL('./graph/kg-eval-judge.mjs', import.meta.url));
const root = fileURLToPath(new URL('../', import.meta.url));
const modes = ['file_search', 'graph_pack', 'graph_tools'];
const digest = text => createHash('sha256').update(text).digest('hex');
const read = file => fs.readFileSync(file, 'utf8');
const json = file => JSON.parse(read(file));
const jsonl = file => read(file).trim().split('\n').filter(Boolean).map(line => JSON.parse(line));
const save = (file, value) => fs.writeFileSync(file, JSON.stringify(value));
const lines = (file, values) => fs.writeFileSync(file, values.map(row => JSON.stringify(row) + '\n').join(''));
const answerId = ({ question_id, mode }) => question_id + '|' + mode;

function gold(question_id, n) {
  return { question_id, answer: 'private gold ' + n, ...(n % 2 === 0 && { note: 'private note' }), evidence: [
    { scene_id: 'scene_one', line_start: 3, line_end: 6, quote: 'private quote one', required: true },
    { scene_id: 'scene_two', line_start: 1, line_end: 1, quote: 'private quote two', required: true },
    { scene_id: 'scene_opt', line_start: 4, line_end: 4, quote: 'private quote three', required: false },
  ] };
}

function result(question_id, mode, n, response = {}, httpStatus = 200) {
  return { question_id, type: 'lookup', question: 'Question ' + n, mode, elapsedMs: 100, httpStatus,
    response: { answer: 'Candidate ' + n + ' [scene_two L1]', ...response } };
}

function fixture(t, goldRows, results) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kg-judge-test-'));
  t.after(() => fs.rmSync(dir, { force: true, recursive: true }));
  const answers = path.join(dir, 'answers'), work = path.join(dir, 'work');
  fs.mkdirSync(answers);
  const goldFiles = ['gold-a.jsonl', 'gold-b.jsonl'].map((name, i) => {
    const file = path.join(dir, name);
    lines(file, goldRows.filter((_, n) => n % 2 === i));
    return file;
  });
  for (const row of results) save(path.join(answers, row.question_id + '__' + row.mode + '.json'), row);
  const args = (command, extra = []) => [command, '--answers', answers, '--work', work,
    ...(['build', 'summary'].includes(command) ? ['--gold', goldFiles.join(',')] : []), ...extra];
  async function run(command, extra, stdin = '') {
    let stdout = '';
    const status = await main(args(command, extra), { input: Readable.from([stdin]), output: { write: chunk => { stdout += chunk; } } });
    return { status, stdout };
  }
  const bundles = pass => fs.readdirSync(path.join(work, 'pass' + pass)).filter(name => name.startsWith('bundle_')).sort()
    .map(name => json(path.join(work, 'pass' + pass, name)));
  const key = () => json(path.join(answers, 'judge_key.json'));
  function verdicts(choose) {
    const items = new Map(key().items.map(item => [item.item_id, item]));
    for (const pass of [1, 2]) {
      for (const bundle of bundles(pass)) {
        const rows = bundle.questions.flatMap(q => q.answers.map(({ item_id, text }) => ({
          item_id, core: 'correct', contradiction: false, unsure: false, ...choose(items.get(item_id), text),
        })));
        lines(path.join(work, 'pass' + pass, `verdicts_${bundle.bundle}.jsonl`), rows);
      }
    }
  }
  return { dir, answers, work, args, run, key, bundles, verdicts };
}

test('build blinds both passes in the specified hash order and reproduces every byte on force', async t => {
  const ids = Array.from({ length: 18 }, (_, i) => 'blind_id_' + i);
  const rawText = '  first line\nnext [abc L1, L3 ~ L4] (확인 안 됨) and\t [abc L0009–10].\n[x] (확인 안 됨)  ';
  const masked = '  first line\nnext and.\n[x] (확인 안 됨)  ';
  const results = ids.flatMap((id, n) => modes.map((mode, i) =>
    result(id, mode, n, { answer: rawText, ...(i === 2 && { failureCode: 'mock_failure' }) }, i === 2 ? 503 : 201)));
  const f = fixture(t, ids.map(gold), results);
  const args = ['--seed', 'fixed'];
  assert.equal((await f.run('build', args)).stdout, '묶음: 문항 18 · 답 54 · 묶음 파일 2개씩 두 차례\n');
  const files = [path.join(f.answers, 'judge_key.json')];
  const key = f.key();
  assert.equal(key.seed, 'fixed');
  assert.equal(new Set(key.items.map(item => item.item_id)).size, 108);
  for (const pass of [1, 2]) {
    const bundles = f.bundles(pass);
    assert.deepEqual(bundles.map(b => [b.bundle, b.pass, b.questions.length]), [['01', pass, 16], ['02', pass, 2]]);
    const sorted = ids.slice().sort((a, b) => digest(`fixed|${pass}|${a}`).localeCompare(digest(`fixed|${pass}|${b}`)));
    const questions = bundles.flatMap(b => b.questions);
    assert.doesNotMatch(JSON.stringify(bundles), /question_id|"mode"|"type"|httpStatus|failureCode|blind_id_|file_search|graph_pack|graph_tools/);
    for (const [i, id] of sorted.entries()) {
      const n = ids.indexOf(id);
      const { question_id, ...expectedGold } = gold(id, n);
      const answers = modes.map(mode => ({ item_id: `J${pass}_` + digest(`fixed|${pass}|${id}|${mode}`).slice(0, 10), text: masked }));
      assert.deepEqual(questions[i], { question: 'Question ' + n, gold: expectedGold,
        answers: answers.sort((a, b) => a.item_id.localeCompare(b.item_id)) });
    }
    for (const b of bundles) files.push(path.join(f.work, 'pass' + pass, `bundle_${b.bundle}.json`));
  }
  for (const item of key.items) {
    assert.deepEqual(Object.keys(item).sort(), ['failureCode', 'httpStatus', 'item_id', 'mode', 'pass', 'question_id', 'type']);
    assert.equal(item.failureCode, item.mode === 'graph_tools' ? 'mock_failure' : null);
  }
  assert.notDeepEqual(f.bundles(1)[0].questions.map(q => q.question), f.bundles(2)[0].questions.map(q => q.question));
  assert.doesNotMatch(read(files[0]), /private|scene_one|first line|Question /);
  const snapshot = files.map(read);
  const obsolete = ['pass1/verdicts_01.jsonl', 'pass2/bundle_90.json', 'review.jsonl', 'rows.jsonl', 'review_sample.json'];
  for (const name of obsolete) fs.writeFileSync(path.join(f.work, name), 'old');
  await assert.rejects(f.run('build', args), { message: '이미 만든 판정 묶음이 있습니다. 다시 만들려면 --force 를 주세요(진행 중인 판정은 못 쓰게 됩니다).' });
  assert.deepEqual(files.map(read), snapshot);
  await f.run('build', [...args, '--force']);
  assert.deepEqual(files.map(read), snapshot);
  assert.ok(obsolete.every(name => !fs.existsSync(path.join(f.work, name))));
});

test('build checks all result IDs before writes, filters empty answers, and generates a 16-digit seed', async t => {
  const id = 'blind_a';
  const f = fixture(t, [gold(id, 0)], [
    result(id, 'file_search', 0, { answer: ' \t ' }), result(id, 'graph_pack', 0, { answer: null }, 503),
    result(id, 'graph_tools', 0, {}, 500),
  ]);
  const stray = path.join(f.answers, 'unknown__graph_tools.json');
  save(stray, result('unknown', 'graph_tools', 0, { answer: '' }));
  await assert.rejects(f.run('build'), { message: '정답에 없는 문항입니다: unknown' });
  assert.ok(!fs.existsSync(f.work));
  fs.unlinkSync(stray);
  assert.equal((await f.run('build')).stdout, '묶음: 문항 1 · 답 1 · 묶음 파일 1개씩 두 차례\n');
  assert.match(f.key().seed, /^[a-f0-9]{16}$/);
  assert.deepEqual(f.key().items.map(item => item.httpStatus), [500, 500]);
  f.verdicts(() => ({}));
  await f.run('summary', ['--allow-pending']);
  const { byMode } = json(path.join(f.answers, 'judge_summary.json'));
  assert.equal(byMode.file_search.questions, 1);
  assert.equal(byMode.file_search.undecided, 0);
  assert.equal(byMode.graph_tools.failedWithAnswer.correct, 1);
});

test('all commands reject repository work paths including a new subdirectory under a symlink', async t => {
  const f = fixture(t, [], []);
  const link = path.join(f.dir, 'linked-repository');
  fs.symlinkSync(root, link);
  for (const command of ['build', 'check', 'review', 'summary']) {
    for (const unsafe of [root, path.join(link, 'not-created', 'work')]) {
      await assert.rejects(f.run(command, ['--work', unsafe]), { message: '판정 폴더는 저장소 밖에 두어야 합니다.' });
    }
  }
  assert.deepEqual(fs.readdirSync(f.answers), []);
});

test('check reports all nine codes with filenames and physical lines, and sets the CLI exit status', async t => {
  const ids = ['blind_a', 'blind_b'];
  const f = fixture(t, ids.map(gold), ids.map((id, i) => result(id, modes[0], i)));
  await f.run('build', ['--seed', 'checks']);
  f.verdicts(() => ({}));
  const file = path.join(f.work, 'pass1', 'verdicts_01.jsonl');
  const [a, b] = jsonl(file);
  const otherPass = f.key().items.find(item => item.pass === 2).item_id;
  const write = row => JSON.stringify({ ...a, ...row });
  fs.writeFileSync(file, [
    '{', write({ item_id: otherPass }), write({ extra: 'extra' }),
    write({ core: 'bad', unsure: 0, contradiction: true }), write({ contradiction: true, quote: '[scene_two L1]' }), '',
  ].join('\n'));
  const checked = spawnSync(process.execPath, [cli, ...f.args('check', ['--pass', '1'])], { encoding: 'utf8' });
  assert.equal(checked.status, 1);
  assert.deepEqual(checked.stdout.trimEnd().split('\n'), [
    'pass 1: 판정 1/2 · 오류 10', 'verdicts_01.jsonl:1 - bad_json',
    `verdicts_01.jsonl:2 ${otherPass} unknown_item`, `verdicts_01.jsonl:3 ${a.item_id} extra_key`,
    ...['duplicate', 'bad_core', 'bad_flag', 'quote_missing'].map(code => `verdicts_01.jsonl:4 ${a.item_id} ${code}`),
    ...['duplicate', 'quote_not_in_answer'].map(code => `verdicts_01.jsonl:5 ${a.item_id} ${code}`),
    `verdicts_01.jsonl:- ${b.item_id} missing`,
  ]);
  for (const cmd of ['review', 'summary']) {
    await assert.rejects(f.run(cmd), { message: '판정 파일에 오류가 있습니다. check 를 먼저 통과시키세요.' });
  }
  const clean = spawnSync(process.execPath, [cli, ...f.args('check', ['--pass', '2'])], { encoding: 'utf8' });
  assert.equal(clean.status, 0);
  assert.equal(clean.stdout, 'pass 2: 판정 2/2 · 오류 0\n');
  f.verdicts(() => ({ contradiction: true, quote: 'C a\tndi\n date' }));
  assert.deepEqual(await f.run('check'), { status: 0, stdout: 'pass 1: 판정 2/2 · 오류 0\npass 2: 판정 2/2 · 오류 0\n' });
  fs.unlinkSync(file);
  assert.match((await f.run('check')).stdout, /^pass 1: 판정 0\/2 · 오류 2\n/);
});

test('review selects all four groups blindly, retries invalid keys, and resumes skipped and interrupted answers', async t => {
  const ids = Array.from({ length: 8 }, (_, i) => 'hidden_id_' + i);
  const results = ids.map((id, i) => result(id, modes[i % 3], i));
  const f = fixture(t, ids.map(gold), results);
  await f.run('build', ['--seed', 'reviewing']);
  f.verdicts(({ pass, question_id }) => {
    if (pass === 2 && question_id === ids[0]) return { core: 'partial' };
    if (pass === 1 && question_id === ids[1]) return { contradiction: true, quote: 'Candidate' };
    return { unsure: pass === 2 && question_id === ids[2] };
  });
  const ranked = (purpose, rows) => rows.slice().sort((a, b) =>
    digest('reviewing|' + purpose + '|' + answerId(a)).localeCompare(digest('reviewing|' + purpose + '|' + answerId(b))));
  const sample = ranked('sample', results.slice(3))[0];
  const order = ranked('review', [...results.slice(0, 3), sample]);
  const file = path.join(f.work, 'review.jsonl');
  const first = await f.run('review', ['--sample', '1'], '???\n1\nmaybe\ny\ns\nq\n');
  assert.equal(first.status, 0);
  assert.match(first.stdout, /^\[1\/4\]\n질문: Question /);
  const corePrompt = '핵심 답은? 1 맞음 · 2 일부 · 3 틀림 · 4 답 안 함 · s 건너뜀 · q 그만';
  const flagPrompt = '정답과 어긋나는 단정이 있나? y 있음 · n 없음';
  assert.ok(first.stdout.includes(corePrompt + '\n' + corePrompt));
  assert.ok(first.stdout.includes(flagPrompt + '\n' + flagPrompt));
  assert.ok(first.stdout.endsWith('확인 끝: 이번에 1개 · 남은 것 3개\n'));
  assert.deepEqual(jsonl(file), [{ question_id: order[0].question_id, mode: order[0].mode, core: 'correct', contradiction: true }]);
  const second = await f.run('review', [], '2\nn\n3\ny\n4\nn\n');
  assert.ok(second.stdout.startsWith('[1/3]\n'));
  assert.ok(second.stdout.endsWith('확인 끝: 이번에 3개 · 남은 것 0개\n'));
  for (const [text, expected] of [[first.stdout, order.slice(0, 3)], [second.stdout, order.slice(1)]]) {
    assert.deepEqual([...text.matchAll(/^질문: (.*)$/gm)].map(m => m[1]), expected.map(row => row.question));
    assert.doesNotMatch(text, /hidden_id_|file_search|graph_pack|graph_tools|correct|partial|wrong|abstain|unsure|sample|J[12]_|scene_two L1\]/);
    for (const row of expected) {
      const n = ids.indexOf(row.question_id);
      const block = [`질문: Question ${n}`, `정답: private gold ${n}`, ...(n % 2 === 0 ? ['메모: private note'] : []),
        '근거: scene_one L3-6 (필수) "private quote one"', '근거: scene_two L1-1 (필수) "private quote two"',
        '근거: scene_opt L4-4 (보조) "private quote three"', '────────────────────────────────────────',
        `Candidate ${n}`, '────────────────────────────────────────', corePrompt].join('\n');
      assert.ok(text.includes(block));
    }
  }
  assert.deepEqual(jsonl(file).map(row => row.core), ['correct', 'partial', 'wrong', 'abstain']);
  assert.equal((await f.run('review')).stdout, '확인할 항목이 없습니다.\n');
  await f.run('summary');
  assert.equal(json(path.join(f.answers, 'judge_summary.json')).reliability.sampleReviewed, 1);
});

test('default sampling takes 15 agreed answers and a zero sample also applies to summary', async t => {
  const ids = Array.from({ length: 18 }, (_, i) => 'blind_' + i);
  const f = fixture(t, ids.map(gold), ids.map((id, i) => result(id, modes[0], i)));
  await f.run('build', ['--seed', 'sampling']);
  f.verdicts(() => ({}));
  await assert.rejects(f.run('summary'), { message: '사용자 확인이 남았습니다(15개). review 를 먼저 끝내세요.' });
  const stopped = await f.run('review', [], '1\n');
  assert.ok(stopped.stdout.endsWith('확인 끝: 이번에 0개 · 남은 것 15개\n'));
  assert.ok(!fs.existsSync(path.join(f.work, 'review.jsonl')));
  assert.equal((await f.run('review', ['--sample', '0'])).stdout, '확인할 항목이 없습니다.\n');
  await f.run('summary');
  const report = json(path.join(f.answers, 'judge_summary.json'));
  assert.equal(report.byMode.file_search.correct, 18);
  assert.equal(report.reliability.reviewed, 0);
});

for (const [change, mutate] of [
  ['changed', dir => save(path.join(dir, 'blind_a__file_search.json'), result('blind_a', 'file_search', 0, { answer: 'Replacement' }))],
  ['added', dir => save(path.join(dir, 'blind_a__graph_pack.json'), result('blind_a', 'graph_pack', 0))],
  ['removed', dir => fs.unlinkSync(path.join(dir, 'blind_a__file_search.json'))],
]) {
  test(`summary leaves its outputs untouched when an answer is ${change} after build`, async t => {
    const f = fixture(t, [gold('blind_a', 0)], [result('blind_a', 'file_search', 0)]);
    await f.run('build', ['--seed', 'changes']);
    f.verdicts(() => ({}));
    await f.run('review', [], '1\nn\n');
    mutate(f.answers);

    const error = { message: '판정 묶음을 만든 뒤 답이 바뀌었습니다. build --force 로 다시 만들어야 합니다(판정을 처음부터 다시 받습니다).' };
    const outputs = [path.join(f.answers, 'judge_summary.json'), path.join(f.work, 'rows.jsonl')];
    await assert.rejects(f.run('summary'), error);
    for (const file of outputs) assert.ok(!fs.existsSync(file));

    for (const file of outputs) save(file, { previous: true });
    await assert.rejects(f.run('summary'), error);
    for (const file of outputs) assert.equal(read(file), '{"previous":true}');
  });
}

test('summary counts failures, missing modes, source coverage, comparisons, agreement and a sample overturn', async t => {
  const ids = ['private_id_a', 'private_id_b', 'private_id_c', 'private_id_d', 'private_id_e', 'private_id_f'];
  const [file, pack, tools] = modes;
  const scene = scriptId => ({ target: { kind: 'scene', scriptId } });
  const chapter = { target: { kind: 'chapter', scriptId: 'scene_two' } };
  const citation = (sceneId, status) => ({ sceneId, status });
  const both = [citation('scene_one', 'shown'), citation('scene_two', 'ref_only')];
  const make = (n, mode, response, status) => ({ ...result(ids[n], mode, n, response, status),
    type: [0, 2].includes(n) ? 'lookup' : 'link' });
  const results = [
    make(0, file, { sources: [scene('scene_one'), scene('scene_two'), chapter] }),
    make(0, pack, { citations: both }),
    make(0, tools, { citations: both, sources: [chapter], failureCode: 'failed_mock' }, 503),
    make(1, file, { sources: [chapter, scene('scene_opt')], citations: both }),
    make(1, pack, { citations: [citation('scene_one', 'outside'), citation('scene_two', 'unknown_scene')], sources: [scene('scene_one')] }),
    make(1, tools, {}, 201),
    make(2, file, { answer: null }, 502),
    make(2, pack, { citations: [citation('scene_two', 'shown')], sources: [chapter] }),
    make(2, tools, { citations: both }),
    make(3, file, { sources: [scene('scene_one'), scene('scene_one')] }),
    make(3, tools, {}), make(4, pack, { answer: '   ' }, 429),
  ];
  const f = fixture(t, ids.map(gold), results);
  await f.run('build', ['--seed', 'summary']);
  // One different core, one different contradiction flag, and one unsure answer.
  function verdict({ question_id, mode, pass }) {
    if (question_id === ids[0] && mode === pack) return { core: pass === 1 ? 'partial' : 'correct' };
    if ((question_id === ids[0] && mode === tools) || (question_id === ids[2] && mode === pack)) {
      return { core: 'wrong', contradiction: true, quote: 'Candidate' };
    }
    if (question_id === ids[1] && mode === tools) return { core: 'abstain' };
    if (question_id === ids[2] && mode === tools) return { unsure: true };
    if (question_id === ids[3] && mode === file) return { core: 'partial' };
    if (question_id === ids[3] && mode === tools) return { core: 'wrong', ...(pass === 2 && { contradiction: true, quote: 'Candidate' }) };
    return { core: 'correct' };
  }
  f.verdicts(verdict);
  const reportFile = path.join(f.answers, 'judge_summary.json');
  const mdFile = path.join(f.answers, 'judge_summary.md');
  const rowsFile = path.join(f.work, 'rows.jsonl');
  await assert.rejects(f.run('summary'), { message: '사용자 확인이 남았습니다(10개). review 를 먼저 끝내세요.' });
  for (const file of [reportFile, mdFile, rowsFile]) assert.ok(!fs.existsSync(file));

  await f.run('summary', ['--allow-pending']);
  let report = json(reportFile);
  assert.equal(report.byMode.graph_pack.undecided, 1);
  assert.equal(report.byMode.graph_tools.undecided, 1);
  assert.equal(report.byMode.graph_tools.correct, 1);
  assert.equal(report.byMode.graph_tools.failedWithAnswer.wrong, 1);
  assert.deepEqual(report.reliability, { passAgreementCore: 0.9, passAgreementContradiction: 0.9, reviewed: 0,
    sampleReviewed: 0, sampleOverturned: 0 });

  const ordered = f.key().items.filter(item => item.pass === 1).sort((a, b) =>
    digest('summary|review|' + answerId(a)).localeCompare(digest('summary|review|' + answerId(b))));
  const input = ordered.flatMap(item => {
    const choice = verdict({ ...item, pass: 2 });
    if (item.question_id === ids[1] && item.mode === file) return ['3', 'y'];
    return [({ correct: '1', partial: '2', wrong: '3', abstain: '4' })[choice.core ?? 'correct'], choice.contradiction ? 'y' : 'n'];
  }).join('\n') + '\n';
  assert.ok((await f.run('review', [], input)).stdout.endsWith('확인 끝: 이번에 10개 · 남은 것 0개\n'));
  assert.equal((await f.run('summary')).stdout, [
    'file_search: 맞음 1 · 일부 1 · 틀림 1 · 답 안 함 0 · 실패 1 (문항 4)',
    'graph_pack: 맞음 2 · 일부 0 · 틀림 1 · 답 안 함 0 · 실패 1 (문항 4)',
    'graph_tools: 맞음 1 · 일부 0 · 틀림 1 · 답 안 함 1 · 실패 1 (문항 4)', '',
  ].join('\n'));
  report = json(reportFile);
  const base = { questions: 4, missing: 2, failed: 1, correct: 1, partial: 0, wrong: 1, abstain: 0, undecided: 0,
    contradiction: 1, failedWithAnswer: { correct: 0, partial: 0, wrong: 0, abstain: 0, undecided: 0 },
    citedRequiredAny: 2, citedRequiredAll: 1, chapterSourceAnswers: 0 };
  assert.deepEqual(report.byMode, {
    [file]: { ...base, partial: 1, chapterSourceAnswers: 2 },
    [pack]: { ...base, correct: 2, chapterSourceAnswers: 1 },
    [tools]: { ...base, abstain: 1, failedWithAnswer: { ...base.failedWithAnswer, wrong: 1 }, citedRequiredAny: 1 },
  });
  assert.deepEqual(report.byModeType[file].lookup, { ...base, questions: 2, missing: 0, wrong: 0,
    contradiction: 0, citedRequiredAny: 1, chapterSourceAnswers: 1 });
  for (const mode of modes) {
    const groups = Object.values(report.byModeType[mode]);
    for (const [field, count] of Object.entries(report.byMode[mode])) {
      if (field === 'failedWithAnswer') {
        for (const [core, n] of Object.entries(count)) assert.equal(groups.reduce((a, g) => a + g[field][core], 0), n);
      } else assert.equal(groups.reduce((a, g) => a + g[field], 0), count);
    }
    assert.equal(report.byModeType[mode].unknown.missing, 1);
  }
  assert.deepEqual(report.pairs, [
    { a: file, b: pack, bothCorrect: 1, aOnly: 0, bOnly: 1, neither: 0 },
    { a: file, b: tools, bothCorrect: 0, aOnly: 0, bOnly: 0, neither: 2 },
    { a: pack, b: tools, bothCorrect: 0, aOnly: 1, bOnly: 1, neither: 0 },
  ]);
  assert.deepEqual(report.reliability, { passAgreementCore: 0.9, passAgreementContradiction: 0.9,
    reviewed: 10, sampleReviewed: 7, sampleOverturned: 1 });
  const md = read(mdFile);
  assert.match(md, /\| chapterSourceAnswers \|/);
  assert.match(md, /\| failedWithAnswer\.undecided \|/);
  assert.doesNotMatch(md + read(reportFile), /private_|private gold|private quote|scene_one|Candidate|Question |J[12]_/);
  const rows = jsonl(rowsFile);
  const overturned = rows.find(row => row.question_id === ids[1] && row.mode === file);
  assert.equal(overturned.pass1.core, 'correct');
  assert.equal(overturned.pass2.core, 'correct');
  assert.deepEqual(overturned.review, { core: 'wrong', contradiction: true });
  assert.deepEqual(overturned.final, overturned.review);
  assert.equal(overturned.citedRequiredAny, false);
  assert.equal(rows.find(row => row.question_id === ids[0] && row.mode === pack).citedRequiredAll, true);
  const outputs = [reportFile, mdFile, rowsFile].map(read);
  await f.run('summary');
  assert.deepEqual([reportFile, mdFile, rowsFile].map(read), outputs);
  assert.deepEqual(fs.readdirSync(f.answers).filter(name => !name.includes('__')).sort(),
    ['judge_key.json', 'judge_summary.json', 'judge_summary.md']);
});
