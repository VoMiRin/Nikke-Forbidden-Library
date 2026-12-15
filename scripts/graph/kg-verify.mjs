// Pass 4 그래프 검증 1 명령줄(지시서 docs/graphrag/GRAPH_RAG_PASS4_VERIFY1.md 4~6절). 계산은 kg-verify-lib.mjs
//   node scripts/graph/kg-verify.mjs names [--db=<경로>]
//   node --max-old-space-size=8192 scripts/graph/kg-verify.mjs speakers --tables=<정적 csv 폴더> --locale=<로케일 csv 폴더> [--db=<경로>]
// 결과: data/graph/kg/verify/{names,speakers}.{json,md}. 그래프 파일은 읽기 전용으로 연다. 자료는 고치지 않는다
// 게임 표 위치는 인자로만 받고 결과에는 표 이름·파일 수·내용 sha256만 적는다
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DB_NAME, KG_DIR, contentHashOf, openDb } from './kg-lib.mjs';
import { ROOT_DIR } from './lib.mjs';
import { variantKey } from './pass2-a2.mjs';
import { parseCsv } from './pass2-d.mjs';
import { addDialogRow, cmpStr, makeSourceIndex, matchSceneLines, namesReport, speakersReport } from './kg-verify-lib.mjs';

const __filename = fileURLToPath(import.meta.url);
export const VERIFY_DIR = path.join(KG_DIR, 'verify');
export const DIALOG_TABLES = ['ScenarioDialogTable', 'EventScenarioDialogTable', 'SideStoryScenarioDialogTable', 'AttractiveScenarioDialogTable', 'AttractiveCounselDialogTable'];
export const SETTING_TABLE = path.join('Data', 'ScenarioCharacterSettingTable.csv');
const MD_MAX = 50;

const cell = (v) => String(v ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const pct = (a, b) => (b ? `${((a / b) * 100).toFixed(1)}%` : '-');
const parseJson = (s, d = null) => { try { return s == null ? d : JSON.parse(s); } catch { return d; } };
const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');

/** 저장소 안이면 저장소 기준 경로, 밖이면 파일 이름만(개인 폴더 경로를 결과에 적지 않는다) */
const safePath = (p) => {
  const r = path.relative(ROOT_DIR, path.resolve(p));
  return !r.startsWith('..') && !path.isAbsolute(r) ? r.split(path.sep).join('/') : path.basename(p);
};

/** 그래프 내용 해시: 기본 파일이면 manifest.json의 값, 아니면 직접 잰다 */
export const graphHash = (dbPath) => {
  const def = path.resolve(path.join(KG_DIR, DB_NAME));
  if (path.resolve(dbPath) === def) {
    const man = parseJson(fs.readFileSync(path.join(KG_DIR, 'manifest.json'), 'utf8'), {});
    return { content_hash: man.content_hash ?? null, from: 'data/graph/kg/manifest.json' };
  }
  return { content_hash: contentHashOf(dbPath), from: 'measured' };
};

const writeOut = (outDir, base, json, md) => {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, `${base}.json`), `${JSON.stringify(json, null, 2)}\n`);
  fs.writeFileSync(path.join(outDir, `${base}.md`), md);
};

// ---------------------------------------------------------------------------
// 그래프 읽기

const readGraph = (db, { withLines = false } = {}) => {
  const sceneTitle = new Map();
  const scenes = new Map();
  for (const r of db.all('SELECT s.scene_id, s.title_id, t.category FROM scenes s JOIN titles t ON t.title_id = s.title_id ORDER BY s.scene_id')) {
    sceneTitle.set(r.scene_id, r.title_id);
    scenes.set(r.scene_id, { title_id: r.title_id, category: r.category });
  }
  const nodes = new Map();
  for (const r of db.all('SELECT * FROM nodes ORDER BY node_key')) nodes.set(r.node_key, { ...r, scope_titles: parseJson(r.scope_titles), attrs: parseJson(r.attrs, {}) });
  const names = db.all('SELECT name, name_vk, node_key, name_kind, scope_title, source FROM names ORDER BY name, node_key, name_kind, scope_title').map((r) => ({ ...r }));
  const appearances = db.all("SELECT scene_id, item_id, mode, label, node_key, resolved_by, line_start, line_end FROM appearances ORDER BY scene_id, item_id, ifnull(node_key, '')").map((r) => ({ ...r }));
  const out = { sceneTitle, scenes, nodes, names, appearances };
  if (withLines) {
    const sceneLines = new Map();
    for (const r of db.iterate('SELECT scene_id, line_no, text, speaker FROM scene_lines WHERE speaker IS NOT NULL ORDER BY scene_id, line_no')) {
      if (!sceneLines.has(r.scene_id)) sceneLines.set(r.scene_id, []);
      sceneLines.get(r.scene_id).push({ line_no: r.line_no, speaker: r.speaker, text: r.text });
    }
    out.sceneLines = sceneLines;
  }
  return out;
};

// ---------------------------------------------------------------------------
// names

export const namesMarkdown = (rep) => {
  const L = [];
  const p = (s = '') => L.push(s);
  const c = rep.counts;
  p('# 그래프 검증 1 — 이름 대조(names)');
  p();
  p(`- 그래프 \`${rep.db}\` · 내용 해시 \`${rep.graph_content_hash}\`(${rep.graph_hash_from})`);
  p('- 이름은 모두 `variantKey`로 견준다. 대상의 이름 범위는 `names.scope_title`이 빈 칸이면 전체, 아니면 그 이야기다.');
  p('- 의심 목록이다. 참·거짓을 정하지 않는다. 전체는 names.json.');
  p();
  p(`## N1. 등장 이름표가 대상 이름에 없음 — 짝 ${c.N1.pairs} · 등장 ${c.N1.rows}행 · 화자(present·remote)만 ${c.N1.speaker_pairs}짝`);
  p();
  p(`- 분류(판정 아님): ${Object.entries(c.N1.by_kind).map(([k, v]) => `${k} ${v}`).join(' · ')}`);
  p();
  p('| 번호 | 분류 | 이름표 | 대상 | 행 | 이야기 | resolved_by | 예 |');
  p('|---|---|---|---|---|---|---|---|');
  for (const x of rep.N1.slice(0, MD_MAX)) p(`| ${x.id} | ${x.kind} | ${cell(x.label)} | ${cell(x.node_name)} \`${x.node_key}\` | ${x.rows} | ${cell(x.titles.slice(0, 3).join(', '))}${x.titles.length > 3 ? ` 외 ${x.titles.length - 3}` : ''} | ${cell(x.resolved_by.join(', '))} | ${cell(x.examples.map((e) => `${e.scene_id}${e.line != null ? ` L${e.line}` : ''}`).join(', '))} |`);
  if (rep.N1.length > MD_MAX) p(`| … | | 외 ${rep.N1.length - MD_MAX}짝(names.json) | | | | | |`);
  p();
  const surf = (title, list, n) => {
    p(`## ${title} — ${n}`);
    p();
    p('| 번호 | 표면 대상 | 이름 | 이야기 | 기록 | 걸린 대상 |');
    p('|---|---|---|---|---|---|');
    for (const x of list.slice(0, MD_MAX)) p(`| ${x.id} | \`${x.node_key}\` | ${cell(x.name)} | ${cell(x.titles.join(', '))} | ${x.record_count ?? '-'}: ${cell(x.link_ids.slice(0, 5).join(', '))}${x.link_ids.length > 5 ? ' …' : ''} | ${cell(x.linked.map((l) => `${l.name ?? '-'} \`${l.key}\`(${l.kind}${l.entity_type ? `/${l.entity_type}` : ''}) — ${l.why}`).join('<br>'))} |`);
    if (list.length > MD_MAX) p(`| … | 외 ${list.length - MD_MAX}건(names.json) | | | | |`);
    p();
  };
  surf('N2. 표면 대상인데 같은 이야기 등장에서 같은 이름표가 다른 대상에 이어짐', rep.N2, c.N2);
  surf('N3. 표면 대상 이름이 다른 대상의 전체 범위 이름과 같음', rep.N3, c.N3);
  p(`## N4. 같은 이야기에서 같은 이름표가 대상 둘 이상 — ${c.N4.items}(규칙으로 나눈 것 by_rule ${c.N4.by_rule})`);
  p();
  p('| 번호 | 이야기 | 이름표 | by_rule | 대상(장면 수, resolved_by) |');
  p('|---|---|---|---|---|');
  for (const x of rep.N4.slice(0, MD_MAX)) p(`| ${x.id} | ${cell(x.title)} | ${cell(x.labels.join(' / '))} | ${x.by_rule} | ${cell(x.nodes.map((n) => `${n.name ?? '-'} \`${n.key}\`(${n.scenes.length}, ${n.resolved_by.join('·')})`).join('<br>'))} |`);
  if (rep.N4.length > MD_MAX) p(`| … | 외 ${rep.N4.length - MD_MAX}건(names.json) | | | |`);
  p();
  return `${L.join('\n')}\n`;
};

const runNames = ({ dbPath, outDir, now }) => {
  const db = openDb(dbPath, { readOnly: true });
  try {
    const g = readGraph(db);
    const relations = db.all('SELECT link_id, subject_key, target_key, titles FROM relations ORDER BY link_id').map((r) => ({ ...r, titles: parseJson(r.titles, []) }));
    const claimants = db.all('SELECT link_id, node_key FROM relation_claimants ORDER BY link_id, seq').map((r) => ({ ...r }));
    const firstSpeakerLine = new Map();
    for (const r of db.iterate('SELECT scene_id, line_no, speaker FROM scene_lines WHERE speaker IS NOT NULL ORDER BY scene_id, line_no')) {
      if (!firstSpeakerLine.has(r.scene_id)) firstSpeakerLine.set(r.scene_id, new Map());
      const m = firstSpeakerLine.get(r.scene_id);
      const vk = variantKeyCached(r.speaker);
      if (vk && !m.has(vk)) m.set(vk, r.line_no);
    }
    const rep = namesReport({ appearances: g.appearances, sceneTitle: g.sceneTitle, nodes: g.nodes, names: g.names, relations, claimants, firstSpeakerLine });
    const hash = graphHash(dbPath);
    const json = { generated_at: now.toISOString(), graph_content_hash: hash.content_hash, graph_hash_from: hash.from, db: safePath(dbPath), ...rep };
    writeOut(outDir, 'names', json, namesMarkdown(json));
    const c = rep.counts;
    console.log(`names: N1 짝 ${c.N1.pairs}(등장 ${c.N1.rows}행, 화자만 ${c.N1.speaker_pairs}) · N2 ${c.N2} · N3 ${c.N3} · N4 ${c.N4.items}(by_rule ${c.N4.by_rule})`);
  } finally {
    db.close();
  }
};

// variantKey를 화자 이름마다 한 번만
const vkCache = new Map();
const variantKeyCached = (s) => { if (!vkCache.has(s)) vkCache.set(s, variantKey(s ?? '')); return vkCache.get(s); };

// ---------------------------------------------------------------------------
// speakers

/** 게임 표 읽기. 로케일은 표 이름마다 한 번만 읽는다 */
export const loadGameTables = ({ tables, locale }) => {
  const localeCache = new Map();
  const localeFiles = new Map();
  const localeText = (table, key) => {
    if (!localeCache.has(table)) {
      const p = path.join(locale, table, `${table}.csv`);
      let m = new Map();
      if (fs.existsSync(p)) {
        const buf = fs.readFileSync(p);
        localeFiles.set(table, sha256(buf));
        m = new Map(parseCsv(buf.toString('utf8')).map((r) => [r.Key, r.ko]));
      }
      localeCache.set(table, m);
    }
    return localeCache.get(table).get(key);
  };
  const settingBuf = fs.readFileSync(path.join(tables, SETTING_TABLE));
  const settings = parseCsv(settingBuf.toString('utf8')).map((r) => {
    const nk = String(r.name_localkey ?? '');
    const i = nk.indexOf(':');
    const key = i >= 0 ? nk.slice(i + 1) : nk;
    return { id: r.id, name: localeText(i >= 0 ? nk.slice(0, i) : 'Locale_Character', key) ?? null, name_key: key || null, resource_id: r.resource_id === '' || r.resource_id == null ? null : String(r.resource_id) };
  });
  const index = makeSourceIndex(settings);
  const tableInfo = [{ table: SETTING_TABLE.split(path.sep).join('/'), files: 1, sha256: sha256(settingBuf), rows: settings.length }];
  for (const dir of DIALOG_TABLES) {
    const full = path.join(tables, dir);
    const files = fs.readdirSync(full).filter((f) => f.endsWith('.csv')).sort(cmpStr);
    const h = createHash('sha256');
    let rows = 0;
    for (const f of files) {
      const buf = fs.readFileSync(path.join(full, f));
      h.update(buf);
      for (const r of parseCsv(buf.toString('utf8'))) {
        const lk = String(r.scenario_localkey ?? '').trim();
        const i = lk.indexOf(':');
        if (!String(r.speaker ?? '').trim() || i < 0) continue;
        const text = localeText(lk.slice(0, i), lk.slice(i + 1));
        if (addDialogRow(index, { speaker: r.speaker, group: r.group_id, text })) rows += 1;
      }
    }
    tableInfo.push({ table: dir, files: files.length, sha256: h.digest('hex'), rows });
  }
  const locales = [...localeFiles].sort(([a], [b]) => cmpStr(a, b)).map(([t, s]) => ({ table: `${t}/${t}.csv`, files: 1, sha256: s }));
  return { index, tables: tableInfo, locales };
};

const nodeTxt = (n) => (n ? `${n.name ?? '-'} \`${n.key}\`` : '-');

export const speakersMarkdown = (rep) => {
  const L = [];
  const p = (s = '') => L.push(s);
  const c = rep.counts;
  const more = (list, cols) => { if (list.length > MD_MAX) p(`| … 외 ${list.length - MD_MAX}건(speakers.json) |${' |'.repeat(cols - 1)}`); };
  p('# 그래프 검증 1 — 게임 원본 화자 대조(speakers)');
  p();
  p(`- 그래프 \`${rep.db}\` · 내용 해시 \`${rep.graph_content_hash}\`(${rep.graph_hash_from})`);
  p('- 의심 목록이다. 판정하지 않는다. 그림 번호 999(그림 없음)·984(목소리만)는 어떤 목록에서도 근거로 쓰지 않는다. 전체는 speakers.json.');
  p();
  // 1
  const s = rep.source;
  const ln = rep.lines;
  p('## 1. 입력과 맞은 비율');
  p();
  p('| 게임 표 | 파일 | 줄 | sha256 |');
  p('|---|---|---|---|');
  for (const t of rep.inputs.tables) p(`| ${t.table} | ${t.files} | ${t.rows ?? '-'} | \`${t.sha256.slice(0, 16)}…\` |`);
  p(`| 로케일 ${rep.inputs.locales.length}개 | ${rep.inputs.locales.length} | - | json |`);
  p();
  p(`- 화자 ID ${s.speaker_ids} · 그림 번호 ${s.portraits} · 이름 키 ${s.name_keys}(설정표) · 원본 줄 ${s.source_rows}(빈 문장 키 ${s.source_empty_key_rows}) · 설정표에 없는 화자 ID ${s.unknown_speaker_ids}(${s.unknown_speaker_rows}줄) · 전용 그림 ${s.dedicated_portraits}`);
  p(`- 화자 줄 ${ln.speaker_lines} 가운데 원본과 맞은 줄 ${ln.matched}(${pct(ln.matched, ln.speaker_lines)}) · 그림 번호가 하나인 줄 ${ln.resource_unique} · 이름 키가 하나인 줄 ${ln.name_key_unique} · 줄에 붙은 이름 키 종류 ${ln.name_keys_in_lines}(??? 줄 빼면 ${ln.name_keys_in_named_lines}) · 빈 문장 키 줄 ${ln.empty_key_lines} · ??? 줄 ${ln.unknown_lines}`);
  p(`- 한 장면에서 같은 이름표가 두 대상: 줄 범위로 가른 줄 ${ln.split_by_line} · 못 갈라 뺀 줄 ${ln.unsplittable_lines}${ln.unsplittable.length ? `(${ln.unsplittable.map((x) => `${x.scene_id} ${x.label}: ${x.nodes}`).join(', ')})` : ''}`);
  p();
  p('| 분류 | 화자 줄 | 맞은 줄 | 비율 | 그림 번호 하나 | 이름 키 하나 |');
  p('|---|---|---|---|---|---|');
  for (const [k, v] of Object.entries(ln.by_category).sort((a, b) => b[1].speaker_lines - a[1].speaker_lines)) p(`| ${k} | ${v.speaker_lines} | ${v.matched} | ${pct(v.matched, v.speaker_lines)} | ${v.resource_unique} | ${v.name_key_unique} |`);
  p();
  p('- 블라블라·서브퀘스트·유실물은 원본이 다른 표(메신저 등)에 있어 거의 안 맞는다. 이번에는 넓히지 않았다.');
  p();
  // 2
  const diff = rep.S5.filter((x) => x.result === 'different');
  p(`## 2. S5 ??? 줄 — 다름 ${diff.length}`);
  p();
  p(`- ??? 항목 ${rep.S5.length}: ${Object.entries(c.S5).map(([k, v]) => `${k} ${v}`).join(' · ')}`);
  p();
  p('| 번호 | 장면 | 줄 | 지금 판정 | 근거 | 이름 키 | 그림 | 그림을 쓰는 대상 | 화자 ID |');
  p('|---|---|---|---|---|---|---|---|---|');
  for (const x of diff.slice(0, MD_MAX)) p(`| ${x.id} | ${x.scene_id} | ${x.lines.join(', ')} | ${cell(nodeTxt(x.judged))} | ${cell(x.judged_by)} | ${cell(x.name_keys.join(', '))} | ${x.portrait}${x.dedicated ? '(전용)' : ''} | ${cell(x.portrait_users.map(nodeTxt).join(', '))} | ${cell(x.speaker_ids.join(', '))} |`);
  more(diff, 9);
  p();
  // 3
  p(`## 3. S1 한 (이름표, 대상)에 이름 키 둘 이상 — ${c.S1}`);
  p();
  p('| 번호 | 이름표 | 대상 | 이름 키(줄·장면 수, 그림, 화자 ID, 장면 예) |');
  p('|---|---|---|---|');
  for (const x of rep.S1.slice(0, MD_MAX)) p(`| ${x.id} | ${cell(x.label)} | ${cell(nodeTxt(x.node))} (${cell(x.node ? x.resolved_by.join('·') : '')}) | ${cell(x.name_keys.map((k) => `${k.name_key}(${k.lines}줄·${k.scene_count}장면, 그림 ${k.portraits.join('·') || '-'}, ${k.speaker_ids.join('·')}, ${k.scenes.slice(0, 3).join('·')})`).join('<br>'))} |`);
  more(rep.S1, 4);
  p();
  // 4
  p(`## 4. S2 이름 키 하나가 대상 둘 이상 — ${c.S2}`);
  p();
  p('| 번호 | 이름 키 | 표시 이름 | 대상(이름표, 줄·장면 수, resolved_by, 장면 예) |');
  p('|---|---|---|---|');
  for (const x of rep.S2.slice(0, MD_MAX)) p(`| ${x.id} | ${x.name_key} | ${cell(x.display_names.join(', '))} | ${cell(x.nodes.map((n) => `${n.name ?? '-'} \`${n.key}\`(${n.labels.join('·')}, ${n.lines}줄·${n.scene_count}장면, ${n.resolved_by.join('·')}, ${n.scenes.slice(0, 3).join('·')})`).join('<br>'))} |`);
  more(rep.S2, 4);
  p();
  // 5
  p(`## 5. S3 이름 키 하나에 이어진 장면과 안 이어진 장면 — 키 ${c.S3.keys} · 안 이어진 장면 ${c.S3.unlinked_scenes}`);
  p();
  p('| 번호 | 이름 키 | 같은 이야기 | 이어진 대상(종류, 장면 수) | 안 이어진 장면(이야기: 장면 줄) |');
  p('|---|---|---|---|---|');
  for (const x of rep.S3.slice(0, MD_MAX)) p(`| ${x.id} | ${x.name_key} (${cell(x.display_names.join(', '))}) | ${x.same_title} | ${cell(x.linked_nodes.map((n) => `${n.name ?? '-'} \`${n.key}\`(${n.name_type}, ${n.scene_count})`).join('<br>'))} | ${cell(x.unlinked.map((g) => `${g.same_title ? '[같은 이야기] ' : ''}${g.title}: ${g.scenes.map((sc) => `${sc.scene_id}${sc.has_appearance ? '' : '(등장 행 없음)'} L${sc.lines.join(',')}`).join(' / ')}`).join('<br>'))} |`);
  more(rep.S3, 5);
  p();
  // 6
  p(`## 6. S4 같은 이야기·같은 그림인데 안 이어진 이름표 — ${c.S4.items}(999·984 뺌) · 대상이 여럿이라 뺀 (이야기, 그림) ${c.S4.multi_node_excluded}`);
  p();
  p('| 번호 | 이야기 | 안 이어진 이름표 | 그림(이름 종류 수) | 이어진 대상(이름표) | 같은 이름표 | 장면 | 줄 |');
  p('|---|---|---|---|---|---|---|---|');
  for (const x of rep.S4.slice(0, MD_MAX)) p(`| ${x.id} | ${cell(x.title)} | ${cell(x.label)}${x.has_appearance ? '' : '(등장 행 없음)'} | ${x.portrait}(${x.name_count})${x.dedicated_to ? ' 전용' : ''} | ${cell(nodeTxt(x.node))}(${cell(x.node_labels.join('·'))}) | ${x.same_label} | ${cell(x.scenes.slice(0, 3).join(', '))}${x.scenes.length > 3 ? ` 외 ${x.scenes.length - 3}` : ''} | ${x.line_count}: ${x.lines.join(', ')} |`);
  more(rep.S4, 8);
  p();
  p(`### 대상이 여럿이라 뺀 (이야기, 그림) ${rep.S4_multi_node.length}`);
  p();
  for (const x of rep.S4_multi_node.slice(0, MD_MAX)) p(`- ${x.id} ${x.title} 그림 ${x.portrait}(${x.name_count}): 대상 ${x.nodes.map((n) => n.name ?? n.key).join(', ')} / 안 이어진 이름표 ${x.unlinked_labels.join(', ')}`);
  if (rep.S4_multi_node.length > MD_MAX) p(`- … 외 ${rep.S4_multi_node.length - MD_MAX}건(speakers.json)`);
  p();
  // 7
  p(`## 7. S6 추론으로 이은 화자 — (이야기, 이름표, 대상) ${c.S6.groups} · 이름표와 대상 이름이 다른 것 ${c.S6.label_differs}`);
  p();
  p(`- ${Object.entries(c.S6.by_result).map(([k, v]) => `${k} ${v}`).join(' · ')}. 5단계 GPT 감사는 confirmed가 아닌 것만 쓴다.`);
  p();
  const s6 = rep.S6.filter((x) => x.result !== 'confirmed');
  p('| 번호 | 결과 | 이야기 | 이름표 | 대상(resolved_by) | 까닭 | 이름 키 | 그림 | 줄 |');
  p('|---|---|---|---|---|---|---|---|---|');
  for (const x of s6.slice(0, MD_MAX)) p(`| ${x.id} | ${x.result} | ${cell(x.title)} | ${cell(x.label)} | ${cell(nodeTxt(x.node))}(${cell(x.node.resolved_by.join('·'))}) | ${cell(x.why)} | ${cell(x.name_keys.join(', '))} | ${cell(x.portraits.join(', '))} | ${x.line_count}: ${cell(x.lines.join(', '))} |`);
  more(s6, 9);
  p();
  // 8
  p(`## 8. S7 한 (이름표, 대상)에 그림 번호 둘 이상 — ${c.S7} (대부분 코스튬, 참고용)`);
  p();
  p('| 번호 | 이름표 | 대상 | 그림(장면 수: 화자 ID) |');
  p('|---|---|---|---|');
  for (const x of rep.S7.slice(0, MD_MAX)) p(`| ${x.id} | ${cell(x.label)} | ${cell(nodeTxt(x.node))} | ${cell(x.portraits.map((g) => `${g.portrait}(${g.scene_count}: ${g.speaker_ids.join('·')})`).join('<br>'))} |`);
  more(rep.S7, 4);
  p();
  return `${L.join('\n')}\n`;
};

const runSpeakers = ({ dbPath, outDir, tables, locale, now }) => {
  if (!tables || !locale) throw new Error('--tables=<정적 csv 폴더>와 --locale=<로케일 csv 폴더>가 있어야 한다');
  const t0 = Date.now();
  const game = loadGameTables({ tables, locale });
  const db = openDb(dbPath, { readOnly: true });
  try {
    const g = readGraph(db, { withLines: true });
    for (const lines of g.sceneLines.values()) {
      const ms = matchSceneLines(lines, game.index);
      lines.forEach((l, i) => { l.match = ms[i]; });
    }
    const unkItems = db.all("SELECT item_id, scene_id, line_start, line_end, extra FROM p1_items WHERE kind = 'unk' ORDER BY item_id")
      .map((r) => ({ item_id: r.item_id, scene_id: r.scene_id, line_start: r.line_start, line_end: r.line_end, resolved_in_same_scene_to: parseJson(r.extra, {})?.resolved_in_same_scene_to ?? null }));
    const identities = new Map();
    for (const r of db.all('SELECT s.item_id, s.voice_index, i.link_id, i.verdict, i.target_key FROM identity_subjects s JOIN identities i ON i.link_id = s.link_id ORDER BY s.item_id, i.link_id')) {
      if (!identities.has(r.item_id)) identities.set(r.item_id, []);
      identities.get(r.item_id).push({ link_id: r.link_id, verdict: r.verdict, target_key: r.target_key, voice_index: r.voice_index });
    }
    const rep = speakersReport({ sceneLines: g.sceneLines, scenes: g.scenes, appearances: g.appearances, nodes: g.nodes, names: g.names, unkItems, identities, index: game.index });
    const hash = graphHash(dbPath);
    const json = { generated_at: now.toISOString(), graph_content_hash: hash.content_hash, graph_hash_from: hash.from, db: safePath(dbPath), inputs: { tables: game.tables, locales: game.locales }, ...rep };
    writeOut(outDir, 'speakers', json, speakersMarkdown(json));
    const c = rep.counts;
    console.log(`speakers: 원본 줄 ${rep.source.source_rows} · 화자 줄 ${rep.lines.speaker_lines} · 맞은 줄 ${rep.lines.matched} · 그림 하나 ${rep.lines.resource_unique} · ${Math.round((Date.now() - t0) / 1000)}초`);
    console.log(`  S1 ${c.S1} · S2 ${c.S2} · S3 키 ${c.S3.keys}/장면 ${c.S3.unlinked_scenes} · S4 ${c.S4.items}(여럿 ${c.S4.multi_node_excluded}) · S5 ${JSON.stringify(c.S5)} · S6 ${c.S6.groups}(${JSON.stringify(c.S6.by_result)}) · S7 ${c.S7}`);
  } finally {
    db.close();
  }
};

const argOf = (args, name) => {
  const a = args.find((x) => x.startsWith(`--${name}=`));
  return a ? a.slice(name.length + 3) : null;
};

const main = () => {
  const [cmd, ...args] = process.argv.slice(2);
  const dbPath = argOf(args, 'db') ?? path.join(KG_DIR, DB_NAME);
  const outDir = argOf(args, 'out') ?? VERIFY_DIR;
  if (!fs.existsSync(dbPath)) throw new Error(`그래프 파일이 없다: ${safePath(dbPath)}`);
  const now = new Date();
  if (cmd === 'names') { runNames({ dbPath, outDir, now }); return 0; }
  if (cmd === 'speakers') { runSpeakers({ dbPath, outDir, tables: argOf(args, 'tables'), locale: argOf(args, 'locale'), now }); return 0; }
  console.error('쓰는 법: node scripts/graph/kg-verify.mjs names [--db=<경로>] | speakers --tables=<정적 csv 폴더> --locale=<로케일 csv 폴더> [--db=<경로>]');
  return 2;
};

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  try {
    process.exitCode = main();
  } catch (e) {
    console.error(`오류: ${e.message}`);
    process.exitCode = 1;
  }
}
