// Pass 3 반영 도구: 뒤처리 판정(P3F) 대상 모으기(설계 6절)
// 덮어쓰기 1단계·기계 정리 1회차 뒤 상태(④)에서
// - 기계 정리 대기열
// - 노트에서 손으로 옮긴 항목(reflect/followups_manual.json)
// - 결정이 시킨 전수 훑기(아래 scan*)
// 를 모아 reflect/followups.json을 만든다. 판정이 이미 정해진 것은 overrides.json이 맡는다.
import { refKey } from './pass3.mjs';

const rangeKey = (e) => `${e.scene_id}:${e.line_start}-${e.line_end}`;
const live = (st) => st && st.verdict !== 'RETRACT' && st.verdict !== 'UNDECIDED';
const codesOf = (st) => new Set((st.issues ?? []).map((i) => i.code));
const scenesOf = (rec) => new Set((rec.supporting_evidence ?? []).map((e) => e.scene_id));
const speakerOf = (line) => {
  const m = /^\s*([^:[\]]{1,30}):\s/.exec(line ?? '');
  return m ? m[1].trim() : null;
};

/**
 * 장면 줄마다 갈래 안인지: 선택지가 둘 이상인 블록([CHOICE_START]~[CHOICE_END]) 안이면 true.
 * 선택지가 하나뿐인 블록은 고를 게 없어 모든 플레이어가 보므로 갈래가 아니다(12-10).
 * 바깥 블록이 갈래면 그 안의 한 선택지 블록 줄도 갈래 안이다.
 */
export const choiceMaskOf = (lines) => {
  const mask = new Array(lines.length).fill(false);
  const stack = [];
  const blocks = [];
  for (let i = 1; i < lines.length; i++) {
    const s = String(lines[i] ?? '').trim();
    if (s.startsWith('[CHOICE_START]')) { stack.push({ start: i, options: 0 }); continue; }
    if (s.startsWith('[OPTION TEXT') && stack.length) { stack[stack.length - 1].options += 1; continue; }
    if (s.startsWith('[CHOICE_END]') && stack.length) { const b = stack.pop(); blocks.push({ ...b, end: i }); }
  }
  for (const b of stack) blocks.push({ ...b, end: lines.length - 1 });
  for (const b of blocks) if (b.options >= 2) for (let i = b.start; i <= b.end; i++) mask[i] = true;
  return mask;
};

const FA_SCENE = /^fading_affection_/;
const MARIAN_DIALOG = /^marian_dialog_(0\d|1[01])$/;
const STAFF_RE = /직원|근무|일하|일한|일을 하|아르바이트|알바|매니저|점장|사장|인턴|고용|게임 마스터|공연|바리스타|메이드|종업원|웨이터|웨이트리스|바텐더|요원|출근|채용|면접/;
const MEMORY_RE = /기억|회차|루프|반복|이전 회|앞선 회|되풀이/;

/**
 * 결정별 전수 훑기. 반환: [{kind, link_ids, note, source}]
 * exclude: 덮어쓰기·노트로 이미 다루는 기록
 */
export const scanDecisions = ({ states, origOf, store, exclude }) => {
  const out = [];
  const push = (kind, ids, note, source) => { if (!ids.some((id) => exclude.has(id))) out.push({ kind, link_ids: ids, note, source }); };
  const all = [...states.values()];
  const linesCache = new Map();
  const linesOf = (sid) => { if (!linesCache.has(sid)) linesCache.set(sid, store.lines(sid) ?? []); return linesCache.get(sid); };
  const maskCache = new Map();
  const maskOf = (sid) => { if (!maskCache.has(sid)) maskCache.set(sid, choiceMaskOf(linesOf(sid))); return maskCache.get(sid); };
  const byPair = new Map();
  for (const st of all) if (st.kind === 'D') { if (!byPair.has(st.record.pair_key)) byPair.set(st.record.pair_key, []); byPair.get(st.record.pair_key).push(st); }

  for (const st of all) {
    const r = st.record;
    const o = origOf(st);
    const codes = codesOf(st);
    // 결정 22: GPT 합침이 관계 종류만 틀렸다며 통째로 철회
    if (st.kind === 'D' && st.verdict === 'RETRACT' && st.layer === 'GPT' && codes.has('WRONG_RELATION_TYPE')
      && (st.issues ?? []).every((i) => i.code === 'WRONG_RELATION_TYPE' || i.field === 'rationale')) {
      push('d22_type_only_retract', [st.link_id], `GPT가 관계 종류만 틀렸다며 철회(${o.relation_type}) → 종류만 고쳐 살릴지`, '결정 22');
    }
    if (!live(st)) {
      // 결정 1: 제안(claimed)·수락(established)을 SAME_STATE_SPLIT로 철회
      if (st.kind === 'D' && st.verdict === 'RETRACT' && codes.has('SAME_STATE_SPLIT')) {
        // 제안→수락 모양: 지위가 다른 같은 종류 기록이 원래 이 기록을 앞 기록으로 가리켰거나, 이 기록이 그 기록을 가리켰다
        const sib = o.epistemic_status !== 'claimed' ? [] : (byPair.get(r.pair_key) ?? []).filter((x) => x !== st && live(x) && x.record.relation_type === r.relation_type
          && x.record.epistemic_status === 'established' && (origOf(x).prev_link_ids ?? []).includes(st.link_id));
        if (sib.length) push('d1_offer_accept_split', [st.link_id, ...sib.map((x) => x.link_id)], 'claimed 기록을 뒤 established 기록이 앞 기록으로 가리켰는데 같은 상태 분할로 철회 → 제안/수락 나눔이면 되살림(결정 1)', '결정 1');
      }
      // 결정 2: 장소 끝점이라서 철회
      if (st.kind === 'D' && st.verdict === 'RETRACT' && (r.target ?? []).some((x) => x.entity_type === 'location') && (codes.has('WRONG_RELATION_TYPE') || codes.has('WRONG_TARGET'))) {
        push('d2_location', [st.link_id], `장소 끝점 ${o.relation_type} 철회(${[...codes].join(',')}) → 결정 2 기준(출신·거주=lore, 일원 말=affiliation)`, '결정 2');
      }
      continue;
    }
    // 결정 2: 장소 끝점인데 Pass 3가 lore → affiliation
    if (st.kind === 'D' && (r.target ?? []).some((x) => x.entity_type === 'location') && o.relation_type === 'lore_or_management' && r.relation_type === 'affiliation' && !st.overrides?.length) {
      push('d2_location', [st.link_id], 'Pass 3가 장소 끝점 lore → affiliation으로 고침 → 원문에 일원이라는 말이 있는지(결정 2)', '결정 2');
    }
    // 결정 28: 업소·회사 장소 노드 lore 기록 중 직원 신호
    if (st.kind === 'D' && r.relation_type === 'lore_or_management' && (r.target ?? []).some((x) => x.entity_type === 'location') && STAFF_RE.test(r.rationale ?? '')) {
      push('d28_staff', [st.link_id], '장소 끝점 lore인데 rationale에 직원·근무 신호 → 상시 직원이면 affiliation(결정 28)', '결정 28');
    }
    // 결정 30: bidirectional true + claimed, 상대 확인 줄이 근거에 있는데 claimants에 없음
    if (st.kind === 'D' && r.bidirectional === true && r.epistemic_status === 'claimed') {
      const cl = new Set((r.claimants ?? []).map(refKey));
      const others = [...(r.subject ?? []), ...(r.target ?? [])].filter((x) => x.ref === 'entity' && !cl.has(refKey(x)));
      const spoke = others.filter((x) => (r.supporting_evidence ?? []).some((e) => linesOf(e.scene_id).slice(e.line_start, e.line_end + 1).some((l) => speakerOf(l) === x.name)));
      if (spoke.length) push('d30_confirmer', [st.link_id], `쌍방 claimed, 근거에 ${spoke.map((x) => x.name).join("·")}의 말이 있는데 claimants에 없음 → 확인한 사람이면 넣기(결정 30)`, '결정 30');
    }
    // 결정 26: 연표 없는 이야기끼리 script로 이음
    if (st.kind === 'D' && r.order_basis === 'script' && (r.prev_link_ids ?? []).length) {
      const noTl = (rec) => !(rec.timeline_info ?? []).some((x) => x.history_order != null);
      const titles = (rec) => new Set((rec.supporting_evidence ?? []).map((e) => store.meta(e.scene_id)?.title_id));
      for (const pid of r.prev_link_ids) {
        const p = states.get(pid);
        if (!p) continue;
        const ta = titles(r);
        const tb = titles(p.record);
        const shared = [...ta].some((x) => tb.has(x));
        if (!shared && noTl(r) && noTl(p.record)) push('d26_order_basis', [st.link_id, pid], '연표 번호 없는 다른 이야기를 script로 이음 → 원문상 처음 만남·결성·배속 같은 시작이 아니면 unknown(결정 26)', '결정 26');
      }
    }
    // 결정 34: 장면 제목(sub_title)을 근거로 기댐
    {
      const subs = [...scenesOf(r)].map((s) => store.meta(s)?.sub_title).filter((x) => x && x.length >= 2 && !/^\d+$/.test(x));
      const rat = String(r.rationale ?? '');
      const inText = (x) => [...scenesOf(r)].some((s) => linesOf(s).some((l) => String(l ?? '').includes(x)));
      const hit = subs.find((x) => !inText(x) && [`'${x}'`, `"${x}"`, `‘${x}’`, `“${x}”`, `[${x}]`].some((q) => rat.includes(q)) || (rat.includes('제목') && rat.includes(x)));
      const onlyMarker = (r.supporting_evidence ?? []).length && (r.supporting_evidence ?? []).every((e) => linesOf(e.scene_id).slice(e.line_start, e.line_end + 1).every((l) => /^\s*\[[A-Z_ ]+\]\s*$/.test(l ?? '')));
      if (hit || onlyMarker) push('d34_scene_title', [st.link_id], hit ? `rationale이 장면 제목 '${hit}'에 기댐 → 근거 줄로 치지 않고 추론으로만(결정 34)` : '지지 근거가 장면 표지 줄뿐', '결정 34');
    }
    // 결정 47: C 공개 줄이 선택지 블록 안에만
    if (st.kind === 'C' && r.confidence !== '가능성' && r.confidence !== '판단 보류') {
      const revealSide = r.roles?.reveal === 'subject' ? r.subject : r.target;
      const revealScenes = new Set((revealSide ?? []).map((x) => (x.ref === 'lines' ? x.scene_id : x.ref === 'item' ? x.item_id.split('__')[0] : null)).filter(Boolean));
      const rev = (r.supporting_evidence ?? []).filter((e) => revealScenes.has(e.scene_id));
      if (rev.length) {
        const inside = rev.every((e) => { const m = maskOf(e.scene_id); for (let i = e.line_start; i <= e.line_end; i++) if (!m[i]) return false; return true; });
        if (inside) push('d47_branch_reveal', [st.link_id], `공개 쪽 근거(${rev.map(rangeKey).join(', ')})가 선택지 블록 안에만 → 다른 갈래에 같은 내용 없으면 가능성 + 갈래 명시(결정 44·47)`, '결정 47');
      }
    }
    // 결정 37: FA 지휘관 회차 기억 전제를 Pass 3가 낮춤
    if (st.kind === 'C' && (r.supporting_evidence ?? []).some((e) => FA_SCENE.test(e.scene_id)) && r.confidence === '가능성' && o.confidence === '유력한 해석' && MEMORY_RE.test(`${o.rationale ?? ''} ${r.rationale ?? ''}`)) {
      push('d37_fa_memory', [st.link_id], 'FADING AFFECTION 회차 기억 전제인데 Pass 3가 가능성으로 낮춤 → 기억 전제 때문이면 Pass 2 값(유력한 해석)으로(결정 37)', '결정 37');
    }
    // 결정 41: 필드 대화를 근거로 쓰는 마리안 기록
    if ((r.supporting_evidence ?? []).some((e) => MARIAN_DIALOG.test(e.scene_id)) && [...(r.subject ?? []), ...(r.target ?? [])].some((x) => x.entity_id === 'char_마리안')) {
      push('d41_marian_body', [st.link_id], 'marian_dialog 필드 대화 근거 + 마리안 끝점 → 본인(마리안)인지 이름 없는 다른 몸체(부류 마리아-n(복제 몸체))인지', '결정 41');
    }
    // 결정 42: 묶은 이야기 근거를 ORDER_BASIS_UNSUPPORTED로 뺌
    if (st.kind === 'D' && codes.has('ORDER_BASIS_UNSUPPORTED')) {
      const now = new Set((r.supporting_evidence ?? []).map((e) => e.scene_id));
      const dropped = (o.supporting_evidence ?? []).filter((e) => !now.has(e.scene_id));
      if (dropped.length) push('d42_split', [st.link_id], `뺀 근거 ${dropped.map(rangeKey).join(', ')} → 이야기별 새 기록(standalone, unknown)으로 나눔(결정 42)`, '결정 42');
    }
  }
  return out;
};

/** 회상 구간 일괄 점검(P3J3__023): 표지 줄 script anchor가 있는 기록과 같은 장면 근거를 쓰는데 past_before_scene인 기록 */
export const scanFlashback = ({ states, exclude }) => {
  const out = [];
  const shown = new Map();
  for (const st of states.values()) {
    if (!live(st) || st.kind !== 'D') continue;
    const r = st.record;
    if (r.temporal_anchor === 'scene_present' && r.anchor?.kind === 'script') for (const e of r.anchor.evidence ?? []) {
      if (!shown.has(e.scene_id)) shown.set(e.scene_id, []);
      shown.get(e.scene_id).push({ st, marker: e.line_start });
    }
  }
  for (const st of states.values()) {
    if (!live(st) || st.kind !== 'D' || st.record.temporal_anchor !== 'past_before_scene' || exclude.has(st.link_id)) continue;
    const hits = [];
    for (const e of st.record.supporting_evidence ?? []) for (const s of shown.get(e.scene_id) ?? []) {
      if (s.st === st) continue;
      // 표지 줄 뒤(회상 구간)의 같은 줄을 함께 쓸 때만
      if (e.line_end < s.marker) continue;
      const lo = Math.max(e.line_start, s.marker);
      if ((s.st.record.supporting_evidence ?? []).some((f) => f.scene_id === e.scene_id && f.line_start >= s.marker && f.line_start <= e.line_end && lo <= f.line_end) && !hits.includes(s.st.link_id)) hits.push(s.st.link_id);
    }
    if (hits.length) out.push({ kind: 'flashback_scan', link_ids: [st.link_id, ...hits.slice(0, 3)], note: `같은 줄을 쓰는 ${hits.slice(0, 3).join('·')}는 보여 주는 회상(scene_present+표지 줄)인데 이 기록은 past_before_scene → 결정 35·36·43 기준으로 맞추기`, source: 'P3J3__023 회상 일괄' });
  }
  return out;
};

/** 같은 기록을 건드리는 항목끼리 한 과제로 묶는다(묶음 만들 때 한 판정자가 함께 보도록) */
export const mergeTasks = (items) => {
  const parent = items.map((_, i) => i);
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  const owner = new Map();
  items.forEach((it, i) => {
    for (const id of it.link_ids) {
      if (owner.has(id)) parent[find(i)] = find(owner.get(id));
      else owner.set(id, i);
    }
  });
  const groups = new Map();
  items.forEach((it, i) => { const r = find(i); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(it); });
  return [...groups.values()].map((its, n) => ({
    task_id: `T${String(n + 1).padStart(4, '0')}`,
    link_ids: [...new Set(its.flatMap((x) => x.link_ids))],
    items: its.map((x) => ({ id: x.id, kind: x.kind, note: x.note, source: x.source, link_ids: x.link_ids })),
  }));
};

/** 1회차 P3F 대상 모으기. res = pipeline(run, { until: 'p3f1' }) */
export const collectRound1 = ({ res, manual }) => {
  const { states, origOf, overrides, queue1, ctx } = res;
  const stage2Rationale = new Set(overrides.filter((e) => e.stage === 2 && e.rationale_new).map((e) => e.link_id));
  const decided = new Set(overrides.filter((e) => e.op === 'decide').map((e) => e.link_id));
  const exclude = new Set(overrides.map((e) => e.link_id));
  const items = [];
  let qn = 0;
  for (const q of queue1) {
    if (q.kind === 'undecided_user' && q.link_ids.every((id) => decided.has(id))) continue;
    if (q.kind === 'rationale_stale' && q.link_ids.every((id) => stage2Rationale.has(id))) continue;
    items.push({ id: `Q${String(++qn).padStart(3, '0')}`, kind: `queue_${q.kind}`, link_ids: q.link_ids, note: q.note, source: '기계 정리 대기열' });
  }
  for (const m of manual?.items ?? []) {
    const missing = m.link_ids.filter((id) => !states.has(id));
    if (missing.length) throw new Error(`손 뒤처리 ${m.id}: 없는 기록 ${missing.join(', ')}`);
    items.push({ id: m.id, kind: `note_${m.kind}`, link_ids: m.link_ids, note: m.note, source: m.source });
  }
  let sn = 0;
  for (const x of [...scanDecisions({ states, origOf, store: ctx.store, exclude }), ...scanFlashback({ states, exclude })]) {
    items.push({ id: `S${String(++sn).padStart(3, '0')}`, ...x });
  }
  const withIds = items.filter((x) => x.link_ids.length);
  const lineOnly = items.filter((x) => !x.link_ids.length);
  const tasks = mergeTasks(withIds);
  for (const t of tasks) t.base_sha = Object.fromEntries(t.link_ids.map((id) => [id, states.get(id).p3f1_sha]));
  return { items, tasks, line_only: lineOnly };
};

/**
 * P3F n회차(n ≥ 2) 대상(설계 4절 ⑧·⑪): 앞 기계 정리의 새 대기열(나눈 새 기록 포함) + 손 과제(followups_manual_r<n>.json)
 * + 결정 훑기 중 앞 회차에 보내지 않은 기록에 새로 걸린 것. base_sha = p3f<n>_sha
 */
export const collectRoundN = ({ res, round, manual, sent }) => {
  const { states, origOf, overrides, ctx } = res;
  const queue = res[`queue${round}`] ?? [];
  const shaKey = `p3f${round}_sha`;
  const sentBefore = new Set(sent.flatMap((f) => (f?.tasks ?? []).flatMap((t) => t.link_ids)));
  const items = [];
  let qn = 0;
  for (const q of queue) items.push({ id: `Q${String(++qn).padStart(3, '0')}`, kind: `queue_${q.kind}`, link_ids: q.link_ids, note: q.note, source: `기계 정리 ${round}회차 대기열` });
  for (const m of manual?.items ?? []) {
    const missing = m.link_ids.filter((id) => !states.has(id));
    if (missing.length) throw new Error(`${round}회차 손 과제 ${m.id}: 없는 기록 ${missing.join(', ')}`);
    items.push({ id: m.id, kind: `note_${m.kind}`, link_ids: m.link_ids, note: m.note, source: m.source });
  }
  const exclude = new Set([...overrides.map((e) => e.link_id), ...sentBefore]);
  let sn = 0;
  for (const x of [...scanDecisions({ states, origOf, store: ctx.store, exclude }), ...scanFlashback({ states, exclude })]) {
    items.push({ id: `S${String(++sn).padStart(3, '0')}`, ...x });
  }
  const withIds = items.filter((x) => x.link_ids.length);
  const lineOnly = items.filter((x) => !x.link_ids.length);
  const tasks = mergeTasks(withIds);
  for (const t of tasks) t.base_sha = Object.fromEntries(t.link_ids.map((id) => [id, states.get(id)[shaKey]]));
  return { items, tasks, line_only: lineOnly };
};
