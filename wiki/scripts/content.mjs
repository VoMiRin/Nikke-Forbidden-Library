import Ajv from 'ajv';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GRAPH_DATA_DIR } from '../../scripts/graph/lib.mjs';
import { canonStoredKey, makeCanon } from '../../scripts/graph/pass2-d.mjs';
import { loadRegistry } from '../../scripts/graph/pass2-lib.mjs';
import { storyCatalog } from './stories.mjs';

export const contentDir = fileURLToPath(new URL('../content/', import.meta.url));
export const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
export const graphFile = (...parts) => path.join(GRAPH_DATA_DIR, ...parts);

const ajv = new Ajv({ allErrors: true });
function validator(name) {
  const validate = ajv.compile(readJson(path.join(contentDir, 'schemas', `${name}.schema.json`)));
  return (doc) => {
    if (!validate(doc)) throw new Error(ajv.errorsText(validate.errors, { dataVar: name }));
  };
}

const validateArticle = validator('article');
export const validateReferences = validator('references');
export const allowsInterpretation = title => /(성격|관계)$/.test(title.trimEnd());
export const articleKeys = ({ target, covers = [] }) => [target, ...covers];

export function storyAddressError({ target, slug }) {
  if (target?.startsWith('title:') && target.slice(6) !== slug) {
    return `이야기 주소는 타이틀 ID와 같아야 함: ${target.slice(6)}`;
  }
}

export function checkFormat(article) {
  validateArticle(article);
  const error = storyAddressError(article);
  if (error) throw new Error(error);
  if (article.covers?.includes(article.target)) throw new Error(`대상 중복: ${article.target}`);
  const records = new Set();
  for (const { kind, id } of article.infobox) {
    if (records.has(kind + ':' + id)) throw new Error(`정보표 기록 중복: ${id}`);
    records.add(kind + ':' + id);
  }
  const numbers = new Set();
  const paragraphs = [];
  function visit(section, inherited = false) {
    const allowInterpretation = inherited || allowsInterpretation(section.title);
    for (const p of section.paragraphs ?? []) {
      if (numbers.has(p.number)) throw new Error(`문단 번호 중복: ${p.number}`);
      numbers.add(p.number);
      if (p.kind === 'interpretation' && !allowInterpretation) {
        throw new Error(`${p.number}문단: 해석은 제목이 성격·관계로 끝나는 절과 그 하위 절에서만 쓴다`);
      }
      paragraphs.push(p);
    }
    for (const child of section.subsections ?? []) visit(child, allowInterpretation);
  }
  for (const section of article.sections) visit(section);
  return paragraphs;
}

// Pass 4에서 장면 규칙은 늦은 병합 전 키에 적용된다.
function targetResolver() {
  const data = (name) => readJson(graphFile('pass2', name + '.json'));
  const userMerges = data('user_entity_merges');
  const canon = makeCanon({ registry: loadRegistry(), official: data('entities'), terms: data('terms').terms, userMerges });
  const late = new Map((userMerges.late_id_merges ?? []).map(({ from, to }) => ['entity:' + from, 'entity:' + to]));
  const sceneKey = (key) => key.startsWith('title:') ? key : canonStoredKey(key, null, { canon });
  function canonical(key) {
    let resolved = sceneKey(key);
    const seen = new Set();
    while (late.has(resolved)) {
      if (seen.has(resolved)) throw new Error(`대상 병합 순환: ${key}`);
      seen.add(resolved);
      resolved = sceneKey(late.get(resolved));
    }
    return resolved;
  }
  return { sceneKey, canonical };
}

export function catalogOf(g, articles = []) {
  const { sceneKey, canonical } = targetResolver();
  const targets = new Map();
  const candidates = new Map();
  for (const { node_key, name, entity_type } of g.all('SELECT node_key, name, entity_type FROM nodes')) {
    targets.set(node_key, { key: node_key, name, category: entity_type, aliases: [] });
  }
  for (const { node_key, name } of g.all(`SELECT DISTINCT n.node_key, n.name FROM names n JOIN nodes USING(node_key)
      WHERE scope = 'global' AND scope_title = '' AND name_kind IN ('canonical','label','merged_label')
      ORDER BY n.name, n.node_key`)) {
    const target = targets.get(node_key);
    if (target.name !== name) target.aliases.push(name);
    if (!candidates.has(name)) candidates.set(name, []);
    candidates.get(name).push(node_key);
  }
  const stories = storyCatalog(g, candidates);
  // 분류를 생략하면 그래프의 공개 이름과 별칭을 먼저 찾는다.
  const nameCandidates = name => candidates.get(name) ?? stories.byName.get(name) ?? [];
  const hasId = key => targets.has(key) || stories.targets.has(key);
  function resolve(key) {
    const target = key.startsWith('title:') ? stories.targets.get(key) : targets.get(canonical(key));
    if (!target) throw new Error(`없는 대상 ID: ${key}`);
    return target;
  }
  // 원래 ID가 달라도 병합 후 같은 대상이면 한 번만 등록한다.
  function members(article, { available = false, report } = {}) {
    const found = new Set();
    for (const [i, key] of articleKeys(article).entries()) {
      if (!key && report) continue; // 빈 머리 항목은 들여오기에서 줄 번호와 함께 알린다.
      try {
        const target = resolve(key);
        if (found.has(target)) throw new Error(`대상 중복: ${key} (${target.key})`);
        if (available && target.slug) throw new Error(`대상 중복: ${key} (${target.slug})`);
        found.add(target);
      } catch (error) {
        if (!report) throw error;
        report(i ? 'covers' : 'target', error.message);
      }
    }
    return [...found];
  }
  const ids = new Set();
  function register(article) {
    checkFormat(article);
    const owners = members(article, { available: true });
    if (ids.has(article.id)) throw new Error(`문서 ID 중복: ${article.id}`);
    // 모든 ID를 확인한 후에만 주소를 지정한다. 실패한 글은 다른 글의 등록을 막지 않는다.
    ids.add(article.id);
    for (const target of owners) target.slug = article.slug;
  }
  for (const article of articles) register(article);
  return { canonical, sceneKey, resolve, candidates, stories, nameCandidates, hasId, members, register };
}

// 대표 대상은 들여올 때만 쓴다. 검색 후보와 이미 저장한 링크는 바꾸지 않는다.
export function readNames(dir, catalog) {
  const file = path.join(dir, 'names.json');
  const preferred = new Map();
  const errors = [];
  if (!fs.existsSync(file)) return { preferred, errors };
  let table;
  try {
    table = readJson(file);
  } catch (error) {
    return { preferred, errors: [error.message] };
  }
  if (!table || typeof table !== 'object' || Array.isArray(table)) {
    return { preferred, errors: ['이름을 대상 ID에 연결하는 JSON 객체가 필요합니다.'] };
  }
  for (const [name, id] of Object.entries(table)) {
    const ids = catalog.nameCandidates(name);
    if (typeof id !== 'string' || !id.trim()) errors.push(`[[${name}]] 대상 ID는 빈칸이 아닌 문자열이어야 합니다.`);
    else if (!catalog.hasId(id)) errors.push(`[[${name}]] 없는 대상 ID: ${id}`);
    else if (!ids.includes(id)) errors.push(`[[${name}]] ${id}는 이 이름의 후보가 아님 · 후보: ${ids.join(', ') || '없음'}`);
    else if (ids.length > 1) preferred.set(name, id);
  }
  return { preferred, errors };
}

// 링크 안의 \, [, ], |는 \로 이스케이프한다. #은 대상 ID의 일부다.
const escaped = (text, i) => text[i] === '\\' && /[\\[\]|]/.test(text[i + 1] ?? '');

// [[이름]]과 [[이름|글자]]는 md를 들여올 때만 허용한다.
export function readLink(text, start, shorthand = false) {
  let key;
  let value = '';
  for (let i = start + 2; i < text.length; i++) {
    if (escaped(text, i)) value += text[++i];
    else if (text.startsWith(']]', i)) {
      if (!value.trim() || (!key && !shorthand)) break;
      return { key, label: value, end: i + 2 };
    } else if (text[i] === '|' && !key && value.trim()) {
      key = value;
      value = '';
    } else if ('[]|'.includes(text[i])) throw new Error('링크 안의 ' + text[i] + ' 앞에 \\ 필요');
    else value += text[i];
  }
  throw new Error('링크 형식 오류: [[대상 ID|보이는 글자]]');
}

// 문서가 없는 링크도 검사용 대상 키는 남기고, 표시용으로는 글자만 돌려준다.
export function parseText(text, catalog) {
  const parts = [];
  const targets = new Set();
  let plain = '';
  let i = 0;
  while (i < text.length) {
    if (!text.startsWith('[[', i)) {
      if (escaped(text, i)) i++;
      plain += text[i++];
      continue;
    }
    const { key, label, end } = readLink(text, i);
    i = end;
    const target = catalog.resolve(key);
    targets.add(catalog.sceneKey(key));
    if (!target.slug) {
      plain += label;
      continue;
    }
    if (plain) parts.push({ text: plain });
    plain = '';
    parts.push({ text: label, slug: target.slug });
  }
  if (plain) parts.push({ text: plain });
  return { parts, targets };
}
