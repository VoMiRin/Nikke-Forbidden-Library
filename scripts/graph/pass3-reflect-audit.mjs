// Pass 3 반영: P3F가 되살린 철회 기록(결정 22)의 Neon 블라인드 감사(설계 6절, 사용자 결정 12-09 밤)
// - 카드·묶음·샤드 형식은 기존 감사(GRAPH_RAG_PASS3_AUDIT.md)와 같다. 묶음은 audit/bundles/P3AF__NNN이라 audit-validate를 그대로 쓴다
// - 감사 키(기대 판정)는 반영된 지금 상태다: reflect/audit_key_revive.json
import fs from 'node:fs';
import path from 'node:path';
import { readJsonIfExists, relPath } from './pass2-lib.mjs';
import { excerptText, loadInputs } from './pass3.mjs';
import { AUDIT_BUNDLE_SCHEMA_VERSION, AUDIT_MAX_CARDS, AUDIT_MAX_SIBLINGS, AUDIT_RADIUS, byScene, claimOf, compareAudit, gpaths, stampValid, stringifyAuditBundle, timelineMap } from './pass3-review.mjs';

const pad = (n, w = 3) => String(n).padStart(w, '0');
const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const live = (st) => st.verdict !== 'RETRACT';

/** P3F가 철회에서 되살린 기록(지금 살아 있는 것) */
export const revivedByP3f = (states) => [...states.values()].filter((st) => live(st) && (st.followups ?? []).some((f) => f.from === 'RETRACT' && f.verdict !== 'RETRACT')).map((st) => st.link_id).sort(cmpStr);

const keyPath = (reflectRoot) => path.join(reflectRoot, 'audit_key_revive.json');

export const buildReviveAudit = async ({ run, res, reflectRoot }) => {
  const G = gpaths(run);
  const { states, ctx } = res;
  const { timeline } = loadInputs();
  const ids = revivedByP3f(states);
  if (!ids.length) throw new Error('P3F가 되살린 기록이 없다');
  const old = readJsonIfExists(keyPath(reflectRoot));
  if (old) throw new Error(`감사 키가 이미 있다: ${relPath(keyPath(reflectRoot))}(다시 만들려면 지우고)`);
  const whenOf = (rec) => Math.min(...(rec.supporting_evidence ?? []).map((e) => timeline.get(e.scene_id)?.history_order ?? Infinity), Infinity);
  const byPair = new Map();
  for (const st of states.values()) if (live(st) && st.kind === 'D') { const k = st.record.pair_key; if (!byPair.has(k)) byPair.set(k, []); byPair.get(k).push(st); }
  const siblingsOf = (st) => {
    const rec = st.record;
    const prev = new Set(rec.prev_link_ids ?? []);
    const t = whenOf(rec);
    const dist = (x) => { const w = whenOf(x); return Number.isFinite(w) && Number.isFinite(t) ? Math.abs(w - t) : Infinity; };
    return (byPair.get(rec.pair_key) ?? [])
      .filter((x) => x.link_id !== st.link_id && !prev.has(x.link_id) && x.record.relation_type === rec.relation_type && x.record.context_scope === rec.context_scope)
      .sort((x, y) => dist(x.record) - dist(y.record) || cmpStr(x.link_id, y.link_id))
      .slice(0, AUDIT_MAX_SIBLINGS)
      .sort((x, y) => whenOf(x.record) - whenOf(y.record) || cmpStr(x.link_id, y.link_id))
      .map((x) => x.record);
  };
  const prevOf = (rec) => (rec.prev_link_ids ?? []).map((p) => states.get(p)?.record).filter(Boolean);
  // 카드 순서는 기록 ID로 정하지 않고 섞는다(블라인드: 같은 이야기 기록이 몰리지 않게)
  const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return h; };
  const order = [...ids].sort((a, b) => hash(`p3af|${a}`) - hash(`p3af|${b}`));
  const cards = order.map((id, i) => {
    const st = states.get(id);
    if (st.kind !== 'D') throw new Error(`${id}: D가 아닌 되살림은 아직 다루지 않는다`);
    const audit_id = `AF_${pad(i + 1, 4)}`;
    return { audit_id, link_id: id, st, card: { audit_id, kind: 'D', claim: claimOf('D', st.record, prevOf(st.record), siblingsOf(st)) } };
  });
  // P3F 묶음의 allowed_refs를 모은다(그 기록을 마지막으로 다룬 묶음)
  const fuBundle = (bid) => readJsonIfExists(path.join(reflectRoot, 'followup', 'bundles', `${bid}.json`));
  fs.mkdirSync(G.auditBundles, { recursive: true });
  const key = { schema_version: 'pass3-audit-key-0.1.0', layer: 'reflect_revive', run, entries: [], bundles: [] };
  const nB = Math.ceil(cards.length / AUDIT_MAX_CARDS);
  const per = Math.ceil(cards.length / nB);
  for (let i = 0; i < cards.length; i += per) {
    const part = cards.slice(i, i + per);
    const bundleId = `P3AF__${pad(key.bundles.length + 1)}`;
    const ranges = [];
    const allowed = new Map();
    const tl = {};
    for (const c of part) {
      const cl = c.card.claim;
      for (const e of [...(cl.cited ?? []), ...(cl.contradicting ?? []), ...(cl.anchor?.evidence ?? []), ...(cl.previous_states ?? []).flatMap((p) => p.cited), ...(cl.same_pair_states ?? []).flatMap((p) => p.cited)]) {
        ranges.push([e.scene_id, e.line_start, e.line_end]);
        const t = timeline.get(e.scene_id)?.history_order;
        if (t != null) tl[e.scene_id] = t;
      }
      const fus = (c.st.followups ?? []).map((f) => f.bundle_id).filter(Boolean);
      for (const bid of fus) for (const a of fuBundle(bid)?.allowed_refs ?? []) if (!allowed.has(a.key)) allowed.set(a.key, a.name);
    }
    const bundle = { schema_version: AUDIT_BUNDLE_SCHEMA_VERSION, bundle_id: bundleId, run, group: 0, cards: part.map((c) => c.card), allowed_refs: [...allowed].map(([k, name]) => ({ key: k, name })).sort((x, y) => cmpStr(x.key, y.key)), timeline: tl };
    const excerpt = excerptText(ctx.store, timelineMap(tl), byScene(ranges, ctx.store), AUDIT_RADIUS, 0);
    const jsonPath = path.join(G.auditBundles, `${bundleId}.json`);
    const txtPath = path.join(G.auditBundles, `${bundleId}.excerpts.txt`);
    fs.writeFileSync(jsonPath, stringifyAuditBundle(bundle));
    fs.writeFileSync(txtPath, excerpt);
    key.bundles.push({ bundle_id: bundleId, cards: part.length, input: relPath(jsonPath), excerpts: relPath(txtPath), output: relPath(path.join(G.auditShards, `${bundleId}.json`)), input_chars: fs.statSync(jsonPath).size, excerpt_chars: excerpt.length });
    for (const c of part) key.entries.push({ audit_id: c.audit_id, link_id: c.link_id, kind: 'D', audit_bundle: bundleId, stratum: 'revive', expected: { verdict: c.st.verdict, evidence_tier: c.st.evidence_tier ?? null, confidence: c.st.record.confidence ?? null, by: 'p3f' } });
  }
  key.generated_at = new Date().toISOString();
  fs.writeFileSync(keyPath(reflectRoot), `${JSON.stringify(key, null, 1)}\n`);
  return key;
};

export const reviveAuditStatus = ({ run, reflectRoot }) => {
  const G = gpaths(run);
  const key = readJsonIfExists(keyPath(reflectRoot));
  if (!key) throw new Error('감사 입력이 없다(revive-audit-input)');
  return key.bundles.map((b) => {
    const done = stampValid(G.auditStamps, G.auditBundles, G.auditShards, b.bundle_id);
    const tag = done ? 'done' : fs.existsSync(path.join(G.auditShards, `${b.bundle_id}.json`)) ? 'fail' : 'new';
    return { tag, bundle_id: b.bundle_id };
  });
};

export const reviveAuditCheck = ({ run, reflectRoot }) => {
  const G = gpaths(run);
  const key = readJsonIfExists(keyPath(reflectRoot));
  if (!key) throw new Error('감사 입력이 없다(revive-audit-input)');
  const notDone = key.bundles.map((b) => b.bundle_id).filter((b) => !stampValid(G.auditStamps, G.auditBundles, G.auditShards, b));
  if (notDone.length) return { status: 'incomplete', notDone };
  const neon = new Map();
  for (const b of key.bundles) for (const it of JSON.parse(fs.readFileSync(path.join(G.auditShards, `${b.bundle_id}.json`), 'utf8')).items) neon.set(it.audit_id, it);
  const rows = key.entries.map((e) => {
    const n = neon.get(e.audit_id);
    return { ...e, neon: n, cmp: compareAudit(e.expected, n) };
  });
  const dis = rows.filter((r) => r.cmp.disagree);
  const out = path.join(reflectRoot, 'audit_revive_disagreements.json');
  fs.writeFileSync(out, `${JSON.stringify({ run, audited: rows.length, disagreements: dis.map((r) => ({ audit_id: r.audit_id, link_id: r.link_id, disagreement: r.cmp.disagree, expected: r.expected, neon: r.neon })) }, null, 1)}\n`);
  return { status: 'done', audited: rows.length, disagreements: dis, out };
};
