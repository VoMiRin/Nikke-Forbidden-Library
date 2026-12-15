import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { graphMeta, openGraph, variantKey } from '../../scripts/graph/kg-core.mjs';
import { refKey } from '../../scripts/graph/pass3.mjs';
import { checkArticle, checkerOf, checkEntry } from './check.mjs';
import { graphFile, readJson } from './content.mjs';
import { recordLocation } from './evidence.mjs';

const db = graphFile('kg', 'nikke_graph.db');
const base = (file) => graphFile('pass3', 'base', 'inc_002', 'merged', file);

// 증분 2에는 확정본 JSON만 있다. 그 인용문과 지금 DB의 글이 같은지 먼저 확인한다.
// 당시의 화자·선택지는 별도 저장본이 없으므로 양쪽에 현재 DB 값을 쓴다.
function oldEntry(g, r) {
  const locations = [];
  for (const [role, rows] of [
    ['anchor', r.anchor?.evidence], ['contradicting', r.contradicting_evidence], ['supporting', r.supporting_evidence],
  ]) {
    for (const e of rows ?? []) {
      const lines = g.all('SELECT text FROM scene_lines WHERE scene_id = ? AND line_no BETWEEN ? AND ? ORDER BY line_no',
        e.scene_id, e.line_start, e.line_end);
      assert.equal(lines.map((l) => l.text).join('\n'), e.quote, r.link_id);
      locations.push(recordLocation(g, { role, ...e }));
    }
  }
  locations.sort((a, b) => a.role.localeCompare(b.role) ||
    (a.scene_id < b.scene_id ? -1 : a.scene_id > b.scene_id ? 1 : 0) ||
    a.ranges[0][0] - b.ranges[0][0] || a.ranges[0][1] - b.ranges[0][1]);

  function key(ref) {
    if (ref.ref !== 'surface') return refKey(ref);
    const title = g.get('SELECT title_id FROM scenes WHERE scene_id = ?', r.supporting_evidence[0].scene_id);
    return `surface:${variantKey(ref.name)}@${title.title_id}`;
  }
  const core = { confidence: r.confidence, evidence_tier: r.evidence_tier, semantic_validated: Number(r.semantic_validated) };
  if (r.link_type === 'relation') {
    Object.assign(core, {
      subject_key: key(r.subject[0]), target_key: key(r.target[0]), claimants: r.claimants.map(key).sort(),
      relation_type: r.relation_type, bidirectional: Number(r.bidirectional), epistemic_status: r.epistemic_status,
      context_scope: r.context_scope, temporal_anchor: r.temporal_anchor, progression: r.progression,
      order_basis: r.order_basis, anchor: r.anchor && { kind: r.anchor.kind, scene_id: r.anchor.scene_id ?? null },
    });
  } else {
    Object.assign(core, {
      verdict: r.verdict, subject_end: r.normalized.subject.key, target_end: r.normalized.target.key, clue_side: r.roles.clue,
    });
  }
  return { kind: r.link_type, id: r.link_id, source_id: r.link_id, core, rationale: r.rationale, locations, scene_rules: [] };
}

const available = [db, base('verified_D_relations.json'), base('verified_C_links.json')].every((file) => fs.existsSync(file));
test('증분 2 확정본 → 증분 3 그래프', { skip: !available && '로컬 inc_002 확정본과 DB 필요' }, async (t) => {
  const g = openGraph(db);
  t.after(() => g.close());
  if (graphMeta(g).pass3_base_increment !== '3') return t.skip('증분 3 전용 회귀 시험');
  const ctx = checkerOf(g);
  const old = readJson(base('verified_D_relations.json')).relations;
  const missing = old.filter((r) => !g.get('SELECT 1 FROM relations WHERE link_id = ?', r.link_id));
  const results = new Map();
  for (const r of missing) {
    const ref = { kind: 'relation', id: r.link_id };
    results.set(r.link_id, checkEntry(ctx, ref, oldEntry(g, r)));
  }

  await t.test('사라진 관계 1,045개 중 796개 자동 연결, 249개 재검토', () => {
    assert.equal(results.size, 1045);
    const counts = Object.groupBy([...results.values()], (r) => r.status);
    assert.equal(counts.auto.length, 796);
    assert.equal(counts.review.length, 249);
    assert.deepEqual(counts.auto.filter((r) => r.note).map((r) => r.id), []);
    assert.equal(results.get('D1__008__063').entry.id, 'DI3__001__009');
    assert.equal(results.get('DR1__021__069').note, undefined);
    const changed = results.get('D1__029__050');
    assert.equal(changed.status, 'review');
    assert.ok(changed.changes.includes('progression') && changed.changes.includes('locations'));
    assert.equal(changed.entry, undefined);
    assert.ok(changed.candidates.includes('DI3__003__007'));
  });

  await t.test('to와 추가 분할을 합치고 철회한 후보를 뺀다. 하나여도 선택하지 않는다', () => {
    assert.deepEqual(results.get('D1__008__007').candidates, [
      'DI3__001__008', 'DI3__001__008__s1', 'DI3__001__008__s2', 'DI3__001__008__s3',
      'DI3__001__009', 'DI3__001__010',
    ]);
    const one = results.get('D1__131__066');
    assert.equal(one.status, 'review');
    assert.deepEqual(one.candidates, ['DI3__020__045']);
    assert.equal(one.entry, undefined);
    assert.ok(readJson(graphFile('pass3', 'merged', 'retracted_links.json')).links.some((r) => r.link_id === 'DI3__020__046'));
    const id = 'D1__131__066';
    const superseded = new Map([[id, { kind: 'D', to: ['DI3__020__046'] }]]);
    assert.equal(checkEntry({ ...ctx, superseded }, { kind: 'relation', id }, oldEntry(g, missing.find((r) => r.link_id === id))).status, 'error');
  });

  await t.test('설명만 바뀐 C1__223__001은 참고, 자동 연결한 번호는 다음 검사에도 유지', () => {
    const hook = readJson(base('verified_C_links.json')).links.find((r) => r.link_id === 'C1__223__001');
    const relation = missing.find((r) => r.link_id === 'D1__008__008');
    const article = {
      version: 1, id: 'test', slug: 'sample', title: '시험', target: 'entity:org_미실리스',
      sections: [{ title: '개요', paragraphs: [
        { number: 1, kind: 'fact', text: '가다.', evidence: [{ kind: 'hook', id: hook.link_id }] },
      ] }],
      infobox: [{ kind: 'relation', id: relation.link_id }],
    };
    const previous = { version: 1, id: article.id, target: article.target, entries: {
      'p1.1': oldEntry(g, hook), 'infobox.1': oldEntry(g, relation),
    } };
    const { report, snapshot } = checkArticle(ctx, article, previous);
    assert.deepEqual(report, {
      errors: [], review: [],
      auto: [{ key: 'infobox.1', from: 'D1__008__008', to: 'DI3__001__010' }],
      notes: [{ key: 'p1.1', id: hook.link_id, field: 'rationale' }],
    });
    assert.equal(previous.entries['infobox.1'].id, 'D1__008__008');
    assert.deepEqual(checkArticle({ ...ctx, superseded: new Map() }, article, snapshot).report,
      { errors: [], review: [], auto: [], notes: [] });
  });
});
