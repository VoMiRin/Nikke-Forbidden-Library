import path from 'node:path';
import { createHash } from 'node:crypto';
import { scenePath } from '../../lib/pageRoutes.mjs';
import { DEFAULT_SITE_ORIGIN } from '../../lib/seo.mjs';
import { LABELS, openGraph } from '../../scripts/graph/kg-core.mjs';
import { DB_NAME, KG_DIR } from '../../scripts/graph/kg-lib.mjs';
import { DIRECTORY, MISSING, PAGE_VERSION, SITE_NAME, TOPICS, articlePath, groupPath } from '../src/pages.mjs';
import { searchIndex } from '../src/search.mjs';
import { groupLocations } from './pages.mjs';
import { CATEGORIES, storyAliases, storyCatalog, storyInfo } from './stories.mjs';

const TOPIC_KEYS = new Set(Object.keys(TOPICS));
const CHARACTER_LIKE = new Set(['character', 'squad', 'organization', 'faction_or_species']);

const CONTEXT_NOTES = {
  branch: '선택지에 따라 다름',
  roleplay_or_sim: '역할극·시뮬레이션',
  dream_or_hypothetical: '꿈·가정',
};

const REL_PRIORITY = {
  affiliation: 1,
  family_or_origin: 2,
  creator_or_maker: 3,
  superior_subordinate: 4,
  ally_or_partner: 5,
  enemy_or_rival: 6,
  identity_or_role: 7,
  affinity_or_trust: 8,
};

function makeSlugBase(name) {
  const cleaned = name
    .normalize('NFC')
    .replace(/\s+/g, '_')
    .replace(/[^가-힣A-Za-z0-9_-]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '');
  return cleaned || 'item';
}

function cleanRelationText(rationale) {
  if (!rationale) return '';
  let text = rationale.trim();
  if (text.startsWith('상태:')) text = text.slice(3).trim();
  const sep = text.indexOf(' / 선후·근거:');
  if (sep !== -1) text = text.slice(0, sep).trim();
  return text;
}

function cleanHookText(rationale) {
  if (!rationale) return null;
  const text = rationale.trim();
  const qMatch = /^질문:\s*(.+?)\s*\/\s*답:\s*(.+?)(?:\s*\/\s*근거:.*)?$/s.exec(text);
  if (qMatch) {
    return { q: qMatch[1].trim(), a: qMatch[2].trim() };
  }
  return { q: null, a: text };
}

function shortDate(date) {
  return date ? date.slice(0, 7).replace('-', '.') : '';
}

function addMapList(map, key, value) {
  let list = map.get(key);
  if (!list) {
    list = [];
    map.set(key, list);
  }
  list.push(value);
}

function byKoreanTitle(a, b) {
  return a.title.localeCompare(b.title, 'ko') || a.path.localeCompare(b.path);
}

export async function loadDbPages(exploreArticles) {
  const g = openGraph(path.join(KG_DIR, DB_NAME));
  try {
    return buildDbPages(g, exploreArticles);
  } finally {
    g.close();
  }
}

function buildDbPages(g, exploreArticles) {
  const updated = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date());

  // 1. 기본 메타 테이블 일괄 로드
  const titlesById = new Map();
  for (const row of g.all('SELECT title_id, category, category_name, title, title_order, release_date, release_order, scene_count FROM titles')) {
    titlesById.set(row.title_id, row);
  }

  const scenesById = new Map();
  const scenesByTitle = new Map();
  for (const row of g.all('SELECT scene_id, title_id, scene_order, sub_title, line_count, release_date, history_order, chronology_type, is_plot_critical, summary FROM scenes ORDER BY title_id, scene_order')) {
    scenesById.set(row.scene_id, row);
    addMapList(scenesByTitle, row.title_id, row);
  }

  // 2. 노드 및 공개 별칭 로드
  const nodesByKey = new Map();
  const candidates = new Map();
  for (const row of g.all('SELECT node_key, kind, entity_type, name, qualifier FROM nodes')) {
    if (!TOPIC_KEYS.has(row.entity_type)) continue;
    nodesByKey.set(row.node_key, {
      key: row.node_key,
      name: row.name,
      category: row.entity_type,
      qualifier: row.qualifier || null,
      aliases: [],
      slug: null,
    });
  }
  for (const { node_key, name } of g.all(`SELECT DISTINCT n.node_key, n.name FROM names n JOIN nodes USING(node_key)
      WHERE scope = 'global' AND scope_title = '' AND name_kind IN ('canonical','label','merged_label')
      ORDER BY n.name, n.node_key`)) {
    const node = nodesByKey.get(node_key);
    if (!node) continue;
    if (node.name !== name) node.aliases.push(name);
    addMapList(candidates, name, node_key);
  }

  // 이야기 카탈로그
  const stories = storyCatalog(g, candidates);
  for (const story of stories.targets.values()) {
    story.slug = story.key.slice(6); // title:<id> -> <id>
  }

  // 3. 증거 위치(evidence) 일괄 로드
  const evidenceByLink = new Map();
  for (const row of g.all('SELECT link_id, role, scene_id, line_start, line_end FROM evidence ORDER BY link_id, seq')) {
    addMapList(evidenceByLink, row.link_id, {
      scene_id: row.scene_id,
      ranges: row.line_start && row.line_end ? [[row.line_start, row.line_end]] : [],
      branch_option: null,
    });
  }

  // 4. 관계(relations) + 주장자(relation_claimants) 일괄 로드
  const claimantsByLink = new Map();
  for (const row of g.all('SELECT link_id, node_key, name FROM relation_claimants ORDER BY link_id, seq')) {
    addMapList(claimantsByLink, row.link_id, row);
  }

  const relationsByNode = new Map();
  const relationsByTitle = new Map();
  for (const row of g.all(`SELECT link_id, subject_key, target_key, subject_name, target_name, bidirectional,
      relation_type, epistemic_status, context_scope, progression, chain_id, chain_seq, confidence,
      rationale, titles, history_min, history_max, release_min
      FROM relations WHERE confidence != '판단 보류' OR (? AND relation_type = 'affiliation')
      ORDER BY COALESCE(history_min, 999999), COALESCE(release_min, '9999'), COALESCE(chain_seq, 0)`, exploreArticles ? 1 : 0)) {
    const titleIds = JSON.parse(row.titles || '[]');
    const claimants = claimantsByLink.get(row.link_id) ?? [];
    const rel = {
      ...row,
      titleIds,
      claimants: claimants.map(c => c.name),
      byParticipant: claimants.some(c => c.node_key
        ? c.node_key === row.subject_key || c.node_key === row.target_key
        : c.name === row.subject_name || c.name === row.target_name),
      text: cleanRelationText(row.rationale),
      locations: evidenceByLink.get(row.link_id) ?? [],
    };
    if (!rel.locations.length) continue;
    if (nodesByKey.has(row.subject_key)) addMapList(relationsByNode, row.subject_key, rel);
    if (row.target_key !== row.subject_key && nodesByKey.has(row.target_key)) {
      addMapList(relationsByNode, row.target_key, rel);
    }
    for (const tid of titleIds) {
      if (stories.targets.has('title:' + tid)) addMapList(relationsByTitle, tid, rel);
    }
  }

  // 5. 정체(identities) 일괄 로드 (확정/유력 후보만)
  const identitiesByNode = new Map();
  const identitiesByTitle = new Map();
  for (const row of g.all(`SELECT link_id, title_id, verdict, confidence, target_key, target_name, rationale
      FROM identities WHERE verdict = '정체 후보 있음'`)) {
    const locations = evidenceByLink.get(row.link_id) ?? [];
    if (!locations.length) continue;
    const item = { ...row, locations };
    if (nodesByKey.has(row.target_key)) addMapList(identitiesByNode, row.target_key, item);
    if (stories.targets.has('title:' + row.title_id)) addMapList(identitiesByTitle, row.title_id, item);
  }

  // 6. 단서(clh) & 떡밥(hooks, open_hooks) 일괄 로드
  const clhByKeyword = new Map();
  const p1ById = new Map();
  for (const row of g.all(`SELECT item_id, scene_id, line_start, line_end, actor_key, subject_key, target_key, keyword_key, text, in_branch_option
      FROM p1_items WHERE kind = 'clh'`)) {
    p1ById.set(row.item_id, row);
    if (row.keyword_key && nodesByKey.has(row.keyword_key) && row.text) {
      addMapList(clhByKeyword, row.keyword_key, row);
    }
  }

  const endItemByKey = new Map();
  for (const row of g.all('SELECT end_key, item_id, scene_id, line_start, line_end FROM hook_ends')) {
    endItemByKey.set(row.end_key, row);
  }

  // 장면별 등장 노드 (빠른 집계)
  const appearancesByNode = new Map();
  const appearancesByScene = new Map();
  const appearancesByTitle = new Map();
  for (const row of g.all(`SELECT node_key, scene_id, MIN(line_start) AS line_start, MAX(line_end) AS line_end,
      CASE WHEN COUNT(line_start) > 1 THEN json_group_array(json_array(line_start, line_end))
        FILTER (WHERE line_start IS NOT NULL AND line_end IS NOT NULL) END AS cited_ranges,
      MAX(CASE WHEN mode = 'present' THEN 1 ELSE 0 END) AS is_present,
      MAX(mode IN ('present', 'silent')) AS is_direct,
      MAX(mode = 'remote') AS is_remote, MAX(mode = 'author') AS is_author
      FROM appearances GROUP BY node_key, scene_id`)) {
    if (!nodesByKey.has(row.node_key)) continue;
    const scene = scenesById.get(row.scene_id);
    if (!scene) continue;
    // 같은 장면에서 떨어져 언급된 두 위치 사이의 대사는 근거에 포함하지 않는다.
    if (exploreArticles && row.cited_ranges) row.ranges = JSON.parse(row.cited_ranges);
    addMapList(appearancesByNode, row.node_key, row);
    addMapList(appearancesByScene, row.scene_id, row.node_key);
    addMapList(appearancesByTitle, scene.title_id, row.node_key);
  }

  // 연결된 단서 (hooks) -> 관련 노드 & 이야기 매핑
  const hooksByNode = new Map();
  const hooksByTitle = new Map();
  for (const row of g.all(`SELECT link_id, verdict, confidence, subject_end, target_end, rationale, release_min, release_max
      FROM hooks WHERE verdict = '같은 대상' ORDER BY COALESCE(release_max, '') DESC, link_id`)) {
    const locations = evidenceByLink.get(row.link_id) ?? [];
    if (!locations.length) continue;
    const parsed = cleanHookText(row.rationale);
    if (!parsed) continue;
    const hook = { ...row, parsed, locations };
    const touchedTitles = new Set();
    const candidateNodes = new Set();
    const directNodes = new Set();
    for (const endKey of [row.subject_end, row.target_end]) {
      const end = endItemByKey.get(endKey);
      const p1 = end?.item_id ? p1ById.get(end.item_id) : null;
      if (p1) {
        for (const k of [p1.actor_key, p1.subject_key, p1.target_key, p1.keyword_key]) {
          if (k && nodesByKey.has(k)) directNodes.add(k);
        }
      }
    }
    for (const loc of locations) {
      const sc = scenesById.get(loc.scene_id);
      if (sc) touchedTitles.add(sc.title_id);
      for (const nk of appearancesByScene.get(loc.scene_id) ?? []) candidateNodes.add(nk);
    }
    const fullText = `${parsed.q ?? ''} ${parsed.a ?? ''}`;
    for (const nk of directNodes) addMapList(hooksByNode, nk, hook);
    for (const nk of candidateNodes) {
      if (directNodes.has(nk)) continue;
      const node = nodesByKey.get(nk);
      if (node.name.length >= 2 && fullText.includes(node.name)) {
        addMapList(hooksByNode, nk, hook);
      }
    }
    for (const tid of touchedTitles) {
      if (stories.targets.has('title:' + tid)) addMapList(hooksByTitle, tid, hook);
    }
  }

  // 미해결 떡밥 (open_hooks)
  const allOpenHooks = [];
  const openHooksByNode = new Map();
  const openHooksByTitle = new Map();
  const seenOpenKey = new Set();
  for (const row of g.all(`SELECT o.item_id, o.scene_id, o.title_id, o.clue_category, o.keyword, o.status, o.note,
      p.line_start, p.line_end, p.actor_key, p.subject_key, p.target_key, p.keyword_key, p.in_branch_option
      FROM open_hooks o LEFT JOIN p1_items p ON p.item_id = o.item_id
      WHERE o.note IS NOT NULL AND trim(o.note) != ''`)) {
    const dedup = `${row.title_id}|${row.note.trim()}`;
    if (seenOpenKey.has(dedup)) continue;
    seenOpenKey.add(dedup);
    const locations = [{
      scene_id: row.scene_id,
      ranges: row.line_start && row.line_end ? [[row.line_start, row.line_end]] : [],
      branch_option: null,
    }];
    const item = { ...row, locations };
    allOpenHooks.push(item);
    if (stories.targets.has('title:' + row.title_id)) addMapList(openHooksByTitle, row.title_id, item);

    const directNodes = new Set();
    for (const k of [row.actor_key, row.subject_key, row.target_key, row.keyword_key]) {
      if (k && nodesByKey.has(k)) directNodes.add(k);
    }
    const text = `${row.keyword ?? ''} ${row.note ?? ''}`;
    for (const nk of directNodes) addMapList(openHooksByNode, nk, item);
    for (const nk of appearancesByScene.get(row.scene_id) ?? []) {
      if (directNodes.has(nk)) continue;
      const node = nodesByKey.get(nk);
      if (node.name.length >= 2 && text.includes(node.name)) {
        addMapList(openHooksByNode, nk, item);
      }
    }
  }

  // 7. 내용이 있는 활성 노드 선별 및 고유 slug 할당
  const usedSlugs = new Set([...stories.targets.values()].map(s => s.slug));
  usedSlugs.add('세계관_연표');
  usedSlugs.add('미해결_떡밥_모음');

  const activeNodes = [];
  for (const node of nodesByKey.values()) {
    const hasData = (relationsByNode.get(node.key)?.length ?? 0) > 0
      || (identitiesByNode.get(node.key)?.length ?? 0) > 0
      || (clhByKeyword.get(node.key)?.length ?? 0) > 0
      || (appearancesByNode.get(node.key)?.length ?? 0) > 0
      || (hooksByNode.get(node.key)?.length ?? 0) > 0
      || (openHooksByNode.get(node.key)?.length ?? 0) > 0;
    if (!hasData) continue;
    activeNodes.push(node);
  }

  // 이름 중복 처리 시 중요도(등장+관계 수)가 높은 노드가 깔끔한 기본 주소를 먼저 받도록 정렬
  activeNodes.sort((a, b) => {
    const score = n => (relationsByNode.get(n.key)?.length ?? 0) * 5 + (appearancesByNode.get(n.key)?.length ?? 0);
    return score(b) - score(a) || a.name.localeCompare(b.name, 'ko');
  });

  const nameCount = new Map();
  for (const node of activeNodes) nameCount.set(node.name, (nameCount.get(node.name) ?? 0) + 1);

  for (const node of activeNodes) {
    const base = makeSlugBase(node.name);
    let slug = base;
    if (usedSlugs.has(slug)) slug = `${base}_${node.category}`;
    let n = 2;
    while (usedSlugs.has(slug)) slug = `${base}_${node.category}_${n++}`;
    usedSlugs.add(slug);
    node.slug = slug;
    node.displayTitle = nameCount.get(node.name) > 1
      ? `${node.name} (${TOPICS[node.category]})` : node.name;
  }

  // 탐색 시안에서 실제 인용된 구간만 원문 미리보기에 등록한다.
  const excerpts = new Map();
  function sceneSource(location) {
    const scene = scenesById.get(location.scene_id);
    const title = scene ? titlesById.get(scene.title_id) : null;
    if (!scene || !title) return null;
    const { scene_id, ranges } = location;
    let excerpt;
    if (exploreArticles && ranges.length
      && ranges.every(([a, b]) => a >= 1 && a <= b && b <= scene.line_count)
      && !(ranges.length === 1 && ranges[0][0] === 1 && ranges[0][1] === scene.line_count)) {
      excerpt = createHash('sha256').update(JSON.stringify([scene_id, ranges])).digest('hex').slice(0, 16);
      excerpts.set(excerpt, { scene_id, ranges });
    }
    return {
      title: [title.title, scene.sub_title].filter(Boolean).join(' · '),
      url: DEFAULT_SITE_ORIGIN + scenePath(title.category, location.scene_id),
      ranges, excerpt,
      option: location.branch_option?.option_text,
    };
  }

  function makePageBuilder(selfSlug) {
    const evidence = [];
    const links = new Set();
    let pNum = 0;

    function cite(locations) {
      const sources = groupLocations(locations).map(sceneSource).filter(Boolean);
      if (!sources.length) return 0;
      return evidence.push(sources);
    }

    function linkTo(text, slug) {
      if (!slug || slug === selfSlug) return { text };
      const targetPath = articlePath(slug);
      links.add(targetPath);
      return { text, path: targetPath };
    }

    function nodePart(nodeKey, fallbackName) {
      const target = nodesByKey.get(nodeKey);
      if (!target) return { text: fallbackName ?? nodeKey };
      return linkTo(target.name, target.slug);
    }

    function storyPart(titleId) {
      const st = stories.targets.get('title:' + titleId);
      if (!st) {
        const raw = titlesById.get(titleId);
        return { text: raw ? raw.title : titleId };
      }
      return linkTo(stories.displayTitle(st), st.slug);
    }

    function para(parts, locations, interpretation = false) {
      const citation = cite(locations);
      if (!citation) return null;
      return { number: ++pNum, interpretation, parts, citation };
    }

    return { evidence, links, cite, linkTo, nodePart, storyPart, para };
  }

  if (exploreArticles) {
    const result = assembleDb(exploreArticles({
      g, updated, activeNodes, nodesByKey, stories, makePageBuilder, sceneSource, titlesById, scenesById, scenesByTitle,
      relationsByNode, relationsByTitle, identitiesByNode, identitiesByTitle, clhByKeyword,
      appearancesByNode, appearancesByTitle, hooksByNode, hooksByTitle, openHooksByNode, openHooksByTitle, allOpenHooks,
    }));
    return { ...result, excerpts };
  }

  const articles = [];

  // 8. 인물·조직·세계관(Topic) 페이지 생성
  for (const node of activeNodes) {
    const b = makePageBuilder(node.slug);
    const rels = relationsByNode.get(node.key) ?? [];
    const idents = identitiesByNode.get(node.key) ?? [];
    const clhs = clhByKeyword.get(node.key) ?? [];
    const apps = appearancesByNode.get(node.key) ?? [];
    const hooks = hooksByNode.get(node.key) ?? [];
    const openHooks = openHooksByNode.get(node.key) ?? [];

    // 인포박스 구성
    const infobox = [];
    if (node.qualifier) {
      infobox.push({ label: '설명', items: [{ parts: [{ text: node.qualifier }], notes: [] }] });
    }
    if (node.aliases.length) {
      infobox.push({
        label: '별칭',
        items: [{ parts: [{ text: node.aliases.slice(0, 6).join(' · ') }], notes: [] }],
      });
    }

    // 인포박스용 핵심 관계: (상대, relation_type)별 최신 1건만 추려서 최대 20건 표시
    const latestByPairType = new Map();
    for (const rel of rels) {
      const partnerKey = rel.subject_key === node.key ? rel.target_key : rel.subject_key;
      const key = `${partnerKey}|${rel.relation_type}`;
      const prev = latestByPairType.get(key);
      const isBetter = !prev
        || (rel.epistemic_status === 'established' && prev.epistemic_status !== 'established')
        || ((rel.history_max ?? 0) >= (prev.history_max ?? 0));
      if (isBetter) latestByPairType.set(key, rel);
    }
    const infoboxRels = [...latestByPairType.values()]
      .sort((x, y) => (REL_PRIORITY[x.relation_type] ?? 99) - (REL_PRIORITY[y.relation_type] ?? 99)
        || (y.epistemic_status === 'established') - (x.epistemic_status === 'established'))
      .slice(0, 20);

    const groupedInfo = new Map();
    for (const rel of infoboxRels) {
      const fact = rel.context_scope === 'canon' && rel.epistemic_status === 'established' && rel.confidence !== '가능성';
      const plainAff = rel.relation_type === 'affiliation' && rel.context_scope === 'canon' && rel.confidence === '유력한 해석';
      const notes = [];
      if (!fact && !plainAff) {
        for (const name of rel.claimants) notes.push(`${name}의 주장`);
        if (rel.confidence === '가능성') notes.push('확실하지 않음');
        if (CONTEXT_NOTES[rel.context_scope]) notes.push(CONTEXT_NOTES[rel.context_scope]);
      }
      let label = LABELS.relation_type[rel.relation_type] ?? rel.relation_type;
      let parts;
      if (rel.subject_key === node.key) {
        parts = [b.nodePart(rel.target_key, rel.target_name)];
      } else if (rel.bidirectional) {
        parts = [b.nodePart(rel.subject_key, rel.subject_name)];
      } else if (rel.relation_type === 'affiliation') {
        label = '구성원';
        parts = [b.nodePart(rel.subject_key, rel.subject_name)];
      } else {
        parts = [b.nodePart(rel.subject_key, rel.subject_name), { text: ' → ' }, { text: node.name }];
      }
      const citation = b.cite(rel.locations);
      if (!citation) continue;
      addMapList(groupedInfo, label, { parts, notes, citation });
    }
    for (const [label, items] of groupedInfo) infobox.push({ label, items });

    // 본문 절(sections) 구성
    const sections = [];

    // 절 1: 개요 및 단서 (clh)
    if (clhs.length) {
      const paras = [];
      const seenText = new Set();
      for (const clh of clhs.slice(0, 30)) {
        const clean = clh.text.trim();
        if (seenText.has(clean)) continue;
        seenText.add(clean);
        const scene = scenesById.get(clh.scene_id);
        const parts = scene
          ? [{ text: '[' }, b.storyPart(scene.title_id), { text: '] ' + clean }]
          : [{ text: clean }];
        const p = b.para(parts, [{
          scene_id: clh.scene_id,
          ranges: clh.line_start && clh.line_end ? [[clh.line_start, clh.line_end]] : [],
          branch_option: null,
        }]);
        if (p) paras.push(p);
      }
      if (paras.length) sections.push({ title: '개요 및 작중 단서', paragraphs: paras, children: [] });
    }

    // 절 2: 관계 (상대방별로 묶어 변화 순서대로 표시)
    if (rels.length) {
      const byPartner = new Map();
      for (const rel of rels) {
        const partnerKey = rel.subject_key === node.key ? rel.target_key : rel.subject_key;
        const partnerName = rel.subject_key === node.key ? rel.target_name : rel.subject_name;
        let group = byPartner.get(partnerKey);
        if (!group) {
          group = { partnerKey, partnerName, items: [] };
          byPartner.set(partnerKey, group);
        }
        group.items.push(rel);
      }
      const groups = [...byPartner.values()]
        .sort((a, b2) => b2.items.length - a.items.length || a.partnerName.localeCompare(b2.partnerName, 'ko'));

      const majorGroups = groups.filter(gr => gr.items.length >= 2).slice(0, 12);
      const minorGroups = groups.filter(gr => !majorGroups.includes(gr)).slice(0, 30);

      const children = [];
      for (const gr of majorGroups) {
        const paras = [];
        for (const rel of gr.items.slice(0, 10)) {
          const firstTitle = rel.titleIds[0];
          const typeLabel = LABELS.relation_type[rel.relation_type] ?? rel.relation_type;
          const prefix = [];
          if (firstTitle) prefix.push({ text: '[' }, b.storyPart(firstTitle), { text: ` · ${typeLabel}] ` });
          else prefix.push({ text: `[${typeLabel}] ` });
          if (rel.epistemic_status === 'claimed' && rel.claimants.length) {
            prefix.push({ text: `(${rel.claimants.join(', ')}의 주장) ` });
          }
          const p = b.para([...prefix, { text: rel.text }], rel.locations);
          if (p) paras.push(p);
        }
        if (paras.length) {
          children.push({ title: `${gr.partnerName} (${gr.items.length}건)`, paragraphs: paras, children: [] });
        }
      }

      const directParas = [];
      for (const gr of minorGroups) {
        const rel = gr.items[0];
        const typeLabel = LABELS.relation_type[rel.relation_type] ?? rel.relation_type;
        const parts = [
          b.nodePart(gr.partnerKey, gr.partnerName),
          { text: ` (${typeLabel}) — ${rel.text}` },
        ];
        const p = b.para(parts, rel.locations);
        if (p) directParas.push(p);
      }
      if (children.length || directParas.length) {
        sections.push({ title: '관계', paragraphs: directParas, children });
      }
    }

    // 절 3: 정체 (Article.tsx에서 자동으로 접힌 상태)
    if (idents.length) {
      const paras = [];
      for (const idItem of idents) {
        const parts = [
          { text: '[' }, b.storyPart(idItem.title_id),
          { text: ` · ${idItem.confidence}] ${idItem.rationale}` },
        ];
        const p = b.para(parts, idItem.locations);
        if (p) paras.push(p);
      }
      if (paras.length) sections.push({ title: '정체', paragraphs: paras, children: [] });
    }

    // 절 4: 작중 행적 / 작중 언급 (세계관 시간순 정렬)
    if (apps.length) {
      const byTitle = new Map();
      for (const app of apps) {
        const scene = scenesById.get(app.scene_id);
        const title = scene ? titlesById.get(scene.title_id) : null;
        if (!scene || !title || !stories.targets.has('title:' + title.title_id)) continue;
        let bucket = byTitle.get(title.title_id);
        if (!bucket) {
          bucket = { title, minHistory: Infinity, scenes: [] };
          byTitle.set(title.title_id, bucket);
        }
        if (scene.history_order != null && scene.history_order < bucket.minHistory) {
          bucket.minHistory = scene.history_order;
        }
        bucket.scenes.push({ scene, app });
      }
      const orderedTitles = [...byTitle.values()].sort((a, b2) =>
        a.minHistory - b2.minHistory
        || (a.title.release_date ?? '9999').localeCompare(b2.title.release_date ?? '9999')
        || a.title.title_order - b2.title.title_order);

      const isChar = CHARACTER_LIKE.has(node.category);
      const bucketed = new Map([
        ['메인 스토리', []],
        ['이벤트·사이드 스토리', []],
        ['에피소드·기타', []],
      ]);

      const maxPerStory = orderedTitles.length > 25 ? 2 : orderedTitles.length > 10 ? 3 : 5;
      for (const entry of orderedTitles.slice(0, 80)) {
        entry.scenes.sort((a, b2) => a.scene.scene_order - b2.scene.scene_order);
        const critical = entry.scenes.filter(s => s.scene.is_plot_critical);
        const chosen = (critical.length ? critical : entry.scenes).slice(0, maxPerStory);
        const groupName = entry.title.category === 'main_story'
          ? '메인 스토리'
          : (entry.title.category === 'event_stories' || entry.title.category === 'side_story')
            ? '이벤트·사이드 스토리'
            : '에피소드·기타';
        const targetList = bucketed.get(groupName);
        for (const { scene, app } of chosen) {
          const text = scene.summary?.trim();
          if (!text) continue;
          const sub = scene.sub_title ? ` · ${scene.sub_title}` : '';
          const parts = [{ text: '[' }, b.storyPart(entry.title.title_id), { text: `${sub}] ${text}` }];
          const ranges = !isChar && app.line_start && app.line_end ? [[app.line_start, app.line_end]] : [];
          const p = b.para(parts, [{ scene_id: scene.scene_id, ranges, branch_option: null }]);
          if (p) targetList.push(p);
        }
      }

      const nonEmptyBuckets = [...bucketed.entries()].filter(([, list]) => list.length);
      if (nonEmptyBuckets.length === 1) {
        sections.push({ title: isChar ? '작중 행적' : '작중 언급', paragraphs: nonEmptyBuckets[0][1], children: [] });
      } else if (nonEmptyBuckets.length > 1) {
        sections.push({
          title: isChar ? '작중 행적' : '작중 언급',
          paragraphs: [],
          children: nonEmptyBuckets.map(([title, paragraphs]) => ({ title, paragraphs, children: [] })),
        });
      }
    }

    // 절 5: 복선 (해결된 떡밥 + 미해결 단서 — Article.tsx에서 자동으로 접힌 상태)
    if (hooks.length || openHooks.length) {
      const children = [];
      if (hooks.length) {
        const paras = [];
        for (const h of hooks.slice(0, 25)) {
          const span = h.release_min && h.release_max && h.release_min !== h.release_max
            ? `[${shortDate(h.release_min)} → ${shortDate(h.release_max)}] `
            : h.release_min ? `[${shortDate(h.release_min)}] ` : '';
          const text = h.parsed.q ? `${span}Q. ${h.parsed.q} → A. ${h.parsed.a}` : `${span}${h.parsed.a}`;
          const p = b.para([{ text }], h.locations);
          if (p) paras.push(p);
        }
        if (paras.length) children.push({ title: '해결된 복선', paragraphs: paras, children: [] });
      }
      if (openHooks.length) {
        const paras = [];
        for (const oh of openHooks.slice(0, 25)) {
          const kw = oh.keyword ? `${oh.keyword} — ` : '';
          const parts = [{ text: '[' }, b.storyPart(oh.title_id), { text: `] ${kw}${oh.note}` }];
          const p = b.para(parts, oh.locations);
          if (p) paras.push(p);
        }
        if (paras.length) children.push({ title: '미해결 단서', paragraphs: paras, children: [] });
      }
      if (children.length) sections.push({ title: '복선', paragraphs: [], children });
    }

    if (!sections.length) {
      sections.push({
        title: '기록',
        paragraphs: [],
        children: [],
      });
    }

    const numbered = numberSections(sections);
    const page = {
      version: PAGE_VERSION,
      kind: 'article',
      title: node.displayTitle,
      path: articlePath(node.slug),
      updated,
      category: node.category,
      infobox,
      sections: numbered,
      evidence: b.evidence,
      related: [],
    };
    const aliases = node.aliases.filter(a => a !== node.displayTitle);
    if (node.name !== node.displayTitle && !aliases.includes(node.name)) aliases.unshift(node.name);
    articles.push({ page, links: b.links, aliases, order: 0 });
  }

  // 9. 이야기(Story) 페이지 생성
  const storyLookup = {
    stories,
    resolve: key => stories.targets.get(key),
  };

  for (const story of stories.targets.values()) {
    const titleId = story.key.slice(6);
    const titleScenes = scenesByTitle.get(titleId) ?? [];
    if (!titleScenes.length) continue;

    const b = makePageBuilder(story.slug);
    const displayTitle = stories.displayTitle(story);
    const infobox = storyInfo(story, storyLookup, ({ text, slug }) => b.linkTo(text, slug));

    const sections = [];

    // 등장인물 및 관련 설정 (출현 빈도 상위)
    const freq = new Map();
    for (const nk of appearancesByTitle.get(titleId) ?? []) {
      freq.set(nk, (freq.get(nk) ?? 0) + 1);
    }
    const topNodes = [...freq.entries()]
      .sort((a, b2) => b2[1] - a[1])
      .slice(0, 24)
      .map(([nk]) => nk);
    if (topNodes.length) {
      const parts = [];
      topNodes.forEach((nk, i) => {
        if (i) parts.push({ text: ' · ' });
        parts.push(b.nodePart(nk));
      });
      const p = b.para(parts, [{ scene_id: titleScenes[0].scene_id, ranges: [], branch_option: null }]);
      if (p) sections.push({ title: '주요 등장인물 및 설정', paragraphs: [p], children: [] });
    }

    // 장면별 줄거리
    const sceneParas = [];
    for (const sc of titleScenes) {
      if (!sc.summary?.trim()) continue;
      const prefix = sc.sub_title ? `[${sc.sub_title}] ` : '';
      const p = b.para([{ text: `${prefix}${sc.summary.trim()}` }], [{
        scene_id: sc.scene_id,
        ranges: [],
        branch_option: null,
      }]);
      if (p) sceneParas.push(p);
    }
    if (sceneParas.length) sections.push({ title: '장면별 줄거리', paragraphs: sceneParas, children: [] });

    // 이 이야기의 주요 관계
    const titleRels = relationsByTitle.get(titleId) ?? [];
    if (titleRels.length) {
      const paras = [];
      for (const rel of titleRels.slice(0, 30)) {
        const typeLabel = LABELS.relation_type[rel.relation_type] ?? rel.relation_type;
        const parts = [
          b.nodePart(rel.subject_key, rel.subject_name),
          { text: rel.bidirectional ? ' ↔ ' : ' → ' },
          b.nodePart(rel.target_key, rel.target_name),
          { text: ` (${typeLabel}) — ${rel.text}` },
        ];
        const p = b.para(parts, rel.locations);
        if (p) paras.push(p);
      }
      if (paras.length) sections.push({ title: '주요 관계', paragraphs: paras, children: [] });
    }

    // 이 이야기의 정체
    const titleIdents = identitiesByTitle.get(titleId) ?? [];
    if (titleIdents.length) {
      const paras = [];
      for (const idItem of titleIdents) {
        const parts = [
          b.nodePart(idItem.target_key, idItem.target_name),
          { text: ` (${idItem.confidence}) — ${idItem.rationale}` },
        ];
        const p = b.para(parts, idItem.locations);
        if (p) paras.push(p);
      }
      if (paras.length) sections.push({ title: '정체', paragraphs: paras, children: [] });
    }

    // 이 이야기의 복선
    const tHooks = hooksByTitle.get(titleId) ?? [];
    const tOpen = openHooksByTitle.get(titleId) ?? [];
    if (tHooks.length || tOpen.length) {
      const children = [];
      if (tHooks.length) {
        const paras = [];
        for (const h of tHooks.slice(0, 25)) {
          const text = h.parsed.q ? `Q. ${h.parsed.q} → A. ${h.parsed.a}` : h.parsed.a;
          const p = b.para([{ text }], h.locations);
          if (p) paras.push(p);
        }
        if (paras.length) children.push({ title: '해결된 복선', paragraphs: paras, children: [] });
      }
      if (tOpen.length) {
        const paras = [];
        for (const oh of tOpen) {
          const kw = oh.keyword ? `${oh.keyword} — ` : '';
          const p = b.para([{ text: `${kw}${oh.note}` }], oh.locations);
          if (p) paras.push(p);
        }
        if (paras.length) children.push({ title: '미해결 단서', paragraphs: paras, children: [] });
      }
      if (children.length) sections.push({ title: '복선', paragraphs: [], children });
    }

    const page = {
      version: PAGE_VERSION,
      kind: 'article',
      title: displayTitle,
      path: articlePath(story.slug),
      updated: story.date || updated,
      category: story.category,
      infobox,
      sections: numberSections(sections),
      evidence: b.evidence,
      related: [],
    };
    articles.push({ page, links: b.links, aliases: storyAliases(story, displayTitle), order: story.order });
  }

  // 10. 특수 허브 페이지 2종: 세계관 연표 & 미해결 떡밥 모음
  articles.push(buildWorldTimelineHub({ stories, titlesById, scenesByTitle, makePageBuilder, updated }));
  articles.push(buildOpenHooksHub({ allOpenHooks, titlesById, makePageBuilder, updated }));

  return assembleDb(articles);
}

function buildWorldTimelineHub({ stories, titlesById, scenesByTitle, makePageBuilder, updated }) {
  const b = makePageBuilder('세계관_연표');
  const timeline = [];
  for (const story of stories.targets.values()) {
    const titleId = story.key.slice(6);
    const scs = scenesByTitle.get(titleId) ?? [];
    const orders = scs.map(s => s.history_order).filter(n => n != null);
    if (!orders.length) continue;
    const minH = Math.min(...orders);
    const firstSummary = scs.find(s => s.is_plot_critical && s.summary)?.summary ?? scs.find(s => s.summary)?.summary ?? '';
    timeline.push({ story, titleId, minH, firstScene: scs[0], firstSummary });
  }
  timeline.sort((a, b2) => a.minH - b2.minH || a.story.order - b2.story.order);

  const past = [];
  const mainEra = [];
  for (const item of timeline) {
    const raw = titlesById.get(item.titleId);
    const cat = raw?.category_name ?? '';
    const date = item.story.date ? ` (${item.story.date})` : '';
    const parts = [
      { text: `[${cat}] ` },
      b.storyPart(item.titleId),
      { text: `${date}${item.firstSummary ? ' — ' + item.firstSummary : ''}` },
    ];
    const p = b.para(parts, [{ scene_id: item.firstScene.scene_id, ranges: [], branch_option: null }]);
    if (!p) continue;
    if (item.minH < 100) past.push(p);
    else mainEra.push(p);
  }

  const sections = [];
  if (past.length) sections.push({ title: '과거 편 (메인 스토리 이전)', paragraphs: past, children: [] });
  if (mainEra.length) sections.push({ title: '현재 편 (지휘관 부임 이후)', paragraphs: mainEra, children: [] });

  const page = {
    version: PAGE_VERSION,
    kind: 'article',
    title: '세계관 연표',
    path: articlePath('세계관_연표'),
    updated,
    category: 'event',
    infobox: [
      { label: '수록 이야기', items: [{ parts: [{ text: `${timeline.length}편 (작중 시간순)` }], notes: [] }] },
    ],
    sections: numberSections(sections),
    evidence: b.evidence,
    related: [],
  };
  return { page, links: b.links, aliases: ['연표', '타임라인', '역사', '스토리 순서'], order: -1 };
}

function buildOpenHooksHub({ allOpenHooks, titlesById, makePageBuilder, updated }) {
  const b = makePageBuilder('미해결_떡밥_모음');
  const groups = new Map();
  for (const oh of allOpenHooks) {
    const title = titlesById.get(oh.title_id);
    const catName = title?.category_name ?? '기타';
    addMapList(groups, catName, { oh, title });
  }

  const order = ['메인 스토리', '이벤트 스토리', '사이드 스토리', '니케 에피소드'];
  const sortedCats = [...groups.keys()].sort((a, b2) => {
    const ia = order.indexOf(a);
    const ib = order.indexOf(b2);
    if (ia !== -1 || ib !== -1) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    return a.localeCompare(b2, 'ko');
  });

  const sections = [];
  for (const catName of sortedCats) {
    const list = groups.get(catName);
    list.sort((a, b2) => (b2.title?.title_order ?? 0) - (a.title?.title_order ?? 0));
    const paras = [];
    for (const { oh } of list) {
      const kw = oh.keyword ? `${oh.keyword} — ` : '';
      const parts = [{ text: '[' }, b.storyPart(oh.title_id), { text: `] ${kw}${oh.note}` }];
      const p = b.para(parts, oh.locations);
      if (p) paras.push(p);
    }
    if (paras.length) sections.push({ title: `${catName} (${paras.length}건)`, paragraphs: paras, children: [] });
  }

  const page = {
    version: PAGE_VERSION,
    kind: 'article',
    title: '미해결 떡밥 모음',
    path: articlePath('미해결_떡밥_모음'),
    updated,
    category: 'concept',
    infobox: [
      { label: '수록 단서', items: [{ parts: [{ text: `${allOpenHooks.length}건` }], notes: [] }] },
    ],
    sections: numberSections(sections),
    evidence: b.evidence,
    related: [],
  };
  return { page, links: b.links, aliases: ['떡밥', '떡밥관', '미해결 단서', '미스터리'], order: -1 };
}

function numberSections(sections, prefix = '') {
  return sections.map((s, i) => {
    const number = prefix ? `${prefix}.${i + 1}` : String(i + 1);
    return {
      title: s.title,
      number,
      paragraphs: s.paragraphs ?? [],
      children: numberSections(s.children ?? [], number),
    };
  });
}

function assembleDb(articles) {
  const pages = new Map();
  const related = new Map(articles.map(({ page }) => [page.path, new Set()]));
  for (const { page, links } of articles) {
    pages.set(page.path, page);
    for (const target of links) {
      if (!related.has(target)) continue;
      related.get(page.path).add(target);
      related.get(target).add(page.path);
    }
  }
  for (const { page } of articles) {
    page.related = [...related.get(page.path)]
      .map(p => ({ path: p, title: pages.get(p).title }))
      .sort(byKoreanTitle)
      .slice(0, 24);
  }

  // 사이드바 최근 문서에 핵심 허브·대표 인물들이 먼저 보이게 구성
  const featuredPaths = [
    articlePath('세계관_연표'),
    articlePath('미해결_떡밥_모음'),
    articlePath('도로시'),
    articlePath('라피'),
    articlePath('1차_랩쳐_침공'),
    articlePath('event_stories__over_zone'),
  ];
  const recentItems = [];
  for (const fp of featuredPaths) {
    const p = pages.get(fp);
    if (p) recentItems.push({ path: p.path, title: p.title, updated: p.updated });
  }
  if (recentItems.length < 6) {
    for (const { page } of articles) {
      if (recentItems.some(r => r.path === page.path)) continue;
      recentItems.push({ path: page.path, title: page.title, updated: page.updated });
      if (recentItems.length >= 6) break;
    }
  }

  const groups = Object.keys(CATEGORIES).map(key => {
    const topic = Object.hasOwn(TOPICS, key);
    const entries = articles
      .filter(({ page }) => page.category === key)
      .sort((a, b) => topic ? byKoreanTitle(a.page, b.page) : a.order - b.order)
      .map(({ page: { title, path: p, updated }, aliases }) => ({
        title, path: p, updated, aliases: topic ? aliases : undefined,
      }));
    const group = { key, count: entries.length, items: entries };
    const gp = groupPath(key);
    pages.set(gp, { version: PAGE_VERSION, kind: 'category', title: CATEGORIES[key], path: gp, group });
    return group;
  });

  const home = groups
    .filter(group => group.count || !Object.hasOwn(TOPICS, group.key))
    .map(({ key, count }) => ({ key, count }));

  pages.set('/', { version: PAGE_VERSION, kind: 'home', title: SITE_NAME, path: '/', groups: home });
  pages.set(DIRECTORY, { version: PAGE_VERSION, kind: 'directory', title: '문서 목록', path: DIRECTORY, groups });
  pages.set(MISSING, { version: PAGE_VERSION, kind: 'missing', title: '문서를 찾을 수 없습니다.', path: MISSING });

  return {
    pages,
    recent: { version: PAGE_VERSION, items: recentItems },
    index: searchIndex(articles),
  };
}
