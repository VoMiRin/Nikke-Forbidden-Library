import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { createServer } from 'node:http';
import { once } from 'node:events';
import fs from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { main } from './graph/kg-eval.mjs';

test('평가 run·429·resume·ids와 방식·예산별 summary', async t => {
  const dir = await fs.mkdtemp(path.join(tmpdir(), 'kg-eval-'));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  const queries = path.join(dir, 'questions.jsonl');
  const out = path.join(dir, 'answers');
  const questions = ['G001', 'G002', 'G003'].map(question_id => ({ question_id, type: 'test', question: question_id, extra: 'excluded' }));
  await fs.writeFile(queries, questions.map(row => JSON.stringify(row)).join('\n'));
  const requests = [];
  const server = createServer(async (req, res) => {
    assert.equal(req.url, '/api/ask');
    let body = '';
    for await (const part of req) body += part;
    const data = JSON.parse(body);
    requests.push(data);
    if (requests.length === 1) { res.writeHead(429, { 'retry-after': '0.01' }); res.end('{}'); return; }
    const { prompt, mode } = data;
    res.writeHead(mode === 'graph_pack' && prompt === 'G003' ? 502 : 200);
    res.end(JSON.stringify({ answer: prompt, tokenUsage: { promptTokenCount: 100, cachedContentTokenCount: 25,
      thoughtsTokenCount: 5, candidatesTokenCount: 10 }, ...(mode !== 'graph_pack' && {
      graph: { packCharsBudget: 15000, rounds: prompt === 'G003' ? 3 : 1, toolCalls: [{}, {}] },
      citationSummary: { shown: 2, refOnly: 1, outside: 1, quoteMiss: 1 },
    }) }));
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => server.close(resolve)));
  const args = ['run', '--base', 'http://127.0.0.1:' + server.address().port, '--questions', queries, '--out', out,
    '--modes', 'graph_tools,graph_pack', '--ids', 'G001,G003'];
  await main(args);
  assert.equal(requests.length, 5);
  assert.deepEqual(requests[0], requests[1]);
  assert.deepEqual(await fs.readdir(out), ['G001__graph_pack.json', 'G001__graph_tools.json', 'G003__graph_pack.json', 'G003__graph_tools.json']);
  assert.equal(requests.filter(r => r.prompt === 'G002').length, 0);
  const saved = await fs.readFile(path.join(out, 'G001__graph_tools.json'), 'utf8');
  assert.ok(!saved.includes('excluded'));
  assert.ok(JSON.parse(saved).elapsedMs >= 10);
  await main([...args, '--resume']);
  assert.equal(requests.length, 5);
  await main(['summary', '--out', out]);
  const rows = JSON.parse(await fs.readFile(path.join(out, 'summary.json')));
  const graph = rows.find(row => row.mode === 'graph_tools');
  assert.equal(graph.packCharsBudget, 15000);
  assert.deepEqual([graph.questions, graph.success, graph.failure, graph.roundsMean, graph.roundsMax, graph.toolCallsMean,
    graph.toolCallsMax, graph.shown, graph.refOnly, graph.outside, graph.quoteMiss], [2, 2, 0, 2, 3, 2, 2, 4, 2, 2, 2]);
  assert.deepEqual([graph.prompt, graph.cached, graph.thoughts, graph.output], [200, 50, 10, 20]);
  assert.equal(graph.estimatedUsd, (150 * 0.75 + 50 * 0.0375 + 30 * 3.75) / 1e6);
  assert.ok(graph.elapsedMsMax >= graph.elapsedMsMedian);
  assert.equal(rows.find(row => row.mode === 'graph_pack').failure, 1);
  assert.match(await fs.readFile(path.join(out, 'summary.md'), 'utf8'), /graph_tools \| 15000/);
});

test('평가 재개는 429·503·깨진 JSON과 없는 파일만 묻고 이번 실행의 진행 수를 출력한다', async t => {
  const dir = await fs.mkdtemp(path.join(tmpdir(), 'kg-eval-resume-'));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  const queries = path.join(dir, 'questions.jsonl');
  const ids = ['G001', 'G002', 'G003', 'G004'];
  await fs.writeFile(queries, ids.map(id => JSON.stringify({ question_id: id, type: 'test', question: id })).join('\n'));
  const filename = (id, mode) => path.join(dir, `${id}__${mode}.json`);
  const cached = [
    ['G001', 'graph_pack', '{"httpStatus":429}'], ['G001', 'graph_tools', '{"httpStatus":200}'],
    ['G002', 'graph_pack', '{"httpStatus":503}'], ['G002', 'graph_tools', '{"httpStatus":502}'],
    ['G003', 'graph_pack', '{'], ['G004', 'graph_pack', '{"httpStatus":503}'],
  ];
  for (const [id, mode, contents] of cached) await fs.writeFile(filename(id, mode), contents);

  const requests = [];
  const statuses = [200, 201, 502, 204];
  const server = createServer(async (req, res) => {
    let body = '';
    for await (const part of req) body += part;
    const { prompt, mode } = JSON.parse(body);
    requests.push([prompt, mode]);
    res.writeHead(statuses[requests.length - 1] ?? 500);
    res.end('{}');
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => server.close(resolve)));

  const cli = (...args) => promisify(execFile)(process.execPath, ['scripts/graph/kg-eval.mjs', ...args]);
  const run = () => cli('run', '--base', 'http://127.0.0.1:' + server.address().port, '--questions', queries,
    '--modes', 'graph_pack,graph_tools,graph_pack', '--out', dir, '--ids', 'G001,G002,G003', '--resume');
  const { stdout, stderr } = await run();
  assert.equal(stdout, '');
  assert.deepEqual(requests, [['G001', 'graph_pack'], ['G002', 'graph_pack'], ['G003', 'graph_pack'], ['G003', 'graph_tools']]);
  const lines = stderr.trimEnd().split('\n');
  for (const [i, [id, mode]] of requests.entries()) {
    const saved = JSON.parse(await fs.readFile(filename(id, mode), 'utf8'));
    assert.equal(saved.httpStatus, statuses[i]);
    assert.equal(lines[i], `[${i + 1}/4] ${id} ${mode} → ${statuses[i]} (${(saved.elapsedMs / 1000).toFixed(1)}초)`);
  }
  assert.deepEqual(lines.slice(4), ['끝: 성공 3 · 실패 1']);
  for (const [id, mode, original] of cached) {
    if (!requests.some(([askedId, askedMode]) => askedId === id && askedMode === mode)) {
      assert.equal(await fs.readFile(filename(id, mode), 'utf8'), original);
    }
  }
  assert.equal((await run()).stderr.trimEnd(), '끝: 성공 0 · 실패 0');
  assert.equal(requests.length, 4);
  assert.ok((await cli('--help')).stdout.includes('--resume 은 이미 있는 결과를 건너뛰되, 공급자 혼잡(429·503)으로 실패한 것은 다시 묻는다.'));
});

test('폐기한 방식은 질문 파일을 열기 전에 거절한다', async () => {
  await assert.rejects(main(['run', '--modes', 'graph_pack,file_search', '--base', 'invalid', '--questions', 'missing', '--out', 'unused']), /없앤 방식/);
});

test('File Search 요금은 도구 입력을 합산하고 캐시된 입력은 캐시 단가로 센다', async t => {
  const out = await fs.mkdtemp(path.join(tmpdir(), 'kg-eval-cost-'));
  t.after(() => fs.rm(out, { recursive: true, force: true }));
  const counts = [12, 8, undefined];
  for (const [i, toolUsePromptTokenCount] of counts.entries()) {
    const tokenUsage = { promptTokenCount: 100, cachedContentTokenCount: 25, candidatesTokenCount: 10,
      thoughtsTokenCount: 5, toolUsePromptTokenCount };
    await fs.writeFile(path.join(out, `G00${i + 1}__file_search.json`), JSON.stringify({
      mode: 'file_search', response: { tokenUsage }, httpStatus: 200, elapsedMs: 10,
    }));
  }
  await main(['summary', '--out', out]);
  const [row] = JSON.parse(await fs.readFile(path.join(out, 'summary.json'), 'utf8'));
  assert.equal(row.toolUse, 20);
  assert.equal(row.estimatedUsd, ((300 - 75 + 20) * 0.75 + 75 * 0.0375 + 45 * 3.75) / 1e6);
  const [header, , values] = (await fs.readFile(path.join(out, 'summary.md'), 'utf8')).split('\n');
  assert.equal(values.split('|')[header.split('|').indexOf(' toolUse ')].trim(), '20');
});
