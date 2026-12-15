// Pass 4 그래프 검증 2(지시서 docs/graphrag/GRAPH_RAG_PASS4_VERIFY2.md) 화자 판정 카드의 계산. 파일을 읽지 않는 순수 함수만 둔다
// - 카드 고르기(4.1~4.3), GPT에게 주는 칸(4.4), 발췌(4.5), 묶음(4.6)
// - 형식 검사(6절), 명령 감시(5절), 두 번의 답 견주기(7절)
// 결과로 그래프를 고치지 않는다. label_links는 초안만 낸다
import { createHash } from 'node:crypto';
import { variantKey } from './kg-core.mjs';
import { mergeRanges } from './pass2-d.mjs';
import { cmpStr, nameIndex, stripSpeaker } from './kg-verify-lib.mjs';

export const VERDICTS = ['NAMED', 'NOT_NAMED', 'UNSURE'];
export const BASIS = ['SELF_NAMED', 'CALLED_BY_NAME', 'LABEL_CHANGE', 'SAME_LINES', 'NARRATION', 'EVENT_MATCH'];
export const LIMITS = { maxCards: 12, maxChars: 24000 };

/** 4.1 끝말: 무리·방송은 넣지 않고, 역할은 20줄 이상이거나 교대일 때만 */
export const CROWD_RE = /(들|소리|방송|스피커|일동|모두|일행|군중|관중|관객|시민|시청자|기계음|안내)$/;
export const ROLE_RE = /(아나운서|앵커|기자|진행자|사회자|스태프|스탭|직원|점원|학생|손님|연구원|경비원|경호원|조직원|주민|병사|피난민|통신병|특임대|간부|승무원|간호사|의사|로봇|나루 \d+호)$/;
const ALT_WINDOW = 15;
const NAME_BEFORE = 10;
const NAME_AFTER = 3;

const sha256 = (s) => createHash('sha256').update(s).digest('hex');
const getOr = (m, k, make) => { if (!m.has(k)) m.set(k, make()); return m.get(k); };
const isUnknown = (s) => String(s).trim() === '???';
const pad = (n, w) => String(n).padStart(w, '0');

export const cardId = (title, label) => `WHO-${sha256(JSON.stringify([title, label])).slice(0, 10)}`;
export const labelClass = (label) => (CROWD_RE.test(label) ? 'crowd' : ROLE_RE.test(label) ? 'role' : 'other');

// ---------------------------------------------------------------------------
// 4.1~4.4 카드 고르기

/**
 * @param {object} g
 *   scenes: [{scene_id, title_id, scene_order, sub_title, line_count}] (scene_order 순)
 *   titleOrder: Map(title_id → 차례), lines: Map(scene_id → [{line_no, text, speaker}] 줄 순, 지문 포함)
 *   appearances: [{scene_id, mode, label, node_key, resolved_by}], names: names 표 행
 *   inferred: speakers.json S6 가운데 undecided이고 이름표와 대상 이름이 다른 것
 */
export const selectCards = (g) => {
  const sceneOf = new Map(g.scenes.map((s) => [s.scene_id, s]));
  const titleOf = (sid) => sceneOf.get(sid)?.title_id ?? null;
  // 등장 행(mentioned 아님): (장면, 이름표) → 대상들
  const app = new Map();
  for (const a of g.appearances) {
    if (a.mode === 'mentioned' || typeof a.label !== 'string') continue;
    getOr(app, `${a.scene_id}\u0000${a.label}`, () => []).push(a);
  }
  const keysOf = (sid, label) => [...new Set((app.get(`${sid}\u0000${label}`) ?? []).map((a) => a.node_key).filter(Boolean))].sort(cmpStr);
  const linkOne = (sid, label) => { const k = keysOf(sid, label); return k.length === 1 ? k[0] : null; };

  // 대상이 이야기에서 처음 말하는 줄(장면 차례)
  const first = new Map();
  for (const s of g.scenes) {
    for (const l of g.lines.get(s.scene_id) ?? []) {
      if (!l.speaker) continue;
      const k = linkOne(s.scene_id, l.speaker);
      if (k && !first.has(`${s.title_id}\u0000${k}`)) first.set(`${s.title_id}\u0000${k}`, `${s.scene_id}\u0000${l.line_no}`);
    }
  }

  // 이름이 안 이어진 화자: (이야기, 이름표) → 장면별 줄 수, 교대
  const U = new Map();
  for (const s of g.scenes) {
    const L = g.lines.get(s.scene_id) ?? [];
    const cnt = new Map();
    for (const l of L) if (l.speaker && !isUnknown(l.speaker) && !keysOf(s.scene_id, l.speaker).length) cnt.set(l.speaker, (cnt.get(l.speaker) ?? 0) + 1);
    for (const [label, n] of [...cnt].sort(([a], [b]) => cmpStr(a, b))) {
      const u = getOr(U, `${s.title_id}\u0000${label}`, () => ({ title: s.title_id, label, lines: 0, scenes: new Map(), alternation: [] }));
      u.lines += n;
      u.scenes.set(s.scene_id, n);
      const last = Math.max(...L.filter((l) => l.speaker === label).map((l) => l.line_no));
      const seen = new Set(L.filter((l) => l.line_no <= last && l.speaker).map((l) => l.speaker));
      for (const l of L) {
        if (l.line_no <= last || l.line_no > last + ALT_WINDOW || !l.speaker || seen.has(l.speaker)) continue;
        seen.add(l.speaker);
        const k = linkOne(s.scene_id, l.speaker);
        if (!k) continue;
        const isFirst = first.get(`${s.title_id}\u0000${k}`) === `${s.scene_id}\u0000${l.line_no}`;
        const named = L.some((m) => m.line_no >= last - NAME_BEFORE && m.line_no <= l.line_no + NAME_AFTER && stripSpeaker(m.text, m.speaker).includes(l.speaker));
        if (isFirst || named) u.alternation.push({ scene_id: s.scene_id, line: l.line_no, speaker: l.speaker, by: isFirst ? 'first_in_title' : 'name_in_lines' });
      }
    }
  }

  const cards = new Map();
  const cardOf = (title, label) => getOr(cards, `${title}\u0000${label}`, () => ({ card_id: cardId(title, label), title_id: title, label, sceneSet: new Set(), source: [] }));
  for (const u of U.values()) {
    const cls = labelClass(u.label);
    const alt = u.alternation.length > 0;
    const why = cls === 'crowd' ? null : cls === 'role' ? (u.lines >= 20 ? 'role_20_lines' : alt ? 'role_alternation' : null) : (u.lines >= 3 ? 'lines_3' : alt ? 'alternation' : null);
    if (!why) continue;
    const c = cardOf(u.title, u.label);
    for (const sid of u.scenes.keys()) c.sceneSet.add(sid);
    c.source.push({ kind: 'unlinked', why, lines: u.lines, alternation: u.alternation });
  }
  for (const x of g.inferred) {
    const c = cardOf(x.title, x.label);
    for (const sid of x.scenes) c.sceneSet.add(sid);
    c.source.push({ kind: 'inferred', node: x.node.key, resolved_by: x.node.resolved_by, verify_id: x.id });
  }
  const ctl = new Map();
  for (const a of g.appearances) {
    if (a.mode === 'mentioned' || !a.node_key || !String(a.resolved_by ?? '').includes('label_link')) continue;
    const x = getOr(ctl, `${titleOf(a.scene_id)}\u0000${a.label}\u0000${a.node_key}`, () => ({ title: titleOf(a.scene_id), label: a.label, node: a.node_key, scenes: new Set() }));
    x.scenes.add(a.scene_id);
  }
  for (const x of ctl.values()) {
    const c = cardOf(x.title, x.label);
    for (const sid of x.scenes) c.sceneSet.add(sid);
    c.source.push({ kind: 'control', node: x.node });
  }

  // 이 이야기에서 자기 이름으로 말하는 화자(entity_id로 이어지고 이름표 = 등록 이름)
  const idx = nameIndex(g.names);
  const namedOf = new Map();
  for (const s of g.scenes) {
    for (const l of g.lines.get(s.scene_id) ?? []) {
      if (!l.speaker) continue;
      const k = linkOne(s.scene_id, l.speaker);
      if (!k) continue;
      const row = app.get(`${s.scene_id}\u0000${l.speaker}`).find((a) => a.node_key === k);
      if (String(row.resolved_by ?? '').split('+')[0] !== 'entity_id' || !idx.ofNode.get(k)?.registered.has(variantKey(l.speaker))) continue;
      const m = getOr(namedOf, s.title_id, () => new Map());
      m.set(l.speaker, (m.get(l.speaker) ?? 0) + 1);
    }
  }
  const namedSpeakers = (title) => [...(namedOf.get(title) ?? new Map())].sort((a, b) => b[1] - a[1] || cmpStr(a[0], b[0])).slice(0, 30).map(([l]) => l);

  const lineCount = (sid, label) => (g.lines.get(sid) ?? []).filter((l) => l.speaker === label).length;
  const KIND_ORDER = { unlinked: 0, inferred: 1, control: 2 };
  const out = [...cards.values()].map((c) => {
    const scenes = [...c.sceneSet].sort((a, b) => sceneOf.get(a).scene_order - sceneOf.get(b).scene_order).map((sid) => ({ scene_id: sid, lines: lineCount(sid, c.label) }));
    const source = c.source.sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind] || cmpStr(a.node ?? '', b.node ?? ''));
    return { card_id: c.card_id, title_id: c.title_id, label: c.label, scenes, named_speakers: namedSpeakers(c.title_id), source };
  });
  const firstOrder = (c) => sceneOf.get(c.scenes[0].scene_id).scene_order;
  out.sort((a, b) => (g.titleOrder.get(a.title_id) ?? 0) - (g.titleOrder.get(b.title_id) ?? 0) || cmpStr(a.title_id, b.title_id) || firstOrder(a) - firstOrder(b) || cmpStr(a.label, b.label));
  return out;
};

/** 카드 수: 종류별, 4.1 까닭별, 이야기 수 */
export const cardCounts = (cards) => {
  const by = (f) => { const o = {}; for (const c of cards) for (const s of c.source) { const k = f(s); if (k) o[k] = (o[k] ?? 0) + 1; } return Object.fromEntries(Object.entries(o).sort(([a], [b]) => cmpStr(a, b))); };
  const un = cards.filter((c) => c.source.some((s) => s.kind === 'unlinked'));
  return { cards: cards.length, by_kind: by((s) => s.kind), unlinked_by_why: by((s) => (s.kind === 'unlinked' ? s.why : null)), titles: new Set(cards.map((c) => c.title_id)).size, unlinked_titles: new Set(un.map((c) => c.title_id)).size };
};

/** 4.4 GPT에게 주는 칸만 */
export const visibleCard = (c) => ({ card_id: c.card_id, title_id: c.title_id, label: c.label, scenes: c.scenes, named_speakers: c.named_speakers });

// ---------------------------------------------------------------------------
// 4.5 발췌

const ends = (xs, n) => (xs.length > n * 2 ? [...xs.slice(0, n), ...xs.slice(-n)] : xs);

/** 카드 하나의 장면별 줄 범위 */
export const cardRanges = (card, lines) => {
  const out = new Map();
  for (const { scene_id: sid } of ends(card.scenes, 2)) {
    const L = lines.get(sid) ?? [];
    const own = L.filter((l) => l.speaker === card.label).map((l) => l.line_no);
    if (!own.length) continue;
    const last = own.at(-1);
    out.set(sid, mergeRanges([...ends(own, 5).map((n) => [n - 4, n + 4]), [last, last + 11]], 0, L.length ? L.at(-1).line_no : last));
  }
  return out;
};

/** 여러 카드의 범위를 장면마다 합친다 */
export const unionRanges = (maps) => {
  const all = new Map();
  for (const m of maps) for (const [sid, rs] of m) getOr(all, sid, () => []).push(...rs);
  return new Map([...all].map(([sid, rs]) => [sid, mergeRanges(rs, 0, Infinity)]));
};

/** `@@@ <장면 ID> | <부제> | <전체 줄 수>` 아래 `[L0001] 원문`, 빠진 곳은 `...` */
export const renderExcerpt = (byScene, sceneOf, lines) => {
  const parts = [];
  for (const sid of [...byScene.keys()].sort((a, b) => sceneOf.get(a).scene_order - sceneOf.get(b).scene_order)) {
    const s = sceneOf.get(sid);
    const L = new Map((lines.get(sid) ?? []).map((l) => [l.line_no, l.text ?? '']));
    const total = s.line_count ?? L.size;
    parts.push(`@@@ ${sid} | ${s.sub_title ?? ''} | ${total}줄`);
    let prev = 0;
    for (const [a, b] of byScene.get(sid)) {
      if (a > prev + 1) parts.push('...');
      for (let i = a; i <= b; i++) parts.push(`[L${pad(i, 4)}] ${L.get(i) ?? ''}`);
      prev = b;
    }
    if (prev < total) parts.push('...');
  }
  return parts.length ? `${parts.join('\n')}\n` : '';
};

// ---------------------------------------------------------------------------
// 4.6 묶음

export const bundleText = (bundleId, cards, visible = visibleCard) => `{"bundle_id":${JSON.stringify(bundleId)},"cards":[\n${cards.map((c) => JSON.stringify(visible(c))).join(',\n')}\n]}\n`;

/**
 * 회차 하나의 묶음. 같은 이야기 카드는 같은 묶음, 카드 maxCards장·발췌 maxChars자를 넘기지 않게 이야기 차례로 채운다.
 * 2회차는 이야기 차례와 카드 차례를 모두 거꾸로 한다. → [{ bundle_id, titles, card_ids, chars, sha256, json, excerpt }]
 * 다른 카드 종류는 범위(rangesFor)·같이 둘 무리(groupOf, 기본은 이야기)·주는 칸(visible)을 바꿔 쓴다
 */
export const packBundles = ({ cards, pass, run, sceneOf, lines, limits = LIMITS, rangesFor = cardRanges, groupOf = (c) => c.title_id, visible = visibleCard }) => {
  const rangesOf = new Map(cards.map((c) => [c.card_id, rangesFor(c, lines)]));
  const textOf = (cs) => renderExcerpt(unionRanges(cs.map((c) => rangesOf.get(c.card_id))), sceneOf, lines);
  const fits = (cs) => cs.length <= limits.maxCards && textOf(cs).length <= limits.maxChars;
  const stories = [];
  for (const c of cards) { if (!stories.length || groupOf(stories.at(-1)[0]) !== groupOf(c)) stories.push([]); stories.at(-1).push(c); }
  if (pass === 2) { stories.reverse(); for (const s of stories) s.reverse(); }
  const groups = [];
  let cur = [];
  const close = () => { if (cur.length) groups.push(cur); cur = []; };
  for (const story of stories) {
    if (fits([...cur, ...story])) { cur.push(...story); continue; }
    close();
    if (fits(story)) { cur = [...story]; continue; }
    for (const c of story) { if (!fits([...cur, c])) close(); cur.push(c); }
  }
  close();
  return groups.map((cs, i) => {
    const bundleId = `${run}_p${pass}_${pad(i + 1, 3)}`;
    const json = bundleText(bundleId, cs, visible);
    const excerpt = textOf(cs);
    return { bundle_id: bundleId, titles: [...new Set(cs.map((c) => c.title_id))], card_ids: cs.map((c) => c.card_id), chars: excerpt.length, sha256: sha256(`${json}\u0000${excerpt}`), json, excerpt };
  });
};

/** build가 쓰는 파일 전부(경로 → 내용). 같은 입력이면 같은 바이트 */
export const buildFiles = ({ cards, run, graphHash, sceneOf, lines, limits = LIMITS }) => {
  const files = new Map();
  const unlinked = cards.filter((c) => c.source.some((s) => s.kind === 'unlinked'));
  const excerptChars = { unlinked: unlinked.reduce((n, c) => n + perCardChars(c, lines), 0), all: cards.reduce((n, c) => n + perCardChars(c, lines), 0) };
  files.set('cards.json', `${JSON.stringify({ run, graph_content_hash: graphHash, counts: cardCounts(cards), per_card_excerpt_chars: excerptChars, cards }, null, 1)}\n`);
  const passes = {};
  for (const pass of [1, 2]) {
    const bs = packBundles({ cards, pass, run, sceneOf, lines, limits });
    for (const b of bs) {
      files.set(`bundles/${b.bundle_id}.json`, b.json);
      files.set(`bundles/${b.bundle_id}.excerpts.txt`, b.excerpt);
    }
    passes[pass] = { bundles: bs.length, chars: bs.reduce((n, b) => n + b.chars, 0), list: bs.map(({ json, excerpt, ...rest }) => rest) };
  }
  files.set('plan.json', `${JSON.stringify({ run, graph_content_hash: graphHash, limits, passes }, null, 1)}\n`);
  return files;
};

/** 비교용: 카드마다 따로 낸 발췌 글자 수(줄마다 원문 + 6자, 머리줄·생략 표시 뺌) */
export const perCardChars = (card, lines) => {
  let n = 0;
  for (const [sid, rs] of cardRanges(card, lines)) {
    const L = new Map((lines.get(sid) ?? []).map((l) => [l.line_no, l.text ?? '']));
    for (const [a, b] of rs) for (let i = a; i <= b; i++) n += (L.get(i) ?? '').length + 6;
  }
  return n;
};

// ---------------------------------------------------------------------------
// 6절 형식 검사

export const isStr = (s) => typeof s === 'string' && s.trim().length > 0;

/** 인용 한 줄 검사(6절): 줄에 그대로 있고, 네 글자보다 짧으면 그 줄 대사 전체. 문제가 있으면 [코드, 글], 없으면 null */
export const quoteProblem = (l, quote, where) => {
  const q = String(quote ?? '').trim();
  const text = String(l.text ?? '');
  if (!q || !text.includes(q)) return ['QUOTE_MISMATCH', `${where}에 인용이 그대로 없다`];
  if ([...q].length < 4 && q !== stripSpeaker(text, l.speaker) && q !== text.trim()) return ['QUOTE_SHORT', `네 글자보다 짧은 인용은 그 줄 대사 전체여야 한다: '${q}'`];
  return null;
};

/**
 * @param {{bundle:{bundle_id, cards}, shard:any, titleOf:(sid)=>string|null, lineOf:(sid, n)=>{text, speaker}|null}} x
 * @returns {{code:string, where:string, msg:string}[]} where는 `<card_id>.<칸>` 또는 `bundle`
 */
export const checkShard = ({ bundle, shard, titleOf, lineOf }) => {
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
    if (!VERDICTS.includes(a.verdict)) { err('VERDICT', `${id}.verdict`, `verdict ${a.verdict}`); continue; }
    const named = a.verdict !== 'NOT_NAMED';
    const arr = (k) => (Array.isArray(a[k]) ? a[k] : (err('FORMAT', `${id}.${k}`, `${k}가 배열이 아니다`), []));
    const scenes = arr('scenes');
    const basis = arr('basis');
    const evidence = arr('evidence');
    const counter = arr('counter');
    if (named) {
      if (!isStr(a.person)) err('EMPTY', `${id}.person`, `${a.verdict}인데 person이 비었다`);
      if (!scenes.length) err('EMPTY', `${id}.scenes`, `${a.verdict}인데 scenes가 비었다`);
      if (!basis.length) err('EMPTY', `${id}.basis`, `${a.verdict}인데 basis가 비었다`);
      if (!evidence.length) err('EMPTY', `${id}.evidence`, `${a.verdict}인데 evidence가 비었다`);
    } else {
      if (a.person !== null) err('NOT_NAMED_PERSON', `${id}.person`, 'NOT_NAMED면 person은 null');
      if (basis.length) err('NOT_NAMED_BASIS', `${id}.basis`, 'NOT_NAMED면 basis는 빈 배열');
    }
    for (const b of basis) if (!BASIS.includes(b)) err('BASIS', `${id}.basis`, `basis ${b}`);
    const own = new Set(c.scenes.map((s) => s.scene_id));
    for (const sid of scenes) if (!own.has(sid)) err('SCENE_OUTSIDE', `${id}.scenes`, `${sid}는 이 카드의 장면이 아니다`);
    if (isStr(a.person) && variantKey(a.person) === variantKey(c.label)) err('PERSON_IS_LABEL', `${id}.person`, `person이 이름표 '${c.label}'와 같다`);
    for (const [k, list] of [['evidence', evidence], ['counter', counter]]) {
      list.forEach((e, i) => {
        const w = `${id}.${k}[${i}]`;
        if (titleOf(e?.scene_id) !== c.title_id) { err('QUOTE_SCENE', w, `${e?.scene_id}는 이 카드 이야기의 장면이 아니다`); return; }
        const l = Number.isInteger(e.line) ? lineOf(e.scene_id, e.line) : null;
        if (!l) { err('QUOTE_LINE', w, `${e.scene_id} L${e.line} 줄이 없다`); return; }
        const bad = quoteProblem(l, e.quote, `${e.scene_id} L${e.line}`);
        if (bad) err(bad[0], w, bad[1]);
      });
    }
  }
  for (const id of cards.keys()) if (!seen.has(id)) err('CARD_MISSING', id, '카드 답이 없다');
  return errs;
};

// ---------------------------------------------------------------------------
// 5절 명령 감시

const WRAP_RE = /^(?:\S*\/)?(?:ba|z)?sh\s+-l?c\s+(?:'([\s\S]*)'|"([\s\S]*)")$/;
export const SHOW_RE = /^(?:\S*\/)?node\s+(?:\.\/)?scripts\/graph\/pass3\.mjs\s+show\s+(?:'([^']*)'|"([^"]*)"|((?:\\ |[^\s'"])+))(?:\s+\d+\s+\d+)?$/;

/** codex --json 이벤트의 셸 명령(item.id마다 하나) */
export const commandsOf = (eventsText) => {
  const byId = new Map();
  for (const line of String(eventsText ?? '').split('\n')) {
    if (!line.trim()) continue;
    let ev;
    try { ev = JSON.parse(line); } catch { continue; }
    if (ev.item?.type === 'command_execution' && typeof ev.item.command === 'string') byId.set(ev.item.id ?? `#${byId.size}`, ev.item.command);
  }
  return [...byId.values()];
};

/** 셸 감싸기(`zsh -lc '…'`)를 벗긴다 */
export const unwrapCommand = (cmd) => {
  const s = String(cmd ?? '').trim();
  const m = WRAP_RE.exec(s);
  if (!m) return s;
  return m[1] !== undefined ? m[1].replace(/'\\''/g, "'") : m[2].replace(/\\(["\\$`])/g, '$1');
};

/** 셸 감싸기와 `cd … &&`를 벗겨 보고, 그 묶음 이야기 장면의 `pass3.mjs show`만 이은 것이면 true */
export const commandAllowed = (cmd, allowedScenes) => {
  const s = unwrapCommand(cmd);
  if (/[|<>`]|\$\(/.test(s)) return false;
  const parts = s.split(/&&|;|\n/).map((x) => x.trim()).filter(Boolean).filter((x) => !/^cd(\s|$)/.test(x));
  if (!parts.length) return false;
  return parts.every((p) => {
    const r = SHOW_RE.exec(p);
    return Boolean(r) && allowedScenes.has(r[1] ?? r[2] ?? r[3].replace(/\\ /g, ' '));
  });
};

// ---------------------------------------------------------------------------
// 7절 견주기

/** 답의 person → 대상(그래프 names의 전체 범위 + 그 이야기 범위). 대상이 하나일 때만 entity */
export const personOf = (idx, answer, title) => {
  if (!answer || !isStr(answer.person)) return null;
  const vk = variantKey(answer.person);
  const keys = [...new Set([...(idx.global.get(vk) ?? []), ...(idx.scoped.get(`${vk}\u0000${title}`) ?? [])])].sort(cmpStr);
  return { name: answer.person, vk, entity: keys.length === 1 ? keys[0] : null, candidates: keys };
};
export const samePerson = (a, b) => Boolean(a && b && (a.entity || b.entity ? a.entity === b.entity : a.vk === b.vk));

/**
 * @param {{cards, p1: Map(card_id → 답), p2: Map(card_id → 답), names}} x
 */
export const compareAnswers = ({ cards, p1, p2, names }) => {
  const idx = nameIndex(names);
  const rows = [];
  const missing = [];
  for (const c of cards) {
    const a1 = p1.get(c.card_id);
    const a2 = p2.get(c.card_id);
    if (!a1 || !a2) { missing.push({ card_id: c.card_id, p1: Boolean(a1), p2: Boolean(a2) }); continue; }
    const r1 = personOf(idx, a1, c.title_id);
    const r2 = personOf(idx, a2, c.title_id);
    const result = a1.verdict === 'NAMED' && a2.verdict === 'NAMED' && samePerson(r1, r2) ? 'both_named' : a1.verdict === 'NOT_NAMED' && a2.verdict === 'NOT_NAMED' ? 'both_not' : 'split';
    const row = { card_id: c.card_id, title_id: c.title_id, label: c.label, kinds: [...new Set(c.source.map((s) => s.kind))], result, p1: { ...a1, resolved: r1 }, p2: { ...a2, resolved: r2 } };
    if (result === 'both_named') row.scenes_differ = JSON.stringify([...a1.scenes].sort(cmpStr)) !== JSON.stringify([...a2.scenes].sort(cmpStr));
    const graphNodes = [...new Set(c.source.filter((s) => s.node).map((s) => s.node))].sort(cmpStr);
    if (graphNodes.length) {
      row.graph_nodes = graphNodes;
      const other = [r1, r2].some((r) => r?.entity && !graphNodes.includes(r.entity));
      row.graph = result === 'both_named' && graphNodes.includes(r1.entity) ? 'same' : other ? 'differ' : 'none';
    }
    if (result === 'both_named' && row.kinds.includes('unlinked')) {
      const s2 = new Set(a2.scenes);
      row.label_link_draft = { surface: c.label, scenes: [...new Set(a1.scenes)].filter((s) => s2.has(s)).sort(cmpStr), to: r1.entity };
    }
    rows.push(row);
  }
  const count = (f) => { const o = {}; for (const r of rows) { const k = f(r); if (k) o[k] = (o[k] ?? 0) + 1; } return Object.fromEntries(Object.entries(o).sort(([a], [b]) => cmpStr(a, b))); };
  const summary = {
    cards: cards.length, compared: rows.length, missing: missing.length, by_result: count((r) => r.result),
    by_kind: Object.fromEntries(['unlinked', 'inferred', 'control'].map((k) => [k, Object.fromEntries(Object.entries(count((r) => (r.kinds.includes(k) ? r.result : null))))])),
    graph: count((r) => r.graph ?? null), scenes_differ: rows.filter((r) => r.scenes_differ).length, label_link_drafts: rows.filter((r) => r.label_link_draft).length,
  };
  return { summary, missing, rows };
};

const cell = (v) => String(v ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const ansTxt = (a) => `${a.verdict}${a.person ? ` ${a.person}` : ''}${a.resolved?.entity ? ` \`${a.resolved.entity}\`` : a.resolved?.candidates?.length > 1 ? ` (대상 ${a.resolved.candidates.length})` : ''}${a.basis?.length ? ` [${a.basis.join(',')}]` : ''}`;
const evTxt = (a) => { const e = a.evidence?.[0]; return e ? `${e.scene_id} L${e.line} "${e.quote}"` : '-'; };

export const compareMarkdown = (rep) => {
  const L = [];
  const p = (s = '') => L.push(s);
  const s = rep.summary;
  const table = (rows, extra = null) => {
    p(`| 카드 | 이야기 | 이름표 | 1회차 | 2회차 |${extra ? ` ${extra[0]} |` : ''} 1회차 근거 | 2회차 근거 |`);
    p(`|---|---|---|---|---|${extra ? '---|' : ''}---|---|`);
    for (const r of rows) p(`| ${r.card_id} | ${cell(r.title_id)} | ${cell(r.label)} | ${cell(ansTxt(r.p1))} | ${cell(ansTxt(r.p2))} |${extra ? ` ${cell(extra[1](r))} |` : ''} ${cell(evTxt(r.p1))} | ${cell(evTxt(r.p2))} |`);
    p();
  };
  p(`# 화자 판정 카드 견주기 — ${rep.run}`);
  p();
  p(`- 카드 ${s.cards} · 견준 카드 ${s.compared} · 한쪽 답 없음 ${s.missing}`);
  p(`- 결과: ${Object.entries(s.by_result).map(([k, v]) => `${k} ${v}`).join(' · ')}`);
  for (const [k, v] of Object.entries(s.by_kind)) p(`- ${k}: ${Object.entries(v).map(([a, b]) => `${a} ${b}`).join(' · ') || '-'}`);
  p(`- 지금 그래프와(inferred·control): ${Object.entries(s.graph).map(([k, v]) => `${k} ${v}`).join(' · ') || '-'}`);
  p(`- both_named 가운데 장면이 다른 것 ${s.scenes_differ} · label_links 초안 ${s.label_link_drafts}(overrides.json에는 쓰지 않음)`);
  p();
  const ctl = rep.rows.filter((r) => r.kinds.includes('control'));
  p(`## 확인용(control) ${ctl.length}`);
  p();
  table(ctl, ['결과·그래프', (r) => `${r.result} · ${r.graph} (${r.graph_nodes.join(', ')})`]);
  const inf = rep.rows.filter((r) => r.kinds.includes('inferred') && r.graph !== 'same');
  p(`## inferred 가운데 same이 아닌 것 ${inf.length}`);
  p();
  table(inf, ['결과·그래프', (r) => `${r.result} · ${r.graph} (${r.graph_nodes.join(', ')})`]);
  const bn = rep.rows.filter((r) => r.kinds.includes('unlinked') && r.result === 'both_named');
  p(`## unlinked의 both_named ${bn.length}`);
  p();
  table(bn, ['초안 to·장면', (r) => `${r.label_link_draft.to ?? '(대상 없음)'} · ${r.label_link_draft.scenes.join(', ')}${r.scenes_differ ? ' · scenes_differ' : ''}`]);
  const sp = rep.rows.filter((r) => r.result === 'split');
  p(`## split ${sp.length}`);
  p();
  table(sp);
  p(`both_not ${s.by_result.both_not ?? 0}장은 수만 적는다.`);
  return `${L.join('\n')}\n`;
};
