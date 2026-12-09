// Pass 3 반영 도구(설계 docs/graphrag/GRAPH_RAG_PASS3_REFLECT_DESIGN.md, 2026-12-09 사용자 승인)
// 층 출력(GPT 합침·재판정·최종 판정·재검토)을 Pass 2 원 기록에 입혀 기록마다 지금 상태를 만든다.
// - 확정본은 입력에서 다시 만드는 산출물이다. Pass 2 파일과 층 출력은 고치지 않는다
// - 층 출력은 모두 Pass 2 원 기록에 대한 판정이라 가장 위 층 하나를 입힌다(3절)
// - 기계는 분명한 경우만 고치고 나머지는 뒤처리 대기열(P3F)로 보낸다(5절)
//
//   node scripts/graph/pass3-reflect.mjs build [--run=main]   → reflect/state.json, reflect/queue.json, reflect/reflect_report.md
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GRAPH_DATA_DIR, writeJsonAtomic } from './lib.mjs';
import { readJsonIfExists, relPath } from './pass2-lib.mjs';
import { makeCtx, pathsOf, refKey } from './pass3.mjs';
import { applyFix, citesOf, gpaths, stampValid } from './pass3-review.mjs';

const __filename = fileURLToPath(import.meta.url);
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const sha256 = (text) => createHash('sha256').update(text).digest('hex');
const pad2 = (n) => String(n).padStart(2, '0');
const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

export const REFLECT_STATE_SCHEMA_VERSION = 'pass3-reflect-state-0.1.0';
const MERGES_PATH = path.join(GRAPH_DATA_DIR, 'pass2', 'user_entity_merges.json');

export const rpaths = (run) => {
  const root = path.join(pathsOf(run).root, 'reflect');
  return {
    root,
    state: path.join(root, 'state.json'),
    queue: path.join(root, 'queue.json'),
    report: path.join(root, 'reflect_report.md'),
    overrides: path.join(root, 'overrides.json'),
  };
};

// ---------------------------------------------------------------------------
// 층

/** 판정 층 순위(3절). 클수록 위. W는 rationale만 쓰는 층이라 순위 없음 */
export const LAYER_RANK = { R: 1, J: 2, RX: 3, JX: 4 };
export const STATUS_OF = { GPT: null, R: 'rejudged', J: 'adjudicated', RX: 'rechecked', JX: 'rechecked' };
const TIER_RANK = { EXTRACTED: 0, INFERRED: 1, AMBIGUOUS: 2 };
export const weakerTier = (a, b) => (a == null ? b : b == null ? a : TIER_RANK[a] >= TIER_RANK[b] ? a : b);
const EXTRA_DISAGREEMENTS = new Set(['rewrite_doubt']);

const listGroupsOf = (run) => {
  const G = gpaths(run);
  return fs.readdirSync(G.groupsDir).filter((f) => /^group_\d+\.json$/.test(f)).map((f) => readJson(path.join(G.groupsDir, f))).sort((a, b) => a.group - b.group);
};

/** link_id → { group, r(합침 기록), p1, p2, layers[] }. 도장이 안 맞는 묶음이 있으면 멈춘다 */
export const loadLayers = (run) => {
  const G = gpaths(run);
  const entries = new Map();
  const groups = listGroupsOf(run);
  const shardOf = new Map();
  for (const grp of groups) {
    for (const bid of grp.bundles) {
      for (const pass of [1, 2]) {
        const P = pathsOf(run, pass);
        const doc = readJson(path.join(P.shards, `${bid}.json`));
        for (const v of doc.verdicts) shardOf.set(`${pass}:${v.link_id}`, v);
      }
    }
    for (const r of grp.records) {
      if (entries.has(r.link_id)) throw new Error(`${r.link_id}가 회차군 두 곳에 있다`);
      entries.set(r.link_id, { group: grp.group, r, p1: shardOf.get(`1:${r.link_id}`), p2: shardOf.get(`2:${r.link_id}`), layers: [] });
    }
  }
  const stale = [];
  const add = (planPath, label, dirs) => {
    const plan = readJsonIfExists(planPath);
    if (!plan) return;
    for (const b of plan.bundles) {
      if (!stampValid(dirs.stamps, dirs.bundles, dirs.shards, b.bundle_id)) { stale.push(b.bundle_id); continue; }
      const bundle = readJson(path.join(dirs.bundles, `${b.bundle_id}.json`));
      const extraIds = new Set((bundle.items ?? []).filter((it) => EXTRA_DISAGREEMENTS.has(it.disagreement)).map((it) => it.link_id));
      for (const it of readJson(path.join(dirs.shards, `${b.bundle_id}.json`)).items) {
        const e = entries.get(it.link_id);
        if (!e) throw new Error(`${b.bundle_id}의 ${it.link_id}가 회차군에 없다`);
        const lab = it.task === 'rewrite' ? 'W' : label;
        e.layers.push({ label: lab, item: it, bundle_id: b.bundle_id, extra: extraIds.has(it.link_id) });
      }
    }
  };
  const rev = { stamps: G.reviewStamps, bundles: G.reviewBundles, shards: G.reviewShards };
  const adj = { stamps: G.adjStamps, bundles: G.adjBundles, shards: G.adjShards };
  for (const grp of groups) {
    const g = grp.group;
    add(G.reviewPlan(g), 'R', rev);
    add(G.rewritePlan(g), 'W', rev);
    add(G.recheckPlan(g), 'RX', rev);
    add(G.adjPlan(g), 'J', adj);
    add(path.join(path.dirname(G.adjPlan(g)), `plan_g${pad2(g)}_recheck.json`), 'JX', adj);
  }
  if (stale.length) throw new Error(`도장이 안 맞는 묶음: ${stale.join(', ')}`);
  for (const [id, e] of entries) {
    const labels = e.layers.map((l) => l.label);
    for (const lab of Object.keys(LAYER_RANK)) if (labels.filter((x) => x === lab).length > 1) throw new Error(`${id}: ${lab} 층 판정이 둘이다`);
    if (labels.includes('RX') && e.layers.some((l) => l.label === 'J' && l.extra)) throw new Error(`${id}: 3.4 재검토와 --extra 최종 판정이 같이 있다(순서 가정이 깨짐)`);
    if (e.r.task === 'rejudge' && !labels.includes('R')) throw new Error(`${id}: 재판정 대상인데 재판정 결과가 없다`);
  }
  return entries;
};

// ---------------------------------------------------------------------------
// 기록 하나의 상태(3절)

const rangeKey = (e) => `${e.scene_id}:${e.line_start}-${e.line_end}`;
const overlaps = (a, b) => a.scene_id === b.scene_id && a.line_start <= b.line_end && b.line_start <= a.line_end;
const contains = (outer, inner) => outer.scene_id === inner.scene_id && outer.line_start <= inner.line_start && inner.line_end <= outer.line_end;
const evOf = (store, e) => ({ scene_id: e.scene_id, line_start: e.line_start, line_end: e.line_end, quote: store.lines(e.scene_id).slice(e.line_start, e.line_end + 1).join('\n') });

/** 칸 값 비교용(근거·rationale 빼고). 같으면 아래 층의 rationale을 이어 쓴다 */
export const claimSig = (rec) => JSON.stringify({
  s: (rec.subject ?? []).map(refKey),
  t: (rec.target ?? []).map(refKey),
  bi: rec.bidirectional ?? null,
  rt: rec.relation_type ?? null,
  es: rec.epistemic_status ?? null,
  cl: (rec.claimants ?? []).map(refKey),
  cs: rec.context_scope ?? null,
  ta: rec.temporal_anchor ?? null,
  an: rec.anchor ? [rec.anchor.kind, rec.anchor.scene_id ?? null, (rec.anchor.evidence ?? []).map(rangeKey)] : null,
  pr: rec.progression ?? null,
  pl: rec.prev_link_ids ?? null,
  ob: rec.order_basis ?? null,
  cf: rec.confidence ?? null,
  ro: rec.roles ?? null,
  v: rec.verdict ?? null,
});

const soleSceneOf = (rec) => {
  const s = new Set([...(rec.evidence_scenes ?? []), ...(rec.supporting_evidence ?? []).map((e) => e.scene_id)]);
  return s.size === 1 ? [...s][0] : null;
};

/** 층 하나를 원 기록에 입힌 결과 */
const applyLayer = (kind, orig, verdict, proposed, additions, env) => {
  if (verdict === 'RETRACT' || verdict === 'UNDECIDED') return structuredClone(orig);
  return applyFix(kind, orig, verdict === 'NEEDS_FIX' ? proposed : null, { store: env.store, names: env.names, additions });
};

/** 기록 하나: 층을 아래부터 쌓아 각 단계 상태를 만들고 맨 위를 고른다 */
export const selectState = ({ kind, orig, entry, env }) => {
  const { r, p1, p2 } = entry;
  const steps = [];
  // 바닥: GPT 합침(재판정 대상이면 판정 없음)
  const w = entry.layers.find((l) => l.label === 'W');
  if (r.final_verdict) {
    const rec = applyLayer(kind, orig, r.final_verdict, p1?.proposed, r.additions_applied ?? [], env);
    steps.push({
      label: 'GPT',
      source: r.bundle_id,
      verdict: r.final_verdict,
      record: rec,
      rationale: w?.item.rationale_new ?? orig.rationale ?? null,
      rationale_from: w?.item.rationale_new ? w.bundle_id : 'pass2',
      tier: weakerTier(p1?.evidence_tier, p2?.evidence_tier),
      issues: [...(p1?.issues ?? []), ...(p2?.issues ?? [])],
      proposed: r.final_verdict === 'NEEDS_FIX' ? p1?.proposed ?? null : null,
      additions: r.additions_applied ?? [],
      contradicting: null,
      alternatives: p1?.alternative_candidates ?? [],
    });
  }
  const verdictLayers = entry.layers.filter((l) => l.label !== 'W').sort((a, b) => LAYER_RANK[a.label] - LAYER_RANK[b.label]);
  for (const l of verdictLayers) {
    const it = l.item;
    const rec = applyLayer(kind, orig, it.verdict, it.proposed, it.evidence_additions ?? [], env);
    const prev = steps.at(-1);
    let rationale = it.rationale_new ?? null;
    let from = it.rationale_new ? l.bundle_id : null;
    if (!rationale && prev && prev.verdict === it.verdict && claimSig(prev.record) === claimSig(rec)) { rationale = prev.rationale; from = prev.rationale_from; }
    if (!rationale) { rationale = orig.rationale ?? null; from = 'pass2'; }
    steps.push({
      label: l.label,
      source: l.bundle_id,
      verdict: it.verdict,
      record: rec,
      rationale,
      rationale_from: from,
      tier: it.evidence_tier ?? null,
      issues: it.issues ?? [],
      proposed: it.verdict === 'NEEDS_FIX' ? it.proposed : null,
      additions: it.evidence_additions ?? [],
      contradicting: it.added_contradicting_evidence ?? [],
      alternatives: it.alternative_candidates ?? [],
    });
  }
  if (!steps.length) throw new Error(`${orig.link_id}: 판정이 없다`);
  const top = steps.at(-1);
  const rec = structuredClone(top.record);
  rec.rationale = top.rationale;
  // 반대 근거(결정 45): 위 층이면 그 층 것, GPT 합침이면 두 판정이 같이 냈거나 rationale이 인용한 것
  let contra = top.contradicting;
  if (contra === null) {
    const a = p1?.added_contradicting_evidence ?? [];
    const b = p2?.added_contradicting_evidence ?? [];
    const cites = citesOf(top.rationale, soleSceneOf(orig), env.store.scenes);
    contra = [...a, ...b].filter((e, i, all) => all.findIndex((x) => rangeKey(x) === rangeKey(e)) === i)
      .filter((e) => (a.some((x) => overlaps(x, e)) && b.some((x) => overlaps(x, e))) || cites.some(([s, x, y]) => s === e.scene_id && x <= e.line_end && y >= e.line_start));
  }
  if (top.verdict !== 'RETRACT' && top.verdict !== 'UNDECIDED' && contra.length) {
    rec.contradicting_evidence = [...(rec.contradicting_evidence ?? []), ...contra.map((e) => evOf(env.store, e))];
  }
  // 깃발은 모든 층의 합집합(3절)
  const flags = [];
  const pushFlags = (arr, by) => { for (const f of arr ?? []) flags.push({ ...f, by }); };
  pushFlags(p1?.upgrade_flags, 'GPT 1');
  pushFlags(p2?.upgrade_flags, 'GPT 2');
  for (const l of verdictLayers) pushFlags(l.item.upgrade_flags, l.bundle_id);
  // 보강 후보: 모든 층(5절 4에서 최종 rationale이 인용한 것만 올린다)
  const candidates = [...(r.additions_candidate ?? []), ...(r.evidence_additions ?? []), ...verdictLayers.flatMap((l) => l.item.evidence_additions ?? [])];
  const status = top.label === 'GPT' ? (top.verdict === 'NEEDS_FIX' ? 'fixed' : 'confirmed') : STATUS_OF[top.label];
  return {
    link_id: orig.link_id,
    kind,
    verdict: top.verdict,
    status,
    source: top.source,
    layer: top.label,
    rationale_from: top.rationale_from,
    evidence_tier: top.tier,
    issues: top.issues,
    proposed: top.proposed,
    upgrade_flags: flags,
    alternative_candidates: top.alternatives,
    candidates,
    history: steps.map((s) => `${s.label}:${s.verdict}`),
    revived: steps.slice(0, -1).some((s) => s.verdict === 'RETRACT') && top.verdict !== 'RETRACT' && top.verdict !== 'UNDECIDED',
    record: rec,
    actions: [],
  };
};

/** 판정이 subject·target을 바꿨으면 pair_key도 바꾼다(D). 원 끝점의 쌍 조각을 새 끝점 키로 갈아 끼운다 */
export const recomputePairKey = (orig, rec) => {
  if (!orig.pair_key) return { pair_key: rec.pair_key ?? null, ok: true };
  const segs = orig.pair_key.split(' || ');
  const swap = (o, n) => {
    const ok = refKey(o?.[0]);
    const nk = refKey(n?.[0]);
    if (ok === nk) return true;
    const i = segs.indexOf(ok);
    if (i < 0 || !nk) return false;
    segs[i] = nk;
    return true;
  };
  const ok = swap(orig.subject, rec.subject) && swap(orig.target, rec.target);
  return { pair_key: [...segs].sort(cmpStr).join(' || '), ok };
};

export const stateSha = (st) => sha256(JSON.stringify({ verdict: st.verdict, record: st.record }));

// ---------------------------------------------------------------------------
// 기계 정리(5절)

const live = (st) => st && st.verdict !== 'RETRACT' && st.verdict !== 'UNDECIDED';
const sceneOrderOf = (store, rec) => Math.min(...(rec.supporting_evidence ?? []).map((e) => store.sceneOrder.get(e.scene_id) ?? Infinity));

/** 5절 0: 되살린 기록 X의 철회를 전제로 이웃이 받아 간 근거·건너뛴 사슬 */
export const reviveAftermath = (states, origOf, byPair, queue) => {
  let reverted = { evidence: 0, chain: 0 };
  for (const x of states.values()) {
    if (!x.revived || x.kind !== 'D') continue;
    const xo = origOf(x);
    for (const y of byPair.get(x.record.pair_key) ?? []) {
      if (y === x || !live(y)) continue;
      const yo = origOf(y);
      // 받아 간 근거: y 원 기록에 없고 x 원 근거 안에 드는 줄. 같은 관계 종류일 때만(다른 종류면 같은 줄을 함께 써도 된다)
      const added = y.record.relation_type !== x.record.relation_type ? [] : (y.record.supporting_evidence ?? []).filter((e) => !(yo.supporting_evidence ?? []).some((o) => rangeKey(o) === rangeKey(e)) && (xo.supporting_evidence ?? []).some((o) => overlaps(o, e)));
      if (added.length) {
        const cites = citesOf(y.record.rationale, soleSceneOf(yo), null);
        const clear = added.filter((e) => (xo.supporting_evidence ?? []).some((o) => contains(o, e)) && !cites.some(([s, a, b]) => s === e.scene_id && a <= e.line_end && b >= e.line_start));
        if (clear.length) {
          const drop = new Set(clear.map(rangeKey));
          const keep = y.record.supporting_evidence.filter((e) => !drop.has(rangeKey(e)));
          if (keep.length) {
            y.record.supporting_evidence = keep;
            y.actions.push({ step: 'revive_evidence_revert', revived: x.link_id, lines: [...drop] });
            reverted.evidence += 1;
          } else queue.push({ kind: 'revive_evidence', link_ids: [y.link_id, x.link_id], note: '되돌리면 지지 근거가 남지 않는다' });
        }
        if (clear.length < added.length) queue.push({ kind: 'revive_evidence', link_ids: [y.link_id, x.link_id], note: `x 근거와 겹치는 줄 ${added.length - clear.length}개를 y rationale이 인용하거나 x 근거 범위를 넘는다` });
      }
      // 건너뛴 사슬: y 원 prev에 x가 있었는데 지금 없다
      if ((yo.prev_link_ids ?? []).includes(x.link_id) && !(y.record.prev_link_ids ?? []).includes(x.link_id)) {
        const chainIssues = (y.issues ?? []).filter((is) => ['progression', 'prev_link_ids', 'order_basis'].includes(is.field));
        const xSame = ['relation_type', 'context_scope', 'epistemic_status'].every((k) => x.record[k] === xo[k]);
        if (xSame && chainIssues.length && chainIssues.every((is) => is.code === 'PREV_LINK_RETRACTED')) {
          y.record.prev_link_ids = [...yo.prev_link_ids];
          y.record.progression = yo.progression;
          y.record.order_basis = yo.order_basis;
          y.actions.push({ step: 'revive_chain_revert', revived: x.link_id });
          reverted.chain += 1;
        } else queue.push({ kind: 'revive_chain', link_ids: [y.link_id, x.link_id], note: xSame ? '되살린 기록을 건너뛴 사슬이 철회 때문만은 아니다' : '되살린 기록의 종류·맥락·지위가 바뀌어 원래 사슬을 그대로 되돌릴 수 없다' });
      }
    }
  }
  return reverted;
};

/** 5절 1: 철회 사슬 정리(표 여섯 모양) */
export const chainCleanup = (states, origOf, store, queue, stale) => {
  const counts = { pruned: 0, to_initial: 0, to_standalone: 0, bridged: 0, queued: 0 };
  const pointedBy = new Map();
  for (const s of states.values()) if (live(s)) for (const p of s.record.prev_link_ids ?? []) pointedBy.set(p, (pointedBy.get(p) ?? 0) + 1);
  const splitRetract = (x) => (x.issues ?? []).some((is) => is.code === 'SAME_STATE_SPLIT');
  for (const y of states.values()) {
    if (!live(y) || y.kind !== 'D') continue;
    const prev = y.record.prev_link_ids ?? [];
    const dead = prev.filter((id) => !live(states.get(id)));
    if (!dead.length) continue;
    const remaining = prev.filter((id) => live(states.get(id)));
    if (remaining.length) {
      y.record.prev_link_ids = remaining;
      y.actions.push({ step: 'chain_prune', removed: dead });
      counts.pruned += 1;
      stale.add(y.link_id);
      continue;
    }
    // 살아 있는 조상 찾기: 철회 기록을 따라 거슬러 올라간다(그 철회 기록들이 모두 continues이거나 같은 상태 분할이었는지도 본다)
    const ancestors = new Set();
    let allContinues = true;
    const seen = new Set();
    const walk = (id) => {
      if (seen.has(id)) return;
      seen.add(id);
      const x = states.get(id);
      if (!x) return;
      if (live(x)) { ancestors.add(id); return; }
      const xo = origOf(x);
      if (!(xo.progression === 'continues' || splitRetract(x))) allContinues = false;
      for (const p of xo.prev_link_ids ?? []) walk(p);
    };
    for (const id of dead) walk(id);
    if (!ancestors.size) {
      const turn = y.record.progression === 'contradicts' || y.record.progression === 'reinterprets';
      const next = turn && !pointedBy.get(y.link_id) ? 'standalone' : 'initial';
      y.actions.push({ step: 'chain_no_ancestor', removed: dead, from: y.record.progression, to: next });
      y.record.prev_link_ids = [];
      y.record.order_basis = 'not_applicable';
      y.record.progression = next;
      counts[next === 'standalone' ? 'to_standalone' : 'to_initial'] += 1;
      stale.add(y.link_id);
      continue;
    }
    if (ancestors.size === 1 && y.record.progression === 'continues' && allContinues) {
      const [a] = ancestors;
      const ar = states.get(a).record;
      if (ar.pair_key === y.record.pair_key && sceneOrderOf(store, ar) <= sceneOrderOf(store, y.record)) {
        y.actions.push({ step: 'chain_bridge', removed: dead, to: a });
        y.record.prev_link_ids = [a];
        counts.bridged += 1;
        stale.add(y.link_id);
        continue;
      }
    }
    queue.push({ kind: ancestors.size > 1 ? 'chain_multi_ancestor' : 'chain_transition', link_ids: [y.link_id, ...dead, ...ancestors], note: `prev ${dead.join(',')} 철회, 조상 ${[...ancestors].join(',') || '없음'}, y ${y.record.progression}` });
    counts.queued += 1;
  }
  return counts;
};

/** 5절 2: 같은 상태 분할 철회의 근거 옮기기 */
export const splitEvidence = (states, origOf, byPair, store, queue, warnings) => {
  const counts = { covered: 0, moved: 0, queued: 0 };
  for (const x of states.values()) {
    if (x.kind !== 'D' || x.verdict !== 'RETRACT' || !(x.issues ?? []).some((is) => is.code === 'SAME_STATE_SPLIT')) continue;
    const xo = origOf(x);
    const sibs = (byPair.get(xo.pair_key) ?? []).filter((s) => s !== x && live(s) && s.record.relation_type === xo.relation_type);
    const missing = (xo.supporting_evidence ?? []).filter((e) => !sibs.some((s) => (s.record.supporting_evidence ?? []).some((o) => overlaps(o, e))));
    if (!missing.length) { counts.covered += 1; continue; }
    const p = (xo.prev_link_ids ?? []).map((id) => states.get(id)).find(live);
    if (xo.progression === 'continues' && p && ['relation_type', 'epistemic_status', 'context_scope'].every((k) => p.record[k] === xo[k])) {
      p.record.supporting_evidence = [...p.record.supporting_evidence, ...missing.map((e) => evOf(store, e))];
      p.actions.push({ step: 'split_evidence_in', from: x.link_id, lines: missing.map(rangeKey) });
      counts.moved += 1;
      const cites = citesOf(p.record.rationale, null, store.scenes);
      if (!missing.every((e) => cites.some(([s, a, b]) => s === e.scene_id && a <= e.line_end && b >= e.line_start))) warnings.push({ link_id: p.link_id, code: 'MOVED_EVIDENCE_NOT_IN_RATIONALE', from: x.link_id });
      continue;
    }
    queue.push({ kind: 'split_evidence', link_ids: [x.link_id, ...sibs.map((s) => s.link_id).slice(0, 6)], note: `옮길 줄 ${missing.map(rangeKey).join(', ')}` });
    counts.queued += 1;
  }
  return counts;
};

/** 5절 3: 목록별 같은 줄 두 번 지우기 */
export const dedupeEvidence = (st, warnings) => {
  let n = 0;
  const dedupe = (arr, isB) => {
    const out = [];
    for (const e of arr ?? []) {
      const same = out.find((o) => rangeKey(o) === rangeKey(e));
      if (!same) { out.push(e); continue; }
      if (isB && same.reveals_identity !== e.reveals_identity) { out.push(e); warnings.push({ link_id: st.link_id, code: 'DUP_LINE_REVEAL_DIFFERS', line: rangeKey(e) }); continue; }
      n += 1;
    }
    return out;
  };
  const r = st.record;
  r.supporting_evidence = dedupe(r.supporting_evidence, st.kind === 'B');
  if (r.contradicting_evidence) r.contradicting_evidence = dedupe(r.contradicting_evidence, false);
  if (r.anchor?.evidence) r.anchor.evidence = dedupe(r.anchor.evidence, false);
  for (const e of r.contradicting_evidence ?? []) if ((r.supporting_evidence ?? []).some((s) => rangeKey(s) === rangeKey(e))) warnings.push({ link_id: st.link_id, code: 'LINE_BOTH_SUPPORT_AND_CONTRA', line: rangeKey(e) });
  if (n) st.actions.push({ step: 'dedupe', removed: n });
  return n;
};

/** 5절 4: 모든 층의 보강 후보 중 최종 rationale이 인용한 줄 */
export const promoteCitedCandidates = (st, origOf, store) => {
  const r = st.record;
  const have = new Set((r.supporting_evidence ?? []).map(rangeKey));
  const cites = citesOf(r.rationale, soleSceneOf(origOf(st)), store.scenes);
  const add = [];
  for (const e of st.candidates) {
    const k = rangeKey(e);
    if (have.has(k) || add.some((x) => rangeKey(x) === k) || !store.has(e.scene_id)) continue;
    if (cites.some(([s, a, b]) => s === e.scene_id && a <= e.line_end && b >= e.line_start)) add.push(e);
  }
  if (!add.length) return 0;
  r.supporting_evidence = [...r.supporting_evidence, ...add.map((e) => evOf(store, e))];
  st.actions.push({ step: 'cited_candidates', lines: add.map(rangeKey) });
  return add.length;
};

/** 5절 6: evidence_tier 정리(사용자 결정 12-09 밤) */
export const normalizeTier = (st) => {
  const conf = st.record.confidence;
  const before = st.evidence_tier;
  if (before === 'AMBIGUOUS' && conf === '유력한 해석') st.evidence_tier = 'INFERRED';
  else if (before === 'EXTRACTED' && conf !== '유력한 해석') {
    const keep = st.upgrade_flags.some((f) => f.code === 'CONFIDENCE_TOO_LOW') || st.branch_only_reveal === true;
    if (!keep) st.evidence_tier = 'INFERRED';
  }
  if (st.evidence_tier !== before) { st.actions.push({ step: 'tier', from: before, to: st.evidence_tier }); return true; }
  return false;
};

/** 5절 7: 합쳐진 별칭 키 풀기(키만 바꾼다) */
export const replaceMergedKeys = (st, merges) => {
  const r = st.record;
  let changed = false;
  const fix = (arr) => (arr ?? []).map((x) => {
    if (x?.ref !== 'entity') return x;
    if (merges.id.has(x.entity_id)) { changed = true; return { ...x, entity_id: merges.id.get(x.entity_id) }; }
    if (merges.kind.has(x.entity_id)) { changed = true; return structuredClone(merges.kind.get(x.entity_id)); }
    return x;
  });
  const before = r.pair_key;
  for (const k of ['subject', 'target', 'claimants']) if (Array.isArray(r[k])) r[k] = fix(r[k]);
  if (!changed) return false;
  if (r.pair_key) r.pair_key = before.split(' || ').map((seg) => {
    const m = /^entity:(.+)$/.exec(seg);
    if (!m) return seg;
    if (merges.id.has(m[1])) return `entity:${merges.id.get(m[1])}`;
    if (merges.kind.has(m[1])) return refKey(merges.kind.get(m[1]));
    return seg;
  }).sort(cmpStr).join(' || ');
  st.actions.push({ step: 'merged_key', pair_key_from: before, pair_key_to: r.pair_key ?? null });
  return true;
};

export const loadMerges = () => {
  const m = readJsonIfExists(MERGES_PATH) ?? { id_merges: [], kind_redirects: [] };
  // 사슬(합친 대상이 다시 합쳐짐)을 끝까지 따라간다
  const id = new Map(m.id_merges.map((x) => [x.from, x.to]));
  for (const [k] of id) { let v = id.get(k); const seen = new Set([k]); while (id.has(v) && !seen.has(v)) { seen.add(v); v = id.get(v); } id.set(k, v); }
  return { id, kind: new Map((m.kind_redirects ?? []).map((x) => [x.from, x.to])) };
};

const LINK_ID_RE = /\b(?:D|DR|DI|C|CI|B|BI)\d*__[A-Za-z0-9_.-]*?__\d{3}\b/g;

// ---------------------------------------------------------------------------
// build

const namesOf = (run) => {
  const names = new Map();
  const dirs = [pathsOf(run).bundles, gpaths(run).reviewBundles, gpaths(run).adjBundles];
  for (const d of dirs) {
    if (!fs.existsSync(d)) continue;
    for (const f of fs.readdirSync(d)) {
      if (!f.endsWith('.json')) continue;
      for (const a of readJson(path.join(d, f)).allowed_refs ?? []) if (!names.has(a.key)) names.set(a.key, a.name);
    }
  }
  return names;
};

export const build = async (run) => {
  const R = rpaths(run);
  const ctx = makeCtx();
  const env = { store: ctx.store, names: namesOf(run) };
  const entries = loadLayers(run);
  const states = new Map();
  const warningsEarly = [];
  for (const [id, entry] of entries) {
    const kind = entry.r.kind;
    const orig = ctx.origByKind[kind].get(id);
    if (!orig) throw new Error(`${id}: Pass 2 원 기록이 없다`);
    const st = selectState({ kind, orig, entry, env });
    if (kind === 'D') {
      const pk = recomputePairKey(orig, st.record);
      if (pk.pair_key !== st.record.pair_key) { st.actions.push({ step: 'pair_key', from: st.record.pair_key, to: pk.pair_key }); st.record.pair_key = pk.pair_key; }
      if (!pk.ok) warningsEarly.push({ link_id: id, code: 'PAIR_KEY_UNMAPPED', note: '바뀐 끝점의 원 쌍 조각을 찾지 못함' });
    }
    st.layer_sha = stateSha(st);
    states.set(id, st);
  }
  const origOf = (st) => ctx.origByKind[st.kind].get(st.link_id);
  const queue = [];
  const warnings = [...warningsEarly];
  const stale = new Set();
  const merges = loadMerges();
  const mech = {};

  // ⑦ 키 치환을 먼저 해야 쌍 묶음이 맞는다
  mech.merged_key = 0;
  for (const st of states.values()) if (replaceMergedKeys(st, merges)) mech.merged_key += 1;
  const byPair = new Map();
  for (const st of states.values()) {
    if (st.kind !== 'D') continue;
    const k = st.record.pair_key;
    if (!byPair.has(k)) byPair.set(k, []);
    byPair.get(k).push(st);
  }
  for (const st of states.values()) {
    const mk = st.actions.find((a) => a.step === 'merged_key');
    if (!mk || !live(st)) continue;
    const S = (st.record.subject ?? []).map(refKey);
    const T = (st.record.target ?? []).map(refKey);
    if (S.some((k) => T.includes(k)) && st.record.relation_type !== 'identity_or_naming') queue.push({ kind: 'merged_self_loop', link_ids: [st.link_id], note: '키를 바꾸니 naming이 아닌 자기 고리' });
    const pairMoved = mk.pair_key_from !== mk.pair_key_to;
    const same = !pairMoved ? [] : (byPair.get(st.record.pair_key) ?? []).filter((o) => o !== st && live(o) && o.record.relation_type === st.record.relation_type && !o.actions.some((a) => a.step === 'merged_key' && a.pair_key_from !== a.pair_key_to));
    if (same.length) queue.push({ kind: 'merged_pair_overlap', link_ids: [st.link_id, ...same.map((o) => o.link_id)], note: `키를 바꿔 같은 쌍(${st.record.pair_key})·같은 종류가 됨` });
  }

  // ③ 되살림 뒤처리
  mech.revive = reviveAftermath(states, origOf, byPair, queue);
  // ④ 기계 정리
  mech.chain = chainCleanup(states, origOf, ctx.store, queue, stale);
  mech.split = splitEvidence(states, origOf, byPair, ctx.store, queue, warnings);
  mech.dedupe = 0;
  mech.cited = 0;
  mech.tier = 0;
  for (const st of states.values()) {
    if (!live(st)) continue;
    mech.dedupe += dedupeEvidence(st, warnings);
    mech.cited += promoteCitedCandidates(st, origOf, ctx.store);
    if (normalizeTier(st)) mech.tier += 1;
  }
  // 5절 8: 낡은 rationale
  const retractedIds = new Set([...states.values()].filter((s) => s.verdict === 'RETRACT').map((s) => s.link_id));
  for (const st of states.values()) {
    if (!live(st)) continue;
    const mentioned = [...new Set(String(st.record.rationale ?? '').match(LINK_ID_RE) ?? [])].filter((id) => retractedIds.has(id));
    if (mentioned.length || stale.has(st.link_id)) queue.push({ kind: 'rationale_stale', link_ids: [st.link_id], note: mentioned.length ? `철회 기록 언급 ${mentioned.join(', ')}` : '기계 정리로 사슬이 바뀜' });
  }
  for (const st of states.values()) if (st.verdict === 'UNDECIDED') queue.push({ kind: 'undecided_user', link_ids: [st.link_id], note: '판단 불가: 사용자 결정' });
  for (const st of states.values()) st.state_sha = stateSha(st);

  // 집계
  const count = (f) => { const m = {}; for (const s of states.values()) { const k = f(s); m[k] = (m[k] ?? 0) + 1; } return m; };
  const summary = {
    records: states.size,
    by_kind: count((s) => s.kind),
    verdict: count((s) => s.verdict),
    layer: count((s) => s.layer),
    status: count((s) => (s.verdict === 'RETRACT' ? 'retracted' : s.verdict === 'UNDECIDED' ? 'undecided' : s.status)),
    revived: [...states.values()].filter((s) => s.revived).length,
    mechanical: mech,
    queue: queue.reduce((m, q) => ((m[q.kind] = (m[q.kind] ?? 0) + 1), m), {}),
    warnings: warnings.reduce((m, w) => ((m[w.code] = (m[w.code] ?? 0) + 1), m), {}),
  };
  const generated_at = new Date().toISOString();
  const strip = ({ candidates, ...rest }) => rest;
  await writeJsonAtomic(R.state, { schema_version: REFLECT_STATE_SCHEMA_VERSION, run, generated_at, summary, records: [...states.values()].map(strip) });
  await writeJsonAtomic(R.queue, { schema_version: REFLECT_STATE_SCHEMA_VERSION, run, generated_at, queue, warnings });
  fs.writeFileSync(R.report, reportMarkdown(summary, queue, warnings, generated_at));
  return { summary, queue, warnings };
};

const reportMarkdown = (s, queue, warnings, at) => {
  const tbl = (obj) => Object.entries(obj).sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${k} | ${v} |`).join('\n');
  const lines = [
    `# Pass 3 반영 보고서 (build, ${at})`,
    '',
    '덮어쓰기·뒤처리 판정(P3F) 없이 층 우선순위·되살림 뒤처리·기계 정리만 한 상태다.',
    '',
    `기록 ${s.records} (${Object.entries(s.by_kind).map(([k, v]) => `${k} ${v}`).join(' · ')}), 되살린 기록 ${s.revived}`,
    '',
    '## 판정', '', '| 판정 | 수 |', '|---|---|', tbl(s.verdict), '',
    '## 맨 위 층', '', '| 층 | 수 |', '|---|---|', tbl(s.layer), '',
    '## 상태', '', '| pass3_status | 수 |', '|---|---|', tbl(s.status), '',
    '## 기계 정리', '',
    `- 키 치환: ${s.mechanical.merged_key}`,
    `- 되살림 뒤처리: 근거 되돌림 ${s.mechanical.revive.evidence} · 사슬 되돌림 ${s.mechanical.revive.chain}`,
    `- 철회 사슬: 일부 prev만 뺌 ${s.mechanical.chain.pruned} · initial ${s.mechanical.chain.to_initial} · standalone ${s.mechanical.chain.to_standalone} · 조상으로 이음 ${s.mechanical.chain.bridged} · 대기열 ${s.mechanical.chain.queued}`,
    `- 분할 철회 근거: 이미 있음 ${s.mechanical.split.covered} · 옮김 ${s.mechanical.split.moved} · 대기열 ${s.mechanical.split.queued}`,
    `- 같은 줄 지움 ${s.mechanical.dedupe} · 인용된 보강 후보 올림 ${s.mechanical.cited}줄 · tier 고침 ${s.mechanical.tier}`,
    '',
    '## 뒤처리 대기열', '', '| 종류 | 수 |', '|---|---|', tbl(s.queue), '',
    '## 경고', '', '| 코드 | 수 |', '|---|---|', tbl(s.warnings), '',
    '## 대기열 목록', '',
    ...queue.map((q) => `- [${q.kind}] ${q.link_ids.join(', ')} — ${q.note}`),
    '',
  ];
  return lines.join('\n');
};

// ---------------------------------------------------------------------------

const argValue = (args, name) => {
  const a = args.find((x) => x.startsWith(`--${name}=`));
  return a ? a.slice(name.length + 3) : null;
};

const main = async () => {
  const [cmd, ...args] = process.argv.slice(2);
  const run = argValue(args, 'run') ?? 'main';
  if (cmd === 'build') {
    const t0 = Date.now();
    const { summary } = await build(run);
    const R = rpaths(run);
    console.log(`[build] 기록 ${summary.records}, 판정 ${JSON.stringify(summary.verdict)}, 되살림 ${summary.revived}`);
    console.log(`[build] 기계 정리 ${JSON.stringify(summary.mechanical)}`);
    console.log(`[build] 대기열 ${JSON.stringify(summary.queue)}, 경고 ${JSON.stringify(summary.warnings)}`);
    console.log(`[build] → ${relPath(R.state)}, ${relPath(R.queue)}, ${relPath(R.report)} (${((Date.now() - t0) / 1000).toFixed(1)}초)`);
    return;
  }
  console.log('명령: build [--run=main]');
  process.exitCode = 1;
};

if (process.argv[1] === __filename) {
  main().catch((e) => {
    console.error(`[pass3-reflect] ${e.message}`);
    process.exitCode = 1;
  });
}
