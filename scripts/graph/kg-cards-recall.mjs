// Pass 4 그래프 검증 3(지시서 docs/graphrag/GRAPH_RAG_PASS4_VERIFY3.md 6절) 장면 새로 뽑기(recall) 카드의 계산. 파일을 읽지 않는 순수 함수만 둔다
// - 층과 뽑기(6.1), 카드·묶음(6.2), 형식 검사(6.3), 이름 잇기(6.4), 두 번의 답 합치기(6.5), 그래프와 견주기(6.6)
// 결과로 그래프를 고치지 않는다. 목록만 낸다
import { createHash } from 'node:crypto';
import { variantKey } from './kg-core.mjs';
import { cmpStr, nameIndex } from './kg-verify-lib.mjs';
import { isStr, packBundles, personOf, quoteProblem, samePerson } from './kg-cards-lib.mjs';

export const RECALL_KINDS = ['RELATION', 'CLUE', 'SPEAKER'];
export const RELATION_TYPES = ['affiliation', 'command_or_hierarchy', 'status_or_rank', 'affinity_or_trust', 'conflict_or_hostility', 'kinship_or_creation', 'identity_or_naming', 'origin_or_transformation', 'lore_or_management'];
export const CLUE_TYPES = ['OPEN_QUESTION', 'PAST_EVENT', 'LORE', 'ITEM_OR_CODE', 'TRAIT'];
export const RECALL_BASIS = ['SHOWN', 'CLAIMED'];
export const WEIGHTS = ['KEY', 'MINOR'];
export const RECALL_LIMITS = { maxCards: 8, maxChars: 40000 };
export const STRATA = ['quiet', 'thin', 'normal'];
export const DEFAULT_SIZES = { quiet: 40, thin: 40, normal: 50 };
/** 뽑기 순서를 정하는 글자. 실행 이름과 상관없이 고정 */
export const SAMPLE_SALT = 'recall1|';
export const MAX_SPAN = 40;
/** 줄 범위는 앞뒤 3줄까지 떨어져 있어도 겹친 것으로 본다 */
export const NEAR_LINES = 3;
const COMMANDER = '지휘관';
const DIRECTED = new Set(['affiliation', 'command_or_hierarchy', 'status_or_rank']);

const sha256 = (s) => createHash('sha256').update(s).digest('hex');

// ---------------------------------------------------------------------------
// 6.1 층과 뽑기

/** `quiet:40,thin:40,normal:50` → { quiet, thin, normal }. 빠진 층은 기본값 */
export const parseSizes = (s) => {
  const out = { ...DEFAULT_SIZES };
  if (s == null) return out;
  for (const part of String(s).split(',').map((x) => x.trim()).filter(Boolean)) {
    const m = /^([a-z]+):(\d+)$/.exec(part);
    if (!m || !STRATA.includes(m[1])) throw new Error(`--size 꼴이 맞지 않다: ${part}(층은 ${STRATA.join('·')})`);
    out[m[1]] = Number(m[2]);
  }
  return out;
};

/**
 * @param {{scenes:{scene_id, line_count}[], n:Map, relEv:Map, hookEnds:Map}} x
 *   n: 장면 → rln·clh 수, relEv: 장면 → 관계 근거(supporting·anchor) 수, hookEnds: 장면 → hook_ends 수
 * @returns {Map<string, string>} 장면 → 층(층에 안 드는 장면은 없음)
 */
export const recallStrata = ({ scenes, n, relEv, hookEnds }) => {
  const out = new Map();
  const nOf = (sid) => n.get(sid) ?? 0;
  for (const s of scenes) if (s.line_count >= 80 && !nOf(s.scene_id) && !(relEv.get(s.scene_id) ?? 0) && !(hookEnds.get(s.scene_id) ?? 0)) out.set(s.scene_id, 'quiet');
  // (n / 줄 수, 장면 ID) 차례. 나눗셈 대신 곱으로 견준다
  const big = scenes.filter((s) => !out.has(s.scene_id) && s.line_count >= 150)
    .sort((a, b) => nOf(a.scene_id) * b.line_count - nOf(b.scene_id) * a.line_count || cmpStr(a.scene_id, b.scene_id));
  for (const s of big.slice(0, Math.floor(big.length / 5))) out.set(s.scene_id, 'thin');
  for (const s of scenes) if (!out.has(s.scene_id) && s.line_count >= 40) out.set(s.scene_id, 'normal');
  return out;
};

export const sampleKey = (sid) => sha256(`${SAMPLE_SALT}${sid}`);

/** 층마다 sampleKey가 작은 순으로 sizes만큼. → Map(층 → [장면]) */
export const sampleStrata = (strata, sizes) => {
  const out = new Map(STRATA.map((k) => [k, []]));
  for (const [sid, k] of strata) out.get(k).push(sid);
  for (const k of STRATA) {
    const list = out.get(k).map((sid) => [sampleKey(sid), sid]).sort((a, b) => cmpStr(a[0], b[0]) || cmpStr(a[1], b[1]));
    out.set(k, list.slice(0, sizes[k] ?? 0).map(([, sid]) => sid));
  }
  return out;
};

// ---------------------------------------------------------------------------
// 6.2 카드와 묶음

/** 뽑힌 장면 → 카드(장면 차례) */
export const selectRecallCards = ({ picked, sceneOf, n }) => {
  const cards = [];
  for (const [stratum, sids] of picked) {
    sids.forEach((sid, i) => {
      const s = sceneOf.get(sid);
      cards.push({ card_id: sid, title_id: s.title_id, line_count: s.line_count, stratum, n: n.get(sid) ?? 0, sample_rank: i + 1 });
    });
  }
  return cards.sort((a, b) => sceneOf.get(a.card_id).scene_order - sceneOf.get(b.card_id).scene_order || cmpStr(a.card_id, b.card_id));
};

export const visibleRecallCard = (c) => ({ card_id: c.card_id, title_id: c.title_id, line_count: c.line_count });
export const recallRanges = (card) => new Map([[card.card_id, [[1, card.line_count]]]]);

/** build가 쓰는 파일 전부. 같은 입력이면 같은 바이트. 묶음은 장면 차례로 채우고 2회차는 거꾸로 */
export const buildRecallFiles = ({ cards, run, graphHash, sceneOf, lines, sizes, strataSizes, limits = RECALL_LIMITS }) => {
  const files = new Map();
  const strata = Object.fromEntries(STRATA.map((k) => [k, { size: strataSizes[k] ?? 0, picked: cards.filter((c) => c.stratum === k).length }]));
  files.set('cards.json', `${JSON.stringify({ run, kind: 'recall', graph_content_hash: graphHash, salt: SAMPLE_SALT, sizes, strata, counts: { cards: cards.length, titles: new Set(cards.map((c) => c.title_id)).size, lines: cards.reduce((a, c) => a + c.line_count, 0) }, cards }, null, 1)}\n`);
  const passes = {};
  for (const pass of [1, 2]) {
    const bs = packBundles({ cards, pass, run, sceneOf, lines, limits, rangesFor: recallRanges, groupOf: (c) => c.card_id, visible: visibleRecallCard });
    for (const b of bs) {
      files.set(`bundles/${b.bundle_id}.json`, b.json);
      files.set(`bundles/${b.bundle_id}.excerpts.txt`, b.excerpt);
    }
    passes[pass] = { bundles: bs.length, chars: bs.reduce((x, b) => x + b.chars, 0), list: bs.map(({ json, excerpt, ...rest }) => rest) };
  }
  files.set('plan.json', `${JSON.stringify({ run, kind: 'recall', graph_content_hash: graphHash, limits, passes }, null, 1)}\n`);
  return files;
};

// ---------------------------------------------------------------------------
// 6.3 형식 검사

/**
 * @param {{bundle:{bundle_id, cards}, shard:any, linesOf:(sid)=>{line_no, text, speaker}[]}} x
 * @returns {{code, where, msg}[]} where는 `<card_id>.facts[i].<칸>` 또는 `bundle`
 */
export const checkRecallShard = ({ bundle, shard, linesOf }) => {
  const errs = [];
  const err = (code, where, msg) => errs.push({ code, where, msg });
  if (!shard || typeof shard !== 'object' || !Array.isArray(shard.answers)) { err('FORMAT', 'bundle', 'answers 배열이 없다'); return errs; }
  if (shard.bundle_id !== bundle.bundle_id) err('BUNDLE_ID', 'bundle', `bundle_id가 ${bundle.bundle_id}가 아니다`);
  const cards = new Map(bundle.cards.map((c) => [c.card_id, c]));
  const seen = new Set();
  for (const a of shard.answers) {
    const id = a?.card_id;
    if (!cards.has(id)) { err('CARD_UNKNOWN', 'bundle', `묶음에 없는 카드 ${id}`); continue; }
    if (seen.has(id)) { err('CARD_DUP', id, '같은 카드가 두 번 있다'); continue; }
    seen.add(id);
    const c = cards.get(id);
    if (!Array.isArray(a.facts)) { err('FORMAT', `${id}.facts`, 'facts가 배열이 아니다'); continue; }
    const L = linesOf(id) ?? [];
    const byNo = new Map(L.map((l) => [l.line_no, l]));
    const speakers = new Set(L.map((l) => l.speaker).filter(isStr));
    const inScene = (s) => { const t = String(s).trim(); return t === COMMANDER || speakers.has(t) || L.some((l) => String(l.text ?? '').includes(t)); };
    a.facts.forEach((f, i) => {
      const w = (k) => `${id}.facts[${i}]${k ? `.${k}` : ''}`;
      if (!f || typeof f !== 'object') { err('FORMAT', w(), '항목이 객체가 아니다'); return; }
      if (!RECALL_KINDS.includes(f.kind)) { err('KIND', w('kind'), `kind ${f.kind}`); return; }
      if (!RECALL_BASIS.includes(f.basis)) err('BASIS', w('basis'), `basis ${f.basis}`);
      if (!WEIGHTS.includes(f.weight)) err('WEIGHT', w('weight'), `weight ${f.weight}`);
      if (f.relation_type != null && !RELATION_TYPES.includes(f.relation_type)) err('RELATION_TYPE', w('relation_type'), `relation_type ${f.relation_type}`);
      if (f.clue_type != null && !CLUE_TYPES.includes(f.clue_type)) err('CLUE_TYPE', w('clue_type'), `clue_type ${f.clue_type}`);
      const need = (k) => { if (!isStr(f[k])) err('EMPTY', w(k), `${f.kind}인데 ${k}가 비었다`); };
      const none = (k) => { if (f[k] !== null) err('NOT_NULL', w(k), `${f.kind}면 ${k}는 null`); };
      need('subject');
      if (f.kind === 'RELATION') { need('target'); need('relation_type'); none('clue_type'); }
      if (f.kind === 'CLUE') { need('clue_type'); none('target'); none('relation_type'); }
      if (f.kind === 'SPEAKER') {
        need('target'); none('relation_type'); none('clue_type');
        if (isStr(f.subject) && !speakers.has(f.subject.trim())) err('SPEAKER_LABEL', w('subject'), `'${f.subject}'는 이 장면의 화자 이름표가 아니다`);
      }
      if (isStr(f.subject) && isStr(f.target) && variantKey(f.subject) === variantKey(f.target)) err('SAME_ENDS', w('target'), `subject와 target이 같다: '${f.subject}'`);
      for (const k of ['subject', 'target', 'claimant']) if (isStr(f[k]) && !inScene(f[k])) err('NAME_NOT_IN_SCENE', w(k), `'${f[k]}'가 이 장면 원문·화자 이름표에 없다`);
      if (f.basis === 'CLAIMED' && !isStr(f.claimant)) err('EMPTY', w('claimant'), 'CLAIMED인데 claimant가 비었다');
      if (f.basis === 'SHOWN' && f.claimant !== null) err('NOT_NULL', w('claimant'), 'SHOWN이면 claimant는 null');
      const ints = ['line_start', 'quote_line', 'line_end'].every((k) => Number.isInteger(f[k]));
      if (!ints || !(f.line_start >= 1 && f.line_start <= f.quote_line && f.quote_line <= f.line_end && f.line_end <= c.line_count)) { err('LINES', w('line_start'), `줄이 1 ≤ ${f.line_start} ≤ ${f.quote_line} ≤ ${f.line_end} ≤ ${c.line_count}가 아니다`); return; }
      if (f.line_end - f.line_start + 1 > MAX_SPAN) err('SPAN', w('line_end'), `범위가 ${MAX_SPAN}줄을 넘는다(${f.line_end - f.line_start + 1})`);
      const l = byNo.get(f.quote_line);
      if (!l) { err('QUOTE_LINE', w('quote_line'), `${id} L${f.quote_line} 줄이 없다`); return; }
      const bad = quoteProblem(l, f.quote, `${id} L${f.quote_line}`);
      if (bad) err(bad[0], w('quote'), bad[1]);
    });
  }
  for (const id of cards.keys()) if (!seen.has(id)) err('CARD_MISSING', id, '카드 답이 없다');
  return errs;
};

/** 형식 오류의 where(`<card_id>.…`)에서 카드를 찾는다. 장면 ID에 `.`이 있어도 된다. 카드 밖 오류가 있으면 null */
export const failingCardIds = (errors, ids) => {
  const byLen = [...ids].sort((a, b) => b.length - a.length);
  const out = new Set();
  for (const e of errors) {
    const w = String(e.where ?? '');
    const id = byLen.find((x) => w === x || w.startsWith(`${x}.`));
    if (!id) return null;
    out.add(id);
  }
  return [...out];
};

// ---------------------------------------------------------------------------
// 6.4 이름 잇기

/**
 * 이름 → 대상: 그 장면 appearances 이름표(mentioned 포함)의 대상이 하나면 그것, 아니면 personOf(names 전체 범위 + 그 이야기 범위)
 * @returns {(sid, title, name) => {name, vk, entity, candidates, by}|null}
 */
export const makeNameResolver = ({ appearances, names }) => {
  const idx = nameIndex(names);
  const byScene = new Map();
  for (const a of appearances) {
    if (!a.node_key || !isStr(a.label)) continue;
    if (!byScene.has(a.scene_id)) byScene.set(a.scene_id, new Map());
    const m = byScene.get(a.scene_id);
    const vk = variantKey(a.label);
    if (!m.has(vk)) m.set(vk, new Set());
    m.get(vk).add(a.node_key);
  }
  return (sid, title, name) => {
    if (!isStr(name)) return null;
    const vk = variantKey(name);
    const keys = byScene.get(sid)?.get(vk);
    if (keys?.size === 1) return { name, vk, entity: [...keys][0], candidates: [...keys], by: 'appearance' };
    const r = personOf(idx, { person: name }, title);
    return { ...r, by: r.entity ? 'names' : null };
  };
};

// ---------------------------------------------------------------------------
// 6.5 두 번의 답 합치기

/** 앞뒤 NEAR_LINES줄까지 떨어진 것도 겹친 것으로 본다. 겹친 줄 수(음수면 떨어진 줄 수)를 함께 낸다 */
export const overlapOf = (a1, b1, a2, b2) => Math.min(b1, b2) - Math.max(a1, a2) + 1;
export const overlaps = (a1, b1, a2, b2) => a1 != null && a2 != null && overlapOf(a1, b1, a2, b2) >= 1 - NEAR_LINES;
const sameEnds = (x, y) => (samePerson(x.s, y.s) && samePerson(x.t, y.t)) || (samePerson(x.s, y.t) && samePerson(x.t, y.s));

/**
 * 한 장면의 두 답을 합친다. → [{ kind, p1, p2, i1, i2 }] (짝이 없으면 한쪽이 null)
 * @param {{f1:object[], f2:object[], endsOf:(fact)=>{s, t}}} x
 */
export const mergeFacts = ({ f1, f2, endsOf }) => {
  const cand = [];
  f1.forEach((a, i) => f2.forEach((b, j) => {
    if (a.kind !== b.kind) return;
    let ok = false;
    if (a.kind === 'RELATION') ok = overlaps(a.line_start, a.line_end, b.line_start, b.line_end) && sameEnds(endsOf(a), endsOf(b));
    else if (a.kind === 'CLUE') ok = overlaps(a.line_start, a.line_end, b.line_start, b.line_end);
    else ok = variantKey(a.subject ?? '') === variantKey(b.subject ?? '');
    if (ok) cand.push({ i, j, type: a.kind === 'RELATION' && a.relation_type === b.relation_type ? 1 : 0, ov: overlapOf(a.line_start, a.line_end, b.line_start, b.line_end) });
  }));
  cand.sort((x, y) => y.type - x.type || y.ov - x.ov || x.i - y.i || x.j - y.j);
  const u1 = new Set();
  const u2 = new Set();
  const out = [];
  for (const c of cand) {
    if (u1.has(c.i) || u2.has(c.j)) continue;
    u1.add(c.i);
    u2.add(c.j);
    out.push({ kind: f1[c.i].kind, p1: f1[c.i], p2: f2[c.j], i1: c.i, i2: c.j });
  }
  f1.forEach((a, i) => { if (!u1.has(i)) out.push({ kind: a.kind, p1: a, p2: null, i1: i, i2: null }); });
  f2.forEach((b, j) => { if (!u2.has(j)) out.push({ kind: b.kind, p1: null, p2: b, i1: null, i2: j }); });
  const start = (m) => Math.min(...[m.p1, m.p2].filter(Boolean).map((f) => f.line_start));
  const end = (m) => Math.max(...[m.p1, m.p2].filter(Boolean).map((f) => f.line_end));
  return out.sort((a, b) => start(a) - start(b) || end(a) - end(b) || RECALL_KINDS.indexOf(a.kind) - RECALL_KINDS.indexOf(b.kind) || (a.i1 ?? 1e9) - (b.i1 ?? 1e9) || (a.i2 ?? 1e9) - (b.i2 ?? 1e9));
};

// ---------------------------------------------------------------------------
// 6.6 그래프와 견주기

export const MISSING = { RELATION: new Set(['memo_only', 'pair_other', 'none']), CLUE: new Set(['event_only', 'none']), SPEAKER: new Set(['differ', 'none']) };
const pairKey = (a, b) => [a, b].sort(cmpStr).join(' || ');
const groupBy = (xs, f) => { const m = new Map(); for (const x of xs) { const k = f(x); if (!m.has(k)) m.set(k, []); m.get(k).push(x); } return m; };

/** 그래프 행 → 색인 */
export const graphIndex = ({ relations, relEvidence, p1Items, hookEnds, appearances, names, nodes }) => {
  const relById = new Map(relations.map((r) => [r.link_id, r]));
  const relScenes = new Map();
  for (const e of relEvidence) { if (!relScenes.has(e.link_id)) relScenes.set(e.link_id, new Set()); relScenes.get(e.link_id).add(e.scene_id); }
  const speakerKeys = new Map(); // 장면 → vk → Set(대상), mentioned 빼고
  for (const a of appearances) {
    if (a.mode === 'mentioned' || !a.node_key || !isStr(a.label)) continue;
    const k = `${a.scene_id}\u0000${variantKey(a.label)}`;
    if (!speakerKeys.has(k)) speakerKeys.set(k, new Set());
    speakerKeys.get(k).add(a.node_key);
  }
  return {
    relById, relScenes,
    relEvByScene: groupBy(relEvidence, (e) => e.scene_id),
    relsByPair: groupBy(relations.filter((r) => r.subject_key && r.target_key), (r) => pairKey(r.subject_key, r.target_key)),
    p1ByScene: groupBy(p1Items, (x) => x.scene_id),
    hookEndsByScene: groupBy(hookEnds, (x) => x.scene_id),
    speakerKeys: (sid, label) => speakerKeys.get(`${sid}\u0000${variantKey(label ?? '')}`) ?? new Set(),
    nodeName: new Map(nodes.map((x) => [x.node_key, x.name])),
    resolve: makeNameResolver({ appearances, names }),
  };
};

/**
 * 합친 것 하나를 그래프와 견준다. → { graph, matched, flags }
 * @param {{G, sid, kind, fact, s, t, range:[a, b]}} x fact는 1회차(없으면 2회차) 답, s·t는 그 두 끝의 이름 잇기 결과
 */
export const graphLabel = ({ G, sid, kind, fact, s, t, range: [a, b] }) => {
  const ov = (x) => overlaps(a, b, x.line_start, x.line_end);
  const evHere = G.relEvByScene.get(sid) ?? [];
  const evOver = evHere.filter(ov);
  const p1Here = G.p1ByScene.get(sid) ?? [];
  const clueHere = () => p1Here.some((x) => x.kind === 'clh' && ov(x)) || (G.hookEndsByScene.get(sid) ?? []).some(ov);
  if (kind === 'CLUE') {
    if (clueHere()) return { graph: 'same', matched: [], flags: [] };
    if (evOver.length) return { graph: 'relation', matched: [], flags: [] };
    if (p1Here.some((x) => x.kind === 'eac' && ov(x))) return { graph: 'event_only', matched: [], flags: [] };
    return { graph: 'none', matched: [], flags: [] };
  }
  if (kind === 'SPEAKER') {
    const K = G.speakerKeys(sid, fact.subject);
    if (!K.size) return { graph: 'none', matched: [], flags: [] };
    const hit = t?.entity ? K.has(t.entity) : [...K].some((k) => variantKey(G.nodeName.get(k) ?? '') === t?.vk);
    return { graph: hit ? 'same' : 'differ', matched: hit && t?.entity ? [t.entity] : [], flags: [] };
  }
  const pk = s?.entity && t?.entity ? pairKey(s.entity, t.entity) : null;
  const ofPair = (id) => { const r = G.relById.get(id); return Boolean(pk && r && r.subject_key && r.target_key && pairKey(r.subject_key, r.target_key) === pk); };
  const ids = (rows) => [...new Set(rows.map((e) => e.link_id))].sort(cmpStr);
  const withFlags = (graph, matched) => {
    const recs = matched.map((id) => G.relById.get(id));
    const same = recs.filter((r) => r.relation_type === fact.relation_type);
    const flags = [];
    if (!same.length) flags.push('type_differs');
    else if (DIRECTED.has(fact.relation_type) && s.entity !== t.entity && same.every((r) => !r.bidirectional && r.subject_key === t.entity && r.target_key === s.entity)) flags.push('direction_differs');
    return { graph, matched, flags };
  };
  if (pk) {
    const m1 = ids(evOver.filter((e) => ofPair(e.link_id)));
    if (m1.length) return withFlags('same', m1);
    const m2 = ids(evHere.filter((e) => ofPair(e.link_id)));
    if (m2.length) return withFlags('pair_scene', m2);
  }
  const ends = new Set([s?.entity, t?.entity].filter(Boolean));
  if (evOver.some((e) => { const r = G.relById.get(e.link_id); return r && (ends.has(r.subject_key) || ends.has(r.target_key)); })) return { graph: 'near', matched: [], flags: [] };
  if (pk && p1Here.some((x) => x.kind === 'rln' && ov(x) && x.subject_key && x.target_key && pairKey(x.subject_key, x.target_key) === pk)) return { graph: 'memo_only', matched: [], flags: [] };
  if (clueHere()) return { graph: 'clue', matched: [], flags: [] };
  if (pk && (G.relsByPair.get(pk) ?? []).some((r) => r.relation_type === fact.relation_type && [...(G.relScenes.get(r.link_id) ?? [])].some((x) => x !== sid))) return { graph: 'pair_other', matched: [], flags: [] };
  return { graph: 'none', matched: [], flags: [] };
};

/**
 * @param {{cards, p1: Map(card_id → 답), p2: Map(card_id → 답), graph: object}} x graph는 graphIndex의 입력 행
 */
export const compareRecallAnswers = ({ cards, p1, p2, graph }) => {
  const G = graphIndex(graph);
  const rows = [];
  const missing = [];
  const reverse = Object.fromEntries(STRATA.map((k) => [k, { relations: 0, found: 0 }]));
  const reverseMissed = [];
  for (const c of cards) {
    const a1 = p1.get(c.card_id);
    const a2 = p2.get(c.card_id);
    if (!a1 || !a2) { missing.push({ card_id: c.card_id, p1: Boolean(a1), p2: Boolean(a2) }); continue; }
    const sid = c.card_id;
    const resolve = (name) => G.resolve(sid, c.title_id, name);
    const endsOf = (f) => ({ s: resolve(f.subject), t: f.kind === 'CLUE' ? null : resolve(f.target) });
    const found = new Set();
    for (const m of mergeFacts({ f1: a1.facts ?? [], f2: a2.facts ?? [], endsOf })) {
      const fact = m.p1 ?? m.p2;
      const { s, t } = endsOf(fact);
      const range = [Math.min(...[m.p1, m.p2].filter(Boolean).map((f) => f.line_start)), Math.max(...[m.p1, m.p2].filter(Boolean).map((f) => f.line_end))];
      const g = graphLabel({ G, sid, kind: m.kind, fact, s, t, range });
      const flags = [...g.flags];
      if (m.kind === 'SPEAKER' && m.p1 && m.p2 && !samePerson(resolve(m.p1.target), resolve(m.p2.target))) flags.push('targets_differ');
      if (m.kind === 'RELATION' && (g.graph === 'same' || g.graph === 'pair_scene')) for (const id of g.matched) found.add(id);
      rows.push({
        card_id: sid, title_id: c.title_id, stratum: c.stratum, kind: m.kind, both: Boolean(m.p1 && m.p2), range,
        subject: s, target: t, graph: g.graph, matched: g.matched, flags, missing: MISSING[m.kind].has(g.graph),
        key: [m.p1, m.p2].some((f) => f?.weight === 'KEY'), p1: m.p1, p2: m.p2,
      });
    }
    const here = [...new Set((G.relEvByScene.get(sid) ?? []).map((e) => e.link_id))].sort(cmpStr);
    reverse[c.stratum].relations += here.length;
    reverse[c.stratum].found += here.filter((id) => found.has(id)).length;
    for (const id of here) if (!found.has(id)) reverseMissed.push({ card_id: sid, stratum: c.stratum, link_id: id });
  }
  const strata = {};
  for (const k of STRATA) {
    const cs = cards.filter((c) => c.stratum === k);
    const compared = cs.filter((c) => p1.has(c.card_id) && p2.has(c.card_id));
    const rs = rows.filter((r) => r.stratum === k);
    const both = rs.filter((r) => r.both);
    const miss = both.filter((r) => r.missing);
    const n = compared.length || 1;
    strata[k] = {
      scenes: cs.length, compared: compared.length,
      p1_items: compared.reduce((x, c) => x + (p1.get(c.card_id).facts?.length ?? 0), 0), p2_items: compared.reduce((x, c) => x + (p2.get(c.card_id).facts?.length ?? 0), 0),
      both: both.length, both_missing: miss.length, both_missing_key: miss.filter((r) => r.key).length,
      per_scene: Math.round((miss.length / n) * 100) / 100, per_scene_key: Math.round((miss.filter((r) => r.key).length / n) * 100) / 100,
      reverse: { ...reverse[k], ratio: reverse[k].relations ? Math.round((reverse[k].found / reverse[k].relations) * 1000) / 1000 : null },
    };
  }
  const count = (f) => { const o = {}; for (const r of rows) { const x = f(r); if (x) o[x] = (o[x] ?? 0) + 1; } return Object.fromEntries(Object.entries(o).sort(([a], [b]) => cmpStr(a, b))); };
  const summary = { cards: cards.length, compared: cards.length - missing.length, missing: missing.length, rows: rows.length, by_graph: count((r) => `${r.kind}:${r.graph}`), flags: count((r) => (r.flags.length ? r.flags.join('+') : null)), strata };
  const matchedRecords = {};
  for (const id of [...new Set(rows.filter((r) => r.kind === 'RELATION').flatMap((r) => r.matched))].sort(cmpStr)) {
    const x = G.relById.get(id);
    matchedRecords[id] = { relation_type: x.relation_type, subject_key: x.subject_key, target_key: x.target_key, bidirectional: x.bidirectional };
  }
  return { summary, missing, rows, matched_records: matchedRecords, reverse_missed: reverseMissed };
};

// ---------------------------------------------------------------------------
// compare.md

const cell = (v) => String(v ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const endTxt = (r) => (r ? `${r.name}${r.entity ? ` \`${r.entity}\`` : ''}` : '-');
const typeTxt = (f) => f?.relation_type ?? f?.clue_type ?? '-';
const quoteTxt = (f) => (f ? `L${f.quote_line} "${f.quote}"` : '-');
const pct = (x) => (x == null ? '-' : `${Math.round(x * 1000) / 10}%`);

export const compareRecallMarkdown = (rep) => {
  const L = [];
  const p = (s = '') => L.push(s);
  const s = rep.summary;
  p(`# 장면 새로 뽑기 견주기 — ${rep.run}`);
  p();
  p(`- 카드 ${s.cards} · 견준 장면 ${s.compared} · 한쪽 답 없음 ${s.missing} · 합친 항목 ${s.rows}`);
  p(`- 그래프 판정: ${Object.entries(s.by_graph).map(([k, v]) => `${k} ${v}`).join(' · ') || '-'}`);
  p();
  p('## 1. 층마다');
  p();
  p('| 층 | 장면 | 1회차 항목 | 2회차 항목 | 두 번 다 | 빠진 후보(KEY) | 장면당(KEY) | 거꾸로 잰 비율 |');
  p('|---|---|---|---|---|---|---|---|');
  for (const k of STRATA) {
    const x = s.strata[k];
    p(`| ${k} | ${x.compared}/${x.scenes} | ${x.p1_items} | ${x.p2_items} | ${x.both} | ${x.both_missing}(${x.both_missing_key}) | ${x.per_scene}(${x.per_scene_key}) | ${x.reverse.found}/${x.reverse.relations} ${pct(x.reverse.ratio)} |`);
  }
  p();
  const table = (rows, single = false) => {
    p(`| 장면 | 종류 | 두 끝 | 관계·단서 종류 | 그래프 | weight | 줄 |${single ? ' 회차 | 인용 |' : ' 1회차 인용 | 2회차 인용 |'}`);
    p(`|---|---|---|---|---|---|---|${single ? '---|---|' : '---|---|'}`);
    for (const r of rows) {
      const f = r.p1 ?? r.p2;
      const ends = r.kind === 'CLUE' ? endTxt(r.subject) : `${endTxt(r.subject)} → ${endTxt(r.target)}`;
      const w = `${r.p1?.weight ?? '-'}/${r.p2?.weight ?? '-'}`;
      const tail = single ? `${r.p1 ? 1 : 2} | ${cell(quoteTxt(f))}` : `${cell(quoteTxt(r.p1))} | ${cell(quoteTxt(r.p2))}`;
      p(`| ${r.card_id} | ${r.kind} | ${cell(ends)} | ${typeTxt(f)} | ${r.graph}${r.flags.length ? ` (${r.flags.join(', ')})` : ''} | ${w} | ${r.range[0]}-${r.range[1]} | ${tail} |`);
    }
    p();
  };
  const both = rep.rows.filter((r) => r.both && r.missing);
  p(`## 2. 두 번 다 나온 빠진 후보 ${both.length}`);
  p();
  for (const k of STRATA) {
    const rs = both.filter((r) => r.stratum === k);
    p(`### ${k} ${rs.length}`);
    p();
    if (rs.length) table(rs);
  }
  const one = rep.rows.filter((r) => !r.both && r.missing && r.key);
  p(`## 3. 한 번만 나온 KEY 빠진 후보 ${one.length}`);
  p();
  for (const k of STRATA) {
    const rs = one.filter((r) => r.stratum === k);
    p(`### ${k} ${rs.length}`);
    p();
    if (rs.length) table(rs, true);
  }
  const fl = rep.rows.filter((r) => r.flags.some((x) => x === 'type_differs' || x === 'direction_differs'));
  p(`## 4. type_differs · direction_differs ${fl.length}`);
  p();
  p('| 장면 | 표시 | 답(두 끝·종류) | 맞은 기록 |');
  p('|---|---|---|---|');
  for (const r of fl) {
    const f = r.p1 ?? r.p2;
    const recs = (rep.matched_records ?? {});
    p(`| ${r.card_id} | ${r.flags.join(', ')} | ${cell(`${endTxt(r.subject)} → ${endTxt(r.target)} ${f.relation_type}`)} | ${cell(r.matched.map((id) => { const x = recs[id]; return x ? `${id} ${x.relation_type} ${x.subject_key} → ${x.target_key}${x.bidirectional ? ' (양방향)' : ''}` : id; }).join('<br>'))} |`);
  }
  p();
  return `${L.join('\n')}\n`;
};
