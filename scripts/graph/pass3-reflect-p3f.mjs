// Pass 3 반영 도구: 뒤처리 판정(P3F) 묶음 만들기·검사·입히기(설계 6절)
// - 판정 대상은 반영된 지금 상태다. 원 기록 자리에 지금 상태를 넣어 validateShard를 쓰고, 상향 검사만 Pass 2 원 값을 기준으로 바꾼다(1절 5)
// - 항목마다 base_sha(그 회차 입력 상태의 해시)를 묶음과 도장에 넣는다. 입힐 때 다르면 멈춘다(1절 2)
// - 결정 42·41 나눔은 split_parts로 받아 새 기록 <원 ID>__s<n>(split_pending)을 만든다. 2회차에서 1:1 판정
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { writeJsonAtomic } from './lib.mjs';
import { checkQuote, loadRegistry, readJsonIfExists, relPath } from './pass2-lib.mjs';
import { GRAPH_DATA_DIR } from './lib.mjs';
import { excerptText, loadInputs, refKey, validateShard, viewRecord, PASS3_SHARD_SCHEMA_VERSION } from './pass3.mjs';
import { applyFix, checkRationale, REVIEW_RADIUS } from './pass3-review.mjs';

export const FOLLOWUP_BUNDLE_SCHEMA_VERSION = 'pass3-followup-bundle-0.1.0';
export const FOLLOWUP_SHARD_SCHEMA_VERSION = 'pass3-followup-shard-0.1.0';
export const FOLLOWUP_MAX_ITEMS = 12;
const CONTEXT_PER_ITEM = 8;
const VERDICT_KEYS = ['link_id', 'verdict', 'evidence_tier', 'issues', 'proposed', 'evidence_additions', 'added_contradicting_evidence', 'alternative_candidates', 'upgrade_flags'];
const ITEM_KEYS = [...VERDICT_KEYS, 'task', 'rationale_new', 'split_parts', 'branch_only_reveal'];
// 없어도 되는 칸(없으면 [])
const OPTIONAL_KEYS = ['context_additions'];
const STRUCTURAL = new Set(['subject', 'target', 'relation_type', 'roles']);
const CONF_RANK = { '유력한 해석': 0, '가능성': 1, '판단 보류': 2 };

const sha256 = (s) => createHash('sha256').update(s).digest('hex');
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const pad3 = (n) => String(n).padStart(3, '0');
const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const live = (st) => st && st.verdict !== 'RETRACT' && st.verdict !== 'UNDECIDED';
const rangeKey = (e) => `${e.scene_id}:${e.line_start}-${e.line_end}`;
const overlaps = (a, b) => a.scene_id === b.scene_id && a.line_start <= b.line_end && b.line_start <= a.line_end;
const appendJsonl = (p, obj) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.appendFileSync(p, `${JSON.stringify(obj)}\n`); };

export const fuPaths = (root) => ({
  plan: (n) => path.join(root, 'followup', `plan_r${String(n).padStart(2, '0')}.json`),
  bundles: path.join(root, 'followup', 'bundles'),
  basis: path.join(root, 'followup', 'basis'),
  shards: path.join(root, 'followup', 'shards'),
  stamps: path.join(root, 'followup', 'stamps'),
  log: path.join(root, 'followup', 'validation_log.jsonl'),
  knownRefs: path.join(root, 'followup', 'known_refs.json'),
});

const roundOfId = (id) => Number(/^P3F(\d+)__/.exec(id)?.[1] ?? NaN);

const rangesOfRecord = (r) => {
  const out = [];
  const ev = (e) => { if (e?.scene_id && Number.isInteger(e.line_start)) out.push([e.scene_id, e.line_start, e.line_end ?? e.line_start]); };
  (r.supporting_evidence ?? []).forEach(ev);
  (r.contradicting_evidence ?? []).forEach(ev);
  (r.anchor?.evidence ?? []).forEach(ev);
  for (const s of [...(r.subject ?? []), ...(r.target ?? [])]) if (s?.ref === 'lines') ev(s);
  return out;
};
const rangesOfItems = (r, items) => {
  const out = [];
  for (const s of [...(r.subject ?? []), ...(r.target ?? [])]) {
    if (s?.ref !== 'item') continue;
    const hit = items.get(s.item_id);
    const it = hit?.item;
    const a = it?.line_start ?? it?.line;
    if (hit && Number.isInteger(a)) out.push([hit.scene_id, a, it.line_end ?? it.line ?? a]);
  }
  return out;
};
const scenesOfRecord = (r) => new Set(rangesOfRecord(r).map(([s]) => s));

// ---------------------------------------------------------------------------
// 묶음 만들기

/** 맡은 기록 주변: D는 같은 쌍(사슬 이웃·같은 종류·근거 장면 겹침), C·B는 끝점 키가 같은 기록 */
const contextOf = (st, states, idx, inItems) => {
  const r = st.record;
  const picked = [];
  const add = (o) => { if (o && o !== st && !inItems.has(o.link_id) && !picked.includes(o)) picked.push(o); };
  // 나눈 새 기록은 원 기록을 먼저(쌍이 달라도 원 기록의 지금 상태를 보게)
  if (st.split_from) add(states.get(st.split_from));
  if (st.kind === 'D') {
    const same = idx.byPair.get(r.pair_key) ?? [];
    for (const id of r.prev_link_ids ?? []) add(states.get(id));
    for (const o of same) if ((o.record.prev_link_ids ?? []).includes(st.link_id)) add(o);
    const scenes = scenesOfRecord(r);
    for (const o of same) if ([...scenesOfRecord(o.record)].some((s) => scenes.has(s))) add(o);
    for (const o of same) if (o.record.relation_type === r.relation_type && o.record.context_scope === r.context_scope) add(o);
    for (const o of same) add(o);
  } else {
    const keys = [...(r.subject ?? []), ...(r.target ?? [])].map(refKey);
    for (const k of keys) for (const o of idx.byRef.get(`${st.kind}|${k}`) ?? []) add(o);
  }
  return picked.slice(0, CONTEXT_PER_ITEM);
};

const indexStates = (states) => {
  const byPair = new Map();
  const byRef = new Map();
  for (const st of states.values()) {
    if (st.kind === 'D') { if (!byPair.has(st.record.pair_key)) byPair.set(st.record.pair_key, []); byPair.get(st.record.pair_key).push(st); continue; }
    for (const k of [...(st.record.subject ?? []), ...(st.record.target ?? [])].map(refKey)) {
      const key = `${st.kind}|${k}`;
      if (!byRef.has(key)) byRef.set(key, []);
      byRef.get(key).push(st);
    }
  }
  return { byPair, byRef };
};

/** Pass 2 원 값(상향 기준선) */
const pass2View = (kind, orig, cur) => {
  // 지금 기록의 지지 근거에 없는 Pass 2 근거 줄(뺀 근거, 결정 42 나눔·되살림 판단용)
  const covered = (e) => (cur.supporting_evidence ?? []).some((x) => x.scene_id === e.scene_id && x.line_start <= e.line_start && e.line_end <= x.line_end);
  const dropped = (orig.supporting_evidence ?? []).filter((e) => !covered(e)).map((e) => ({ scene_id: e.scene_id, line_start: e.line_start, line_end: e.line_end }));
  return {
    confidence: orig.confidence ?? null,
    ...(kind === 'D' ? { epistemic_status: orig.epistemic_status, bidirectional: orig.bidirectional } : {}),
    ...(kind !== 'D' ? { link_verdict: orig.verdict ?? null } : {}),
    dropped_evidence: dropped,
  };
};

/** 과제를 묶음으로(과제는 나누지 않는다). 같은 결정 종류끼리 모이게 정렬 */
export const packTasks = (tasks, maxItems = FOLLOWUP_MAX_ITEMS) => {
  const keyOf = (t) => [...new Set(t.items.map((x) => x.kind))].sort().join('+');
  const sorted = [...tasks].sort((a, b) => cmpStr(keyOf(a), keyOf(b)) || cmpStr(a.link_ids[0], b.link_ids[0]));
  const packs = [];
  let cur = null;
  for (const t of sorted) {
    const n = cur ? cur.reduce((m, x) => m + x.link_ids.length, 0) : 0;
    if (!cur || (n + t.link_ids.length > maxItems && n)) { cur = []; packs.push(cur); }
    cur.push(t);
  }
  return packs;
};

/**
 * 회차 n 묶음 만들기. res = pipeline(run, { until: 'p3f<n>' }), tasks = 그 회차 과제(base_sha 포함)
 * root = reflect 폴더. 이미 도장이 있는 묶음도 새로 만든다(입력이 바뀌면 도장이 깨져 다시 판정)
 */
/** keep: 이미 띄운 앞 묶음 N개를 계획에 그대로 두고, 그 묶음에 든 기록의 과제는 빼고 나머지를 N+1번부터 묶는다(12-10, 4회차 다시 묶기) */
export const buildFollowupInput = async ({ root, run, round, res, tasks: allTasks, names, maxItems = FOLLOWUP_MAX_ITEMS, keep = 0 }) => {
  const keptBundles = keep ? (readJsonIfExists(fuPaths(root).plan(round))?.bundles ?? []).slice(0, keep) : [];
  if (keptBundles.length !== keep) throw new Error(`유지할 앞 묶음 ${keep}개가 계획에 없다`);
  const keptIds = new Set(keptBundles.flatMap((b) => b.link_ids));
  const tasks = allTasks.filter((t) => {
    const inKept = t.link_ids.filter((id) => keptIds.has(id)).length;
    if (inKept && inKept < t.link_ids.length) throw new Error(`${t.task_id}가 유지 묶음과 일부만 겹친다`);
    return !inKept;
  });
  const F = fuPaths(root);
  const { states, origOf } = res;
  const shaKey = `p3f${round}_sha`;
  for (const t of tasks) for (const [id, sha] of Object.entries(t.base_sha)) {
    const st = states.get(id);
    if (!st) throw new Error(`${t.task_id}: 없는 기록 ${id}`);
    if (st[shaKey] !== sha) throw new Error(`${t.task_id}: ${id}의 base_sha가 지금 상태와 다르다(과제 목록을 다시 만든다)`);
  }
  const inputs = loadInputs();
  const idx = indexStates(states);
  const viewIn = { items: inputs.items };
  fs.mkdirSync(F.bundles, { recursive: true });
  fs.mkdirSync(F.basis, { recursive: true });
  const known = {};
  for (const [k, v] of names) known[k] = v;
  // 등록된 키(레지스트리·공식 표·표기 묶음, 합쳐져 사라진 ID는 빼고): `entity <이름>`으로 찾은 키를 쓸 수 있게
  const um = readJsonIfExists(path.join(GRAPH_DATA_DIR, 'pass2', 'user_entity_merges.json')) ?? {};
  const gone = new Set([...(um.id_merges ?? []), ...(um.late_id_merges ?? [])].map((x) => x.from));
  for (const e of loadRegistry().values()) if (!gone.has(e.entity_id) && !(`entity:${e.entity_id}` in known)) known[`entity:${e.entity_id}`] = e.canonical_name ?? null;
  for (const e of readJsonIfExists(path.join(GRAPH_DATA_DIR, 'pass2', 'entities.json'))?.entities ?? []) if (!gone.has(e.entity_id) && !(`entity:${e.entity_id}` in known)) known[`entity:${e.entity_id}`] = e.canonical_name ?? null;
  for (const x of readJsonIfExists(path.join(GRAPH_DATA_DIR, 'pass2', 'terms.json'))?.terms ?? []) if (!(`term:${x.term_key}` in known)) known[`term:${x.term_key}`] = x.canonical_name ?? null;
  for (const st of states.values()) for (const ref of [...(st.record.subject ?? []), ...(st.record.target ?? []), ...(st.record.claimants ?? [])]) {
    const k = refKey(ref);
    if (!(k in known) && !k.startsWith('item:') && !k.startsWith('lines:')) known[k] = ref.name ?? null;
  }
  await writeJsonAtomic(F.knownRefs, { generated_at: new Date().toISOString(), refs: known });

  const planBundles = [];
  const packs = packTasks(tasks, maxItems);
  for (const [i, pack] of packs.entries()) {
    const bundleId = `P3F${round}__${pad3(i + 1 + keep)}`;
    const ids = pack.flatMap((t) => t.link_ids);
    const inItems = new Set(ids);
    const items = [];
    const ctxRecs = new Map();
    const ranges = [];
    const allowed = new Map();
    const addRef = (k, name) => { if (k && !allowed.has(k) && !k.startsWith('item:') && !k.startsWith('lines:')) allowed.set(k, name ?? known[k] ?? null); };
    const basis = { items: {}, pairs: {}, context: {} };
    for (const t of pack) for (const id of t.link_ids) {
      const st = states.get(id);
      const orig = origOf(st);
      const view = viewRecord(st.kind, st.record, viewIn);
      items.push({
        link_id: id,
        kind: st.kind,
        task: 'followup',
        task_id: t.task_id,
        base_sha: t.base_sha[id],
        current: {
          verdict: st.verdict,
          status: st.status ?? null,
          evidence_tier: st.evidence_tier ?? null,
          upgrade_flags: (st.upgrade_flags ?? []).map((f) => ({ code: f.code, by: f.by })),
          // 지금 판정을 낸 층의 지적(철회·수정의 까닭). 줄은 범위만
          issues: st.verdict === 'CONFIRMED' ? [] : (st.issues ?? []).map((is) => ({ field: is.field, code: is.code, lines: (is.line_refs ?? []).map(rangeKey) })),
          ...(st.branch_only_reveal ? { branch_only_reveal: true } : {}),
          record: view,
        },
        pass2: pass2View(st.kind, orig, st.record),
      });
      basis.items[id] = { kind: st.kind, verdict: st.verdict, record: st.record };
      ranges.push(...rangesOfRecord(st.record), ...rangesOfItems(st.record, inputs.items), ...items.at(-1).pass2.dropped_evidence.map((e) => [e.scene_id, e.line_start, e.line_end]));
      for (const ref of [...(st.record.subject ?? []), ...(st.record.target ?? []), ...(st.record.claimants ?? [])]) addRef(refKey(ref), ref.name);
      for (const a of st.record.alternatives ?? []) if (a.entity_id) addRef(`entity:${a.entity_id}`, a.name);
      for (const o of contextOf(st, states, idx, inItems)) if (!ctxRecs.has(o.link_id)) ctxRecs.set(o.link_id, o);
      if (st.kind === 'D') for (const o of idx.byPair.get(st.record.pair_key) ?? []) basis.pairs[o.link_id] = { pair_key: o.record.pair_key, verdict: o.verdict };
    }
    for (const o of ctxRecs.values()) basis.context[o.link_id] = { kind: o.kind, verdict: o.verdict, sha: o[shaKey], supporting_evidence: (o.record.supporting_evidence ?? []).map((e) => ({ scene_id: e.scene_id, line_start: e.line_start, line_end: e.line_end })) };
    const context = [...ctxRecs.values()].map((o) => {
      const { rationale, ...v } = viewRecord(o.kind, o.record, viewIn);
      ranges.push(...rangesOfRecord(o.record));
      return { ...v, kind: o.kind, verdict: o.verdict };
    });
    const byScene = new Map();
    for (const [sid, a, b] of ranges) {
      if (!inputs.store.has(sid)) continue;
      if (!byScene.has(sid)) byScene.set(sid, []);
      byScene.get(sid).push([a, b]);
    }
    for (const sid of byScene.keys()) for (const [k, name] of inputs.sceneEntities.get(sid) ?? []) addRef(k, name);
    const timeline = {};
    for (const sid of byScene.keys()) { const t = inputs.timeline.get(sid); if (t) timeline[sid] = t.history_order; }
    const retracted = Object.entries(basis.pairs).filter(([id, p]) => p.verdict === 'RETRACT' && !inItems.has(id)).map(([id]) => id).sort();
    const bundle = {
      schema_version: FOLLOWUP_BUNDLE_SCHEMA_VERSION,
      bundle_id: bundleId,
      run,
      round,
      tasks: pack.map((t) => ({ task_id: t.task_id, link_ids: t.link_ids, items: t.items.map((x) => ({ id: x.id, kind: x.kind, note: x.note, source: x.source, link_ids: x.link_ids })) })),
      items,
      context_records: context,
      retracted_outside: retracted,
      allowed_refs: [...allowed].map(([key, name]) => ({ key, name })).sort((x, y) => cmpStr(x.key, y.key)),
      timeline,
    };
    const lines = ['{'];
    const entries = Object.entries(bundle);
    entries.forEach(([k, v], j) => {
      const comma = j < entries.length - 1 ? ',' : '';
      if (Array.isArray(v) && ['tasks', 'items', 'context_records', 'allowed_refs'].includes(k)) {
        lines.push(`"${k}": [`);
        v.forEach((x, m) => lines.push(`${JSON.stringify(x)}${m < v.length - 1 ? ',' : ''}`));
        lines.push(`]${comma}`);
      } else lines.push(`"${k}": ${JSON.stringify(v)}${comma}`);
    });
    lines.push('}');
    const jsonPath = path.join(F.bundles, `${bundleId}.json`);
    const txtPath = path.join(F.bundles, `${bundleId}.excerpts.txt`);
    const basisPath = path.join(F.basis, `${bundleId}.json`);
    fs.writeFileSync(jsonPath, `${lines.join('\n')}\n`);
    const excerpt = excerptText(inputs.store, inputs.timeline, byScene, REVIEW_RADIUS, 0);
    fs.writeFileSync(txtPath, excerpt);
    fs.writeFileSync(basisPath, `${JSON.stringify(basis)}\n`);
    planBundles.push({
      bundle_id: bundleId,
      kinds: [...new Set(pack.flatMap((t) => t.items.map((x) => x.kind)))].sort(),
      task_ids: pack.map((t) => t.task_id),
      link_ids: ids,
      items: ids.length,
      context: context.length,
      input: relPath(jsonPath),
      excerpts: relPath(txtPath),
      output: relPath(path.join(F.shards, `${bundleId}.json`)),
      input_chars: fs.statSync(jsonPath).size,
      excerpt_chars: excerpt.length,
    });
  }
  const plan = { schema_version: 'pass3-followup-plan-0.1.0', run, round, generated_at: new Date().toISOString(), bundles: [...keptBundles, ...planBundles] };
  await writeJsonAtomic(F.plan(round), plan);
  return plan;
};

// ---------------------------------------------------------------------------
// 검사

/** 지금 상태 원 기록 자리 + Pass 2 원 값 상향 기준선으로 P3F 샤드 검사 */
export const validateFollowupShard = ({ bundle, basis, shard, ctx, known }) => {
  const errors = [];
  const warnings = [];
  const err = (code, where, msg) => errors.push({ code, where, msg });
  const warn = (code, where, msg) => warnings.push({ code, where, msg });
  if (!shard || typeof shard !== 'object') { err('SCHEMA', '$', 'JSON 객체가 아니다'); return { errors, warnings }; }
  if (shard.schema_version !== FOLLOWUP_SHARD_SCHEMA_VERSION) err('SCHEMA', 'schema_version', `${FOLLOWUP_SHARD_SCHEMA_VERSION}이어야 한다`);
  if (shard.bundle_id !== bundle.bundle_id) err('SCHEMA', 'bundle_id', `${bundle.bundle_id}이어야 한다`);
  const want = new Map(bundle.items.map((x) => [x.link_id, x]));
  const items = Array.isArray(shard.items) ? shard.items : [];
  if (!Array.isArray(shard.items)) err('SCHEMA', 'items', '배열이어야 한다');
  const seen = new Map();
  items.forEach((it, i) => {
    if (!want.has(it?.link_id)) err('EXTRA_RECORD', `items[${i}].link_id`, `묶음에 없는 기록 ${it?.link_id}`);
    else if (seen.has(it.link_id)) err('EXTRA_RECORD', `items[${i}].link_id`, `${it.link_id}가 두 번 나온다`);
    else seen.set(it.link_id, it);
  });
  for (const id of want.keys()) if (!seen.has(id)) err('RECORD_MISSING', id, '출력이 없다');
  for (const it of seen.values()) {
    for (const k of Object.keys(it)) if (!ITEM_KEYS.includes(k) && !OPTIONAL_KEYS.includes(k)) err('SCHEMA', `${it.link_id}.${k}`, '정해진 칸이 아니다');
    for (const k of ITEM_KEYS) if (!(k in it)) err('SCHEMA', `${it.link_id}.${k}`, '칸이 없다');
    if (it.task !== 'followup') err('SCHEMA', `${it.link_id}.task`, 'followup이어야 한다');
  }
  const quoteOk = (ref, where) => {
    if (!ref || typeof ref !== 'object') return err('SCHEMA', where, '줄 참조가 객체가 아니다');
    const lines = ctx.store.lines(ref.scene_id);
    if (!lines) return err('QUOTE_LOCATION', where, `등록 장면이 아니다: ${ref.scene_id}`);
    const bad = checkQuote(lines, ref.line_start, ref.line_end, ref.quote);
    if (bad) err('QUOTE_LOCATION', where, bad);
  };
  const names = new Map(Object.entries(known));
  const allIds = new Map([...ctx.origByKind.D, ...ctx.origByKind.C, ...ctx.origByKind.B]);
  for (const id of Object.keys(basis.items)) if (!allIds.has(id)) allIds.set(id, basis.items[id].record);

  // 종류별로 validateShard(원 기록 자리 = 지금 상태). 사슬 검사용으로 같은 쌍 기록의 pair_key를 넣는다
  const origById = new Map(Object.entries(basis.pairs).map(([id, p]) => [id, { link_id: id, pair_key: p.pair_key }]));
  for (const [id, b] of Object.entries(basis.items)) origById.set(id, b.record);
  const retractedOutside = new Set(bundle.retracted_outside ?? []);
  const allowedRefs = [...names.keys()].map((key) => ({ key }));
  const finalOf = new Map();
  for (const kind of ['D', 'C', 'B']) {
    const mine = [...seen.values()].filter((it) => want.get(it.link_id).kind === kind);
    if (!mine.length) continue;
    const pseudoBundle = { bundle_id: bundle.bundle_id, kind, allowed_refs: allowedRefs, records: mine.map((it) => ({ link_id: it.link_id })) };
    const pseudoShard = { schema_version: PASS3_SHARD_SCHEMA_VERSION, bundle_id: bundle.bundle_id, kind, verdicts: mine.map((it) => Object.fromEntries(VERDICT_KEYS.map((k) => [k, it[k]]))) };
    // 다른 종류 항목의 철회도 사슬 검사에 넣는다(D끼리만 사슬이 있지만 같은 묶음 다른 종류는 영향 없음)
    const r = validateShard({ bundle: pseudoBundle, shard: pseudoShard, origById, store: ctx.store, retractedOutside });
    for (const e of r.errors) {
      if (e.code === 'RECORD_MISSING') continue;
      // 상향 기준선은 Pass 2 원 값: 지금 상태보다 올리되 Pass 2 값을 넘지 않으면 된다
      if (e.code === 'UPGRADE_FORBIDDEN') {
        const id = e.where.split('.')[0];
        const it = seen.get(id);
        const p2 = want.get(id)?.pass2 ?? {};
        const prop = it?.proposed ?? {};
        if (e.where.endsWith('.proposed.confidence') && CONF_RANK[prop.confidence] !== undefined && CONF_RANK[prop.confidence] >= CONF_RANK[p2.confidence]) continue;
        if (e.where.endsWith('.proposed.epistemic_status') && prop.epistemic_status === 'established' && p2.epistemic_status === 'established') continue;
        if (e.where.endsWith('.proposed.link_verdict') && prop.link_verdict === p2.link_verdict) continue;
      }
      // 되돌리기(올림)는 문제 코드가 아니라 upgrade_flags(CONFIDENCE_TOO_LOW·ESTABLISHED_DOWNGRADED)로 까닭을 적는다
      if (e.code === 'ISSUE_PROPOSED_MISMATCH') {
        const id = e.where.split('.')[0];
        const it = seen.get(id);
        const cur = basis.items[id]?.record ?? {};
        const flags = new Set((it?.upgrade_flags ?? []).map((f) => f.code));
        if (e.msg.startsWith('confidence를 고쳤는데') && CONF_RANK[it?.proposed?.confidence] < CONF_RANK[cur.confidence] && flags.has('CONFIDENCE_TOO_LOW')) continue;
        if (e.msg.startsWith('epistemic_status를 고쳤는데') && it?.proposed?.epistemic_status === 'established' && cur.epistemic_status === 'claimed' && flags.has('ESTABLISHED_DOWNGRADED')) continue;
      }
      // 되돌리기만 하는 NEEDS_FIX는 issues가 비어도 된다(까닭은 upgrade_flags). 다른 칸을 고치면 ISSUE_PROPOSED_MISMATCH가 따로 잡는다
      if (e.code === 'VERDICT_ISSUE_MISMATCH' && e.msg.startsWith('NEEDS_FIX는 issues를')) {
        const id = e.where.split('.')[0];
        const it = seen.get(id);
        const cur = basis.items[id]?.record ?? {};
        const flags = new Set((it?.upgrade_flags ?? []).map((f) => f.code));
        const restoredConf = CONF_RANK[it?.proposed?.confidence] < CONF_RANK[cur.confidence] && flags.has('CONFIDENCE_TOO_LOW');
        const restoredEs = it?.proposed?.epistemic_status === 'established' && cur.epistemic_status === 'claimed' && flags.has('ESTABLISHED_DOWNGRADED');
        if (restoredConf || restoredEs) continue;
      }
      errors.push(e);
    }
    warnings.push(...r.warnings.filter((w) => w.code !== 'RATIONALE_REWRITE_NEEDED'));
    for (const it of mine) {
      const cur = basis.items[it.link_id];
      let rec = cur.record;
      if (it.verdict === 'NEEDS_FIX' && it.proposed) {
        try { rec = applyFix(kind, cur.record, it.proposed, { store: ctx.store, names, additions: (it.evidence_additions ?? []).filter((e) => e?.scene_id && ctx.store.has(e.scene_id)) }); } catch (e2) { err('FIX_RESULT_INVALID', it.link_id, e2.message); }
      } else if (it.verdict === 'CONFIRMED') {
        rec = applyFix(kind, cur.record, null, { store: ctx.store, names, additions: (it.evidence_additions ?? []).filter((e) => e?.scene_id && ctx.store.has(e.scene_id)) });
      }
      finalOf.set(it.link_id, rec);
    }
  }

  for (const it of seen.values()) {
    const w = it.link_id;
    const src = want.get(w);
    const kind = src.kind;
    const issues = Array.isArray(it.issues) ? it.issues : [];
    // 상향 금지 안쪽: Pass 2 원 값보다 올리는 제안은 덮어쓰기만 한다
    const p2 = src.pass2 ?? {};
    if (it.proposed?.confidence && CONF_RANK[it.proposed.confidence] < CONF_RANK[p2.confidence]) err('UPGRADE_FORBIDDEN', `${w}.proposed.confidence`, `Pass 2 원 값(${p2.confidence})보다 올릴 수 없다. upgrade_flags에 적는다`);
    // rationale_new: 재판정과 같은 규칙. 나눈 새 기록(rationale 없음)은 살리면 늘 쓴다
    const fresh = basis.items[w]?.record?.rationale == null;
    if (fresh && it.verdict === 'UNDECIDED') err('SCHEMA', `${w}.verdict`, '나눈 새 기록은 CONFIRMED | NEEDS_FIX | RETRACT');
    const rewrite = (it.verdict === 'NEEDS_FIX' && issues.some((is) => is.rationale_action === 'REWRITE_REQUIRED')) || (fresh && ['CONFIRMED', 'NEEDS_FIX'].includes(it.verdict));
    if (it.verdict === 'NEEDS_FIX' && issues.some((is) => STRUCTURAL.has(is.field)) && !rewrite) err('RATIONALE_REWRITE_REQUIRED', w, '끝점·관계 종류·roles를 고치면 rationale_action REWRITE_REQUIRED와 rationale_new를 적는다');
    if (rewrite) {
      const rec = finalOf.get(w);
      const evidenceRanges = rec ? rangesOfRecord(rec) : [];
      const c = checkRationale(it.rationale_new, { kind, store: ctx.store, origById: allIds, evidenceRanges });
      for (const m of c.errors) err('RATIONALE_NEW', `${w}.rationale_new`, m);
      for (const m of c.warnings) warn('RATIONALE_NEW', `${w}.rationale_new`, m);
    } else if (it.rationale_new !== null) err('RATIONALE_NEW', `${w}.rationale_new`, 'NEEDS_FIX이고 REWRITE_REQUIRED 지적이 있을 때만 쓴다. 아니면 null');
    // branch_only_reveal: C만 true
    if (typeof it.branch_only_reveal !== 'boolean') err('SCHEMA', `${w}.branch_only_reveal`, 'true | false');
    else if (it.branch_only_reveal && kind !== 'C') err('SCHEMA', `${w}.branch_only_reveal`, 'C 기록에만 true');
    else if (it.branch_only_reveal && !['CONFIRMED', 'NEEDS_FIX'].includes(it.verdict)) err('SCHEMA', `${w}.branch_only_reveal`, '살아 있는 기록에만 붙인다');
    // context_additions: 맡은 기록에서 빠진(또는 나누려던) 줄이 주변 기록 몫이면 그 기록의 지지 근거로 더한다
    const adds = it.context_additions ?? [];
    if (!Array.isArray(adds)) err('SCHEMA', `${w}.context_additions`, '배열이어야 한다');
    else adds.forEach((x, k) => {
      const where = `${w}.context_additions[${k}]`;
      const c = basis.context?.[x?.link_id];
      if (!c) return err('EXTRA_RECORD', `${where}.link_id`, `context_records에 없는 기록 ${x?.link_id}`);
      if (c.verdict === 'RETRACT' || c.verdict === 'UNDECIDED') err('SCHEMA', `${where}.link_id`, '살아 있는 주변 기록에만 더한다');
      for (const key of Object.keys(x)) if (!['link_id', 'line_refs'].includes(key)) err('SCHEMA', `${where}.${key}`, '정해진 칸이 아니다');
      if (!Array.isArray(x.line_refs) || !x.line_refs.length) return err('SCHEMA', `${where}.line_refs`, '근거 줄을 하나 이상 적는다');
      x.line_refs.forEach((r, m) => {
        quoteOk(r, `${where}.line_refs[${m}]`);
        if (c.supporting_evidence.some((e) => e.scene_id === r?.scene_id && e.line_start <= r?.line_start && r?.line_end <= e.line_end)) err('EVIDENCE_ADDITION_INVALID', `${where}.line_refs[${m}]`, `이미 그 기록의 지지 근거에 있다(${rangeKey(r)})`);
      });
    });
    // split_parts: D만. 나눠 살릴 근거 줄 묶음마다 새 기록
    if (!Array.isArray(it.split_parts)) { err('SCHEMA', `${w}.split_parts`, '배열이어야 한다'); continue; }
    if (it.split_parts.length && kind !== 'D') err('SCHEMA', `${w}.split_parts`, 'D 기록만 나눈다');
    if (it.split_parts.length && it.verdict === 'UNDECIDED') err('SCHEMA', `${w}.split_parts`, 'UNDECIDED 기록은 나누지 않는다');
    const kept = (it.verdict === 'CONFIRMED' || it.verdict === 'NEEDS_FIX') ? (finalOf.get(w)?.supporting_evidence ?? []) : [];
    const used = [];
    it.split_parts.forEach((part, k) => {
      const where = `${w}.split_parts[${k}]`;
      if (!part || typeof part !== 'object') return err('SCHEMA', where, '객체여야 한다');
      for (const key of Object.keys(part)) if (!['line_refs', 'subject_ref', 'target_ref'].includes(key)) err('SCHEMA', `${where}.${key}`, '정해진 칸이 아니다');
      if (!Array.isArray(part.line_refs) || !part.line_refs.length) return err('SCHEMA', `${where}.line_refs`, '근거 줄을 하나 이상 적는다');
      part.line_refs.forEach((r, m) => {
        quoteOk(r, `${where}.line_refs[${m}]`);
        if (kept.some((e) => overlaps(e, r))) err('SPLIT_OVERLAP', `${where}.line_refs[${m}]`, `남는 기록의 지지 근거와 겹친다(${rangeKey(r)}). 남는 기록에서 먼저 뺀다`);
        if (used.some((e) => overlaps(e, r))) err('SPLIT_OVERLAP', `${where}.line_refs[${m}]`, `다른 나눔과 겹친다(${rangeKey(r)})`);
        used.push(r);
      });
      for (const key of ['subject_ref', 'target_ref']) {
        if (part[key] === undefined) err('SCHEMA', `${where}.${key}`, '칸이 없다(바꾸지 않으면 null)');
        else if (part[key] !== null && !names.has(part[key])) err('FIX_REF_NOT_ALLOWED', `${where}.${key}`, `모르는 참조 ${part[key]}`);
      }
    });
  }
  return { errors, warnings, counts: countFollowup(seen, want) };
};

const countFollowup = (seen, want) => {
  const c = { CONFIRMED: 0, NEEDS_FIX: 0, RETRACT: 0, UNDECIDED: 0, revive: 0, retract_live: 0, split_parts: 0, branch_only_reveal: 0 };
  for (const it of seen.values()) {
    if (c[it.verdict] !== undefined) c[it.verdict] += 1;
    const cur = want.get(it.link_id)?.current?.verdict;
    if (cur === 'RETRACT' && ['CONFIRMED', 'NEEDS_FIX'].includes(it.verdict)) c.revive += 1;
    if (cur !== 'RETRACT' && it.verdict === 'RETRACT') c.retract_live += 1;
    c.split_parts += Array.isArray(it.split_parts) ? it.split_parts.length : 0;
    if (it.branch_only_reveal === true) c.branch_only_reveal += 1;
  }
  return c;
};

export const runValidateFollowup = (root, id, ctx, { write = true } = {}) => {
  const F = fuPaths(root);
  const bp = path.join(F.bundles, `${id}.json`);
  if (!fs.existsSync(bp)) throw new Error(`P3F 묶음이 없다: ${id}`);
  const bundle = readJson(bp);
  const basisText = fs.readFileSync(path.join(F.basis, `${id}.json`), 'utf8');
  const basis = JSON.parse(basisText);
  const known = readJson(F.knownRefs).refs;
  const sp = path.join(F.shards, `${id}.json`);
  if (!fs.existsSync(sp)) return { status: 'missing' };
  const text = fs.readFileSync(sp, 'utf8');
  let r;
  try { r = validateFollowupShard({ bundle, basis, shard: JSON.parse(text), ctx, known }); } catch (e) { r = { errors: [{ code: 'SCHEMA', where: '$', msg: `JSON이 아니다: ${e.message}` }], warnings: [] }; }
  const status = r.errors.length ? 'fail' : 'pass';
  if (write) {
    appendJsonl(F.log, { at: new Date().toISOString(), bundle_id: id, status, errors: r.errors.length, warnings: r.warnings.length, codes: [...new Set(r.errors.map((e) => e.code))] });
    const stp = path.join(F.stamps, `${id}.json`);
    if (status === 'pass') {
      fs.mkdirSync(F.stamps, { recursive: true });
      fs.writeFileSync(stp, `${JSON.stringify({
        bundle_id: id,
        validated_at: new Date().toISOString(),
        shard_sha256: sha256(text),
        bundle_sha256: sha256(fs.readFileSync(bp, 'utf8')),
        basis_sha256: sha256(basisText),
        base_sha: Object.fromEntries(bundle.items.map((x) => [x.link_id, x.base_sha])),
        counts: r.counts,
        warnings: r.warnings.length,
      }, null, 1)}\n`);
    } else if (fs.existsSync(stp)) fs.rmSync(stp);
  }
  return { status, ...r };
};

const stampOk = (F, id) => {
  const st = readJsonIfExists(path.join(F.stamps, `${id}.json`));
  if (!st) return null;
  const sp = path.join(F.shards, `${id}.json`);
  if (!fs.existsSync(sp)) return null;
  const ok = st.shard_sha256 === sha256(fs.readFileSync(sp, 'utf8'))
    && st.bundle_sha256 === sha256(fs.readFileSync(path.join(F.bundles, `${id}.json`), 'utf8'))
    && st.basis_sha256 === sha256(fs.readFileSync(path.join(F.basis, `${id}.json`), 'utf8'));
  return ok ? st : null;
};

export const followupStatus = (root, round) => {
  const F = fuPaths(root);
  const plan = readJsonIfExists(F.plan(round));
  if (!plan) return null;
  return plan.bundles.map((b) => {
    const st = stampOk(F, b.bundle_id);
    const has = fs.existsSync(path.join(F.shards, `${b.bundle_id}.json`));
    return { bundle_id: b.bundle_id, items: b.items, kinds: b.kinds, state: st ? 'done' : has ? 'fail' : 'todo', counts: st?.counts ?? null };
  });
};

// ---------------------------------------------------------------------------
// 입히기(4절 ⑤·⑨)

/** 회차 n의 도장 맞는 출력: link_id → { item, bundle_id, base_sha } */
export const followupResults = (root, round) => {
  const F = fuPaths(root);
  const out = new Map();
  for (const b of readJsonIfExists(F.plan(round))?.bundles ?? []) {
    const st = stampOk(F, b.bundle_id);
    if (!st) continue;
    for (const it of readJson(path.join(F.shards, `${b.bundle_id}.json`)).items) out.set(it.link_id, { item: it, bundle_id: b.bundle_id, base_sha: st.base_sha[it.link_id] });
  }
  return out;
};

const changedFields = (a, b) => {
  const keys = new Set([...Object.keys(a ?? {}), ...Object.keys(b ?? {})]);
  return [...keys].filter((k) => JSON.stringify(a?.[k]) !== JSON.stringify(b?.[k]));
};

/**
 * P3F 한 회차를 states에 입힌다. 입력 상태 해시(p3f<n>_sha)가 출력의 base_sha와 다르면 errors.
 * 돌려주는 fields: link_id → 바뀐 칸(덮어쓰기 2단계 충돌 검사용)
 */
export const applyFollowups = (states, results, round, { store, names, recomputePairKey, replaceMergedKeys, merges }) => {
  const errors = [];
  const fields = new Map();
  const added = [];
  let applied = 0;
  const shaKey = `p3f${round}_sha`;
  for (const [id, { item: it, bundle_id: bid, base_sha: base }] of results) {
    const st = states.get(id);
    if (!st) { errors.push(`${id} [${bid}] 없는 기록`); continue; }
    if (st[shaKey] !== base) { errors.push(`${id} [${bid}] base_sha가 다르다(입력 상태가 바뀜): ${String(base).slice(0, 12)} ≠ ${String(st[shaKey]).slice(0, 12)}`); continue; }
    const before = structuredClone(st.record);
    const wasDead = st.verdict === 'RETRACT';
    const prevVerdict = st.verdict;
    if (it.verdict === 'NEEDS_FIX' || it.verdict === 'CONFIRMED') {
      const additions = it.evidence_additions ?? [];
      const rec = applyFix(st.kind, st.record, it.verdict === 'NEEDS_FIX' ? it.proposed : null, { store, names, additions });
      rec.contradicting_evidence = [...(rec.contradicting_evidence ?? [])];
      for (const e of it.added_contradicting_evidence ?? []) if (!rec.contradicting_evidence.some((x) => rangeKey(x) === rangeKey(e))) rec.contradicting_evidence.push({ scene_id: e.scene_id, line_start: e.line_start, line_end: e.line_end, quote: store.lines(e.scene_id).slice(e.line_start, e.line_end + 1).join('\n') });
      if (it.rationale_new) rec.rationale = it.rationale_new;
      if (st.kind === 'D' && (it.proposed?.subject_ref || it.proposed?.target_ref)) {
        const pk = recomputePairKey(before, rec);
        if (!pk.ok) { errors.push(`${id} [${bid}] 바뀐 끝점의 쌍 키를 만들 수 없다`); continue; }
        if (pk.pair_key !== rec.pair_key) { st.actions.push({ step: 'pair_key', from: rec.pair_key, to: pk.pair_key }); rec.pair_key = pk.pair_key; }
      }
      // P3F가 지지 근거에서 뺀 줄·넣은 줄(마지막 기계 정리에서 인용 보강 올림이 빼기를 되돌리지 않게)
      const bk = new Set((before.supporting_evidence ?? []).map(rangeKey));
      const ak = new Set((rec.supporting_evidence ?? []).map(rangeKey));
      st.p3f_lines ??= new Map();
      for (const k of bk) if (!ak.has(k)) st.p3f_lines.set(k, 'drop');
      for (const k of ak) if (!bk.has(k)) st.p3f_lines.set(k, 'add');
      st.record = rec;
      // verdict는 Pass 2 원 기록과의 관계: 고쳐진 기록이면 NEEDS_FIX, 되살리면 P3F 판정 그대로
      if (wasDead) { st.revived = true; st.verdict = it.verdict; }
      else if (it.verdict === 'NEEDS_FIX' && st.verdict === 'CONFIRMED') st.verdict = 'NEEDS_FIX';
      replaceMergedKeys(st, merges);
    } else st.verdict = it.verdict;
    st.evidence_tier = it.evidence_tier ?? st.evidence_tier;
    if (it.rationale_new) st.rationale_from = bid;
    // 되돌리기에 쓴 깃발은 이미 입혔으니 남기지 않는다
    const restoredConf = it.proposed?.confidence && CONF_RANK[it.proposed.confidence] < CONF_RANK[before.confidence];
    const restoredEs = it.proposed?.epistemic_status === 'established' && before.epistemic_status === 'claimed';
    const keepFlag = (f) => !((f.code === 'CONFIDENCE_TOO_LOW' && restoredConf) || (f.code === 'ESTABLISHED_DOWNGRADED' && restoredEs));
    st.upgrade_flags = [...(st.upgrade_flags ?? []), ...(it.upgrade_flags ?? []).filter(keepFlag).map((f) => ({ ...f, by: bid }))];
    st.alternative_candidates = [...(st.alternative_candidates ?? []), ...(it.alternative_candidates ?? [])];
    if (it.branch_only_reveal) st.branch_only_reveal = true;
    const touched = changedFields(before, st.record);
    if (prevVerdict !== st.verdict) touched.push('verdict');
    // 나눈 새 기록이 이 회차에 1:1 판정을 받았다(상태를 followup으로 바꾸기 전에 표시해야 pipeline의 split_pending 확인이 놓치지 않는다)
    if (st.status === 'split_pending') st.semantic_validated = true;
    if (touched.length || it.split_parts?.length) {
      st.status = 'followup';
      st.source = bid;
    }
    if (!fields.has(id)) fields.set(id, new Set());
    for (const k of touched) fields.get(id).add(k);
    st.followups = [...(st.followups ?? []), { round, bundle_id: bid, verdict: it.verdict, from: prevVerdict }];
    st.actions.push({ step: 'p3f', round, bundle_id: bid, verdict: it.verdict, from: prevVerdict, touched });
    // 나눔: 남은 기록 사본에 근거만 바꾸고 사슬은 끊어 split_pending으로(2회차 1:1 판정)
    // 번호는 맨 처음 원 기록 아래의 빈 번호다. 나눈 기록을 또 나눠도 __s<n>__s<m>이 되지 않아 원 기록(Pass 2)을 한 단계로 찾는다
    const root = st.split_from ?? id;
    let seq = 0;
    (it.split_parts ?? []).forEach((part) => {
      do seq += 1; while (states.has(`${root}__s${seq}`));
      const nid = `${root}__s${seq}`;
      const base0 = st.verdict === 'RETRACT' || st.verdict === 'UNDECIDED' ? before : st.record;
      let rec = structuredClone(base0);
      if (part.subject_ref || part.target_ref) rec = applyFix('D', rec, { subject_ref: part.subject_ref, target_ref: part.target_ref }, { store, names });
      rec.link_id = nid;
      rec.supporting_evidence = part.line_refs.map((e) => ({ scene_id: e.scene_id, line_start: e.line_start, line_end: e.line_end, quote: store.lines(e.scene_id).slice(e.line_start, e.line_end + 1).join('\n') }));
      rec.contradicting_evidence = [];
      rec.progression = 'standalone';
      rec.prev_link_ids = [];
      rec.order_basis = 'not_applicable';
      rec.rationale = null;
      if (part.subject_ref || part.target_ref) {
        const pk = recomputePairKey(base0, rec);
        if (!pk.ok) { errors.push(`${nid} [${bid}] 나눈 기록의 쌍 키를 만들 수 없다`); return; }
        rec.pair_key = pk.pair_key;
      }
      const ns = {
        link_id: nid,
        kind: 'D',
        verdict: 'NEEDS_FIX',
        status: 'split_pending',
        source: bid,
        layer: 'P3F',
        rationale_from: null,
        evidence_tier: null,
        issues: [],
        proposed: null,
        upgrade_flags: [],
        alternative_candidates: [],
        candidates: [],
        history: [`P3F${round}:split`],
        revived: false,
        split_from: root,
        semantic_validated: false,
        record: rec,
        actions: [{ step: 'split', round, bundle_id: bid, from: id }],
      };
      replaceMergedKeys(ns, merges);
      states.set(nid, ns);
      added.push(nid);
    });
    // 주변 기록 근거 보강(그 기록의 입력 상태 해시는 묶음 basis가 아니라 지금 상태와 비교: 같은 회차 안에서 다른 항목이 먼저 바꿨을 수 있어 경고 없이 겹침만 거른다)
    for (const x of it.context_additions ?? []) {
      const o = states.get(x.link_id);
      if (!o) { errors.push(`${x.link_id} [${bid}] 주변 기록이 없다`); continue; }
      const arr = o.record.supporting_evidence ?? [];
      let n = 0;
      for (const e of x.line_refs) {
        if (arr.some((y) => y.scene_id === e.scene_id && y.line_start <= e.line_start && e.line_end <= y.line_end)) continue;
        arr.push({ scene_id: e.scene_id, line_start: e.line_start, line_end: e.line_end, quote: store.lines(e.scene_id).slice(e.line_start, e.line_end + 1).join('\n') });
        n += 1;
      }
      o.record.supporting_evidence = arr;
      if (n) {
        if (!fields.has(o.link_id)) fields.set(o.link_id, new Set());
        fields.get(o.link_id).add('supporting_evidence');
        o.status = o.status === 'split_pending' ? o.status : 'followup';
        o.actions.push({ step: 'p3f_context_addition', round, bundle_id: bid, from: id, lines: n });
      }
    }
    applied += 1;
  }
  return { applied, errors, fields, added };
};
