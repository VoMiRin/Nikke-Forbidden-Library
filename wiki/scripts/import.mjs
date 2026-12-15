import fs from 'node:fs';
import path from 'node:path';
import { openGraph } from '../../scripts/graph/kg-core.mjs';
import { DB_NAME, KG_DIR, sortedJson } from '../../scripts/graph/kg-lib.mjs';
import { writeJsonAtomic } from '../../scripts/graph/lib.mjs';
import { paragraphEvidenceErrors } from './check.mjs';
import {
  allowsInterpretation, catalogOf, checkFormat, contentDir, readJson, readLink, readNames, storyAddressError,
} from './content.mjs';
import { readEntry } from './evidence.mjs';
import { articleFiles, registerArticles } from './references.mjs';
import { CATEGORIES } from './stories.mjs';

const slugPattern = /^[가-힣A-Za-z0-9_-]+$/;

function resolveLink(catalog, { key, label }) {
  const name = key ?? label;
  const qualified = catalog.stories.byQualifiedName.get(name);
  const ids = qualified ?? catalog.nameCandidates(name);
  let id;
  // 명시한 ID는 병합 전 ID와 오타까지 기존 대상 검사에 맡긴다.
  if (key && (catalog.hasId(key) || (!ids.length && key.includes(':')))) id = key;
  else if (ids.length === 1) id = ids[0];
  else if (!qualified) id = catalog.preferred.get(name);
  if (id) {
    const target = catalog.resolve(id);
    return { id, shown: qualified && !key ? target.name : label };
  }
  const similar = ids.length ? ids : [...catalog.candidates, ...catalog.stories.byQualifiedName]
    .filter(([candidate]) => candidate.includes(name) || name.includes(candidate))
    .slice(0, 5).flatMap(([, keys]) => keys);
  const choices = [...new Set(similar)].map(key => {
    const { name, category } = catalog.resolve(key);
    return key.startsWith('title:') ? `${CATEGORIES[category]}/${name} (${key})` : `${name} (${key})`;
  });
  throw new Error(`[[${name}]] ${ids.length ? '대상이 여럿임' : '공개 이름 없음'} · 후보: ${choices.join(', ') || '없음'}`);
}

function expandLinks(text, catalog, error) {
  let result = '';
  for (let i = 0; i < text.length;) {
    if (text[i] === '\\') {
      result += text.slice(i, i + 2);
      i += 2;
    } else if (text.startsWith('[[', i)) {
      try {
        const link = readLink(text, i, true);
        const { id, shown } = resolveLink(catalog, link);
        const escape = value => value.replace(/[\\[\]|]/g, '\\$&');
        result += `[[${escape(id)}|${escape(shown)}]]`;
        i = link.end;
      } catch (failure) {
        error(failure.message);
        i += 2; // 같은 줄의 다음 링크도 검사한다.
      }
    } else result += text[i++];
  }
  return result;
}

function reference(g, token) {
  const range = token.match(/^(.+?)\s+L(\d+)(?:-(\d+))?$/);
  if (range) {
    const [, scene_id, from, to = from] = range;
    return { kind: 'scene', scene_id, ranges: [[Number(from), Number(to)]] };
  }
  if (/\s+L/.test(token)) throw new Error(`장면 줄 범위 오류: ${token}`);
  const rows = g.all(`SELECT 'scene' AS kind FROM scenes WHERE scene_id = ?
    UNION ALL SELECT 'relation' FROM relations WHERE link_id = ?
    UNION ALL SELECT 'identity' FROM identities WHERE link_id = ?
    UNION ALL SELECT 'hook' FROM hooks WHERE link_id = ?
    UNION ALL SELECT 'open_hook' FROM open_hooks WHERE item_id = ?`, token, token, token, token, token);
  if (rows.length !== 1) throw new Error(`${rows.length ? '종류가 여럿인' : '없는'} 장면 또는 기록: ${token}`);
  const { kind } = rows[0];
  return kind === 'scene' ? { kind, scene_id: token } : { kind, id: token };
}

function evidenceList(g, raw, error) {
  const seen = new Set();
  const evidence = [];
  const entries = [];
  for (const token of raw.split(';').map(value => value.trim())) {
    try {
      if (!token) throw new Error('빈 근거');
      const ref = reference(g, token);
      const key = sortedJson(ref);
      if (seen.has(key)) throw new Error(`근거 중복: ${token}`);
      seen.add(key);
      entries.push(readEntry(g, ref));
      evidence.push(ref);
    } catch (failure) {
      error(failure.message);
    }
  }
  return { evidence, entries };
}

// 먼저 본문과 근거가 모두 같은 짝을 고정한다. 나머지는 근거가 같은 짝을 우선하되,
// 같은 장면을 여럿 인용한 경우 앞 문단의 짝을 옮겨서라도 최대한 많은 번호를 지킨다.
export function assignNumbers(paragraphs, previous, lastNumber = 0) {
  const signature = p => sortedJson(p.evidence.map(sortedJson).sort());
  const old = previous.map(p => ({ ...p, signature: signature(p) }));
  const available = new Set(old);
  const unmatched = [];
  for (const p of paragraphs) {
    const key = signature(p);
    const exact = old.find(o => available.has(o) && o.text === p.text && o.signature === key);
    if (exact) {
      p.number = exact.number;
      available.delete(exact);
    } else unmatched.push({ p, key });
  }
  for (const item of unmatched) {
    item.candidates = [...available].filter(o => o.signature === item.key || o.text === item.p.text)
      .sort((a, b) => Number(b.signature === item.key) - Number(a.signature === item.key));
  }
  const assigned = new Map();
  function match(item, visited) {
    // 근거가 같은 문단이 반복되면 비어 있는 번호를 먼저 써서 순서를 뒤집지 않는다.
    const free = item.candidates.find(o => !assigned.has(o));
    if (free) {
      assigned.set(free, item);
      return true;
    }
    for (const o of item.candidates) {
      if (visited.has(o)) continue;
      visited.add(o);
      if (match(assigned.get(o), visited)) {
        assigned.set(o, item);
        return true;
      }
    }
    return false;
  }
  for (const item of unmatched) match(item, new Set());
  for (const [o, item] of assigned) item.p.number = o.number;
  let next = Math.max(lastNumber, ...old.map(o => o.number));
  for (const p of paragraphs) p.number ??= ++next;
}

function parseMarkdown(source, g, catalog, report) {
  const lines = source.replace(/^\uFEFF/, '').split(/\r?\n/).map(line => line.trim());
  const article = { version: 1, infobox: [], sections: [] };
  const paragraphs = [];
  const header = {};
  const records = new Set();
  const headings = new Map();
  let inTable = false;
  let tableSeen = false;
  let parent, current;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line) continue;
    const at = i + 1;
    const error = message => report(at, message);
    const heading = line.match(/^(#+)(?:\s+(.*))?$/);
    const field = line.match(/^(주소|대상|함께)\s*:\s*(.*)$/);
    if (heading?.[1] === '#' || field) {
      const key = field ? { 주소: 'slug', 대상: 'target', 함께: 'covers' }[field[1]] : 'title';
      const value = (field ?? heading)[2];
      if (header[key] || tableSeen || parent) error('머리 항목이 중복되거나 위치가 잘못됨');
      header[key] = at;
      article[key] = key === 'covers' ? value.split(',').map(id => id.trim()) : value;
      if (!value) error('빈 머리 항목');
      else if (key === 'slug' && !slugPattern.test(value)) error(`주소 이름 오류: ${value}`);
      else if (key === 'covers' && article.covers.includes('')) error('함께 다룰 대상 ID 누락');
      continue;
    }
    if (heading) {
      const level = heading[1].length;
      const title = heading[2];
      if (level === 2 && title === '작성 메모') break;
      if (level === 2 && title === '정보표') {
        if (tableSeen || parent) error('정보표가 중복되거나 위치가 잘못됨');
        inTable = tableSeen = true;
        continue;
      }
      inTable = false;
      if (!title) error('빈 절 제목');
      if (level > 3 || (level === 3 && !parent)) {
        error('하위 절은 상위 절 아래 한 단계만 허용');
        continue;
      }
      current = { title: title ?? '', paragraphs: [] };
      headings.set(current, at);
      if (level === 2) {
        parent = current;
        article.sections.push(parent);
      } else (parent.subsections ??= []).push(current);
      continue;
    }
    if (inTable) {
      if (article.target?.startsWith('title:')) error('이야기 정보표는 자동으로 만듭니다.');
      const row = line.match(/^-\s+(\S+)(?:\s+\((과거)\))?$/);
      if (!row) {
        error('정보표 형식 오류: - 기록번호 또는 - 기록번호 (과거)');
        continue;
      }
      try {
        const ref = reference(g, row[1]);
        if (ref.kind === 'scene') throw new Error('정보표에는 기록 번호만 허용');
        if (row[2] && ref.kind !== 'relation') throw new Error('과거 표시는 관계만 허용');
        if (records.has(ref.id)) throw new Error(`정보표 기록 중복: ${ref.id}`);
        records.add(ref.id);
        readEntry(g, ref);
        if (row[2]) ref.past = true;
        article.infobox.push(ref);
      } catch (failure) { error(failure.message); }
      continue;
    }

    if (!current) error('문단 앞에 절 제목 필요');
    const marker = line.match(/^\[(사실|해석)\]\s*/);
    if (!marker) error('문단 앞에 [사실] 또는 [해석] 필요');
    const kind = marker?.[1] === '해석' ? 'interpretation' : 'fact';
    if (kind === 'interpretation' && current && ![current, parent].some(s => allowsInterpretation(s.title))) {
      error('해석은 제목이 성격·관계로 끝나는 절과 그 하위 절에서만 허용');
    }
    const body = line.slice(marker?.[0].length ?? 0);
    const refs = body.match(/\{([^{}]*)\}$/);
    if (!refs) error('문단 끝에 {근거} 필요');
    const text = expandLinks(body.slice(0, refs?.index).trim(), catalog, error);
    if (!text) error('빈 문단');
    const { evidence, entries } = refs ? evidenceList(g, refs[1], error) : { evidence: [], entries: [] };
    for (const problem of paragraphEvidenceErrors(kind, entries)) error(problem);
    const p = { kind, text, evidence };
    paragraphs.push(p);
    current?.paragraphs.push(p);
  }
  for (const [key, name] of [['title', '제목'], ['slug', '주소'], ['target', '대상']]) {
    if (!header[key]) report(1, `머리에 ${name} 필요`);
  }
  const addressError = storyAddressError(article);
  if (header.slug && addressError) report(header.slug, addressError);
  if (!article.sections.length) report(1, '본문 절 필요');
  for (const [section, line] of headings) {
    if (!section.paragraphs.length && !section.subsections) report(line, `빈 절: ${section.title}`);
  }
  return { article, paragraphs, header };
}

export async function importArticle(file, { dir = contentDir, graph } = {}) {
  const source = fs.readFileSync(file, 'utf8');
  const g = graph ?? openGraph(path.join(KG_DIR, DB_NAME));
  try {
    const catalog = catalogOf(g);
    const { preferred, errors: nameErrors } = readNames(dir, catalog);
    const errors = [];
    const report = (line, message) => errors.push({ line, message });
    const { article, paragraphs, header } = parseMarkdown(source, g, { ...catalog, preferred }, report);
    const { slug } = article;
    const output = path.join(dir, 'articles', slug + '.json');
    let old;
    const validSlug = slug && slugPattern.test(slug);
    if (validSlug) {
      const files = articleFiles(dir).filter(name => name !== slug + '.json');
      registerArticles(dir, files, catalog);
    }
    catalog.members(article, { available: true, report: (field, message) => report(header[field], message) });
    if (validSlug) {
      try {
        old = fs.existsSync(output) ? readJson(output) : undefined;
        if (old && old.slug !== slug) throw new Error('기존 글의 주소 이름 불일치');
        article.id = old?.id ?? slug;
        const previous = old ? checkFormat(old) : [];
        // 삭제한 문단 번호가 아직 검토 파일에 남아 있을 수도 있다.
        const snapshot = path.join(dir, 'references', slug + '.json');
        const keys = fs.existsSync(snapshot) ? Object.keys(readJson(snapshot).entries) : [];
        const last = keys.reduce((n, key) => Math.max(n, Number(/^p(\d+)\./.exec(key)?.[1] ?? 0)), 0);
        assignNumbers(paragraphs, previous, last);
        if (!errors.length) catalog.register(article);
      } catch (failure) { report(header.slug, failure.message); }
    }
    if (nameErrors.length || errors.length) {
      const messages = errors.sort((a, b) => a.line - b.line).map(e => `${file}:${e.line}줄: ${e.message}`);
      throw new Error([...nameErrors.map(message => `names.json: ${message}`), ...messages].join('\n'));
    }
    // 같은 파일을 다시 들여와도 최근 바뀐 문서의 날짜를 바꾸지 않는다.
    if (sortedJson(old) !== sortedJson(article)) await writeJsonAtomic(output, article);
    return article;
  } finally {
    if (!graph) g.close();
  }
}

if (import.meta.main) {
  try {
    if (process.argv.length !== 3) throw new Error('사용법: npm run wiki:import -- <md 파일>');
    const article = await importArticle(process.argv[2]);
    console.log(`wiki/content/articles/${article.slug}.json`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
