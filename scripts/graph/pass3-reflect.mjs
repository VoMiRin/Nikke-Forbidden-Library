// Pass 3 반영 도구(설계 docs/graphrag/GRAPH_RAG_PASS3_REFLECT_DESIGN.md, 2026-12-09 사용자 승인)
// 층 출력(GPT 합침·재판정·최종 판정·재검토)을 Pass 2 원 기록에 입혀 기록마다 지금 상태를 만든다.
// - 확정본은 입력에서 다시 만드는 산출물이다. Pass 2 파일과 층 출력은 고치지 않는다
// - 층 출력은 모두 Pass 2 원 기록에 대한 판정이라 가장 위 층 하나를 입힌다(3절)
// - 기계는 분명한 경우만 고치고 나머지는 뒤처리 대기열(P3F)로 보낸다(5절)
//
//   node scripts/graph/pass3-reflect.mjs build [--run=main]      → reflect/state.json, reflect/queue.json, reflect/reflect_report.md
//   node scripts/graph/pass3-reflect.mjs followups [--run=main]  → reflect/followups.json(P3F 1회차 대상)
//   node scripts/graph/pass3-reflect.mjs check [--run=main]      → reflect/check_report.md(설계 9절 마지막 검사, 오류 있으면 종료 코드 1)
//   node scripts/graph/pass3-reflect.mjs followups --round=2      → reflect/followups_r2.json(P3F 2회차 대상: 대기열 2 + 손 과제 followups_manual_r2.json)
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GRAPH_DATA_DIR, writeJsonAtomic } from './lib.mjs';
import { readJsonIfExists, relPath } from './pass2-lib.mjs';
import { loadInputs, makeCtx, pathsOf, refKey } from './pass3.mjs';
import { applyFix, checkRationale, citesOf, gpaths, stampValid } from './pass3-review.mjs';
import { applyFollowups, followupResults } from './pass3-reflect-p3f.mjs';

const __filename = fileURLToPath(import.meta.url);
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const sha256 = (text) => createHash('sha256').update(text).digest('hex');
const pad2 = (n) => String(n).padStart(2, '0');
const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

export const REFLECT_STATE_SCHEMA_VERSION = 'pass3-reflect-state-0.1.0';
const MERGES_PATH = path.join(GRAPH_DATA_DIR, 'pass2', 'user_entity_merges.json');

const fuFile = (root, n) => path.join(root, `followups_r${n}.json`);
const manualFile = (root, n) => path.join(root, `followups_manual_r${n}.json`);

export const rpaths = (run) => {
  const root = path.join(pathsOf(run).root, 'reflect');
  return {
    root,
    state: path.join(root, 'state.json'),
    queue: path.join(root, 'queue.json'),
    report: path.join(root, 'reflect_report.md'),
    overrides: path.join(root, 'overrides.json'),
    manual: path.join(root, 'followups_manual.json'),
    followups: path.join(root, 'followups.json'),
    manual2: path.join(root, 'followups_manual_r2.json'),
    followups2: path.join(root, 'followups_r2.json'),
    manual3: path.join(root, 'followups_manual_r3.json'),
    checkReport: path.join(root, 'check_report.md'),
    checkExceptions: path.join(root, 'check_exceptions.json'),
    followups3: path.join(root, 'followups_r3.json'),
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

/** 끝점 키(쌍 키와 별개로, pair_key가 옛 unres·gen 키라 같은 쌍을 못 잇는 경우를 위해) */
export const endsKeyOf = (rec) => [refKey(rec.subject?.[0]), refKey(rec.target?.[0])].sort(cmpStr).join(' || ');

/** e 가운데 others 어디에도 없는 줄을 이어진 범위들로 */
export const uncoveredRanges = (e, others) => {
  const out = [];
  let start = null;
  for (let i = e.line_start; i <= e.line_end + 1; i++) {
    const covered = i <= e.line_end && others.some((o) => o.scene_id === e.scene_id && o.line_start <= i && i <= o.line_end);
    if (i <= e.line_end && !covered) { if (start === null) start = i; continue; }
    if (start !== null) { out.push({ scene_id: e.scene_id, line_start: start, line_end: i - 1 }); start = null; }
  }
  return out;
};

/** 5절 2: 같은 상태 분할 철회의 근거 옮기기(줄 단위로 본다) */
export const splitEvidence = (states, origOf, byPair, store, queue, warnings, byEnds = null) => {
  const counts = { covered: 0, moved: 0, queued: 0 };
  for (const x of states.values()) {
    if (x.kind !== 'D' || x.verdict !== 'RETRACT' || !(x.issues ?? []).some((is) => is.code === 'SAME_STATE_SPLIT')) continue;
    const xo = origOf(x);
    const pool = new Set([...(byPair.get(xo.pair_key) ?? []), ...(byEnds?.get(endsKeyOf(xo)) ?? [])]);
    const sibs = [...pool].filter((s) => s !== x && live(s) && s.record.relation_type === xo.relation_type);
    const have = sibs.flatMap((s) => s.record.supporting_evidence ?? []);
    const missing = (xo.supporting_evidence ?? []).flatMap((e) => uncoveredRanges(e, have));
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

/** P3F 판정이 지지 근거에서 뺀 줄 중, 그 뒤 P3F가 다시 넣지 않은 줄(12-10: 인용 보강 올림이 판정자의 빼기를 되돌리지 않게) */
export const p3fDroppedKeys = (st) => new Set([...(st.p3f_lines ?? new Map())].filter(([, v]) => v === 'drop').map(([k]) => k));

/** 마지막 기계 정리 회차: 인용 보강 올림이 되살린, P3F가 뺀 줄을 다시 뺀다(지지 근거가 비면 두지 않음) */
const reapplyP3fDrops = (st) => {
  const dropped = p3fDroppedKeys(st);
  if (!dropped.size) return 0;
  const sup = st.record.supporting_evidence ?? [];
  const keep = sup.filter((e) => !dropped.has(rangeKey(e)));
  if (keep.length === sup.length || !keep.length) return 0;
  st.record.supporting_evidence = keep;
  st.actions.push({ step: 'reapply_p3f_drop', lines: sup.filter((e) => dropped.has(rangeKey(e))).map(rangeKey) });
  return sup.length - keep.length;
};

/** 5절 4: 모든 층의 보강 후보 중 최종 rationale이 인용한 줄 */
export const promoteCitedCandidates = (st, origOf, store, { respectDrops = false } = {}) => {
  const r = st.record;
  const dropped = respectDrops ? p3fDroppedKeys(st) : new Set();
  const have = new Set((r.supporting_evidence ?? []).map(rangeKey));
  const cites = citesOf(r.rationale, soleSceneOf(origOf(st)), store.scenes);
  const add = [];
  for (const e of st.candidates) {
    const k = rangeKey(e);
    if (have.has(k) || dropped.has(k) || add.some((x) => rangeKey(x) === k) || !store.has(e.scene_id)) continue;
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

/** 5절 7: 합쳐진 별칭 키 풀기(키만 바꾼다). 대상 병합(user_entity_merges)과 A-2 용어 병합(entities.json group_map) */
export const replaceMergedKeys = (st, merges, step = 'merged_key') => {
  const r = st.record;
  let changed = false;
  const fix = (arr) => (arr ?? []).map((x) => {
    if (x?.ref === 'term' && merges.term?.has(x.term_key)) {
      changed = true;
      const to = merges.term.get(x.term_key);
      return { ...x, term_key: to, name: merges.termName?.get(to) ?? x.name };
    }
    if (x?.ref !== 'entity') return x;
    if (merges.id.has(x.entity_id)) { changed = true; return { ...x, entity_id: merges.id.get(x.entity_id) }; }
    if (merges.kind.has(x.entity_id)) { changed = true; return structuredClone(merges.kind.get(x.entity_id)); }
    return x;
  });
  const before = r.pair_key;
  for (const k of ['subject', 'target', 'claimants']) if (Array.isArray(r[k])) r[k] = fix(r[k]);
  if (!changed) return false;
  if (r.pair_key) r.pair_key = before.split(' || ').map((seg) => {
    const t2 = /^term:(.+)$/.exec(seg);
    if (t2) return merges.term?.has(t2[1]) ? `term:${merges.term.get(t2[1])}` : seg;
    const m = /^entity:(.+)$/.exec(seg);
    if (!m) return seg;
    if (merges.id.has(m[1])) return `entity:${merges.id.get(m[1])}`;
    if (merges.kind.has(m[1])) return refKey(merges.kind.get(m[1]));
    return seg;
  }).sort(cmpStr).join(' || ');
  st.actions.push({ step, pair_key_from: before, pair_key_to: r.pair_key ?? null });
  return true;
};

const ENTITIES_PATH = path.join(GRAPH_DATA_DIR, 'pass2', 'entities.json');
const TERMS_PATH = path.join(GRAPH_DATA_DIR, 'pass2', 'terms.json');

export const loadMerges = () => {
  const m = readJsonIfExists(MERGES_PATH) ?? { id_merges: [], kind_redirects: [] };
  // 사슬(합친 대상이 다시 합쳐짐)을 끝까지 따라간다
  const id = new Map(m.id_merges.map((x) => [x.from, x.to]));
  for (const [k] of id) { let v = id.get(k); const seen = new Set([k]); while (id.has(v) && !seen.has(v)) { seen.add(v); v = id.get(v); } id.set(k, v); }
  const term = new Map();
  for (const [k, v] of Object.entries(readJsonIfExists(ENTITIES_PATH)?.group_map ?? {})) if (v?.term_key && v.term_key !== k) term.set(k, v.term_key);
  const termName = new Map((readJsonIfExists(TERMS_PATH)?.terms ?? []).map((x) => [x.term_key, x.canonical_name]));
  // 늦은 합침(late_id_merges): Pass 3 반영 도구·Pass 4만 읽는다(pass2-d는 읽지 않아 Pass 2 병합본·층 도장이 그대로). 덮어쓰기 5단계 뒤에 키를 바꾼다
  const lateId = new Map((m.late_id_merges ?? []).map((x) => [x.from, x.to]));
  return { id, kind: new Map((m.kind_redirects ?? []).map((x) => [x.from, x.to])), term, termName, lateId };
};

/** 늦은 합침까지 넣은 merges(5단계 뒤 P3F·기계 정리용) */
export const withLateMerges = (merges) => ({ ...merges, id: new Map([...merges.id, ...(merges.lateId ?? [])]) });

const LINK_ID_RE = /\b(?:D|DR|DI|C|CI|B|BI)\d*__[A-Za-z0-9_.-]*?__\d{3}\b/g;

// ---------------------------------------------------------------------------
// build

export const namesOf = (run) => {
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

// ---------------------------------------------------------------------------
// 덮어쓰기(4절)

const SETTABLE = new Set(['subject', 'target', 'claimants', 'bidirectional', 'relation_type', 'epistemic_status', 'context_scope', 'temporal_anchor', 'anchor', 'progression', 'prev_link_ids', 'order_basis', 'confidence', 'roles', 'verdict_label']);
const OVERRIDE_OPS = new Set(['revive', 'set', 'add_evidence', 'drop_evidence', 'move_subject_lines', 'rationale', 'decide', 'retract', 'swap_ref']);
const SWAP_FIELDS = new Set(['subject', 'target', 'claimants']);

const fillAnchor = (store, anchor) => (anchor?.evidence ? { ...anchor, evidence: anchor.evidence.map((e) => evOf(store, e)) } : anchor);

/** 칸 값 바꾸기. D 끝점이 바뀌면 pair_key도 */
const setFields = (st, set, store) => {
  const before = structuredClone(st.record);
  for (const [k, v] of Object.entries(set ?? {})) {
    if (!SETTABLE.has(k)) throw new Error(`${st.link_id}: 덮어쓰기로 바꿀 수 없는 칸 ${k}`);
    st.record[k] = k === 'anchor' ? fillAnchor(store, v) : structuredClone(v);
  }
  if (st.kind === 'D' && ('subject' in (set ?? {}) || 'target' in (set ?? {}))) {
    const pk = recomputePairKey(before, st.record);
    if (!pk.ok) throw new Error(`${st.link_id}: 바뀐 끝점의 쌍 키를 만들 수 없다`);
    if (pk.pair_key !== st.record.pair_key) { st.actions.push({ step: 'pair_key', from: st.record.pair_key, to: pk.pair_key }); st.record.pair_key = pk.pair_key; }
  }
};

const evidenceList = (st, list) => (list === 'contradicting' ? 'contradicting_evidence' : 'supporting_evidence');

/**
 * 덮어쓰기 한 단계 입히기. base_sha는 층 우선순위 직후(layer_sha)와 견준다.
 * 어긋나거나 입힐 수 없으면 errors에 모아 돌려준다(부르는 쪽이 멈춘다)
 */
export const applyOverrides = (states, entries, stage, { store, origOf, merges, p3fFields = null }) => {
  const errors = [];
  const conflicts = [];
  const applied = [];
  for (const e of entries.filter((x) => x.stage === stage)) {
    const st = states.get(e.link_id);
    try {
      if (!OVERRIDE_OPS.has(e.op)) throw new Error(`모르는 op ${e.op}`);
      if (!st) throw new Error('없는 기록');
      if (e.base_sha !== st.layer_sha) throw new Error(`base_sha가 다르다(층 출력이 바뀜): ${String(e.base_sha).slice(0, 12)} ≠ ${st.layer_sha.slice(0, 12)}`);
      const dead = st.verdict === 'RETRACT';
      if (dead && !['revive', 'decide'].includes(e.op)) throw new Error(`철회 기록에 ${e.op}(먼저 revive)`);
      if (st.verdict === 'UNDECIDED' && e.op !== 'decide') throw new Error(`판단 불가 기록에 ${e.op}(decide만)`);
      const touched = new Set();
      switch (e.op) {
        case 'revive': {
          if (!dead) throw new Error('철회 기록이 아니다');
          st.verdict = e.set ? 'NEEDS_FIX' : 'CONFIRMED';
          st.revived = true;
          if (e.set) { setFields(st, e.set, store); Object.keys(e.set).forEach((k) => touched.add(k)); }
          replaceMergedKeys(st, merges);
          break;
        }
        case 'retract':
          st.verdict = 'RETRACT';
          if (e.issues) st.issues = e.issues;
          break;
        case 'decide': {
          if (st.verdict !== 'UNDECIDED') throw new Error('판단 불가 기록이 아니다');
          if (!['CONFIRMED', 'NEEDS_FIX', 'RETRACT'].includes(e.verdict)) throw new Error(`판정 ${e.verdict}`);
          st.verdict = e.verdict;
          if (e.set) { setFields(st, e.set, store); Object.keys(e.set).forEach((k) => touched.add(k)); }
          break;
        }
        case 'set':
          setFields(st, e.set, store);
          Object.keys(e.set ?? {}).forEach((k) => touched.add(k));
          break;
        case 'add_evidence': {
          const key = evidenceList(st, e.list);
          const arr = st.record[key] ?? [];
          for (const x of e.evidence ?? []) {
            if (!store.has(x.scene_id)) throw new Error(`등록 장면이 아니다: ${x.scene_id}`);
            if (arr.some((o) => rangeKey(o) === rangeKey(x))) continue;
            const ev = evOf(store, x);
            arr.push(st.kind === 'B' ? { ...ev, reveals_identity: x.reveals_identity ?? false } : ev);
          }
          st.record[key] = arr;
          touched.add(key);
          break;
        }
        case 'drop_evidence': {
          const key = evidenceList(st, e.list);
          const drop = new Set((e.evidence ?? []).map(rangeKey));
          const arr = st.record[key] ?? [];
          for (const k of drop) if (!arr.some((o) => rangeKey(o) === k)) throw new Error(`뺄 근거 ${k}가 없다`);
          st.record[key] = arr.filter((o) => !drop.has(rangeKey(o)));
          touched.add(key);
          break;
        }
        case 'move_subject_lines': {
          const to = states.get(e.to);
          if (!to) throw new Error(`받는 기록 ${e.to}가 없다`);
          if (e.to_base_sha !== to.layer_sha) throw new Error(`받는 기록 ${e.to}의 base_sha가 다르다`);
          if (!live(to)) throw new Error(`받는 기록 ${e.to}가 살아 있지 않다`);
          const ids = new Set((e.items ?? []).map(refKey));
          for (const k of ids) if (!st.record.subject.some((x) => refKey(x) === k)) throw new Error(`옮길 항목 ${k}가 subject에 없다`);
          st.record.subject = st.record.subject.filter((x) => !ids.has(refKey(x)));
          if (!st.record.subject.length) throw new Error('옮기면 subject가 빈다');
          for (const it of e.items) if (!to.record.subject.some((x) => refKey(x) === refKey(it))) to.record.subject.push(structuredClone(it));
          if (to.verdict === 'CONFIRMED') to.verdict = 'NEEDS_FIX';
          to.actions.push({ step: 'override', stage, op: 'move_subject_lines_in', from: st.link_id, decision: e.decision });
          to.status = 'overridden';
          touched.add('subject');
          break;
        }
        case 'rationale':
          if (!e.rationale_new) throw new Error('rationale_new가 없다');
          break;
        case 'swap_ref': {
          // 등록부 분리(머스탱 분리 12-10): 참조 하나를 다른 대상으로 바꾼다. 키만 바꾸므로 판정·상태는 그대로(merged_key와 같음)
          if (!Array.isArray(e.swaps) || !e.swaps.length) throw new Error('swaps가 없다');
          for (const w of e.swaps) {
            if (!SWAP_FIELDS.has(w.field)) throw new Error(`swap_ref 칸 ${w.field}`);
            const arr = st.record[w.field] ?? [];
            const i = arr.findIndex((x) => refKey(x) === w.from);
            if (i < 0) throw new Error(`${w.field}에 ${w.from}가 없다`);
            const toKey = refKey(w.to);
            if (!toKey) throw new Error('to 참조가 이상하다');
            arr[i] = structuredClone(w.to);
            st.record[w.field] = arr;
            touched.add(w.field);
            if (st.kind === 'D' && w.field !== 'claimants') {
              const segs = String(st.record.pair_key ?? '').split(' || ');
              const j = segs.indexOf(w.pair_from ?? w.from);
              if (j < 0) throw new Error(`pair_key에 ${w.pair_from ?? w.from}가 없다`);
              const before = st.record.pair_key;
              segs[j] = toKey;
              st.record.pair_key = [...segs].sort(cmpStr).join(' || ');
              st.actions.push({ step: 'pair_key', from: before, to: st.record.pair_key });
            }
          }
          break;
        }
        default:
          break;
      }
      if (e.drop_alternatives?.length) {
        const drop = new Set(e.drop_alternatives);
        st.alternative_candidates = (st.alternative_candidates ?? []).filter((a) => !drop.has(a.candidate_ref));
        if (Array.isArray(st.record.alternatives)) st.record.alternatives = st.record.alternatives.filter((a) => !drop.has(a.entity_id ? `entity:${a.entity_id}` : a.ref));
      }
      if (e.rationale_new) { st.record.rationale = e.rationale_new; st.rationale_from = `결정 ${e.decision}`; touched.add('rationale'); }
      const keyOnly = e.op === 'swap_ref' && !e.rationale_new;
      if (!keyOnly) {
        if (st.verdict === 'CONFIRMED' && !['revive', 'decide'].includes(e.op) && (touched.size || e.drop_alternatives?.length)) st.verdict = 'NEEDS_FIX';
        if (p3fFields?.has(st.link_id)) for (const k of touched) if (p3fFields.get(st.link_id).has(k)) conflicts.push({ link_id: st.link_id, field: k, decision: e.decision });
        st.status = 'overridden';
        st.source = `결정 ${e.decision}`;
      }
      st.overrides = [...(st.overrides ?? []), { stage, op: e.op, decision: e.decision }];
      st.actions.push({ step: 'override', stage, op: e.op, decision: e.decision });
      applied.push(e);
    } catch (err) {
      errors.push(`${e.link_id} [stage ${stage} ${e.op} 결정 ${e.decision}] ${err.message}`);
    }
  }
  // rationale 검사(바꾼 것만)
  const warnings = [];
  const ids = new Set(states.keys());
  for (const e of applied.filter((x) => x.rationale_new)) {
    const st = states.get(e.link_id);
    const evidenceRanges = [...(st.record.supporting_evidence ?? []), ...(st.record.contradicting_evidence ?? []), ...(st.record.anchor?.evidence ?? [])].map((x) => [x.scene_id, x.line_start, x.line_end]);
    const chk = checkRationale(st.record.rationale, { kind: st.kind, store, origById: ids, evidenceRanges });
    for (const m of chk.errors) errors.push(`${e.link_id} rationale: ${m}`);
    for (const m of chk.warnings) warnings.push({ link_id: e.link_id, code: 'OVERRIDE_RATIONALE_CITE_OUTSIDE', note: m });
  }
  return { applied: applied.length, errors, conflicts, warnings };
};

export const loadOverrides = (run) => readJsonIfExists(rpaths(run).overrides)?.entries ?? [];

// ---------------------------------------------------------------------------
// build(4절 순서)

export const queueKey = (q) => `${q.kind}|${[...q.link_ids].sort().join(',')}`;

/** 기계 정리 한 회차(5절 0~8). 대기열은 회차마다 새로(증분 반영 pass3-inc-reflect.mjs도 부른다) */
export const mechanicalRound = (states, ctx, origOf, merges, { final = false, last = false } = {}) => {
  const queue = [];
  const warnings = [];
  const stale = new Set();
  const mech = {};
  const byPair = new Map();
  const byEnds = new Map();
  for (const st of states.values()) {
    if (st.kind !== 'D') continue;
    for (const [m, k] of [[byPair, st.record.pair_key], [byEnds, endsKeyOf(st.record)]]) {
      if (!m.has(k)) m.set(k, []);
      m.get(k).push(st);
    }
  }
  mech.revive = reviveAftermath(states, origOf, byPair, queue);
  mech.chain = chainCleanup(states, origOf, ctx.store, queue, stale);
  // 규칙 3.4: 뒤 기록이 가리키는 standalone은 initial(앞 회차 도장을 흔들지 않게 마지막 회차에서만)
  if (final) {
    mech.pointed_standalone = 0;
    const pointed = new Set();
    for (const s of states.values()) if (live(s)) for (const p of s.record.prev_link_ids ?? []) pointed.add(p);
    for (const st of states.values()) {
      if (!live(st) || st.kind !== 'D' || st.record.progression !== 'standalone' || !pointed.has(st.link_id)) continue;
      st.actions.push({ step: 'pointed_standalone', from: 'standalone', to: 'initial' });
      st.record.progression = 'initial';
      mech.pointed_standalone += 1;
    }
  }
  mech.split = splitEvidence(states, origOf, byPair, ctx.store, queue, warnings, byEnds);
  mech.dedupe = 0;
  mech.cited = 0;
  mech.tier = 0;
  if (last) mech.p3f_drop = 0;
  for (const st of states.values()) {
    if (!live(st)) continue;
    mech.dedupe += dedupeEvidence(st, warnings);
    if (last) mech.p3f_drop += reapplyP3fDrops(st);
    mech.cited += promoteCitedCandidates(st, origOf, ctx.store, { respectDrops: last });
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
  const seen = new Set();
  return { queue: queue.filter((q) => (seen.has(queueKey(q)) ? false : seen.add(queueKey(q)))), warnings, mech };
};

/** 키를 바꿔 생긴 자기 고리·같은 쌍 같은 종류(step: merged_key | merged_key_late). 증분 반영도 부른다 */
export const mergedKeyQueue = (states, step) => {
  const out = [];
  const byPair = new Map();
  for (const st of states.values()) if (st.kind === 'D') { if (!byPair.has(st.record.pair_key)) byPair.set(st.record.pair_key, []); byPair.get(st.record.pair_key).push(st); }
  for (const st of states.values()) {
    const mk = st.actions.find((a) => a.step === step);
    if (!mk || !live(st)) continue;
    const S = (st.record.subject ?? []).map(refKey);
    const T = (st.record.target ?? []).map(refKey);
    if (S.some((k) => T.includes(k)) && st.record.relation_type !== 'identity_or_naming') out.push({ kind: 'merged_self_loop', link_ids: [st.link_id], note: '키를 바꾸니 naming이 아닌 자기 고리' });
    const pairMoved = mk.pair_key_from !== mk.pair_key_to;
    const same = !pairMoved ? [] : (byPair.get(st.record.pair_key) ?? []).filter((o) => o !== st && live(o) && o.record.relation_type === st.record.relation_type && !o.actions.some((a) => a.step === step && a.pair_key_from !== a.pair_key_to));
    if (same.length) out.push({ kind: 'merged_pair_overlap', link_ids: [st.link_id, ...same.map((o) => o.link_id)], note: `키를 바꿔 같은 쌍(${st.record.pair_key})·같은 종류가 됨` });
  }
  return out;
};

/** 4절 ①~⑦을 메모리에서. until: 'p3f1'이면 ④ 뒤(P3F 1회차 입력 상태)에서 멈춘다 */
/** P3F 마지막 회차(4회차 = check 손질·결정 30 맞추기, 5회차 = 4회차 안건 결정·주변 손질, 6회차 = 확정본 db5b760f의 마지막(새 주변 안건은 보류 목록), 12-10 사용자;
 *  7회차 = 등록부 분리 뒤처리(머스탱 분리 12-10: 덮어쓰기 5단계·늦은 합침 뒤, 12-11 사용자), 8회차 = 7회차 안건(연표 없는 지금 이야기도 신분 승계 뒤로 잇기, 12-11 사용자)) */
export const P3F_LAST_ROUND = 8;
/** 덮어쓰기 4단계(감사 판정)와 5단계(등록부 분리)·늦은 합침이 붙는 P3F 회차. 이 회차 뒤 기계 정리부터 P3F가 뺀 줄을 다시 뺀다 */
export const P3F_AUDIT_ROUND = 6;

export const pipeline = (run, { until = null } = {}) => {
  const ctx = makeCtx();
  const env = { store: ctx.store, names: namesOf(run) };
  const entries = loadLayers(run);
  const states = new Map();
  const warnings = [];
  // ① 층 우선순위
  for (const [id, entry] of entries) {
    const kind = entry.r.kind;
    const orig = ctx.origByKind[kind].get(id);
    if (!orig) throw new Error(`${id}: Pass 2 원 기록이 없다`);
    const st = selectState({ kind, orig, entry, env });
    st.p3_bundle = entry.r.bundle_id;
    if (kind === 'D') {
      const pk = recomputePairKey(orig, st.record);
      if (pk.pair_key !== st.record.pair_key) { st.actions.push({ step: 'pair_key', from: st.record.pair_key, to: pk.pair_key }); st.record.pair_key = pk.pair_key; }
      if (!pk.ok) warnings.push({ link_id: id, code: 'PAIR_KEY_UNMAPPED', note: '바뀐 끝점의 원 쌍 조각을 찾지 못함' });
    }
    st.layer_sha = stateSha(st);
    states.set(id, st);
  }
  // 나눈 새 기록(<원 ID>__s<n>)은 원 ID의 Pass 2 기록을 쓴다
  const origOf = (st) => ctx.origByKind[st.kind].get(st.link_id) ?? (st.split_from ? ctx.origByKind[st.kind].get(st.split_from) : undefined);
  let merges = loadMerges();
  const overrides = loadOverrides(run);
  const stages = {};
  const queue1 = [];
  // ⑦ 키 치환(층 상태 위에서, 쌍 묶음이 맞도록 가장 먼저)
  let mergedKey = 0;
  for (const st of states.values()) if (replaceMergedKeys(st, merges)) mergedKey += 1;
  queue1.push(...mergedKeyQueue(states, 'merged_key'));
  // ② 덮어쓰기 1단계
  stages.override1 = applyOverrides(states, overrides, 1, { store: ctx.store, origOf, merges });
  if (stages.override1.errors.length) throw new Error(`덮어쓰기 1단계 오류 ${stages.override1.errors.length}건:\n${stages.override1.errors.join('\n')}`);
  // ③·④ 되살림 뒤처리 + 기계 정리 1회차
  const round1 = mechanicalRound(states, ctx, origOf, merges);
  const seen1 = new Set(queue1.map(queueKey));
  for (const q of round1.queue) if (!seen1.has(queueKey(q))) queue1.push(q);
  for (const st of states.values()) st.p3f1_sha = stateSha(st);
  const result = { ctx, states, origOf, overrides, merges, warnings: [...warnings, ...stages.override1.warnings, ...round1.warnings], stages, mech: { merged_key: mergedKey, round1: round1.mech }, queue1 };
  if (until === 'p3f1') return result;
  // ⑤ P3F 1회차 입히기(도장 맞는 출력만, base_sha = p3f1_sha)
  const R = rpaths(run);
  const p3fArgs = { store: ctx.store, names: env.names, recomputePairKey, replaceMergedKeys, merges };
  const f1 = applyFollowups(states, followupResults(R.root, 1), 1, p3fArgs);
  if (f1.errors.length) throw new Error(`P3F 1회차 입히기 오류 ${f1.errors.length}건:\n${f1.errors.join('\n')}`);
  const p3fFields = f1.fields;
  stages.p3f1 = { applied: f1.applied, split: f1.added.length };
  // ⑥ 덮어쓰기 2단계
  stages.override2 = applyOverrides(states, overrides, 2, { store: ctx.store, origOf, merges, p3fFields });
  if (stages.override2.errors.length) throw new Error(`덮어쓰기 2단계 오류 ${stages.override2.errors.length}건:\n${stages.override2.errors.join('\n')}`);
  // ⑦ 기계 정리 2회차
  const round2 = mechanicalRound(states, ctx, origOf, merges);
  const sent1 = new Set(queue1.map(queueKey));
  result.queue2 = round2.queue.filter((q) => !sent1.has(queueKey(q)));
  // 2회차 대상: 나눈 새 기록의 1:1 판정 + 2회차 대기열
  for (const st of states.values()) if (st.status === 'split_pending') result.queue2.push({ kind: 'split_pending', link_ids: [st.link_id], note: `${st.split_from}에서 나눈 새 기록: 1:1 판정(칸·사슬·rationale)` });
  result.mech.round2 = round2.mech;
  result.warnings.push(...stages.override2.warnings, ...round2.warnings);
  for (const st of states.values()) st.p3f2_sha = stateSha(st);
  if (until === 'p3f2') return result;
  // ⑨ P3F 2회차 입히기 → 기계 정리 3회차(고정점 확인: 새 대기열이 없어야 한다)
  const f2 = applyFollowups(states, followupResults(R.root, 2), 2, p3fArgs);
  if (f2.errors.length) throw new Error(`P3F 2회차 입히기 오류 ${f2.errors.length}건:\n${f2.errors.join('\n')}`);
  for (const st of states.values()) if (st.status === 'split_pending' && st.followups?.some((x) => x.round === 2)) { st.semantic_validated = true; st.status = 'followup'; }
  stages.p3f2 = { applied: f2.applied, split: f2.added.length };
  const round3 = mechanicalRound(states, ctx, origOf, merges, { final: true });
  const sent2 = new Set([...queue1, ...result.queue2].map(queueKey));
  result.queue3 = round3.queue.filter((q) => !sent2.has(queueKey(q)));
  for (const st of states.values()) if (st.status === 'split_pending' && !st.semantic_validated) result.queue3.push({ kind: 'split_pending', link_ids: [st.link_id], note: '나눈 새 기록이 아직 1:1 판정을 받지 않음' });
  result.mech.round3 = round3.mech;
  result.warnings.push(...round3.warnings);
  for (const st of states.values()) st.p3f3_sha = stateSha(st);
  if (until === 'p3f3') return result;
  // ⑪ P3F n회차(3회차부터: 앞 회차 안건 결정·대기열·check 손질, 12-10 사용자) 입히기 → 기계 정리 n+1회차(고정점 확인)
  // 덮어쓰기 3단계(판정 출력 칸으로 못 하는 손질, 예: 반대 근거 빼기)는 P3F 3회차 뒤
  for (let n = 3; n <= P3F_LAST_ROUND; n += 1) {
    if (n > 3) {
      for (const st of states.values()) st[`p3f${n}_sha`] = stateSha(st);
      if (until === `p3f${n}`) return result;
    }
    const fn = applyFollowups(states, followupResults(R.root, n), n, p3fArgs);
    if (fn.errors.length) throw new Error(`P3F ${n}회차 입히기 오류 ${fn.errors.length}건:\n${fn.errors.join('\n')}`);
    for (const st of states.values()) if (st.status === 'split_pending' && st.followups?.some((x) => x.round === n)) { st.semantic_validated = true; st.status = 'followup'; }
    stages[`p3f${n}`] = { applied: fn.applied, split: fn.added.length };
    if (n === 3) {
      stages.override3 = applyOverrides(states, overrides, 3, { store: ctx.store, origOf, merges, p3fFields: fn.fields });
      if (stages.override3.errors.length) throw new Error(`덮어쓰기 3단계 오류 ${stages.override3.errors.length}건:\n${stages.override3.errors.join('\n')}`);
      result.warnings.push(...stages.override3.warnings);
    }
    // 덮어쓰기 4단계: 마지막 P3F 뒤의 감사 판정(결정 22 되살림 Neon 감사에서 갈린 기록의 Opus 최종 판정 등, 12-10)
    const lateQueue = [];
    if (n === P3F_AUDIT_ROUND) {
      stages.override4 = applyOverrides(states, overrides, 4, { store: ctx.store, origOf, merges, p3fFields: fn.fields });
      if (stages.override4.errors.length) throw new Error(`덮어쓰기 4단계 오류 ${stages.override4.errors.length}건:\n${stages.override4.errors.join('\n')}`);
      result.warnings.push(...stages.override4.warnings);
      // 덮어쓰기 5단계(등록부 분리: swap_ref) → 늦은 합침 키 치환(분리 먼저라 옛 '아버지 → 한슨'이 자기 고리로 잡히지 않는다)
      stages.override5 = applyOverrides(states, overrides, 5, { store: ctx.store, origOf, merges, p3fFields: fn.fields });
      if (stages.override5.errors.length) throw new Error(`덮어쓰기 5단계 오류 ${stages.override5.errors.length}건:\n${stages.override5.errors.join('\n')}`);
      result.warnings.push(...stages.override5.warnings);
      const lateOnly = { id: merges.lateId ?? new Map(), kind: new Map(), term: new Map(), termName: merges.termName };
      let lateKey = 0;
      for (const st of states.values()) if (replaceMergedKeys(st, lateOnly, 'merged_key_late')) lateKey += 1;
      result.mech.merged_key_late = lateKey;
      lateQueue.push(...mergedKeyQueue(states, 'merged_key_late'));
      merges = withLateMerges(merges);
      p3fArgs.merges = merges;
      result.merges = merges;
    }
    const rn = mechanicalRound(states, ctx, origOf, merges, { final: true, last: n >= P3F_AUDIT_ROUND });
    const sent = new Set([queue1, ...Array.from({ length: n - 1 }, (_, i) => result[`queue${i + 2}`])].flat().map(queueKey));
    const q = [...lateQueue, ...rn.queue].filter((x) => !sent.has(queueKey(x)));
    for (const st of states.values()) if (st.status === 'split_pending' && !st.semantic_validated) q.push({ kind: 'split_pending', link_ids: [st.link_id], note: '나눈 새 기록이 아직 1:1 판정을 받지 않음' });
    result[`queue${n + 1}`] = q;
    result.mech[`round${n + 1}`] = rn.mech;
    result.warnings.push(...rn.warnings);
  }
  result.queueLast = result[`queue${P3F_LAST_ROUND + 1}`];
  for (const st of states.values()) st.state_sha = stateSha(st);
  return result;
};

/** 집계와 대기열(build·write가 같이 쓴다) */
export const summarizeRun = (res) => {
  const { states, stages, mech, queue1 } = res;
  const queue = [...queue1, ...Array.from({ length: P3F_LAST_ROUND }, (_, i) => (res[`queue${i + 2}`] ?? []).map((q) => ({ ...q, round: i + 2 }))).flat()];
  const wseen = new Set();
  const warnings = res.warnings.filter((w) => { const k = JSON.stringify(w); return wseen.has(k) ? false : wseen.add(k); });
  // 집계
  const count = (f) => { const m = {}; for (const s of states.values()) { const k = f(s); m[k] = (m[k] ?? 0) + 1; } return m; };
  const summary = {
    records: states.size,
    by_kind: count((s) => s.kind),
    verdict: count((s) => s.verdict),
    layer: count((s) => s.layer),
    status: count((s) => (s.verdict === 'RETRACT' ? 'retracted' : s.verdict === 'UNDECIDED' ? 'undecided' : s.status)),
    revived: [...states.values()].filter((s) => s.revived).length,
    overrides: { stage1: stages.override1.applied, stage2: stages.override2.applied, stage3: stages.override3.applied, stage4: stages.override4?.applied ?? 0, stage5: stages.override5?.applied ?? 0, conflicts: stages.override2.conflicts.length + stages.override3.conflicts.length + (stages.override4?.conflicts.length ?? 0) + (stages.override5?.conflicts.length ?? 0) },
    p3f: { round1: stages.p3f1.applied, split1: stages.p3f1.split, round2: stages.p3f2.applied, split2: stages.p3f2.split, ...Object.fromEntries(Array.from({ length: P3F_LAST_ROUND - 2 }, (_, i) => i + 3).flatMap((n) => [[`round${n}`, stages[`p3f${n}`].applied], [`split${n}`, stages[`p3f${n}`].split]])) },
    fixed_point: res.queueLast.length === 0,
    mechanical: mech,
    queue: queue.reduce((m, q) => ((m[q.kind] = (m[q.kind] ?? 0) + 1), m), {}),
    warnings: warnings.reduce((m, w) => ((m[w.code] = (m[w.code] ?? 0) + 1), m), {}),
  };
  return { summary, queue, warnings };
};

export const reportOf = (res, at) => {
  const { summary, queue, warnings } = summarizeRun(res);
  return reportMarkdown(summary, queue, warnings, at);
};

export const build = async (run) => {
  const R = rpaths(run);
  const res = pipeline(run);
  const { states, stages } = res;
  const { summary, queue, warnings } = summarizeRun(res);
  const generated_at = new Date().toISOString();
  const strip = ({ candidates, ...rest }) => rest;
  await writeJsonAtomic(R.state, { schema_version: REFLECT_STATE_SCHEMA_VERSION, run, generated_at, summary, records: [...states.values()].map(strip) });
  await writeJsonAtomic(R.queue, { schema_version: REFLECT_STATE_SCHEMA_VERSION, run, generated_at, queue, warnings, conflicts: [...stages.override2.conflicts, ...stages.override3.conflicts, ...(stages.override4?.conflicts ?? []), ...(stages.override5?.conflicts ?? [])] });
  fs.writeFileSync(R.report, reportMarkdown(summary, queue, warnings, generated_at));
  return { summary, queue, warnings };
};

const mechLines = (m) => [
  `- 되살림 뒤처리: 근거 되돌림 ${m.revive.evidence} · 사슬 되돌림 ${m.revive.chain}`,
  `- 철회 사슬: 일부 prev만 뺌 ${m.chain.pruned} · initial ${m.chain.to_initial} · standalone ${m.chain.to_standalone} · 조상으로 이음 ${m.chain.bridged} · 대기열 ${m.chain.queued}`,
  `- 분할 철회 근거: 이미 있음 ${m.split.covered} · 옮김 ${m.split.moved} · 대기열 ${m.split.queued}`,
  `- 같은 줄 지움 ${m.dedupe} · 인용된 보강 후보 올림 ${m.cited}줄 · tier 고침 ${m.tier}${m.p3f_drop != null ? ` · P3F가 뺀 줄 다시 뺌 ${m.p3f_drop}` : ''}`,
  ...(m.pointed_standalone != null ? [`- 뒤 기록이 가리키는 standalone → initial ${m.pointed_standalone}`] : []),
];

const reportMarkdown = (s, queue, warnings, at) => {
  const tbl = (obj) => Object.entries(obj).sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${k} | ${v} |`).join('\n');
  const lines = [
    `# Pass 3 반영 보고서 (build, ${at})`,
    '',
    `층 우선순위 → 덮어쓰기 1단계 ${s.overrides.stage1} → 기계 정리 1회차 → P3F 1회차 ${s.p3f.round1}(나눔 ${s.p3f.split1}) → 덮어쓰기 2단계 ${s.overrides.stage2}(P3F와 충돌 ${s.overrides.conflicts}) → 기계 정리 2회차 → P3F 2회차 ${s.p3f.round2}(나눔 ${s.p3f.split2}) → 기계 정리 3회차 → P3F 3회차 ${s.p3f.round3}(나눔 ${s.p3f.split3}) → 덮어쓰기 3단계 ${s.overrides.stage3} → 기계 정리 4회차 → P3F 4회차 ${s.p3f.round4}(나눔 ${s.p3f.split4}) → 기계 정리 5회차 → P3F 5회차 ${s.p3f.round5}(나눔 ${s.p3f.split5}) → 기계 정리 6회차 → P3F 6회차 ${s.p3f.round6}(나눔 ${s.p3f.split6}) → 덮어쓰기 4단계(감사 판정) ${s.overrides.stage4} → 덮어쓰기 5단계(등록부 분리) ${s.overrides.stage5} → 늦은 합침 키 치환 ${s.mechanical.merged_key_late ?? 0} → 기계 정리 7회차 → P3F 7회차 ${s.p3f.round7}(나눔 ${s.p3f.split7}) → 기계 정리 8회차 → P3F 8회차 ${s.p3f.round8}(나눔 ${s.p3f.split8}) → 기계 정리 9회차(고정점 ${s.fixed_point ? '도달' : '아님: 마지막 대기열 남음'})`,
    '',
    `기록 ${s.records} (${Object.entries(s.by_kind).map(([k, v]) => `${k} ${v}`).join(' · ')}), 되살린 기록 ${s.revived}`,
    '',
    '## 판정', '', '| 판정 | 수 |', '|---|---|', tbl(s.verdict), '',
    '## 맨 위 층', '', '| 층 | 수 |', '|---|---|', tbl(s.layer), '',
    '## 상태', '', '| pass3_status | 수 |', '|---|---|', tbl(s.status), '',
    '## 기계 정리', '',
    `- 키 치환: ${s.mechanical.merged_key}`,
    '- 1회차',
    ...mechLines(s.mechanical.round1).map((x) => `  ${x}`),
    '- 2회차',
    ...mechLines(s.mechanical.round2).map((x) => `  ${x}`),
    '- 3회차',
    ...mechLines(s.mechanical.round3).map((x) => `  ${x}`),
    '- 4회차',
    ...mechLines(s.mechanical.round4).map((x) => `  ${x}`),
    '- 5회차',
    ...mechLines(s.mechanical.round5).map((x) => `  ${x}`),
    '- 6회차',
    ...mechLines(s.mechanical.round6).map((x) => `  ${x}`),
    '- 7회차',
    ...mechLines(s.mechanical.round7).map((x) => `  ${x}`),
    '- 8회차',
    ...mechLines(s.mechanical.round8).map((x) => `  ${x}`),
    '- 9회차',
    ...mechLines(s.mechanical.round9).map((x) => `  ${x}`),
    '',
    '## 뒤처리 대기열', '', '| 종류 | 수 |', '|---|---|', tbl(s.queue), '',
    '## 경고', '', '| 코드 | 수 |', '|---|---|', tbl(s.warnings), '',
    '## 대기열 목록', '',
    ...queue.map((q) => `- [${q.kind}${q.round ? ` · ${q.round}회차` : ''}] ${q.link_ids.join(', ')} — ${q.note}`),
    '',
  ];
  return lines.join('\n');
};

// ---------------------------------------------------------------------------

const argValue = (args, name) => {
  const a = args.find((x) => x.startsWith(`--${name}=`));
  return a ? a.slice(name.length + 3) : null;
};

// ---------------------------------------------------------------------------
// 본 실행 가드(증분 도구 1 지시서 7절): 본 실행은 닫혔다(확정본 = 바닥). 지금 Pass 2 병합본이 확정본 입력과 다르면 반영 계산을 하지 않는다

/** 반영 계산을 하는 명령(상태만 읽는 명령은 막지 않는다) */
export const MAIN_GUARDED_COMMANDS = new Set(['build', 'write', 'check', 'followups', 'followup-input', 'revive-audit-input']);
/** manifest: 확정본 manifest.json, current: { 상대 경로 → 지금 해시 }(Pass 2 병합본 셋). 다르면 멈춘다 */
export const guardClosedRun = ({ run, cmd, manifest, current, commit = null }) => {
  if (run !== 'main' || !MAIN_GUARDED_COMMANDS.has(cmd)) return;
  const inc = manifest?.increment ?? manifest?.increment_no ?? null;
  if (inc !== null && inc !== undefined) throw new Error(`본 실행(main)은 닫혔다: 확정본 data/graph/pass3/merged/${commit ? `(커밋 ${commit.slice(0, 8)})` : ''}이 증분 반영 뒤의 것이다(increment ${inc}). 본 실행 반영(${cmd})은 다시 돌리지 않는다. 증분 반영을 쓴다`);
  const differ =Object.entries(current).filter(([rel, sha]) => manifest?.inputs?.[rel] !== sha).map(([rel]) => rel);
  if (!differ.length) return;
  throw new Error(`본 실행(main)은 닫혔다(확정본 data/graph/pass3/merged/${commit ? `, 커밋 ${commit.slice(0, 8)}` : ''}). 지금 Pass 2 병합본이 확정본을 만든 입력과 다르다: ${differ.join(', ')}. 본 실행 반영(${cmd})은 다시 돌리지 않는다. 증분은 pass3-inc.mjs(가르기) → 증분 판정 → 증분 반영을 쓴다`);
};
const assertMainRunOpen = async (run, cmd) => {
  if (run !== 'main' || !MAIN_GUARDED_COMMANDS.has(cmd)) return;
  const W = await import('./pass3-reflect-write.mjs');
  const manifestPath = path.join(W.mergedDirOf('main'), 'manifest.json');
  const manifest = readJsonIfExists(manifestPath);
  if (!manifest) return; // 확정본이 아직 없으면 본 실행이 열려 있다
  const current = Object.fromEntries(Object.values(W.PASS2_FILES).map((P) => [relPath(P.path), createHash('sha256').update(fs.readFileSync(P.path)).digest('hex')]));
  let commit = null;
  try {
    const { spawnSync } = await import('node:child_process');
    const r = spawnSync('git', ['log', '-1', '--format=%H', '--', relPath(manifestPath)], { cwd: path.resolve(path.dirname(__filename), '..', '..'), encoding: 'utf8' });
    commit = r.status === 0 ? r.stdout.trim() || null : null;
  } catch { commit = null; }
  guardClosedRun({ run, cmd, manifest, current, commit });
};

const main = async () => {
  const [cmd, ...args] = process.argv.slice(2);
  const run = argValue(args, 'run') ?? 'main';
  await assertMainRunOpen(run, cmd);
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
  if (cmd === 'write') {
    const t0 = Date.now();
    const W = await import('./pass3-reflect-write.mjs');
    const A = await import('./pass3-reflect-audit.mjs');
    const { checkStates } = await import('./pass3-reflect-check.mjs');
    const dry = args.includes('--dry');
    const R = rpaths(run);
    const res = pipeline(run);
    // 관문 1: 고정점·check 오류 0(설계 9절)
    const gates = [];
    gates.push({ ok: res.queueLast.length === 0, msg: `고정점 ${res.queueLast.length === 0 ? '도달' : `아님(대기열 ${res.queueLast.length})`}` });
    const chk = checkStates(res, { exceptionsFile: R.checkExceptions, mechanicalRound: (states) => mechanicalRound(states, res.ctx, res.origOf, res.merges, { final: true, last: true }) });
    gates.push({ ok: chk.errors.length === 0, msg: `check 오류 ${chk.errors.length}, 경고 ${chk.warnings.length}` });
    // 관문 2: 되살림 감사(결정 22)
    gates.push(W.reviveAuditGate({ run, reflectRoot: R.root, reviveAuditCheck: A.reviveAuditCheck }));
    for (const g of gates) console.log(`[write] ${g.ok ? '통과' : '막힘'}: ${g.msg}`);
    // 확정본 만들기(파생 칸 다시 계산은 먼저 Pass 2 원 기록 전수로 맞는지 본다)
    const docs = W.loadPass2();
    const pass2 = { D: docs.D.records, C: docs.C.records, B: docs.B.records };
    const derive = W.makeDerivers({ store: res.ctx.store, timeline: loadInputs().timeline, releaseDates: W.loadReleaseDates(), bundleOf: W.bundleLoader() });
    const bad = W.verifyDerivers(pass2, derive);
    if (bad.length) throw new Error(`파생 칸 다시 계산이 Pass 2 원 값과 다르다 ${bad.length}건: ${JSON.stringify(bad.slice(0, 5))}`);
    const merged = W.buildMerged({ states: res.states, pass2, derive });
    for (const l of W.writeSummaryLines(merged)) console.log(`[write] ${l}`);
    if (dry) { console.log(`[write] --dry: 쓰지 않음 (${((Date.now() - t0) / 1000).toFixed(1)}초)`); return; }
    if (gates.some((g) => !g.ok)) { console.log('[write] 관문을 통과하지 못해 쓰지 않는다'); process.exitCode = 1; return; }
    const at = new Date().toISOString();
    const report = `${reportOf(res, at)}\n## 확정본 (write)\n\n${gates.map((g) => `- ${g.msg}`).join('\n')}\n${W.writeSummaryLines(merged).join('\n')}\n`;
    const files = W.mergedFiles({ run, merged, pass2Docs: docs, report });
    const inputSha = (p) => (fs.existsSync(p) ? createHash('sha256').update(fs.readFileSync(p)).digest('hex') : null);
    files['manifest.json'] = W.jsonText({
      schema_version: W.MERGED_SCHEMA_VERSION, kind: 'manifest', run, generated_at: at,
      inputs: { ...Object.fromEntries(Object.entries(W.PASS2_FILES).map(([k, P]) => [relPath(P.path), docs[k].sha256])), [relPath(R.overrides)]: inputSha(R.overrides), [relPath(R.checkExceptions)]: inputSha(R.checkExceptions), [relPath(path.join(R.root, 'audit_key_revive.json'))]: inputSha(path.join(R.root, 'audit_key_revive.json')), [relPath(path.join(R.root, 'audit_revive_resolved.json'))]: inputSha(path.join(R.root, 'audit_revive_resolved.json')) },
      gates: gates.map((g) => g.msg),
      files: Object.fromEntries(Object.entries(files).map(([n, t]) => [n, createHash('sha256').update(t).digest('hex')])),
    });
    const dir = W.mergedDirOf(run);
    W.writeMergedDir({ dir, files });
    console.log(`[write] → ${relPath(dir)}/ (${Object.keys(files).length}개 파일, ${((Date.now() - t0) / 1000).toFixed(1)}초)`);
    return;
  }
  if (cmd === 'revive-audit-input' || cmd === 'revive-audit-status' || cmd === 'revive-audit-check') {
    const A = await import('./pass3-reflect-audit.mjs');
    const R = rpaths(run);
    if (cmd === 'revive-audit-input') {
      const key = await A.buildReviveAudit({ run, res: pipeline(run), reflectRoot: R.root });
      for (const b of key.bundles) console.log(`[revive-audit-input] ${b.bundle_id}: 카드 ${b.cards} | 입력 ${b.input_chars.toLocaleString()}자, 발췌 ${b.excerpt_chars.toLocaleString()}자`);
      console.log(`[revive-audit-input] 되살린 기록 ${key.entries.length}장 → ${relPath(path.join(R.root, 'audit_key_revive.json'))}`);
      return;
    }
    if (cmd === 'revive-audit-status') {
      const rows = A.reviveAuditStatus({ run, reflectRoot: R.root });
      for (const b of rows) console.log(`[${b.tag}] ${b.bundle_id}`);
      console.log(`[revive-audit-status] done ${rows.filter((b) => b.tag === 'done').length}/${rows.length}`);
      return;
    }
    const r = A.reviveAuditCheck({ run, reflectRoot: R.root });
    if (r.status === 'incomplete') { console.log(`[revive-audit-check] 감사가 끝나지 않은 묶음 ${r.notDone.join(', ')}`); process.exitCode = 1; return; }
    const by = {};
    for (const x of r.disagreements) by[x.cmp.disagree] = (by[x.cmp.disagree] ?? 0) + 1;
    console.log(`[revive-audit-check] 카드 ${r.audited}장, 갈림 ${r.disagreements.length}건 ${JSON.stringify(by)} → ${relPath(r.out)}`);
    return;
  }

  if (cmd === 'check') {
    const { checkStates, checkReportMarkdown } = await import('./pass3-reflect-check.mjs');
    const R = rpaths(run);
    const res = pipeline(run);
    const out = checkStates(res, { exceptionsFile: R.checkExceptions, mechanicalRound: (states) => mechanicalRound(states, res.ctx, res.origOf, res.merges, { final: true, last: true }) });
    fs.writeFileSync(R.checkReport, checkReportMarkdown(out, new Date().toISOString()));
    const tallyOf = (l) => JSON.stringify(l.reduce((m, x) => ((m[x.code] = (m[x.code] ?? 0) + 1), m), {}));
    console.log(`[check] ${out.errors.length ? '실패' : '통과'}: 오류 ${out.errors.length} ${tallyOf(out.errors)}, 경고 ${out.warnings.length} ${tallyOf(out.warnings)}, 쓰지 않은 예외 ${out.unusedExceptions.length}`);
    console.log(`[check] → ${relPath(R.checkReport)}`);
    if (out.errors.length) process.exitCode = 1;
    return;
  }
  if (cmd === 'followups' && Number(argValue(args, 'round') ?? 1) >= 2) {
    const { collectRoundN } = await import('./pass3-reflect-followups.mjs');
    const R = rpaths(run);
    const round = Number(argValue(args, 'round'));
    if (round < 2 || round > P3F_LAST_ROUND) throw new Error(`${round}회차는 없다`);
    const res = pipeline(run, { until: `p3f${round}` });
    const sentFiles = [R.followups, ...Array.from({ length: round - 2 }, (_, i) => fuFile(R.root, i + 2))];
    const out = collectRoundN({ res, round, manual: readJsonIfExists(manualFile(R.root, round)), sent: sentFiles.map(readJsonIfExists) });
    const outPath = fuFile(R.root, round);
    const byKind = out.items.reduce((m, x) => ((m[x.kind] = (m[x.kind] ?? 0) + 1), m), {});
    await writeJsonAtomic(outPath, {
      schema_version: 'pass3-reflect-followups-0.1.0', run, round, generated_at: new Date().toISOString(),
      note: round === 2 ? 'P3F 1회차 입힘·덮어쓰기 2단계·기계 정리 2회차 뒤(⑦) 상태 기준. base_sha는 그 상태(p3f2_sha). 같은 기록을 건드리는 항목은 한 과제로 묶음' : `P3F ${round - 1}회차 입힘·기계 정리 ${round}회차 뒤 상태 기준. base_sha는 그 상태(p3f${round}_sha). 같은 기록을 건드리는 항목은 한 과제로 묶음`,
      counts: { items: out.items.length, tasks: out.tasks.length, records: new Set(out.tasks.flatMap((t) => t.link_ids)).size, by_kind: byKind },
      tasks: out.tasks, line_only: out.line_only,
    });
    console.log(`[followups] ${round}회차 항목 ${out.items.length}, 과제 ${out.tasks.length}, 기록 ${new Set(out.tasks.flatMap((t) => t.link_ids)).size} ${JSON.stringify(byKind)}`);
    console.log(`[followups] → ${relPath(outPath)}`);
    return;
  }
  if (cmd === 'followups') {
    const { collectRound1 } = await import('./pass3-reflect-followups.mjs');
    const R = rpaths(run);
    const res = pipeline(run, { until: 'p3f1' });
    const out = collectRound1({ res, manual: readJsonIfExists(R.manual) });
    const byKind = out.items.reduce((m, x) => ((m[x.kind] = (m[x.kind] ?? 0) + 1), m), {});
    await writeJsonAtomic(R.followups, {
      schema_version: 'pass3-reflect-followups-0.1.0', run, round: 1, generated_at: new Date().toISOString(),
      note: '덮어쓰기 1단계·기계 정리 1회차 뒤(④) 상태 기준. base_sha는 그 상태(p3f1_sha). 같은 기록을 건드리는 항목은 한 과제로 묶음',
      counts: { items: out.items.length, tasks: out.tasks.length, records: new Set(out.tasks.flatMap((t) => t.link_ids)).size, by_kind: byKind },
      tasks: out.tasks, line_only: out.line_only,
    });
    console.log(`[followups] 항목 ${out.items.length} → 과제 ${out.tasks.length}(기록 ${new Set(out.tasks.flatMap((t) => t.link_ids)).size}), 줄로 찾을 것 ${out.line_only.length}`);
    console.log(`[followups] ${JSON.stringify(byKind)}`);
    console.log(`[followups] → ${relPath(R.followups)}`);
    return;
  }
  if (cmd === 'followup-input') {
    const round = Number(argValue(args, 'round') ?? 1);
    if (round < 1 || round > P3F_LAST_ROUND) throw new Error(`${round}회차는 없다`);
    const { buildFollowupInput } = await import('./pass3-reflect-p3f.mjs');
    const R = rpaths(run);
    const fuPath = round === 1 ? R.followups : fuFile(R.root, round);
    const fu = readJsonIfExists(fuPath);
    if (!fu) throw new Error(`${path.basename(fuPath)}이 없다(followups --round=${round} 먼저)`);
    const res = pipeline(run, { until: `p3f${round}` });
    const plan = await buildFollowupInput({ root: R.root, run, round, res, tasks: fu.tasks, names: namesOf(run), keep: Number(argValue(args, 'keep') ?? 0) });
    const n = plan.bundles.reduce((m, b) => m + b.items, 0);
    const big = Math.max(...plan.bundles.map((b) => b.input_chars + b.excerpt_chars));
    console.log(`[followup-input] ${round}회차 묶음 ${plan.bundles.length}개, 기록 ${n}, 가장 큰 입력 ${Math.round(big / 1000)}k자`);
    return;
  }
  if (cmd === 'followup-validate') {
    const { runValidateFollowup } = await import('./pass3-reflect-p3f.mjs');
    const ids = args.filter((x) => !x.startsWith('--'));
    if (!ids.length) throw new Error('묶음 ID를 적는다');
    const ctx = makeCtx();
    let bad = 0;
    for (const id of ids) {
      const r = runValidateFollowup(rpaths(run).root, id, ctx);
      if (r.status === 'missing') { console.log(`[${id}] 출력 없음`); bad += 1; continue; }
      console.log(`[${id}] ${r.status.toUpperCase()} 오류 ${r.errors.length}, 경고 ${r.warnings.length}${r.counts ? ` ${JSON.stringify(r.counts)}` : ''}`);
      for (const e of r.errors) console.log(`  오류 ${e.code} ${e.where}: ${e.msg}`);
      for (const w of r.warnings) console.log(`  경고 ${w.code} ${w.where}: ${w.msg}`);
      if (r.status !== 'pass') bad += 1;
    }
    if (bad) process.exitCode = 1;
    return;
  }
  if (cmd === 'followup-status') {
    const { followupStatus } = await import('./pass3-reflect-p3f.mjs');
    const round = Number(argValue(args, 'round') ?? 1);
    const rows = followupStatus(rpaths(run).root, round);
    if (!rows) throw new Error(`${round}회차 계획이 없다`);
    for (const r of rows) console.log(`[${r.state}] ${r.bundle_id} ${r.items}건 ${r.kinds.join('+')}${r.counts ? ` ${JSON.stringify(r.counts)}` : ''}`);
    const c = rows.reduce((m, r) => ((m[r.state] = (m[r.state] ?? 0) + 1), m), {});
    console.log(`[followup-status] ${round}회차 ${rows.length}묶음: ${JSON.stringify(c)}`);
    return;
  }
  console.log('명령: build | followups | followup-input --round=1 | followup-validate <ID>… | followup-status --round=1 [--run=main]');
  process.exitCode = 1;
};

if (process.argv[1] === __filename) {
  main().catch((e) => {
    console.error(`[pass3-reflect] ${e.message}`);
    process.exitCode = 1;
  });
}
