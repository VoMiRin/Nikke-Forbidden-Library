import { isDeepStrictEqual as equal } from 'node:util';
import { LABELS, mergeLines } from '../../scripts/graph/kg-core.mjs';
import { sha256 } from '../../scripts/graph/lib.mjs';
import { graphFile, readJson } from './content.mjs';

export function sceneLocation(g, { scene_id, ranges = [], branch_option = null }, role = 'scene') {
  const scene = g.get('SELECT line_count FROM scenes WHERE scene_id = ?', scene_id);
  if (!scene) throw new Error(`없는 장면: ${scene_id}`);
  for (const [a, b] of ranges) {
    if (a < 1 || b < a || b > scene.line_count) throw new Error(`${scene_id} 줄 범위 오류: ${a}-${b}`);
  }
  const intervals = mergeLines(ranges.map(([from, to]) => ({ scene_id, from, to })));
  const lines = [];
  const optionLines = [];
  let matched = false;
  for (const { from, to } of intervals.length ? intervals : [{ from: 1, to: scene.line_count }]) {
    const rows = g.all(`SELECT text, speaker, branch_option FROM scene_lines
      WHERE scene_id = ? AND line_no BETWEEN ? AND ? ORDER BY line_no`, scene_id, from, to);
    if (rows.length !== to - from + 1) throw new Error(`${scene_id} 원문 줄 누락: ${from}-${to}`);
    for (const [offset, row] of rows.entries()) {
      const option = JSON.parse(row.branch_option);
      if (branch_option) {
        if (equal(option, branch_option)) {
          matched = true;
          if (!ranges.length) optionLines.push({ scene_id, from: from + offset, to: from + offset });
        } else if (!ranges.length) continue;
        else if (option) throw new Error(`${scene_id} 다른 선택지의 줄 포함`);
      }
      lines.push([row.text, row.speaker, option && [option.choice_line, option.option_text]]);
    }
  }
  if (branch_option && !matched) throw new Error(`${scene_id} 지정한 선택지가 근거에 없음`);
  const used = ranges.length ? intervals : mergeLines(optionLines);
  return {
    scene_id, role, ranges: used.map(({ from, to }) => [from, to]), branch_option,
    sha256: sha256(JSON.stringify(lines)),
  };
}

export function recordLocation(g, row) {
  const loc = sceneLocation(g, { scene_id: row.scene_id, ranges: [[row.line_start, row.line_end]] }, row.role);
  if (row.reveals_identity != null) loc.reveals_identity = Boolean(row.reveals_identity);
  if (row.alt_index) loc.alt_index = row.alt_index;
  return loc;
}

// 검증 여부는 semantic_validated다. 처리 이력(pass3_status·pass3_source)과 사슬 번호는 비교하지 않는다.
const validation = 'confidence, evidence_tier, semantic_validated, rationale';
const recordQueries = {
  relation: `SELECT subject_key, target_key, bidirectional, relation_type, epistemic_status, context_scope,
    temporal_anchor, anchor, progression, order_basis, ${validation} FROM relations WHERE link_id = ?`,
  identity: `SELECT target_key, link_type, verdict, ${validation} FROM identities WHERE link_id = ?`,
  hook: `SELECT subject_end, target_end, clue_side, verdict, ${validation} FROM hooks WHERE link_id = ?`,
  open_hook: `SELECT clue_category, keyword, status, note AS rationale, clue_links FROM open_hooks WHERE item_id = ?`,
};

export function readEntry(g, ref) {
  const { kind } = ref;
  const id = ref.scene_id ?? ref.id;
  const entry = { kind, source_id: id, id, core: {}, rationale: null, scene_rules: [] };
  if (kind === 'scene') return { ...entry, locations: [sceneLocation(g, ref)] };
  const row = g.get(recordQueries[kind], id);
  if (!row) return null;
  const { rationale, ...core } = row;
  if (kind === 'relation') {
    const anchor = JSON.parse(core.anchor);
    core.anchor = anchor && { kind: anchor.kind, scene_id: anchor.scene_id ?? null };
    core.claimants = g.all('SELECT node_key FROM relation_claimants WHERE link_id = ? ORDER BY node_key', id)
      .map(({ node_key }) => node_key);
  } else if (kind === 'identity') {
    core.subjects = g.all('SELECT item_id, unknown_id, voice_index FROM identity_subjects WHERE link_id = ? ORDER BY item_id, seq', id)
      .map((subject) => ({ ...subject }));
  } else if (kind === 'open_hook') {
    core.clue_links = JSON.parse(core.clue_links).sort();
  }
  const rows = kind === 'open_hook'
    ? g.all("SELECT 'open_hook' AS role, scene_id, line_start, line_end FROM p1_items WHERE item_id = ?", id)
    : g.all(`SELECT role, alt_index, scene_id, line_start, line_end, reveals_identity FROM evidence
        WHERE link_id = ? ORDER BY role, alt_index, scene_id, line_start, line_end, reveals_identity`, id);
  if (!rows.length) throw new Error(`${id} 근거 위치 누락`);
  return { ...entry, core, rationale, locations: rows.map((r) => recordLocation(g, r)) };
}

export function infoboxRow(g, { kind, id, core }) {
  const fact = core.context_scope === 'canon' && core.epistemic_status === 'established' && core.confidence !== '가능성';
  const claimants = (core.claimants ?? []).map((key) => g.get('SELECT name FROM nodes WHERE node_key = ?', key).name);
  return {
    kind, id, fact, confidence: core.confidence ?? null,
    context: LABELS.context_scope[core.context_scope] ?? core.verdict ?? core.status,
    claimants: fact || claimants.length ? claimants : ['주장자 없음'],
  };
}

// 전역 병합과 달리 장면 규칙은 자동으로 대상을 바꾸지 않는다. 검토한 범위를 근거와 함께 저장한다.
export function sceneRulesOf(g, rules = readJson(graphFile('kg', 'overrides.json')).scene_entity_rules) {
  const byScene = new Map();
  for (const rule of rules) {
    const scope = new Map();
    for (const title of rule.titles ?? []) {
      for (const { scene_id } of g.all('SELECT scene_id FROM scenes WHERE title_id = ?', title)) scope.set(scene_id, null);
    }
    for (const range of rule.scene_range ?? []) {
      const rows = g.all(`SELECT scene_id FROM scenes WHERE title_id = ? AND scene_order BETWEEN
        (SELECT scene_order FROM scenes WHERE scene_id = ?) AND (SELECT scene_order FROM scenes WHERE scene_id = ?)`,
      range.title_id, range.from, range.to);
      for (const { scene_id } of rows) scope.set(scene_id, null);
    }
    for (const { scene_id, line } of rule.split_scenes ?? []) scope.set(scene_id, line);
    for (const [scene_id, line] of scope) {
      if (!byScene.has(scene_id)) byScene.set(scene_id, []);
      byScene.get(scene_id).push({ scene_id, from: rule.from, to: rule.to, line });
    }
  }
  return (entry, targets) => {
    const { subject_key, target_key, claimants = [] } = entry.core;
    const keys = new Set([...targets, subject_key, target_key, ...claimants]);
    const affected = new Set();
    for (const { scene_id, ranges } of entry.locations) {
      for (const rule of byScene.get(scene_id) ?? []) {
        if (!keys.has(rule.from)) continue;
        if (rule.line && ranges.length && ranges.every(([start]) => start >= rule.line)) continue;
        affected.add(rule);
      }
    }
    return [...affected];
  };
}
