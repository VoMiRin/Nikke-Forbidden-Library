import path from 'node:path';
import { createHash } from 'node:crypto';
import { LABELS, openGraph } from '../../scripts/graph/kg-core.mjs';
import { DB_NAME, KG_DIR } from '../../scripts/graph/kg-lib.mjs';
import { PAGE_VERSION, articlePath, excerptPath } from '../src/pages.mjs';
import { storyAliases } from './stories.mjs';
import { createInlineRefs } from './inline-refs.mjs';

// 장면 전체나 떨어진 두 인용 사이의 대사를 읽지 않는다.
function readExcerpt(db, excerpt) {
  if (!excerpt?.ranges.length) return [];
  return excerpt.ranges.flatMap(([from, to]) =>
    db.all(`SELECT line_no AS n, text, speaker, branch_option FROM scene_lines
      WHERE scene_id = ? AND line_no BETWEEN ? AND ? ORDER BY line_no`, excerpt.scene_id, from, to)
      .map(({ branch_option, ...line }) => ({ ...line, branch: option(branch_option)?.option_text })));
}

// 문서에서 등록한 인용만 내보낸다. 브라우저는 장면 ID나 줄 범위를 지정할 수 없다.
export function* excerptFiles(excerpts) {
  const groups = new Map();
  for (const [id, excerpt] of excerpts) {
    const file = excerptPath(id);
    if (!groups.has(file)) groups.set(file, []);
    groups.get(file).push([id, excerpt]);
  }
  const db = openGraph(path.join(KG_DIR, DB_NAME));
  try {
    for (const [file, entries] of groups) {
      const lines = Object.fromEntries(entries.map(([id, excerpt]) => [id, readExcerpt(db, excerpt)]));
      yield [file, JSON.stringify(lines)];
    }
  } finally {
    db.close();
  }
}

function option(value) {
  return value ? JSON.parse(value) : undefined;
}

const list = (map, key) => map.get(key) ?? [];
const byCount = (a, b) => b.records.length - a.records.length || a.title.localeCompare(b.title, 'ko');
const location = row => ({
  scene_id: row.scene_id, ranges: row.ranges ?? (row.line_start && row.line_end ? [[row.line_start, row.line_end]] : []),
  branch_option: option(row.in_branch_option),
});

// 목록 순서가 바뀌어도 공유한 주소가 같은 대상을 가리키도록 한다. 내부 키는 공개하지 않는다.
const anchor = key => 'k' + createHash('sha256').update(key).digest('hex').slice(0, 16);

function group(records, key, create, append) {
  const groups = new Map();
  for (const row of records) {
    const id = key(row);
    if (!groups.has(id)) groups.set(id, { ...create(row), key: id, records: [] });
    append(groups.get(id), row);
  }
  return [...groups.values()];
}

function storyOrder(a, b) {
  return (a.history ?? Infinity) - (b.history ?? Infinity)
    || (a.date ?? '9999').localeCompare(b.date ?? '9999') || a.order - b.order;
}

function tab(id, title, groups) {
  return { id, title, groups: groups.map(({ key, ...item }) => ({ ...item, id: id + '-' + anchor(key) })) };
}

function relationSource(r) {
  if (r.epistemic_status === 'established') return 'event';
  if (!r.byParticipant) return 'reported';
  if (/농담|장난으로|말을 (?:바로 )?거둔|발언을 철회/.test(r.text)) return 'temporary';
  return 'participant';
}

function relationNotes(rel) {
  return [
    rel.context_scope !== 'canon' && LABELS.context_scope[rel.context_scope],
    rel.epistemic_status === 'claimed' && (rel.claimants.length ? rel.claimants.join('·') + '의 말' : '주장'),
    ['가능성', '판단 보류'].includes(rel.confidence) && rel.confidence,
  ].filter(Boolean);
}

// 성립한 사건과 대사 속 주장은 프로필에서 함께 묶고, 발언자는 개별 기록에 남긴다.
const affiliationLabels = ['소속 언급', '소속 추정', '선택지', '역할극·시뮬', '꿈·가정', '판단 보류'];
function affiliationLabel(rel) {
  if (rel.confidence === '판단 보류') return '판단 보류';
  if (rel.context_scope === 'branch') return '선택지';
  if (rel.context_scope === 'roleplay_or_sim') return '역할극·시뮬';
  if (rel.context_scope === 'dream_or_hypothetical') return '꿈·가정';
  if (rel.confidence === '가능성') return '소속 추정';
  return '소속 언급';
}

function relationshipGroups(rels, self, b, scenes, nodes) {
  const partner = r => self === r.subject_key ? r.target_key : r.subject_key;
  const pair = r => [r.subject_key, r.target_key].sort().join('|');
  const groups = group(rels, self ? partner : pair, r => {
    if (!self) return { title: r.subject_name + ' · ' + r.target_name };
    const other = b.nodePart(partner(r), self === r.subject_key ? r.target_name : r.subject_name);
    return { title: other.text, path: other.path, target: nodes.get(partner(r)) };
  }, (bucket, r) => {
    const scene = scenes.get(r.locations[0].scene_id);
    const story = scene && b.storyPart(scene.title_id);
    const change = ['changes_from', 'contradicts', 'reinterprets'].includes(r.progression);
    const affiliation = r.relation_type === 'affiliation';
    const label = affiliation && self === r.target_key ? '구성원' : LABELS.relation_type[r.relation_type] ?? r.relation_type;
    if (affiliation && self === r.subject_key) {
      const kind = affiliationLabel(r);
      if (!bucket.affiliation || affiliationLabels.indexOf(kind) < affiliationLabels.indexOf(bucket.affiliation)) {
        bucket.affiliation = kind;
      }
    }
    bucket.records.push({
      id: anchor(r.link_id), title: story?.text ?? label, path: story?.path, label,
      change: change ? LABELS.progression[r.progression] : undefined,
      // 선택지·가정, 가능성에 그치는 기록은 관계의 시작이나 최근 상태로 쓰지 않는다.
      when: r.context_scope === 'canon' && r.confidence === '유력한 해석'
        ? { history: r.history_min, release: r.release_min, source: relationSource(r),
            recurring: new Set(r.locations.map(loc => loc.scene_id)).size > 1 } : undefined,
      lines: [b.line(r.text, r.locations, relationNotes(r).join(' · '))],
    });
  });
  const names = new Map();
  for (const bucket of groups) names.set(bucket.title, (names.get(bucket.title) ?? 0) + 1);
  for (const bucket of groups) {
    if (bucket.affiliation && names.get(bucket.title) > 1) {
      const qualified = bucket.target?.displayTitle;
      bucket.title = qualified && qualified !== bucket.title ? qualified : bucket.title + ' (' + bucket.records[0].title + ')';
    }
    delete bucket.target;
    bucket.filters = [...new Set(bucket.records.map(r => r.label))];
    bucket.subtitle = bucket.filters.slice(0, 3).join(' / ');
  }
  return groups.sort(byCount);
}

function clueGroups(clues, identities, selfRels, b, scenes) {
  const keyword = row => row.text.split(' — ')[0].trim();
  const groups = group(clues, keyword, row => ({ title: keyword(row), subtitle: '작중 단서' }), (bucket, row) => {
    const scene = scenes.get(row.scene_id);
    if (!scene) return;
    const story = b.storyPart(scene.title_id);
    bucket.records.push({ id: anchor(row.item_id), title: story.text, path: story.path, label: scene.sub_title,
      lines: [b.line(row.text.slice(bucket.title.length).replace(/^\s*—\s*/, '') || row.text, [location(row)])] });
  });
  const records = [...identities, ...selfRels].map(r => {
    const story = b.storyPart(r.title_id ?? scenes.get(r.locations[0].scene_id)?.title_id);
    return { id: anchor(r.link_id), title: story.text, path: story.path, label: r.confidence,
      lines: [b.line(r.text ?? r.rationale, r.locations, r.claimants ? relationNotes(r).join(' · ') : r.target_name,
        () => b.identityScene(r.link_id))] };
  });
  if (records.length) groups.push({ key: 'identity', title: '정체와 이름', subtitle: '정체 기록', records });
  return groups.filter(g => g.records.length).sort(byCount);
}

function hookGroups(hooks, open, b) {
  const linked = hooks.map(h => ({
    key: h.link_id, title: h.parsed.q || '연결된 단서', subtitle: '',
    titleRefs: b.refs(h.parsed.q, h.locations, () => b.clueScene(h.link_id)),
    filters: [h.confidence], date: h.release_max,
    records: [{ title: h.parsed.q ? '답변' : '내용',
      lines: [b.line(h.parsed.a, h.locations)] }],
  }));
  const pending = open.map(h => {
    const story = b.storyPart(h.title_id);
    return {
      key: h.item_id, title: h.note, subtitle: [story.text, h.keyword].filter(Boolean).join(' · '), filters: ['미해결'],
      records: [{ title: story.text, path: story.path, label: h.keyword,
        lines: [b.line(h.note, [location(h)])] }],
    };
  });
  return [...linked, ...pending];
}

function storyGroup(title, b) {
  const link = b.storyPart(title.title_id);
  return { key: title.title_id, title: link.text, path: link.path, subtitle: title.category_name,
    date: title.release_date, order: title.title_order, filters: [title.category_name] };
}

function isEvent(row) {
  if (row.subtype !== 'established_event') return false;
  // 사건으로 색인된 짧은 문답도 있다. 이 조건은 기본 보기에서만 쓰고 전체 기록에는 보존한다.
  const short = row.line_start != null && row.line_end != null && row.line_end - row.line_start < 3;
  return !(short && /(?:묻는다|답한다|반문한다|대꾸한다|말한다)[.!?]?$/u.test(row.text.trim()));
}

function sceneRecord(scene, b, app, actions = []) {
  const lines = actions.map(row => ({
    ...b.line(row.text, [location(row)], row.subtype === 'character_claim' ? '발언' : undefined),
    event: isEvent(row) || undefined,
  }));
  if (!lines.length) {
    lines.push(b.line(scene.summary || '장면 원문에서 확인할 수 있습니다.', [location(scene)], app ? '장면 전체 요약' : undefined));
  }
  const chronology = scene.chronology_type;
  // 같은 장면에서 언급된 뒤 등장하면 한 번만, 직접 등장으로 분류한다.
  const appearance = !app ? undefined : app.is_direct ? '직접 등장'
    : app.is_remote ? '원격' : app.is_author ? '작성자' : '언급만';
  return { id: anchor(scene.scene_id), title: scene.sub_title || '장면 ' + scene.scene_order,
    appearance,
    label: [appearance && appearance !== '직접 등장' && appearance,
      chronology !== 'present' && LABELS.chronology_type[chronology]].filter(Boolean).join(' · '),
    lines };
}

function timeline(apps, nodeKey, b, ctx, actions) {
  const groups = group(apps, app => ctx.scenesById.get(app.scene_id).title_id,
    app => storyGroup(ctx.titlesById.get(ctx.scenesById.get(app.scene_id).title_id), b),
    (bucket, app) => {
      const sc = ctx.scenesById.get(app.scene_id);
      if (sc.history_order != null) bucket.history = Math.min(bucket.history ?? Infinity, sc.history_order);
      if (app.is_present && sc.is_plot_critical) bucket.featured = true;
      bucket.records.push(sceneRecord(sc, b, app, actions.get(nodeKey)?.get(sc.scene_id)));
    });
  return groups.sort(storyOrder);
}

function article(b, slug, title, category, updated, aliases, tabs, profile = [], order = 0) {
  const visible = tabs.filter(t => t.groups.length);
  const sections = visible.map(t => ({
    number: t.id, title: t.title, paragraphs: [],
    children: t.id === 'relations' || t.id === 'notes'
      ? t.groups.map(g => ({ number: g.id, title: g.title, paragraphs: [], children: [] })) : [],
  }));
  const page = {
    version: PAGE_VERSION, kind: 'article', path: articlePath(slug), title, category, updated,
    infobox: [], related: [], sections, evidence: b.evidence, explore: { tabs: visible, profile },
  };
  return { page, aliases, order, links: b.links };
}

export function exploreArticles(ctx) {
  const { g, activeNodes, updated, scenesById, scenesByTitle, stories } = ctx;
  const refs = createInlineRefs(scenesById, ctx.sceneSource);
  // 줄 번호만 있고 근거 장면이 여럿이면 원래 단서나 화자가 기록된 장면을 확인한다.
  const identityScene = link => g.get(`SELECT min(p.scene_id) AS id
    FROM identity_subjects s JOIN p1_items p USING(item_id)
    WHERE s.link_id = ? HAVING count(DISTINCT p.scene_id) = 1`, link)?.id;
  const clueScene = link => g.get(`SELECT e.scene_id AS id FROM hooks h JOIN hook_ends e
    ON e.end_key = CASE h.clue_side WHEN 'subject' THEN h.subject_end WHEN 'target' THEN h.target_end END
    WHERE h.link_id = ?`, link)?.id;
  function makePageBuilder(slug) {
    const builder = ctx.makePageBuilder(slug);
    const line = (text, locations, note, primary) => ({
      text, note, citation: builder.cite(locations), refs: refs(text, locations, primary),
    });
    return { ...builder, line, refs, identityScene, clueScene };
  }
  const actions = new Map();
  for (const row of g.all(`SELECT actor_key, scene_id, subtype, text, line_start, line_end, in_branch_option
    FROM p1_items WHERE kind = 'eac' AND actor_key IS NOT NULL AND text <> ''
    ORDER BY scene_id, line_start, line_end`)) {
    if (!actions.has(row.actor_key)) actions.set(row.actor_key, new Map());
    const byScene = actions.get(row.actor_key);
    if (!byScene.has(row.scene_id)) byScene.set(row.scene_id, []);
    byScene.get(row.scene_id).push(row);
  }
  const articles = [];
  const byScene = (a, b) => scenesById.get(a.scene_id).scene_order - scenesById.get(b.scene_id).scene_order;
  for (const node of activeNodes) {
    const { key, slug, category, displayTitle } = node;
    const b = makePageBuilder(slug);
    const rels = list(ctx.relationsByNode, key);
    const appearances = list(ctx.appearancesByNode, key).sort(byScene);
    const tabs = [
      tab('timeline', ['character', 'organization', 'squad', 'faction_or_species'].includes(category) ? '행적' : '등장·언급',
        timeline(appearances, key, b, ctx, actions)),
      tab('relations', '관계', relationshipGroups(rels.filter(r => r.subject_key !== r.target_key), key, b, scenesById, ctx.nodesByKey)),
      tab('hooks', '복선', hookGroups(list(ctx.hooksByNode, key), list(ctx.openHooksByNode, key), b)),
      tab('notes', '설정', clueGroups(list(ctx.clhByKeyword, key).sort(byScene), list(ctx.identitiesByNode, key),
        rels.filter(r => r.subject_key === r.target_key), b, scenesById)),
    ];
    const profile = [];
    if (node.qualifier) profile.push({ label: '구분', parts: [{ text: node.qualifier }] });
    if (node.aliases.length) profile.push({ label: '별칭', parts: node.aliases.map(text => ({ text })) });
    for (const label of affiliationLabels) {
      const parts = tabs[1].groups.filter(item => item.affiliation === label)
        .map(item => ({ text: item.title, path: '#s-' + item.id + '-affiliation' }));
      if (parts.length) profile.push({ label, parts, affiliation: true });
    }
    const aliases = [...node.aliases];
    if (node.name !== displayTitle && !aliases.includes(node.name)) aliases.unshift(node.name);
    articles.push(article(b, slug, displayTitle, category, updated, aliases, tabs, profile));
  }

  const world = makePageBuilder('세계관_연표');
  const eras = [];
  for (const story of stories.targets.values()) {
    const id = story.key.slice(6);
    const scenes = list(scenesByTitle, id);
    if (!scenes.length) continue;
    const b = makePageBuilder(story.slug);
    const freq = new Map();
    for (const key of list(ctx.appearancesByTitle, id)) freq.set(key, (freq.get(key) ?? 0) + 1);
    const cast = [...freq].sort((a, b) => b[1] - a[1]).map(([k]) => b.nodePart(k));
    const profile = [];
    if (story.date) profile.push({ label: '공개일', parts: [{ text: story.date.replaceAll('-', '.') }] });
    if (cast.length) profile.push({ label: '등장·언급', parts: cast });
    const tabs = [
      tab('timeline', '장면', scenes.map((sc, i) => ({ key: sc.scene_id, title: sc.sub_title || story.name, subtitle: '장면 ' + (i + 1),
        records: [sceneRecord(sc, b)] }))),
      tab('relations', '관계', relationshipGroups(list(ctx.relationsByTitle, id), null, b, scenesById)),
      tab('hooks', '복선', hookGroups(list(ctx.hooksByTitle, id), list(ctx.openHooksByTitle, id), b)),
      tab('notes', '정체', clueGroups([], list(ctx.identitiesByTitle, id), [], b, scenesById)),
    ];
    const title = stories.displayTitle(story);
    articles.push(article(b, story.slug, title, story.category, story.date || updated, storyAliases(story, title), tabs, profile, story.order));
    const dated = scenes.filter(sc => sc.history_order != null);
    if (dated.length) eras.push({ ...storyGroup(ctx.titlesById.get(id), world),
      history: Math.min(...dated.map(s => s.history_order)), records: dated.map(s => sceneRecord(s, world)) });
  }
  articles.push(article(world, '세계관_연표', '세계관 연표', 'event', updated, ['연표', '타임라인', '역사'],
    [tab('timeline', '연표', eras.sort(storyOrder))], [], -1));
  const open = makePageBuilder('미해결_떡밥_모음');
  articles.push(article(open, '미해결_떡밥_모음', '미해결 떡밥 모음', 'concept', updated, ['떡밥', '미해결 단서', '미스터리'],
    [tab('hooks', '복선', hookGroups([], ctx.allOpenHooks, open))], [], -1));
  return articles;
}
