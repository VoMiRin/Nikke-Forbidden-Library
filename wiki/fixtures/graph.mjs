import { openDb } from '../../scripts/graph/kg-lib.mjs';

// 실제 DB 없이도 2단계의 링크 해석, 근거 검사와 정보표 판정을 그대로 거친다.
// 장면 주소만 본 사이트의 공개 경로를 가리키고, 줄과 기록은 모두 시험용이다.
export function fixtureGraph() {
  const g = openDb(':memory:');
  g.exec(`
    CREATE TABLE nodes(node_key, name, entity_type, scope);
    INSERT INTO nodes VALUES
      ('test:a', '가람', 'character', 'global'), ('test:b', '나래', 'character', 'global'),
      ('entity:char_라피', '라피', 'character', 'global'),
      ('test:office', '시험 기록실', 'organization', 'global'),
      ('test:annex', '시험 별관', 'location', 'global'), ('test:branch', '시험 분소', 'organization', 'global'),
      ('test:event#1', '첫 번째 모의 훈련', 'event', 'global'), ('test:none', '미작성 대상', 'item', 'global');
    CREATE TABLE names(node_key, name, name_kind, scope_title);
    INSERT INTO names SELECT node_key, name, 'canonical', '' FROM nodes;
    INSERT INTO names VALUES ('test:annex', '부속실', 'label', ''), ('test:branch', '숨긴 별칭', 'label', 'test');
    INSERT INTO names VALUES ('test:office', '기록실', 'label', ''), ('test:a', '숨긴 이름', 'identity_b', ''),
      ('test:a', '시험 대상', 'label', ''), ('test:office', '시험 대상', 'label', ''),
      ('test:a', '숨긴 별칭', 'label', 'test');
    CREATE TABLE titles(title_id, title, category, title_order, release_date);
    INSERT INTO titles VALUES ('test', '시험 기록', 'main_story', 0, NULL);
    CREATE TABLE scenes(scene_id, title_id, sub_title, line_count, scene_order);
    CREATE TABLE scene_lines(scene_id, line_no, text, speaker, branch_option);
    CREATE TABLE relations(link_id, subject_key, target_key, bidirectional, relation_type, epistemic_status,
      context_scope, temporal_anchor, anchor, progression, order_basis, confidence, evidence_tier,
      semantic_validated, rationale, split_from);
    CREATE TABLE relation_claimants(link_id, node_key);
    INSERT INTO relation_claimants VALUES ('test-claim', 'test:b');
    CREATE TABLE evidence(link_id, role, alt_index, scene_id, line_start, line_end, reveals_identity);
  `);
  // 공개 목록의 주소와 차례만 쓴다. 글이 없는 이웃도 차례에 남겨 둔다.
  for (const [id, title, order, date, scene] of [
    ['main_story__chapter_28', 'Chapter.28: 미지', 28],
    ['main_story__chapter_29', 'Chapter.29: 구출', 29, '2024-04-25', 'main_29_00'],
    ['main_story__chapter_30', 'Chapter.30: 보물', 30, '2024-04-25', 'main_30_00'],
    ['main_story__chapter_31', 'Chapter.31: 마수', 31],
    ['event_stories__over_the_horizon', 'OVER THE HORIZON', 103],
    ['event_stories__boom_the_ghost', 'BOOM! THE GHOST!', 104, '2025-07-17', 'boom_the_ghost_00'],
    ['event_stories__absolute', 'ABSOLUTE', 105],
    ['character_episodes__라피', '라피', 268, '2022-11-04', 'rapi_00'],
    ['blabla__personal__rapi', '라피', 502, null, 'blabla_rapi_001'],
  ]) {
    g.run('INSERT INTO titles VALUES (?, ?, ?, ?, ?)', id, title, id.split('__')[0], order, date ?? null);
    if (!scene) continue;
    g.run("INSERT INTO scenes VALUES (?, ?, ?, 1, ?)", scene, id, '시험 장면 ' + order, order);
    g.run("INSERT INTO scene_lines VALUES (?, 1, '시험 문장입니다.', NULL, 'null')", scene);
  }
  for (let i = 0; i < 10; i++) {
    const id = `main_0${Math.floor(i / 5)}_0${i % 5}`;
    g.run('INSERT INTO scenes VALUES (?, ?, ?, 10, ?)', id, 'test', `시험 장면 ${i + 1}`, i);
    for (let line = 1; line <= 10; line++) {
      g.run("INSERT INTO scene_lines VALUES (?, ?, '시험 문장입니다.', NULL, 'null')", id, line);
    }
  }
  for (const [id, from, to, type, scope = 'canon'] of [
    ['test-fact', 'a', 'office', 'affiliation'],
    ['test-claim', 'a', 'b', 'affinity_or_trust'],
    ['test-possible', 'b', 'office', 'affiliation'],
    ['test-branch', 'a', 'event#1', 'lore_or_management', 'branch'],
    ['test-role', 'b', 'a', 'command_or_hierarchy', 'roleplay_or_sim'],
    ['test-dream', 'office', 'b', 'kinship_or_creation', 'dream_or_hypothetical'],
  ]) {
    g.run(`INSERT INTO relations VALUES (?, ?, ?, 0, ?, ?, ?, 'scene_present', 'null', 'initial',
      'not_applicable', ?, 'EXTRACTED', 1, NULL, NULL)`,
    id, 'test:' + from, 'test:' + to, type, id === 'test-claim' ? 'claimed' : 'established',
    scope, id === 'test-possible' ? '가능성' : '유력한 해석');
    g.run("INSERT INTO evidence VALUES (?, 'supporting', 0, 'main_00_01', 1, 2, NULL)", id);
  }
  g.exec("UPDATE relations SET bidirectional = 1 WHERE link_id = 'test-dream'");
  return g;
}
