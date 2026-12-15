import { isDeepStrictEqual as equal } from 'node:util';
import { readJsonIfExists } from '../../scripts/graph/pass2-lib.mjs';
import { articleKeys, catalogOf, checkFormat, graphFile, parseText, validateReferences } from './content.mjs';
import { infoboxRow, readEntry, sceneRulesOf } from './evidence.mjs';

const linkKinds = { relation: 'D', identity: 'B', hook: 'C' };

export function checkerOf(g, articles = []) {
  const catalog = catalogOf(g, articles);
  const rules = sceneRulesOf(g);
  const links = readJsonIfExists(graphFile('pass3', 'merged', 'superseded_links.json'))?.links ?? [];
  const superseded = new Map(links.filter((r) => r.was === 'verified').map((r) => [r.link_id, r]));
  const splits = new Map();
  const live = new Set();
  for (const { link_id, split_from } of g.all('SELECT link_id, split_from FROM relations')) {
    live.add(link_id);
    if (split_from) {
      if (!splits.has(split_from)) splits.set(split_from, []);
      splits.get(split_from).push(link_id);
    }
  }
  return { g, catalog, rules, superseded, live, splits };
}

function replacement(ctx, kind, id) {
  const link = ctx.superseded.get(id);
  return link?.kind === linkKinds[kind] ? link : undefined;
}

function cycleError(id, repeated) {
  return { status: 'error', id, changes: ['cycle'], message: `기록 번호 순환: ${repeated}` };
}

// 여러 경로가 같은 후보로 모일 수 있다. 현재 경로 안에서 다시 만난 번호만 순환이다.
function reviewCandidates(ctx, kind, id, detail) {
  const active = new Set();
  const visited = new Set();
  const candidates = [];
  let cycle;
  function visit(current) {
    if (active.has(current)) cycle = current;
    if (cycle || visited.has(current)) return;
    visited.add(current);
    active.add(current);
    const live = kind === 'relation' ? ctx.live.has(current) : readEntry(ctx.g, { kind, id: current });
    if (live) {
      candidates.push(current);
    } else {
      const link = replacement(ctx, kind, current);
      if (link?.inherited_by) visit(link.inherited_by);
      for (const next of link?.to ?? []) visit(next);
    }
    // 철회된 부모가 DB에서 빠졌어도 후보에서 분할된 자식은 남긴다.
    if (kind === 'relation' && current !== id) {
      for (const child of ctx.splits.get(current) ?? []) visit(child);
    }
    active.delete(current);
  }
  visit(id);
  if (cycle) return cycleError(id, cycle);
  return { ...detail, status: candidates.length ? 'review' : 'error', id, candidates: candidates.sort() };
}

// 번호 하나가 여러 번호로 바뀌기도 한다. 장면 ID와 줄 번호는 그대로 비교한다.
const recordId = String.raw`(?:D[RI]?|CI?|BI?)\d+__[\p{L}\d_.-]+?__\d{3}(?:__s\d+)?`;
const recordList = new RegExp(`${recordId}(?:\\s*[·,/]\\s*${recordId})*`, 'gu');
const explanation = (s) => s?.replace(recordList, '<기록>');

function normalizeCore(core, canonical) {
  const out = { ...core };
  for (const field of ['subject_key', 'target_key']) if (out[field]) out[field] = canonical(out[field]);
  if (out.claimants) out.claimants = out.claimants.map(canonical).sort();
  return out;
}

function differences(before, after, canonical) {
  const a = normalizeCore(before.core, canonical);
  const b = normalizeCore(after.core, canonical);
  const fields = new Set([...Object.keys(a), ...Object.keys(b)]);
  const changes = [...fields].filter((k) => !equal(a[k], b[k]));
  if (!equal(before.locations, after.locations)) changes.push('locations');
  if (!equal(before.scene_rules, after.scene_rules)) changes.push('scene_rules');
  return changes;
}

export function checkEntry(ctx, ref, previous, targets = []) {
  const { g, catalog, rules } = ctx;
  const { kind } = ref;
  const source = ref.scene_id ?? ref.id;
  const same = previous?.kind === kind && (previous.source_id === source || previous.id === source);
  // 글에는 예전 번호가 남아 있어도 지난 검토에서 이어진 번호부터 조회한다.
  const id = same ? previous.id : source;
  let entry = readEntry(g, kind === 'scene' ? ref : { kind, id });
  if (!entry) {
    const seen = new Set([id]);
    let current = id;
    while (same && !entry) {
      const next = replacement(ctx, kind, current)?.inherited_by;
      if (!next) break;
      if (seen.has(next)) return cycleError(id, next);
      seen.add(next);
      current = next;
      entry = readEntry(g, { kind, id: current });
    }
    if (!entry) return reviewCandidates(ctx, kind, id, { changes: ['missing'] });
  }
  const inherited = entry.id !== id;
  entry.source_id = source;
  entry.scene_rules = rules(entry, targets);
  const changes = same ? differences(previous, entry, catalog.canonical) : ['citation'];
  if (!same && entry.scene_rules.length) changes.push('scene_rules');
  if (changes.length) {
    const result = { status: 'review', id, changes };
    if (changes.includes('scene_rules')) result.scene_rules = entry.scene_rules;
    if (inherited) return reviewCandidates(ctx, kind, id, result);
    return { ...result, entry };
  }
  const result = { status: inherited ? 'auto' : 'pass', id, entry };
  if (explanation(previous.rationale) !== explanation(entry.rationale)) result.note = 'rationale';
  return result;
}

export function paragraphEvidenceErrors(kind, entries) {
  const errors = [];
  if (entries.some(({ core }) => core.confidence === '판단 보류')) {
    errors.push('판단 보류 기록은 문단에 쓸 수 없음');
  }
  if (kind === 'interpretation') {
    const scenes = new Set(entries.flatMap((entry) => entry.locations
      .filter(({ role }) => role !== 'alternative').map(({ scene_id }) => scene_id)));
    if (scenes.size < 2) errors.push('해석은 서로 다른 장면 2개 이상 필요');
  }
  return errors;
}

export function checkArticle(ctx, article, previous) {
  const paragraphs = checkFormat(article);
  const { g, catalog } = ctx;
  const [target] = catalog.members(article);
  const sceneTargets = articleKeys(article).map(catalog.sceneKey);
  const snapshot = { version: 1, id: article.id, target: target.key, entries: {} };
  const report = { errors: [], review: [], auto: [], notes: [] };
  const infobox = [];
  const used = new Set();
  if (previous !== undefined) {
    validateReferences(previous);
    if (previous.id !== article.id) throw new Error(`근거 파일 문서 ID 불일치: ${previous.id}`);
    if (catalog.canonical(previous.target) !== target.key) report.review.push({ changes: ['target'] });
  } else {
    report.review.push({ changes: ['new_document'] });
  }

  function inspect(key, ref, targets) {
    used.add(key);
    let result;
    try {
      result = checkEntry(ctx, ref, previous?.entries[key], targets);
    } catch (error) {
      report.errors.push({ key, message: error.message });
      return;
    }
    const { entry, status, note, ...detail } = result;
    if (status === 'error') report.errors.push({ key, ...detail });
    if (status === 'review') report.review.push({ key, ...detail });
    if (status === 'auto') report.auto.push({ key, from: result.id, to: entry.id });
    if (note) report.notes.push({ key, id: entry.id, field: note });
    if (entry) snapshot.entries[key] = entry;
    return entry;
  }

  article.infobox.forEach((ref, i) => {
    const entry = inspect(`infobox.${i + 1}`, ref, sceneTargets);
    // 과거 표시는 글에서만 정한다. 근거 스냅샷과 비교 대상에 넣지 않는다.
    if (entry) infobox.push({ ...infoboxRow(g, entry), past: ref.past === true });
  });
  for (const p of paragraphs) {
    const key = `p${p.number}`;
    const targets = new Set(sceneTargets);
    try {
      for (const t of parseText(p.text, catalog).targets) targets.add(t);
    } catch (error) {
      report.errors.push({ key, message: error.message });
    }
    const entries = p.evidence.map((ref, i) => inspect(`${key}.${i + 1}`, ref, targets));
    if (entries.some((entry) => !entry)) continue;
    for (const message of paragraphEvidenceErrors(p.kind, entries)) report.errors.push({ key, message });
  }
  for (const key of Object.keys(previous?.entries ?? {})) {
    if (!used.has(key)) report.review.push({ key, changes: ['removed'] });
  }
  const complete = !report.errors.length && used.size === Object.keys(snapshot.entries).length;
  if (complete) validateReferences(snapshot);
  return { report, snapshot: complete ? snapshot : null, infobox };
}
