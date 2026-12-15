// Pass 4 그래프 검증 3(지시서 docs/graphrag/GRAPH_RAG_PASS4_VERIFY3.md 5절) 열린 떡밥 다시 찾기(hook) 카드의 계산. 파일을 읽지 않는 순수 함수만 둔다
// - 카드(5.1), grep 출력(5.2), 명령 허용(5.3), 형식 검사(5.4), 두 번의 답 견주기(5.5)
// 결과로 그래프를 고치지 않는다. 목록만 낸다
import { createHash } from 'node:crypto';
import { mergeRanges } from './pass2-d.mjs';
import { cmpStr } from './kg-verify-lib.mjs';
import { SHOW_RE, isStr, packBundles, quoteProblem, unwrapCommand } from './kg-cards-lib.mjs';

export const HOOK_VERDICTS = ['ANSWERED', 'PARTLY', 'NOT_FOUND'];
export const HOOK_ROLES = ['ANSWER', 'CONTEXT'];
export const HOOK_LIMITS = { maxCards: 5, maxChars: 24000 };
export const HOOK_RADIUS = 15;
export const GREP_PAGE = 40;
const BUDGET_PREFIX = '[검색 예산 소진]';

const sha256 = (s) => createHash('sha256').update(s).digest('hex');
const pad = (n, w) => String(n).padStart(w, '0');
const parseJson = (s, d) => { try { return s == null ? d : JSON.parse(s); } catch { return d; } };

export const hookCardId = (itemId) => `HOOK-${sha256(itemId).slice(0, 10)}`;
export const questionOf = (note) => { const s = String(note ?? '').trim(); return (s.startsWith(BUDGET_PREFIX) ? s.slice(BUDGET_PREFIX.length) : s).trim(); };

// ---------------------------------------------------------------------------
// 5.1 카드

/**
 * @param {{hooks: {item_id, scene_id, title_id, status, clue_category, clue_links, cluster_id, note, text, line_start, line_end}[], sceneOf: Map}} x
 *   hooks: open_hooks에서 budget_exhausted = 1인 것과 그 p1_items 줄·글
 */
export const selectHookCards = ({ hooks, sceneOf }) => hooks
  .map((h) => ({
    card_id: hookCardId(h.item_id), title_id: h.title_id, scene_id: h.scene_id, line_start: h.line_start, line_end: h.line_end, clue: h.text, question: questionOf(h.note),
    item_id: h.item_id, status: h.status, clue_category: h.clue_category, clue_links: parseJson(h.clue_links, []), cluster_id: h.cluster_id ?? null,
  }))
  .sort((a, b) => (sceneOf.get(a.scene_id)?.scene_order ?? 0) - (sceneOf.get(b.scene_id)?.scene_order ?? 0) || a.line_start - b.line_start || a.line_end - b.line_end || cmpStr(a.item_id, b.item_id));

/** GPT에게 주는 칸만 */
export const visibleHookCard = (c) => ({ card_id: c.card_id, title_id: c.title_id, scene_id: c.scene_id, line_start: c.line_start, line_end: c.line_end, clue: c.clue, question: c.question });

/** 발췌: 단서 줄 앞뒤 15줄 */
export const hookRanges = (card, lines) => {
  const L = lines.get(card.scene_id) ?? [];
  return new Map([[card.scene_id, mergeRanges([[card.line_start, card.line_end]], HOOK_RADIUS, L.length ? L.at(-1).line_no : card.line_end)]]);
};

const countBy = (xs, f) => { const o = {}; for (const x of xs) { const k = f(x); o[k] = (o[k] ?? 0) + 1; } return Object.fromEntries(Object.entries(o).sort(([a], [b]) => cmpStr(a, b))); };

/** build가 쓰는 파일 전부(경로 → 내용). 같은 입력이면 같은 바이트. 묶음은 카드 차례로 채우고 2회차는 거꾸로 */
export const buildHookFiles = ({ cards, run, graphHash, sceneOf, lines, limits = HOOK_LIMITS }) => {
  const files = new Map();
  files.set('cards.json', `${JSON.stringify({ run, kind: 'hook', graph_content_hash: graphHash, counts: { cards: cards.length, by_status: countBy(cards, (c) => c.status), titles: new Set(cards.map((c) => c.title_id)).size }, cards }, null, 1)}\n`);
  const passes = {};
  for (const pass of [1, 2]) {
    const bs = packBundles({ cards, pass, run, sceneOf, lines, limits, rangesFor: hookRanges, groupOf: (c) => c.card_id, visible: visibleHookCard });
    for (const b of bs) {
      files.set(`bundles/${b.bundle_id}.json`, b.json);
      files.set(`bundles/${b.bundle_id}.excerpts.txt`, b.excerpt);
    }
    passes[pass] = { bundles: bs.length, chars: bs.reduce((n, b) => n + b.chars, 0), list: bs.map(({ json, excerpt, ...rest }) => rest) };
  }
  files.set('plan.json', `${JSON.stringify({ run, kind: 'hook', graph_content_hash: graphHash, limits, passes }, null, 1)}\n`);
  return files;
};

// ---------------------------------------------------------------------------
// 5.2 grep 출력

/**
 * @param {{word:string, rows:{scene_id, line_no, title_id, text}[], offset?:number}} x rows는 걸린 줄 전부(장면·줄 차례)
 * @returns {string} 첫 줄 요약, 그 아래 40줄
 */
export const grepText = ({ word, rows, offset = 0 }) => {
  const scenes = new Set(rows.map((r) => r.scene_id)).size;
  const page = rows.slice(offset, offset + GREP_PAGE);
  const next = offset + GREP_PAGE < rows.length ? offset + GREP_PAGE : null;
  const head = `"${word}": 장면 ${scenes}개, ${rows.length}줄${page.length ? ` · ${offset + 1}~${offset + page.length}번째` : ''}${next != null ? ` · 다음 --offset=${next}` : ''}`;
  return [head, ...page.map((r) => `${r.scene_id} [L${pad(r.line_no, 4)}] (${r.title_id}) ${r.text ?? ''}`)].join('\n');
};

/** 낱말 검사: 두 글자보다 짧으면 오류 글 */
export const grepWordProblem = (word) => (typeof word !== 'string' || [...word].length < 2 ? '낱말은 두 글자 이상이어야 한다' : null);

// ---------------------------------------------------------------------------
// 5.3 명령 허용

/** 따옴표를 따라 `&&`·`;`·줄바꿈으로 나눈다. 따옴표 밖의 `|`·`&`·`<`·`>`·역따옴표·`$(`, 큰따옴표 안의 역따옴표·`$(`가 있으면 null */
export const splitCommand = (s) => {
  const parts = [];
  let cur = '';
  let q = null;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (q) {
      if (ch === q) q = null;
      else if (q === '"' && (ch === '`' || (ch === '$' && s[i + 1] === '('))) return null;
      else if (q === '"' && ch === '\\') { cur += ch + (s[i + 1] ?? ''); i += 1; continue; }
      cur += ch;
      continue;
    }
    if (ch === "'" || ch === '"') { q = ch; cur += ch; continue; }
    if (ch === '&' && s[i + 1] === '&') { parts.push(cur); cur = ''; i += 1; continue; }
    if (ch === ';' || ch === '\n') { parts.push(cur); cur = ''; continue; }
    if ('|&<>`'.includes(ch) || (ch === '$' && s[i + 1] === '(')) return null;
    if (ch === '\\') { cur += ch + (s[i + 1] ?? ''); i += 1; continue; }
    cur += ch;
  }
  if (q) return null;
  parts.push(cur);
  return parts.map((x) => x.trim()).filter(Boolean);
};

export const GREP_RE = /^(?:\S*\/)?node\s+(?:\.\/)?scripts\/graph\/kg-cards\.mjs\s+grep\s+(?:'[^']*'|"(?:[^"\\]|\\.)*"|[^\s'"-][^\s'"]*)(?:\s+(?:--(?:title=(?:[^\s'"]+|'[^'"]+'|"[^'"$`\\]+")|offset=\d+)|'--(?:title=[^'"]+|offset=\d+)'|"--(?:title=[^'"$`\\]+|offset=\d+)"))*$/;

/** 셸 감싸기와 `cd … &&`를 벗겨 보고, `pass3.mjs show`(모든 장면)와 `kg-cards.mjs grep`만 이은 것이면 true */
export const commandAllowedHook = (cmd) => {
  const parts = splitCommand(unwrapCommand(cmd));
  if (!parts) return false;
  const rest = parts.filter((x) => !/^cd(\s|$)/.test(x));
  if (!rest.length) return false;
  return rest.every((p) => SHOW_RE.test(p) || GREP_RE.test(p));
};

// ---------------------------------------------------------------------------
// 5.4 형식 검사

/**
 * @param {{bundle:{bundle_id, cards}, shard:any, titleOf:(sid)=>string|null, lineOf:(sid, n)=>{text, speaker}|null}} x
 * @returns {{code, where, msg}[]}
 */
export const checkHookShard = ({ bundle, shard, titleOf, lineOf }) => {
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
    if (!HOOK_VERDICTS.includes(a.verdict)) { err('VERDICT', `${id}.verdict`, `verdict ${a.verdict}`); continue; }
    const arr = (k) => (Array.isArray(a[k]) ? a[k] : (err('FORMAT', `${id}.${k}`, `${k}가 배열이 아니다`), []));
    const evidence = arr('evidence');
    const counter = arr('counter');
    const terms = arr('terms');
    if (!terms.filter(isStr).length) err('TERMS_EMPTY', `${id}.terms`, 'terms가 비었다');
    evidence.forEach((e, i) => { if (!HOOK_ROLES.includes(e?.role)) err('ROLE', `${id}.evidence[${i}].role`, `role ${e?.role}`); });
    const answers = evidence.filter((e) => e?.role === 'ANSWER');
    if (a.verdict === 'NOT_FOUND') {
      if (evidence.length) err('NOT_FOUND_EVIDENCE', `${id}.evidence`, 'NOT_FOUND면 evidence는 빈 배열');
    } else if (!answers.length) err('NO_ANSWER', `${id}.evidence`, `${a.verdict}인데 ANSWER 근거가 없다`);
    else if (answers.every((e) => e.scene_id === c.scene_id && e.line >= c.line_start && e.line <= c.line_end)) err('ANSWER_IN_CLUE', `${id}.evidence`, `ANSWER 근거가 모두 단서 줄(${c.scene_id} L${c.line_start}-${c.line_end}) 안이다`);
    for (const [k, list] of [['evidence', evidence], ['counter', counter]]) {
      list.forEach((e, i) => {
        const w = `${id}.${k}[${i}]`;
        if (!titleOf(e?.scene_id)) { err('QUOTE_SCENE', w, `${e?.scene_id}는 없는 장면이다`); return; }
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
// 5.5 견주기

const FOUND = new Set(['ANSWERED', 'PARTLY']);
const answerScenes = (a) => new Set((a.evidence ?? []).filter((e) => e.role === 'ANSWER').map((e) => e.scene_id));
export const HOOK_RESULTS = ['both_found', 'found_differ', 'one_found', 'both_none'];

/** @param {{cards, p1: Map(card_id → 답), p2: Map(card_id → 답)}} x */
export const compareHookAnswers = ({ cards, p1, p2 }) => {
  const rows = [];
  const missing = [];
  for (const c of cards) {
    const a1 = p1.get(c.card_id);
    const a2 = p2.get(c.card_id);
    if (!a1 || !a2) { missing.push({ card_id: c.card_id, p1: Boolean(a1), p2: Boolean(a2) }); continue; }
    const f1 = FOUND.has(a1.verdict);
    const f2 = FOUND.has(a2.verdict);
    let result;
    let shared = [];
    if (f1 && f2) {
      const s2 = answerScenes(a2);
      shared = [...answerScenes(a1)].filter((s) => s2.has(s)).sort(cmpStr);
      result = shared.length ? 'both_found' : 'found_differ';
    } else result = f1 || f2 ? 'one_found' : 'both_none';
    rows.push({ card_id: c.card_id, item_id: c.item_id, title_id: c.title_id, scene_id: c.scene_id, line_start: c.line_start, line_end: c.line_end, status: c.status, question: c.question, result, shared_scenes: shared, p1: a1, p2: a2 });
  }
  const by = {};
  for (const k of HOOK_RESULTS) by[k] = rows.filter((r) => r.result === k).length;
  return { summary: { cards: cards.length, compared: rows.length, missing: missing.length, by_result: by }, missing, rows };
};

const evLine = (e) => `${e.role ? `${e.role} ` : ''}${e.scene_id} L${e.line} "${e.quote}"`;

export const compareHookMarkdown = (rep) => {
  const L = [];
  const p = (s = '') => L.push(s);
  const s = rep.summary;
  p(`# 열린 떡밥 다시 찾기 견주기 — ${rep.run}`);
  p();
  p(`- 카드 ${s.cards} · 견준 카드 ${s.compared} · 한쪽 답 없음 ${s.missing}`);
  p(`- 결과: ${HOOK_RESULTS.map((k) => `${k} ${s.by_result[k]}`).join(' · ')}`);
  p();
  const answer = (n, a) => {
    p(`- ${n}회차 **${a.verdict}** · 찾은 낱말 ${(a.terms ?? []).join(', ') || '-'}`);
    for (const e of a.evidence ?? []) p(`  - ${evLine(e)}`);
    for (const e of a.counter ?? []) p(`  - counter ${evLine(e)}`);
  };
  for (const k of ['both_found', 'found_differ', 'one_found']) {
    const rows = rep.rows.filter((r) => r.result === k);
    p(`## ${k} ${rows.length}`);
    p();
    for (const r of rows) {
      p(`### ${r.card_id} — ${r.question}`);
      p();
      p(`- 단서 자리: ${r.scene_id} L${r.line_start}-${r.line_end} (${r.title_id}, ${r.item_id}, ${r.status})${r.shared_scenes.length ? ` · 같은 ANSWER 장면 ${r.shared_scenes.join(', ')}` : ''}`);
      answer(1, r.p1);
      answer(2, r.p2);
      p();
    }
  }
  const none = rep.rows.filter((r) => r.result === 'both_none');
  p(`## both_none ${none.length}`);
  p();
  for (const r of none) p(`- ${r.card_id} ${r.question}`);
  p();
  return `${L.join('\n')}\n`;
};
