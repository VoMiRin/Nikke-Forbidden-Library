// Pass 3 반영: 확정본 쓰기(설계 8절, `reflect write`)
// - 입력은 pipeline 결과(states)와 Pass 2 병합본. Pass 2 파일은 읽기만 한다(원칙 3)
// - 데이터 파일에는 시각을 넣지 않는다(같은 입력 → 같은 바이트, 원칙 1). 시각·해시는 manifest.json에만
// - 근거가 바뀐 기록의 파생 칸(evidence_scenes·timeline_info·release_order 등)은 Pass 2 함수로 다시 계산한다.
//   다시 계산이 Pass 2 원 기록에서 원래 값과 같게 나오는지 전수 대조하고, 다르면 멈춘다
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { GRAPH_DATA_DIR } from './lib.mjs';
import { compareRelease, loadReleaseDates, readJsonIfExists, relPath } from './pass2-lib.mjs';
import { enrichLink } from './pass2-b.mjs';
import { annotateLinks } from './pass2-c.mjs';
import { evidenceScenesOf } from './pass2-d.mjs';

export const MERGED_SCHEMA_VERSION = 'pass3-merged-0.1.0';
export const PASS2_FILES = {
  D: { path: path.join(GRAPH_DATA_DIR, 'pass2', 'd', 'merged', 'D_relations.json'), list: 'relations', out: 'verified_D_relations.json' },
  C: { path: path.join(GRAPH_DATA_DIR, 'pass2', 'c', 'merged', 'C_candidates.json'), list: 'links', out: 'verified_C_links.json' },
  B: { path: path.join(GRAPH_DATA_DIR, 'pass2', 'merged', 'B_candidates_a2.json'), list: 'links', out: 'verified_B_identities.json' },
};
export const mergedDirOf = (run) => (run === 'main' ? path.join(GRAPH_DATA_DIR, 'pass3', 'merged') : path.join(GRAPH_DATA_DIR, 'pass3', run, 'merged'));

const J = (x) => JSON.stringify(x);
const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');
const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const rangeOf = (e) => ({ scene_id: e.scene_id, line_start: e.line_start, line_end: e.line_end });

/** 설계 U1: Pass 3 밖(그대로 넘기고 unvalidated로 표시) */
export const outOfScope = (kind, r) => (kind === 'C' && r.verdict === '다른 대상') || (kind === 'B' && r.verdict === '군중·엑스트라');
/** Pass 3이 다룬 마지막 증분(확정본 db5b760f = inc_002까지). 그 뒤 증분 묶음(BI·CI·DI n>이 값)에서 새로 생긴 기록은 Pass 3 증분 전까지 unvalidated(12-11 사용자) */
export const PASS3_BASE_INCREMENT_NO = 2;
export const incrementPending = (r) => { const m = /^(?:BI|CI|DI)(\d+)__/.exec(r.link_id ?? ''); return Boolean(m) && Number(m[1]) > PASS3_BASE_INCREMENT_NO; };

// ---------------------------------------------------------------------------
// 파생 칸 다시 계산(Pass 2 병합기와 같은 식)

const memoSceneOf = (id) => id.replace(/__rln_\d+$/, '');

export const makeDerivers = ({ store, timeline, releaseDates, bundleOf }) => ({
  // pass2-d mergeD: 근거 장면 = 근거·anchor 장면 ∪ 메모 장면, 연표 = 메모 장면 ∪ anchor 장면, 공개일 = 메모 장면의 이야기
  D: (rec) => {
    const memoScenes = [...new Set((rec.memo_ids ?? []).map(memoSceneOf))];
    const timelineInfo = [...new Set([...memoScenes, ...(rec.anchor?.scene_id ? [rec.anchor.scene_id] : [])])].map((sid) => ({ scene_id: sid, ...(timeline.get(sid) ?? {}) })).filter((x) => x.history_order !== undefined);
    const titles = [...new Set(memoScenes.map((sid) => store.meta(sid)?.title_id).filter(Boolean))];
    return { evidence_scenes: [...new Set([...evidenceScenesOf(rec), ...memoScenes])].sort(cmpStr), timeline_info: timelineInfo, release_dates: Object.fromEntries(titles.map((t) => [t, releaseDates.get(t)?.release_date ?? null])) };
  },
  // pass2-c annotateLinks. overlapping_items(lines 끝과 겹치는 Pass 1 항목)는 끝점이 그대로일 때만 원 값을 잇는다
  C: (rec, orig) => {
    const [a] = annotateLinks({ links: [rec], store, releaseDates, overlapIndex: new Map() });
    const linesEnds = (r) => J(['subject', 'target'].map((s) => (r[s][0].ref === 'lines' ? rangeOf(r[s][0]) : null)));
    if (linesEnds(rec) !== linesEnds(orig)) throw new Error(`${rec.link_id}: lines 끝점이 바뀌어 overlapping_items를 다시 계산해야 한다(Pass 1 색인 필요)`);
    return { evidence_scenes: a.evidence_scenes, release_order: a.release_order, overlapping_items: orig.overlapping_items };
  },
  // pass2-b enrichLink(묶음의 판정 단위 줄이 필요하다)
  B: (rec) => {
    const e = enrichLink(rec, bundleOf(rec.bundle_id), { store, releaseDates });
    return { evidence_scenes: e.evidence_scenes, release_order: e.release_order };
  },
});

export const DERIVED_KEYS = { D: ['evidence_scenes', 'timeline_info', 'release_dates'], C: ['evidence_scenes', 'release_order', 'overlapping_items'], B: ['evidence_scenes', 'release_order'] };

/** 다시 계산이 Pass 2 원 기록에서 원래 값을 그대로 내는지(전수) */
export const verifyDerivers = (pass2, derive) => {
  const bad = [];
  for (const kind of ['D', 'C', 'B']) for (const r of pass2[kind]) {
    let d;
    try { d = derive[kind](r, r); } catch (e) { bad.push({ kind, link_id: r.link_id, key: 'error', msg: e.message }); continue; }
    for (const k of DERIVED_KEYS[kind]) if (J(d[k]) !== J(r[k])) bad.push({ kind, link_id: r.link_id, key: k });
  }
  return bad;
};

// ---------------------------------------------------------------------------
// 확정본 만들기

const statusOf = (st) => st.status;

export const buildMerged = ({ states, pass2, derive }) => {
  const out = { D: [], C: [], B: [] };
  const counts = { D: {}, C: {}, B: {} };
  const inc = (kind, k) => { counts[kind][k] = (counts[kind][k] ?? 0) + 1; };
  const splitsOf = new Map();
  for (const st of states.values()) if (st.split_from) { if (!splitsOf.has(st.split_from)) splitsOf.set(st.split_from, []); splitsOf.get(st.split_from).push(st); }
  for (const v of splitsOf.values()) v.sort((a, b) => cmpStr(a.link_id, b.link_id));
  const retracted = [];
  const upgrades = [];
  const alternatives = [];
  let rederived = 0;
  const seen = new Set();
  const emit = (kind, st, orig) => {
    seen.add(st.link_id);
    if (st.verdict === 'UNDECIDED') throw new Error(`${st.link_id}: 판단 불가가 남아 있다`);
    if (st.verdict === 'RETRACT') {
      retracted.push({ link_id: st.link_id, kind, layer: st.layer, source: st.source, codes: [...new Set((st.issues ?? []).map((i) => i.code))].sort(cmpStr), issues: st.issues ?? [], history: st.history ?? [], record: st.record });
      inc(kind, 'retracted');
      return;
    }
    const rec = st.record;
    if (rec.link_id !== st.link_id) throw new Error(`${st.link_id}: 기록 안 link_id가 다르다(${rec.link_id})`);
    let derived = {};
    const sameInputs = J({ ...rec, ...Object.fromEntries(DERIVED_KEYS[kind].map((k) => [k, null])) }) === J({ ...orig, ...Object.fromEntries(DERIVED_KEYS[kind].map((k) => [k, null])), link_id: rec.link_id });
    if (!sameInputs) { derived = derive[kind](rec, orig); rederived += 1; }
    const semantic = st.semantic_validated ?? st.status !== 'split_pending';
    out[kind].push({ ...rec, ...derived, pass3_status: statusOf(st), pass3_source: st.source, evidence_tier: st.evidence_tier ?? null, semantic_validated: semantic, ...(st.split_from ? { pass3_split_from: st.split_from } : {}) });
    inc(kind, statusOf(st));
    if (st.upgrade_flags?.length) upgrades.push({ link_id: st.link_id, kind, layer: st.layer, flags: st.upgrade_flags });
    if (st.alternative_candidates?.length) alternatives.push({ link_id: st.link_id, kind, layer: st.layer, source: st.source, candidates: st.alternative_candidates });
  };
  for (const kind of ['D', 'C', 'B']) for (const orig of pass2[kind]) {
    const st = states.get(orig.link_id);
    if (!st) {
      const pending = incrementPending(orig);
      if (!outOfScope(kind, orig) && !pending) throw new Error(`${orig.link_id}: 반영 상태에 없는데 Pass 3 밖 기록도, Pass 3 뒤 증분 기록도 아니다`);
      out[kind].push({ ...orig, pass3_status: 'unvalidated', pass3_source: pending ? 'increment_pending' : 'U1', evidence_tier: null, semantic_validated: false });
      inc(kind, pending ? 'unvalidated_increment' : 'unvalidated');
      continue;
    }
    if (st.kind !== kind) throw new Error(`${orig.link_id}: 종류가 다르다(${st.kind})`);
    emit(kind, st, orig);
    for (const sp of splitsOf.get(orig.link_id) ?? []) emit(kind, sp, orig);
  }
  const missing = [...states.keys()].filter((id) => !seen.has(id));
  if (missing.length) throw new Error(`Pass 2 원 기록 자리를 찾지 못한 기록 ${missing.length}: ${missing.slice(0, 5).join(', ')}`);
  return { out, counts, retracted, upgrades, alternatives, rederived };
};

// ---------------------------------------------------------------------------
// 쓰기 전 관문

/** 되살림 감사(결정 22): 끝났고, 갈린 기록마다 해결 기록이 있어야 한다 */
export const reviveAuditGate = ({ run, reflectRoot, reviveAuditCheck }) => {
  const keyPath = path.join(reflectRoot, 'audit_key_revive.json');
  if (!fs.existsSync(keyPath)) return { ok: false, msg: '되살림 감사 입력이 없다(revive-audit-input)' };
  const r = reviveAuditCheck({ run, reflectRoot });
  if (r.status === 'incomplete') return { ok: false, msg: `되살림 감사가 끝나지 않았다: ${r.notDone.join(', ')}` };
  const resolved = readJsonIfExists(path.join(reflectRoot, 'audit_revive_resolved.json'));
  const done = new Set((resolved?.resolved ?? []).map((x) => x.link_id));
  const open = r.disagreements.filter((x) => !done.has(x.link_id)).map((x) => x.link_id);
  if (open.length) return { ok: false, msg: `되살림 감사 갈림 ${open.length}건이 아직 판정되지 않았다(audit_revive_resolved.json): ${open.join(', ')}` };
  return { ok: true, msg: `되살림 감사 ${r.audited}장, 갈림 ${r.disagreements.length}건 모두 판정됨` };
};

// ---------------------------------------------------------------------------
// 저장(폴더 통째로 바꿔 끼우기)

export const writeMergedDir = ({ dir, files }) => {
  const parent = path.dirname(dir);
  fs.mkdirSync(parent, { recursive: true });
  const tmp = path.join(parent, `.${path.basename(dir)}.${process.pid}.${Date.now()}.tmp`);
  fs.mkdirSync(tmp);
  try {
    for (const [name, text] of Object.entries(files)) fs.writeFileSync(path.join(tmp, name), text);
    const old = `${tmp}.old`;
    if (fs.existsSync(dir)) fs.renameSync(dir, old);
    fs.renameSync(tmp, dir);
    if (fs.existsSync(old)) fs.rmSync(old, { recursive: true });
  } catch (e) {
    if (fs.existsSync(tmp)) fs.rmSync(tmp, { recursive: true });
    throw e;
  }
};

export const jsonText = (x) => `${JSON.stringify(x, null, 2)}\n`;

export const mergedFiles = ({ run, merged, pass2Docs, report }) => {
  const files = {};
  for (const kind of ['D', 'C', 'B']) {
    const P = PASS2_FILES[kind];
    const doc = pass2Docs[kind];
    files[P.out] = jsonText({ schema_version: MERGED_SCHEMA_VERSION, kind: doc.kind, run, source: { pass2: relPath(P.path), pass2_generated_at: doc.generated_at, pass2_sha256: doc.sha256 }, counts: merged.counts[kind], [P.list]: merged.out[kind] });
  }
  files['retracted_links.json'] = jsonText({ schema_version: MERGED_SCHEMA_VERSION, kind: 'retracted', run, count: merged.retracted.length, links: merged.retracted });
  files['upgrade_candidates.json'] = jsonText({ schema_version: MERGED_SCHEMA_VERSION, kind: 'upgrade_candidates', run, note: '살아 있는 기록의 upgrade_flags 합집합(by = 낸 층). 원 값보다 올리기는 덮어쓰기로만(설계 원칙 5)', count: merged.upgrades.length, links: merged.upgrades });
  files['alternative_candidates.json'] = jsonText({ schema_version: MERGED_SCHEMA_VERSION, kind: 'alternative_candidates', run, note: '맨 위 층의 대안 후보(Pass 4 참고용)', count: merged.alternatives.length, links: merged.alternatives });
  files['reflect_report.md'] = report;
  return files;
};

export const writeSummaryLines = (merged) => {
  const fmt = (m) => Object.entries(m).sort(([a], [b]) => cmpStr(a, b)).map(([k, v]) => `${k} ${v}`).join(' · ');
  return [
    ...['D', 'C', 'B'].map((k) => `- ${k} ${merged.out[k].length}건: ${fmt(merged.counts[k])}`),
    `- 철회 ${merged.retracted.length} · 상향 후보 ${merged.upgrades.length} · 대안 후보 ${merged.alternatives.length} · 파생 칸 다시 계산 ${merged.rederived}`,
  ];
};

export const loadPass2 = () => {
  const docs = {};
  for (const [kind, P] of Object.entries(PASS2_FILES)) {
    const text = fs.readFileSync(P.path, 'utf8');
    const doc = JSON.parse(text);
    docs[kind] = { kind: doc.kind, generated_at: doc.generated_at, sha256: sha256(text), records: doc[P.list] };
  }
  return docs;
};

export const bundleLoader = () => {
  const dirs = [path.join(GRAPH_DATA_DIR, 'pass2', 'bundles'), path.join(GRAPH_DATA_DIR, 'pass2', 'rejudge', 'bundles')];
  const cache = new Map();
  return (id) => {
    if (cache.has(id)) return cache.get(id);
    const hits = dirs.map((d) => path.join(d, `${id}.json`)).filter((p) => fs.existsSync(p));
    if (hits.length !== 1) throw new Error(`B 묶음 ${id}: ${hits.length ? '두 곳에 있다' : '없다'}`);
    const b = JSON.parse(fs.readFileSync(hits[0], 'utf8'));
    cache.set(id, b);
    return b;
  };
};

export { compareRelease, loadReleaseDates };
