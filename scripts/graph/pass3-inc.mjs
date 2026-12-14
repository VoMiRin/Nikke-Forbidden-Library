// Pass 3 증분 도구 1(지시서 docs/graphrag/GRAPH_RAG_PASS3_INC_TOOL1.md, 설계 GRAPH_RAG_PASS3_INCREMENT_DESIGN.md 3절)
// - 바닥 고정: 본 실행 확정본(merged/)과 그때의 Pass 2 병합본 셋을 base/inc_<n>/에 복사하고 해시를 추적 파일 base.json에 적는다
// - 가르기(carry): 바닥과 지금 Pass 2를 맞대어 기록마다 갈 곳(그대로 넘김 · 이어받기 · 새로 판정 · 대체됨 · 미검증 넘김)을 정한다
// - 모델을 부르지 않는다. Pass 2 파일·공식 표·merged/는 읽기만 한다. 뒤 명령은 바닥을 base/에서만 읽는다
//
//   node scripts/graph/pass3-inc.mjs base-save --run=inc3 [--commit=<커밋>]
//   node scripts/graph/pass3-inc.mjs base-restore --run=inc3 --commit=<커밋>
//   node scripts/graph/pass3-inc.mjs base-check --run=inc3
//   node scripts/graph/pass3-inc.mjs carry --increment=inc_003 --run=inc3 [--dry]
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { GRAPH_DATA_DIR, ROOT_DIR, writeJsonAtomic } from './lib.mjs';
import { SceneStore, checkQuote, relPath } from './pass2-lib.mjs';
import { PASS3_DIR, RUN_RE, chainComponents, pathsOf, populationOf, refKey } from './pass3.mjs';
import { claimSig, loadMerges, replaceMergedKeys, withLateMerges } from './pass3-reflect.mjs';
import { DERIVED_KEYS, PASS2_FILES, mergedDirOf } from './pass3-reflect-write.mjs';

const __filename = fileURLToPath(import.meta.url);
const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const J = (x) => JSON.stringify(x);
const pad = (n, w = 3) => String(n).padStart(w, '0');
const KINDS = ['D', 'C', 'B'];

export const BASE_SCHEMA_VERSION = 'pass3-inc-base-0.1.0';
export const CARRY_SCHEMA_VERSION = 'pass3-inc-carry-0.1.0';
/** 본 실행(main) 확정본이 다룬 마지막 증분. manifest.json에 increment 칸이 없으면 본 실행 확정본이다 */
export const MAIN_RUN_INCREMENT_NO = 2;
export const BASE_ROOT = path.join(PASS3_DIR, 'base');
export const MERGES_FILES = [
  path.join(GRAPH_DATA_DIR, 'pass2', 'user_entity_merges.json'),
  path.join(GRAPH_DATA_DIR, 'pass2', 'entities.json'),
  path.join(GRAPH_DATA_DIR, 'pass2', 'terms.json'),
];
export const INCREMENTS_DIR = path.join(GRAPH_DATA_DIR, 'increments');
/** D 감사 고침 목록(…_fix_round<숫자>.json)이 있는 폴더(지시서 12.1절) */
export const D_AUDIT_DIR = path.join(GRAPH_DATA_DIR, 'pass2', 'd', 'audit');
const MAIN_MERGED_DIR = mergedDirOf('main');

export const incPaths = (run) => {
  const root = pathsOf(run).root;
  return { root, base: path.join(root, 'base.json'), carry: path.join(root, 'carry.json'), plan: path.join(root, 'plan.json') };
};
export const baseDirOf = (n) => path.join(BASE_ROOT, `inc_${pad(n)}`);
export const incrementNoOf = (id) => {
  const m = /^inc_(\d+)$/.exec(String(id ?? ''));
  if (!m) throw new Error(`증분 이름은 inc_NNN 꼴이다: ${id}`);
  return Number(m[1]);
};
/** 실행 이름 inc<N> → 그 실행의 바닥 증분 번호(N-1). 꼴이 다르면 null */
export const expectedBaseOf = (run) => { const m = /^inc(\d+)$/.exec(run); return m ? Number(m[1]) - 1 : null; };
/** 확정본 manifest의 증분 번호. 증분 반영 뒤 manifest에는 increment(inc_NNN 또는 수)가 있다 */
export const baseIncrementOf = (manifest) => {
  const v = manifest?.increment ?? manifest?.increment_no ?? null;
  if (v === null || v === undefined) return MAIN_RUN_INCREMENT_NO;
  return typeof v === 'number' ? v : incrementNoOf(v);
};

// ---------------------------------------------------------------------------
// git

const git = (args, { buffer = false } = {}) => {
  const r = spawnSync('git', args, { cwd: ROOT_DIR, maxBuffer: 1 << 30, encoding: buffer ? 'buffer' : 'utf8' });
  if (r.status !== 0) throw new Error(`git ${args.join(' ')}: ${String(r.stderr).trim()}`);
  return r.stdout;
};
const gitShow = (rev, rel) => git(['show', `${rev}:${rel}`], { buffer: true });
export const lastCommitOf = (rel, rev = 'HEAD') => String(git(['log', '-1', '--format=%H', rev, '--', rel])).trim();

/** 경로 rel의 판 가운데 내용 해시가 want인 것. 지금 파일(worktree) → rev부터 거슬러 올라간 git 이력 순으로 찾는다 */
export const findVersion = (rel, want, { rev = 'HEAD', worktree = true } = {}) => {
  const abs = path.join(ROOT_DIR, rel);
  if (worktree && fs.existsSync(abs)) {
    const buf = fs.readFileSync(abs);
    if (sha256(buf) === want) return { buf, from: 'worktree' };
  }
  const commits = String(git(['log', '--format=%H', rev, '--', rel])).trim().split('\n').filter(Boolean);
  for (const c of commits) {
    let buf;
    try { buf = gitShow(c, rel); } catch { continue; }
    if (sha256(buf) === want) return { buf, from: `git:${c}` };
  }
  return null;
};

// ---------------------------------------------------------------------------
// 바닥 고정(지시서 3절)

const PASS2_NAME = { D: 'D_relations.json', C: 'C_candidates.json', B: 'B_candidates_a2.json' };

export const writeBaseDir = ({ dir, merged, pass2 }) => {
  const tmp = `${dir}.${process.pid}.tmp`;
  if (fs.existsSync(tmp)) fs.rmSync(tmp, { recursive: true });
  fs.mkdirSync(path.join(tmp, 'merged'), { recursive: true });
  fs.mkdirSync(path.join(tmp, 'pass2'), { recursive: true });
  const files = {};
  for (const [name, buf] of Object.entries(merged)) { fs.writeFileSync(path.join(tmp, 'merged', name), buf); files[`merged/${name}`] = sha256(buf); }
  for (const [name, buf] of Object.entries(pass2)) { fs.writeFileSync(path.join(tmp, 'pass2', name), buf); files[`pass2/${name}`] = sha256(buf); }
  if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true });
  fs.mkdirSync(path.dirname(dir), { recursive: true });
  fs.renameSync(tmp, dir);
  return Object.fromEntries(Object.entries(files).sort(([a], [b]) => cmpStr(a, b)));
};

/** manifest의 files 해시와 복사한 확정본 파일이 맞는지(manifest 자신은 빼고) */
const checkMergedAgainstManifest = (manifest, merged) => {
  const bad = [];
  for (const [name, want] of Object.entries(manifest.files ?? {})) {
    if (!merged[name]) bad.push(`${name}: 없다`);
    else if (sha256(merged[name]) !== want) bad.push(`${name}: 해시가 manifest와 다르다`);
  }
  if (bad.length) throw new Error(`확정본 파일이 manifest와 맞지 않는다: ${bad.join(', ')}`);
};

const pass2Versions = (manifest, { rev, worktree }) => {
  const out = {};
  const sources = {};
  for (const k of KINDS) {
    const rel = relPath(PASS2_FILES[k].path);
    const want = manifest.inputs?.[rel];
    if (!want) throw new Error(`manifest.json inputs에 ${rel} 해시가 없다`);
    const hit = findVersion(rel, want, { rev, worktree });
    if (!hit) throw new Error(`바닥 때의 Pass 2 ${k}(${rel}, ${want.slice(0, 8)}…)를 지금 파일에서도 git 이력에서도 찾지 못했다`);
    out[PASS2_NAME[k]] = hit.buf;
    sources[k] = { file: rel, sha256: want, from: hit.from };
  }
  return { out, sources };
};

const checkBaseIncrement = (run, manifest, how) => {
  const n = baseIncrementOf(manifest);
  const want = expectedBaseOf(run) ?? MAIN_RUN_INCREMENT_NO;
  if (n !== want) throw new Error(`${how} 확정본의 증분 번호가 ${n}이다(실행 ${run}의 바닥은 ${want}). merged/가 이미 증분 반영 뒤의 것이면 base-restore --run=${run} --commit=<바닥 커밋>으로 커밋에서 되살린다`);
  return n;
};

const writeBaseJson = async ({ run, n, commit, manifestBuf, sources, files }) => {
  const doc = {
    schema_version: BASE_SCHEMA_VERSION,
    run,
    base_increment: n,
    base_commit: commit,
    base_dir: relPath(baseDirOf(n)),
    manifest_sha256: sha256(manifestBuf),
    pass2_sources: sources,
    files,
  };
  await writeJsonAtomic(incPaths(run).base, doc);
  return doc;
};

export const baseSave = async ({ run, commit = null }) => {
  const manifestPath = path.join(MAIN_MERGED_DIR, 'manifest.json');
  const manifestBuf = fs.readFileSync(manifestPath);
  const manifest = JSON.parse(manifestBuf.toString('utf8'));
  const n = checkBaseIncrement(run, manifest, '지금 merged/');
  const merged = {};
  for (const f of fs.readdirSync(MAIN_MERGED_DIR).sort()) {
    const p = path.join(MAIN_MERGED_DIR, f);
    if (fs.statSync(p).isFile()) merged[f] = fs.readFileSync(p);
  }
  checkMergedAgainstManifest(manifest, merged);
  const { out: pass2, sources } = pass2Versions(manifest, { rev: 'HEAD', worktree: true });
  const baseCommit = commit ?? lastCommitOf(relPath(manifestPath));
  const files = writeBaseDir({ dir: baseDirOf(n), merged, pass2 });
  return writeBaseJson({ run, n, commit: baseCommit, manifestBuf, sources, files });
};

export const baseRestore = async ({ run, commit }) => {
  if (!commit) throw new Error('base-restore는 --commit=<커밋>이 필요하다');
  const full = String(git(['rev-parse', '--verify', `${commit}^{commit}`])).trim();
  const dirRel = relPath(MAIN_MERGED_DIR);
  const names = String(git(['ls-tree', '--name-only', full, `${dirRel}/`])).trim().split('\n').filter(Boolean).map((p) => path.posix.basename(p)).sort();
  if (!names.includes('manifest.json')) throw new Error(`${full}에 ${dirRel}/manifest.json이 없다`);
  const merged = Object.fromEntries(names.map((f) => [f, gitShow(full, `${dirRel}/${f}`)]));
  const manifestBuf = merged['manifest.json'];
  const manifest = JSON.parse(manifestBuf.toString('utf8'));
  const n = checkBaseIncrement(run, manifest, `커밋 ${full.slice(0, 8)}의`);
  checkMergedAgainstManifest(manifest, merged);
  const { out: pass2, sources } = pass2Versions(manifest, { rev: full, worktree: false });
  const files = writeBaseDir({ dir: baseDirOf(n), merged, pass2 });
  return writeBaseJson({ run, n, commit: full, manifestBuf, sources, files });
};

/** 바닥 폴더의 파일 해시가 base.json과 같은지. 다르면 멈춘다. { base, dir }를 돌려준다 */
export const baseCheck = (run, { baseJsonPath = incPaths(run).base } = {}) => {
  if (!fs.existsSync(baseJsonPath)) throw new Error(`${relPath(baseJsonPath)}이 없다(base-save --run=${run} 먼저)`);
  const base = readJson(baseJsonPath);
  const dir = path.resolve(ROOT_DIR, base.base_dir);
  const bad = [];
  if (!fs.existsSync(dir)) throw new Error(`바닥 폴더 ${base.base_dir}가 없다(base-restore --run=${run} --commit=${base.base_commit}으로 되살린다)`);
  for (const [rel, want] of Object.entries(base.files)) {
    const p = path.join(dir, rel);
    if (!fs.existsSync(p)) bad.push(`${rel}: 없다`);
    else if (sha256(fs.readFileSync(p)) !== want) bad.push(`${rel}: 해시가 다르다`);
  }
  for (const sub of ['merged', 'pass2']) {
    const d = path.join(dir, sub);
    if (fs.existsSync(d)) for (const f of fs.readdirSync(d)) if (!(`${sub}/${f}` in base.files)) bad.push(`${sub}/${f}: base.json에 없는 파일`);
  }
  if (bad.length) throw new Error(`바닥 폴더가 base.json과 다르다: ${bad.join(', ')}`);
  return { base, dir };
};

export const loadBase = (dir) => {
  const m = (f) => readJson(path.join(dir, 'merged', f));
  const p = (k) => readJson(path.join(dir, 'pass2', PASS2_NAME[k]))[PASS2_FILES[k].list];
  return {
    manifest: m('manifest.json'),
    verified: { D: m('verified_D_relations.json').relations, C: m('verified_C_links.json').links, B: m('verified_B_identities.json').links },
    retracted: m('retracted_links.json').links,
    pass2: { D: p('D'), C: p('C'), B: p('B') },
  };
};

// ---------------------------------------------------------------------------
// 공용: 끝점 맞추기·칸 값

/** 지금 합침 표(늦은 합침까지) */
export const currentMerges = () => withLateMerges(loadMerges());

/** 사본의 끝점(subject·target·claimants)을 합침 표로 바꾼다(원 기록은 그대로) */
export const mapRecord = (rec, merges) => {
  const st = { record: structuredClone(rec), actions: [] };
  const changed = replaceMergedKeys(st, merges);
  return { rec: st.record, changed, action: st.actions[0] ?? null };
};

const SIG_FIELD = { s: 'subject', t: 'target', bi: 'bidirectional', rt: 'relation_type', es: 'epistemic_status', cl: 'claimants', cs: 'context_scope', ta: 'temporal_anchor', an: 'anchor', pr: 'progression', ob: 'order_basis', cf: 'confidence' };
/** 이어받기 (c)에서 견주는 D 칸(claimSig가 보는 칸 가운데 prev_link_ids 빼고) */
export const D_CLAIM_FIELDS = Object.values(SIG_FIELD);
/** 칸 이름 → 견줌용 값(claimSig와 같은 꼴. prev_link_ids는 집합으로 보려고 정렬) */
export const fieldValues = (rec) => {
  const o = JSON.parse(claimSig(rec));
  const out = {};
  for (const [k, f] of Object.entries(SIG_FIELD)) out[f] = o[k];
  out.claimants = [...(out.claimants ?? [])].sort(cmpStr); // 화자는 집합으로 본다(순서만 다르면 같다)
  out.prev_link_ids = [...(rec.prev_link_ids ?? [])].sort(cmpStr);
  return out;
};
const memoKeyOf = (rec) => [...new Set(rec.memo_ids ?? [])].sort(cmpStr).join('|');
const splitOrigOf = (id, rec) => rec?.pass3_split_from ?? /^(.*)__s\d+$/.exec(id)?.[1] ?? id;
const itemScene = (id) => String(id).split('__')[0];
/** 기록이 기대는 장면(파생 칸 evidence_scenes + 근거·anchor 근거 + C·B 줄 참조·항목 참조) */
export const scenesOf = (rec) => {
  const s = new Set(rec.evidence_scenes ?? []);
  for (const e of [...(rec.supporting_evidence ?? []), ...(rec.contradicting_evidence ?? []), ...(rec.anchor?.evidence ?? [])]) if (e?.scene_id) s.add(e.scene_id);
  if (rec.anchor?.scene_id) s.add(rec.anchor.scene_id);
  for (const r of [...(rec.subject ?? []), ...(rec.target ?? [])]) {
    if (r?.ref === 'lines' && r.scene_id) s.add(r.scene_id);
    if (r?.ref === 'item' && r.item_id) s.add(itemScene(r.item_id));
  }
  return s;
};
/** 원 기록 둘의 다른 칸(파생 칸·link_id 빼고, 끝점은 맞춘 뒤) */
export const changedOrigFields = (a, b, kind) => {
  const skip = new Set([...DERIVED_KEYS[kind], 'link_id']);
  const keys = [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((k) => !skip.has(k)).sort(cmpStr);
  return keys.filter((k) => J(a[k] ?? null) !== J(b[k] ?? null));
};

/** 근거 인용이 지금 원문과 맞는지(checkQuote)·바뀐 장면에 걸리지 않는지 */
const quotesOk = (rec, store, changedScenes) => {
  const evs = [...(rec.supporting_evidence ?? []), ...(rec.contradicting_evidence ?? []), ...(rec.anchor?.evidence ?? [])];
  for (const e of evs) {
    if (changedScenes.has(e.scene_id)) return false;
    const lines = store.lines(e.scene_id);
    if (!lines) return false;
    if (checkQuote(lines, e.line_start, e.line_end, e.quote)) return false;
  }
  if (rec.anchor?.scene_id && changedScenes.has(rec.anchor.scene_id)) return false;
  return true;
};

// ---------------------------------------------------------------------------
// D 감사 뒤 글만 고친 기록 목록(지시서 12.1절)

const FIX_ROUND_RE = /_fix_round\d+\.json$/;
/**
 * dir 아래 이름이 _fix_round<숫자>.json으로 끝나는 파일 전부를 이름 순으로 읽어 text_only 번호를 한 집합으로 모은다.
 * text_only 칸이 없는 파일은 빈 목록, 칸이 있는데 글자열 배열이 아니면 멈춘다. 폴더가 없으면 빈 집합.
 * 증분 번호로 파일을 고르지 않는다(지난 증분 목록의 번호는 바닥에 들어가 새 기록이 아니므로 걸리지 않는다)
 * → { ids: Set<link_id>, files: [읽은 파일 경로…] }
 */
export const auditTextFixOf = (dir = D_AUDIT_DIR) => {
  const ids = new Set();
  const files = [];
  if (!fs.existsSync(dir)) return { ids, files };
  for (const f of fs.readdirSync(dir).filter((x) => FIX_ROUND_RE.test(x)).sort(cmpStr)) {
    const p = path.join(dir, f);
    if (!fs.statSync(p).isFile()) continue;
    const doc = readJson(p);
    files.push(p);
    if (!doc || typeof doc !== 'object' || !Object.hasOwn(doc, 'text_only')) continue;
    const list = doc.text_only;
    if (!Array.isArray(list) || list.some((x) => typeof x !== 'string')) throw new Error(`${f}: text_only가 글자열 배열이 아니다`);
    for (const id of list) ids.add(id);
  }
  return { ids, files };
};

// ---------------------------------------------------------------------------
// 가르기(지시서 4절)

const setEq = (a, b) => a.size === b.size && [...a].every((x) => b.has(x));

/**
 * base: { verified: {D,C,B}, retracted: [...], pass2: {D,C,B} }, now: {D,C,B}(지금 Pass 2 원 기록)
 * merges: 지금 합침 표, store: 장면 원문(lines), changedScenes: 바닥 뒤 증분에서 바뀐·지운 장면
 * textFixIds: D 감사 뒤 글만 고친 기록 번호(지시서 12절, auditTextFixOf). 이 번호의 새 기록은 이어받지 않는다(까닭 audit_text_fix)
 * → { doc(carry.json 몸통, inputs 빼고), places(수 검사용 집합) }
 */
export const carryOf = ({ base, now, merges, store, changedScenes = new Set(), textFixIds = new Set(), run = null, increment = null, baseIncrement = null }) => {
  const mapCache = new WeakMap();
  const mapped = (rec) => { let m = mapCache.get(rec); if (!m) { m = mapRecord(rec, merges); mapCache.set(rec, m); } return m; };
  const fv = (rec) => fieldValues(mapped(rec).rec);
  const fvCache = new WeakMap();
  const fvOf = (rec) => { let v = fvCache.get(rec); if (!v) { v = fv(rec); fvCache.set(rec, v); } return v; };
  const scopeIds = (() => { const p = populationOf(now); return Object.fromEntries(KINDS.map((k) => [k, new Set(p[k].map((r) => r.link_id))])); })();

  const inherit = [];
  const judge = new Map(); // link_id → entry
  const superseded = [];
  const rejudgeBase = new Map();
  const carryUnvalidated = [];
  const keyChanged = [];
  const passthrough = Object.fromEntries(KINDS.map((k) => [k, { verified: new Set(), retracted: new Set() }]));
  const chainMate = { D: 0 };
  let textFixInNew = 0; // 목록 번호 가운데 D 새 기록인 수
  const addJudge = (link_id, kind, reasons, extra = {}) => {
    const e = judge.get(link_id) ?? { link_id, kind, reasons: [] };
    for (const r of reasons) if (!e.reasons.includes(r)) e.reasons.push(r);
    Object.assign(e, extra);
    judge.set(link_id, e);
  };
  const addRejudgeBase = (link_id, kind, baseStatus, reasons, extra = {}) => {
    const e = rejudgeBase.get(link_id) ?? { link_id, kind, base_status: baseStatus, reasons: [] };
    for (const r of reasons) if (!e.reasons.includes(r)) e.reasons.push(r);
    Object.assign(e, extra);
    rejudgeBase.set(link_id, e);
  };
  const noteKeyChange = (kind, link_id, rec, retracted) => {
    const m = mapped(rec);
    if (m.changed) keyChanged.push({ link_id, kind, ...(retracted ? { retracted: true } : {}), pair_key_from: m.action?.pair_key_from ?? null, pair_key_to: m.action?.pair_key_to ?? null });
  };

  // ---------------------------------------------------------------- D
  {
    const cur = now.D;
    const curById = new Map(cur.map((r) => [r.link_id, r]));
    const ver = base.verified.D;
    const ret = base.retracted.filter((x) => x.kind === 'D');
    const basePass2 = new Map(base.pass2.D.map((r) => [r.link_id, r]));
    const baseIds = new Set([...ver.map((r) => r.link_id), ...ret.map((x) => x.link_id)]);
    const vanished = (id, rec) => !curById.has(splitOrigOf(id, rec));
    const Vver = ver.filter((r) => vanished(r.link_id, r));
    const Vret = ret.filter((x) => vanished(x.link_id, x.record));
    const N = cur.filter((r) => !baseIds.has(r.link_id));
    const Nids = new Set(N.map((r) => r.link_id));
    textFixInNew = [...textFixIds].filter((id) => Nids.has(id)).length;
    const oldMemos = new Set([...base.pass2.D, ...ver, ...ret.map((x) => x.record)].flatMap((r) => r.memo_ids ?? []));
    const vanishedPairs = new Set([...Vver, ...Vret.map((x) => x.record)].map((r) => mapped(r).rec.pair_key));
    const byMemo = new Map();
    for (const o of Vver) { const k = memoKeyOf(o); if (!byMemo.has(k)) byMemo.set(k, []); byMemo.get(k).push(o); }
    const cands = (n) => (n.memo_ids?.length ? byMemo.get(memoKeyOf(n)) ?? [] : []);
    const diff = (n, o) => { const a = fvOf(n); const b = fvOf(o); return D_CLAIM_FIELDS.filter((f) => J(a[f]) !== J(b[f])); };
    // 앞 기록 옮기기: 옛 번호 → 짝의 새 번호. 바닥에 있고 지금도 그대로인 기록은 같은 번호. 그 밖은 짝 없음
    const mapPrev = (o, M) => {
      const out = new Set();
      for (const p of o.prev_link_ids ?? []) {
        if (M.has(p)) out.add(M.get(p));
        else if (curById.has(p) && !Nids.has(p)) out.add(p);
        else return null;
      }
      return out;
    };
    const prevOk = (n, o, M) => { const got = mapPrev(o, M); return got !== null && setEq(got, new Set(n.prev_link_ids ?? [])); };
    // 근거 겹침 수: n의 supporting_evidence 가운데 옛 기록의 supporting_evidence와 같은 장면에서 줄 범위가 겹치는 항목 수
    const overlapOf = (n, o) => {
      const oe = o.supporting_evidence ?? [];
      return (n.supporting_evidence ?? []).filter((e) => oe.some((x) => x.scene_id === e.scene_id && x.line_start <= e.line_end && e.line_start <= x.line_end)).length;
    };
    /** 근거 겹침 수가 유일하게 가장 크고 0보다 큰 후보, 없으면 null */
    const byOverlap = (n, os) => {
      const r = os.map((o) => ({ o, k: overlapOf(n, o) })).sort((x, y) => y.k - x.k);
      return r.length && r[0].k > 0 && (r.length === 1 || r[0].k > r[1].k) ? r[0].o : null;
    };

    // 짝: (b) 메모 집합이 같고 (c) 칸이 같은 옛 기록이 정확히 하나, 그 옛 기록을 고른 새 기록도 하나
    const S0 = new Map(N.map((n) => [n, cands(n).filter((o) => diff(n, o).length === 0)]));
    let pairs = new Map(); // n.link_id → o
    for (const [n, s] of S0) if (s.length === 1) pairs.set(n.link_id, s[0]);
    const oToN = (P) => new Map([...P].map(([nid, o]) => [o.link_id, nid]));
    const provisional = oToN(pairs);
    for (const [n, s] of S0) {
      if (s.length <= 1) continue;
      const s1 = s.filter((o) => prevOk(n, o, provisional));
      // prev로 하나로 안 정해지면(거른 뒤 0개면 거르기 전 후보로) 근거 줄 겹침으로 정한다
      const pick = s1.length === 1 ? s1[0] : byOverlap(n, s1.length ? s1 : s);
      if (pick) pairs.set(n.link_id, pick);
    }
    const ambiguous = new Set([...S0].filter(([, s]) => s.length > 1).map(([n]) => n.link_id).filter((id) => !pairs.has(id)));
    const claims = new Map();
    for (const [nid, o] of pairs) { if (!claims.has(o.link_id)) claims.set(o.link_id, []); claims.get(o.link_id).push(nid); }
    for (const ids of claims.values()) if (ids.length > 1) for (const id of ids) { pairs.delete(id); ambiguous.add(id); }
    // 조건 (a)·(e): 옛 기록에만 기대므로 옛 기록마다 한 번
    const aeCache = new Map();
    const aeFail = (o) => {
      if (!aeCache.has(o.link_id)) {
        const rs = [];
        if (o.semantic_validated !== true) rs.push('base_unvalidated');
        if (!quotesOk(o, store, changedScenes)) rs.push('quote_changed');
        aeCache.set(o.link_id, rs);
      }
      return aeCache.get(o.link_id);
    };
    // 짝 단위 탈락(지시서 12.2절): (a)·(e)에 더해 새 기록이 감사 뒤 글만 고친 목록에 있으면 audit_text_fix.
    // aeFail은 옛 기록마다 캐시하므로 새 기록 쪽 조건은 여기서 따로 합친다(useList=false면 목록을 보지 않는다)
    const pairFail = (nid, o, useList = true) => {
      const rs = aeFail(o);
      return useList && textFixIds.has(nid) ? [...rs, 'audit_text_fix'] : rs;
    };
    // 나눈 기록 무리(사라진 것): 원 기록 번호가 같은 바닥 D 기록(확정본 + 철회) 가운데 나눈 기록이 하나라도 있는 무리 → 확정본 쪽 구성원
    const isSplitRec = (id, rec) => Boolean(rec?.pass3_split_from) || /__s\d+$/.test(id);
    const families = new Map(); // 원 번호 → { verified: [link_id], split: bool }
    for (const [id, rec, isVer] of [...Vver.map((r) => [r.link_id, r, true]), ...Vret.map((x) => [x.link_id, x.record, false])]) {
      const k = splitOrigOf(id, rec);
      const f = families.get(k) ?? { verified: [], split: false };
      if (isVer) f.verified.push(id);
      if (isSplitRec(id, rec)) f.split = true;
      families.set(k, f);
    }
    const splitFamilies = [...families.values()].filter((f) => f.split && f.verified.length);
    // prev_link_ids 짝에 기대므로 짝 → 조건 → 탈락을 더 바뀌지 않을 때까지.
    // 나눈 기록 무리는 확정본 쪽 구성원이 모두 저마다 짝이 있고 (a)·(e)를 채울 때만 짝을 남긴다(하나라도 못 채우면 무리의 짝을 모두 푼다)
    const prevMismatch = new Set();
    const familyDropped = new Map(); // nid → 풀린 짝의 옛 기록
    const familyByListOnly = new Set(); // 목록(audit_text_fix)만 아니었으면 풀리지 않았을 무리의 nid
    const verById = new Map(ver.map((r) => [r.link_id, r]));
    for (let guard = 0; ; guard += 1) {
      if (guard > N.length + 5) throw new Error('이어받기 짝이 수렴하지 않는다');
      const M0 = oToN(pairs);
      const drop = [...pairs].filter(([nid, o]) => !prevOk(curById.get(nid), o, M0)).map(([nid]) => nid);
      for (const nid of drop) { pairs.delete(nid); prevMismatch.add(nid); }
      const M1 = oToN(pairs);
      let famDrop = 0;
      for (const f of splitFamilies) {
        if (!f.verified.some((oid) => M1.has(oid))) continue;
        const famOk = (useList) => f.verified.every((oid) => M1.has(oid) && !pairFail(M1.get(oid), verById.get(oid), useList).length);
        if (famOk(true)) continue;
        const listOnly = famOk(false);
        for (const oid of f.verified) if (M1.has(oid)) {
          const nid = M1.get(oid);
          familyDropped.set(nid, pairs.get(nid));
          if (listOnly) familyByListOnly.add(nid);
          pairs.delete(nid);
          famDrop += 1;
        }
      }
      if (!drop.length && !famDrop) break;
    }
    const M = oToN(pairs);
    // 짝이 없을 때 견줄 옛 기록의 순위: 근거 겹침 수가 큰 순 → 다른 칸 수(prev 포함)가 적은 순 → 번호
    const retByMemo = new Map();
    for (const t of Vret) { const k = memoKeyOf(t.record); if (!retByMemo.has(k)) retByMemo.set(k, []); retByMemo.get(k).push(t); }
    const rankOf = (n, items) => items.map((it) => {
      const d = diff(n, it.rec);
      if (!prevOk(n, it.rec, M)) d.push('prev_link_ids');
      return { ...it, d, k: overlapOf(n, it.rec) };
    }).sort((x, y) => y.k - x.k || x.d.length - y.d.length || cmpStr(x.id, y.id));
    /** changed_fields의 fields를 적을 확정본 후보 1위 */
    const closest = (n) => rankOf(n, cands(n).map((o) => ({ id: o.link_id, rec: o, o })))[0] ?? null;
    /** 견줄 옛 기록(확정본·철회 통틀어): 1위가 2위보다 근거 겹침 수나 다른 칸 수에서 앞설 때만(후보가 하나면 그것) */
    const compareTarget = (n) => {
      if (!(n.memo_ids ?? []).length) return null;
      const items = [
        ...cands(n).map((o) => ({ id: o.link_id, rec: o, o })),
        ...(retByMemo.get(memoKeyOf(n)) ?? []).map((t) => ({ id: t.link_id, rec: t.record, t })),
      ];
      const r = rankOf(n, items);
      if (!r.length) return null;
      if (r.length > 1 && r[0].k === r[1].k && r[0].d.length === r[1].d.length) return null;
      return r[0];
    };

    // 조건 (a)·(e)
    const ok = new Map(); // nid → true | reasons[]
    for (const n of N) {
      const o = pairs.get(n.link_id);
      if (o) { const rs = pairFail(n.link_id, o); ok.set(n.link_id, rs.length ? [...rs] : true); continue; }
      const fo = familyDropped.get(n.link_id);
      if (!fo) continue;
      // 무리를 푼 까닭이 목록뿐이면 목록 기록 자신은 audit_text_fix만(나머지가 split_family)
      if (familyByListOnly.has(n.link_id) && textFixIds.has(n.link_id)) ok.set(n.link_id, ['audit_text_fix']);
      else ok.set(n.link_id, ['split_family', ...aeFail(fo)]);
    }

    // 그대로 넘길 바닥 기록(사라지지 않은 것) 가운데 원 기록이 바뀌었거나 근거 장면이 바뀐 것은 다시 판정
    // (바닥 확정본·철회 기록 자신의 근거 장면도 본다: Pass 3이 더한 근거 줄이 있다)
    const baseTouched = new Map(); // 지금 link_id → reasons
    const hitScene = (rec) => [...scenesOf(rec)].some((s) => changedScenes.has(s));
    const stayIds = new Set([...ver, ...ret.map((x) => x.record)].map((r) => splitOrigOf(r.link_id, r)).filter((id) => curById.has(id)));
    const stayFields = new Map();
    const sceneHitIds = new Set();
    for (const r of [...ver, ...ret.map((x) => x.record)]) if (hitScene(r)) sceneHitIds.add(splitOrigOf(r.link_id, r));
    for (const id of stayIds) {
      const now0 = curById.get(id);
      const b0 = basePass2.get(id);
      if (!b0) throw new Error(`${id}: 바닥 Pass 2 원 기록이 없다`);
      const rs = [];
      const fields = changedOrigFields(mapped(b0).rec, mapped(now0).rec, 'D');
      if (fields.length) { rs.push('changed_orig'); stayFields.set(id, fields); }
      if (sceneHitIds.has(id) || hitScene(b0) || hitScene(now0)) rs.push('scene_changed');
      if (rs.length) baseTouched.set(id, rs);
    }

    // (d) 사슬 무리 통째: 무리 안에 새로 판정할 기록이 하나라도 있으면 모두 다시 판정
    const isNewJudge = (id) => Nids.has(id) && ok.get(id) !== true;
    const pulled = new Set();
    for (const comp of chainComponents(cur)) {
      const ids = comp.map((r) => r.link_id);
      const tainted = ids.some((id) => isNewJudge(id) || baseTouched.has(id));
      if (!tainted) continue;
      for (const id of ids) {
        if (Nids.has(id) && ok.get(id) === true) { ok.set(id, ['chain_mate']); chainMate.D += 1; }
        else if (!Nids.has(id) && !baseTouched.has(id)) { pulled.add(id); chainMate.D += 1; }
      }
    }

    // 새 기록의 갈 곳
    const inheritedBy = new Map();
    const baseOrigFor = (o) => basePass2.get(splitOrigOf(o.link_id, o));
    for (const n of N) {
      const res = ok.get(n.link_id);
      if (res === true) { const o = pairs.get(n.link_id); inherit.push({ link_id: n.link_id, from: o.link_id }); inheritedBy.set(o.link_id, n.link_id); continue; }
      const reasons = [];
      let fields;
      const cs = cands(n);
      if (res) reasons.push(...res);
      else if (!cs.length) {
        if (!vanishedPairs.has(mapped(n).rec.pair_key)) reasons.push('new_pair');
        if ((n.memo_ids ?? []).some((m) => !oldMemos.has(m))) reasons.push('new_memo');
        if (!reasons.length) reasons.push('no_counterpart');
      } else if (ambiguous.has(n.link_id)) reasons.push('ambiguous_counterpart');
      else {
        const c = closest(n);
        reasons.push('changed_fields');
        fields = c.d;
        if (prevMismatch.has(n.link_id) && !fields.includes('prev_link_ids')) fields.push('prev_link_ids');
      }
      // 감사 뒤 글만 고친 기록은 다른 까닭으로 새로 판정에 가도 audit_text_fix를 늘 함께 적는다(지시서 12.2절)
      if (textFixIds.has(n.link_id) && !reasons.includes('audit_text_fix')) reasons.push('audit_text_fix');
      // 바닥과 부딪힌 기록
      const conflicts = [];
      // 견줄 옛 기록: 짝(나눈 기록 무리로 풀린 짝 포함), 없으면 확정본·철회 통틀어 하나로 정해지는 옛 기록. 완전 동률이면 견주지 않는다
      const exact = pairs.get(n.link_id) ?? familyDropped.get(n.link_id) ?? null;
      const near = exact ? null : compareTarget(n);
      const ref = exact ?? near?.o ?? null;
      if (ref) {
        const b0 = baseOrigFor(ref);
        if (!b0) throw new Error(`${ref.link_id}: 바닥 Pass 2 원 기록이 없다`);
        const vb = fieldValues(mapped(b0).rec);
        const vo = fvOf(ref);
        const vn = fvOf(n);
        const out = [];
        for (const f of D_CLAIM_FIELDS) {
          if (J(vb[f]) === J(vo[f])) continue; // Pass 3이 안 고친 칸
          if (J(vn[f]) !== J(vo[f])) out.push({ field: f, pass2_before: vb[f], pass3: vo[f], now: vn[f] });
        }
        if (J(vb.prev_link_ids) !== J(vo.prev_link_ids)) {
          const moved = mapPrev(ref, M);
          const p3 = moved ? [...moved].sort(cmpStr) : vo.prev_link_ids;
          if (!moved || !setEq(moved, new Set(n.prev_link_ids ?? []))) out.push({ field: 'prev_link_ids', pass2_before: vb.prev_link_ids, pass3: p3, now: vn.prev_link_ids });
        }
        if (out.length) conflicts.push({ type: 'reverted_fix', from: ref.link_id, fields: out });
      }
      // 다시 세운 철회: 견줄 옛 기록이 철회 기록이고 방향·관계 종류가 같을 때만
      if (near?.t) {
        const t = near.t;
        const tr = mapped(t.record).rec;
        const mn = mapped(n).rec;
        if (refKey(tr.subject?.[0]) === refKey(mn.subject?.[0]) && refKey(tr.target?.[0]) === refKey(mn.target?.[0]) && tr.relation_type === mn.relation_type) {
          conflicts.push({ type: 'revived_retract', from: t.link_id, codes: [...(t.codes ?? [])] });
        }
      }
      addJudge(n.link_id, 'D', reasons, { ...(fields ? { fields } : {}), ...(conflicts.length ? { base_conflict: conflicts } : {}) });
    }

    // 바닥 기록의 갈 곳
    const memoToNew = new Map();
    for (const n of N) for (const m of n.memo_ids ?? []) { if (!memoToNew.has(m)) memoToNew.set(m, new Set()); memoToNew.get(m).add(n.link_id); }
    const toOf = (rec) => [...new Set((rec.memo_ids ?? []).flatMap((m) => [...(memoToNew.get(m) ?? [])]))].sort(cmpStr);
    const vVerIds = new Set(Vver.map((r) => r.link_id));
    for (const r of ver) {
      if (vVerIds.has(r.link_id)) { superseded.push({ link_id: r.link_id, kind: 'D', was: 'verified', to: toOf(r), inherited_by: inheritedBy.get(r.link_id) ?? null }); continue; }
      const id = splitOrigOf(r.link_id, r);
      const rs = baseTouched.get(id) ?? (pulled.has(id) ? ['chain_mate'] : null);
      if (rs) addRejudgeBase(r.link_id, 'D', r.pass3_status, rs, id !== r.link_id ? { split_from: id } : {});
      else { passthrough.D.verified.add(r.link_id); noteKeyChange('D', r.link_id, r, false); }
    }
    const vRetIds = new Set(Vret.map((x) => x.link_id));
    for (const x of ret) {
      if (vRetIds.has(x.link_id)) { superseded.push({ link_id: x.link_id, kind: 'D', was: 'retracted', to: toOf(x.record), inherited_by: null }); continue; }
      const id = splitOrigOf(x.link_id, x.record);
      const rs = baseTouched.get(id) ?? (pulled.has(id) ? ['chain_mate'] : null);
      if (rs) addRejudgeBase(x.link_id, 'D', 'retracted', rs, id !== x.link_id ? { split_from: id } : {});
      else { passthrough.D.retracted.add(x.link_id); noteKeyChange('D', x.link_id, x.record, true); }
    }
    // 다시 판정하는 바닥 기록(지금 Pass 2에도 있는 것)은 새로 판정 목록에
    for (const id of stayIds) {
      const rs = baseTouched.get(id) ?? (pulled.has(id) ? ['chain_mate'] : null);
      if (rs) addJudge(id, 'D', rs, stayFields.has(id) ? { fields: stayFields.get(id) } : {});
    }
  }

  // ---------------------------------------------------------------- C·B
  for (const kind of ['C', 'B']) {
    const cur = now[kind];
    const curById = new Map(cur.map((r) => [r.link_id, r]));
    const ver = new Map(base.verified[kind].map((r) => [r.link_id, r]));
    const ret = new Map(base.retracted.filter((x) => x.kind === kind).map((x) => [x.link_id, x]));
    const basePass2 = new Map(base.pass2[kind].map((r) => [r.link_id, r]));
    const scope = scopeIds[kind];
    for (const r of cur) {
      const id = r.link_id;
      const bv = ver.get(id);
      const br = ret.get(id);
      const inScope = scope.has(id);
      if (!bv && !br) {
        if (inScope) addJudge(id, kind, ['new_record']);
        else carryUnvalidated.push({ link_id: id, kind, reasons: ['new_record'] });
        continue;
      }
      const b0 = basePass2.get(id);
      if (!b0) throw new Error(`${id}: 바닥 확정본에 있는데 바닥 Pass 2 원 기록이 없다`);
      const reasons = [];
      if (bv?.pass3_source === 'increment_pending') reasons.push('new_record');
      const fields = changedOrigFields(mapped(b0).rec, mapped(r).rec, kind);
      if (fields.length) reasons.push('changed_orig');
      if ([...scenesOf(b0), ...scenesOf(r), ...scenesOf(bv ?? br.record)].some((s) => changedScenes.has(s))) reasons.push('scene_changed');
      if (reasons.length) {
        const extra = fields.length ? { fields } : {};
        if (inScope) addJudge(id, kind, reasons, extra);
        else carryUnvalidated.push({ link_id: id, kind, reasons, ...extra });
        addRejudgeBase(id, kind, bv ? bv.pass3_status : 'retracted', reasons, inScope ? {} : { route: 'carry_unvalidated' });
        continue;
      }
      if (bv) { passthrough[kind].verified.add(id); noteKeyChange(kind, id, bv, false); }
      else { passthrough[kind].retracted.add(id); noteKeyChange(kind, id, br.record, true); }
    }
    for (const r of ver.values()) if (!curById.has(r.link_id)) superseded.push({ link_id: r.link_id, kind, was: 'verified', to: [], inherited_by: null });
    for (const x of ret.values()) if (!curById.has(x.link_id)) superseded.push({ link_id: x.link_id, kind, was: 'retracted', to: [], inherited_by: null });
  }

  // ---------------------------------------------------------------- 문서
  const byId = (a, b) => cmpStr(a.link_id, b.link_id);
  const judgeList = [...judge.values()].map((e) => ({ ...e, reasons: [...e.reasons].sort(cmpStr) })).sort(byId);
  const lists = {
    inherit: inherit.sort(byId),
    judge: judgeList,
    superseded: superseded.sort(byId),
    rejudge_base: [...rejudgeBase.values()].map((e) => ({ ...e, reasons: [...e.reasons].sort(cmpStr) })).sort(byId),
    carry_unvalidated: carryUnvalidated.sort(byId),
    key_changed: keyChanged.sort(byId),
  };
  const counts = {};
  for (const k of KINDS) {
    const reasons = {};
    for (const j of judgeList.filter((x) => x.kind === k)) for (const r of j.reasons) reasons[r] = (reasons[r] ?? 0) + 1;
    const conflicts = {};
    for (const j of judgeList.filter((x) => x.kind === k)) for (const c of j.base_conflict ?? []) conflicts[c.type] = (conflicts[c.type] ?? 0) + 1;
    counts[k] = {
      now: now[k].length,
      base_verified: base.verified[k].length,
      base_retracted: base.retracted.filter((x) => x.kind === k).length,
      passthrough: { verified: passthrough[k].verified.size, retracted: passthrough[k].retracted.size },
      inherit: k === 'D' ? lists.inherit.length : 0,
      judge: judgeList.filter((x) => x.kind === k).length,
      judge_reasons: Object.fromEntries(Object.entries(reasons).sort(([a], [b]) => cmpStr(a, b))),
      chain_mate: k === 'D' ? chainMate.D : 0,
      superseded: { verified: lists.superseded.filter((x) => x.kind === k && x.was === 'verified').length, retracted: lists.superseded.filter((x) => x.kind === k && x.was === 'retracted').length },
      rejudge_base: lists.rejudge_base.filter((x) => x.kind === k).length,
      carry_unvalidated: lists.carry_unvalidated.filter((x) => x.kind === k).length,
      base_conflict: Object.fromEntries(Object.entries(conflicts).sort(([a], [b]) => cmpStr(a, b))),
      key_changed: lists.key_changed.filter((x) => x.kind === k).length,
    };
    // 감사 뒤 글만 고친 기록(지시서 12.3절). 목록을 안 주면(빈 집합) 칸을 두지 않아 출력이 전과 같다
    if (textFixIds.size) {
      counts[k].audit_text_fix = k === 'D'
        ? { listed: textFixIds.size, in_new: textFixInNew, sole: judgeList.filter((x) => x.kind === 'D' && x.reasons.length === 1 && x.reasons[0] === 'audit_text_fix').length }
        : { listed: 0, in_new: 0, sole: 0 };
    }
  }
  const doc = { schema_version: CARRY_SCHEMA_VERSION, run, increment, base_increment: baseIncrement, counts, ...lists };
  const result = { doc, passthrough };
  checkCarry(result, { base, now });
  return result;
};

/** 수 검사(지시서 4.4절). 틀리면 멈춘다 */
export const checkCarry = ({ doc, passthrough }, { base, now }) => {
  const errs = [];
  const tally = (lists) => { const m = new Map(); for (const [name, ids] of lists) for (const id of ids) { if (!m.has(id)) m.set(id, []); m.get(id).push(name); } return m; };
  const superseded = doc.superseded;
  const rb = doc.rejudge_base;
  for (const k of KINDS) {
    const sup = (was) => superseded.filter((x) => x.kind === k && x.was === was).map((x) => x.link_id);
    const rbk = (pred) => rb.filter((x) => x.kind === k && pred(x)).map((x) => x.link_id);
    // 바닥 확정본 기록마다 한 곳
    const vt = tally([['passthrough', passthrough[k].verified], ['superseded', sup('verified')], ['rejudge_base', rbk((x) => x.base_status !== 'retracted')]]);
    for (const r of base.verified[k]) {
      const at = vt.get(r.link_id) ?? [];
      if (at.length !== 1) errs.push(`${k} 바닥 확정본 ${r.link_id}: ${at.length ? at.join('·') : '갈 곳 없음'}`);
      vt.delete(r.link_id);
    }
    for (const [id, at] of vt) errs.push(`${k} ${id}: 바닥 확정본에 없는데 ${at.join('·')}에 있다`);
    // 바닥 철회 기록마다 한 곳
    const rt = tally([['passthrough', passthrough[k].retracted], ['superseded', sup('retracted')], ['rejudge_base', rbk((x) => x.base_status === 'retracted')]]);
    for (const x of base.retracted.filter((y) => y.kind === k)) {
      const at = rt.get(x.link_id) ?? [];
      if (at.length !== 1) errs.push(`${k} 바닥 철회 ${x.link_id}: ${at.length ? at.join('·') : '갈 곳 없음'}`);
      rt.delete(x.link_id);
    }
    for (const [id, at] of rt) errs.push(`${k} ${id}: 바닥 철회에 없는데 ${at.join('·')}에 있다`);
    // 지금 Pass 2 기록마다 한 곳
    const nt = tally([
      ['base', passthrough[k].verified],
      ['base_retracted', passthrough[k].retracted],
      ['inherit', k === 'D' ? doc.inherit.map((x) => x.link_id) : []],
      ['judge', doc.judge.filter((x) => x.kind === k).map((x) => x.link_id)],
      ['carry_unvalidated', doc.carry_unvalidated.filter((x) => x.kind === k).map((x) => x.link_id)],
    ]);
    const nowIds = new Set(now[k].map((r) => r.link_id));
    for (const r of now[k]) {
      const at = nt.get(r.link_id) ?? [];
      if (at.length !== 1) errs.push(`${k} 지금 Pass 2 ${r.link_id}: ${at.length ? at.join('·') : '갈 곳 없음'}`);
      nt.delete(r.link_id);
    }
    // 나눈 기록(…__s<n>)은 지금 Pass 2에 없어도 바닥에서 넘어온다
    for (const [id, at] of nt) if (!(at.length === 1 && at[0].startsWith('base') && !nowIds.has(id) && /__s\d+$/.test(id))) errs.push(`${k} ${id}: 지금 Pass 2에 없는데 ${at.join('·')}에 있다`);
  }
  // 이어받기: from이 겹치지 않고, 대체됨의 inherited_by와 맞는다
  const froms = new Map();
  for (const x of doc.inherit) { if (froms.has(x.from)) errs.push(`이어받기 from ${x.from}가 두 번(${froms.get(x.from)}, ${x.link_id})`); froms.set(x.from, x.link_id); }
  const supBy = new Map(superseded.filter((x) => x.inherited_by).map((x) => [x.link_id, x.inherited_by]));
  for (const [from, to] of froms) if (supBy.get(from) !== to) errs.push(`이어받기 ${to} ← ${from}: 대체됨의 inherited_by(${supBy.get(from) ?? '없음'})와 다르다`);
  for (const [from, to] of supBy) if (froms.get(from) !== to) errs.push(`대체됨 ${from}의 inherited_by ${to}: 이어받기 목록에 없다`);
  if (errs.length) throw new Error(`가르기 수 검사 실패 ${errs.length}건:\n${errs.slice(0, 40).join('\n')}${errs.length > 40 ? `\n… ${errs.length - 40}건 더` : ''}`);
};

export const summaryLines = (doc) => {
  const lines = [];
  for (const k of KINDS) {
    const c = doc.counts[k];
    lines.push(`${k}: 바닥 확정본 ${c.base_verified}·철회 ${c.base_retracted} | 지금 Pass 2 ${c.now} | 그대로 넘김 ${c.passthrough.verified}(철회 ${c.passthrough.retracted}) · 이어받기 ${c.inherit} · 새로 판정 ${c.judge} · 대체됨 ${c.superseded.verified}(철회 ${c.superseded.retracted}) · 바닥 다시 판정 ${c.rejudge_base} · 미검증 넘김 ${c.carry_unvalidated} · 키 바뀜 ${c.key_changed}`);
    if (c.judge) lines.push(`${k}:   새로 판정 까닭 ${Object.entries(c.judge_reasons).map(([r, n]) => `${r} ${n}`).join(', ')}`);
    if (Object.keys(c.base_conflict).length) lines.push(`${k}:   바닥과 부딪힌 기록 ${Object.entries(c.base_conflict).map(([t, n]) => `${t} ${n}`).join(', ')}`);
    if (c.chain_mate) lines.push(`${k}:   사슬 무리 때문에 딸려 온 기록 ${c.chain_mate}`);
    if (c.audit_text_fix?.listed) lines.push(`${k}:   감사 뒤 글만 고친 기록 목록 ${c.audit_text_fix.listed} · 그 가운데 새 기록 ${c.audit_text_fix.in_new} · 이 까닭만으로 새로 판정 ${c.audit_text_fix.sole}`);
  }
  return lines;
};

// ---------------------------------------------------------------------------
// 입력 해시

const shaFile = (p) => sha256(fs.readFileSync(p));
/** 바닥 뒤(base, upto] 증분의 바뀐·지운 장면과 그 증분 파일 */
export const incrementsAfter = (baseNo, upto, dir = INCREMENTS_DIR) => {
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /^inc_\d+\.json$/.test(f)).sort() : [];
  const used = [];
  const scenes = new Set();
  for (const f of files) {
    const n = incrementNoOf(f.replace(/\.json$/, ''));
    if (n <= baseNo || n > upto) continue;
    const doc = readJson(path.join(dir, f));
    for (const s of [...(doc.changed_scenes ?? []), ...(doc.deleted_scenes ?? [])]) scenes.add(typeof s === 'string' ? s : s.scene_id);
    used.push(path.join(dir, f));
  }
  return { scenes, files: used };
};

/** carry.json 입력 해시. textFixFiles: 읽은 D 감사 고침 목록 파일(지시서 12.3절, 바뀌면 build --increment가 낡았다고 멈춘다) */
export const carryInputsOf = ({ run, incFiles, textFixFiles = [] }) => {
  const files = [...KINDS.map((k) => PASS2_FILES[k].path), incPaths(run).base, ...MERGES_FILES, ...incFiles, ...textFixFiles];
  return Object.fromEntries(files.map((p) => [relPath(p), fs.existsSync(p) ? shaFile(p) : null]));
};
/** 입력 해시가 지금 파일과 다른 것(낡은 carry.json) */
export const staleInputs = (inputs, root = ROOT_DIR) => Object.entries(inputs ?? {}).filter(([rel, want]) => {
  const p = path.join(root, rel);
  const now = fs.existsSync(p) ? shaFile(p) : null;
  return now !== want;
}).map(([rel]) => rel);

// ---------------------------------------------------------------------------
// 최종 판정 입력용(pass3-review adjudicate-input이 부른다, 지시서 6절 3)

const LIVE = new Set(['CONFIRMED', 'NEEDS_FIX']);
/** 바닥과 부딪힌 기록의 최종 판정 직전 상태가 바닥과 같은 쪽인지. state: { verdict, record } */
export const baseConflictSide = (conflicts, state, merges) => {
  const v = fieldValues(mapRecord(state.record, merges).rec);
  for (const c of conflicts ?? []) {
    if (c.type === 'revived_retract') { if (state.verdict !== 'RETRACT') return 'other'; continue; }
    if (c.type === 'reverted_fix') {
      if (!LIVE.has(state.verdict)) return 'other';
      for (const f of c.fields) if (J(v[f.field]) !== J(f.pass3)) return 'other';
      continue;
    }
    throw new Error(`모르는 부딪힘 종류 ${c.type}`);
  }
  return 'same';
};
/** 의견 목록에 더하는 '지난 검증' 한 줄(산문 없음) */
export const pastVerificationOpinion = (conflicts) => {
  const op = { by: '지난 검증' };
  const fixes = (conflicts ?? []).filter((c) => c.type === 'reverted_fix').flatMap((c) => c.fields.map((f) => ({ field: f.field, before: f.pass2_before, after: f.pass3 })));
  const rets = (conflicts ?? []).filter((c) => c.type === 'revived_retract');
  if (fixes.length) op.reverted_fix = fixes;
  if (rets.length) op.revived_retract = { verdict: 'RETRACT', codes: [...new Set(rets.flatMap((c) => c.codes ?? []))].sort(cmpStr) };
  return op;
};

// ---------------------------------------------------------------------------

const argValue = (args, name) => {
  const a = args.find((x) => x.startsWith(`--${name}=`));
  return a ? a.slice(name.length + 3) : null;
};

const main = async () => {
  const [cmd, ...args] = process.argv.slice(2);
  const run = argValue(args, 'run');
  if (!run || !RUN_RE.test(run)) throw new Error('--run=<실행 이름>이 필요하다(예: --run=inc3)');
  if (run === 'main') throw new Error('증분 도구는 --run=main에 쓰지 않는다');

  if (cmd === 'base-save' || cmd === 'base-restore') {
    const doc = cmd === 'base-save' ? await baseSave({ run, commit: argValue(args, 'commit') }) : await baseRestore({ run, commit: argValue(args, 'commit') });
    for (const [k, s] of Object.entries(doc.pass2_sources)) console.log(`[${cmd}] Pass 2 ${k}: ${s.sha256.slice(0, 8)}… ← ${s.from === 'worktree' ? '지금 파일' : s.from}`);
    console.log(`[${cmd}] 바닥 증분 ${doc.base_increment}, 커밋 ${doc.base_commit.slice(0, 8)}, 파일 ${Object.keys(doc.files).length}개 → ${doc.base_dir}/, ${relPath(incPaths(run).base)}`);
    baseCheck(run);
    console.log(`[${cmd}] base-check 통과`);
    return;
  }
  if (cmd === 'base-check') {
    const { base } = baseCheck(run);
    console.log(`[base-check] 통과: ${base.base_dir}/ 파일 ${Object.keys(base.files).length}개가 base.json과 같다(바닥 증분 ${base.base_increment}, 커밋 ${base.base_commit.slice(0, 8)})`);
    return;
  }
  if (cmd === 'carry') {
    const t0 = Date.now();
    const increment = argValue(args, 'increment');
    const incNo = incrementNoOf(increment);
    const { base: baseJson, dir } = baseCheck(run);
    if (incNo <= baseJson.base_increment) throw new Error(`${increment}는 바닥(증분 ${baseJson.base_increment})보다 뒤가 아니다`);
    const base = loadBase(dir);
    const now = Object.fromEntries(KINDS.map((k) => [k, readJson(PASS2_FILES[k].path)[PASS2_FILES[k].list]]));
    const inc = incrementsAfter(baseJson.base_increment, incNo);
    const textFix = auditTextFixOf();
    const { doc } = carryOf({ base, now, merges: currentMerges(), store: new SceneStore(), changedScenes: inc.scenes, textFixIds: textFix.ids, run, increment, baseIncrement: baseJson.base_increment });
    const out = { ...doc, inputs: carryInputsOf({ run, incFiles: inc.files, textFixFiles: textFix.files }) };
    // 키 순서: 머리 → 입력 → 수 → 목록
    const ordered = { schema_version: out.schema_version, run, increment, base_increment: out.base_increment, changed_scenes: [...inc.scenes].sort(cmpStr), inputs: out.inputs, ...Object.fromEntries(Object.entries(out).filter(([k]) => !['schema_version', 'run', 'increment', 'base_increment', 'inputs'].includes(k))) };
    for (const l of summaryLines(ordered)) console.log(`[carry] ${l}`);
    if (ordered.key_changed.length) console.log(`[carry] 키 바뀜: ${ordered.key_changed.map((x) => x.link_id).join(', ')}`);
    if (args.includes('--dry')) { console.log(`[carry] --dry: 쓰지 않음 (${((Date.now() - t0) / 1000).toFixed(1)}초)`); return; }
    await writeJsonAtomic(incPaths(run).carry, ordered);
    console.log(`[carry] → ${relPath(incPaths(run).carry)} (${((Date.now() - t0) / 1000).toFixed(1)}초)`);
    return;
  }
  throw new Error('명령: base-save --run=inc3 [--commit=<커밋>] | base-restore --run=inc3 --commit=<커밋> | base-check --run=inc3 | carry --increment=inc_003 --run=inc3 [--dry]');
};

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((e) => {
    console.error(`[pass3-inc] ${e.message}`);
    process.exitCode = 1;
  });
}
