// Pass 4 P4-1 병합기 명령줄(지시서 docs/graphrag/GRAPH_RAG_PASS4_P41_MERGER.md 7절)
//   node scripts/graph/kg-build.mjs build [--twice]  → data/graph/kg/build/nikke_graph.db, build/report.md, build/report.json(오류 있으면 종료 코드 1)
//   node scripts/graph/kg-build.mjs check            → data/graph/kg/nikke_graph.db가 manifest.json과 맞는지, 입력이 바뀌었는지
//   node scripts/graph/kg-build.mjs write            → build 결과(오류 0, 해시 같음)로 갈아 끼우고 manifest.json을 쓴다
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DB_NAME, KG_DIR, bakeGraph, checkGraph, inputHashes, loadInputs, tableSizesOf, writeGraph } from './kg-lib.mjs';

const __filename = fileURLToPath(import.meta.url);
const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const LIST_MAX = 50;

const mb = (n) => (n < 1024 * 1024 ? `${Math.ceil(n / 1024)}KB` : `${(n / 1024 / 1024).toFixed(1)}MB`);
const FORM_NAME = { gen: 'gen', unres: 'unres', surface: 'surface', none: '맞는 키 없음', claimant: '주장한 사람' };
const cell = (v) => String(v ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');

/** 보고서(한글, 지시서 7.2 순서) */
export const reportMarkdown = (rep) => {
  const L = [];
  const p = (s = '') => L.push(s);
  const byCode = (xs) => { const m = {}; for (const x of xs) m[x.code] = (m[x.code] ?? 0) + 1; return m; };
  p(`# Pass 4 병합기 build 보고서 (${rep.generated_at})`);
  p();
  const qm = rep.excluded.filter((x) => x.reason === 'quote_mismatch');
  if (qm.length) {
    p(`> **[주의] 근거 인용이 그래프 원문과 맞지 않아 뺀 기록 ${qm.length}건이 있다(quote_mismatch). 아래 2절을 꼭 본다.**`);
    p();
  }
  // 1
  p('## 1. 결과');
  p();
  p(`- 결과: **${rep.errors.length ? '실패' : '통과'}** · 오류 ${rep.errors.length} · 경고 ${rep.warnings.length}`);
  p(`- 걸린 시간 ${rep.elapsed_sec}초 · 파일 크기 ${mb(rep.file_bytes)} · 두 번 굽기 ${rep.twice ? (rep.twice_same ? '같음' : '**다름**') : '안 함'}`);
  p(`- 스키마 ${rep.schema_version} · 내용 해시 \`${rep.content_hash}\``);
  p(`- 관문: ${rep.gates.join(' · ') || '-'}`);
  if (rep.scoped_aliases) p(`- 이야기 한정 이름 표(scoped_aliases): ${rep.scoped_aliases.rows}행 · 만드는 데 ${rep.scoped_aliases.sec}초(한 번 굽기)`);
  p();
  if (rep.errors.length) {
    p('### 오류');
    p();
    p('| 코드 | 수 |');
    p('|---|---|');
    for (const [k, v] of Object.entries(byCode(rep.errors)).sort(([a], [b]) => cmpStr(a, b))) p(`| ${k} | ${v} |`);
    p();
    for (const e of rep.errors.slice(0, LIST_MAX)) p(`- [${e.code}] ${cell(e.msg)}`);
    if (rep.errors.length > LIST_MAX) p(`- … 외 ${rep.errors.length - LIST_MAX}건(report.json)`);
    p();
  }
  if (rep.warnings.length) {
    p('### 경고');
    p();
    p('| 코드 | 수 |');
    p('|---|---|');
    for (const [k, v] of Object.entries(byCode(rep.warnings)).sort(([a], [b]) => cmpStr(a, b))) p(`| ${k} | ${v} |`);
    p();
    for (const e of rep.warnings.slice(0, LIST_MAX)) p(`- [${e.code}] ${cell(e.msg)}`);
    if (rep.warnings.length > LIST_MAX) p(`- … 외 ${rep.warnings.length - LIST_MAX}건(report.json)`);
    p();
  }
  p('### 표별 행 수·크기');
  p();
  p('| 표 | 행 | 크기(색인 포함) |');
  p('|---|---|---|');
  for (const [k, v] of Object.entries(rep.counts).sort(([a], [b]) => cmpStr(a, b))) p(`| ${k} | ${v} | ${rep.table_bytes?.[k] != null ? mb(rep.table_bytes[k]) : '-'} |`);
  if (rep.table_bytes?.fts_lines != null) p(`| fts_lines(원문 색인) | - | ${mb(rep.table_bytes.fts_lines)} |`);
  p();
  p('### 지난 굽기와 다른 것');
  p();
  const pd0 = rep.prev_count_diffs;
  if (!pd0) p('- 지난 굽기 없음(data/graph/kg/manifest.json에 counts가 없다)');
  else if (!pd0.length) p('- 없음(표별 행 수가 지금 쓰는 그래프와 모두 같음)');
  else {
    p('| 표 | 지난 행 | 지금 행 | 차이 |');
    p('|---|---|---|---|');
    for (const d of pd0) p(`| ${d.table} | ${d.prev ?? '-'} | ${d.now ?? '-'} | ${d.diff == null ? '-' : d.diff > 0 ? `+${d.diff}` : d.diff} |`);
  }
  p();
  const ic = rep.input_counts;
  p(`- 입력 수: 장면 ${ic.scenes} · 이야기 ${ic.titles} · 원문 줄 ${ic.scene_lines} · 확정본 D ${ic.D} · C ${ic.C}${ic.hook_answers ? `(+손 규칙 ${ic.hook_answers})` : ''} · B ${ic.B} · 등록부 ${ic.registry} · 공식 표 ${ic.official} · 표기 묶음 ${ic.terms} · A-2 판정 ${ic.a2} · 미해결 단서 ${ic.open_hooks}`);
  p(`- 근거 인용 대조: 기록 근거 ${rep.quote_check.checked}줄 묶음 대조, 안 맞는 기록 ${rep.quote_check.mismatched} · 대안 근거 ${rep.quote_check.alt_checked} 대조, 안 맞음 ${rep.quote_check.alt_mismatched}(경고)`);
  p();
  // 2
  p('## 2. 뺀 기록(excluded)');
  p();
  if (!rep.excluded.length) p('- 없음(needs_revalidation 0 · quote_mismatch 0)');
  for (const x of rep.excluded) p(`- ${x.kind} ${x.link_id} — ${x.reason}: ${cell(x.detail)}`);
  p();
  // 3
  p('## 3. 이야기별 반영 단계');
  p();
  p(`- ${Object.entries(rep.graph_levels.counts).sort(([a], [b]) => cmpStr(a, b)).map(([k, v]) => `${k} ${v}`).join(' · ')}`);
  const gl = rep.graph_levels;
  p(`- 기대값(Pass 3 확정본이 다룬 증분 ${gl.base_increment}까지의 이야기는 모두 pass3, 그 뒤 증분의 새 이야기 ${gl.pending_titles.length}개만 예외)과 ${gl.matches_expectation ? '같음' : '**다름**'}`);
  p();
  if (rep.graph_levels.not_pass3.length) {
    p('| 이야기 | 단계 | 까닭 |');
    p('|---|---|---|');
    for (const t of rep.graph_levels.not_pass3) p(`| ${t.title_id} | ${t.level} | ${cell(t.why)} |`);
    p();
  }
  // 4
  const s = rep.surfaces;
  p('## 4. 이름만 있는 끝점 — 사용자 확인용');
  p();
  p(`- 끝점 ${s.endpoints}곳(${Object.entries(s.endpoint_forms).sort(([a], [b]) => cmpStr(a, b)).map(([k, v]) => `${FORM_NAME[k] ?? k} ${v}`).join(' · ')}) · 주장한 사람 ${s.claimants}곳 · 대상 ${s.nodes}개 · 전체 대상으로 둔 이름(global_surfaces) ${s.global_surfaces.length} · 손 연결(surface_links)로 대상에 이은 곳 ${s.linked ?? 0}(아래 표에서 뺌)`);
  p(`- 여러 이야기에 나오는 이름 **${s.multi_title.length}개**. \`global_surfaces\`에 넣을 이름을 사용자가 정한다(넣으면 전체에서 한 대상).`);
  p();
  p('| 이름 | 키 꼴 | 이야기 수 | 기록 수 | 이야기 | 대표 기록 |');
  p('|---|---|---|---|---|---|');
  for (const x of s.multi_title) {
    const ex = x.examples.map((e) => `${e.link_id}(${e.side === 'claimant' ? '주장' : e.side === 'subject' ? '주체' : '대상'}, 상대 ${e.other ?? '-'}, ${e.relation_type})`).join('<br>');
    p(`| ${cell(x.name)}${x.global ? ' (전체)' : ''} | ${x.forms.map((f) => FORM_NAME[f] ?? f).join('·')} | ${x.title_count} | ${x.record_count} | ${x.titles.map(cell).join(', ')} | ${cell(ex)} |`);
  }
  p();
  p(`### 한 기록이 여러 이야기 메모를 묶어 한 범위로 묶인 것 (${s.unions.length})`);
  p();
  for (const u of s.unions) p(`- ${cell(u.name)} \`${u.node_key}\` — 이야기 ${u.titles.join(', ')} — 묶은 기록 ${u.link_ids.join(', ')}`);
  if (!s.unions.length) p('- 없음');
  p();
  // 5
  p(`## 5. 임시 대상 (${rep.provisional.length})`);
  p();
  for (const x of rep.provisional) p(`- ${cell(x.name)} — ${x.title_id} — ${x.link_ids.join(', ')}`);
  p();
  // 6
  p(`## 6. 이름 하나가 여러 대상을 가리키는 것 (${rep.ambiguous_names.count})`);
  p();
  p('| 이름 | 대상 수 | 대상 |');
  p('|---|---|---|');
  for (const x of rep.ambiguous_names.top) p(`| ${cell(x.names.join(' / '))} | ${x.node_count} | ${cell(x.nodes.slice(0, 8).join(', '))}${x.nodes.length > 8 ? ' …' : ''} |`);
  p();
  // 7
  p(`## 7. 이름으로 닿을 수 없는 대상 (${rep.unnamed_nodes.length})`);
  p();
  for (const k of rep.unnamed_nodes.slice(0, LIST_MAX)) p(`- ${k}`);
  if (!rep.unnamed_nodes.length) p('- 없음');
  p();
  // 8
  p('## 8. 장면 범위 규칙이 바꾼 수');
  p();
  for (const r of rep.scene_rules.rules) p(`- 규칙 ${r.id}: ${r.from} → ${r.to}, 이야기 ${r.titles.join(', ')}, 장면 ${r.scenes}`);
  const st = rep.scene_rules.stats;
  p(`- p1_items 칸별 바꿈: ${Object.entries(st.p1_fields_by_col ?? {}).sort(([a], [b]) => cmpStr(a, b)).map(([k, v]) => `${k} ${v}`).join(' · ') || '-'}`);
  p(`- 출연 행 to로 바꿈 ${st.appearances_changed} · 줄 없는 나눔 장면 출연(두 대상) ${st.appearances_both}행 · p1_items 칸 바꿈 ${st.p1_fields_changed} · 줄 없어 못 가른 p1 칸 ${st.p1_fields_split_no_line} · A-2 별칭 대상 바꿈 ${st.alias_a2_changed} · scene_rule 이름 ${st.names_added}`);
  p();
  // 8-2: 손 연결
  const hl = rep.hand_links ?? { rules: [], self_loops: [] };
  p(`### 손 연결 (${hl.rules.length})`);
  p();
  if (!hl.rules.length) p('- 없음');
  else {
    p('| 규칙 | 종류 | 이름 → 대상 | 바뀐 자리 | 사라진 표면 대상 |');
    p('|---|---|---|---|---|');
    for (const r of hl.rules) {
      const where = r.kind === 'label_links' ? `장면 ${r.scenes.join(', ')}` : r.kind === 'unknown_links' ? `항목 ${r.items.join(', ')}` : r.kind === 'new_nodes' ? `이야기 ${r.titles.join(', ')}` : r.kind === 'claimant_drops' || r.kind === 'hook_answers' ? `기록 ${r.link_id}` : `이야기 ${r.titles.length}`;
      const nm = `이름 행 ${r.names}${r.names_existing ? `(이미 있음 ${r.names_existing})` : ''}`;
      const changed = r.kind === 'label_links' ? `등장 행 ${r.appearances} · Pass 1 칸 ${r.p1_fields} · 뺀 A-2 판정 ${r.a2_dropped} · ${nm}`
        : r.kind === 'surface_links' ? `기록 ${r.records}: ${r.link_ids.join(', ')} · ${nm}`
          : r.kind === 'new_nodes' ? `쓰는 규칙 ${r.used_by_rules.join(', ') || '-'} · 등장 행 ${r.rows?.appearances ?? 0} · 관계 ${r.rows?.relations ?? 0} · Pass 1 항목 ${r.rows?.p1_items ?? 0} · ${nm}`
            : r.kind === 'unknown_links' ? `Pass 1 항목 정체 칸 ${r.p1_items}`
              : r.kind === 'claimant_drops' ? `뺀 주장자 ${r.drop.join(', ')} · 남은 주장자 ${r.kept}${r.why ? ` · ${r.why}` : ''}`
                : r.kind === 'hook_answers' ? `확신도 ${r.confidence} · 남은 의문 ${r.remaining ? '있음' : '없음'}` : nm;
      p(`| ${cell(r.id)} | ${r.kind} | ${cell(r.surface)} → ${cell(r.to)} (${cell(where)}) | ${cell(changed)} | ${cell(r.vanished_keys.join(', ') || '-')} |`);
    }
  }
  p();
  p(`- 끝점 둘이 같은 대상이 된 기록(오류 아님) ${hl.self_loops.length}${hl.self_loops.length ? `: ${hl.self_loops.map((x) => `${x.link_id}(${x.node_key}, ${x.relation_type})`).join(', ')}` : ''}`);
  p();
  // 9
  p('## 9. 단서 묶음 방식별 분포');
  p();
  p(`표에 넣은 방식: \`${rep.hook_clusters.mode}\``);
  p();
  p('| 방식 | 끝점 | 묶음 | 1 | 2 | 3~5 | 6~10 | 11~50 | 51 이상 | 가장 큰 묶음 |');
  p('|---|---|---|---|---|---|---|---|---|---|');
  for (const [m, v] of Object.entries(rep.hook_clusters.modes)) {
    const d = v.distribution;
    p(`| ${m} | ${v.ends} | ${v.clusters} | ${d['1']} | ${d['2']} | ${d['3~5']} | ${d['6~10']} | ${d['11~50']} | ${d['51 이상']} | ${v.largest} |`);
  }
  p();
  // 10
  p('## 10. Pass 1 이름 풀기');
  p();
  const by = rep.p1_resolution.by;
  const cols = [...new Set(Object.keys(by).map((k) => k.split(':')[0]))].sort(cmpStr);
  const kinds = [...new Set(Object.keys(by).map((k) => k.split(':')[1]))].sort(cmpStr);
  p(`| 칸 | ${kinds.join(' | ')} | 못 풂 |`);
  p(`|---|${kinds.map(() => '---').join('|')}|---|`);
  for (const c of cols) p(`| ${c} | ${kinds.map((k) => by[`${c}:${k}`] ?? 0).join(' | ')} | ${rep.p1_resolution.unresolved[c] ?? 0} |`);
  p();
  p('- `generic`은 A-2가 일반 낱말로 본 표기라 풀지 않은 것(못 풂에 들어 있음). `???`는 세지 않는다.');
  const rc = rep.same_scene_reveal_conflicts ?? [];
  p(`- 장면 안에서 같은 이름표가 서로 다른 대상으로 밝혀져 이름표를 넣지 않은 것(same_scene_reveal) ${rc.length}${rc.length ? `: ${rc.map((x) => `${x.scene_id} '${cell(x.label)}'(${x.targets.map((t) => `${t.key} ${t.item_ids.join('·')}`).join(' / ')})`).join(', ')}` : ''}`);
  p();
  // 11
  p('## 11. 원문이 public/scripts와 다른 장면');
  p();
  const pd = rep.public_diff;
  if (pd.status !== 'ok') p(`- ${pd.status}: ${cell(pd.note)}`);
  else {
    p(`- 다른 장면 ${pd.scenes.length}개 (기대값: guilty_mightybunny_02 한 장면)`);
    for (const x of pd.scenes) p(`- ${x.scene_id} — ${x.kind === 'public_missing' ? 'public/scripts에 없음' : `줄 ${x.lines.join(', ')}${x.line_count.graph !== x.line_count.public ? ` (줄 수 ${x.line_count.graph} / ${x.line_count.public})` : ''}`}`);
    if (pd.public_only?.length) p(`- public/scripts에만 있는 등록 장면 ${pd.public_only.length}: ${pd.public_only.slice(0, 20).join(', ')}`);
  }
  p();
  // 12
  p('## 12. 반영 검사 경고 수(check_report.md에서 옮김, 병합기는 고치지 않음)');
  p();
  for (const [k, v] of Object.entries(rep.check_warnings)) p(`- ${k} ${v}`);
  p();
  p('## 덧붙임');
  p();
  p(`- 대안: ${Object.entries(rep.alternatives.by_kind).map(([k, v]) => `${k} ${v}`).join(' · ')}(alternative_candidates.json 후보 수), nodes에 없는 대안 대상 ${rep.alternatives.unknown.length}: ${rep.alternatives.unknown.map((x) => `${x.link_id} ${x.candidate_key}`).join(', ') || '-'}`);
  p(`- 합쳐져 사라진 ID의 이름(merged_label): ${rep.merged_labels.map((x) => `${x.from}→${x.to} ${x.names}`).join(' · ')}`);
  for (const n of rep.notes ?? []) p(`- 알림: ${cell(n)}`);
  p(`- 입력 해시: ${Object.keys(rep.inputs).length}개(report.json)`);
  p();
  return `${L.join('\n')}\n`;
};

const build = ({ twice, kgDir = KG_DIR }) => {
  const t0 = Date.now();
  const buildDir = path.join(kgDir, 'build');
  fs.mkdirSync(buildDir, { recursive: true });
  for (const f of ['report.json', 'report.md']) fs.rmSync(path.join(buildDir, f), { force: true });
  const inputs = loadInputs();
  const dbPath = path.join(buildDir, DB_NAME);
  const res = bakeGraph(inputs, dbPath);
  const gates = [];
  let twiceSame = null;
  if (twice) {
    const p2 = path.join(buildDir, `twice_${DB_NAME}`);
    const r2 = bakeGraph(inputs, p2);
    fs.rmSync(p2, { force: true });
    twiceSame = r2.contentHash === res.contentHash;
    if (!twiceSame) res.errors.push({ code: 'TWICE', msg: `두 번 구운 내용 해시가 다르다(${res.contentHash} / ${r2.contentHash})` });
  }
  if (!res.errors.length) {
    gates.push(`build 오류 0, 경고 ${res.warnings.length}`);
    if (twice) gates.push('두 번 구운 내용 해시 같음');
  }
  const rep = {
    ...res.report,
    generated_at: new Date().toISOString(),
    elapsed_sec: Math.round((Date.now() - t0) / 100) / 10,
    file_bytes: fs.statSync(dbPath).size,
    table_bytes: tableSizesOf(dbPath),
    twice: Boolean(twice),
    twice_same: twiceSame,
    gates,
    inputs: inputs.inputHashes,
    errors: res.errors,
    warnings: res.warnings,
  };
  fs.writeFileSync(path.join(buildDir, 'report.json'), `${JSON.stringify(rep, null, 2)}\n`);
  fs.writeFileSync(path.join(buildDir, 'report.md'), reportMarkdown(rep));
  console.log(`build: 오류 ${rep.errors.length} · 경고 ${rep.warnings.length} · ${rep.elapsed_sec}초 · ${mb(rep.file_bytes)} · 해시 ${rep.content_hash.slice(0, 12)}${twice ? ` · 두 번 굽기 ${twiceSame ? '같음' : '다름'}` : ''}`);
  console.log('보고서: data/graph/kg/build/report.md');
  return rep.errors.length ? 1 : 0;
};

const main = () => {
  const [cmd, ...args] = process.argv.slice(2);
  if (cmd === 'build') return build({ twice: args.includes('--twice') });
  if (cmd === 'write') {
    const man = writeGraph();
    console.log(`write: ${DB_NAME} 갈아 끼움 · 해시 ${man.content_hash.slice(0, 12)} · manifest.json 씀`);
    return 0;
  }
  if (cmd === 'check') {
    const r = checkGraph({ currentInputs: inputHashes() });
    for (const e of r.errors) console.log(`[오류 ${e.code}] ${e.msg}`);
    for (const w of r.warnings) console.log(`[경고 ${w.code}] ${w.msg}`);
    console.log(`check: 오류 ${r.errors.length} · 경고 ${r.warnings.length}`);
    return r.errors.length ? 1 : 0;
  }
  console.error('쓰는 법: node scripts/graph/kg-build.mjs build [--twice] | check | write');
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
