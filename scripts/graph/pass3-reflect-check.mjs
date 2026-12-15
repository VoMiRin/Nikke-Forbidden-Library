// Pass 3 반영 마지막 검사(설계 docs/graphrag/GRAPH_RAG_PASS3_REFLECT_DESIGN.md 9절). write 전에 꼭 통과해야 한다
// pipeline 결과(메모리)를 받아 오류·경고 목록을 낸다. 아무것도 고치지 않는다
//   node scripts/graph/pass3-reflect.mjs check [--run=main]  → reflect/check_report.md
import path from 'node:path';
import { GRAPH_DATA_DIR } from './lib.mjs';
import { checkQuote, loadRegistry, readJsonIfExists } from './pass2-lib.mjs';
import { CHAINED, CONTEXT_SCOPES, D_CONFIDENCE, EPISTEMIC, ORDER_BASES, PROGRESSIONS, RELATION_TYPES, TEMPORAL_ANCHORS, ANCHOR_KINDS } from './pass2-d.mjs';
import { C_VERDICTS } from './pass2-c.mjs';
import { B_LINK_TYPES, B_VERDICTS } from './pass2-b.mjs';
import { loadInputs, refKey } from './pass3.mjs';
import { checkRationale } from './pass3-review.mjs';
import { incrementPending } from './pass3-reflect-write.mjs';

const CONF_RANK = { '유력한 해석': 0, '가능성': 1, '판단 보류': 2 };
const LINK_ID_RE = /\b[A-Z][A-Z0-9]*__[A-Za-z0-9_-]+?__\d{3}(?:__s\d+)?\b/g;
const live = (st) => st && st.verdict !== 'RETRACT' && st.verdict !== 'UNDECIDED';
const rangeKey = (e) => `${e.scene_id}:${e.line_start}-${e.line_end}`;
const contains = (outer, inner) => outer.scene_id === inner.scene_id && outer.line_start <= inner.line_start && inner.line_end <= outer.line_end;

/** 끝점·claimants로 쓸 수 있는 키(레지스트리·공식 표·용어, 합쳐져 사라진 ID는 뺌) */
export const knownKeys = () => {
  const um = readJsonIfExists(path.join(GRAPH_DATA_DIR, 'pass2', 'user_entity_merges.json')) ?? {};
  const gone = new Set([...(um.id_merges ?? []), ...(um.late_id_merges ?? [])].map((x) => x.from));
  const keys = new Set();
  for (const e of loadRegistry().values()) if (!gone.has(e.entity_id)) keys.add(`entity:${e.entity_id}`);
  for (const e of readJsonIfExists(path.join(GRAPH_DATA_DIR, 'pass2', 'entities.json'))?.entities ?? []) if (!gone.has(e.entity_id)) keys.add(`entity:${e.entity_id}`);
  for (const x of readJsonIfExists(path.join(GRAPH_DATA_DIR, 'pass2', 'terms.json'))?.terms ?? []) keys.add(`term:${x.term_key}`);
  return { keys, gone };
};

/** 예외 목록(reflect/check_exceptions.json): { entries: [{ code, link_ids, note }] }. 같은 코드·같은 기록 묶음이면 오류를 경고로 돌린다 */
const exceptionsOfEntries = (entries) => {
  const m = new Map();
  for (const e of entries ?? []) m.set(`${e.code}|${[...e.link_ids].sort().join(',')}`, e);
  return m;
};
const exceptionsOf = (file) => exceptionsOfEntries(readJsonIfExists(file)?.entries ?? []);

/** exceptionEntries: 예외 항목 배열을 바로 준다(증분 반영이 본 실행 예외 + 증분 예외를 합쳐 넘긴다). 주면 exceptionsFile보다 앞선다 */
export const checkStates = (res, { exceptionsFile = null, exceptionEntries = null, mechanicalRound = null } = {}) => {
  const { states, ctx, origOf, overrides } = res;
  const { store } = ctx;
  const { timeline } = loadInputs();
  const { keys: known, gone } = knownKeys();
  const exceptions = exceptionEntries ? exceptionsOfEntries(exceptionEntries) : exceptionsFile ? exceptionsOf(exceptionsFile) : new Map();
  const usedExceptions = new Set();
  const errors = [];
  const warnings = [];
  const add = (code, ids, msg, { warn = false } = {}) => {
    const k = `${code}|${[...ids].sort().join(',')}`;
    if (!warn && exceptions.has(k)) { usedExceptions.add(k); warnings.push({ code, link_ids: ids, msg, excepted: exceptions.get(k).note }); return; }
    (warn ? warnings : errors).push({ code, link_ids: ids, msg });
  };
  const overridden = new Set(overrides.map((e) => e.link_id));
  const liveStates = [...states.values()].filter(live);

  // ---- 형식 ----
  const quoteOk = (st, e, where) => {
    const lines = store.lines(e?.scene_id);
    if (!lines) return add('QUOTE', [st.link_id], `${where}: 등록 장면이 아니다 ${e?.scene_id}`);
    const bad = checkQuote(lines, e.line_start, e.line_end, e.quote);
    if (bad) add('QUOTE', [st.link_id], `${where} ${e.scene_id} L${e.line_start}-${e.line_end}: ${bad}`);
  };
  const refOk = (st, ref, where) => {
    const k = refKey(ref);
    if (k.startsWith('item:') || k.startsWith('lines:') || k.startsWith('surface:')) return;
    if (k.startsWith('entity:') && gone.has(k.slice(7))) return add('REF_MERGED', [st.link_id], `${where}: 합쳐져 사라진 키 ${k}`);
    if (k === 'entity:null') return add('REF_UNREGISTERED', [st.link_id], `${where}: 미등록 대상 '${ref.name}'(entity_id 없음, Pass 4에서 만들 후보)`, { warn: true });
    if (!known.has(k)) add('REF_UNKNOWN', [st.link_id], `${where}: 등록부에 없는 키 ${k}`);
  };
  for (const st of liveStates) {
    const r = st.record;
    const id = st.link_id;
    const sup = r.supporting_evidence ?? [];
    if (!sup.length) add('NO_EVIDENCE', [id], '지지 근거가 없다');
    sup.forEach((e, i) => quoteOk(st, e, `supporting_evidence[${i}]`));
    (r.contradicting_evidence ?? []).forEach((e, i) => quoteOk(st, e, `contradicting_evidence[${i}]`));
    for (const [side, refs] of [['subject', r.subject], ['target', r.target], ['claimants', r.claimants]]) (refs ?? []).forEach((ref, i) => refOk(st, ref, `${side}[${i}]`));
    if (st.kind === 'D') {
      if (!Array.isArray(r.subject) || r.subject.length !== 1 || !Array.isArray(r.target) || r.target.length !== 1) add('FORMAT', [id], 'subject·target은 참조 하나짜리 배열이다');
      if (typeof r.bidirectional !== 'boolean') add('FORMAT', [id], 'bidirectional은 true | false다');
      for (const [k, set] of [['relation_type', RELATION_TYPES], ['epistemic_status', EPISTEMIC], ['context_scope', CONTEXT_SCOPES], ['temporal_anchor', TEMPORAL_ANCHORS], ['progression', PROGRESSIONS], ['order_basis', ORDER_BASES], ['confidence', D_CONFIDENCE]]) {
        if (!set.has(r[k])) add('ENUM', [id], `${k} 값 ${JSON.stringify(r[k])}`);
      }
      const cl = r.claimants ?? [];
      if (r.epistemic_status === 'claimed' && !cl.length) add('CLAIMANT', [id], 'claimed인데 claimants가 비었다');
      if (r.epistemic_status === 'established' && cl.length) add('CLAIMANT', [id], 'established인데 claimants가 있다');
      if (r.anchor != null) {
        if (!ANCHOR_KINDS.has(r.anchor.kind)) add('ENUM', [id], `anchor.kind 값 ${JSON.stringify(r.anchor.kind)}`);
        if (!r.anchor.evidence?.length) add('ANCHOR', [id], 'anchor에 원문 인용이 없다');
        (r.anchor.evidence ?? []).forEach((e, i) => quoteOk(st, e, `anchor.evidence[${i}]`));
        if (r.anchor.kind === 'timeline' && !store.has(r.anchor.scene_id)) add('ANCHOR', [id], 'timeline anchor의 scene_id가 등록 장면이 아니다');
      }
    } else if (st.kind === 'C') {
      if (!C_VERDICTS.has(r.verdict)) add('ENUM', [id], `C verdict 값 ${JSON.stringify(r.verdict)}`);
      if (!D_CONFIDENCE.has(r.confidence)) add('ENUM', [id], `confidence 값 ${JSON.stringify(r.confidence)}`);
      if (!/질문:/.test(r.rationale ?? '') || !/답(\((판단 )?보류\))?:/.test(r.rationale ?? '') || !/근거:/.test(r.rationale ?? '')) add('RATIONALE_FORM', [id], 'C rationale은 질문:·답:·근거:를 갖는다');
    } else if (st.kind === 'B') {
      if (!B_LINK_TYPES.has(r.link_type)) add('ENUM', [id], `B link_type 값 ${JSON.stringify(r.link_type)}`);
      if (!B_VERDICTS.has(r.verdict)) add('ENUM', [id], `B verdict 값 ${JSON.stringify(r.verdict)}`);
      if (!D_CONFIDENCE.has(r.confidence)) add('ENUM', [id], `confidence 값 ${JSON.stringify(r.confidence)}`);
    }
  }

  // ---- 빠짐·겹침 ----
  // 설계 U1: C '다른 대상'(비간선 기각)·B '군중·엑스트라'는 Pass 3 밖이다(그대로 넘긴다)
  const outOfScope = (kind, r) => (kind === 'C' && r.verdict === '다른 대상') || (kind === 'B' && r.verdict === '군중·엑스트라');
  for (const kind of ['D', 'C', 'B']) for (const [id, orig] of ctx.origByKind[kind]) {
    const st = states.get(id);
    if (!st && (outOfScope(kind, orig) || incrementPending(orig))) continue;
    if (!st) add('MISSING', [id], `Pass 2 ${kind} 기록이 반영 상태에 없다`);
    else if (st.kind !== kind) add('MISSING', [id], `종류가 ${kind}가 아니라 ${st.kind}다`);
  }
  for (const st of states.values()) {
    if (st.verdict === 'UNDECIDED') add('UNDECIDED', [st.link_id], '판단 불가가 남았다(사용자 결정을 덮어쓰기에)');
    if (/__s\d+$/.test(st.link_id)) {
      if (!st.split_from || !states.has(st.split_from)) add('SPLIT_PARENT', [st.link_id], `나눈 기록의 부모 ${st.split_from}가 없다`);
      if (live(st) && st.status === 'split_pending') add('SPLIT_PENDING', [st.link_id], '나눈 새 기록이 1:1 판정을 받지 않았다');
    } else if (!ctx.origByKind[st.kind]?.has(st.link_id)) add('MISSING', [st.link_id], 'Pass 2에 없는 기록 ID다(나눈 기록도 아님)');
  }

  // ---- 사슬(D) ----
  const timelineOf = (rec) => {
    const own = [...(rec.supporting_evidence ?? []), ...(rec.anchor?.evidence ?? [])].map((e) => timeline.get(e.scene_id)?.history_order).filter((x) => x != null);
    const a = rec.anchor?.kind === 'timeline' ? timeline.get(rec.anchor.scene_id)?.history_order : null;
    return a ?? (own.length ? Math.min(...own) : null);
  };
  const titleOf = (rec) => new Set((rec.supporting_evidence ?? []).map((e) => store.meta(e.scene_id)?.title_id).filter(Boolean));
  const firstIdx = (rec, title) => Math.min(...(rec.supporting_evidence ?? []).filter((e) => store.meta(e.scene_id)?.title_id === title).map((e) => store.meta(e.scene_id).index_in_title));
  const pointedBy = new Map();
  for (const st of liveStates) if (st.kind === 'D') for (const p of st.record.prev_link_ids ?? []) { if (!pointedBy.has(p)) pointedBy.set(p, []); pointedBy.get(p).push(st.link_id); }
  for (const st of liveStates) {
    if (st.kind !== 'D') continue;
    const r = st.record;
    const id = st.link_id;
    const prev = r.prev_link_ids ?? [];
    if (CHAINED.has(r.progression) && !prev.length) add('CHAIN_FORM', [id], `${r.progression}인데 앞 기록이 없다`);
    if (['initial', 'standalone'].includes(r.progression) && prev.length) add('CHAIN_FORM', [id], `${r.progression}인데 앞 기록이 있다`);
    if (!prev.length && r.order_basis !== 'not_applicable') add('CHAIN_FORM', [id], `앞 기록이 없는데 order_basis가 ${r.order_basis}다`);
    if (prev.length && r.order_basis === 'not_applicable') add('CHAIN_FORM', [id], '앞 기록이 있는데 order_basis가 not_applicable이다');
    if (r.progression === 'changes_from' && !['script', 'official_timeline'].includes(r.order_basis)) add('CHAIN_FORM', [id], `changes_from인데 order_basis가 ${r.order_basis}다`);
    if (r.progression === 'standalone' && pointedBy.has(id)) add('CHAIN_FORM', [id, ...pointedBy.get(id)], '뒤 기록이 가리키는데 standalone이다(규칙 3.4)');
    for (const pid of prev) {
      const p = states.get(pid);
      if (pid === id) { add('CHAIN_SELF', [id], '자기 자신을 가리킨다'); continue; }
      if (!p) { add('CHAIN_MISSING', [id], `없는 기록 ${pid}를 가리킨다`); continue; }
      if (!live(p)) { add('CHAIN_RETRACTED', [id, pid], `철회 기록 ${pid}를 가리킨다`); continue; }
      if (p.kind !== 'D' || p.record.pair_key !== r.pair_key) { add('CHAIN_PAIR', [id, pid], `다른 쌍 ${pid}(${p.record.pair_key})를 가리킨다`); continue; }
      if (r.order_basis === 'official_timeline') {
        const a = timelineOf(p.record);
        const b = timelineOf(r);
        if (a == null || b == null) add('CHAIN_ORDER', [id, pid], `official_timeline인데 연표 번호가 없다(앞 ${a}, 이 기록 ${b})`, { warn: true });
        else if (a > b) add('CHAIN_ORDER', [id, pid], `앞 기록 연표 ${a}가 이 기록 ${b}보다 뒤다`);
      } else if (r.order_basis === 'script') {
        const shared = [...titleOf(r)].filter((t) => titleOf(p.record).has(t));
        if (!shared.length) add('CHAIN_ORDER', [id, pid], 'script로 이었는데 같은 이야기 근거가 없다', { warn: true });
        else if (shared.every((t) => firstIdx(p.record, t) > firstIdx(r, t)) && r.temporal_anchor === p.record.temporal_anchor) add('CHAIN_ORDER', [id, pid], '앞 기록의 장면이 이 기록 장면보다 뒤다(같은 시점 칸)', { warn: true });
      }
    }
  }
  // 고리
  {
    const color = new Map();
    const visit = (id, stack) => {
      color.set(id, 1);
      for (const pid of states.get(id)?.record.prev_link_ids ?? []) {
        if (!live(states.get(pid))) continue;
        if (color.get(pid) === 1) add('CHAIN_CYCLE', [...stack, pid].slice(stack.indexOf(pid)), '사슬에 고리가 있다');
        else if (!color.has(pid)) visit(pid, [...stack, pid]);
      }
      color.set(id, 2);
    };
    for (const st of liveStates) if (st.kind === 'D' && !color.has(st.link_id)) visit(st.link_id, [st.link_id]);
  }

  // ---- 근거 ----
  const byPairType = new Map();
  for (const st of liveStates) if (st.kind === 'D') {
    const k = `${st.record.pair_key}|${st.record.relation_type}`;
    if (!byPairType.has(k)) byPairType.set(k, []);
    byPairType.get(k).push(st);
  }
  for (const group of byPairType.values()) for (let i = 0; i < group.length; i++) for (let j = i + 1; j < group.length; j++) {
    const a = group[i];
    const b = group[j];
    const ka = new Set((a.record.supporting_evidence ?? []).map(rangeKey));
    const same = (b.record.supporting_evidence ?? []).map(rangeKey).filter((k) => ka.has(k));
    if (!same.length) continue;
    const ra = a.record;
    const rb = b.record;
    // 다른 방향·다른 주장자·다른 맥락·다른 시점은 나눔이 정상일 수 있다(결정 1·27·30) → 경고
    const sameShape = refKey(ra.subject?.[0]) === refKey(rb.subject?.[0]) && ra.epistemic_status === rb.epistemic_status && ra.context_scope === rb.context_scope && ra.bidirectional === rb.bidirectional
      && JSON.stringify((ra.claimants ?? []).map(refKey).sort()) === JSON.stringify((rb.claimants ?? []).map(refKey).sort());
    // 한 기록의 지지 근거가 모두 다른 기록 안에 들면 같은 상태를 둘로 둔 것일 수 있다(되살림 잔재 등) → 오류. 그 밖의 공유(장면 표지·대상 확인 줄)는 경고
    const inside = (x, y) => (x.supporting_evidence ?? []).every((e) => (y.supporting_evidence ?? []).some((f) => contains(f, e)));
    const subset = inside(ra, rb) || inside(rb, ra);
    // 서로 사슬로 바로 이어진 두 기록은 판정자가 다른 상태(바뀜·회고 → 지금)로 정한 것이다. 한 줄에 두 시점이 함께 든 경우라 경고(12-10)
    const chained = (ra.prev_link_ids ?? []).includes(b.link_id) || (rb.prev_link_ids ?? []).includes(a.link_id);
    const dup = sameShape && subset && !chained;
    add(dup ? 'SAME_STATE_DUP' : 'SHARED_EVIDENCE', [a.link_id, b.link_id], `같은 쌍·종류가 같은 지지 줄 ${same.join(', ')}을 함께 갖는다${sameShape ? '(방향·사실 여부·주장자·맥락까지 같음)' : ''}${subset ? ', 한쪽 근거가 다른 쪽 안에 다 든다' : ''}${chained && sameShape && subset ? ', 사슬로 이어진 두 상태' : ''}`, { warn: !dup });
  }
  for (const st of states.values()) {
    if (st.kind !== 'D' || st.verdict !== 'RETRACT' || !(st.issues ?? []).some((is) => is.code === 'SAME_STATE_SPLIT')) continue;
    const others = liveStates.filter((o) => o.kind === 'D' && o.record.pair_key === st.record.pair_key);
    const lost = (st.record.supporting_evidence ?? []).filter((e) => !others.some((o) => (o.record.supporting_evidence ?? []).some((x) => contains(x, e) || (x.scene_id === e.scene_id && x.line_start <= e.line_end && e.line_start <= x.line_end))));
    if (lost.length) add('SPLIT_LINES_LOST', [st.link_id], `같은 상태 분할 철회인데 살아 있는 같은 쌍 기록에 없는 줄: ${lost.map(rangeKey).join(', ')}`, { warn: true });
  }

  // ---- 칸 값 ----
  for (const st of liveStates) {
    const r = st.record;
    const id = st.link_id;
    const orig = origOf(st);
    const conf = r.confidence;
    if (st.evidence_tier === 'AMBIGUOUS' && conf === '유력한 해석') add('TIER_CONF', [id], 'AMBIGUOUS인데 유력한 해석');
    if (st.evidence_tier === 'EXTRACTED' && conf !== '유력한 해석' && !st.upgrade_flags?.some((f) => f.code === 'CONFIDENCE_TOO_LOW') && st.branch_only_reveal !== true) add('TIER_CONF', [id], `EXTRACTED인데 ${conf}`);
    if (orig && !overridden.has(id)) {
      if (CONF_RANK[conf] < CONF_RANK[orig.confidence]) add('UPGRADE', [id], `확신도가 Pass 2(${orig.confidence})보다 올랐다(${conf})`);
      if (st.kind === 'D' && r.epistemic_status === 'established' && orig.epistemic_status === 'claimed') add('UPGRADE', [id], 'Pass 2 claimed가 established로 올랐다');
    }
    if (st.kind === 'D') {
      const S = refKey(r.subject?.[0]);
      const T = refKey(r.target?.[0]);
      if (S === T && r.relation_type !== 'identity_or_naming') add('SELF_LOOP', [id], `자기 고리인데 ${r.relation_type}다`, { warn: true });
      if (r.epistemic_status === 'claimed' && r.bidirectional === true) {
        const cl = new Set((r.claimants ?? []).map(refKey));
        // 결정 30: 끝점 한쪽만 말했으면 단방향. 인물 두 끝점을 제3자가 말한 쌍방은 정상(규칙 3.4).
        // 끝점이 단체·장소면 일원의 말은 그 단체 한쪽 주장이라(12-10 사용자) 기계로 못 가려 경고로 남긴다
        const chars = [r.subject?.[0], r.target?.[0]].every((x) => x?.entity_type === 'character');
        const oneEnd = (cl.has(S) || cl.has(T)) && !(cl.has(S) && cl.has(T));
        if (oneEnd || !chars) add('BIDIR_CLAIMANTS', [id], oneEnd ? '쌍방 claimed인데 claimants에 끝점 한쪽만 있다(결정 30: 상대 확인이 근거에 없으면 단방향)' : '쌍방 claimed인데 끝점이 인물이 아니다(단체 일원의 말은 그 단체 한쪽 주장, 12-10)', { warn: true });
      }
    }
  }

  // ---- rationale ----
  const retractedIds = new Set([...states.values()].filter((s) => s.verdict === 'RETRACT').map((s) => s.link_id));
  const allIds = new Map([...states.keys()].map((k) => [k, true]));
  for (const st of liveStates) {
    const t = String(st.record.rationale ?? '');
    if (!t.trim()) { add('RATIONALE_EMPTY', [st.link_id], 'rationale이 없다'); continue; }
    const named = [...new Set(t.match(LINK_ID_RE) ?? [])];
    for (const x of named) if (retractedIds.has(x)) add('RATIONALE_RETRACTED_ID', [st.link_id, x], `rationale이 철회 기록 ${x}를 말한다`);
    const ranges = [...(st.record.supporting_evidence ?? []), ...(st.record.contradicting_evidence ?? []), ...(st.record.anchor?.evidence ?? [])].map((e) => [e.scene_id, e.line_start, e.line_end]);
    const rc = checkRationale(t, { kind: st.kind, store, origById: allIds, evidenceRanges: ranges });
    for (const e of rc.errors) add('RATIONALE', [st.link_id], e, { warn: /길이/.test(e) });
    for (const w of rc.warnings) add('RATIONALE_RANGE', [st.link_id], w, { warn: true });
  }

  // ---- 고정점 ----
  if (mechanicalRound) {
    const before = new Map([...states.values()].map((s) => [s.link_id, JSON.stringify({ v: s.verdict, r: s.record, t: s.evidence_tier })]));
    mechanicalRound(states);
    for (const s of states.values()) if (before.get(s.link_id) !== JSON.stringify({ v: s.verdict, r: s.record, t: s.evidence_tier })) add('NOT_FIXED_POINT', [s.link_id], '기계 정리를 한 번 더 돌리니 바뀐다');
  }

  const unusedExceptions = [...exceptions.keys()].filter((k) => !usedExceptions.has(k));
  return { errors, warnings, unusedExceptions };
};

const tally = (list) => list.reduce((m, x) => ((m[x.code] = (m[x.code] ?? 0) + 1), m), {});

export const checkReportMarkdown = ({ errors, warnings, unusedExceptions }, at) => {
  const tbl = (obj) => Object.entries(obj).sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${k} | ${v} |`).join('\n');
  return [
    `# Pass 3 반영 마지막 검사 (${at})`, '',
    `결과: ${errors.length ? `**실패** — 오류 ${errors.length}` : '**통과**'} · 경고 ${warnings.length} · 쓰지 않은 예외 ${unusedExceptions.length}`, '',
    '## 오류', '', '| 코드 | 수 |', '|---|---|', tbl(tally(errors)), '',
    ...errors.map((e) => `- [${e.code}] ${e.link_ids.join(', ')} — ${e.msg}`), '',
    '## 경고', '', '| 코드 | 수 |', '|---|---|', tbl(tally(warnings)), '',
    ...warnings.map((e) => `- [${e.code}] ${e.link_ids.join(', ')} — ${e.msg}${e.excepted ? ` (예외: ${e.excepted})` : ''}`), '',
    ...(unusedExceptions.length ? ['## 쓰지 않은 예외', '', ...unusedExceptions.map((k) => `- ${k}`), ''] : []),
  ].join('\n');
};
