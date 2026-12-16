// Pass 4 P4-2 조회 묶음(지시서 docs/graphrag/GRAPH_RAG_PASS4_P42_QUERY.md, 표는 GRAPH_RAG_PASS4_P41_MERGER.md 4절)
// 병합기가 구운 그래프 파일(nikke_graph.db)만 읽기 전용으로 연다. 모델·웹·서버 코드는 들이지 않는다.
// - 도구 6개 + first_pack: 챗(callTool 직접)과 MCP가 같은 TOOL_DEFS·같은 text를 쓴다
// - 표시를 잃지 않는다(주장·갈래·미검증·Pass 1 추출·그래프 미반영). 고르지 않는다(같은 이름 여러 대상은 모두 낸다)
// - 같은 그래프 파일·같은 입력이면 같은 결과(정렬 기준을 끝까지 정한다)
// 가져다 쓰는 규칙(termPositions·matchTitles는 gate-run.mjs, variantKey는 pass2-a2.mjs)은 그 파일들이 lib.mjs 등
// 무거운 모듈을 함께 불러오므로 import하지 않고 같은 규칙을 아래에 옮겨 적었다(운영 서버에 이 파일만 올릴 수 있게).
import { DatabaseSync } from 'node:sqlite';

export const KG_SCHEMA_VERSION = 'kg-0.1.0';
export const PACK_VERSION = 'kg-pack-1.4';

// ---------------------------------------------------------------------------
// 상한·자리 수·점수 상수(시작값. 평가 뒤 고친다. 첫 묶음 값은 게이트 채점 전에 고정하고, 바꾸면 PACK_VERSION을 올린다)

export const LIMITS = {
  toolChars: 8000, // 도구 한 번의 결과 글 상한(first_pack 빼고. 2차 검토 12-11). 넘는 것은 page로 잇는다
  shortRationale: 160, // 줄인 꼴의 설명 자르기
  quoteChars: 120, // 인용 자르기
  rationaleChars: 300, // 설명 자르기
  whyChars: 200, // 대안 까닭 자르기
  quotedEvidence: 2, // 목록에서 인용을 싣는 지지 근거 수
  positionList: 10, // 위치만 적는 근거 수(넘으면 '…외 N곳')
  nameCandidates: 8, // search_lore 대상 후보
  loreLines: 30, // search_lore 줄 결과 기본 limit
  loreLinesMax: 100, // limit 최댓값
  loreQuota: 12, // 그 가운데 유실물·이벤트 유실물·블라블라 몫(limit 30 기준, 다른 limit이면 비율로)
  loreRecords: 20, // search_lore 걸린 기록
  ftsFetch: 5000, // 글귀 하나로 읽는 줄 상한(몫 분류는 따로 같은 수)
  shortScopeScenes: 500, // 두 글자 낱말 부분 일치를 볼 장면 상한
  overviewAffil: 6, // 소속·지휘(상대별 1건, 줄인 꼴)
  overviewPairs: 12, // 주요 관계 쌍
  overviewPairReps: 4, // 대표 기록 2건을 붙이는 앞 쌍 수
  overviewClaimed: 10, // 이 대상이 주장한 다른 대상 사이의 기록(첫 줄만)
  overviewNames: 20, // 표기 이름 수
  overviewIdentities: 10,
  overviewHooks: 5,
  overviewOpen: 5,
  overviewTitles: 15,
  overviewTitleQuota: 5,
  overviewAddress: 10,
  pairRecords: 40,
  pairAddress: 10,
  pairScenes: 10,
  pairSceneQuota: 3,
  pairP1: 10,
  dossierRecords: 12,
  dossierOtherLines: 10,
  hookPage: 15,
  hookClusters: 5,
  hookOpen: 20,
  hookSeedOpen: 5,
  bigCluster: 50,
  sceneLinesPad: 4,
  sceneLinesMax: 100,
  sceneSuggest: 5,
  sceneRanges: 5, // get_scene_lines ranges 칸 수
  sceneRangesTotal: 150, // ranges 모두 합친 줄 상한
  candidateList: 20, // 여러 대상 후보 목록 상한
};

export const PACK = {
  nodes: 8, // 대상
  records: 60, // 기록
  recordQuota: 15, // 그 가운데 유실물·이벤트 유실물·블라블라 근거 기록 몫
  scenes: 12, // 원문 장면(1.1: 8 → 12)
  sceneQuota: 2, // 그 가운데 몫
  sceneQuotaRank: 50, // 몫은 장면 점수 순위 이 수 안에 든 장면에만 먼저 준다(1.1)
  chars: 30000, // 모두
  pad: 4, // 핵심 줄 앞뒤
  sceneLineMax: 40, // 장면마다 원문 줄 상한
  headShare: 4000 / 30000, // 머리와 대상 개요 자리(chars에 곱한다). 2차 검토 12-11
  rawShare: 8000 / 30000, // 원문 자리 보장(chars에 곱한다). 한쪽이 덜 쓰면 다른 쪽이 가져간다
  pairs: 3, // 쌍
  overviewNodes: 4, // 개요를 보는 대상
  pairRecordsInPack: 20, // 쌍 하나에서 사슬 보존 규칙으로 줄여 모으는 기록
  // 장면 점수는 낱말·이야기만(1.2). 그래프는 기록으로 싣는다. 견줌용으로 budget에서 켤 수 있다
  // (1.1 값: phraseWeight 1.5 · wordWeight 1 · recordWeight 0.5 · revealWeight 1)
  phraseWeight: 0, // 글귀 점수 계수(따옴표로 묶은 어구)
  wordWeight: 0, // 글귀 점수 계수(따옴표 없는 드문 낱말)
  recordWeight: 0, // 기록 점수 계수
  revealWeight: 0, // 정체 기록 공개 근거 장면 계수
  recordCapRatio: 1, // 장면 하나의 기록 점수 상한 = 낱말 점수 최댓값 × 이 값(1.1: 2 → 1. 기록 점수는 걸린 기록 가운데 가장 큰 값 하나)
  rareMaxScenes: 60, // 이름으로 안 잡힌 낱말은 맞은 장면이 이 수 이하일 때만 '드문 낱말'
  // 1.3: 대사 인용·장면 이름(제목 + 부제)·한 글자 로마자 이름(지시서 GRAPH_RAG_PASS4_P45_PACK13.md 3절). 계수 0이면 끔
  phraseExactMaxScenes: 1, // 따옴표 어구가 이 수 이하 장면에만 맞으면 '정확한 인용'
  phraseExactWeight: 1.5, // 정확한 인용의 글귀 점수 계수. 0이면 끔
  subtitlePairWeight: 3, // 제목과 부제가 함께 맞은 장면의 점수 계수. 0이면 끔
  subtitleWeight: 1.5, // 부제만 맞은 장면의 점수 계수. 0이면 끔
  subtitlePairMinChars: 3, // 제목과 함께일 때 부제 꼴의 최소 글자 수
  subtitleMinChars: 4, // 부제만일 때 부제 꼴의 최소 글자 수
  subtitleMaxScenes: 3, // 부제만일 때 그 부제를 가진 장면 수 상한
  subtitleTextMaxScenes: 2, // 부제만일 때 그 부제 글이 다른 장면의 원문 줄에 나오는 장면 수 상한
  namedScenesMax: 3, // 가리킨 장면으로 다루는 장면 수 상한(점수 순)
  namedSceneLineMax: 250, // 가리킨 장면의 원문 줄 상한(다른 장면은 sceneLineMax 그대로)
  singleLetterNames: true, // 한 글자 로마자 대표 이름을 질문에서 찾는다
  // 1.4: 이야기 한정 이름을 추정 대상으로 잇는다(지시서 GRAPH_RAG_PASS4_P46_PACK14.md 4절). 그래프에 scoped_aliases 표가 없으면 아무 일도 안 한다
  aliasGuess: true, // false면 1.3과 글이 같다(판 번호 빼고)
  aliasUserMinTitles: 3, // 사용자 별칭이 있는 이름: 별칭 이야기 수
  aliasUserMinRatio: 1 / 3, //   원문 연결 비율(both_titles / text_titles)
  aliasA2MinTitles: 5, // A-2 별칭만 있는 이름
  aliasA2MinRatio: 1 / 2,
  aliasFullRatio: true, // 비율이 1이면 이야기 수를 안 본다
  aliasGuessNodes: 1, // 개요를 더하는 추정 대상 수
  aliasGuessChars: 2000, // 개요와 기록을 더한 글자 상한
  aliasGuessRecords: 3, // 더하는 기록 수
  hookSeeds: 30, // 단서 씨앗 상한
  hookLinks: 30, // 단서 연결 상한
  dossierRecords: 12,
  topScenes: 50, // 장면 점수 순위 저장 수
};

/** 유실물이 묻히지 않게 따로 자리를 두는 분류 */
export const QUOTA_CATEGORIES = new Set(['lost_relics', 'event_lost_relics', 'blabla']);
export const CATEGORIES = ['main_story', 'event_stories', 'side_stories', 'special_stories', 'character_episodes', 'outpost_stories', 'sub_quests', 'lost_relics', 'event_lost_relics', 'blabla', 'treasure_story'];

// ---------------------------------------------------------------------------
// 값의 한글 이름(지시서 4절)

export const LABELS = {
  relation_type: {
    affiliation: '소속', command_or_hierarchy: '지휘·상하', status_or_rank: '지위·등급', kinship_or_creation: '혈연·창조', origin_or_transformation: '유래·변화',
    identity_or_naming: '정체·이름', affinity_or_trust: '호감·신뢰', conflict_or_hostility: '갈등·적대', lore_or_management: '설정·관리',
  },
  context_scope: { canon: '정사', branch: '[갈래]', roleplay_or_sim: '[역할극·시뮬]', dream_or_hypothetical: '[꿈·가정]' },
  temporal_anchor: { scene_present: '장면 현재', past_before_scene: '장면 이전 과거' },
  progression: { initial: '사슬 첫 기록', continues: '이어짐', changes_from: '바뀜', contradicts: '어긋남', reinterprets: '다시 풀이', standalone: '단독' },
  order_basis: { script: '순서 근거 원문', official_timeline: '순서 근거 공식 연표', unknown: '순서 모름', not_applicable: null },
  evidence_tier: { EXTRACTED: '직접 적힘', INFERRED: '추론', AMBIGUOUS: '모호' },
  chronology_type: { present: '장면 현재', flashback: '회상', mixed: '현재·회상 섞임', dream: '꿈' },
  name_kind: { canonical: '대표 이름', label: '표기', merged_label: '합쳐진 이름', alias_user: '사용자 별칭', alias_a2: 'A-2 별칭', identity_b: '정체 기록', scene_rule: '장면 범위 규칙', surface: '이름만 있는 대상', provisional: '미등록 대상' },
  mode: { present: '직접 등장', silent: '말 없이 있음', remote: '원격', mentioned: '언급만', author: '작성자' },
  graph_level: { pass1: 'Pass 1까지만', pass2: 'Pass 3 검증 전', none: 'Pass 1 추출도 없음' },
  p1_kind: { eac: '사건·주장', rln: '관계 메모', clh: '단서 메모', foa: '호칭', unk: '미상 화자', dsp: '묘사형 화자', dca: '문서 작성자' },
};
const CONF_RANK = { '유력한 해석': 0, 가능성: 1, '판단 보류': 2 };
const TIER_RANK = { EXTRACTED: 0, INFERRED: 1, AMBIGUOUS: 2 };
const NAME_KIND_RANK = { canonical: 0, label: 1, merged_label: 2, alias_user: 3, alias_a2: 4, identity_b: 5, scene_rule: 6, surface: 7, provisional: 8 };
const SCOPE_ORDER = ['canon', 'branch', 'roleplay_or_sim', 'dream_or_hypothetical'];
const TRANSITIONS = new Set(['changes_from', 'contradicts', 'reinterprets']);

// ---------------------------------------------------------------------------
// 옮겨 적은 순수 규칙

/** NFKC(pass2-a2.mjs·gate-run.mjs와 같다) */
export const nfkc = (s) => String(s ?? '').normalize('NFKC');
/** pass2-a2.mjs variantKey와 같은 규칙 */
export const variantKey = (s) => nfkc(s).toLowerCase().replace(/[\s·・\-‐–—[\]【】「」『』"'“”‘’]/g, '');

// gate-run.mjs v1.2의 낱말 경계 규칙
const PARTICLE = /^(은|는|이|가|을|를|의|에|에게|에겐|에서|와|과|도|만|랑|이랑|하고|야|아|여|씨|님|양|군|언니|오빠|선배|이다|이야|이에요|예요|였|이었|한테|한텐|께|로|으로|처럼|보다|까지|부터|조차|마저|이나|나|든|이든|라고|이라고|라는|이라는|란|이란|요|들)/;
const WORDCHAR = /[가-힣A-Za-z0-9]/;
/** text 안에서 term이 이름 경계로 나오는 시작 위치들(gate-run.mjs termPositions와 같다) */
export const termPositions = (text, term) => {
  const out = [];
  let from = 0;
  for (;;) {
    const i = text.indexOf(term, from);
    if (i < 0) return out;
    from = i + 1;
    const before = i > 0 ? text[i - 1] : '';
    if (before && WORDCHAR.test(before) && WORDCHAR.test(term[0])) continue;
    const rest = text.slice(i + term.length);
    const lastIsWord = WORDCHAR.test(term[term.length - 1]);
    // 호격 아·야·여는 뒤에 한글이 이어지지 않을 때만 조사로 본다("레비아탄"의 "레비"를 막는다)
    const vocativeOnly = /^[아야여]/.test(rest) && /^[아야여][가-힣]/.test(rest) && !/^(야말로|여서)/.test(rest);
    if (!rest || !lastIsWord || !/^[가-힣A-Za-z0-9]/.test(rest) || (PARTICLE.test(rest) && !vocativeOnly)) {
      if (/[A-Za-z0-9]$/.test(term) && /^[A-Za-z0-9]/.test(rest)) continue;
      out.push(i);
    }
  }
};

// gate-run.mjs buildTitleMatchers·matchTitles와 같은 규칙(제목 일치에 쓰는 분류, "Chapter.NN"·"NN장"·"NN챕터")
const TITLE_MATCH_CATEGORIES = new Set(['main_story', 'event_stories', 'side_stories', 'special_stories', 'event_lost_relics', 'lost_relics', 'sub_quests']);
const squashTitle = (s) => nfkc(s).trim().toLowerCase().replace(/[\s·.\-_'"’:!?,]/g, '');
const buildTitleMatchers = (titles) => {
  const out = [];
  for (const t of titles) {
    if (!TITLE_MATCH_CATEGORIES.has(t.category)) continue;
    const forms = new Set();
    const full = squashTitle(t.title);
    if ([...full].length >= 4) forms.add(full);
    const slug = squashTitle(t.title_id.split('__')[1] ?? '');
    if ([...slug].length >= 4) forms.add(slug);
    const ch = t.title_id.match(/chapter_(\d+)$/);
    out.push({ title_id: t.title_id, forms: [...forms], chapter: ch ? Number(ch[1]) : null });
  }
  return out;
};
const matchTitlesIn = (question, matchers) => {
  const q = squashTitle(question);
  const hits = new Set();
  const chapters = new Set();
  for (const m of nfkc(question).trim().matchAll(/(?:chapter\.?\s*|챕터\s*)(\d{1,2})|(\d{1,2})\s*(?:장(?!면)|챕터)/gi)) chapters.add(Number(m[1] ?? m[2]));
  for (const t of matchers) {
    if (t.forms.some((f) => q.includes(f))) hits.add(t.title_id);
    if (t.chapter !== null && chapters.has(t.chapter)) hits.add(t.title_id);
  }
  return [...hits];
};

// ---------------------------------------------------------------------------
// 작은 도우미

const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const lower = (s) => nfkc(s).toLowerCase();
const cps = (s) => [...String(s ?? '')].length;
const cut = (s, n) => { const a = [...String(s ?? '')]; return a.length > n ? `${a.slice(0, n).join('')}…` : a.join(''); };
const oneLine = (s) => String(s ?? '').replace(/\s*\n\s*/g, ' / ').trim();
const squash = (s) => lower(s).replace(/[^\p{L}\p{N}?]+/gu, '');
const parseJson = (s, d = null) => { if (s === null || s === undefined) return d; try { return JSON.parse(s); } catch { return d; } };
const loc = (scene, a, b) => (a == null ? scene : `${scene} L${a}${b != null && b !== a ? `-${b}` : ''}`);
const confRank = (c) => CONF_RANK[c] ?? 3;
const tierRank = (t) => TIER_RANK[t] ?? 3;
/** 갈래 선택지 표시를 걷어 낸 인용 한 줄 */
const cleanQuote = (q) => String(q ?? '').split('\n')
  .filter((l) => !/^\s*\[(CHOICE_START|CHOICE_END|OPTION_END)\]\s*$/.test(l))
  .map((l) => l.replace(/^\s*\[OPTION TEXT="(.*)"\]\s*$/, '(선택지) $1').trim())
  .filter(Boolean).join(' / ');

/** 질문·글에서 따옴표 안 어구를 뽑는다('…', "…", 「…」, […], ‘…’, “…”) */
export const quotedPhrases = (text) => {
  const t = nfkc(text);
  const out = [];
  const spans = [];
  for (const m of t.matchAll(/'([^']+)'|"([^"]+)"|「([^」]+)」|\[([^\]]+)\]|‘([^’]+)’|“([^”]+)”/g)) {
    const p = (m[1] ?? m[2] ?? m[3] ?? m[4] ?? m[5] ?? m[6]).trim();
    spans.push([m.index, m.index + m[0].length]);
    if (p && !out.includes(p)) out.push(p);
  }
  return { phrases: out, spans };
};
const STRIP_END = /(에게서|으로는|에서는|이라는|이라고|에게|에서|으로|처럼|까지|부터|이라|라는|라고|이란|은|는|이|가|을|를|의|에|와|과|도|만|로|란)$/;
/** 남은 낱말(조사 뗀 것). 두 글자 이상만 */
const leftoverWords = (text, coveredSpans) => {
  const mask = new Array(text.length).fill(false);
  for (const [a, b] of coveredSpans) for (let k = a; k < b; k += 1) mask[k] = true;
  let s = '';
  for (let i = 0; i < text.length; i += 1) s += mask[i] ? ' ' : text[i];
  const out = [];
  for (let w of s.split(/[^\p{L}\p{N}\-]+/u)) {
    w = w.replace(/^-+|-+$/g, '');
    if (cps(w) > 2) w = w.replace(STRIP_END, '');
    if (cps(w) >= 2 && !out.includes(w)) out.push(w);
  }
  return out;
};

/**
 * 결과 모양 { ok, text, data, lines, refs, truncated }. src는 ctx(lines·refs를 모은 것)나 줄 범위 배열.
 * lines = 글로 보여 준 원문 줄, refs = 위치만 적은 근거 줄(글로 보여 준 줄은 빼서 둘이 겹치지 않는다)
 */
const ok = (text, data = {}, src = [], truncated = {}) => {
  const lines = mergeLines(Array.isArray(src) ? src : src.lines);
  return { ok: true, text, data, lines, refs: subtractLines(mergeLines(Array.isArray(src) ? [] : src.refs), lines), truncated };
};
const fail = (error, data = {}) => ({ ok: false, error, data });

/** 줄 범위를 장면·시작 순으로 정렬하고 겹치거나 붙은 것을 합친다 */
export const mergeLines = (ranges) => {
  const xs = ranges.filter((r) => r && r.scene_id && Number.isInteger(r.from) && Number.isInteger(r.to)).map((r) => ({ scene_id: r.scene_id, from: Math.min(r.from, r.to), to: Math.max(r.from, r.to) }));
  xs.sort((a, b) => cmpStr(a.scene_id, b.scene_id) || a.from - b.from || a.to - b.to);
  const out = [];
  for (const r of xs) {
    const last = out[out.length - 1];
    if (last && last.scene_id === r.scene_id && r.from <= last.to + 1) last.to = Math.max(last.to, r.to);
    else out.push({ ...r });
  }
  return out;
};

/** a의 줄 범위에서 b가 덮는 줄을 뺀다(둘 다 mergeLines 꼴) */
export const subtractLines = (a, b) => {
  const out = [];
  for (const r of a) {
    let pieces = [{ ...r }];
    for (const x of b) {
      if (x.scene_id !== r.scene_id) continue;
      const next = [];
      for (const p of pieces) {
        if (x.to < p.from || x.from > p.to) { next.push(p); continue; }
        if (p.from < x.from) next.push({ scene_id: p.scene_id, from: p.from, to: x.from - 1 });
        if (p.to > x.to) next.push({ scene_id: p.scene_id, from: x.to + 1, to: p.to });
      }
      pieces = next;
    }
    out.push(...pieces);
  }
  return out;
};

/** 몫 채우기: 몫 분류 항목을 quota까지 먼저 넣고 나머지를 채운다. 남는 자리는 서로 돌린다. 원래 순서를 지킨다 */
const fillQuota = (items, isQuota, limit, quota) => {
  const idx = items.map((x, i) => [x, i]);
  const q = idx.filter(([x]) => isQuota(x));
  const o = idx.filter(([x]) => !isQuota(x));
  const takeQ = Math.min(q.length, quota, limit);
  const takeO = Math.min(o.length, limit - takeQ);
  const picked = [...q.slice(0, takeQ), ...o.slice(0, takeO)];
  if (picked.length < limit) picked.push(...q.slice(takeQ, takeQ + (limit - picked.length)));
  picked.sort((a, b) => a[1] - b[1]);
  return { picked: picked.map(([x]) => x), dropped: items.length - picked.length };
};

// ---------------------------------------------------------------------------
// 그래프 열기(읽기 전용)와 느린 색인

export const openGraph = (dbPath) => {
  const db = new DatabaseSync(dbPath, { readOnly: true });
  const stmts = new Map();
  const prep = (sql) => { if (!stmts.has(sql)) stmts.set(sql, db.prepare(sql)); return stmts.get(sql); };
  const g = {
    path: dbPath,
    all: (sql, ...p) => prep(sql).all(...p),
    get: (sql, ...p) => prep(sql).get(...p),
    cache: {},
    close: () => db.close(),
  };
  const sv = g.get("SELECT value FROM meta WHERE key = 'schema_version'")?.value;
  if (sv !== KG_SCHEMA_VERSION) { db.close(); throw new Error(`그래프 스키마 판이 다르다: ${sv ?? '(없음)'} ≠ ${KG_SCHEMA_VERSION}`); }
  return g;
};
// 고정 색인에는 ':'가 없고, 검색어·기록별 열쇠는 '종류:값'이다.
const lazy = (g, key, f) => {
  const cache = key.includes(':') ? (g.lookupCache ??= new Map()) : null;
  if (cache) {
    if (!cache.has(key)) cache.set(key, f());
    return cache.get(key);
  }
  if (!(key in g.cache)) g.cache[key] = f();
  return g.cache[key];
};

const withLookupCache = (g, run) => {
  try { return run(); }
  finally { if (g.lookupCache?.size > 512) g.lookupCache.clear(); }
};

export const graphMeta = (g) => lazy(g, 'meta', () => Object.fromEntries(g.all('SELECT key, value FROM meta ORDER BY key').map((r) => [r.key, r.value])));

const titlesOf = (g) => lazy(g, 'titles', () => new Map(g.all('SELECT * FROM titles ORDER BY title_order').map((r) => [r.title_id, { ...r }])));
const scenesOf = (g) => lazy(g, 'scenes', () => {
  const m = new Map(g.all('SELECT scene_id, title_id, scene_order, index_in_title, sub_title, line_count, release_date, history_order, chronology_type FROM scenes ORDER BY scene_order').map((r) => [r.scene_id, { ...r }]));
  return m;
});
const titleScenes = (g) => lazy(g, 'titleScenes', () => {
  const m = new Map();
  for (const s of scenesOf(g).values()) { if (!m.has(s.title_id)) m.set(s.title_id, []); m.get(s.title_id).push(s.scene_id); }
  return m;
});
const sceneCount = (g) => scenesOf(g).size;
const sceneOrder = (g, sid) => scenesOf(g).get(sid)?.scene_order ?? Number.MAX_SAFE_INTEGER;
const categoryOfScene = (g, sid) => titlesOf(g).get(scenesOf(g).get(sid)?.title_id)?.category ?? null;
const isQuotaScene = (g, sid) => QUOTA_CATEGORIES.has(categoryOfScene(g, sid));
const titleOfScene = (g, sid) => scenesOf(g).get(sid)?.title_id ?? null;

const nodesOf = (g) => lazy(g, 'nodes', () => new Map(g.all('SELECT * FROM nodes ORDER BY node_key').map((r) => [r.node_key, { ...r, attrs: parseJson(r.attrs, {}), scope_titles: parseJson(r.scope_titles, []) }])));
const cautionsOf = (g) => lazy(g, 'cautions', () => {
  const m = new Map();
  for (const r of g.all('SELECT node_key, text FROM cautions ORDER BY node_key, text')) { if (!m.has(r.node_key)) m.set(r.node_key, []); m.get(r.node_key).push(r.text); }
  return m;
});
/** 이름 색인: 소문자 NFKC 이름 → names 행들. 두 글자 미만과 '?'만인 이름은 뺀다 */
const nameIndex = (g) => lazy(g, 'nameIndex', () => {
  const byKey = new Map();
  const byVk = new Map();
  for (const r of g.all('SELECT name, name_vk, node_key, name_kind, scope_title FROM names ORDER BY name, node_key, name_kind, scope_title')) {
    const k = lower(r.name).trim();
    const row = { ...r };
    if (!byVk.has(r.name_vk)) byVk.set(r.name_vk, []);
    byVk.get(r.name_vk).push(row);
    if (cps(k) < 2 || /^[?？]+$/.test(k)) continue;
    if (!byKey.has(k)) byKey.set(k, []);
    byKey.get(k).push(row);
  }
  const keys = [...byKey.keys()].sort((a, b) => b.length - a.length || cmpStr(a, b));
  return { byKey, byVk, keys };
});
/**
 * 한 글자 로마자 이름(1.3 R4): 이름이 로마자 한 글자 · 종류가 대표 이름이나 표기 · 범위 이야기 없음인 names 행.
 * 소문자 열쇠 → { upper(질문에서 찾을 대문자), rows }. 목록을 박지 않고 이 조건으로 뽑는다
 */
const singleLetterIndex = (g) => lazy(g, 'singleLetterIndex', () => {
  const m = new Map();
  for (const r of g.all("SELECT name, name_vk, node_key, name_kind, scope_title FROM names WHERE name_kind IN ('canonical', 'label') AND (scope_title IS NULL OR scope_title = '') ORDER BY name, node_key, name_kind, scope_title")) {
    const nm = nfkc(r.name).trim();
    if (!/^[A-Za-z]$/.test(nm)) continue;
    const k = nm.toLowerCase();
    if (!m.has(k)) m.set(k, { upper: nm.toUpperCase(), rows: [] });
    m.get(k).rows.push({ ...r });
  }
  return new Map([...m.entries()].sort((a, b) => cmpStr(a[0], b[0])));
});
const SINGLE_BEFORE = new Set(['"', "'", '‘', '“', '(', '「', '『', '[']);
const SINGLE_AFTER = new Set(['"', "'", '’', '”', ')', '」', '』', ']', ',', '?', '!']);
/** text의 pos 글자(한 글자 이름)가 앞뒤 경계 규칙(R4)에 맞는가 */
const singleLetterBoundary = (text, pos) => {
  const before = pos > 0 ? text[pos - 1] : '';
  if (before && !/\s/.test(before) && !SINGLE_BEFORE.has(before)) return false;
  const rest = text.slice(pos + 1);
  if (!rest || /^\s/.test(rest) || SINGLE_AFTER.has(rest[0])) return true;
  if (!/^[가-힣]/.test(rest)) return false;
  // 조사: termPositions와 같은 규칙(호격 아·야·여는 뒤에 한글이 이어지지 않을 때만)
  const vocativeOnly = /^[아야여][가-힣]/.test(rest) && !/^(야말로|여서)/.test(rest);
  return PARTICLE.test(rest) && !vocativeOnly;
};

/** 부제 꼴(1.3 R2): squashTitle한 부제. 부제가 비었거나 숫자뿐이면(블라블라 '001' 등) null */
export const subtitleForm = (subTitle) => {
  const raw = nfkc(subTitle ?? '').trim();
  if (!raw || /^\d+$/.test(raw)) return null;
  return squashTitle(raw) || null;
};
/** 부제 재료: 부제 꼴 → { scenes(장면 순), raws(원문 부제들) } · 이야기 → 제목 꼴(두 글자 이상) · 모든 제목 꼴 · 이름 꼴 */
const subtitleMaterials = (g) => lazy(g, 'subtitleMaterials', () => {
  const forms = new Map();
  for (const s of scenesOf(g).values()) {
    const f = subtitleForm(s.sub_title);
    if (!f) continue;
    if (!forms.has(f)) forms.set(f, { form: f, len: cps(f), scenes: [], raws: [] });
    const x = forms.get(f);
    x.scenes.push(s.scene_id);
    if (!x.raws.includes(s.sub_title)) x.raws.push(s.sub_title);
  }
  const titleForms = new Map();
  const allTitleForms = new Set();
  for (const t of titlesOf(g).values()) {
    const tf = [...new Set([squashTitle(t.title), squashTitle(t.title_id.split('__')[1] ?? '')])].filter((f) => cps(f) >= 2);
    titleForms.set(t.title_id, tf);
    for (const f of tf) allTitleForms.add(f);
  }
  const nameForms = new Set(g.all('SELECT DISTINCT name FROM names ORDER BY name').map((r) => squashTitle(r.name)).filter(Boolean));
  const list = [...forms.values()].sort((a, b) => b.len - a.len || cmpStr(a.form, b.form));
  return { forms, list, titleForms, allTitleForms, nameForms };
});
/** 대상의 기록 수(관계 + 정체 + 출연 장면) */
const recordCounts = (g) => lazy(g, 'recordCounts', () => {
  const m = new Map();
  const add = (k, n) => { if (k) m.set(k, (m.get(k) ?? 0) + n); };
  for (const r of g.all('SELECT subject_key AS k, count(*) AS n FROM relations GROUP BY subject_key')) add(r.k, r.n);
  for (const r of g.all('SELECT target_key AS k, count(*) AS n FROM relations WHERE target_key != subject_key GROUP BY target_key')) add(r.k, r.n);
  // 주장한 사람으로만 나오는 기록도 센다(이름만 있는 대상은 주장한 사람으로만 나오는 것이 많다)
  for (const r of g.all('SELECT c.node_key AS k, count(DISTINCT c.link_id) AS n FROM relation_claimants c JOIN relations r ON r.link_id = c.link_id WHERE c.node_key IS NOT NULL AND c.node_key != r.subject_key AND c.node_key != r.target_key GROUP BY c.node_key')) add(r.k, r.n);
  for (const r of g.all('SELECT target_key AS k, count(*) AS n FROM identities WHERE target_key IS NOT NULL GROUP BY target_key')) add(r.k, r.n);
  for (const r of g.all('SELECT node_key AS k, count(DISTINCT scene_id) AS n FROM appearances WHERE node_key IS NOT NULL GROUP BY node_key')) add(r.k, r.n);
  return m;
});
const titleMatchers = (g) => lazy(g, 'titleMatchers', () => buildTitleMatchers([...titlesOf(g).values()]));
/** 이야기 한정 이름 표(1.4): 이름 열쇠 → 센 값. 표가 없는 그래프(1.3까지 구운 것)면 null */
const scopedAliasesOf = (g) => lazy(g, 'scopedAliases', () => {
  if (!g.get("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'scoped_aliases'")) return null;
  return new Map(g.all('SELECT * FROM scoped_aliases ORDER BY name_key').map((r) => [r.name_key, { ...r }]));
});
/** 4절 R1-3: 원문 글자 비율 1이거나, 사용자 별칭·A-2 별칭 기준(이야기 수·비율) 이상 */
export const aliasPasses = (row, B = PACK) => {
  if (!row || !(row.text_titles > 0)) return false;
  if (B.aliasFullRatio && row.both_titles === row.text_titles) return true;
  const ratio = row.both_titles / row.text_titles;
  if (row.has_user) return row.alias_titles >= B.aliasUserMinTitles && ratio >= B.aliasUserMinRatio;
  return row.alias_titles >= B.aliasA2MinTitles && ratio >= B.aliasA2MinRatio;
};
/** Pass 1 표기 → 그 표기가 actor·subject·target에 적힌 장면(희소도용) */
const p1SurfaceScenes = (g) => lazy(g, 'p1SurfaceScenes', () => {
  const m = new Map();
  const add = (s, sid) => { if (!s) return; const k = lower(s).trim(); if (!m.has(k)) m.set(k, new Set()); m.get(k).add(sid); };
  for (const r of g.all('SELECT scene_id, actor, subject, target FROM p1_items')) { add(r.actor, r.scene_id); add(r.subject, r.scene_id); add(r.target, r.scene_id); }
  return m;
});
const appearanceScenes = (g, key) => lazy(g, `app:${key}`, () => new Set(g.all('SELECT DISTINCT scene_id FROM appearances WHERE node_key = ? ORDER BY scene_id', key).map((r) => r.scene_id)));
/** 단서 항목(clh) 목록: 키워드 찾기용 */
const clhItems = (g) => lazy(g, 'clhItems', () => g.all("SELECT item_id, scene_id, line_start, line_end, text, extra, subject_key, keyword_key FROM p1_items WHERE kind = 'clh' ORDER BY item_id")
  .map((r) => ({ ...r, keyword: parseJson(r.extra, {})?.keyword ?? '', order: sceneOrder(g, r.scene_id) })));
/** 묘사형 화자·작성자 항목 */
const labelItems = (g) => lazy(g, 'labelItems', () => g.all("SELECT * FROM p1_items WHERE kind IN ('dsp', 'dca') ORDER BY item_id").map((r) => ({ ...r })));

const nodeName = (g, key) => nodesOf(g).get(key)?.name ?? key;

// ---------------------------------------------------------------------------
// 이야기 찾기

const titleLabel = (g, tid) => { const t = titlesOf(g).get(tid); return t ? `${t.category_name ?? t.category} "${t.title}"` : tid; };
/** 인자로 받은 이야기: title_id 그대로, 아니면 제목·슬러그가 같은 것, 아니면 제목 일치 규칙으로 하나 */
const resolveTitle = (g, t) => {
  if (t === undefined || t === null || t === '') return { title_id: null };
  const titles = titlesOf(g);
  if (titles.has(t)) return { title_id: t };
  const sq = squashTitle(t);
  const exact = [...titles.values()].filter((x) => squashTitle(x.title) === sq || squashTitle(x.title_id.split('__')[1] ?? '') === sq);
  if (exact.length === 1) return { title_id: exact[0].title_id };
  const hits = exact.length ? exact.map((x) => x.title_id) : matchTitlesIn(t, titleMatchers(g));
  if (hits.length === 1) return { title_id: hits[0] };
  const cands = hits.length ? hits : [...titles.values()].filter((x) => squashTitle(x.title).includes(sq) || x.title_id.includes(t)).map((x) => x.title_id);
  return { error: `이야기를 하나로 정하지 못했다: "${t}"${cands.length ? ` — 후보: ${cands.slice(0, 8).join(', ')}` : ' — 맞는 이야기 없음'}. title에 title_id를 적어 다시 부른다` };
};

// ---------------------------------------------------------------------------
// 이름 맞추기(지시서 5절)

const scopeMatch = (node, rows, titleSet) => {
  if (!titleSet.size) return false;
  if (rows.some((r) => r.scope_title && titleSet.has(r.scope_title))) return true;
  if ((node?.scope_titles ?? []).some((t) => titleSet.has(t))) return true;
  return (node?.attrs?.title_ids ?? []).some((t) => titleSet.has(t));
};
/** 한 낱말(이름 행들)의 후보 대상: 범위 이름·일반 역할은 이야기가 맞을 때만. 정렬은 5절 3 */
const candidatesFromRows = (g, rows, titleSet) => {
  const nodes = nodesOf(g);
  const counts = recordCounts(g);
  const byNode = new Map();
  for (const r of rows) { if (!byNode.has(r.node_key)) byNode.set(r.node_key, []); byNode.get(r.node_key).push(r); }
  const out = [];
  let skipped = 0;
  for (const [key, rs] of byNode) {
    const node = nodes.get(key);
    if (!node) continue;
    const usable = rs.filter((r) => !r.scope_title || titleSet.has(r.scope_title));
    const generic = !!node.attrs?.is_generic_role;
    const match = scopeMatch(node, rs, titleSet);
    if (!usable.length || (generic && !match)) { skipped += 1; continue; }
    const kindRank = Math.min(...usable.map((r) => NAME_KIND_RANK[r.name_kind] ?? 99));
    const bestKind = usable.find((r) => (NAME_KIND_RANK[r.name_kind] ?? 99) === kindRank).name_kind;
    out.push({ node_key: key, name: node.name, kind: node.kind, entity_type: node.entity_type, qualifier: node.qualifier, name_kind: bestKind, scope_match: match, records: counts.get(key) ?? 0, _kr: kindRank });
  }
  out.sort((a, b) => (b.scope_match - a.scope_match) || a._kr - b._kr || b.records - a.records || cmpStr(a.node_key, b.node_key));
  for (const c of out) delete c._kr;
  return { candidates: out, skipped };
};

/**
 * 질문·글에서 대상 이름과 이야기를 찾는다.
 * → { text, titles, terms: [{ term, positions, candidates, ambiguous, scoped_skipped }] }
 */
export const matchNames = (g, text, { titles = [], singleLetter = true } = {}) => {
  const t = nfkc(text);
  const tl = t.toLowerCase();
  const foundTitles = [...new Set([...titles.filter((x) => titlesOf(g).has(x)), ...matchTitlesIn(t, titleMatchers(g))])].sort((a, b) => (titlesOf(g).get(a).title_order - titlesOf(g).get(b).title_order));
  const titleSet = new Set(foundTitles);
  const { byKey, keys } = nameIndex(g);
  const covered = new Array(tl.length).fill(false);
  const terms = [];
  for (const k of keys) {
    if (!tl.includes(k)) continue;
    const poss = [];
    for (const pos of termPositions(tl, k)) {
      let free = true;
      for (let i = pos; i < pos + k.length; i += 1) if (covered[i]) free = false;
      if (!free) continue;
      for (let i = pos; i < pos + k.length; i += 1) covered[i] = true;
      poss.push(pos);
    }
    if (!poss.length) continue;
    const { candidates, skipped } = candidatesFromRows(g, byKey.get(k), titleSet);
    terms.push({ term: t.slice(poss[0], poss[0] + k.length), key: k, positions: poss, candidates, ambiguous: candidates.length > 1, scoped_skipped: skipped });
  }
  // 한 글자 로마자 이름(1.3 R4): 긴 이름을 다 찾은 뒤, 원문이 대문자이고 앞뒤 경계가 맞고 다른 이름이 덮지 않은 자리만
  if (singleLetter) {
    for (const [k, x] of singleLetterIndex(g)) {
      const poss = [];
      for (let pos = t.indexOf(x.upper); pos >= 0; pos = t.indexOf(x.upper, pos + 1)) {
        if (covered[pos] || !singleLetterBoundary(t, pos)) continue;
        covered[pos] = true;
        poss.push(pos);
      }
      if (!poss.length) continue;
      const { candidates, skipped } = candidatesFromRows(g, x.rows, titleSet);
      terms.push({ term: t.slice(poss[0], poss[0] + 1), key: k, positions: poss, candidates, ambiguous: candidates.length > 1, scoped_skipped: skipped });
    }
  }
  terms.sort((a, b) => a.positions[0] - b.positions[0]);
  return { text: t, titles: foundTitles, terms };
};

/** 출연 표기 → 그 표기로 나온 장면(appearances.label. 이름 색인과 같은 고르기: NFKC·소문자·앞뒤 공백 없앰) */
const labelScenes = (g) => lazy(g, 'labelScenes', () => {
  const m = new Map();
  for (const r of g.all('SELECT scene_id, label FROM appearances WHERE label IS NOT NULL ORDER BY scene_id, item_id')) {
    const k = lower(r.label).trim();
    if (!k) continue;
    if (!m.has(k)) m.set(k, new Set());
    m.get(k).add(r.scene_id);
  }
  return m;
});
/** 그 표기가 적힌 장면 = 출연 표기가 그 이름인 장면 ∪ 그 표기가 Pass 1 항목(actor·subject·target)에 적힌 장면 */
const surfaceScenes = (g, key) => lazy(g, `surfaceScenes:${key}`, () => new Set([...(labelScenes(g).get(key) ?? []), ...(p1SurfaceScenes(g).get(key) ?? [])]));
/** 이름이 그 대상의 대표 이름(nodes.name)과 같은가(이름 색인과 같은 고르기로 견준다) */
const isNodeName = (g, key, nodeKey) => { const n = nodesOf(g).get(nodeKey); return !!n && lower(n.name).trim() === key; };
/**
 * 낱말의 장면 점수용 장면 집합(1.1 R1, 2차 고침): 표기가 적힌 장면 ∪ 이름이 대표 이름과 같은 후보의 출연 장면 전체.
 * 그 밖의 이름(대표 이름과 글자가 다른 표기·핸들·별칭·합쳐진 이름 등, 종류와 상관없이)은 표기가 적힌 장면만.
 * 후보가 없는 이름(이야기마다 다른 대상, R2)은 표기가 적힌 장면만(모든 이야기)
 */
const termScenes = (g, term) => lazy(g, `termScenes:${term.key}:${term.candidates.map((c) => c.node_key).join('|')}`, () => {
  const s = new Set(surfaceScenes(g, term.key));
  for (const c of term.candidates) if (isNodeName(g, term.key, c.node_key)) for (const sid of appearanceScenes(g, c.node_key)) s.add(sid);
  return s;
});
/** 1.0의 장면 집합(후보 전체의 출연 장면 ∪ Pass 1 표기 장면): 대상 고르기(개요·쌍의 순서)에만 쓴다. 1.1에서 대상 고르기는 그대로다 */
const selectScenes = (g, term) => lazy(g, `selectScenes:${term.key}:${term.candidates.map((c) => c.node_key).join('|')}`, () => {
  const s = new Set(p1SurfaceScenes(g).get(term.key) ?? []);
  for (const c of term.candidates) for (const sid of appearanceScenes(g, c.node_key)) s.add(sid);
  return s;
});
const idfOf = (g, n) => Math.log(sceneCount(g) / Math.max(1, n));

/**
 * 이름으로 안 잡히는 열쇠(1.1 R3·R8, v1.2의 나머지 열쇠): 호칭(foa text)·단서 낱말(clh keyword)·묘사형 화자(dsp actor)
 * ·이름 색인에 없는 출연 표기(appearances.label). 소문자 NFKC 열쇠 → { scenes, sources }. 두 글자 미만과 '?'만인 것은 뺀다(???는 따로)
 */
const KEY_SOURCES = ['address', 'clue', 'descriptor', 'surface', 'unknown'];
const KEY_SOURCE_LABEL = { address: '호칭', clue: '단서 낱말', descriptor: '묘사형 화자', surface: '표기', unknown: '미상 화자' };
const extraKeys = (g) => lazy(g, 'extraKeys', () => {
  const m = new Map();
  const add = (k0, sid, source) => {
    const k = lower(k0).trim();
    if (cps(k) < 2 || /^[?？]+$/.test(k)) return;
    if (!m.has(k)) m.set(k, { scenes: new Set(), sources: new Set() });
    const x = m.get(k);
    x.scenes.add(sid);
    x.sources.add(source);
  };
  for (const r of g.all("SELECT scene_id, text FROM p1_items WHERE kind = 'foa' AND text IS NOT NULL ORDER BY item_id")) add(r.text, r.scene_id, 'address');
  for (const x of clhItems(g)) add(x.keyword, x.scene_id, 'clue');
  for (const r of g.all("SELECT scene_id, actor FROM p1_items WHERE kind = 'dsp' AND actor IS NOT NULL ORDER BY item_id")) add(r.actor, r.scene_id, 'descriptor');
  const { byKey } = nameIndex(g);
  for (const [k, sids] of labelScenes(g)) if (!byKey.has(k)) for (const sid of sids) add(k, sid, 'surface');
  const keys = [...m.keys()].sort((a, b) => b.length - a.length || cmpStr(a, b));
  return { map: m, keys };
});
const unknownScenes = (g) => lazy(g, 'unknownScenes', () => new Set(g.all("SELECT DISTINCT scene_id FROM p1_items WHERE kind = 'unk' ORDER BY scene_id").map((r) => r.scene_id)));
const UNKNOWN_WORDS = /\?\?\?|미상|정체\s*불명/g;
const sourcesOrder = (set) => KEY_SOURCES.filter((s) => set.has(s));

// ---------------------------------------------------------------------------
// 기록 읽기(캐시)

const relRow = (g, id) => lazy(g, `D:${id}`, () => { const r = g.get('SELECT * FROM relations WHERE link_id = ?', id); return r ? { ...r } : null; });
const idRow = (g, id) => lazy(g, `B:${id}`, () => { const r = g.get('SELECT * FROM identities WHERE link_id = ?', id); return r ? { ...r } : null; });
const hookRow = (g, id) => lazy(g, `C:${id}`, () => { const r = g.get('SELECT * FROM hooks WHERE link_id = ?', id); return r ? { ...r } : null; });
const openRow = (g, id) => lazy(g, `O:${id}`, () => { const r = g.get('SELECT * FROM open_hooks WHERE item_id = ?', id); return r ? { ...r } : null; });
const itemRow = (g, id) => lazy(g, `P:${id}`, () => { const r = g.get('SELECT * FROM p1_items WHERE item_id = ?', id); return r ? { ...r } : null; });
const endRow = (g, key) => lazy(g, `E:${key}`, () => { const r = g.get('SELECT * FROM hook_ends WHERE end_key = ?', key); return r ? { ...r } : null; });
const evidenceOf = (g, id) => lazy(g, `ev:${id}`, () => g.all('SELECT * FROM evidence WHERE link_id = ? ORDER BY role, alt_index, seq', id).map((r) => ({ ...r })));
const claimantsOf = (g, id) => g.all('SELECT node_key, name FROM relation_claimants WHERE link_id = ? ORDER BY seq', id);
const prevOf = (g, id) => g.all('SELECT prev_link_id FROM relation_prev WHERE link_id = ? ORDER BY prev_link_id', id).map((r) => r.prev_link_id);
const subjectsOf = (g, id) => lazy(g, `subj:${id}`, () => g.all('SELECT * FROM identity_subjects WHERE link_id = ? ORDER BY seq', id).map((r) => ({ ...r, item: r.item_id ? itemRow(g, r.item_id) : null })));
const altsOf = (g, id) => g.all('SELECT * FROM alternatives WHERE link_id = ? ORDER BY alt_index', id).map((r) => ({ ...r }));
const lineText = (g, sid, n) => g.get('SELECT text FROM scene_lines WHERE scene_id = ? AND line_no = ?', sid, n)?.text ?? null;

/** 기록 하나의 정리: 끝점 대상, 근거 장면, 검증·확신도 */
const recordInfo = (g, kind, id) => lazy(g, `info:${kind}:${id}`, () => {
  const scenes = new Set();
  const ends = new Set();
  const lines = [];
  let row;
  const addEv = (ev) => { for (const e of ev) if (e.role !== 'alternative' && e.scene_id) { scenes.add(e.scene_id); lines.push(e); } };
  if (kind === 'D') {
    row = relRow(g, id);
    if (!row) return null;
    ends.add(row.subject_key); ends.add(row.target_key);
    addEv(evidenceOf(g, id));
  } else if (kind === 'B') {
    row = idRow(g, id);
    if (!row) return null;
    if (row.target_key) ends.add(row.target_key);
    addEv(evidenceOf(g, id));
    for (const s of subjectsOf(g, id)) if (s.item) scenes.add(s.item.scene_id);
  } else if (kind === 'C') {
    row = hookRow(g, id);
    if (!row) return null;
    addEv(evidenceOf(g, id));
    for (const ek of [row.subject_end, row.target_end]) {
      const e = endRow(g, ek);
      if (!e) continue;
      scenes.add(e.scene_id);
      const items = [e.item_id, ...g.all('SELECT item_id FROM hook_end_items WHERE end_key = ? ORDER BY item_id', ek).map((x) => x.item_id)].filter(Boolean);
      for (const it of items) { const p = itemRow(g, it); if (p?.subject_key) ends.add(p.subject_key); if (p?.keyword_key) ends.add(p.keyword_key); }
    }
  } else if (kind === 'O') {
    row = openRow(g, id);
    if (!row) return null;
    scenes.add(row.scene_id);
    const p = itemRow(g, id);
    if (p?.subject_key) ends.add(p.subject_key);
    if (p?.keyword_key) ends.add(p.keyword_key);
  } else if (kind === 'P') {
    row = itemRow(g, id);
    if (!row) return null;
    scenes.add(row.scene_id);
    for (const k of [row.actor_key, row.subject_key, row.target_key, row.keyword_key]) if (k) ends.add(k);
  }
  const validated = kind === 'P' ? 0 : kind === 'O' ? 0 : row.semantic_validated ? 1 : 0;
  return { kind, id, row, scenes, ends, ev: lines, validated, conf: kind === 'P' || kind === 'O' ? 3 : confRank(row.confidence), tier: kind === 'P' || kind === 'O' ? 3 : tierRank(row.evidence_tier) };
});

// ---------------------------------------------------------------------------
// 글로 옮기기(지시서 4절)

/** 결과 하나를 만드는 동안 걸린 이야기·대상·원문 줄을 모은다 */
const newCtx = () => ({ titles: new Set(), nodes: new Set(), lines: [], refs: [] });
/** 여러 ctx를 하나로 */
const mergeCtx = (...xs) => {
  const c = newCtx();
  for (const x of xs) { for (const t of x.titles) c.titles.add(t); for (const n of x.nodes) c.nodes.add(n); c.lines.push(...x.lines); c.refs.push(...x.refs); }
  return c;
};
const touchScene = (g, ctx, sid) => { const t = titleOfScene(g, sid); if (t) ctx.titles.add(t); };
const sceneInfo = (g, sid) => {
  const s = scenesOf(g).get(sid);
  if (!s) return '';
  const t = titlesOf(g).get(s.title_id);
  const parts = [];
  if (t?.title) parts.push(t.title);
  if (s.history_order !== null && s.history_order !== undefined) parts.push(`공식 연표 ${s.history_order}`);
  if (s.release_date) parts.push(`공개 ${s.release_date}`);
  return parts.length ? ` (${parts.join(' · ')})` : '';
};
const endLabel = (g, ctx, key, recName) => {
  const node = nodesOf(g).get(key);
  if (key) ctx.nodes.add(key);
  const name = node?.name ?? recName ?? key ?? '(없음)';
  let s = name;
  if (recName && nfkc(recName).trim() !== nfkc(name).trim()) s += `(기록 표기: ${recName})`;
  if (node?.kind === 'provisional') s += '(미등록 대상)';
  return s;
};
/** 위치만 적는 근거: 적은 위치는 refs에 담는다 */
const positions = (g, ctx, evs) => {
  for (const e of evs) touchScene(g, ctx, e.scene_id);
  const shown = evs.slice(0, LIMITS.positionList);
  for (const e of shown) if (e.line_start != null) ctx.refs.push({ scene_id: e.scene_id, from: e.line_start, to: e.line_end ?? e.line_start });
  const ps = shown.map((e) => loc(e.scene_id, e.line_start, e.line_end));
  return evs.length > shown.length ? `${ps.join(', ')} …외 ${evs.length - shown.length}곳` : ps.join(', ');
};
/**
 * 인용 하나: 120자에서 자르고, 실제로 보인 줄은 lines에, 잘려 안 보인 뒤쪽 줄은 refs에 담는다.
 * 인용이 줄마다 " / "로 이어진 꼴이고 조각 수가 줄 수와 같으면 보인 조각만큼 줄을 센다. 아니면 첫 줄만 보인 것으로 친다
 */
const quoteSpan = (ctx, sid, a, b, raw) => {
  const full = cleanQuote(raw);
  if (a != null) {
    const to = b ?? a;
    if (cps(full) <= LIMITS.quoteChars) ctx.lines.push({ scene_id: sid, from: a, to });
    else {
      const segs = full.split(' / ');
      let k = 1;
      if (segs.length === to - a + 1) { k = 0; let used = 0; for (const x of segs) { if (used >= LIMITS.quoteChars) break; k += 1; used += cps(x) + 3; } k = Math.max(1, k); }
      ctx.lines.push({ scene_id: sid, from: a, to: Math.min(to, a + k - 1) });
      if (a + k <= to) ctx.refs.push({ scene_id: sid, from: a + k, to });
    }
  }
  return `"${cut(full, LIMITS.quoteChars)}"`;
};
const quotedEvidence = (g, ctx, e, label) => {
  touchScene(g, ctx, e.scene_id);
  return `  ${label}: ${loc(e.scene_id, e.line_start, e.line_end)}${sceneInfo(g, e.scene_id)} ${quoteSpan(ctx, e.scene_id, e.line_start, e.line_end, e.quote)}`;
};
/** 근거 줄들: 지지 근거 앞 두 곳은 인용, 나머지는 위치만. 반대·기준 근거는 위치만 */
const evidenceLines = (g, ctx, ev, { quoted = LIMITS.quotedEvidence, supportLabel = '근거' } = {}) => {
  const out = [];
  const sup = ev.filter((e) => e.role === 'supporting');
  for (const e of sup.slice(0, quoted)) out.push(quotedEvidence(g, ctx, e, supportLabel));
  if (sup.length > quoted) out.push(`  ${supportLabel} 외 ${sup.length - quoted}곳: ${positions(g, ctx, sup.slice(quoted))}`);
  const con = ev.filter((e) => e.role === 'contradicting');
  if (con.length) out.push(`  반대 근거: ${positions(g, ctx, con)}`);
  const anc = ev.filter((e) => e.role === 'anchor');
  if (anc.length) out.push(`  기준 줄: ${positions(g, ctx, anc)}`);
  return out;
};

/** 관계 기록(4.1). head면 첫 줄만 */
export const formatRelation = (g, id, ctx = newCtx(), { head = false } = {}) => {
  const r = relRow(g, id);
  if (!r) return [`[관계 ${id}] (그래프에 없음)`];
  const pre = [];
  if (!r.semantic_validated) pre.push('[미검증]');
  if (r.context_scope !== 'canon') pre.push(LABELS.context_scope[r.context_scope] ?? `[${r.context_scope}]`);
  const claimants = claimantsOf(g, id);
  for (const c of claimants) if (c.node_key) ctx.nodes.add(c.node_key);
  const claim = r.epistemic_status === 'claimed' ? `주장(${claimants.length ? claimants.map((c) => c.name ?? nodeName(g, c.node_key)).join('·') : '화자 미상'})` : '성립';
  const parts = [
    `${endLabel(g, ctx, r.subject_key, r.subject_name)} ${r.bidirectional ? '↔' : '→'} ${endLabel(g, ctx, r.target_key, r.target_name)}`,
    LABELS.relation_type[r.relation_type] ?? r.relation_type,
    claim,
    LABELS.context_scope[r.context_scope] ?? r.context_scope,
    LABELS.temporal_anchor[r.temporal_anchor] ?? r.temporal_anchor,
    LABELS.progression[r.progression] ?? r.progression,
  ];
  for (const t of parseJson(r.titles, [])) ctx.titles.add(t);
  const l1 = `${pre.length ? `${pre.join(' ')} ` : ''}[관계 ${id}] ${parts.join(' · ')}`;
  if (head) return [l1];
  const tail = [];
  const prev = prevOf(g, id);
  if (prev.length) tail.push(`앞 기록 ${prev.join(', ')}`);
  const ob = LABELS.order_basis[r.order_basis];
  if (ob) tail.push(ob);
  const out = [l1, `  확신도 ${r.confidence} · ${LABELS.evidence_tier[r.evidence_tier] ?? r.evidence_tier} · ${r.semantic_validated ? 'Pass 3 검증' : '[미검증]'}${tail.length ? ` · ${tail.join(' · ')}` : ''}`];
  if (r.rationale) out.push(`  설명: ${cut(oneLine(r.rationale), LIMITS.rationaleChars)}`);
  out.push(...evidenceLines(g, ctx, evidenceOf(g, id)));
  out.push(...altLines(g, ctx, id));
  return out;
};

const altLines = (g, ctx, id) => altsOf(g, id).map((a) => {
  let name = a.name;
  if (a.candidate_key?.startsWith('entity:') || a.candidate_key?.startsWith('term:')) { name = nodesOf(g).get(a.candidate_key)?.name ?? name ?? a.candidate_key; ctx.nodes.add(a.candidate_key); }
  if (!name) name = a.candidate_key;
  return `  대안: ${name}${a.why ? ` — 까닭 ${cut(oneLine(a.why), LIMITS.whyChars)}` : ''} (${a.source === 'pass3' ? 'Pass 3 대안 후보' : '기록에 적힌 대안'})`;
});

/** 정체 기록의 주체 표시 */
const subjectLabel = (g, ctx, s) => {
  const it = s.item;
  if (!it) return `(주체 ${s.unknown_id ?? s.item_id ?? '?'})`;
  touchScene(g, ctx, it.scene_id);
  if (it.kind === 'dca') {
    const voices = parseJson(it.extra, {})?.voices ?? [];
    if (s.voice_index !== null && s.voice_index !== undefined) return `문서 목소리 "${voices[s.voice_index] ?? `#${s.voice_index}`}" (${it.scene_id}, 작성자 ${it.actor ? `"${it.actor}"` : '이름 없음'})`;
    return `문서 작성자 ${it.actor ? `"${it.actor}"` : '(이름 없음)'} (${it.scene_id})`;
  }
  return `${quoteSpan(ctx, it.scene_id, it.line_start, it.line_end, it.quote ?? it.text)} (${loc(it.scene_id, it.line_start, it.line_end)}, ${it.actor ?? '???'})`;
};
const identityTarget = (g, ctx, r) => {
  if (r.link_type === 'crowd' || r.verdict === '군중·엑스트라') return '군중으로 분류(정체를 찾지 않음) [미검증]';
  if (r.verdict === '판단 보류') return r.target_key ? `정체 미정(거론된 후보: ${endLabel(g, ctx, r.target_key, r.target_name)})` : '정체 미정';
  return `${endLabel(g, ctx, r.target_key, r.target_name)} · ${r.verdict}`;
};
/** 정체 기록(4.2) */
export const formatIdentity = (g, id, ctx = newCtx(), { head = false } = {}) => {
  const r = idRow(g, id);
  if (!r) return [`[정체 ${id}] (그래프에 없음)`];
  ctx.titles.add(r.title_id);
  const subs = subjectsOf(g, id);
  const crowd = r.link_type === 'crowd' || r.verdict === '군중·엑스트라';
  const pre = !r.semantic_validated && !crowd ? '[미검증] ' : '';
  const first = subs.length ? subjectLabel(g, ctx, subs[0]) : '(주체 없음)';
  const l1 = `${pre}[정체 ${id}] ${first}${subs.length > 1 ? ` 외 ${subs.length - 1}줄` : ''} → ${identityTarget(g, ctx, r)}`;
  if (head) return [l1];
  const out = [l1, `  확신도 ${r.confidence} · ${LABELS.evidence_tier[r.evidence_tier] ?? r.evidence_tier} · ${r.semantic_validated ? 'Pass 3 검증' : '[미검증]'}`];
  if (r.rationale) out.push(`  설명: ${cut(oneLine(r.rationale), LIMITS.rationaleChars)}`);
  const ev = evidenceOf(g, id);
  const sup = ev.filter((e) => e.role === 'supporting');
  const rev = sup.filter((e) => e.reveals_identity === 1);
  const other = sup.filter((e) => e.reveals_identity !== 1);
  for (const e of rev.slice(0, LIMITS.quotedEvidence)) out.push(`${quotedEvidence(g, ctx, e, '공개 근거')}   (정체가 드러나는 줄)`);
  if (rev.length > LIMITS.quotedEvidence) out.push(`  공개 근거 외 ${rev.length - LIMITS.quotedEvidence}곳: ${positions(g, ctx, rev.slice(LIMITS.quotedEvidence))}`);
  // 공개 근거가 없으면 그 밖 근거 앞 두 곳을 인용한다
  const qn = rev.length ? 0 : LIMITS.quotedEvidence;
  for (const e of other.slice(0, qn)) out.push(quotedEvidence(g, ctx, e, '근거'));
  if (other.length > qn) out.push(`  그 밖 근거: ${positions(g, ctx, other.slice(qn))}`);
  const con = ev.filter((e) => e.role === 'contradicting');
  if (con.length) out.push(`  반대 근거: ${positions(g, ctx, con)}`);
  out.push(...altLines(g, ctx, id));
  if (r.verdict === '판단 보류') {
    const hints = parseJson(r.search_hints, []);
    if (hints.length) out.push(`  찾을 낱말: ${hints.join(', ')}`);
  }
  return out;
};

const endDisplay = (g, ctx, key, { quote = true } = {}) => {
  const e = endRow(g, key);
  if (!e) return key;
  touchScene(g, ctx, e.scene_id);
  const it = e.item_id ? itemRow(g, e.item_id) : null;
  const kw = it?.kind === 'clh' ? parseJson(it.extra, {})?.keyword : null;
  const q = quote ? it?.quote ?? (e.line_start != null ? lineText(g, e.scene_id, e.line_start) : null) : null;
  // 인용 없이 위치만 적은 끝점(공개 쪽)은 refs
  if (!q && e.line_start != null) ctx.refs.push({ scene_id: e.scene_id, from: e.line_start, to: e.line_end ?? e.line_start });
  return `${kw ? `「${kw}」 ` : ''}${loc(e.scene_id, e.line_start, e.line_end)}${q ? ` ${quoteSpan(ctx, e.scene_id, e.line_start, e.line_end, q)}` : ''}`;
};
const HOOK_VERDICT = { '같은 대상': '같은 대상', '판단 보류': '약한 연결(판단 보류)', '다른 대상': '같은 대상 아님(기계 후보 기각, 미검증)' };
/** 단서 연결(4.3) */
export const formatHook = (g, id, ctx = newCtx(), { head = false } = {}) => {
  const r = hookRow(g, id);
  if (!r) return [`[단서 ${id}] (그래프에 없음)`];
  let a; let b;
  if (r.clue_side === 'target') a = `단서 ${endDisplay(g, ctx, r.target_end)} ↔ 공개 ${endDisplay(g, ctx, r.subject_end, { quote: false })}`;
  else if (r.clue_side === 'subject') a = `단서 ${endDisplay(g, ctx, r.subject_end)} ↔ 공개 ${endDisplay(g, ctx, r.target_end, { quote: false })}`;
  else { a = `끝 ${endDisplay(g, ctx, r.subject_end)}`; b = `끝 ${endDisplay(g, ctx, r.target_end, { quote: false })}`; }
  const pre = !r.semantic_validated && r.verdict !== '다른 대상' ? '[미검증] ' : '';
  const parts = [b ? `${a} ↔ ${b}` : a, HOOK_VERDICT[r.verdict] ?? r.verdict];
  if (r.release_result) parts.push(`공개 앞뒤: ${r.release_result}`);
  const l1 = `${pre}[단서 ${id}] ${parts.join(' · ')}`;
  if (head) return [l1];
  const out = [l1, `  확신도 ${r.confidence} · ${LABELS.evidence_tier[r.evidence_tier] ?? r.evidence_tier} · ${r.pass3_status === 'hand_checked' ? '원문 확인' : r.semantic_validated ? 'Pass 3 검증' : '[미검증]'}`];
  if (r.rationale) out.push(`  설명: ${cut(oneLine(r.rationale), LIMITS.rationaleChars)}`);
  out.push(...evidenceLines(g, ctx, evidenceOf(g, id)));
  out.push(...altLines(g, ctx, id));
  return out;
};

/** 아직 안 풀린 단서(Pass 2 판정). 손 규칙(hook_answers, C90)이 일부를 푼 것은 원문 확인 */
export const formatOpenHook = (g, itemId, ctx = newCtx(), { head = false } = {}) => {
  const r = openRow(g, itemId);
  if (!r) return [`[안 풀린 단서 ${itemId}] (그래프에 없음)`];
  touchScene(g, ctx, r.scene_id);
  const it = itemRow(g, itemId);
  const l1 = `[안 풀린 단서 ${itemId}] ${r.keyword ?? ''} — ${r.status} · ${loc(r.scene_id, it?.line_start, it?.line_end)}  (${parseJson(r.clue_links, []).some((x) => x.startsWith('C90__')) ? '원문 확인' : 'Pass 2 판정'})`;
  if (head || !r.note) return [l1];
  return [l1, `  ${cut(oneLine(r.note), LIMITS.rationaleChars)}`];
};

/** Pass 1 항목(4.4). 모두 [Pass 1 추출]로 시작한다 */
export const formatP1 = (g, itemId, ctx = newCtx()) => {
  const it = itemRow(g, itemId);
  if (!it) return [`[Pass 1 추출] ${itemId} (그래프에 없음)`];
  touchScene(g, ctx, it.scene_id);
  const where = loc(it.scene_id, it.line_start, it.line_end);
  const name = (raw, key) => { if (key) ctx.nodes.add(key); const n = key ? nodeName(g, key) : null; return n && raw && nfkc(n) !== nfkc(raw) ? `${raw}(=${n})` : (raw ?? n ?? '?'); };
  const claim = it.subtype === 'character_claim' ? ` · 인물 주장(${name(it.actor, it.actor_key)})` : it.subtype === 'established_event' ? ' · 사건으로 적힘' : '';
  const quoteIt = () => quoteSpan(ctx, it.scene_id, it.line_start, it.line_end, it.quote ?? it.text);
  switch (it.kind) {
    case 'foa': return [`[Pass 1 추출] 호칭 ${name(it.actor, it.actor_key)} → ${name(it.target, it.target_key)}: "${it.text}" · ${where}`];
    case 'rln': return [`[Pass 1 추출] 관계 메모 ${name(it.subject, it.subject_key)} → ${name(it.target, it.target_key)}: ${cut(oneLine(it.text), LIMITS.rationaleChars)}${claim} · ${where}`];
    case 'eac': return [`[Pass 1 추출] 사건·주장 ${name(it.actor, it.actor_key)}: ${cut(oneLine(it.text), LIMITS.rationaleChars)}${claim} · ${where}`];
    case 'clh': return [`[Pass 1 추출] 단서 메모 ${cut(oneLine(it.text), LIMITS.rationaleChars)} · ${where}`];
    case 'unk': return [`[Pass 1 추출] 미상 화자 ??? ${quoteIt()} · ${where}`];
    case 'dsp': return [`[Pass 1 추출] 묘사형 화자 ${it.actor} ${quoteIt()} · ${where}`];
    case 'dca': return [`[Pass 1 추출] 문서 작성자 ${it.actor ? `"${it.actor}"` : '(이름 없음)'} · ${it.scene_id}`];
    default: return [`[Pass 1 추출] ${it.kind} ${cut(oneLine(it.text), LIMITS.rationaleChars)} · ${where}`];
  }
};

const formatRecord = (g, kind, id, ctx, opts = {}) => {
  if (kind === 'D') return formatRelation(g, id, ctx, opts);
  if (kind === 'B') return formatIdentity(g, id, ctx, opts);
  if (kind === 'C') return formatHook(g, id, ctx, opts);
  if (kind === 'O') return formatOpenHook(g, id, ctx, opts);
  return formatP1(g, id, ctx);
};

/**
 * 줄인 꼴(6절 머리말): 머리줄 + 설명 160자 + 첫 지지 근거의 위치만(인용 없음 → refs).
 * 정체 기록은 공개 근거가 있으면 그것을 첫 근거로 친다
 */
const formatShort = (g, kind, id, ctx) => {
  const out = [formatRecord(g, kind, id, ctx, { head: true })[0]];
  const row = kind === 'D' ? relRow(g, id) : kind === 'B' ? idRow(g, id) : kind === 'C' ? hookRow(g, id) : null;
  if (!row) return out;
  if (row.rationale) out.push(`  설명: ${cut(oneLine(row.rationale), LIMITS.shortRationale)}`);
  const sup = evidenceOf(g, id).filter((e) => e.role === 'supporting');
  const first = (kind === 'B' ? sup.find((e) => e.reveals_identity === 1) : null) ?? sup[0];
  if (first) out.push(`  근거 위치: ${positions(g, ctx, [first])}${sup.length > 1 ? ` (근거 모두 ${sup.length}곳)` : ''}`);
  return out;
};

/**
 * 쪽 나누기(6절 머리말): 머리 + 덩어리들을 LIMITS.toolChars 안에 넣고 못 낸 것은 다음 쪽으로 넘긴다.
 * - head(p) → { lines, ctx }: 쪽마다의 머리. blocks: [{ section, lines, ctx, count, weight }]
 * - 쪽마다 덩어리 수 상한(weight 합 maxWeight), 글자 상한. 덩어리 하나가 상한을 넘으면 그 덩어리의 뒤 줄을 자른다
 * - firstPageEnd를 주면 1쪽은 그 덩어리까지로 정한다(쌍의 사슬 보존 1쪽)
 * - 같은 입력이면 같은 쪽 나눔. → { text, ctx, page, pages, from, to } 또는 { error }
 */
const paginate = (g, { head, blocks, page = 1, maxWeight = Infinity, firstPageEnd = null, budget = LIMITS.toolChars, extraTail = [] }) => {
  const render = (p, start, end) => {
    const h = head(p);
    const ctx = mergeCtx(h.ctx, ...blocks.slice(start, end).map((b) => b.ctx));
    const out = [...h.lines];
    let last;
    for (let i = start; i < end; i += 1) {
      const b = blocks[i];
      if (b.section && b.section !== last) out.push(i === start && i > 0 && blocks[i - 1].section === b.section ? `${b.section} (앞 쪽에 이어서)` : b.section);
      last = b.section;
      out.push(...b.lines);
    }
    if (end < blocks.length) {
      const n = blocks.slice(end).reduce((x, b) => x + (b.count ?? 1), 0);
      out.push(`…(${n}건 남음. page=${p + 1})`);
    }
    out.push(...extraTail, ...tailLines(g, ctx));
    return { text: out.join('\n'), ctx };
  };
  const pages = [];
  let start = 0;
  do {
    const p = pages.length + 1;
    let end = start;
    let res = null;
    if (p === 1 && firstPageEnd !== null) { end = Math.max(Math.min(firstPageEnd, blocks.length), Math.min(1, blocks.length)); res = render(p, start, end); }
    else {
      let w = 0;
      while (end < blocks.length) {
        const bw = blocks[end].weight ?? 1;
        if (end > start && w + bw > maxWeight) break;
        const r = render(p, start, end + 1);
        if (end > start && r.text.length > budget) break;
        w += bw; end += 1; res = r;
        if (r.text.length > budget) break;
      }
      if (!res) res = render(p, start, end);
    }
    // 덩어리 하나만으로 상한을 넘으면 그 덩어리의 뒤 줄을 잘라 맞춘다
    if (res.text.length > budget && end - start === 1) {
      const b = blocks[start];
      const n = b.lines.length;
      blocks[start] = { ...b, lines: [...b.lines] };
      const cutTo = (k) => { blocks[start].lines = [...b.lines.slice(0, k), `  (이 항목은 ${budget.toLocaleString('en-US')}자 상한으로 뒤 ${n - k}줄을 뺐다)`]; return render(p, start, end); };
      for (let k = n - 1; k >= 1 && res.text.length > budget; k -= 1) res = cutTo(k);
    }
    pages.push({ start, end, res });
    start = end;
  } while (start < blocks.length);
  if (page > pages.length) return { error: `page ${page}는 없다(모두 ${pages.length}쪽)` };
  const x = pages[page - 1];
  return { text: x.res.text, ctx: x.res.ctx, page, pages: pages.length, from: x.start, to: x.end };
};
const block = (section, f, { count = 1, weight } = {}) => { const ctx = newCtx(); const lines = f(ctx); return { section, lines, ctx, count, weight: weight ?? count }; };

/** 결과 끝에 붙이는 줄: 주의 글, 그래프 미반영 이야기 */
const tailLines = (g, ctx) => {
  const out = [];
  const cau = cautionsOf(g);
  for (const k of [...ctx.nodes].sort(cmpStr)) for (const t of cau.get(k) ?? []) out.push(`주의: ${nodeName(g, k)} — ${t}`);
  const titles = titlesOf(g);
  const lv = [...ctx.titles].filter((t) => titles.has(t) && titles.get(t).graph_level !== 'pass3').sort((a, b) => titles.get(a).title_order - titles.get(b).title_order);
  for (const t of lv) {
    const x = titles.get(t);
    out.push(`그래프 미반영: ${x.category_name ?? x.category} "${x.title}"(${LABELS.graph_level[x.graph_level] ?? x.graph_level}) — 이 이야기의 관계·단서 기록이 없다는 것은 작중에 없다는 뜻이 아니다.`);
  }
  return out;
};
const unreflected = (g, ctx) => [...ctx.titles].filter((t) => titlesOf(g).get(t) && titlesOf(g).get(t).graph_level !== 'pass3').sort(cmpStr);

// ---------------------------------------------------------------------------
// 대상 하나로 풀기(도구 인자 name_or_id)

const candidateLine = (g, c) => {
  const n = nodesOf(g).get(c.node_key);
  const scope = n?.scope === 'title' ? `범위 ${(n.scope_titles ?? []).join(', ')}` : '범위 전체';
  return `  - ${n?.name ?? c.node_key}${n?.qualifier ? ` (${n.qualifier})` : ''} · ${n?.entity_type ?? '종류 없음'} · ${scope} · 기록 ${recordCounts(g).get(c.node_key) ?? 0} · node_key ${c.node_key}`;
};
/** → { node_key } | { candidates, note } | { error } */
const resolveEntity = (g, nameOrId, titleId) => {
  const nodes = nodesOf(g);
  if (nodes.has(nameOrId)) return { node_key: nameOrId };
  const titleSet = new Set(titleId ? [titleId] : []);
  const { byKey, byVk } = nameIndex(g);
  let rows = byKey.get(lower(nameOrId).trim()) ?? byVk.get(variantKey(nameOrId)) ?? null;
  let via = 'name';
  if (!rows) {
    const m = matchNames(g, nameOrId, { titles: titleId ? [titleId] : [] });
    const t = m.terms.find((x) => x.candidates.length || x.scoped_skipped);
    if (t) { rows = byKey.get(t.key) ?? singleLetterIndex(g).get(t.key)?.rows; via = `낱말 "${t.term}"`; }
  }
  if (!rows) return { notFound: true, similar: similarNames(g, nameOrId) };
  const { candidates } = candidatesFromRows(g, rows, titleSet);
  if (candidates.length === 1) return { node_key: candidates[0].node_key, via };
  if (candidates.length > 1) {
    const sm = candidates.filter((c) => c.scope_match);
    if (titleId && sm.length === 1) return { node_key: sm[0].node_key, via };
    return { candidates, note: `같은 이름 여러 대상(${candidates.length}). node_key로 다시 부른다` };
  }
  // 범위 이름뿐인데 이야기를 모른다: 범위 대상을 모두 후보로 낸다(고르지 않는다)
  const all = candidatesFromRows(g, rows, new Set(rows.map((r) => r.scope_title).filter(Boolean))).candidates;
  if (!all.length) return { notFound: true, similar: similarNames(g, nameOrId) };
  return { candidates: all, note: `이야기마다 다른 대상인 이름이다(${all.length}). title을 주거나 node_key로 다시 부른다` };
};

const bigrams = (s) => { const a = [...s]; const out = new Set(); if (a.length === 1) out.add(a[0]); for (let i = 0; i + 1 < a.length; i += 1) out.add(a[i] + a[i + 1]); return out; };
/**
 * 비슷한 이름(지시서 5절 6): variantKey 글자열의 두 글자 묶음 Dice 계수 0.5 이상, 높은 순 → 기록 수 많은 순 → 이름 순. 5개까지.
 * 후보만 낸다. 스스로 골라 그 대상의 결과를 내지 않는다. 첫 묶음은 쓰지 않는다
 */
export const similarNames = (g, name, { limit = 5, min = 0.5 } = {}) => {
  const vk = variantKey(name);
  if (!vk) return [];
  const A = bigrams(vk);
  const counts = recordCounts(g);
  const seen = new Map();
  for (const [k, rows] of nameIndex(g).byVk) {
    if (!k || /^[?？]+$/.test(k)) continue;
    const Bs = bigrams(k);
    let inter = 0;
    for (const x of A) if (Bs.has(x)) inter += 1;
    const dice = (2 * inter) / (A.size + Bs.size);
    if (dice < min) continue;
    for (const r of rows) {
      const id = `${r.name}\u0000${r.node_key}`;
      const cur = seen.get(id) ?? { name: r.name, node_key: r.node_key, dice, records: counts.get(r.node_key) ?? 0, scopes: new Set() };
      if (r.scope_title) cur.scopes.add(r.scope_title); else cur.global = true;
      seen.set(id, cur);
    }
  }
  return [...seen.values()].sort((a, b) => b.dice - a.dice || b.records - a.records || cmpStr(a.name, b.name) || cmpStr(a.node_key, b.node_key)).slice(0, limit)
    .map((x) => ({ name: x.name, node_key: x.node_key, score: Number(x.dice.toFixed(3)), records: x.records, scope: x.global ? null : [...x.scopes].sort(cmpStr) }));
};
const notFoundText = (label, nameOrId, similar) => `${label}이름 "${nameOrId}"을 찾지 못함. ${similar.length ? `비슷한 이름: ${similar.map((s) => `${s.name}(${s.node_key}${s.scope ? `, 범위 ${s.scope.join('·')}` : ''})`).join(', ')}` : '비슷한 이름도 없음'} — 맞는 것이 있으면 node_key로 다시 부르고, 없으면 search_lore로 원문을 찾아볼 것`;
const candidatesText = (g, head, res) => [head, `${res.note}:`, ...res.candidates.slice(0, LIMITS.candidateList).map((c) => candidateLine(g, c)), ...(res.candidates.length > LIMITS.candidateList ? [`  …외 ${res.candidates.length - LIMITS.candidateList}개`] : [])].join('\n');

// ---------------------------------------------------------------------------
// 글귀 찾기(search_lore·first_pack 공용)

/**
 * FTS(trigram)로 찾을 조각: 문장부호·띄어쓰기로 나눈 세 글자 이상 조각. 그런 조각이 없으면(예: "검은 물을 덮은 소녀")
 * 띄어쓰기는 살려 문장부호로만 나눈 조각(세 글자 이상)으로 찾는다. 맞은 줄은 뒤에서 문장부호·띄어쓰기를 뺀 꼴로 다시 거른다
 */
const ftsPieces = (unit) => {
  const a = nfkc(unit).split(/[^\p{L}\p{N}]+/u).filter((p) => cps(p) >= 3);
  if (a.length) return a;
  return nfkc(unit).split(/[^\p{L}\p{N}\s]+/u).map((p) => p.trim().replace(/\s+/g, ' ')).filter((p) => cps(p) >= 3);
};
/** 한 글귀가 맞은 줄: 문장부호·띄어쓰기를 뺀 꼴로 통째 포함. → { hits: [{line_id, scene_id, line_no, text, speaker}], total, capped } */
const unitLines = (g, unit, { scopeScenes = null } = {}) => lazy(g, `unit:${unit}:${scopeScenes ? [...scopeScenes].join(',') : ''}`, () => {
  const sq = squash(unit);
  if (!sq) return { hits: [], total: 0, capped: false, fts: false };
  const pieces = ftsPieces(unit);
  if (pieces.length) {
    const q = pieces.map((p) => `"${p.replace(/"/g, '""')}"`).join(' AND ');
    const total = g.get('SELECT count(*) AS n FROM fts_lines WHERE fts_lines MATCH ?', q).n;
    const sql = 'SELECT l.line_id, l.scene_id, l.line_no, l.text, l.speaker FROM fts_lines f JOIN scene_lines l ON l.line_id = f.rowid WHERE fts_lines MATCH ?';
    let rows;
    let capped = false;
    if (total <= LIMITS.ftsFetch) rows = g.all(`${sql} ORDER BY l.line_id`, q);
    else {
      // 많으면 앞에서부터 자르되 몫 분류 줄은 따로 같은 수만큼 읽는다(유실물이 잘리지 않게)
      capped = true;
      const cats = [...QUOTA_CATEGORIES].map((c) => `'${c}'`).join(', ');
      const a = g.all(`${sql} ORDER BY l.line_id LIMIT ${LIMITS.ftsFetch}`, q);
      const b = g.all(`SELECT l.line_id, l.scene_id, l.line_no, l.text, l.speaker FROM fts_lines f JOIN scene_lines l ON l.line_id = f.rowid JOIN scenes s ON s.scene_id = l.scene_id JOIN titles t ON t.title_id = s.title_id WHERE fts_lines MATCH ? AND t.category IN (${cats}) ORDER BY l.line_id LIMIT ${LIMITS.ftsFetch}`, q);
      const seen = new Set(a.map((r) => r.line_id));
      rows = [...a, ...b.filter((r) => !seen.has(r.line_id))].sort((x, y) => x.line_id - y.line_id);
    }
    const hits = rows.filter((r) => squash(r.text).includes(sq) && (!scopeScenes || scopeScenes.has(r.scene_id))).map((r) => ({ ...r }));
    return { hits, total: capped ? Math.max(total, hits.length) : hits.length, capped, fts: true };
  }
  // 세 글자 미만: 범위가 정해졌을 때만 그 장면들에서 부분 일치
  if (!scopeScenes) return { hits: [], total: 0, capped: false, fts: false, skipped: true };
  const scenes = [...scopeScenes].sort((a, b) => sceneOrder(g, a) - sceneOrder(g, b));
  const use = scenes.slice(0, LIMITS.shortScopeScenes);
  const hits = [];
  for (const sid of use) for (const r of g.all('SELECT line_id, scene_id, line_no, text, speaker FROM scene_lines WHERE scene_id = ? AND instr(lower(text), ?) > 0 ORDER BY line_no', sid, lower(unit))) if (squash(r.text).includes(sq)) hits.push({ ...r });
  return { hits, total: hits.length, capped: scenes.length > use.length, fts: false };
});

/** 줄 → 그 줄을 근거로 쓴 기록, 그 줄의 Pass 1 항목, 그 줄의 ???가 주체인 정체 기록 */
const recordsAtLine = (g, sid, n) => lazy(g, `atLine:${sid}:${n}`, () => {
  const out = [];
  for (const r of g.all("SELECT DISTINCT link_id FROM evidence WHERE scene_id = ? AND line_start <= ? AND line_end >= ? AND role != 'alternative' ORDER BY link_id", sid, n, n)) {
    const k = r.link_id.startsWith('B') ? 'B' : r.link_id.startsWith('C') ? 'C' : 'D';
    out.push([k, r.link_id]);
  }
  for (const it of g.all('SELECT item_id, kind FROM p1_items WHERE scene_id = ? AND line_start <= ? AND ifnull(line_end, line_start) >= ? ORDER BY item_id', sid, n, n)) {
    if (it.kind === 'unk' || it.kind === 'dsp') for (const b of g.all('SELECT DISTINCT link_id FROM identity_subjects WHERE item_id = ? ORDER BY link_id', it.item_id)) out.push(['B', b.link_id]);
    out.push(['P', it.item_id]);
    if (it.kind === 'clh' && openRow(g, it.item_id)) out.push(['O', it.item_id]);
  }
  const seen = new Set();
  return out.filter(([k, id]) => { const key = `${k}:${id}`; if (seen.has(key)) return false; seen.add(key); return true; });
});
const KIND_ORDER = { B: 0, D: 1, C: 2, O: 3, P: 4 };
const FTS_KIND = { relation: 'D', identity: 'B', hook: 'C', open_hook: 'O', p1_item: 'P' };
/** 글귀로 기록을 바로 찾는다(fts_items: 설명·단서 키워드·Pass 1 내용) */
const unitRecords = (g, unit) => lazy(g, `unitRec:${unit}`, () => {
  const pieces = ftsPieces(unit);
  if (!pieces.length) return [];
  const sq = squash(unit);
  const q = pieces.map((p) => `"${p.replace(/"/g, '""')}"`).join(' AND ');
  return g.all('SELECT text, kind, ref_id FROM fts_items WHERE fts_items MATCH ? ORDER BY rowid', q)
    .filter((r) => FTS_KIND[r.kind] && squash(r.text).includes(sq))
    .map((r) => [FTS_KIND[r.kind], r.ref_id]);
});

// ---------------------------------------------------------------------------
// 6.1 search_lore

const searchLoreData = (g, { query, category = null, title = null, limit = LIMITS.loreLines }) => {
  const rt = resolveTitle(g, title);
  if (rt.error) return { error: rt.error };
  const m = matchNames(g, query, { titles: rt.title_id ? [rt.title_id] : [] });
  let scopeTitles = m.titles;
  if (rt.title_id) scopeTitles = [rt.title_id];
  if (category) scopeTitles = scopeTitles.filter((t) => titlesOf(g).get(t)?.category === category);
  // 대상 후보(8개까지)
  const cands = [];
  for (const t of m.terms) for (const c of t.candidates) if (!cands.some((x) => x.node_key === c.node_key)) cands.push({ ...c, term: t.term, ambiguous: t.ambiguous });
  const candShown = cands.slice(0, LIMITS.nameCandidates);
  // 글귀: 따옴표 안 어구 + 이름으로 안 잡힌 낱말
  const { phrases, spans } = quotedPhrases(m.text);
  const nameSpans = m.terms.flatMap((t) => t.positions.map((p) => [p, p + t.key.length]));
  let words = leftoverWords(m.text, [...spans, ...nameSpans]);
  const units = [...phrases.filter((p) => squash(p).replace(/\?/g, '')), ...words.filter((w) => !phrases.includes(w))];
  // 다른 글귀가 없으면 이름 낱말도 글귀로 찾는다(물건·개념 이름은 원문에서 찾아야 하므로)
  if (!units.length) for (const t of m.terms) if (cps(t.term) >= 3) units.push(t.term);
  // 짧은 낱말의 범위: 이야기 > 대상 출연 장면
  let scope = null;
  if (scopeTitles.length) scope = new Set(scopeTitles.flatMap((t) => titleScenes(g).get(t) ?? []));
  else if (candShown.length) { scope = new Set(); for (const c of candShown) for (const s of appearanceScenes(g, c.node_key)) scope.add(s); }
  const titleSet = new Set(scopeTitles);
  const lineMap = new Map();
  const unitInfo = [];
  for (const u of units) {
    const quoted = phrases.includes(u);
    const res = unitLines(g, u, { scopeScenes: ftsPieces(u).length ? null : scope });
    unitInfo.push({ unit: u, quoted, lines: res.total, searched: res.fts ? 'fts' : res.skipped ? '범위 없음(세 글자 미만)' : '범위 부분 일치' });
    for (const h of res.hits) {
      if (category && categoryOfScene(g, h.scene_id) !== category) continue;
      if (rt.title_id && titleOfScene(g, h.scene_id) !== rt.title_id) continue;
      if (!lineMap.has(h.line_id)) lineMap.set(h.line_id, { ...h, full: 0, units: 0 });
      const x = lineMap.get(h.line_id);
      x.units += 1;
      if (quoted) x.full += 1;
    }
  }
  const allLines = [...lineMap.values()].sort((a, b) => (b.full > 0) - (a.full > 0) || b.units - a.units || (titleSet.has(titleOfScene(g, b.scene_id)) - titleSet.has(titleOfScene(g, a.scene_id))) || sceneOrder(g, a.scene_id) - sceneOrder(g, b.scene_id) || a.line_no - b.line_no);
  const lim = Math.max(1, Math.min(limit, LIMITS.loreLinesMax));
  const quota = Math.min(LIMITS.loreQuota, Math.round((lim * LIMITS.loreQuota) / LIMITS.loreLines));
  const { picked, dropped } = fillQuota(allLines, (x) => isQuotaScene(g, x.scene_id), lim, quota);
  // 기록: 줄에 걸린 것 먼저, 그다음 글귀로 바로 찾은 것
  const recs = [];
  const seen = new Set();
  const push = (k, id) => { const key = `${k}:${id}`; if (seen.has(key)) return; seen.add(key); recs.push([k, id]); };
  for (const l of picked) for (const [k, id] of recordsAtLine(g, l.scene_id, l.line_no)) push(k, id);
  const direct = [];
  for (const u of units) for (const [k, id] of unitRecords(g, u)) direct.push([k, id]);
  direct.sort((a, b) => KIND_ORDER[a[0]] - KIND_ORDER[b[0]] || cmpStr(a[1], b[1]));
  for (const [k, id] of direct) push(k, id);
  let records = recs;
  if (category || rt.title_id) records = recs.filter(([k, id]) => { const inf = recordInfo(g, k, id); return inf && [...inf.scenes].some((s) => (!category || categoryOfScene(g, s) === category) && (!rt.title_id || titleOfScene(g, s) === rt.title_id)); });
  // 기록 순서: Pass 1 추출은 뒤로(검증된 기록 먼저)
  const ordered = [...records.filter(([k]) => k !== 'P'), ...records.filter(([k]) => k === 'P')];
  return { m, rt, category, cands, candShown, units: unitInfo, lines: allLines, picked, droppedLines: dropped, records: ordered, scopeTitles };
};

export const searchLore = (g, args) => {
  const d = searchLoreData(g, args);
  if (d.error) return fail(d.error);
  const page = args.page ?? 1;
  if (page < 1) return fail('page는 1 이상이다');
  const title = `[찾기] ${JSON.stringify(nfkc(args.query))}${d.category ? ` · 분류 ${d.category}` : ''}${d.rt.title_id ? ` · 이야기 ${d.rt.title_id}` : ''}`;
  const recShown = d.records.slice(0, LIMITS.loreRecords);
  const head = (p) => {
    const ctx = newCtx();
    if (p > 1) return { lines: [`${title} · page ${p}(앞 쪽에 이어서)`], ctx };
    const out = [title];
    if (d.candShown.length) {
      out.push(`대상 후보 ${d.cands.length}${d.cands.length > d.candShown.length ? `(앞 ${d.candShown.length}개만)` : ''}:`);
      for (const c of d.candShown) { ctx.nodes.add(c.node_key); out.push(`${candidateLine(g, c)} · 낱말 "${c.term}"${c.ambiguous ? ' · 같은 이름 여러 대상' : ''}`); }
    }
    for (const t of d.m.terms.filter((x) => x.scoped_skipped)) out.push(`이야기를 몰라 고르지 않은 이름: "${t.term}"(이야기마다 다른 대상 ${t.scoped_skipped}개. title을 주면 좁혀진다)`);
    if (d.scopeTitles.length) { out.push(`이야기: ${d.scopeTitles.map((t) => `${titleLabel(g, t)} (${t})`).join(' · ')}`); for (const t of d.scopeTitles) ctx.titles.add(t); }
    if (d.units.length) out.push(`글귀: ${d.units.map((u) => `${u.quoted ? '"' : ''}${u.unit}${u.quoted ? '"' : ''} → ${u.searched === 'fts' || u.searched === '범위 부분 일치' ? `${u.lines}줄` : u.searched}`).join(' · ')}`);
    if (!d.picked.length && !recShown.length && !d.candShown.length) out.push('맞는 것 없음.');
    if (!d.picked.length && d.candShown.length && !d.units.length) out.push('글귀가 없어 줄을 찾지 않았다. 대상은 get_entity_overview로 본다.');
    return { lines: out, ctx };
  };
  const blocks = [];
  const recSec = `걸린 기록 ${d.records.length}건${d.records.length > recShown.length ? `(앞 ${recShown.length}건만, ${d.records.length - recShown.length}건 뺌)` : ''}:`;
  for (const [k, id] of recShown) blocks.push({ ...block(recSec, (ctx) => formatShort(g, k, id, ctx).map((l) => `  ${l}`)), id: `${k}:${id}` });
  const lineSec = `줄 ${d.lines.length}줄${d.droppedLines ? `(${d.picked.length}줄만, ${d.droppedLines}줄 뺌)` : ''}:`;
  for (const l of d.picked) blocks.push(block(lineSec, (ctx) => {
    touchScene(g, ctx, l.scene_id);
    ctx.lines.push({ scene_id: l.scene_id, from: l.line_no, to: l.line_no });
    return [`  ${l.scene_id} L${l.line_no} ${cut(oneLine(l.text).trim(), LIMITS.quoteChars)}`];
  }));
  const pg = paginate(g, { head, blocks, page });
  if (pg.error) return fail(pg.error);
  const shown = blocks.slice(pg.from, pg.to);
  return ok(pg.text, {
    terms: d.m.terms.map((t) => ({ term: t.term, candidates: t.candidates.map((c) => c.node_key), ambiguous: t.ambiguous, scoped_skipped: t.scoped_skipped })),
    titles: d.scopeTitles, units: d.units, records: shown.filter((b) => b.id).map((b) => b.id), line_count: d.lines.length, unreflected: unreflected(g, pg.ctx), page, pages: pg.pages,
  }, pg.ctx, { records: Math.max(0, d.records.length - recShown.length), lines: d.droppedLines, candidates: Math.max(0, d.cands.length - d.candShown.length), next_pages: pg.pages - page });
};

// ---------------------------------------------------------------------------
// 6.2 get_entity_overview

const relationsOfNode = (g, key) => lazy(g, `relsOf:${key}`, () => g.all('SELECT link_id FROM relations WHERE subject_key = ? OR target_key = ? ORDER BY link_id', key, key).map((r) => relRow(g, r.link_id)));
const minEvidenceOrder = (g, id) => lazy(g, `minOrd:${id}`, () => {
  const ev = evidenceOf(g, id).filter((e) => e.role !== 'alternative');
  let mn = Number.MAX_SAFE_INTEGER; let mx = -1;
  for (const e of ev) { const o = sceneOrder(g, e.scene_id); mn = Math.min(mn, o * 100000 + (e.line_start ?? 0)); mx = Math.max(mx, o * 100000 + (e.line_start ?? 0)); }
  return { mn, mx };
});
/** 쌍별 묶음: 상대 키 → 기록들 */
const pairsOfNode = (g, key) => {
  const m = new Map();
  for (const r of relationsOfNode(g, key)) {
    const other = r.subject_key === key ? r.target_key : r.subject_key;
    if (!m.has(other)) m.set(other, []);
    m.get(other).push(r);
  }
  return m;
};
/** 쌍 기록에서 대표 2건: 가장 큰 사슬의 첫·마지막, 사슬이 없으면 근거가 가장 이른·늦은 것 */
const pairRepresentatives = (g, recs) => {
  const chains = new Map();
  for (const r of recs) if (r.chain_id) { if (!chains.has(r.chain_id)) chains.set(r.chain_id, []); chains.get(r.chain_id).push(r); }
  if (chains.size) {
    const [, best] = [...chains.entries()].sort((a, b) => b[1].length - a[1].length || cmpStr(a[0], b[0]))[0];
    best.sort((a, b) => a.chain_seq - b.chain_seq || cmpStr(a.link_id, b.link_id));
    return [...new Set([best[0].link_id, best[best.length - 1].link_id])];
  }
  const by = [...recs].sort((a, b) => minEvidenceOrder(g, a.link_id).mn - minEvidenceOrder(g, b.link_id).mn || cmpStr(a.link_id, b.link_id));
  const last = [...recs].sort((a, b) => minEvidenceOrder(g, b.link_id).mx - minEvidenceOrder(g, a.link_id).mx || cmpStr(a.link_id, b.link_id));
  return [...new Set([by[0].link_id, last[0].link_id])];
};
const pairSummaryLine = (g, ctx, other, recs) => {
  const byType = {};
  for (const r of recs) byType[r.relation_type] = (byType[r.relation_type] ?? 0) + 1;
  const types = Object.entries(byType).sort((a, b) => b[1] - a[1] || cmpStr(a[0], b[0])).map(([k, v]) => `${LABELS.relation_type[k] ?? k} ${v}`).join(', ');
  const nonCanon = recs.filter((r) => r.context_scope !== 'canon').length;
  ctx.nodes.add(other);
  return `${endLabel(g, ctx, other, null)} · 기록 ${recs.length} · ${types}${nonCanon ? ` · 정사 아닌 것 ${nonCanon}` : ''}`;
};

const overviewData = (g, key, { summary = false } = {}) => {
  const node = nodesOf(g).get(key);
  const names = g.all('SELECT name, name_kind, scope_title FROM names WHERE node_key = ? ORDER BY name_kind, scope_title, name', key);
  const rels = relationsOfNode(g, key);
  const pairs = pairsOfNode(g, key);
  // 소속·지휘: 상대별 최신 사슬 끝 1건
  const affil = [];
  const byOther = new Map();
  for (const r of rels.filter((x) => x.relation_type === 'affiliation' || x.relation_type === 'command_or_hierarchy')) {
    const other = r.subject_key === key ? r.target_key : r.subject_key;
    const cur = byOther.get(other);
    const score = (x) => [x.chain_seq ?? 0, minEvidenceOrder(g, x.link_id).mx];
    if (!cur) { byOther.set(other, r); continue; }
    const [a1, a2] = score(r); const [b1, b2] = score(cur);
    if (a1 > b1 || (a1 === b1 && (a2 > b2 || (a2 === b2 && r.link_id > cur.link_id)))) byOther.set(other, r);
  }
  for (const [other, r] of [...byOther.entries()].sort((a, b) => (pairs.get(b[0])?.length ?? 0) - (pairs.get(a[0])?.length ?? 0) || cmpStr(a[0], b[0]))) affil.push({ other, link_id: r.link_id });
  const pairList = [...pairs.entries()].sort((a, b) => b[1].length - a[1].length || cmpStr(a[0], b[0]));
  // 정체
  const ids = g.all('SELECT link_id, verdict FROM identities WHERE target_key = ? ORDER BY link_id', key);
  const revealed = ids.filter((x) => x.verdict === '정체 후보 있음').map((x) => x.link_id);
  const pending = ids.filter((x) => x.verdict === '판단 보류').map((x) => x.link_id);
  const asAlt = g.all('SELECT DISTINCT link_id FROM alternatives WHERE candidate_key = ? ORDER BY link_id', key).map((x) => x.link_id);
  // 출연
  const app = g.all('SELECT scene_id, mode FROM appearances WHERE node_key = ? ORDER BY scene_id, mode', key);
  const perTitle = new Map();
  for (const a of app) {
    const t = titleOfScene(g, a.scene_id);
    if (!t) continue;
    if (!perTitle.has(t)) perTitle.set(t, { scenes: new Set(), modes: {} });
    const x = perTitle.get(t);
    x.scenes.add(a.scene_id);
    if (!x.modes[a.mode]) x.modes[a.mode] = new Set();
    x.modes[a.mode].add(a.scene_id);
  }
  const titleList = [...perTitle.entries()].sort((a, b) => b[1].scenes.size - a[1].scenes.size || titlesOf(g).get(a[0]).title_order - titlesOf(g).get(b[0]).title_order);
  const tq = fillQuota(titleList, ([t]) => QUOTA_CATEGORIES.has(titlesOf(g).get(t)?.category), LIMITS.overviewTitles, LIMITS.overviewTitleQuota);
  const out = { node, names, affil, pairList, revealed, pending, asAlt, titleList, titlesShown: tq.picked, titlesDropped: tq.dropped, rels };
  if (summary) return out;
  // 단서: 풀린 키가 이 대상인 clh 항목 가운데 연결이 있는 것
  const clh = g.all("SELECT item_id FROM p1_items WHERE kind = 'clh' AND (subject_key = ? OR keyword_key = ?) ORDER BY item_id", key, key).map((r) => r.item_id);
  const hookItems = [];
  for (const it of clh) {
    const ends = new Set([...g.all('SELECT end_key FROM hook_ends WHERE item_id = ?', it), ...g.all('SELECT end_key FROM hook_end_items WHERE item_id = ?', it)].map((r) => r.end_key));
    if (!ends.size) continue;
    let same = 0; let any = 0; let cluster = null;
    for (const ek of ends) {
      for (const h of g.all('SELECT verdict FROM hooks WHERE subject_end = ? OR target_end = ?', ek, ek)) { any += 1; if (h.verdict === '같은 대상') same += 1; }
      const e = endRow(g, ek);
      if (e?.cluster_id && (cluster === null || e.cluster_id < cluster)) cluster = e.cluster_id;
    }
    if (any) hookItems.push({ item_id: it, same, any, cluster });
  }
  hookItems.sort((a, b) => b.same - a.same || b.any - a.any || sceneOrder(g, itemRow(g, a.item_id).scene_id) - sceneOrder(g, itemRow(g, b.item_id).scene_id) || cmpStr(a.item_id, b.item_id));
  const open = g.all("SELECT o.item_id FROM open_hooks o JOIN p1_items p ON p.item_id = o.item_id WHERE p.subject_key = ? OR p.keyword_key = ? ORDER BY o.item_id", key, key).map((r) => r.item_id)
    .sort((a, b) => sceneOrder(g, openRow(g, a).scene_id) - sceneOrder(g, openRow(g, b).scene_id) || cmpStr(a, b));
  // 호칭
  const called = g.all("SELECT text, count(*) AS n FROM p1_items WHERE kind = 'foa' AND target_key = ? GROUP BY text ORDER BY n DESC, text", key);
  const calls = g.all("SELECT text, count(*) AS n FROM p1_items WHERE kind = 'foa' AND actor_key = ? GROUP BY text ORDER BY n DESC, text", key);
  return { ...out, hookItems, open, called, calls };
};

/** 표기 줄: 이름별로 묶어 한글로(2차 검토 12-11). `사장님(A-2 별칭 · 이야기 14곳)`, `한슨(합쳐진 이름)` */
const namesText = (g, n, names) => {
  const by = new Map();
  for (const x of names) {
    if (x.name === n.name) continue; // 대표 이름은 머리줄에 이미 있다
    if (!by.has(x.name)) by.set(x.name, { name: x.name, kinds: new Set(), titles: new Set(), global: false });
    const e = by.get(x.name);
    e.kinds.add(x.name_kind);
    if (x.scope_title) e.titles.add(x.scope_title); else e.global = true;
  }
  if (!by.size) return null;
  const kr = (e) => Math.min(...[...e.kinds].map((k) => NAME_KIND_RANK[k] ?? 9));
  // 범위 없는 이름 먼저, 그다음 걸린 이야기 많은 이름, 이름 종류 순, 이름 순
  const list = [...by.values()].sort((a, b) => (b.global - a.global) || b.titles.size - a.titles.size || kr(a) - kr(b) || cmpStr(a.name, b.name));
  const tOrder = (t) => titlesOf(g).get(t)?.title_order ?? Number.MAX_SAFE_INTEGER;
  const fmt = (e) => {
    const parts = [...e.kinds].sort((a, b) => (NAME_KIND_RANK[a] ?? 9) - (NAME_KIND_RANK[b] ?? 9) || cmpStr(a, b)).map((k) => LABELS.name_kind[k] ?? k);
    if (e.titles.size) {
      const ts = [...e.titles].sort((a, b) => tOrder(a) - tOrder(b) || cmpStr(a, b));
      parts.push(ts.length > 3 ? `이야기 ${ts.length}곳` : ts.map((t) => titlesOf(g).get(t)?.title ?? t).join(', '));
    }
    return `${e.name}(${parts.join(' · ')})`;
  };
  const shown = list.slice(0, LIMITS.overviewNames);
  return `${shown.map(fmt).join(', ')}${list.length > shown.length ? ` …외 ${list.length - shown.length}개` : ''}`;
};
const overviewHeader = (g, ctx, key, d) => {
  const n = d.node;
  const out = [`[대상 ${key}] ${n.name}${n.qualifier ? ` (${n.qualifier})` : ''} · ${n.entity_type ?? '종류 없음'} · ${n.kind === 'surface' ? '이름만 있는 대상' : n.kind === 'provisional' ? '미등록 대상' : n.kind === 'term' ? '표기 묶음' : '등록 대상'} · ${n.scope === 'title' ? `범위 ${(n.scope_titles ?? []).join(', ')}` : '범위 전체'}`];
  ctx.nodes.add(key);
  const names = namesText(g, n, d.names);
  if (names) out.push(`  표기: ${names}`);
  return out;
};
/** 첫 묶음 머리의 대상 개요(요약): 머리줄·표기 + 주요 관계·정체·출연 줄. 추정 대상 덩어리(1.4 R3)도 같은 글을 쓴다 */
const overviewSummaryLines = (g, ctx, key, d) => {
  const out = overviewHeader(g, ctx, key, d);
  const pl = d.pairList.slice(0, 5);
  if (pl.length) out.push(`  주요 관계(기록 많은 쌍): ${pl.map(([other, rs]) => `${nodeName(g, other)} ${rs.length}`).join(', ')}${d.pairList.length > pl.length ? ` …외 ${d.pairList.length - pl.length}쌍` : ''}`);
  out.push(`  정체: 이 대상으로 밝혀진 기록 ${d.revealed.length} · 후보로 거론됨(판단 보류) ${d.pending.length}`);
  const ts = d.titlesShown.slice(0, 5);
  if (ts.length) out.push(`  출연(장면 많은 이야기): ${ts.map(([t, x]) => `${titlesOf(g).get(t)?.title ?? t} ${x.scenes.size}`).join(', ')}${d.titleList.length > ts.length ? ` …외 ${d.titleList.length - ts.length}개 이야기` : ''}`);
  return out;
};
const appearanceLine = (g, ctx, t, x) => {
  ctx.titles.add(t);
  const modes = ['present', 'silent', 'remote', 'mentioned', 'author'].filter((m) => x.modes[m]).map((m) => `${LABELS.mode[m]} ${x.modes[m].size}`).join(', ');
  return `  ${titleLabel(g, t)} (${t}) · 장면 ${x.scenes.size}: ${modes}`;
};

export const getEntityOverview = (g, args) => {
  const rt = resolveTitle(g, args.title);
  if (rt.error) return fail(rt.error);
  const page = args.page ?? 1;
  if (page < 1) return fail('page는 1 이상이다');
  const res = resolveEntity(g, args.name_or_id, rt.title_id);
  if (res.notFound) return ok(notFoundText('', args.name_or_id, res.similar), { not_found: true, similar: res.similar });
  if (res.candidates) {
    const text = candidatesText(g, `[대상 후보] "${args.name_or_id}"`, res);
    return ok(text, { ambiguous: true, candidates: res.candidates.map((c) => c.node_key) }, [], { candidates: Math.max(0, res.candidates.length - LIMITS.candidateList) });
  }
  const key = res.node_key;
  const d = overviewData(g, key);
  const claimed = g.all('SELECT DISTINCT c.link_id FROM relation_claimants c JOIN relations r ON r.link_id = c.link_id WHERE c.node_key = ? AND r.subject_key != ? AND r.target_key != ? ORDER BY c.link_id', key, key, key).map((r) => r.link_id);
  const head = (p) => {
    const ctx = newCtx();
    if (p > 1) { ctx.nodes.add(key); return { lines: [`[대상 ${key}] ${d.node.name} · page ${p}(앞 쪽에 이어서)`], ctx }; }
    const out = overviewHeader(g, ctx, key, d);
    out.push(`  요약: 소속·지휘 ${d.affil.length}상대 · 관계 ${d.pairList.length}쌍(기록 ${d.rels.length}) · 정체로 밝혀진 기록 ${d.revealed.length} · 단서 항목 ${d.hookItems.length} · 안 풀린 단서 ${d.open.length} · 출연 이야기 ${d.titleList.length}`);
    return { lines: out, ctx };
  };
  const blocks = [];
  const rec = (kind, id, b) => ({ ...b, ids: [...(b.ids ?? []), `${kind}:${id}`] });
  // 소속·지휘(상대별 최신 사슬 끝 1건, 줄인 꼴)
  const af = d.affil.slice(0, LIMITS.overviewAffil);
  const afSec = `소속·지휘 ${d.affil.length}상대${d.affil.length > af.length ? `(앞 ${af.length}만)` : ''}:`;
  for (const a of af) blocks.push(rec('D', a.link_id, block(afSec, (ctx) => formatShort(g, 'D', a.link_id, ctx).map((l) => `  ${l}`))));
  // 주요 관계: 쌍마다 한 줄 요약, 앞 4쌍만 대표 기록 2건(줄인 꼴)
  const pl = d.pairList.slice(0, LIMITS.overviewPairs);
  const plSec = `주요 관계 ${d.pairList.length}쌍 · 기록 ${d.rels.length}${d.pairList.length > pl.length ? `(기록 많은 ${pl.length}쌍만)` : ''}. 쌍의 나머지 기록은 get_pair_interactions로 본다:`;
  pl.forEach(([other, recs], i) => {
    const reps = i < LIMITS.overviewPairReps ? pairRepresentatives(g, recs) : [];
    blocks.push({ ...block(plSec, (ctx) => {
      const out = [`- ${pairSummaryLine(g, ctx, other, recs)}`];
      for (const id of reps) out.push(...formatShort(g, 'D', id, ctx).map((l) => `  ${l}`));
      return out;
    }), ids: reps.map((id) => `D:${id}`) });
  });
  // 주장한 사람으로만 나오는 기록
  const cl = claimed.slice(0, LIMITS.overviewClaimed);
  const clSec = `이 대상이 주장한 다른 대상 사이의 관계 기록 ${claimed.length}${claimed.length > cl.length ? `(앞 ${cl.length}건만)` : ''}:`;
  for (const id of cl) blocks.push(rec('D', id, block(clSec, (ctx) => [`  ${formatRelation(g, id, ctx, { head: true })[0]}`])));
  // 정체
  const idSec = `정체: 이 대상으로 밝혀진 기록 ${d.revealed.length} · 후보로 거론됨(판단 보류) ${d.pending.length} · 이 대상이 대안인 기록 ${d.asAlt.length}`;
  for (const id of d.revealed.slice(0, LIMITS.overviewIdentities)) blocks.push(rec('B', id, block(idSec, (ctx) => [`  ${formatIdentity(g, id, ctx, { head: true })[0]}`])));
  if (d.revealed.length > LIMITS.overviewIdentities) blocks.push(block(idSec, () => [`  …외 ${d.revealed.length - LIMITS.overviewIdentities}건(get_mystery_dossier)`], { count: 0 }));
  for (const id of d.pending.slice(0, LIMITS.overviewIdentities)) blocks.push(rec('B', id, block(idSec, (ctx) => [`  후보로 거론됨(판단 보류): ${formatIdentity(g, id, ctx, { head: true })[0]}`])));
  for (const id of d.asAlt.slice(0, LIMITS.overviewIdentities)) blocks.push(block(idSec, () => [`  대안으로 거론: ${id}`]));
  // 단서
  const hkSec = `단서: 연결 있는 단서 항목 ${d.hookItems.length} · 안 풀린 단서 ${d.open.length}`;
  const clusterSize = (c) => (c ? g.get('SELECT size FROM hook_clusters WHERE cluster_id = ?', c)?.size ?? null : null);
  for (const h of d.hookItems.slice(0, LIMITS.overviewHooks)) blocks.push(block(hkSec, (ctx) => {
    const it = itemRow(g, h.item_id);
    touchScene(g, ctx, it.scene_id);
    return [`  단서 「${parseJson(it.extra, {})?.keyword ?? ''}」 ${loc(it.scene_id, it.line_start, it.line_end)} · 같은 대상 연결 ${h.same}(모든 연결 ${h.any})${h.cluster ? ` · 묶음 #${h.cluster} 끝점 ${clusterSize(h.cluster)}` : ''}`];
  }));
  for (const id of d.open.slice(0, LIMITS.overviewOpen)) blocks.push(block(hkSec, (ctx) => formatOpenHook(g, id, ctx).map((l) => `  ${l}`)));
  // 출연
  const apSec = `출연 이야기 ${d.titleList.length}${d.titlesDropped ? `(${d.titlesShown.length}개만, ${d.titlesDropped}개 뺌)` : ''}:`;
  for (const [t, x] of d.titlesShown) blocks.push(block(apSec, (ctx) => [appearanceLine(g, ctx, t, x)]));
  // 호칭
  const addr = (list, label) => { if (list.length) blocks.push(block(null, () => [`[Pass 1 추출] ${label}: ${list.slice(0, LIMITS.overviewAddress).map((x) => `"${x.text}" ${x.n}`).join(', ')}${list.length > LIMITS.overviewAddress ? ` …외 ${list.length - LIMITS.overviewAddress}개` : ''}`])); };
  addr(d.called, '이 대상을 부르는 말');
  addr(d.calls, '이 대상이 남을 부르는 말');
  const pg = paginate(g, { head, blocks, page });
  if (pg.error) return fail(pg.error);
  const shown = blocks.slice(pg.from, pg.to);
  return ok(pg.text, {
    node_key: key, relations: d.rels.length, pairs: d.pairList.length, revealed: d.revealed, pending: d.pending, records: shown.flatMap((b) => b.ids ?? []),
    items: shown.length, items_total: blocks.length, page, pages: pg.pages, unreflected: unreflected(g, pg.ctx),
  }, pg.ctx, {
    affil: Math.max(0, d.affil.length - LIMITS.overviewAffil), pairs: Math.max(0, d.pairList.length - LIMITS.overviewPairs), identities: Math.max(0, d.revealed.length - LIMITS.overviewIdentities), titles: d.titlesDropped, next_pages: pg.pages - page,
  });
};

// ---------------------------------------------------------------------------
// 6.3 get_pair_interactions

/** 사슬을 끊지 않게 줄인다: 사슬 첫·전환·마지막을 남기고 continues부터, 다음은 standalone 확신도 낮은 것부터 */
export const trimChains = (recs, cap) => {
  if (recs.length <= cap) return { kept: recs, dropped: 0 };
  const chainEnds = new Map();
  for (const r of recs) if (r.chain_id) {
    const x = chainEnds.get(r.chain_id) ?? { first: r, last: r };
    if (r.chain_seq < x.first.chain_seq || (r.chain_seq === x.first.chain_seq && r.link_id < x.first.link_id)) x.first = r;
    if (r.chain_seq > x.last.chain_seq || (r.chain_seq === x.last.chain_seq && r.link_id > x.last.link_id)) x.last = r;
    chainEnds.set(r.chain_id, x);
  }
  const protectedIds = new Set();
  for (const x of chainEnds.values()) { protectedIds.add(x.first.link_id); protectedIds.add(x.last.link_id); }
  const weak = (a, b) => confRank(b.confidence) - confRank(a.confidence) || tierRank(b.evidence_tier) - tierRank(a.evidence_tier) || cmpStr(b.link_id, a.link_id);
  const order = [
    ...recs.filter((r) => r.progression === 'continues' && !protectedIds.has(r.link_id)).sort(weak),
    ...recs.filter((r) => !r.chain_id && !protectedIds.has(r.link_id) && r.progression !== 'continues').sort(weak),
    ...recs.filter((r) => r.chain_id && !protectedIds.has(r.link_id) && r.progression !== 'continues' && !TRANSITIONS.has(r.progression)).sort(weak),
    ...recs.filter((r) => !protectedIds.has(r.link_id) && TRANSITIONS.has(r.progression)).sort(weak),
    ...recs.filter((r) => protectedIds.has(r.link_id)).sort(weak),
  ];
  const drop = new Set(order.slice(0, recs.length - cap).map((r) => r.link_id));
  return { kept: recs.filter((r) => !drop.has(r.link_id)), dropped: drop.size };
};

/** 갈래별로 묶고 사슬 순서로 늘어놓는다 → [{ scope, items: [rel], timeline: bool }] */
const orderPairRecords = (g, recs) => {
  const groups = [];
  for (const sc of SCOPE_ORDER) {
    const xs = recs.filter((r) => r.context_scope === sc);
    if (!xs.length) continue;
    const chains = new Map();
    for (const r of xs) { const k = r.chain_id ?? `solo:${r.link_id}`; if (!chains.has(k)) chains.set(k, []); chains.get(k).push(r); }
    const list = [...chains.entries()].map(([k, rs]) => {
      rs.sort((a, b) => (a.chain_seq ?? 0) - (b.chain_seq ?? 0) || cmpStr(a.link_id, b.link_id));
      const hist = rs.map((r) => r.history_min).filter((h) => h !== null && h !== undefined);
      return { k, rs, hist: hist.length === rs.length && hist.length ? Math.min(...hist) : null, ord: Math.min(...rs.map((r) => minEvidenceOrder(g, r.link_id).mn)) };
    });
    const timeline = list.every((c) => c.hist !== null);
    list.sort((a, b) => (timeline ? a.hist - b.hist : 0) || a.ord - b.ord || cmpStr(a.k, b.k));
    groups.push({ scope: sc, chains: list, timeline });
  }
  return groups;
};

const pairData = (g, a, b, { cap = LIMITS.pairRecords } = {}) => {
  const all = relationsOfNode(g, a).filter((r) => (r.subject_key === a && r.target_key === b) || (r.subject_key === b && r.target_key === a));
  const { kept, dropped } = trimChains(all, cap);
  const groups = orderPairRecords(g, kept);
  const addr = (x, y) => {
    const rows = g.all("SELECT text, scene_id FROM p1_items WHERE kind = 'foa' AND actor_key = ? AND target_key = ? ORDER BY item_id", x, y);
    const m = new Map();
    for (const r of rows) {
      const cur = m.get(r.text) ?? { text: r.text, n: 0, first: r.scene_id, last: r.scene_id };
      cur.n += 1;
      if (sceneOrder(g, r.scene_id) < sceneOrder(g, cur.first)) cur.first = r.scene_id;
      if (sceneOrder(g, r.scene_id) > sceneOrder(g, cur.last)) cur.last = r.scene_id;
      m.set(r.text, cur);
    }
    return [...m.values()].sort((p, q) => q.n - p.n || cmpStr(p.text, q.text));
  };
  // 함께 나온 장면
  const modesOf = (k) => { const m = new Map(); for (const r of g.all('SELECT scene_id, mode FROM appearances WHERE node_key = ?', k)) { if (!m.has(r.scene_id)) m.set(r.scene_id, new Set()); m.get(r.scene_id).add(r.mode); } return m; };
  const ma = modesOf(a); const mb = modesOf(b);
  const direct = (s) => s.has('present') || s.has('silent');
  const co = { both_direct: [], remote: [], mentioned: [] };
  for (const [sid, sa] of ma) {
    const sb = mb.get(sid);
    if (!sb) continue;
    if (direct(sa) && direct(sb)) co.both_direct.push(sid);
    else if ((direct(sa) || sa.has('remote')) && (direct(sb) || sb.has('remote'))) co.remote.push(sid);
    else co.mentioned.push(sid);
  }
  for (const k of Object.keys(co)) co[k].sort((x, y) => sceneOrder(g, x) - sceneOrder(g, y));
  const dq = fillQuota(co.both_direct, (s) => isQuotaScene(g, s), LIMITS.pairScenes + LIMITS.pairSceneQuota, LIMITS.pairSceneQuota);
  // 관계 기록이 없고 걸린 이야기가 미반영이면 Pass 1 관계 메모
  let p1 = [];
  if (!all.length) {
    const titles = new Set([...ma.keys(), ...mb.keys()].filter((s) => ma.has(s) && mb.has(s)).map((s) => titleOfScene(g, s)));
    const notIn = [...titles].filter((t) => titlesOf(g).get(t)?.graph_level !== 'pass3');
    if (notIn.length) {
      p1 = g.all("SELECT item_id, scene_id FROM p1_items WHERE kind = 'rln' AND ((subject_key = ? AND target_key = ?) OR (subject_key = ? AND target_key = ?)) ORDER BY item_id", a, b, b, a)
        .filter((r) => notIn.includes(titleOfScene(g, r.scene_id)))
        .sort((x, y) => sceneOrder(g, x.scene_id) - sceneOrder(g, y.scene_id) || cmpStr(x.item_id, y.item_id)).map((r) => r.item_id);
    }
  }
  return { all, kept, dropped, groups, ab: addr(a, b), ba: addr(b, a), co, directShown: dq.picked, directDropped: dq.dropped, p1 };
};

/** 쌍의 호칭·함께 나온 장면 줄 */
const pairSummaryLines = (g, ctx, a, b, d) => {
  const out = [];
  const addrLine = (list, x, y) => {
    if (!list.length) return;
    out.push(`[Pass 1 추출] 호칭 ${nodeName(g, x)} → ${nodeName(g, y)}: ${list.slice(0, LIMITS.pairAddress).map((p) => `"${p.text}" ${p.n}회(처음 ${p.first}, 마지막 ${p.last})`).join(', ')}${list.length > LIMITS.pairAddress ? ` …외 ${list.length - LIMITS.pairAddress}개` : ''}`);
  };
  addrLine(d.ab, a, b);
  addrLine(d.ba, b, a);
  out.push(`함께 나온 장면: 둘 다 직접 등장 ${d.co.both_direct.length} · 한쪽 원격 ${d.co.remote.length} · 한쪽은 언급만 ${d.co.mentioned.length}`);
  if (d.directShown.length) {
    for (const s of d.directShown) touchScene(g, ctx, s);
    out.push(`  둘 다 직접 등장(등록 순): ${d.directShown.join(', ')}${d.directDropped ? ` …외 ${d.directDropped}장면` : ''}`);
  }
  return out;
};
const pairP1Lines = (g, ctx, d) => {
  const out = [];
  for (const id of d.p1.slice(0, LIMITS.pairP1)) out.push(...formatP1(g, id, ctx));
  if (d.p1.length > LIMITS.pairP1) out.push(`  …Pass 1 관계 메모 외 ${d.p1.length - LIMITS.pairP1}건`);
  return out;
};
const groupSection = (gr, extra = '') => `${gr.scope === 'canon' ? '정사' : LABELS.context_scope[gr.scope]}${extra} ${gr.chains.reduce((n, c) => n + c.rs.length, 0)}건${gr.timeline ? ' · 사슬끼리는 공식 연표 순' : ' · 아래 순서는 작중 순서가 아님(사슬끼리는 근거 장면의 등록 순)'}:`;
/** 첫 묶음용: 쌍 머리줄 + 호칭·함께 나온 장면(기록은 따로 쓴다) */
const pairText = (g, ctx, a, b, d) => [
  `[두 대상] ${endLabel(g, ctx, a, null)} (${a}) ↔ ${endLabel(g, ctx, b, null)} (${b}) · 관계 기록 ${d.all.length}${d.dropped ? `(사슬을 끊지 않게 ${d.dropped}건 뺌)` : ''}`,
  ...pairSummaryLines(g, ctx, a, b, d),
  ...pairP1Lines(g, ctx, d),
];

export const getPairInteractions = (g, args) => {
  const rt = resolveTitle(g, args.title);
  if (rt.error) return fail(rt.error);
  const page = args.page ?? 1;
  if (page < 1) return fail('page는 1 이상이다');
  const ra = resolveEntity(g, args.a, rt.title_id);
  const rb = resolveEntity(g, args.b, rt.title_id);
  if (ra.notFound || rb.notFound) {
    const parts = [];
    if (ra.notFound) parts.push(notFoundText('a: ', args.a, ra.similar));
    if (rb.notFound) parts.push(notFoundText('b: ', args.b, rb.similar));
    return ok(parts.join('\n'), { not_found: true, a: ra.notFound ? { similar: ra.similar } : ra.node_key ?? null, b: rb.notFound ? { similar: rb.similar } : rb.node_key ?? null });
  }
  if (ra.candidates || rb.candidates) {
    const parts = [];
    if (ra.candidates) parts.push(candidatesText(g, `[대상 후보] a "${args.a}"`, ra));
    if (rb.candidates) parts.push(candidatesText(g, `[대상 후보] b "${args.b}"`, rb));
    return ok(parts.join('\n'), { ambiguous: true, a: ra.candidates?.map((c) => c.node_key) ?? [ra.node_key], b: rb.candidates?.map((c) => c.node_key) ?? [rb.node_key] });
  }
  if (ra.node_key === rb.node_key) return fail(`a와 b가 같은 대상이다: ${ra.node_key}`);
  const a = ra.node_key;
  const b = rb.node_key;
  const d = pairData(g, a, b);
  // 기록 덩어리(기록마다 한 번만 만든다)
  const recBlock = new Map();
  const recLines = (id) => { if (!recBlock.has(id)) recBlock.set(id, block(null, (ctx) => formatRelation(g, id, ctx).map((l) => `  ${l}`))); return recBlock.get(id); };
  const blocksFor = (kept) => {
    const keptIds = new Set(kept.map((r) => r.link_id));
    const rest = d.all.filter((r) => !keptIds.has(r.link_id));
    const out = [];
    for (const gr of orderPairRecords(g, kept)) for (const c of gr.chains) for (const r of c.rs) out.push({ ...recLines(r.link_id), section: groupSection(gr), id: r.link_id });
    for (const gr of orderPairRecords(g, rest)) for (const c of gr.chains) for (const r of c.rs) out.push({ ...recLines(r.link_id), section: groupSection(gr, ' · 사슬 사이 기록'), id: r.link_id });
    if (d.p1.length) out.push(block(null, (ctx) => pairP1Lines(g, ctx, d), { count: Math.min(d.p1.length, LIMITS.pairP1) }));
    return { blocks: out, rest: rest.length };
  };
  const headFor = (k, restN) => (p) => {
    const ctx = newCtx();
    const title = `[두 대상] ${endLabel(g, ctx, a, null)} (${a}) ↔ ${endLabel(g, ctx, b, null)} (${b}) · 관계 기록 ${d.all.length}`;
    if (p > 1) return { lines: [`${title} · page ${p}(앞 쪽에 이어서. 사슬 사이 기록을 사슬 순서로)`], ctx };
    const out = [title];
    if (restN) out.push(`  1쪽은 사슬을 끊지 않게 고른 ${k}건(사슬마다 첫 기록·전환·마지막), 나머지 ${restN}건은 page=2부터 사슬 순서로`);
    out.push(...pairSummaryLines(g, ctx, a, b, d));
    return { lines: out, ctx };
  };
  // 1쪽: 사슬 보존 규칙으로 고르되 글자 상한 안에 드는 가장 많은 수
  let pick = null;
  for (let k = Math.min(d.all.length, LIMITS.pairRecords); k >= 0; k -= 1) {
    const kept = trimChains(d.all, k).kept;
    const { blocks, rest } = blocksFor(kept);
    const pg1 = paginate(g, { head: headFor(kept.length, rest), blocks, page: 1, firstPageEnd: kept.length });
    pick = { kept, blocks, rest };
    if (pg1.text.length <= LIMITS.toolChars || k <= 1) break;
  }
  const pg = paginate(g, { head: headFor(pick.kept.length, pick.rest), blocks: pick.blocks, page, firstPageEnd: pick.kept.length || null });
  if (pg.error) return fail(pg.error);
  const shown = pick.blocks.slice(pg.from, pg.to).filter((x) => x.id).map((x) => x.id);
  return ok(pg.text, {
    a, b, records: shown, total: d.all.length, first_page_records: pick.kept.length, page, pages: pg.pages,
    co: Object.fromEntries(Object.entries(d.co).map(([k, v]) => [k, v.length])), unreflected: unreflected(g, pg.ctx),
  }, pg.ctx, { records: d.all.length - shown.length, scenes: d.directDropped, next_pages: pg.pages - page });
};

// ---------------------------------------------------------------------------
// 6.4 get_mystery_dossier

const IDENTITY_KINDS = new Set(['unk', 'dsp', 'dca']);
const dossierData = (g, { query, scene_id = null, title = null }, { extraTitles = [], nodes = [], phrases = null, singleLetter = true } = {}) => {
  const items = []; // [item_id, 찾은 길]
  const recs = []; // [link_id, 찾은 길]
  const addItem = (id, why) => { if (!items.some((x) => x[0] === id)) items.push([id, why]); };
  const addRec = (id, why) => { if (!recs.some((x) => x[0] === id)) recs.push([id, why]); };
  const q = nfkc(query ?? '').trim();
  // ① 장면(+ 줄 번호나 대사)
  if (scene_id) {
    const n = /^\s*L?(\d+)\s*$/i.exec(q);
    const rows = g.all("SELECT item_id, kind, line_start, line_end, quote FROM p1_items WHERE scene_id = ? AND kind IN ('unk', 'dsp', 'dca') ORDER BY ifnull(line_start, 0), item_id", scene_id);
    for (const r of rows) {
      if (n && !(r.line_start <= Number(n[1]) && (r.line_end ?? r.line_start) >= Number(n[1]))) continue;
      if (!n && q && r.kind !== 'dca' && !squash(r.quote).includes(squash(q)) && !squash(q).includes(squash(r.quote))) continue;
      addItem(r.item_id, '장면');
    }
    if (!items.length && !n && q) for (const r of rows) addItem(r.item_id, '장면');
  }
  // ② 대사 글귀 → 그 줄의 미상 화자 항목
  const phraseList = phrases ?? (() => { const qp = quotedPhrases(q).phrases; return qp.length ? qp : (q ? [q] : []); })();
  for (const p of phraseList) {
    if (!squash(p).replace(/\?/g, '') || cps(squash(p)) < 2) continue;
    const res = unitLines(g, p, { scopeScenes: scene_id ? new Set([scene_id]) : null });
    for (const h of res.hits.slice(0, 200)) for (const it of g.all("SELECT item_id FROM p1_items WHERE scene_id = ? AND kind IN ('unk', 'dsp') AND line_start <= ? AND ifnull(line_end, line_start) >= ? ORDER BY item_id", h.scene_id, h.line_no, h.line_no)) addItem(it.item_id, `글귀 "${p}"`);
  }
  // ③ 묘사형 화자·작성자 표기
  // 긴 표기부터 보고 이미 덮인 자리는 건너뛴다("검은 물을 덮은 소녀" 안의 "소녀"를 따로 잡지 않게)
  const ql = q.toLowerCase();
  const covered = new Array(ql.length).fill(false);
  const labels = [...new Set(labelItems(g).map((it) => lower(it.actor ?? '')).filter((a) => cps(a) >= 2 && ql.includes(a)))].sort((a, b) => b.length - a.length || cmpStr(a, b));
  const hitLabels = new Set();
  for (const lab of labels) for (const pos of termPositions(ql, lab)) {
    let free = true;
    for (let i = pos; i < pos + lab.length; i += 1) if (covered[i]) free = false;
    if (!free) continue;
    for (let i = pos; i < pos + lab.length; i += 1) covered[i] = true;
    hitLabels.add(lab);
  }
  for (const it of labelItems(g)) if (it.actor && hitLabels.has(lower(it.actor))) addItem(it.item_id, `표기 "${it.actor}"`);
  // 묘사형 화자 이름(identity_b)과 대상 이름 → 그 대상으로 밝혀진 정체 기록
  const rtTitles = new Set(extraTitles);
  if (title) rtTitles.add(title);
  const m = matchNames(g, q, { titles: [...rtTitles], singleLetter });
  const nodeKeys = [...nodes];
  for (const t of m.terms) for (const c of t.candidates) {
    if (c.name_kind === 'identity_b' || !nodes.length) if (!nodeKeys.includes(c.node_key)) nodeKeys.push(c.node_key);
  }
  for (const k of nodeKeys) for (const r of g.all('SELECT link_id, title_id FROM identities WHERE target_key = ? ORDER BY link_id', k)) {
    if (rtTitles.size && !rtTitles.has(r.title_id)) continue;
    addRec(r.link_id, `대상 ${nodeName(g, k)}`);
  }
  // 항목 → 정체 기록
  const noRecord = [];
  for (const [id, why] of items) {
    const ls = g.all('SELECT DISTINCT link_id FROM identity_subjects WHERE item_id = ? ORDER BY link_id', id).map((r) => r.link_id);
    if (ls.length) for (const l of ls) addRec(l, why);
    else if (IDENTITY_KINDS.has(itemRow(g, id)?.kind)) noRecord.push(id);
  }
  // 이야기만 있고 아무것도 못 찾았으면 그 이야기의 정체 기록
  if (!recs.length && !noRecord.length && rtTitles.size) for (const t of [...rtTitles].sort(cmpStr)) for (const r of g.all('SELECT link_id FROM identities WHERE title_id = ? ORDER BY link_id', t)) addRec(r.link_id, `이야기 ${t}`);
  return { recs, noRecord, items, terms: m.terms };
};

const dossierRecordLines = (g, ctx, id) => {
  const out = formatIdentity(g, id, ctx);
  const subs = subjectsOf(g, id).slice(1);
  if (subs.length) {
    const ps = subs.slice(0, LIMITS.dossierOtherLines).map((s) => (s.item ? loc(s.item.scene_id, s.item.line_start, s.item.line_end) : s.unknown_id));
    for (const s of subs) if (s.item) touchScene(g, ctx, s.item.scene_id);
    for (const s of subs.slice(0, LIMITS.dossierOtherLines)) if (s.item?.line_start != null) ctx.refs.push({ scene_id: s.item.scene_id, from: s.item.line_start, to: s.item.line_end ?? s.item.line_start });
    out.push(`  같은 화자의 다른 줄: ${ps.join(', ')}${subs.length > LIMITS.dossierOtherLines ? ` …외 ${subs.length - LIMITS.dossierOtherLines}곳` : ''}`);
  }
  return out;
};
const noRecordLines = (g, ctx, id) => {
  const it = itemRow(g, id);
  const out = formatP1(g, id, ctx);
  const res = parseJson(it?.extra, {})?.resolved_in_same_scene_to;
  if (res && (res.entity_id || res.surface_text)) {
    const key = res.entity_id ? `entity:${res.entity_id}` : null;
    const name = key && nodesOf(g).has(key) ? nodeName(g, key) : res.surface_text;
    if (key) ctx.nodes.add(key);
    if (res.user_rule) out.push(`  [사용자 연결] 이 화자: ${name}`);
    else out.push(`  [Pass 1 추출] 같은 장면에서 풀림: ${name}${res.line_start != null ? ` · ${loc(it.scene_id, res.line_start, res.line_end)}` : ''} (정체 기록 없음, Pass 1 판단)`);
  } else out.push('  정체 기록 없음');
  return out;
};

export const getMysteryDossier = (g, args) => {
  const rt = resolveTitle(g, args.title);
  if (rt.error) return fail(rt.error);
  const page = args.page ?? 1;
  if (page < 1) return fail('page는 1 이상이다');
  if (args.scene_id && !scenesOf(g).has(args.scene_id)) return fail(`없는 장면: ${args.scene_id}`, { suggestions: sceneSuggest(g, args.scene_id) });
  const d = dossierData(g, { query: args.query, scene_id: args.scene_id ?? null, title: rt.title_id });
  const title = `[정체 찾기] ${JSON.stringify(nfkc(args.query))}${args.scene_id ? ` · 장면 ${args.scene_id}` : ''}${rt.title_id ? ` · 이야기 ${rt.title_id}` : ''}`;
  const head = (p) => {
    if (p > 1) return { lines: [`${title} · page ${p}(앞 쪽에 이어서)`], ctx: newCtx() };
    const out = [`${title} · 정체 기록 ${d.recs.length}${d.recs.length > LIMITS.dossierRecords ? `(앞 ${LIMITS.dossierRecords}건만, ${d.recs.length - LIMITS.dossierRecords}건 뺌. scene_id·title로 좁힌다)` : ''}`];
    if (!d.recs.length && !d.noRecord.length) out.push('맞는 미상 화자·묘사형 화자·작성자 항목이나 정체 기록이 없다.');
    return { lines: out, ctx: newCtx() };
  };
  const blocks = [];
  for (const [id, why] of d.recs.slice(0, LIMITS.dossierRecords)) blocks.push({ ...block(null, (ctx) => [`(찾은 길: ${why})`, ...dossierRecordLines(g, ctx, id)]), id });
  for (const id of d.noRecord.slice(0, LIMITS.dossierRecords)) blocks.push(block(null, (ctx) => noRecordLines(g, ctx, id)));
  const pg = paginate(g, { head, blocks, page });
  if (pg.error) return fail(pg.error);
  const shown = blocks.slice(pg.from, pg.to);
  return ok(pg.text, { records: shown.filter((x) => x.id).map((x) => x.id), records_total: Math.min(d.recs.length, LIMITS.dossierRecords), no_record_items: d.noRecord, page, pages: pg.pages, unreflected: unreflected(g, pg.ctx) }, pg.ctx, {
    records: Math.max(0, d.recs.length - LIMITS.dossierRecords), no_record_items: Math.max(0, d.noRecord.length - LIMITS.dossierRecords), next_pages: pg.pages - page,
  });
};

// ---------------------------------------------------------------------------
// 6.5 get_hooks

const clhSeeds = (g, { keyword = null, node = null }) => {
  let xs = clhItems(g);
  if (node) xs = xs.filter((x) => x.subject_key === node || x.keyword_key === node);
  if (keyword) {
    const k = squash(keyword);
    xs = xs.map((x) => ({ x, r: squash(x.keyword) === k ? 0 : squash(x.keyword).includes(k) ? 1 : squash(x.text).includes(k) ? 2 : 9 })).filter((y) => y.r < 9)
      .sort((a, b) => a.r - b.r || a.x.order - b.x.order || cmpStr(a.x.item_id, b.x.item_id)).map((y) => y.x);
  } else xs = [...xs].sort((a, b) => a.order - b.order || cmpStr(a.item_id, b.item_id));
  return xs;
};
const openSeeds = (g, { keyword = null, node = null }) => {
  let xs = g.all('SELECT o.item_id, o.keyword, o.note, o.scene_id, p.subject_key, p.keyword_key FROM open_hooks o LEFT JOIN p1_items p ON p.item_id = o.item_id ORDER BY o.item_id');
  if (node) xs = xs.filter((x) => x.subject_key === node || x.keyword_key === node);
  if (keyword) { const k = squash(keyword); xs = xs.filter((x) => squash(x.keyword).includes(k) || squash(x.note).includes(k)); }
  return xs.map((x) => x.item_id).sort((a, b) => sceneOrder(g, openRow(g, a).scene_id) - sceneOrder(g, openRow(g, b).scene_id) || cmpStr(a, b));
};
const endsOfItem = (g, id) => [...new Set([...g.all('SELECT end_key FROM hook_ends WHERE item_id = ?', id), ...g.all('SELECT end_key FROM hook_end_items WHERE item_id = ?', id)].map((r) => r.end_key))].sort(cmpStr);
const hooksAtEnd = (g, ek) => lazy(g, `hooksAt:${ek}`, () => g.all('SELECT link_id FROM hooks WHERE subject_end = ? OR target_end = ? ORDER BY link_id', ek, ek).map((r) => hookRow(g, r.link_id)));

/** 씨앗 끝점에서 연결을 건넌다(두 번까지). → 묶음별 { cluster, links: [{ link_id, depth }], beyond, reached, other } */
const hookWalk = (g, seedEnds) => {
  const byCluster = new Map();
  for (const ek of seedEnds) { const c = endRow(g, ek)?.cluster_id ?? null; if (!byCluster.has(c)) byCluster.set(c, []); byCluster.get(c).push(ek); }
  const out = [];
  for (const [cid, ends] of byCluster) {
    const reached = new Map(ends.map((e) => [e, 0]));
    const links = new Map();
    let frontier = [...ends];
    for (let depth = 1; depth <= 2; depth += 1) {
      const next = [];
      for (const ek of frontier) for (const h of hooksAtEnd(g, ek)) {
        if (h.verdict === '다른 대상' || links.has(h.link_id)) continue;
        links.set(h.link_id, depth);
        for (const o of [h.subject_end, h.target_end]) if (!reached.has(o)) { reached.set(o, depth); next.push(o); }
      }
      frontier = next.sort(cmpStr);
    }
    const seqOf = (h) => Math.min(...[h.subject_end, h.target_end].map((e) => endRow(g, e)?.cluster_seq ?? Number.MAX_SAFE_INTEGER));
    // 같은 거리면 같은 대상 연결 먼저, 판단 보류는 뒤(2차 검토 12-11), 그다음 cluster_seq
    const vr = (id) => (hookRow(g, id).verdict === '같은 대상' ? 0 : 1);
    const list = [...links.entries()].map(([id, depth]) => ({ link_id: id, depth, v: vr(id), seq: seqOf(hookRow(g, id)) }))
      .sort((a, b) => a.depth - b.depth || a.v - b.v || a.seq - b.seq || cmpStr(a.link_id, b.link_id));
    // 이 묶음의 연결 가운데 두 번 넘게 건너야 닿는 것(수만)
    let beyond = 0;
    if (cid !== null) {
      const inCluster = g.all("SELECT h.link_id FROM hooks h JOIN hook_ends e ON e.end_key = h.subject_end WHERE e.cluster_id = ? AND h.verdict != '다른 대상'", cid).map((r) => r.link_id);
      beyond = inCluster.filter((id) => !links.has(id)).length;
    }
    // 다른 대상: 양쪽 끝이 모두 닿았을 때만
    const other = new Set();
    for (const ek of reached.keys()) for (const h of hooksAtEnd(g, ek)) if (h.verdict === '다른 대상' && reached.has(h.subject_end) && reached.has(h.target_end)) other.add(h.link_id);
    const cl = cid !== null ? g.get('SELECT * FROM hook_clusters WHERE cluster_id = ?', cid) : null;
    out.push({ cluster: cl ? { ...cl } : null, cluster_id: cid, seeds: ends.length, links: list, beyond, other: [...other].sort(cmpStr) });
  }
  out.sort((a, b) => b.seeds - a.seeds || (a.cluster?.size ?? 0) - (b.cluster?.size ?? 0) || (a.cluster_id ?? 0) - (b.cluster_id ?? 0));
  return out;
};
const clusterHeader = (c) => {
  if (!c.cluster) return '단서 묶음 (묶음 없음)';
  const titles = parseJson(c.cluster.titles, []);
  return `단서 묶음 #${c.cluster.cluster_id} · 끝점 ${c.cluster.size} · 걸린 이야기 ${titles.length}${c.cluster.has_open ? ' · 안 풀린 단서 있음' : ''}${c.cluster.size > LIMITS.bigCluster ? ' · 큰 묶음(여러 주제가 이어져 있음)' : ''}`;
};

export const getHooks = (g, args) => {
  const status = args.status ?? 'all';
  const page = args.page ?? 1;
  if (page < 1) return fail('page는 1 이상이다');
  if (!args.keyword && !args.entity) return fail(status === 'open' ? 'status "open"만으로는 너무 넓다. keyword나 entity로 좁혀 다시 부른다' : 'keyword와 entity 가운데 하나는 있어야 한다');
  let node = null;
  if (args.entity) {
    const res = resolveEntity(g, args.entity, null);
    if (res.notFound) return ok(notFoundText('entity: ', args.entity, res.similar), { not_found: true, similar: res.similar });
    if (res.candidates) return ok(candidatesText(g, `[대상 후보] entity "${args.entity}"`, res), { ambiguous: true, candidates: res.candidates.map((c) => c.node_key) });
    node = res.node_key;
  }
  const keyword = args.keyword ? nfkc(args.keyword).trim() : null;
  const head = `[단서] ${keyword ? `키워드 "${keyword}"` : ''}${keyword && node ? ' · ' : ''}${node ? `대상 ${nodeName(g, node)} (${node})` : ''}${status === 'open' ? ' · 안 풀린 단서만' : ''}`;
  const open = openSeeds(g, { keyword, node });
  if (status === 'open') {
    const shown = open.slice(0, LIMITS.hookOpen);
    const sec = `안 풀린 단서 ${open.length}${open.length > shown.length ? `(앞 ${shown.length}건만, ${open.length - shown.length}건 뺌)` : ''}:`;
    const blocks = shown.map((id) => ({ ...block(sec, (ctx) => formatOpenHook(g, id, ctx)), id }));
    const pg = paginate(g, { head: (p) => { const ctx = newCtx(); if (node) ctx.nodes.add(node); return { lines: [p > 1 ? `${head} · page ${p}(앞 쪽에 이어서)` : head], ctx }; }, blocks, page });
    if (pg.error) return fail(pg.error);
    return ok(pg.text, { open: blocks.slice(pg.from, pg.to).map((x) => x.id), page, pages: pg.pages }, pg.ctx, { open: open.length - shown.length, next_pages: pg.pages - page });
  }
  const seeds = clhSeeds(g, { keyword, node });
  const seedEnds = [...new Set(seeds.flatMap((s) => endsOfItem(g, s.item_id)))];
  const walks = hookWalk(g, seedEnds);
  const shownWalks = walks.slice(0, LIMITS.hookClusters);
  const openShown = open.slice(0, LIMITS.hookSeedOpen);
  const pageHead = (p) => {
    if (p > 1) return { lines: [`${head} · page ${p}(앞 쪽에 이어서)`], ctx: newCtx() };
    const out = [head, `씨앗 단서 항목 ${seeds.length} · 연결 있는 끝점 ${seedEnds.length} · 묶음 ${walks.length}${walks.length > shownWalks.length ? `(앞 ${shownWalks.length}개만, ${walks.length - shownWalks.length}개 뺌)` : ''} · 낼 연결 ${shownWalks.reduce((n, w) => n + w.links.length, 0)}건`, '(공개 앞뒤는 독자가 접한 순서이고 작중 순서가 아니다)'];
    if (!walks.length) out.push(seeds.length ? '씨앗 단서 항목에 연결(단서↔공개)이 없다.' : '맞는 단서 항목이 없다.');
    const ctx = newCtx();
    if (node) ctx.nodes.add(node);
    return { lines: out, ctx };
  };
  // 묶음마다 머리줄 아래 연결(가까운 것부터). 한 쪽에 연결 15건, 8,000자 안에서
  const blocks = [];
  for (const w of shownWalks) {
    const sec = `${clusterHeader(w)} · 연결 ${w.links.length}건 · 두 번 넘게 건너야 닿는 연결 ${w.beyond}건(내지 않음)`;
    for (const l of w.links) blocks.push({ ...block(sec, (ctx) => formatHook(g, l.link_id, ctx).map((x, i) => (i === 0 ? `${x} · 건넌 수 ${l.depth}` : x))), id: l.link_id });
    if (w.other.length) blocks.push(block(sec, (ctx) => w.other.map((id) => formatHook(g, id, ctx, { head: true })[0]), { count: 0, weight: 0 }));
  }
  const openSec = `안 풀린 단서 ${open.length}${open.length > openShown.length ? `(앞 ${openShown.length}건만. status "open"으로 더 본다)` : ''}:`;
  for (const id of openShown) blocks.push(block(openSec, (ctx) => formatOpenHook(g, id, ctx), { weight: 0 }));
  const pg = paginate(g, { head: pageHead, blocks, page, maxWeight: LIMITS.hookPage });
  if (pg.error) return fail(pg.error);
  const shown = blocks.slice(pg.from, pg.to);
  return ok(pg.text, { seeds: seeds.map((s) => s.item_id), clusters: walks.map((w) => w.cluster_id), links: shown.filter((x) => x.id).map((x) => x.id), links_total: shownWalks.reduce((n, w) => n + w.links.length, 0), open: openShown, page, pages: pg.pages }, pg.ctx, {
    links: blocks.slice(pg.to).filter((x) => x.id).length, clusters: Math.max(0, walks.length - LIMITS.hookClusters), open: Math.max(0, open.length - openShown.length), beyond: walks.reduce((n, w) => n + w.beyond, 0), next_pages: pg.pages - page,
  });
};

// ---------------------------------------------------------------------------
// 6.6 get_scene_lines

const sceneSuggest = (g, sid) => {
  const all = [...scenesOf(g).keys()];
  for (let n = sid.length; n >= 1; n -= 1) {
    const p = sid.slice(0, n);
    const hits = all.filter((s) => s.startsWith(p));
    if (hits.length) return hits.slice(0, LIMITS.sceneSuggest);
  }
  return [];
};
const sceneHeader = (g, sid, a, b) => {
  const s = scenesOf(g).get(sid);
  const t = titlesOf(g).get(s.title_id);
  const parts = [`${t?.category_name ?? t?.category ?? ''} "${t?.title ?? s.title_id}"`];
  if (s.sub_title) parts.push(`장면 "${s.sub_title}"`);
  if (s.history_order !== null && s.history_order !== undefined) parts.push(`공식 연표 ${s.history_order}`);
  if (s.release_date) parts.push(`공개 ${s.release_date}`);
  if (s.chronology_type) parts.push(LABELS.chronology_type[s.chronology_type] ?? s.chronology_type);
  if (t && t.graph_level !== 'pass3') parts.push(`그래프 반영 ${t.graph_level}(${LABELS.graph_level[t.graph_level] ?? ''})`);
  return `[원문 ${sid} L${String(a).padStart(4, '0')}-L${String(b).padStart(4, '0')} / 전체 ${s.line_count}줄] ${parts.join(' · ')}`;
};
const readLines = (g, sid, a, b) => g.all('SELECT line_no, text FROM scene_lines WHERE scene_id = ? AND line_no BETWEEN ? AND ? ORDER BY line_no', sid, a, b);

export const getSceneLines = (g, args) => {
  if (args.ranges !== undefined && args.scene_id !== undefined) return fail('scene_id와 ranges는 함께 줄 수 없다(둘 중 하나)');
  if (args.ranges !== undefined) return getSceneRanges(g, args.ranges);
  if (args.scene_id === undefined) return fail('scene_id나 ranges 가운데 하나는 있어야 한다');
  const sid = args.scene_id;
  const s = scenesOf(g).get(sid);
  if (!s) { const sug = sceneSuggest(g, sid); return fail(`없는 장면: ${sid}${sug.length ? ` — 비슷한 장면: ${sug.join(', ')}` : ''}`, { suggestions: sug }); }
  const n = s.line_count;
  if (args.from !== undefined && args.to !== undefined && args.to < args.from) return fail('to가 from보다 작다');
  let a; let b;
  if (args.from === undefined && args.to === undefined) { a = 1; b = Math.min(n, LIMITS.sceneLinesMax); }
  else {
    const f = args.from ?? args.to;
    const t = args.to ?? (args.from + LIMITS.sceneLinesMax - 1);
    a = Math.max(1, f - LIMITS.sceneLinesPad);
    b = Math.min(n, t + LIMITS.sceneLinesPad);
  }
  if (a > n) return fail(`장면 ${sid}은 ${n}줄이다(from ${args.from ?? args.to}은 범위 밖)`);
  let next = null;
  if (b - a + 1 > LIMITS.sceneLinesMax) { b = a + LIMITS.sceneLinesMax - 1; next = b + 1; }
  const ctx = newCtx();
  // 줄 상한과 글자 상한(toolChars) 가운데 먼저 닿는 쪽에서 끊는다(끝 안내·주의 글 자리로 300자를 남긴다)
  const ch = sceneChunk(g, ctx, sid, a, b, LIMITS.toolChars - 300);
  const out = ch.out;
  let byChars = false;
  if (ch.to < b) { b = ch.to; next = b + 1; byChars = true; }
  if (next) out.push(`(${byChars ? `${LIMITS.toolChars.toLocaleString('en-US')}자` : `${LIMITS.sceneLinesMax}줄`}에서 잘랐다. 이어 읽기: from=${next})`);
  else if (b < n && args.from === undefined && args.to === undefined) out.push(`(이어 읽기: from=${b + 1})`);
  out.push(...tailLines(g, ctx).filter((l) => !l.startsWith('그래프 미반영'))); // 머리줄에 이미 적었다
  return ok(out.join('\n'), { scene_id: sid, from: a, to: b, line_count: n, next_from: next ?? (b < n ? b + 1 : null) }, ctx.lines, next ? { lines: n - b } : {});
};

/** 덩어리 하나: 머리줄 + 줄 번호 붙은 원문. maxChars를 넘기 전 줄에서 끊는다 → { out, to }(to < a면 한 줄도 못 냄) */
const sceneChunk = (g, ctx, sid, a, b, maxChars = Infinity) => {
  const rows = readLines(g, sid, a, b).map((r) => ({ n: r.line_no, t: `L${String(r.line_no).padStart(4, '0')} ${r.text}` }));
  let to = b;
  let size = sceneHeader(g, sid, a, b).length;
  for (const r of rows) { size += r.t.length + 1; if (size > maxChars) { to = r.n - 1; break; } }
  if (to < a) return { out: [], to: a - 1 };
  touchScene(g, ctx, sid);
  ctx.lines.push({ scene_id: sid, from: a, to });
  return { out: [sceneHeader(g, sid, a, to), ...rows.filter((r) => r.n <= to).map((r) => r.t)], to };
};

/** 여러 범위(6.6, 12-11 더함): 칸마다 "장면ID:시작-끝" 또는 "장면ID". 5칸까지, 모두 합쳐 150줄. 틀린 칸은 그 칸만 오류 줄 */
const getSceneRanges = (g, ranges) => {
  if (!ranges.length) return fail('ranges가 비어 있다');
  if (ranges.length > LIMITS.sceneRanges) return fail(`ranges는 ${LIMITS.sceneRanges}칸까지다(${ranges.length}칸)`);
  const errors = [];
  const parsed = [];
  ranges.forEach((raw, i) => {
    const m = /^\s*([^:\s]+)\s*(?::\s*(\d+)\s*(?:-\s*(\d+))?\s*)?$/.exec(String(raw));
    if (!m) { errors.push(`ranges[${i}] "${raw}": 꼴이 틀렸다("장면ID:시작-끝" 또는 "장면ID")`); return; }
    const sid = m[1];
    const s = scenesOf(g).get(sid);
    if (!s) { const sug = sceneSuggest(g, sid); errors.push(`ranges[${i}] "${raw}": 없는 장면${sug.length ? ` — 비슷한 장면: ${sug.join(', ')}` : ''}`); return; }
    const n = s.line_count;
    let a; let b;
    if (m[2] === undefined) { a = 1; b = Math.min(n, LIMITS.sceneLinesMax); }
    else {
      const f = Number(m[2]); const t = m[3] === undefined ? f : Number(m[3]);
      if (t < f) { errors.push(`ranges[${i}] "${raw}": 끝이 시작보다 작다`); return; }
      a = Math.max(1, f - LIMITS.sceneLinesPad);
      b = Math.min(n, t + LIMITS.sceneLinesPad);
      if (a > n) { errors.push(`ranges[${i}] "${raw}": 장면은 ${n}줄이다`); return; }
    }
    parsed.push({ i, sid, a, b });
  });
  // 같은 장면의 겹치거나 붙은 범위는 합친다(처음 나온 칸 자리에 둔다)
  const merged = [];
  for (const p of parsed) {
    const same = merged.filter((x) => x.sid === p.sid && p.a <= x.b + 1 && p.b >= x.a - 1);
    if (!same.length) { merged.push({ ...p }); continue; }
    const host = same[0];
    for (const x of same) { host.a = Math.min(host.a, x.a); host.b = Math.max(host.b, x.b); }
    host.a = Math.min(host.a, p.a); host.b = Math.max(host.b, p.b);
    for (const x of same.slice(1)) merged.splice(merged.indexOf(x), 1);
  }
  const ctx = newCtx();
  const out = [];
  let left = LIMITS.sceneRangesTotal;
  // 글자 상한: 오류 줄·자른 안내·주의 글 자리를 남긴다
  let charsLeft = LIMITS.toolChars - 300 - errors.reduce((x, e) => x + e.length + 6, 0) - merged.length * 80;
  const cutNotes = [];
  const shown = [];
  let byChars = false;
  for (const r of merged) {
    const len = r.b - r.a + 1;
    if (left <= 0 || charsLeft <= 0) { cutNotes.push(`${r.sid} L${r.a}-${r.b} 통째로 뺐다(이어 읽기: ${r.sid}:${r.a}-${r.b})`); if (charsLeft <= 0) byChars = true; continue; }
    let b = len > left ? r.a + left - 1 : r.b;
    const ch = sceneChunk(g, ctx, r.sid, r.a, b, charsLeft);
    if (ch.to < b) { b = ch.to; byChars = true; }
    if (b < r.a) { cutNotes.push(`${r.sid} L${r.a}-${r.b} 통째로 뺐다(이어 읽기: ${r.sid}:${r.a}-${r.b})`); charsLeft = 0; continue; }
    if (b < r.b) cutNotes.push(`${r.sid} L${b + 1}-${r.b}을 뺐다(이어 읽기: ${r.sid}:${b + 1}-${r.b})`);
    out.push(...ch.out);
    shown.push({ scene_id: r.sid, from: r.a, to: b });
    left -= b - r.a + 1;
    charsLeft -= ch.out.reduce((x, l) => x + l.length + 1, 0);
  }
  for (const e of errors) out.push(`오류: ${e}`);
  if (cutNotes.length) out.push(`(모두 합쳐 ${LIMITS.sceneRangesTotal}줄${byChars ? `·${LIMITS.toolChars.toLocaleString('en-US')}자` : ''} 상한으로 잘랐다: ${cutNotes.join(' · ')})`);
  out.push(...tailLines(g, ctx).filter((l) => !l.startsWith('그래프 미반영')));
  if (!shown.length) return { ...fail(`낼 수 있는 범위가 없다: ${errors.join(' / ')}`), data: { errors } };
  return ok(out.join('\n'), { ranges: shown, errors }, ctx.lines, cutNotes.length ? { ranges: cutNotes.length } : {});
};

// ---------------------------------------------------------------------------
// 7. 첫 묶음

// 질문의 틀 낱말(분류 이름·묻는 말)은 '드문 낱말'로 쓰지 않는다(원문에서 드물어도 질문의 뜻과 무관하다)
const FRAME_WORDS = new Set(['메인', '스토리', '이벤트', '사이드', '특별', '유실물', '서브', '퀘스트', '니케', '에피소드', '캐릭터', '블라블라', '애장품', '돌발', '전초기지', '챕터', '장면', '장면들', '화자', '라벨', '등장', '인물', '이름', '텍스트', '어드벤처', '시점', '초반', '중반', '후반', '각각', '이후', '다음', '대사', '발화', '기록', '언급', '직접', '본래', '본명', '정체', '관계', '실제로', '나중', '진짜', '이유', '방법', '목적']);
const isFrameWord = (w) => FRAME_WORDS.has(w) || /^(무엇|누구|어떤|어떻게|어디|언제|왜|몇)/.test(w) || /(는가|인가|었는가|였는가|는지|인지|하는가|되는가|되며|이며|으며)$/.test(w);
const IDENTITY_WORDS = /\?\?\?|미상|정체|누구(였|인|로\s*밝혀)|밝혀|본래\s*이름|본명|화자\s*라벨|작성자/;
const HOOK_WORDS = /단서|떡밥|복선|암시|회수|풀리|의미가\s*무엇/;
/** 단서 키워드 어휘: 소문자 키워드 → 항목들 */
const clueVocab = (g) => lazy(g, 'clueVocab', () => {
  const m = new Map();
  for (const x of clhItems(g)) { const k = lower(x.keyword).trim(); if (cps(k) < 2) continue; if (!m.has(k)) m.set(k, []); m.get(k).push(x.item_id); }
  return { map: m, keys: [...m.keys()].sort((a, b) => b.length - a.length || cmpStr(a, b)) };
});

/** q 안에 f가 [a, b)와 겹치지 않는 자리에 나오는가 */
const occursOutside = (q, f, a, b) => {
  for (let p = q.indexOf(f); p >= 0; p = q.indexOf(f, p + 1)) if (p + f.length <= a || p >= b) return true;
  return false;
};
/** q 안에 f가 [a, b)와 겹치는 자리에 나오는가 */
const occursInside = (q, f, a, b) => {
  for (let p = q.indexOf(f); p >= 0; p = q.indexOf(f, p + 1)) if (p < b && p + f.length > a) return true;
  return false;
};
/**
 * 부제로 가리킨 장면(1.3 R2). 질문을 squashTitle로 줄인 글에서 부제 꼴을 찾는다.
 * → [{ scene_id, via: 'title_subtitle' | 'subtitle', sub_title, shared, weight }](장면마다 하나. 장면은 부제가 하나뿐이다)
 */
const subtitleHits = (g, text, titlesFound, B) => {
  const usePair = B.subtitlePairWeight > 0;
  const useOnly = B.subtitleWeight > 0;
  if (!usePair && !useOnly) return [];
  const mat = subtitleMaterials(g);
  const q = squashTitle(text);
  const minLen = Math.min(usePair ? B.subtitlePairMinChars : Infinity, useOnly ? B.subtitleMinChars : Infinity);
  // 1. 통째로 든 부제 꼴(긴 것 먼저)의 첫 자리. 더 긴 꼴의 자리에 통째로 든 짧은 꼴은 버린다
  const found = [];
  for (const x of mat.list) {
    if (x.len < minLen) break;
    const a = q.indexOf(x.form);
    if (a >= 0) found.push({ x, a, b: a + x.form.length });
  }
  const kept = found.filter((f) => !found.some((o) => o.x.len > f.x.len && o.a <= f.a && f.b <= o.b));
  const titleSet = new Set(titlesFound);
  const out = [];
  const sub = (sid) => scenesOf(g).get(sid)?.sub_title ?? '';
  for (const f of kept) {
    // 2. 제목 + 부제: 이야기를 질문에서 찾았거나(챕터 번호 포함) 그 이야기의 제목 꼴이 부제 자리 밖에 있다
    const pairs = [];
    if (usePair && f.x.len >= B.subtitlePairMinChars) {
      for (const sid of f.x.scenes) {
        const tid = titleOfScene(g, sid);
        const tfs = mat.titleForms.get(tid) ?? [];
        // ② 제목 꼴이 부제 자리 밖에 있다 / ① 이야기를 찾았고, 제목 꼴이 부제 자리와 겹치는 자리에는 하나도 안 나온다
        // (겹쳐서만 나오면 제목을 찾은 근거가 부제와 같은 글자다. 챕터 번호로만 찾은 이야기는 짝)
        if (tfs.some((tf) => occursOutside(q, tf, f.a, f.b)) || (titleSet.has(tid) && !tfs.some((tf) => occursInside(q, tf, f.a, f.b)))) pairs.push(sid);
      }
    }
    if (pairs.length) {
      for (const sid of pairs) out.push({ scene_id: sid, via: 'title_subtitle', sub_title: sub(sid), shared: f.x.scenes.length, weight: B.subtitlePairWeight * idfOf(g, 1) });
      continue;
    }
    // 3. 부제만: 긴 꼴·적은 장면·이름이나 제목이 아님·부제 글이 다른 장면 원문에 드묾
    if (!useOnly || f.x.len < B.subtitleMinChars || f.x.scenes.length > B.subtitleMaxScenes) continue;
    if (mat.nameForms.has(f.x.form) || mat.allTitleForms.has(f.x.form)) continue;
    const own = new Set(f.x.scenes);
    const others = new Set();
    let usable = true;
    for (const raw of f.x.raws) {
      if (!ftsPieces(raw).length) { usable = false; break; }
      const r = unitLines(g, raw);
      if (r.capped) { usable = false; break; }
      for (const h of r.hits) if (!own.has(h.scene_id)) others.add(h.scene_id);
    }
    if (!usable || others.size > B.subtitleTextMaxScenes) continue;
    for (const sid of f.x.scenes) out.push({ scene_id: sid, via: 'subtitle', sub_title: sub(sid), shared: f.x.scenes.length, weight: B.subtitleWeight * idfOf(g, f.x.scenes.length) });
  }
  return out;
};

/**
 * 추정 대상 덩어리에 넣을 기록의 순서(1.4 R3): 그 대상의 소속·지휘 관계와 정체 기록('정체 후보 있음') 가운데 묶음에 아직 없는 것.
 * 등급 0 근거 장면에 그 이름이 적힘 → 1 근거 장면의 이야기가 그 이름의 범위 이야기 → 2 그 밖. 관계는 상대마다 1건(한 번 고른 상대는 다시 안 고름),
 * 정체 기록은 통틀어 1건(등급 0이면 맨 앞, 아니면 그 등급의 관계 뒤). 등급 2는 개요의 최신 소속(affil) 순서. → [[kind, id]]
 */
const guessRecordOrder = (g, x, d, inPack) => {
  const key = x.node_key;
  const nameScenes = x.term.scenes;
  const scopeTitles = new Set((nameIndex(g).byKey.get(x.term.key) ?? []).map((r) => r.scope_title).filter(Boolean));
  const gradeOf = (kind, id) => {
    const inf = recordInfo(g, kind, id);
    let gr = 2;
    for (const sid of inf?.scenes ?? []) { if (nameScenes.has(sid)) return 0; if (scopeTitles.has(titleOfScene(g, sid))) gr = 1; }
    return gr;
  };
  const pairN = new Map(d.pairList.map(([other, rs]) => [other, rs.length]));
  const affilPos = new Map(d.affil.map((a, i) => [a.other, i]));
  const affilLink = new Map(d.affil.map((a) => [a.other, a.link_id]));
  const rels = d.rels.filter((r) => (r.relation_type === 'affiliation' || r.relation_type === 'command_or_hierarchy') && !inPack.has(`D:${r.link_id}`))
    .map((r) => ({ r, other: r.subject_key === key ? r.target_key : r.subject_key, grade: gradeOf('D', r.link_id) }));
  const ids = d.revealed.filter((id) => !inPack.has(`B:${id}`)).map((id) => ({ id, grade: gradeOf('B', id) }));
  // 상대 하나의 기록 가운데 chain_seq가 큰 것, 같으면 link_id 순서의 첫 것
  const bestOf = (xs) => xs.reduce((a, b) => ((b.r.chain_seq ?? 0) > (a.r.chain_seq ?? 0) || ((b.r.chain_seq ?? 0) === (a.r.chain_seq ?? 0) && cmpStr(b.r.link_id, a.r.link_id) < 0) ? b : a));
  const out = [];
  const usedOther = new Set();
  let idTaken = false;
  for (const grade of [0, 1, 2]) {
    const byOther = new Map();
    for (const y of rels) if (y.grade === grade && !usedOther.has(y.other)) { if (!byOther.has(y.other)) byOther.set(y.other, []); byOther.get(y.other).push(y); }
    const picks = grade < 2
      ? [...byOther].map(([other, xs]) => ({ other, n: xs.length, y: bestOf(xs) }))
        .sort((a, b) => b.n - a.n || (pairN.get(b.other) ?? 0) - (pairN.get(a.other) ?? 0) || cmpStr(a.y.r.link_id, b.y.r.link_id))
      : [...byOther].map(([other, xs]) => ({ other, y: xs.find((y) => y.r.link_id === affilLink.get(other)) ?? bestOf(xs) }))
        .sort((a, b) => (affilPos.get(a.other) ?? Number.MAX_SAFE_INTEGER) - (affilPos.get(b.other) ?? Number.MAX_SAFE_INTEGER) || cmpStr(a.y.r.link_id, b.y.r.link_id));
    const list = picks.map((p) => ['D', p.y.r.link_id]);
    for (const p of picks) usedOther.add(p.other);
    const idHere = idTaken ? null : ids.find((y) => y.grade === grade);
    if (idHere) { idTaken = true; if (grade === 0) list.unshift(['B', idHere.id]); else list.push(['B', idHere.id]); }
    out.push(...list);
  }
  return out;
};

export const firstPack = (g, question, budget = {}) => withLookupCache(g, () => {
  const B = { ...PACK, ...budget };
  const N = sceneCount(g);
  const tools = [];
  const m = matchNames(g, question, { singleLetter: B.singleLetterNames });
  const text = m.text;
  const tl = text.toLowerCase();
  const { phrases, spans } = quotedPhrases(text);
  const nameSpans = m.terms.flatMap((t) => t.positions.map((p) => [p, p + t.key.length]));
  const phraseUnits = phrases.filter((p) => squash(p).replace(/\?/g, '') && cps(squash(p)) >= 2);
  // 1. 이름 낱말의 장면 집합(1.1 R1: 별칭은 표기가 적힌 장면만, R2: 후보를 못 고른 이름도 표기가 적힌 장면에 점수)
  const nameTerms = m.terms.filter((t) => t.candidates.length || t.scoped_skipped > 0)
    .map((t) => ({ ...t, source: 'name', sources: ['name'], scenes: new Set(termScenes(g, t)) }));
  // 1-2. 이름으로 안 잡히는 열쇠(1.1 R3): 호칭·단서 낱말·묘사형 화자, 긴 것 먼저, 열쇠끼리는 겹치지 않게.
  // 이름과 글자열이 같은 열쇠는 그 이름 낱말의 장면 집합에 합치고, 이름과 자리가 겹치면 이름보다 긴 열쇠만 따로 센다
  const ek = extraKeys(g);
  const nameByKey = new Map(nameTerms.map((t) => [t.key, t]));
  const nameSpanList = m.terms.flatMap((t) => t.positions.map((p) => ({ a: p, b: p + t.key.length, key: t.key })));
  const keyCovered = new Array(tl.length).fill(false);
  const keyTerms = [];
  const keySpans = [];
  for (const k of ek.keys) {
    if (!tl.includes(k)) continue;
    const x = ek.map.get(k);
    const same = nameByKey.get(k);
    if (same) {
      for (const p of same.positions) for (let i = p; i < p + k.length; i += 1) keyCovered[i] = true;
      for (const sid of x.scenes) same.scenes.add(sid);
      for (const src of sourcesOrder(x.sources)) if (!same.sources.includes(src)) same.sources.push(src);
      continue;
    }
    const poss = [];
    for (const pos of termPositions(tl, k)) {
      const end = pos + k.length;
      let free = true;
      for (let i = pos; i < end; i += 1) if (keyCovered[i]) free = false;
      if (!free) continue;
      if (nameSpanList.some((n) => n.key !== k && n.a < end && pos < n.b && n.b - n.a >= k.length)) continue;
      for (let i = pos; i < end; i += 1) keyCovered[i] = true;
      poss.push(pos);
    }
    if (!poss.length) continue;
    const sources = sourcesOrder(x.sources);
    keyTerms.push({ term: text.slice(poss[0], poss[0] + k.length), key: k, positions: poss, candidates: [], ambiguous: false, source: sources[0], sources, scenes: new Set(x.scenes) });
    for (const p of poss) keySpans.push([p, p + k.length]);
  }
  // 열쇠가 이름의 모든 자리를 통째로 덮으면 그 이름은 장면 점수를 주지 않는다(1.1 3차. 대상 고르기·기록 무게에는 그대로 쓴다)
  for (const t of nameTerms) {
    const by = t.positions.map((p) => keyTerms.find((x) => x.positions.some((a) => a <= p && p + t.key.length <= a + x.key.length)));
    if (by.every(Boolean)) t.covered_by = [...new Set(by.map((x) => x.term))];
  }
  // ???: 질문에 ???·미상·정체불명(정체 불명)이 있으면 미상 화자 항목의 장면
  const unkHits = [...text.matchAll(UNKNOWN_WORDS)];
  if (unkHits.length) {
    keyTerms.push({ term: '???', key: '???', positions: unkHits.map((h) => h.index), candidates: [], ambiguous: false, source: 'unknown', sources: ['unknown'], scenes: new Set(unknownScenes(g)) });
    for (const h of unkHits) keySpans.push([h.index, h.index + h[0].length]);
  }
  // 잡힌 낱말(이름 + 열쇠). 표기가 적힌 장면이 0이면 점수 없음. 장면 점수에는 열쇠에 덮인 이름을 뺀 것만 쓴다
  const foundTerms = [...nameTerms, ...keyTerms].filter((t) => t.scenes.size)
    .map((t) => Object.assign(t, { idf: idfOf(g, t.scenes.size) }))
    .sort((a, b) => b.idf - a.idf || a.positions[0] - b.positions[0]);
  const scoreTerms = foundTerms.filter((t) => !t.covered_by);
  // 대상을 고르는 이름 낱말(후보 있는 것). 고르는 순서는 1.0의 희소도(selIdf) 그대로
  const terms = nameTerms.filter((t) => t.candidates.length).map((t) => {
    if (!('idf' in t)) t.idf = 0;
    t.selIdf = idfOf(g, selectScenes(g, t).size);
    return t;
  }).sort((a, b) => b.selIdf - a.selIdf || a.positions[0] - b.positions[0]);
  // 2. 질문 성격
  const isIdentity = IDENTITY_WORDS.test(text);
  const vocab = clueVocab(g);
  const clueTerms = [];
  for (const k of vocab.keys) if (tl.includes(k) && termPositions(tl, k).length) clueTerms.push(k);
  const isHook = HOOK_WORDS.test(text) || clueTerms.length > 0;
  // 대상(희소도 높은 순, 중복 없이 8개)
  const nodeList = [];
  for (const t of terms) for (const c of t.candidates) if (!nodeList.some((x) => x.node_key === c.node_key)) nodeList.push({ node_key: c.node_key, term: t.term, idf: t.selIdf });
  const nodesShown = nodeList.slice(0, B.nodes);
  // 3. 재료
  const pool = new Map(); // kind:id → { kind, id, via: Set, w }
  const addPool = (kind, id, via) => { const k = `${kind}:${id}`; if (!pool.has(k)) pool.set(k, { kind, id, via: new Set() }); pool.get(k).via.add(via); };
  // 쌍
  const pairs = [];
  if (terms.length >= 2) {
    const cand = [];
    for (let i = 0; i < terms.length; i += 1) for (let j = i + 1; j < terms.length; j += 1)
      for (const ca of terms[i].candidates) for (const cb of terms[j].candidates) if (ca.node_key !== cb.node_key) cand.push({ a: ca.node_key, b: cb.node_key, w: terms[i].selIdf + terms[j].selIdf, i, j });
    cand.sort((x, y) => y.w - x.w || x.i - y.i || x.j - y.j);
    for (const c of cand) {
      if (pairs.length >= B.pairs) break;
      if (pairs.some((p) => (p.a === c.a && p.b === c.b) || (p.a === c.b && p.b === c.a))) continue;
      pairs.push(c);
    }
    if (pairs.length) tools.push('get_pair_interactions');
  }
  const pairDatas = pairs.map((p) => ({ ...p, d: pairData(g, p.a, p.b, { cap: B.pairRecordsInPack }) }));
  for (const p of pairDatas) for (const r of p.d.kept) addPool('D', r.link_id, 'pair');
  // 대상 개요(요약)
  const overviews = nodesShown.slice(0, B.overviewNodes).map((n) => ({ ...n, d: overviewData(g, n.node_key, { summary: true }) }));
  if (overviews.length) tools.push('get_entity_overview');
  for (const o of overviews) {
    for (const a of o.d.affil.slice(0, 3)) addPool('D', a.link_id, 'overview');
    for (const id of o.d.revealed.slice(0, 5)) addPool('B', id, 'overview');
  }
  // 정체
  const qLinesAreUnknown = phraseUnits.some((p) => unitLines(g, p).hits.some((h) => h.speaker === '???' || /^\s*\?\?\?\s*:/.test(h.text)));
  let dossier = null;
  if (isIdentity || qLinesAreUnknown) {
    dossier = dossierData(g, { query: text }, { extraTitles: m.titles, nodes: isIdentity ? nodesShown.slice(0, B.overviewNodes).map((n) => n.node_key) : [], phrases: phraseUnits, singleLetter: B.singleLetterNames });
    tools.push('get_mystery_dossier');
    for (const [id] of dossier.recs.slice(0, B.dossierRecords)) addPool('B', id, 'dossier');
  }
  // 단서
  let hookInfo = null;
  if (isHook) {
    const seedItems = [];
    for (const k of clueTerms) for (const id of vocab.map.get(k)) if (!seedItems.includes(id)) seedItems.push(id);
    if (HOOK_WORDS.test(text)) for (const n of nodesShown.slice(0, 2)) for (const x of clhSeeds(g, { node: n.node_key })) if (!seedItems.includes(x.item_id)) seedItems.push(x.item_id);
    const seeds = seedItems.slice(0, B.hookSeeds);
    const walks = hookWalk(g, [...new Set(seeds.flatMap((s) => endsOfItem(g, s)))]);
    const links = [];
    for (const w of walks) for (const l of w.links) if (links.length < B.hookLinks && !links.includes(l.link_id)) links.push(l.link_id);
    for (const id of links) addPool('C', id, 'hooks');
    const open = [];
    for (const k of clueTerms) for (const id of openSeeds(g, { keyword: k })) if (!open.includes(id)) open.push(id);
    for (const id of open.slice(0, 5)) addPool('O', id, 'hooks');
    hookInfo = { seeds, walks: walks.length, links: links.length, open: open.length };
    tools.push('get_hooks');
  }
  // 글귀: 따옴표 어구 + 이름으로 안 잡힌 드문 낱말
  const titleForms = m.titles.flatMap((t) => [squashTitle(titlesOf(g).get(t)?.title ?? ''), squashTitle(t.split('__')[1] ?? '')]).filter(Boolean);
  const words = leftoverWords(text, [...spans, ...nameSpans, ...keySpans]).filter((w) => !phrases.includes(w) && cps(w) >= 3 && !isFrameWord(w) && !titleForms.some((f) => f.includes(squashTitle(w))));
  const units = [];
  for (const p of phraseUnits) { const r = unitLines(g, p); units.push({ unit: p, quoted: true, hits: r.hits }); }
  for (const w of words) {
    const pieces = ftsPieces(w);
    if (!pieces.length) continue;
    const r = unitLines(g, w);
    const sc = new Set(r.hits.map((h) => h.scene_id));
    if (!sc.size || sc.size > B.rareMaxScenes) continue;
    units.push({ unit: w, quoted: false, hits: r.hits });
  }
  for (const u of units) {
    u.scenes = new Set(u.hits.map((h) => h.scene_id));
    u.idf = idfOf(g, u.scenes.size);
    // 글귀가 맞은 줄에 걸린 기록(정체·관계·단서)
    for (const h of u.hits.slice(0, 200)) for (const [k, id] of recordsAtLine(g, h.scene_id, h.line_no)) if (k !== 'P') addPool(k, id, `unit:${u.unit}`);
  }
  if (units.length) tools.push('search_lore');
  // 4. 장면 점수
  const score = new Map();
  const part = (sid, key, w) => { if (!score.has(sid)) score.set(sid, { term: 0, title: 0, phrase: 0, subtitle: 0, record: 0 }); score.get(sid)[key] += w; };
  for (const t of scoreTerms) for (const sid of t.scenes) part(sid, 'term', t.idf);
  const titleInfo = m.titles.map((tid) => { const sids = titleScenes(g).get(tid) ?? []; return { title_id: tid, scenes: sids.length, weight: idfOf(g, sids.length) }; });
  for (const ti of titleInfo) for (const sid of titleScenes(g).get(ti.title_id) ?? []) part(sid, 'title', ti.weight);
  // 글귀(1.3 R1): 맞은 장면이 1 이상 phraseExactMaxScenes 이하인 따옴표 어구는 '정확한 인용'
  const unitWeight = (u) => {
    if (u.quoted && u.scenes.size >= 1 && u.scenes.size <= B.phraseExactMaxScenes) return Math.max(B.phraseWeight, B.phraseExactWeight);
    return u.quoted ? B.phraseWeight : B.wordWeight;
  };
  for (const u of units) for (const sid of u.scenes) part(sid, 'phrase', unitWeight(u) * u.idf);
  // 부제로 가리킨 장면(1.3 R2)
  const subHits = subtitleHits(g, text, m.titles, B);
  for (const h of subHits) part(h.scene_id, 'subtitle', h.weight);
  // 기록 점수
  for (const [k, p] of pool) {
    const inf = recordInfo(g, p.kind, p.id);
    if (!inf) { pool.delete(k); continue; }
    let w = 0;
    for (const t of terms) if (t.candidates.some((c) => inf.ends.has(c.node_key))) w += t.idf;
    for (const u of units) if ([...p.via].includes(`unit:${u.unit}`)) w += u.idf;
    if (p.kind === 'C' || p.kind === 'O') for (const ck of clueTerms) if (hookInfo && (vocab.map.get(ck) ?? []).some((id) => { const e = recordInfo(g, p.kind, p.id); return e && (p.kind === 'O' ? p.id === id : endsOfItem(g, id).some((ek) => [e.row.subject_end, e.row.target_end].includes(ek))); })) w += idfOf(g, new Set((vocab.map.get(ck) ?? []).map((id) => itemRow(g, id)?.scene_id)).size);
    p.w = w;
  }
  // 장면의 기록 점수는 걸린 기록 가운데 가장 큰 값 하나(1.1 R4. 합이 아니다)
  const recordPart = new Map();
  for (const p of pool.values()) {
    if (!p.w) continue;
    const inf = recordInfo(g, p.kind, p.id);
    const reveal = p.kind === 'B' ? new Set(inf.ev.filter((e) => e.reveals_identity === 1).map((e) => e.scene_id)) : new Set();
    for (const sid of inf.scenes) recordPart.set(sid, Math.max(recordPart.get(sid) ?? 0, (reveal.has(sid) ? B.revealWeight : B.recordWeight) * p.w));
  }
  let maxTerm = 0;
  for (const v of score.values()) maxTerm = Math.max(maxTerm, v.term);
  let capBase = maxTerm;
  if (!capBase) for (const v of score.values()) capBase = Math.max(capBase, v.title + v.phrase + v.subtitle);
  const cap = B.recordCapRatio * capBase;
  for (const [sid, w] of recordPart) part(sid, 'record', cap > 0 ? Math.min(w, cap) : w);
  const total = (v) => v.term + v.title + v.phrase + v.subtitle + v.record;
  const ranked = [...score.entries()].filter(([, v]) => total(v) > 0).sort((a, b) => total(b[1]) - total(a[1]) || sceneOrder(g, a[0]) - sceneOrder(g, b[0]) || cmpStr(a[0], b[0]));
  const sceneScore = new Map(ranked.map(([sid, v]) => [sid, total(v)]));
  const r3 = (x) => Number(x.toFixed(3));
  const scenes = ranked.slice(0, B.topScenes).map(([sid, v]) => ({ scene_id: sid, score: r3(total(v)), parts: { term: r3(v.term), title: r3(v.title), phrase: r3(v.phrase), subtitle: r3(v.subtitle), record: r3(v.record) } }));
  // 가리킨 장면: 부제로 점수를 받은 장면 가운데 총점 순 namedScenesMax개
  const rankPos = new Map(ranked.map(([sid], i) => [sid, i]));
  const named = subHits.filter((h) => rankPos.has(h.scene_id)).sort((a, b) => rankPos.get(a.scene_id) - rankPos.get(b.scene_id)).slice(0, B.namedScenesMax);
  const namedSet = new Set(named.map((h) => h.scene_id));
  // 이야기 한정 이름 → 추정 대상(1.4 R1): 이야기·가리킨 장면이 없고, 그 이름에 후보가 없고 scoped_skipped가 있고, 표의 센 값이 기준을 넘을 때.
  // 장면 점수·재료·기록 고르기에는 하나도 쓰지 않는다(R4). 표가 없는 그래프면 끈다
  const saTable = B.aliasGuess && !m.titles.length && !named.length ? scopedAliasesOf(g) : null;
  const guesses = [];
  if (saTable) for (const t of nameTerms) {
    if (t.candidates.length || !(t.scoped_skipped > 0)) continue;
    const row = saTable.get(t.key);
    if (aliasPasses(row, B) && nodesOf(g).has(row.node_key)) guesses.push({ term: t, row, node_key: row.node_key, selIdf: idfOf(g, selectScenes(g, t).size) });
  }
  const guessOf = new Map(guesses.map((x) => [x.term, x]));
  const guessLine = (ctx, t, x) => {
    const n = nodesOf(g).get(x.node_key);
    const r = x.row;
    ctx.nodes.add(x.node_key);
    const est = r.both_titles === r.text_titles ? `이 이름이 나오는 이야기 ${r.text_titles}곳 모두 이 대상` : `이 이름이 나오는 이야기 ${r.text_titles}곳 가운데 ${r.both_titles}곳에서 이 대상. 다른 이야기에서는 다른 대상일 수 있다`;
    return `  "${t.term}" → ${n.name}${n.qualifier ? `(${n.qualifier})` : ''} [${x.node_key}] [추정: ${est}] · 표기가 적힌 장면 ${t.scenes.size}`;
  };
  // 5. 기록 고르기(60건, 그 가운데 몫 15)
  const recList = [...pool.values()].map((p) => {
    const inf = recordInfo(g, p.kind, p.id);
    let best = 0;
    for (const sid of inf.scenes) best = Math.max(best, sceneScore.get(sid) ?? 0);
    return { ...p, best, inf, quota: [...inf.scenes].some((s) => isQuotaScene(g, s)) };
  }).sort((a, b) => b.best - a.best || b.inf.validated - a.inf.validated || a.inf.conf - b.inf.conf || a.inf.tier - b.inf.tier || KIND_ORDER[a.kind] - KIND_ORDER[b.kind] || cmpStr(a.id, b.id));
  const rq = fillQuota(recList, (x) => x.quota, B.records, B.recordQuota);
  const picked = rq.picked; // 순위 순. 자리에 못 들면 뒤(순위 낮은 것)부터 뺀다
  // 원문 후보: 점수 상위 12장면(몫 2). 몫은 순위 50위 안에 든 유실물·블라블라 장면에만 먼저 준다(1.1 R6)
  const rankedIds = ranked.map(([sid]) => sid);
  const rankOf = new Map(rankedIds.map((sid, i) => [sid, i]));
  const sq = fillQuota(rankedIds, (s) => isQuotaScene(g, s) && rankOf.get(s) < B.sceneQuotaRank, B.scenes, B.sceneQuota);
  const unitHitsByScene = new Map();
  for (const u of units) for (const h of u.hits) { if (!unitHitsByScene.has(h.scene_id)) unitHitsByScene.set(h.scene_id, []); unitHitsByScene.get(h.scene_id).push(h.line_no); }
  const L = (lines) => lines.reduce((n, l) => n + l.length + 1, 0);

  // 자리(2차 검토 12-11): 머리와 대상 개요 4,000자까지 · 원문 8,000자 보장 · 기록은 나머지. 한쪽이 덜 쓰면 다른 쪽이 가져간다
  const headCap = Math.floor(B.chars * B.headShare);
  const rawMin = Math.floor(B.chars * B.rawShare);

  // (가) 머리: 고정 줄 + 대상 개요·쌍 요약 덩어리. 머리 자리를 넘으면 뒤 덩어리부터 뺀다
  // withGuess면 통과한 이름의 '이야기마다 다른 대상' 줄을 그 자리에서 추정 줄로 바꾼다(1.4 R2)
  const makeHeadFixed = (withGuess) => block(null, (ctx) => {
    const out = [`[첫 묶음 ${PACK_VERSION}] 질문: ${text}`];
    for (const t of m.titles) ctx.titles.add(t);
    if (m.titles.length) out.push(`이야기: ${m.titles.map((t) => `${titleLabel(g, t)} (${t})`).join(' · ')}`);
    for (const h of named) {
      touchScene(g, ctx, h.scene_id);
      out.push(`가리킨 장면: ${titleLabel(g, titleOfScene(g, h.scene_id))} · 장면 "${h.sub_title}" (${h.scene_id}) · ${h.via === 'title_subtitle' ? '제목과 부제가 맞음' : '부제가 맞음'}`);
    }
    if (terms.length) {
      out.push('찾은 대상:');
      let shownNodes = 0;
      for (const t of terms) {
        const cs = t.candidates.filter(() => shownNodes < B.nodes);
        const list = cs.slice(0, Math.max(1, B.nodes - shownNodes));
        shownNodes += list.length;
        for (const c of list) ctx.nodes.add(c.node_key);
        out.push(`  "${t.term}" → ${t.ambiguous ? `같은 이름 여러 대상 ${t.candidates.length}: ` : ''}${list.map((c) => `${c.name}${nodesOf(g).get(c.node_key)?.qualifier ? `(${nodesOf(g).get(c.node_key).qualifier})` : ''} [${c.node_key}]`).join(' · ')}${t.candidates.length > list.length ? ` …외 ${t.candidates.length - list.length}` : ''}`);
      }
    }
    for (const t of nameTerms.filter((x) => !x.candidates.length)) {
      if (withGuess && guessOf.has(t)) out.push(guessLine(ctx, t, guessOf.get(t)));
      else out.push(`  "${t.term}" → 이야기마다 다른 대상(${t.scoped_skipped}). 질문에서 이야기를 찾지 못해 고르지 않았다 · 표기가 적힌 장면 ${t.scenes.size}`);
    }
    const keyShown = keyTerms.filter((t) => t.scenes.size);
    if (keyShown.length) out.push(`그 밖에 잡힌 낱말: ${keyShown.map((t) => `${t.sources.map((x) => KEY_SOURCE_LABEL[x]).join('·')} '${t.term}' ${t.scenes.size}장면`).join(' · ')}`);
    if (units.length) out.push(`글귀: ${units.map((u) => `${u.quoted ? `'${u.unit}'` : u.unit} ${u.scenes.size}장면`).join(' · ')}`);
    return out;
  });
  const headBlocks = [
    ...overviews.map((o) => block(null, (ctx) => overviewSummaryLines(g, ctx, o.node_key, o.d))),
    ...pairDatas.map((p) => block(null, (ctx) => pairText(g, ctx, p.a, p.b, p.d))),
  ];
  let headFixed = null;
  let headN = 0;
  let headUsed = 0;
  let headCtxs = [];
  const headLinesOf = (n) => [...headFixed.lines, ...headBlocks.slice(0, n).flatMap((b) => b.lines)];
  const setHead = (withGuess) => {
    headFixed = makeHeadFixed(withGuess);
    headN = headBlocks.length;
    while (headN > 0 && L(headLinesOf(headN)) > headCap) headN -= 1;
    headUsed = L(headLinesOf(headN));
    headCtxs = [headFixed.ctx, ...headBlocks.slice(0, headN).map((b) => b.ctx)];
  };
  setHead(false);

  // (나) 기록: 기록마다 덩어리를 한 번 만들고, 순위 앞 n건을 골라 쌍 기록은 사슬 순서로 모아 쓴다
  const recBlocks = picked.map((r) => ({ r, key: `${r.kind}:${r.id}`, ...block(null, (ctx) => (r.kind === 'B' ? dossierRecordLines(g, ctx, r.id) : formatRecord(g, r.kind, r.id, ctx))) }));
  const byKey = new Map(recBlocks.map((b) => [b.key, b]));
  const noRec = dossier && dossier.noRecord.length ? block(null, (ctx) => dossier.noRecord.slice(0, 5).flatMap((id) => noRecordLines(g, ctx, id))) : null;
  const recSection = (n) => {
    const keep = recBlocks.slice(0, n);
    const inPack = new Set(keep.map((b) => b.key));
    const lines = [`== 기록 ${n}건(모은 ${recList.length}건 가운데) ==`];
    const used = [];
    const written = new Set();
    for (const p of pairDatas) {
      const ids = p.d.groups.flatMap((gr) => gr.chains.flatMap((c) => c.rs.map((r) => r.link_id))).filter((id) => inPack.has(`D:${id}`) && !written.has(`D:${id}`));
      if (!ids.length) continue;
      const anyOrder = p.d.groups.some((gr) => !gr.timeline);
      lines.push(`-- ${nodeName(g, p.a)} ↔ ${nodeName(g, p.b)}: 사슬 순서${anyOrder ? '(사슬끼리의 순서는 작중 순서가 아님)' : ''} --`);
      for (const id of ids) { const b = byKey.get(`D:${id}`); lines.push(...b.lines); used.push(b); written.add(b.key); }
    }
    for (const b of keep) { if (written.has(b.key)) continue; lines.push(...b.lines); used.push(b); written.add(b.key); }
    if (noRec) { lines.push(...noRec.lines); used.push(noRec); }
    return { lines, used, n };
  };
  const recLen = new Map();
  const recLenOf = (n) => { if (!recLen.has(n)) recLen.set(n, L(recSection(n).lines)); return recLen.get(n); };
  const maxRecFor = (budgetChars) => { let n = picked.length; while (n > 0 && recLenOf(n) > budgetChars) n -= 1; return n; };

  // (다) 원문: 담긴 기록에 맞춰 장면마다 핵심 줄(글귀 줄·기록 근거 줄 앞뒤 4줄, 40줄까지).
  // 이미 글에 실린 줄은 다시 싣지 않고, 새 핵심 줄이 없는 장면(근거 인용으로 이미 실린 줄뿐)은 뒤로 미룬다
  const rawBlocksFor = (recN) => {
    const shownCtx = mergeCtx(...headCtxs, ...recSection(recN).used.map((b) => b.ctx));
    const shown = mergeLines(shownCtx.lines);
    const shownBy = new Map();
    for (const r of shown) { if (!shownBy.has(r.scene_id)) shownBy.set(r.scene_id, []); shownBy.get(r.scene_id).push(r); }
    const isShown = (sid, n) => (shownBy.get(sid) ?? []).some((r) => r.from <= n && n <= r.to);
    const keptRecs = recBlocks.slice(0, recN).map((b) => b.r);
    const out = [];
    for (const sid of sq.picked) {
      const n = scenesOf(g).get(sid)?.line_count ?? 0;
      // 가리킨 장면(1.3 R3)은 장면 전체가 핵심 줄, 줄 상한은 namedSceneLineMax
      const isNamed = namedSet.has(sid) && n > 0;
      const lineMax = isNamed ? B.namedSceneLineMax : B.sceneLineMax;
      const cores = isNamed ? [[1, n]] : (unitHitsByScene.get(sid) ?? []).map((x) => [x, x]);
      if (!isNamed) for (const r of keptRecs) if (r.inf.scenes.has(sid)) for (const e of r.inf.ev) if (e.scene_id === sid && e.line_start != null) cores.push([e.line_start, e.line_end ?? e.line_start]);
      if (!cores.length) for (const t of scoreTerms) for (const r of g.all('SELECT line_no FROM scene_lines WHERE scene_id = ? AND instr(lower(text), ?) > 0 ORDER BY line_no LIMIT 5', sid, t.key)) cores.push([r.line_no, r.line_no]);
      if (!cores.length) cores.push([1, Math.min(n, 10)]);
      let newCore = 0;
      const coreSet = new Set();
      for (const [a, b] of cores) for (let x = a; x <= b; x += 1) coreSet.add(x);
      for (const x of coreSet) if (!isShown(sid, x)) newCore += 1;
      const full = mergeLines(cores.map(([a, b]) => ({ scene_id: sid, from: Math.max(1, a - B.pad), to: Math.min(n, b + B.pad) })));
      const fresh = subtractLines(full, shownBy.get(sid) ?? []);
      const dup = full.reduce((x, r) => x + r.to - r.from + 1, 0) - fresh.reduce((x, r) => x + r.to - r.from + 1, 0);
      if (!fresh.length) continue;
      const rows = [];
      let used = 0;
      let cutLines = 0;
      for (const r of fresh) {
        const len = r.to - r.from + 1;
        if (used >= lineMax) { cutLines += len; continue; }
        const to = Math.min(r.to, r.from + (lineMax - used) - 1);
        for (const row of readLines(g, sid, r.from, to)) rows.push({ n: row.line_no, t: `L${String(row.line_no).padStart(4, '0')} ${row.text}` });
        rows.push({ n: null, t: '…' });
        used += to - r.from + 1;
        cutLines += r.to - to;
      }
      const notes = [];
      if (cutLines) notes.push(`핵심 줄 ${cutLines}줄은 장면마다 ${lineMax}줄 상한으로 뺐다`);
      if (dup) notes.push(`이미 기록 근거로 실린 ${dup}줄은 다시 싣지 않았다`);
      out.push({ sid, rows, notes, newCore, score: sceneScore.get(sid) ?? 0 });
    }
    // 새 핵심 줄이 있는 장면 먼저(점수 순), 이미 실린 핵심 줄뿐인 장면은 뒤로
    return [...out.filter((x) => x.newCore > 0), ...out.filter((x) => !x.newCore)];
  };
  // 원문 덩어리를 글로: k장면, 마지막 장면은 rowsLast 줄까지(자리가 모자랄 때)
  const rawRender = (raws, k, rowsLast = null) => {
    const lines = [];
    const ctx = newCtx();
    const ids = [];
    for (let i = 0; i < k; i += 1) {
      const x = raws[i];
      const rows = i === k - 1 && rowsLast !== null ? x.rows.slice(0, rowsLast) : x.rows;
      const real = rows.filter((r) => r.n !== null);
      if (!real.length) continue;
      touchScene(g, ctx, x.sid);
      for (const r of real) ctx.lines.push({ scene_id: x.sid, from: r.n, to: r.n });
      lines.push(`${sceneHeader(g, x.sid, real[0].n, real[real.length - 1].n)} · 장면 점수 ${r3(x.score)}`, ...rows.map((r) => r.t));
      const notes = [...x.notes];
      if (rows.length < x.rows.length) notes.push(`원문 자리가 모자라 L${real[real.length - 1].n}까지만 실었다`);
      if (notes.length) lines.push(`(${notes.join(' · ')})`);
      ids.push(x.sid);
    }
    if (ids.length) lines.unshift(`== 원문 ${ids.length}장면 ==`);
    return { lines, ctx, ids };
  };
  const rawFit = (raws, budgetChars) => {
    let k = 0;
    while (k < raws.length && L(rawRender(raws, k + 1).lines) <= budgetChars) k += 1;
    // 다음 장면을 앞 줄만이라도(머리줄 + 3줄 이상) 싣는다
    if (k < raws.length) {
      let best = null;
      for (let rws = raws[k].rows.length - 1; rws >= 3; rws -= 1) { const r = rawRender(raws, k + 1, rws); if (L(r.lines) <= budgetChars) { best = r; break; } }
      if (best) return best;
    }
    return rawRender(raws, k);
  };

  // (라) 빈 묶음의 이유
  const emptyOf = (n) => {
    if (n) return null;
    const anyFound = m.terms.length || m.titles.length || units.length || named.length;
    const lv = m.titles.filter((t) => titlesOf(g).get(t)?.graph_level !== 'pass3');
    if (!anyFound) return '이름 못 찾음';
    if (lv.length && lv.length === m.titles.length) return '그래프 미반영 이야기';
    return '기록 없음';
  };
  // (마) 짜 맞추기: 마지막 글(줄인 수·빈 묶음·미반영 줄까지)의 길이로 본다
  // guess: 추정 대상 덩어리(1.4 R3) { lines, ctx }. 머리 바로 뒤, 기록 앞에 둔다
  const compose = (recN, raws, raw, guess = null) => {
    const hl = headLinesOf(headN);
    const rs = recSection(recN);
    const ctx = mergeCtx(...headCtxs, ...(guess ? [guess.ctx] : []), ...rs.used.map((b) => b.ctx), raw.ctx);
    const cutNote = [];
    if (headN < headBlocks.length) cutNote.push(`머리: 대상 개요·쌍 요약 ${headBlocks.length - headN}개 뺌(머리 자리 ${headCap.toLocaleString('en-US')}자)`);
    const recCut = recList.length - recN;
    if (recCut) cutNote.push(`기록: 모은 ${recList.length}건 가운데 ${recN}건 실음(${B.records}건 상한으로 ${rq.dropped}건${picked.length - recN ? ` · 기록 자리로 ${picked.length - recN}건` : ''} 뺌)`);
    const rawCut = sq.picked.length - raw.ids.length;
    if (rawCut || sq.dropped) cutNote.push(`원문: 점수 있는 ${rankedIds.length}장면 가운데 상위 ${sq.picked.length}장면이 후보, ${raw.ids.length}장면 실음${rawCut ? `(${raws.length < sq.picked.length ? `새로 보일 줄이 없는 장면 ${sq.picked.length - raws.length} · ` : ''}원문 자리로 ${raws.length - raw.ids.length}장면 뺌)` : ''}`);
    const foot = [];
    if (cutNote.length) foot.push(`줄인 수(자리별): ${cutNote.join(' · ')}`);
    foot.push(...tailLines(g, ctx));
    const er = emptyOf(recN);
    const lines = [...hl, ...(guess ? guess.lines : []), ...rs.lines, ...raw.lines, ...foot];
    // 1.3 R5: 기록은 없고 원문 장면만 실린 묶음은 '비어 있음' 대신 원문만 실었다고 적는다(data.empty_reason은 그대로)
    // 1.4 R4: 추정 대상 덩어리가 든 묶음에는 둘 다 넣지 않는다(사실이 아니게 되므로)
    const rawOnly = !guess && er === '기록 없음' && raw.ids.length > 0 ? `그래프 기록 없음: 원문 ${raw.ids.length}장면만 실었다` : null;
    const emptyLine = !guess && !rawOnly && er ? `근거 묶음 비어 있음: ${er}` : null;
    if (rawOnly) lines.splice(1, 0, rawOnly);
    else if (emptyLine) lines.splice(1, 0, emptyLine);
    return { text: lines.join('\n'), ctx, er, recN, raws, raw, guess, slots: { head: L(hl), guess: guess ? L(guess.lines) : 0, records: L(rs.lines), raw: L(raw.lines), footer: L(foot) + (rawOnly ? rawOnly.length + 1 : emptyLine ? er.length + 12 : 0) } };
  };
  const assemble = () => {
    let footGuess = 200;
    let st0 = null;
    for (let iter = 0; iter < 6; iter += 1) {
      const avail = B.chars - headUsed - footGuess;
      let recN = maxRecFor(avail - rawMin);
      let raws = rawBlocksFor(recN);
      const rawNeed = L(rawRender(raws, raws.length).lines);
      if (rawNeed < rawMin) { recN = maxRecFor(avail - rawNeed); raws = rawBlocksFor(recN); }
      const raw = rawFit(raws, avail - recLenOf(recN));
      st0 = compose(recN, raws, raw);
      if (st0.text.length <= B.chars) break;
      footGuess += st0.text.length - B.chars;
    }
    // 아주 작은 예산에서도 넘지 않게: 원문 → 기록 → 머리 순으로 더 뺀다
    while (st0.text.length > B.chars) {
      if (st0.raw.ids.length) { const raws = rawBlocksFor(st0.recN); st0 = compose(st0.recN, raws, rawRender(raws, st0.raw.ids.length - 1)); continue; }
      if (st0.recN > 0) { const raws = rawBlocksFor(st0.recN - 1); st0 = compose(st0.recN - 1, raws, rawRender(raws, 0)); continue; }
      if (headN > 0) { headN -= 1; headCtxs.length = headN + 1; const raws = rawBlocksFor(0); st0 = compose(0, raws, rawRender(raws, 0)); continue; }
      break;
    }
    return st0;
  };
  // ① 지금 방식(옛 안내 줄)으로 짜 맞춘다
  let st = assemble();
  // ② 안내 줄을 바꾼다. 넘지 않으면 그대로 ③ 넘을 때만 새 줄을 머리에 둔 채 처음부터 다시 짠다(1.4 R4)
  let guessRefit = 0;
  let guessShown = guesses.length > 0;
  if (guesses.length) {
    const oldHead = { headFixed, headN, headUsed, headCtxs };
    headFixed = makeHeadFixed(true);
    headCtxs = [headFixed.ctx, ...headBlocks.slice(0, headN).map((b) => b.ctx)];
    const swapped = compose(st.recN, st.raws, st.raw);
    if (swapped.text.length <= B.chars) st = swapped;
    else {
      setHead(true);
      const refit = assemble();
      // 다시 짜도 넘으면(머리 고정 줄만으로 상한에 닿는 아주 작은 예산) 옛 줄 그대로 둔다: 추정 줄이 상한을 넘기게 하지 않는다
      if (refit.text.length <= B.chars) { st = refit; guessRefit = 1; } else { ({ headFixed, headN, headUsed, headCtxs } = oldHead); guessShown = false; }
    }
  }
  // ④ 남은 자리에 추정 대상 덩어리(1.4 R3): 머리에 개요가 이미 실린 대상이 아닌 것을 희소도 순으로 aliasGuessNodes개
  const guessDone = new Map(); // 덩어리에 든 추정(guesses의 항목) → 덩어리에 든 기록 ['D:…']
  if (guessShown && B.aliasGuessNodes > 0) {
    const inHead = new Set(overviews.slice(0, Math.min(headN, overviews.length)).map((o) => o.node_key));
    const order = [...guesses].sort((a, b) => b.selIdf - a.selIdf || a.term.positions[0] - b.term.positions[0]);
    const chosen = [];
    for (const x of order) if (!inHead.has(x.node_key) && !chosen.some((c) => c.node_key === x.node_key) && chosen.length < B.aliasGuessNodes) chosen.push(x);
    const inPack = new Set(recBlocks.slice(0, st.recN).map((b) => b.key));
    const cap = Math.min(B.aliasGuessChars, B.chars - st.text.length);
    const head = block(null, () => ['== 추정한 대상(이름으로 짐작했다. 질문의 이름이 이 대상이 아닐 수 있다) ==']);
    const items = []; // [{ x, ov, recs: [block + key] }]
    const render = () => {
      const bs = [head, ...items.flatMap((it) => [it.ov, ...it.recs])];
      return { lines: bs.flatMap((b) => b.lines), ctx: mergeCtx(...bs.map((b) => b.ctx)) };
    };
    for (const x of chosen) {
      const d = overviewData(g, x.node_key, { summary: true });
      const it = { x, ov: block(null, (ctx) => overviewSummaryLines(g, ctx, x.node_key, d)), recs: [] };
      items.push(it);
      if (L(render().lines) > cap) { items.pop(); continue; } // 개요가 안 들어가면 덩어리를 통째로 안 넣는다
      for (const [kind, id] of guessRecordOrder(g, x, d, inPack)) {
        if (it.recs.length >= B.aliasGuessRecords) break;
        const rb = { key: `${kind}:${id}`, ...block(null, (ctx) => (kind === 'B' ? dossierRecordLines(g, ctx, id) : formatRecord(g, kind, id, ctx))) };
        it.recs.push(rb);
        if (L(render().lines) > cap) it.recs.pop(); // 안 들어가는 것은 건너뛰고 다음 것을 본다
        else inPack.add(rb.key);
      }
    }
    // 덩어리를 넣고 마지막 글 전체로 다시 잰다(주의·미반영 줄이 늘 수 있다). 넘으면 기록을 뒤에서부터, 그래도 넘으면 덩어리를 뺀다
    while (items.length) {
      const withGuess = compose(st.recN, st.raws, st.raw, render());
      if (withGuess.text.length <= B.chars) { st = withGuess; break; }
      const last = items[items.length - 1];
      if (last.recs.length) last.recs.pop(); else items.pop();
    }
    if (st.guess) for (const it of items) guessDone.set(it.x, it.recs.map((b) => b.key));
  }
  const finalText = st.text;
  const records = recBlocks.slice(0, st.recN).map((b) => b.r);
  const rawScenes = st.raw.ids;
  const packScenes = new Set(rawScenes);
  for (const r of records) for (const s of r.inf.scenes) packScenes.add(s);
  for (const ids of guessDone.values()) for (const k of ids) { const [kind, id] = [k.slice(0, 1), k.slice(2)]; for (const s of recordInfo(g, kind, id)?.scenes ?? []) packScenes.add(s); }
  const packScenesList = [...packScenes].sort((a, b) => (sceneScore.get(b) ?? 0) - (sceneScore.get(a) ?? 0) || sceneOrder(g, a) - sceneOrder(g, b));
  const lines = mergeLines(st.ctx.lines);
  return {
    ok: true,
    text: finalText,
    data: {
      pack_version: PACK_VERSION,
      terms: foundTerms.map((t) => ({ term: t.term, source: t.source, ...(t.sources.length > 1 ? { sources: t.sources } : {}), ...(t.covered_by ? { covered_by: t.covered_by } : {}), scenes: t.scenes.size, weight: r3(t.idf), candidates: t.candidates.map((c) => c.node_key), ambiguous: !!t.ambiguous })),
      scoped_skipped: m.terms.filter((t) => !t.candidates.length && t.scoped_skipped).map((t) => ({ term: t.term, count: t.scoped_skipped })),
      titles: titleInfo.map((t) => ({ ...t, weight: r3(t.weight) })),
      phrases: units.map((u) => ({ unit: u.unit, quoted: u.quoted, scenes: u.scenes.size, weight: r3(u.idf) })),
      named_scenes: named.map((h) => ({ scene_id: h.scene_id, via: h.via, sub_title: h.sub_title, shared: h.shared, weight: r3(h.weight) })),
      clue_terms: clueTerms,
      nature: { identity: isIdentity || qLinesAreUnknown, hook: isHook, pair: pairs.length > 0 },
      nodes: nodesShown.map((n) => n.node_key),
      pairs: pairs.map((p) => [p.a, p.b]),
      records: records.map((r) => `${r.kind}:${r.id}`),
      raw_scenes: rawScenes,
      tools,
      chars: finalText.length,
      slots: { ...st.slots, head_cap: headCap, raw_min: rawMin },
      cut: { head: headBlocks.length - headN, records: recList.length - st.recN, records_limit: rq.dropped, records_budget: picked.length - st.recN, scenes: Math.max(0, rankedIds.length - rawScenes.length), scenes_budget: sq.picked.length - rawScenes.length, guess_refit: guessRefit },
      empty_reason: st.er,
      guessed: (guessShown ? guesses : []).map((x) => ({ term: x.term.term, node_key: x.node_key, alias_titles: x.row.alias_titles, text_titles: x.row.text_titles, both_titles: x.row.both_titles, overview: guessDone.has(x), records: guessDone.get(x) ?? [] })),
      unreflected: unreflected(g, st.ctx),
    },
    lines,
    refs: subtractLines(mergeLines(st.ctx.refs), lines),
    truncated: { records: recList.length - st.recN, scenes: Math.max(0, rankedIds.length - rawScenes.length) },
    scenes,
    candidate_count: ranked.length,
    pack_scenes: packScenesList,
  };
});

// ---------------------------------------------------------------------------
// 도구 정의(순수 자료: MCP·챗이 그대로 쓴다. 어느 SDK 형식도 여기서 만들지 않는다)

const S = (description, extra = {}) => ({ type: 'string', description, ...extra });
const I = (description) => ({ type: 'integer', description });
const obj = (properties, required) => ({ type: 'object', properties, required, additionalProperties: false });

export const TOOL_DEFS = [
  {
    name: 'search_lore',
    description: '이름·대사 글귀·단서 낱말을 한 번에 찾아 대상 후보, 걸린 기록 한 줄씩, 맞은 원문 줄 위치를 낸다. 무엇부터 볼지 모를 때, 또는 다른 그래프 도구에서 기록이 없을 때 원문을 찾는 데 쓴다. 대상 하나를 자세히 볼 때(get_entity_overview)나 복선과 회수를 따라갈 때(get_hooks)는 쓰지 않는다.',
    parameters: obj({
      query: S('찾을 말. 대사는 따옴표로 감싸면 구절로 찾는다'),
      category: S('분류로 좁히기', { enum: CATEGORIES }),
      title: S('이야기로 좁히기(title_id 또는 제목)'),
      limit: I(`줄 결과 수(기본 ${LIMITS.loreLines}, 최대 ${LIMITS.loreLinesMax})`),
      page: I('쪽 번호(1부터). 결과가 길면 끝에 다음 쪽이 적힌다'),
    }, ['query']),
  },
  {
    name: 'get_entity_overview',
    description: '대상 하나를 훑는다: 표기·별칭, 소속·지휘, 상대별 주요 관계, 정체 연결, 단서, 출연 이야기, 호칭. 이름이 여러 대상이면 후보 목록만 낸다. 두 대상 사이를 자세히 볼 때는 쓰지 않고(get_pair_interactions), 여기서 기록이 없으면 search_lore로 원문을 찾는다.',
    parameters: obj({
      name_or_id: S('대상 이름 또는 node_key'),
      title: S('이야기(이름이 이야기마다 다른 대상일 때 좁히기)'),
      page: I('쪽 번호(1부터). 결과가 길면 끝에 다음 쪽이 적힌다'),
    }, ['name_or_id']),
  },
  {
    name: 'get_pair_interactions',
    description: '두 대상 사이의 관계 기록(사슬 순서), 서로 부른 호칭, 함께 나온 장면 수를 본다. "둘은 어떤 사이인가", "직접 만난 적이 있나"에 쓴다. 대상이 하나뿐일 때는 쓰지 않고(get_entity_overview), 관계 기록이 없으면 search_lore로 원문을 찾는다.',
    parameters: obj({
      a: S('첫 대상 이름 또는 node_key'),
      b: S('둘째 대상 이름 또는 node_key'),
      title: S('이야기(이름을 좁힐 때)'),
      page: I('쪽 번호(1부터). 1쪽은 사슬마다 첫 기록·전환·마지막, 2쪽부터 그 사이 기록'),
    }, ['a', 'b']),
  },
  {
    name: 'get_mystery_dossier',
    description: '??? 화자·묘사형 화자(예: "검은 물을 덮은 소녀")·유실물 작성자의 정체 기록을 본다. 대사 글귀, 화자 표기, 대상 이름, 장면으로 찾는다. 미상 화자의 정체는 이 도구로 보고 get_hooks로 보지 않는다. 정체 기록이 없으면 search_lore로 원문을 찾는다.',
    parameters: obj({
      query: S('대사 글귀·화자 표기·대상 이름·줄 번호'),
      scene_id: S('장면 ID로 좁히기'),
      title: S('이야기로 좁히기'),
      page: I('쪽 번호(1부터). 결과가 길면 끝에 다음 쪽이 적힌다'),
    }, ['query']),
  },
  {
    name: 'get_hooks',
    description: '단서↔공개 연결(복선과 회수)을 가까운 것부터 쪽으로 나눠 본다. keyword나 entity 가운데 하나는 준다. status "open"이면 아직 안 풀린 단서만. 복선과 회수는 search_lore가 아니라 이 도구로 보고, 미상 화자의 정체는 이 도구로 보지 않는다(get_mystery_dossier).',
    parameters: obj({
      keyword: S('단서 낱말'),
      entity: S('대상 이름 또는 node_key'),
      status: S('all(기본) 또는 open', { enum: ['all', 'open'] }),
      page: I('쪽 번호(1부터)'),
    }, []),
  },
  {
    name: 'get_scene_lines',
    description: '원문 줄을 읽는다. 앞뒤 4줄을 덧붙이고 한 번에 100줄까지. 여러 곳은 ranges로 한 번에(5칸, 합쳐 150줄). 대사를 따옴표로 옮기거나 기록만으로 앞뒤 맥락이 모자랄 때만 쓰고, 무엇을 찾을지 모를 때는 쓰지 않는다(search_lore).',
    parameters: obj({
      scene_id: S('장면 ID(ranges와 함께 주지 않는다)'),
      from: I('시작 줄 번호'),
      to: I('끝 줄 번호'),
      ranges: { type: 'array', items: { type: 'string' }, maxItems: LIMITS.sceneRanges, description: '여러 범위. 한 칸은 "장면ID:시작-끝"(예: "main_04_05:80-95") 또는 "장면ID"(처음부터). scene_id와 함께 주지 않는다' },
    }, []),
  },
  {
    name: 'first_pack',
    description: '질문 문장만으로 근거 묶음(대상·기록·핵심 원문)을 코드가 만든다. 질문을 처음 받았을 때 한 번 쓴다. 챗은 서버가 미리 만들어 주므로 쓰지 않고, 이미 묶음을 받았으면 다시 부르지 않는다.',
    chat: false,
    parameters: obj({ question: S('질문 문장') }, ['question']),
  },
];

const IMPL = {
  search_lore: searchLore,
  get_entity_overview: getEntityOverview,
  get_pair_interactions: getPairInteractions,
  get_mystery_dossier: getMysteryDossier,
  get_hooks: getHooks,
  get_scene_lines: getSceneLines,
  first_pack: (g, a) => firstPack(g, a.question),
};

/** 인자 검사(바깥 SDK에 기대지 않는다) → 오류 글 또는 null */
const validateArgs = (def, args) => {
  if (args === undefined || args === null) args = {};
  if (typeof args !== 'object' || Array.isArray(args)) return '인자는 객체여야 한다';
  const props = def.parameters.properties;
  for (const k of Object.keys(args)) if (!(k in props)) return `정의에 없는 인자: ${k} (받는 인자: ${Object.keys(props).join(', ')})`;
  for (const k of def.parameters.required ?? []) if (args[k] === undefined || args[k] === null || args[k] === '') return `빠진 인자: ${k}`;
  for (const [k, v] of Object.entries(args)) {
    if (v === undefined || v === null) continue;
    const p = props[k];
    if (p.type === 'string' && typeof v !== 'string') return `${k}는 문자열이어야 한다`;
    if (p.type === 'integer' && !Number.isInteger(v)) return `${k}는 정수여야 한다`;
    if (p.type === 'boolean' && typeof v !== 'boolean') return `${k}는 참·거짓이어야 한다`;
    if (p.type === 'array') {
      if (!Array.isArray(v)) return `${k}는 문자열 배열이어야 한다`;
      if (p.maxItems !== undefined && v.length > p.maxItems) return `${k}는 ${p.maxItems}칸까지다(${v.length}칸)`;
      if (v.some((x) => typeof x !== 'string')) return `${k}의 칸은 모두 문자열이어야 한다`;
    }
    if (p.enum && !p.enum.includes(v)) return `${k}는 ${p.enum.join('·')} 가운데 하나여야 한다`;
  }
  return null;
};

/** 도구 부르기: 챗·MCP 공용. 같은 그래프·같은 인자면 text가 같다 */
export const callTool = (g, name, args = {}) => {
  const def = TOOL_DEFS.find((d) => d.name === name);
  if (!def) return fail(`없는 도구: ${name} (도구: ${TOOL_DEFS.map((d) => d.name).join(', ')})`);
  const err = validateArgs(def, args);
  if (err) return fail(err);
  const clean = Object.fromEntries(Object.entries(args ?? {}).filter(([, v]) => v !== undefined && v !== null));
  try {
    return withLookupCache(g, () => IMPL[name](g, clean));
  } catch (e) {
    return fail(`도구 실행 오류: ${e.message}`);
  }
};
