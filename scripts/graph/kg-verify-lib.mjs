// Pass 4 그래프 검증 1(지시서 docs/graphrag/GRAPH_RAG_PASS4_VERIFY1.md 4~6절)의 계산. 파일을 읽지 않는 순수 함수만 둔다
// - names: 등장·이름 사전·표면 대상을 서로 대조한다(N1~N4)
// - speakers: 게임 원본 대사 표의 화자(이름 키·그림 번호)와 그래프의 화자 연결을 대조한다(S1~S7)
// 자료를 고치지 않고 의심 목록만 낸다. 판정은 하지 않는다
import { createHash } from 'node:crypto';
import { variantKey } from './pass2-a2.mjs';
import { normalizeDialogueKey } from '../speakerSceneColors.mjs';

/** 어떤 목록에서도 근거로 쓰지 않는 그림 번호(999 그림 없음, 984 목소리만) */
export const NO_EVIDENCE_PORTRAITS = new Set(['999', '984']);
/** 추론으로 이은 화자(S6). resolved_by의 '+' 앞 값으로 본다 */
export const INFERRED_BY = new Set(['a2', 'b_identity', 'title_unique', 'scoped_alias']);
/** 이름 키·그림 번호를 맞추는 등장 */
export const SPEAKER_MODES = new Set(['present', 'remote']);
const REGISTERED_KINDS = new Set(['canonical', 'label', 'merged_label']);

export const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const uniqSorted = (xs) => [...new Set(xs)].filter((x) => x != null).sort(cmpStr);
const byBase = (by) => String(by ?? '').split('+')[0];
const addTo = (m, k, v) => { if (!m.has(k)) m.set(k, new Set()); m.get(k).add(v); return m.get(k); };
const getOr = (m, k, make) => { if (!m.has(k)) m.set(k, make()); return m.get(k); };
const cut = (s, n = 100) => (typeof s === 'string' && s.length > n ? s.slice(0, n) : s ?? null);
const isUnknownLabel = (s) => typeof s === 'string' && s.trim() === '???';

/** 안 바뀌는 항목 번호: 목록 종류와 항목을 정하는 칸들의 sha256 앞 10자 */
export const verifyId = (list, fields) => `V1${list}-${createHash('sha256').update(JSON.stringify([list, ...fields])).digest('hex').slice(0, 10)}`;

// ---------------------------------------------------------------------------
// 이름 사전

/**
 * names 행 → 색인. global: vk → Set(대상), scoped: `${vk}\0${이야기}` → Set(대상),
 * ofNode: 대상 → { global: Set(vk), titled: Map(이야기 → Set(vk)), registered: Set(vk) }, merged: 'entity:<옛 ID>' → 살아남은 대상
 */
export const nameIndex = (names) => {
  const global = new Map();
  const scoped = new Map();
  const ofNode = new Map();
  const merged = new Map();
  for (const r of names) {
    const vk = r.name_vk ?? variantKey(r.name ?? '');
    if (!vk) continue;
    const o = getOr(ofNode, r.node_key, () => ({ global: new Set(), titled: new Map(), registered: new Set() }));
    if (!r.scope_title) {
      addTo(global, vk, r.node_key);
      o.global.add(vk);
      if (REGISTERED_KINDS.has(r.name_kind)) o.registered.add(vk);
    } else {
      addTo(scoped, `${vk}\u0000${r.scope_title}`, r.node_key);
      addTo(o.titled, r.scope_title, vk);
    }
    const m = /^merge:(.+)$/.exec(r.source ?? '');
    if (m) merged.set(`entity:${m[1]}`, r.node_key);
  }
  /** 대상의 이름에 전체로든 그 이야기로든 있나 */
  const has = (vk, node, title) => Boolean(global.get(vk)?.has(node) || (title && scoped.get(`${vk}\u0000${title}`)?.has(node)));
  /** Pass 1의 entity_id 같은 옛 키를 합쳐진 대상으로 */
  const resolve = (key) => (key ? merged.get(key) ?? key : key);
  return { global, scoped, ofNode, merged, has, resolve };
};

// ---------------------------------------------------------------------------
// N1 분류(사람이 고르기 쉽게 하는 것, 판정 아님)

const PARTICLES = new Set(['이', '가', '은', '는', '을', '를', '의', '도', '와', '과', '야', '아', '여', '이여', '랑', '이랑', '에게', '한테', '께', '께서', '님', '씨', '요', '만', '라']);
const editDist = (a, b) => {
  const x = [...a];
  const y = [...b];
  let prev = Array.from({ length: y.length + 1 }, (_, j) => j);
  for (let i = 1; i <= x.length; i++) {
    const cur = [i];
    for (let j = 1; j <= y.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[y.length];
};
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
const JONG = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
const jamo = (s) => [...s].map((c) => {
  const n = c.codePointAt(0) - 0xac00;
  if (n < 0 || n > 11171) return c;
  return CHO[Math.floor(n / 588)] + JUNG[Math.floor((n % 588) / 28)] + JONG[n % 28];
}).join('');

/** typo_or_particle(조사가 붙었거나 한 글자만 다름) · latin(로마자 이름) · other */
export const n1Kind = (label, nodeVks) => {
  const lv = variantKey(label ?? '');
  for (const n of nodeVks) {
    if (!n || n === lv) continue;
    // 조사가 붙음(라피가). 받침으로 줄어든 조사도(라핀가 = 라피 + ㄴ가)
    if (lv.startsWith(n) && PARTICLES.has(lv.slice(n.length))) return 'typo_or_particle';
    const jl = jamo(lv);
    const jn = jamo(n);
    if ([...n].length >= 2 && jl.startsWith(jn) && jl.length - jn.length <= 3 && /^[ㄴㄹㅇ]/.test(jl.slice(jn.length))) return 'typo_or_particle';
    // 한 글자만 다름(일래그 / 일레그, 루ㅜ드밀라 / 루드밀라). 첫 글자가 같을 때만(지휘관 / 부지휘관은 아님)
    if ([...lv][0] === [...n][0] && Math.min([...lv].length, [...n].length) >= 2 && editDist(lv, n) <= 1) return 'typo_or_particle';
  }
  if (/[a-z]/.test(lv) && !/[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(lv)) return 'latin';
  return 'other';
};

// ---------------------------------------------------------------------------
// names (5절)

/**
 * @param {{
 *   appearances: {scene_id, item_id, mode, label, node_key, resolved_by, line_start, line_end}[],
 *   sceneTitle: Map<string,string>,
 *   nodes: Map<string,{node_key, kind, entity_type, name, scope, scope_titles: string[]|null, attrs: object}>,
 *   names: {name, name_vk, node_key, name_kind, scope_title, source}[],
 *   relations: {link_id, subject_key, target_key, titles: string[]}[],
 *   claimants: {link_id, node_key}[],
 *   firstSpeakerLine?: Map<string, Map<string, number>>,  // 장면 → (화자 vk → 첫 줄)
 * }} input
 */
export const namesReport = (input) => {
  const { appearances, sceneTitle, nodes, names, relations = [], claimants = [], firstSpeakerLine = new Map() } = input;
  const idx = nameIndex(names);
  const nodeName = (k) => nodes.get(k)?.name ?? null;
  const lineOf = (a) => a.line_start ?? firstSpeakerLine.get(a.scene_id)?.get(variantKey(a.label ?? '')) ?? null;
  const apps = [...appearances].sort((a, b) => cmpStr(a.scene_id, b.scene_id) || cmpStr(a.item_id, b.item_id) || cmpStr(a.node_key ?? '', b.node_key ?? ''));

  // N1
  const n1 = new Map();
  for (const a of apps) {
    if (!a.node_key || typeof a.label !== 'string') continue;
    const vk = variantKey(a.label);
    if (!vk) continue;
    const title = sceneTitle.get(a.scene_id) ?? null;
    if (idx.has(vk, a.node_key, title)) continue;
    const x = getOr(n1, `${a.label}\u0000${a.node_key}`, () => ({ label: a.label, node_key: a.node_key, rows: 0, titles: new Set(), by: new Set(), modes: new Set(), examples: [] }));
    x.rows += 1;
    if (title) x.titles.add(title);
    x.by.add(a.resolved_by ?? null);
    x.modes.add(a.mode);
    if (x.examples.length < 3) x.examples.push({ scene_id: a.scene_id, item_id: a.item_id, line: lineOf(a) });
  }
  const N1 = [...n1.values()].map((x) => {
    const o = idx.ofNode.get(x.node_key);
    const vks = uniqSorted([...(o?.global ?? []), ...[...(o?.titled?.values() ?? [])].flatMap((s) => [...s]), variantKey(nodeName(x.node_key) ?? '')]);
    const id = verifyId('N1', [x.label, x.node_key]);
    const titles = uniqSorted([...x.titles]);
    return {
      id, kind: n1Kind(x.label, vks), label: x.label, node_key: x.node_key, node_name: nodeName(x.node_key), rows: x.rows, titles,
      resolved_by: uniqSorted([...x.by].map((b) => b ?? '(없음)')), modes: uniqSorted([...x.modes]), examples: x.examples,
      draft: { id: `nm_${id.slice(id.indexOf('-') + 1)}`, surface: x.label, titles, to: x.node_key, note: '' },
    };
  }).sort((a, b) => b.rows - a.rows || cmpStr(a.label, b.label) || cmpStr(a.node_key, b.node_key));

  // 표면 대상의 기록
  const linksOf = new Map();
  const titlesOfLink = new Map(relations.map((r) => [r.link_id, r.titles ?? []]));
  for (const r of relations) for (const k of [r.subject_key, r.target_key]) if (k?.startsWith('surface:')) addTo(linksOf, k, r.link_id);
  for (const c of claimants) if (c.node_key?.startsWith('surface:')) addTo(linksOf, c.node_key, c.link_id);
  const surfaces = [...nodes.values()].filter((n) => n.kind === 'surface').sort((a, b) => cmpStr(a.node_key, b.node_key));
  const surfTitles = (s) => (s.scope === 'title' ? s.scope_titles ?? [] : uniqSorted([...(linksOf.get(s.node_key) ?? [])].flatMap((id) => titlesOfLink.get(id) ?? [])));
  const surfBase = (s) => ({ node_key: s.node_key, name: s.name, scope: s.scope, titles: surfTitles(s), record_count: s.attrs?.record_count ?? null, link_ids: uniqSorted([...(linksOf.get(s.node_key) ?? [])]) });
  const nodeInfo = (k) => ({ key: k, name: nodeName(k), kind: nodes.get(k)?.kind ?? null, entity_type: nodes.get(k)?.entity_type ?? null });

  // N2: 같은 이야기 등장에서 같은 이름표가 다른 대상에 이어짐
  const appByVkTitle = new Map();
  for (const a of apps) {
    if (!a.node_key || typeof a.label !== 'string') continue;
    const vk = variantKey(a.label);
    if (!vk) continue;
    getOr(appByVkTitle, `${vk}\u0000${sceneTitle.get(a.scene_id) ?? ''}`, () => []).push(a);
  }
  const N2 = [];
  for (const s of surfaces) {
    const vk = s.attrs?.vk ?? variantKey(s.name ?? '');
    const base = surfBase(s);
    const hit = new Map();
    for (const t of base.titles) for (const a of appByVkTitle.get(`${vk}\u0000${t}`) ?? []) {
      if (a.node_key === s.node_key) continue;
      const h = getOr(hit, a.node_key, () => ({ rows: 0, scenes: new Set(), by: new Set(), titles: new Set() }));
      h.rows += 1;
      h.scenes.add(a.scene_id);
      h.by.add(a.resolved_by ?? '(없음)');
      h.titles.add(t);
    }
    if (!hit.size) continue;
    N2.push({ id: verifyId('N2', [s.node_key]), ...base,
      linked: [...hit].sort(([a], [b]) => cmpStr(a, b)).map(([k, h]) => ({ ...nodeInfo(k), why: `같은 이야기(${uniqSorted([...h.titles]).join(', ')}) 등장의 같은 이름표 ${h.rows}행`, rows: h.rows, scenes: uniqSorted([...h.scenes]).slice(0, 5), resolved_by: uniqSorted([...h.by]) })) });
  }

  // N3: 표면 대상 이름 = 다른 대상의 전체 범위 이름
  const surfNames = new Map();
  for (const r of names) if (r.node_key.startsWith('surface:')) addTo(surfNames, r.node_key, r.name);
  const globalRows = new Map();
  for (const r of names) if (!r.scope_title) getOr(globalRows, r.name_vk ?? variantKey(r.name), () => []).push(r);
  const N3 = [];
  for (const s of surfaces) {
    const hit = new Map();
    for (const nm of uniqSorted([s.name, ...(surfNames.get(s.node_key) ?? [])])) {
      for (const r of globalRows.get(variantKey(nm)) ?? []) {
        if (r.node_key === s.node_key) continue;
        addTo(hit, r.node_key, `전체 범위 이름 '${r.name}'(${r.name_kind})`);
      }
    }
    if (!hit.size) continue;
    N3.push({ id: verifyId('N3', [s.node_key]), ...surfBase(s), linked: [...hit].sort(([a], [b]) => cmpStr(a, b)).map(([k, w]) => ({ ...nodeInfo(k), why: uniqSorted([...w]).join(' · ') })) });
  }

  // N4: 같은 이야기에서 같은 이름표가 대상 둘 이상
  const n4 = new Map();
  for (const a of apps) {
    if (!a.node_key || typeof a.label !== 'string') continue;
    const vk = variantKey(a.label);
    if (!vk) continue;
    const t = sceneTitle.get(a.scene_id) ?? '';
    const x = getOr(n4, `${t}\u0000${vk}`, () => ({ title: t, vk, labels: new Map(), nodes: new Map() }));
    x.labels.set(a.label, (x.labels.get(a.label) ?? 0) + 1);
    const nd = getOr(x.nodes, a.node_key, () => ({ scenes: new Set(), by: new Set() }));
    nd.scenes.add(a.scene_id);
    nd.by.add(a.resolved_by ?? '(없음)');
  }
  const ruleBy = (b) => /scene_rule|label_link/.test(b);
  const N4 = [...n4.values()].filter((x) => x.nodes.size > 1).map((x) => {
    const label = [...x.labels].sort((a, b) => b[1] - a[1] || cmpStr(a[0], b[0]))[0][0];
    const ns = [...x.nodes].sort(([a], [b]) => cmpStr(a, b)).map(([k, v]) => ({ ...nodeInfo(k), scenes: uniqSorted([...v.scenes]), resolved_by: uniqSorted([...v.by]), by_rule: [...v.by].some(ruleBy) }));
    return { id: verifyId('N4', [x.title, x.vk]), title: x.title, label, labels: uniqSorted([...x.labels.keys()]), by_rule: ns.some((n) => n.by_rule), nodes: ns };
  }).sort((a, b) => Number(a.by_rule) - Number(b.by_rule) || b.nodes.length - a.nodes.length || cmpStr(a.title, b.title) || cmpStr(a.label, b.label));

  const speakerModes = (x) => x.modes.some((m) => SPEAKER_MODES.has(m));
  return {
    counts: {
      N1: { pairs: N1.length, rows: N1.reduce((s, x) => s + x.rows, 0), speaker_pairs: N1.filter(speakerModes).length, by_kind: Object.fromEntries(['typo_or_particle', 'latin', 'other'].map((k) => [k, N1.filter((x) => x.kind === k).length])) },
      N2: N2.length,
      N3: N3.length,
      N4: { items: N4.length, by_rule: N4.filter((x) => x.by_rule).length },
    },
    N1, N2, N3, N4,
  };
};

// ---------------------------------------------------------------------------
// speakers (6절): 원본 줄 맞추기

/** 화자 설정표 행 → 화자 색인. settings: [{ id, name(표시 이름), name_key, resource_id }] */
export const makeSourceIndex = (settings) => ({
  speakers: new Map(settings.map((s) => [s.id, { id: s.id, name: s.name ?? null, name_key: s.name_key ?? null, resource_id: s.resource_id ?? null }])),
  candidates: new Map(), // 정규화한 문장 → Map(`${화자}\0${그룹}` → { speakerId, group })
  rows: 0,
  emptyKeyRows: 0,
  unknownSpeakers: new Map(), // 설정표에 없는 화자 ID → 줄 수
});

/** 원본 대사 한 줄(speaker, group, text: 로케일 한글)을 색인에 더한다 */
export const addDialogRow = (index, { speaker, group, text }) => {
  const speakerId = (speaker ?? '').trim();
  if (!speakerId || !text) return false;
  index.rows += 1;
  if (!index.speakers.has(speakerId)) index.unknownSpeakers.set(speakerId, (index.unknownSpeakers.get(speakerId) ?? 0) + 1);
  const key = normalizeDialogueKey(text);
  if (!key) { index.emptyKeyRows += 1; return true; }
  getOr(index.candidates, key, () => new Map()).set(`${speakerId}\u0000${group}`, { speakerId, group });
  return true;
};

/** "화자: 문장" 줄에서 화자 이름을 뗀다 */
export const stripSpeaker = (text, speaker) => {
  const t = String(text ?? '');
  if (speaker && t.startsWith(`${speaker}:`)) return t.slice(speaker.length + 1).trim();
  const i = t.indexOf(':');
  return i >= 0 ? t.slice(i + 1).trim() : t.trim();
};

/**
 * 한 장면의 화자 줄을 원본과 맞춘다(speakerSceneColors.mjs resolveSceneColors와 같은 다수 그룹 고르기).
 * 줄마다 남은 후보의 이름 키가 하나면 name_key, 그림 번호가 하나면 resource_id(둘은 따로 정함). 빈 문장 키는 맞추지 않는다
 * @param {{line_no:number, speaker:string, text:string}[]} lines
 */
export const matchSceneLines = (lines, index) => {
  const votes = new Map();
  const items = lines.map((l) => {
    const key = normalizeDialogueKey(stripSpeaker(l.text, l.speaker));
    const same = [];
    if (key) for (const c of index.candidates.get(key)?.values() ?? []) if (index.speakers.get(c.speakerId)?.name === l.speaker) same.push(c);
    for (const g of new Set(same.map((c) => c.group))) votes.set(g, (votes.get(g) ?? 0) + 1);
    return { l, same, empty: !key };
  });
  return items.map(({ l, same, empty }) => {
    const base = { line_no: l.line_no, speaker: l.speaker, empty_key: empty };
    if (!same.length) return { ...base, matched: false, name_key: null, resource_id: null, name_keys: [], resource_ids: [], speaker_ids: [] };
    const top = Math.max(...same.map((c) => votes.get(c.group)));
    const ids = uniqSorted(same.filter((c) => votes.get(c.group) === top).map((c) => c.speakerId));
    const keys = uniqSorted(ids.map((id) => index.speakers.get(id)?.name_key));
    const res = uniqSorted(ids.map((id) => index.speakers.get(id)?.resource_id));
    return { ...base, matched: true, name_key: keys.length === 1 ? keys[0] : null, resource_id: res.length === 1 ? res[0] : null, name_keys: keys, resource_ids: res, speaker_ids: ids };
  });
};

/**
 * 전용 그림: 그 그림 번호를 쓰는 모든 화자 ID의 표시 이름(??? 제외)이 한 대상의 전체 범위 이름에 모두 있을 때 그 대상. 아니면 null.
 * 999·984는 늘 null
 */
export const dedicatedPortraits = (speakers, idx) => {
  const namesOf = new Map();
  const idsOf = new Map();
  for (const s of speakers.values()) {
    if (s.resource_id == null) continue;
    addTo(idsOf, s.resource_id, s.id);
    const set = getOr(namesOf, s.resource_id, () => new Set());
    if (s.name && !isUnknownLabel(s.name)) set.add(s.name);
  }
  const dedicated = new Map();
  for (const [r, nms] of namesOf) {
    if (NO_EVIDENCE_PORTRAITS.has(r) || !nms.size) { dedicated.set(r, null); continue; }
    let inter = null;
    for (const nm of nms) {
      const ns = idx.global.get(variantKey(nm)) ?? new Set();
      inter = inter === null ? new Set(ns) : new Set([...inter].filter((k) => ns.has(k)));
    }
    dedicated.set(r, inter && inter.size === 1 ? [...inter][0] : null);
  }
  return { dedicated, namesOf, idsOf };
};

// ---------------------------------------------------------------------------
// speakers (6절): 목록

/**
 * @param {{
 *   sceneLines: Map<string, {line_no, speaker, text, match}[]>, // match = matchSceneLines의 한 줄
 *   scenes: Map<string, {title_id, category}>,
 *   appearances: {scene_id, item_id, mode, label, node_key, resolved_by, line_start, line_end}[],
 *   nodes: Map<string, {name, kind, entity_type, attrs}>,
 *   names: object[],
 *   unkItems: {item_id, scene_id, line_start, line_end, resolved_in_same_scene_to}[],
 *   identities: Map<string, {link_id, verdict, target_key, voice_index}[]>, // Pass 1 항목 → B 정체
 *   index: ReturnType<typeof makeSourceIndex>,
 *   limitExamples?: number,
 * }} input
 */
export const speakersReport = (input) => {
  const { sceneLines, scenes, appearances, nodes, names, unkItems = [], identities = new Map(), index } = input;
  const idx = nameIndex(names);
  const nodeName = (k) => nodes.get(k)?.name ?? null;
  const titleOf = (sid) => scenes.get(sid)?.title_id ?? null;
  const { dedicated, namesOf: portraitNames, idsOf: portraitIds } = dedicatedPortraits(index.speakers, idx);
  const isEvidence = (r) => r != null && !NO_EVIDENCE_PORTRAITS.has(r);
  const keyNames = new Map();
  for (const s of index.speakers.values()) if (s.name_key != null && s.name) addTo(keyNames, s.name_key, s.name);
  const keyIds = new Map();
  for (const s of index.speakers.values()) if (s.name_key != null) addTo(keyIds, s.name_key, s.id);

  // 등장(present·remote): 장면·이름표 → 행
  const appIdx = new Map();
  const sortedApps = [...appearances].sort((a, b) => cmpStr(a.scene_id, b.scene_id) || cmpStr(a.item_id, b.item_id) || cmpStr(a.node_key ?? '', b.node_key ?? ''));
  for (const a of sortedApps) {
    if (!SPEAKER_MODES.has(a.mode) || typeof a.label !== 'string') continue;
    const vk = variantKey(a.label);
    if (vk) getOr(appIdx, `${a.scene_id}\u0000${vk}`, () => []).push(a);
  }
  const splitStats = { split_by_line: 0, unsplittable_lines: 0, unsplittable: new Map() };
  /** 줄 하나 → { state: linked|unlinked|no_appearance|ambiguous, node, by } */
  const lineLink = (sid, vk, line) => {
    const rows = appIdx.get(`${sid}\u0000${vk}`);
    if (!rows) return { state: 'no_appearance' };
    const keys = uniqSorted(rows.map((r) => r.node_key));
    if (!keys.length) return { state: 'unlinked' };
    if (keys.length === 1) return { state: 'linked', node: keys[0], by: rows.find((r) => r.node_key === keys[0]).resolved_by ?? null };
    const inRange = rows.filter((r) => r.node_key && r.line_start != null && line >= r.line_start && line <= (r.line_end ?? r.line_start));
    const k2 = uniqSorted(inRange.map((r) => r.node_key));
    if (k2.length === 1) { splitStats.split_by_line += 1; return { state: 'linked', node: k2[0], by: inRange[0].resolved_by ?? null }; }
    splitStats.unsplittable_lines += 1;
    addTo(splitStats.unsplittable, `${sid}\u0000${rows[0].label}`, keys.join(' · '));
    return { state: 'ambiguous' };
  };
  const inferred = (by) => INFERRED_BY.has(byBase(by));

  // 통계와 줄별 연결
  const stats = { speaker_lines: 0, matched: 0, resource_unique: 0, name_key_unique: 0, unknown_lines: 0, empty_key_lines: 0, by_category: {} };
  const keysSeen = new Set();
  const keysNamed = new Set(); // ??? 줄을 뺀 줄의 이름 키
  const lineRows = []; // ??? 아닌 줄: { sid, title, line, label, vk, m, link }
  const sceneIds = [...sceneLines.keys()].sort(cmpStr);
  for (const sid of sceneIds) {
    const cat = scenes.get(sid)?.category ?? '(없음)';
    const cs = (stats.by_category[cat] ??= { speaker_lines: 0, matched: 0, resource_unique: 0, name_key_unique: 0 });
    for (const l of sceneLines.get(sid)) {
      const m = l.match;
      stats.speaker_lines += 1;
      cs.speaker_lines += 1;
      if (m.empty_key) stats.empty_key_lines += 1;
      if (m.matched) { stats.matched += 1; cs.matched += 1; }
      if (m.resource_id != null) { stats.resource_unique += 1; cs.resource_unique += 1; }
      if (m.name_key != null) { stats.name_key_unique += 1; cs.name_key_unique += 1; keysSeen.add(m.name_key); }
      if (isUnknownLabel(l.speaker)) { stats.unknown_lines += 1; continue; }
      if (m.name_key != null) keysNamed.add(m.name_key);
      const vk = variantKey(l.speaker ?? '');
      if (!vk) continue;
      lineRows.push({ sid, title: titleOf(sid), line: l.line_no, label: l.speaker, vk, m, text: l.text, link: lineLink(sid, vk, l.line_no) });
    }
  }
  stats.by_category = Object.fromEntries(Object.entries(stats.by_category).sort(([a], [b]) => cmpStr(a, b)));
  stats.name_keys_in_lines = keysSeen.size;
  stats.name_keys_in_named_lines = keysNamed.size;

  // 그림 → 직접 이은 대상(추론 연결은 빼고)
  const portraitNodes = new Map();
  for (const r of lineRows) if (r.link.state === 'linked' && !inferred(r.link.by) && isEvidence(r.m.resource_id)) {
    const m = getOr(portraitNodes, r.m.resource_id, () => new Map());
    m.set(r.link.node, (m.get(r.link.node) ?? 0) + 1);
  }
  const usersOf = (rid) => {
    const s = new Set(portraitNodes.get(rid)?.keys() ?? []);
    if (dedicated.get(rid)) s.add(dedicated.get(rid));
    return s;
  };
  const portraitInfo = (rid) => ({ portrait: rid, dedicated_to: dedicated.get(rid) ?? null, name_count: portraitNames.get(rid)?.size ?? 0, speaker_ids: uniqSorted([...(portraitIds.get(rid) ?? [])]) });
  const node = (k, by) => ({ key: k, name: nodeName(k), ...(by !== undefined ? { resolved_by: by } : {}) });
  const lineEx = (rows) => rows.slice(0, 5).map((r) => r.line);
  const textEx = (rows) => rows.slice(0, 5).map((r) => ({ scene_id: r.sid, line: r.line, text: cut(r.text) }));

  // S1·S2·S7: 이어진 줄
  const s1 = new Map();
  const s2 = new Map();
  const s7 = new Map();
  for (const r of lineRows) {
    if (r.link.state !== 'linked') continue;
    const n = r.link.node;
    if (r.m.name_key != null) {
      const a = getOr(getOr(s1, `${r.label}\u0000${n}`, () => ({ label: r.label, node: n, keys: new Map(), by: new Set() })).keys, r.m.name_key, () => []);
      a.push(r);
      s1.get(`${r.label}\u0000${n}`).by.add(r.link.by ?? '(없음)');
      const b = getOr(getOr(s2, r.m.name_key, () => new Map()), n, () => ({ rows: [], labels: new Set(), by: new Set() }));
      b.rows.push(r);
      b.labels.add(r.label);
      b.by.add(r.link.by ?? '(없음)');
    }
    if (isEvidence(r.m.resource_id)) {
      const c = getOr(getOr(s7, `${r.label}\u0000${n}`, () => ({ label: r.label, node: n, portraits: new Map() })).portraits, r.m.resource_id, () => ({ scenes: new Set(), ids: new Set() }));
      c.scenes.add(r.sid);
      for (const id of r.m.speaker_ids) c.ids.add(id);
    }
  }
  const keyGroup = (k, rows) => ({ name_key: k, display_names: uniqSorted([...(keyNames.get(k) ?? [])]), lines: rows.length, scenes: uniqSorted(rows.map((r) => r.sid)).slice(0, 5), scene_count: new Set(rows.map((r) => r.sid)).size,
    portraits: uniqSorted(rows.map((r) => r.m.resource_id)), speaker_ids: uniqSorted(rows.flatMap((r) => r.m.speaker_ids)), examples: textEx(rows) });
  const S1 = [...s1.values()].filter((x) => x.keys.size > 1).map((x) => ({ id: verifyId('S1', [x.label, x.node]), label: x.label, node: node(x.node), resolved_by: uniqSorted([...x.by]),
    titles: uniqSorted([...x.keys.values()].flat().map((r) => r.title)), name_keys: [...x.keys].sort(([a], [b]) => cmpStr(a, b)).map(([k, rows]) => keyGroup(k, rows)) }))
    .sort((a, b) => cmpStr(a.label, b.label) || cmpStr(a.node.key, b.node.key));
  const S2 = [...s2].filter(([, m]) => m.size > 1).map(([k, m]) => ({ id: verifyId('S2', [k]), name_key: k, display_names: uniqSorted([...(keyNames.get(k) ?? [])]), speaker_ids: uniqSorted([...(keyIds.get(k) ?? [])]),
    nodes: [...m].sort(([a], [b]) => cmpStr(a, b)).map(([n, v]) => ({ ...node(n), labels: uniqSorted([...v.labels]), resolved_by: uniqSorted([...v.by]), lines: v.rows.length, scene_count: new Set(v.rows.map((r) => r.sid)).size,
      titles: uniqSorted(v.rows.map((r) => r.title)).slice(0, 10), scenes: uniqSorted(v.rows.map((r) => r.sid)).slice(0, 5), portraits: uniqSorted(v.rows.map((r) => r.m.resource_id)) })) }))
    .sort((a, b) => cmpStr(a.name_key, b.name_key));
  const S7 = [...s7.values()].filter((x) => x.portraits.size > 1).map((x) => {
    const ps = [...x.portraits].map(([rid, v]) => ({ portrait: rid, scene_count: v.scenes.size, scenes: uniqSorted([...v.scenes]).slice(0, 5), speaker_ids: uniqSorted([...v.ids]) }))
      .sort((a, b) => a.scene_count - b.scene_count || cmpStr(a.portrait, b.portrait));
    return { id: verifyId('S7', [x.label, x.node]), label: x.label, node: node(x.node), min_scene_count: ps[0].scene_count, portraits: ps };
  }).sort((a, b) => Number(a.min_scene_count > 5) - Number(b.min_scene_count > 5) || a.min_scene_count - b.min_scene_count || cmpStr(a.label, b.label) || cmpStr(a.node.key, b.node.key));

  // S3: 이름 키 하나에 이어진 장면과 안 이어진 장면
  const s3 = new Map();
  for (const r of lineRows) {
    if (r.m.name_key == null || r.link.state === 'ambiguous') continue;
    const x = getOr(s3, r.m.name_key, () => ({ linked: new Map(), unlinked: new Map() }));
    if (r.link.state === 'linked') {
      const l = getOr(x.linked, r.sid, () => ({ nodes: new Set(), labels: new Set(), by: new Set() }));
      l.nodes.add(r.link.node);
      l.labels.add(r.label);
      l.by.add(r.link.by ?? '(없음)');
    } else {
      const u = getOr(x.unlinked, r.sid, () => ({ label: r.label, rows: [], has_appearance: r.link.state === 'unlinked' }));
      u.rows.push(r);
    }
  }
  const nodeKind = (k) => {
    const n = nodes.get(k);
    if (!n) return 'unknown';
    if (n.kind === 'term' || n.kind === 'surface' || n.kind === 'provisional' || n.attrs?.is_generic_role || (n.entity_type && n.entity_type !== 'character')) return 'class_name';
    return 'proper_name';
  };
  const S3 = [];
  let s3Unlinked = 0;
  for (const [k, x] of [...s3].sort(([a], [b]) => cmpStr(a, b))) {
    if (!x.linked.size || !x.unlinked.size) continue;
    const linkedNodes = new Map();
    for (const [sid, l] of x.linked) for (const n of l.nodes) getOr(linkedNodes, n, () => ({ scenes: new Set(), titles: new Set(), labels: new Set(), by: new Set() })).scenes.add(sid);
    for (const [sid, l] of x.linked) for (const n of l.nodes) { const v = linkedNodes.get(n); v.titles.add(titleOf(sid)); for (const b of l.labels) v.labels.add(b); for (const b of l.by) v.by.add(b); }
    const linkedTitles = new Set([...x.linked.keys()].map(titleOf));
    const byTitle = new Map();
    for (const [sid, u] of x.unlinked) getOr(byTitle, titleOf(sid), () => []).push({ scene_id: sid, label: u.label, has_appearance: u.has_appearance, lines: lineEx(u.rows), line_count: u.rows.length, portraits: uniqSorted(u.rows.map((r) => r.m.resource_id)), speaker_ids: uniqSorted(u.rows.flatMap((r) => r.m.speaker_ids)), examples: textEx(u.rows) });
    const groups = [...byTitle].map(([t, ss]) => ({ title: t, same_title: linkedTitles.has(t), scenes: ss.sort((a, b) => cmpStr(a.scene_id, b.scene_id)) }))
      .sort((a, b) => Number(b.same_title) - Number(a.same_title) || cmpStr(a.title, b.title));
    const ln = [...linkedNodes].sort(([a], [b]) => cmpStr(a, b)).map(([n, v]) => ({ ...node(n), name_type: nodeKind(n), labels: uniqSorted([...v.labels]), resolved_by: uniqSorted([...v.by]), scene_count: v.scenes.size, titles: uniqSorted([...v.titles]).slice(0, 10) }));
    s3Unlinked += x.unlinked.size;
    S3.push({ id: verifyId('S3', [k]), name_key: k, display_names: uniqSorted([...(keyNames.get(k) ?? [])]), same_title: groups.some((g) => g.same_title), name_type: ln.every((n) => n.name_type === 'proper_name') ? 'proper_name' : ln.every((n) => n.name_type === 'class_name') ? 'class_name' : 'mixed',
      linked_nodes: ln, unlinked_scene_count: x.unlinked.size, unlinked: groups });
  }
  S3.sort((a, b) => Number(b.same_title) - Number(a.same_title) || cmpStr(a.name_type, b.name_type) || b.unlinked_scene_count - a.unlinked_scene_count || cmpStr(a.name_key, b.name_key));

  // S4: 같은 이야기에서 안 이어진 이름표와 이어진 대상이 같은 그림, 그 이야기에서 그 그림을 쓰는 대상이 하나
  const s4 = new Map();
  for (const r of lineRows) {
    if (!isEvidence(r.m.resource_id) || r.link.state === 'ambiguous') continue;
    const x = getOr(s4, `${r.title}\u0000${r.m.resource_id}`, () => ({ title: r.title, rid: r.m.resource_id, nodes: new Map(), unlinked: new Map() }));
    if (r.link.state === 'linked') {
      const v = getOr(x.nodes, r.link.node, () => ({ labels: new Set(), scenes: new Set(), by: new Set() }));
      v.labels.add(r.label);
      v.scenes.add(r.sid);
      v.by.add(r.link.by ?? '(없음)');
    } else getOr(x.unlinked, r.label, () => []).push(r);
  }
  const S4 = [];
  const S4multi = [];
  for (const x of [...s4.values()].sort((a, b) => cmpStr(a.title, b.title) || cmpStr(a.rid, b.rid))) {
    if (!x.unlinked.size || !x.nodes.size) continue;
    if (x.nodes.size > 1) {
      S4multi.push({ id: verifyId('S4M', [x.title, x.rid]), title: x.title, ...portraitInfo(x.rid), nodes: [...x.nodes.keys()].sort(cmpStr).map((n) => node(n)), unlinked_labels: uniqSorted([...x.unlinked.keys()]) });
      continue;
    }
    const [[n, v]] = [...x.nodes];
    for (const [label, rows] of [...x.unlinked].sort(([a], [b]) => cmpStr(a, b))) {
      S4.push({ id: verifyId('S4', [x.title, x.rid, label]), title: x.title, label, ...portraitInfo(x.rid), node: { ...node(n), resolved_by: uniqSorted([...v.by]) }, node_labels: uniqSorted([...v.labels]), same_label: v.labels.has(label),
        scenes: uniqSorted(rows.map((r) => r.sid)), lines: lineEx(rows), line_count: rows.length, has_appearance: rows.some((r) => r.link.state === 'unlinked'),
        name_keys: uniqSorted(rows.map((r) => r.m.name_key)), unlinked_speaker_ids: uniqSorted(rows.flatMap((r) => r.m.speaker_ids)), examples: textEx(rows) });
    }
  }
  S4.sort((a, b) => a.name_count - b.name_count || b.line_count - a.line_count || cmpStr(a.title, b.title) || cmpStr(a.label, b.label));

  // S5: ??? 줄
  const linesBySid = new Map([...sceneLines].map(([sid, ls]) => [sid, new Map(ls.map((l) => [l.line_no, l]))]));
  const S5 = [];
  for (const u of [...unkItems].sort((a, b) => cmpStr(a.item_id, b.item_id))) {
    const rr = u.resolved_in_same_scene_to;
    let judged = null;
    let source = null;
    if (rr?.entity_id) { judged = idx.resolve(`entity:${rr.entity_id}`); source = 'same_scene_id'; } else if (rr?.surface_text) {
      const ns = [...(idx.global.get(variantKey(rr.surface_text)) ?? [])];
      source = 'same_scene_name';
      if (ns.length === 1) judged = ns[0];
    }
    const bs = identities.get(u.item_id) ?? [];
    const b = bs.find((x) => x.verdict === '정체 후보 있음' && x.target_key);
    if (!judged && b) { judged = b.target_key; source = source ? `${source}+b_identity` : 'b_identity'; }
    if (!judged && !source && bs.length) source = `b:${bs[0].verdict}`;
    const a = u.line_start;
    const z = u.line_end ?? u.line_start;
    const rows = [];
    for (let i = a ?? 0; a != null && i <= z; i++) { const l = linesBySid.get(u.scene_id)?.get(i); if (l && isUnknownLabel(l.speaker)) rows.push(l); }
    const matched = rows.filter((l) => l.match.matched);
    const rids = uniqSorted(matched.map((l) => l.match.resource_id));
    const ids = uniqSorted(matched.flatMap((l) => l.match.speaker_ids));
    const keys = uniqSorted(matched.map((l) => l.match.name_key));
    let result;
    let rid = rids.length === 1 ? rids[0] : null;
    let isDedicated = null;
    if (!matched.length || !rids.length) result = 'no_source_line';
    else if (rids.length > 1) result = 'multiple_portraits';
    else if (NO_EVIDENCE_PORTRAITS.has(rid)) result = 'no_portrait';
    else if (judged) {
      const users = usersOf(rid);
      isDedicated = dedicated.get(rid) != null;
      result = users.has(judged) ? 'same' : users.size ? 'different' : 'portrait_unknown';
    } else { isDedicated = dedicated.get(rid) != null; result = isDedicated ? 'unanswered_dedicated' : 'unanswered_shared'; }
    S5.push({ id: verifyId('S5', [u.item_id]), result, item_id: u.item_id, title: titleOf(u.scene_id), scene_id: u.scene_id, lines: rows.map((l) => l.line_no).slice(0, 5), label: '???',
      judged: judged ? node(judged) : null, judged_by: source, b_links: bs.map((x) => x.link_id), name_key: keys.length === 1 ? keys[0] : null, name_keys: keys, portrait: rid, portraits: rids, dedicated: isDedicated,
      portrait_users: rid ? [...usersOf(rid)].sort(cmpStr).map((k) => node(k)) : [], speaker_ids: ids, display_names: uniqSorted(ids.flatMap((id) => [...(keyNames.get(index.speakers.get(id)?.name_key) ?? [])])),
      examples: rows.slice(0, 5).map((l) => ({ line: l.line_no, text: cut(l.text) })) });
  }

  // S6: 추론으로 이은 화자
  const s6 = new Map();
  for (const a of sortedApps) {
    if (!a.node_key || !inferred(a.resolved_by) || typeof a.label !== 'string') continue;
    if (!SPEAKER_MODES.has(a.mode) && a.mode !== 'author') continue;
    const author = a.mode === 'author';
    const x = getOr(s6, `${titleOf(a.scene_id)}\u0000${a.label}\u0000${a.node_key}\u0000${author ? 1 : 0}`, () => ({ title: titleOf(a.scene_id), label: a.label, node: a.node_key, author, scenes: new Set(), by: new Set() }));
    x.scenes.add(a.scene_id);
    x.by.add(a.resolved_by);
  }
  const linesOfSceneLabel = new Map();
  for (const r of lineRows) getOr(linesOfSceneLabel, `${r.sid}\u0000${r.vk}`, () => []).push(r);
  const S6 = [];
  for (const x of [...s6.values()].sort((a, b) => cmpStr(a.title ?? '', b.title ?? '') || cmpStr(a.label, b.label) || cmpStr(a.node, b.node) || Number(a.author) - Number(b.author))) {
    const vk = variantKey(x.label);
    const rows = x.author ? [] : [...x.scenes].sort(cmpStr).flatMap((sid) => (linesOfSceneLabel.get(`${sid}\u0000${vk}`) ?? []).filter((r) => r.link.state === 'linked' && r.link.node === x.node));
    const matched = rows.filter((r) => r.m.matched);
    const rids = uniqSorted(matched.map((r) => r.m.resource_id).filter(isEvidence));
    const dedThis = rids.filter((r) => dedicated.get(r) === x.node);
    const dedOther = rids.filter((r) => dedicated.get(r) && dedicated.get(r) !== x.node);
    const keys = uniqSorted(matched.map((r) => r.m.name_key));
    const reg = idx.ofNode.get(x.node)?.registered ?? new Set();
    const nameReg = keys.filter((k) => [...(keyNames.get(k) ?? [])].some((nm) => reg.has(variantKey(nm))));
    let result;
    let why;
    if (x.author) { result = 'undecided_author'; why = '작성자 추론은 화자 줄이 없어 대조할 수 없음'; } else if (dedOther.length) { result = 'conflict'; why = `전용 그림 ${dedOther.map((r) => `${r}→${nodeName(dedicated.get(r)) ?? dedicated.get(r)}`).join(', ')}`; } else if (dedThis.length) { result = 'confirmed'; why = `전용 그림 ${dedThis.join(', ')}`; } else if (nameReg.length) { result = 'confirmed'; why = `이름 키 ${nameReg.join(', ')}의 표시 이름이 등록 이름`; } else { result = 'undecided'; why = !matched.length ? '원본과 맞은 줄 없음' : rids.length ? `그림 ${rids.join(', ')} 공용` : '그림이 999·984뿐(근거로 안 씀)'; }
    S6.push({ id: verifyId('S6', [x.title, x.label, x.node, x.author]), result, why, title: x.title, label: x.label, label_differs: variantKey(nodeName(x.node) ?? '') !== vk, node: node(x.node, uniqSorted([...x.by])), mode: x.author ? 'author' : 'speaker',
      scenes: uniqSorted([...x.scenes]), lines: rows.slice(0, 5).map((r) => `${r.sid}:${r.line}`), line_count: rows.length, matched_lines: matched.length, name_keys: keys, portraits: uniqSorted(matched.map((r) => r.m.resource_id)),
      dedicated: rids.map((r) => ({ portrait: r, to: dedicated.get(r) ? node(dedicated.get(r)) : null })), speaker_ids: uniqSorted(matched.flatMap((r) => r.m.speaker_ids)), examples: textEx(rows) });
  }
  const RESULT_ORDER = { conflict: 0, undecided: 1, undecided_author: 2, confirmed: 3 };
  S6.sort((a, b) => RESULT_ORDER[a.result] - RESULT_ORDER[b.result] || cmpStr(a.title ?? '', b.title ?? '') || cmpStr(a.label, b.label) || cmpStr(a.node.key, b.node.key));

  const countBy = (xs, f) => { const o = {}; for (const x of xs) o[f(x)] = (o[f(x)] ?? 0) + 1; return Object.fromEntries(Object.entries(o).sort(([a], [b]) => cmpStr(a, b))); };
  return {
    source: {
      speaker_ids: index.speakers.size,
      portraits: new Set([...index.speakers.values()].map((s) => s.resource_id).filter((x) => x != null)).size,
      name_keys: new Set([...index.speakers.values()].map((s) => s.name_key).filter((x) => x != null)).size,
      source_rows: index.rows,
      source_empty_key_rows: index.emptyKeyRows,
      unknown_speaker_ids: index.unknownSpeakers.size,
      unknown_speaker_rows: [...index.unknownSpeakers.values()].reduce((s, n) => s + n, 0),
      dedicated_portraits: [...dedicated.values()].filter(Boolean).length,
    },
    lines: { ...stats, split_by_line: splitStats.split_by_line, unsplittable_lines: splitStats.unsplittable_lines,
      unsplittable: [...splitStats.unsplittable].sort(([a], [b]) => cmpStr(a, b)).map(([k, v]) => ({ scene_id: k.split('\u0000')[0], label: k.split('\u0000')[1], nodes: [...v][0] })) },
    counts: {
      S1: S1.length, S2: S2.length, S3: { keys: S3.length, unlinked_scenes: s3Unlinked }, S4: { items: S4.length, multi_node_excluded: S4multi.length },
      S5: countBy(S5, (x) => x.result), S6: { groups: S6.length, label_differs: S6.filter((x) => x.label_differs).length, by_result: countBy(S6, (x) => x.result) }, S7: S7.length,
    },
    S1, S2, S3, S4, S4_multi_node: S4multi, S5, S6, S7,
  };
};
