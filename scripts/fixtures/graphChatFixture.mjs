import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { bakeGraph } from '../graph/kg-lib.mjs';

export function makeTestGraph(t, extraLines = []) {
  const dir = mkdtempSync(path.join(tmpdir(), 'kg-chat-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const db = path.join(dir, 'graph.db');
  const title = { title_id: 'event_stories__test', category: 'event_stories', title: '시험 이야기', scene_ids: ['a_00', 'a_01'] };
  const scenes = new Map(title.scene_ids.map(scene_id => [scene_id, {
    scene_id, title_id: title.title_id, sub_title: scene_id + ' 부제', source_sha256: scene_id,
    mgt: { line_speaker: {}, choices: { choice_blocks: [] } },
    lines: ['', '붉은 열쇠를 찾았다… 드디어 돌아왔다', '어디서 발견했을까', '기록을 확인했다', ...extraLines],
  }]));
  const registry = new Map(['가나다', '라마바'].map(name => [name, {
    entity_id: name, canonical_name: name, entity_type: 'character', surface_labels: [name],
  }]));
  const { errors } = bakeGraph({
    corpus: { titles: [title], scenes }, registry, verified: { B: [], C: [], D: [] },
    releaseDates: new Map(), byTitle: new Map(), a2: [], pass3BaseIncrement: 0, pass3ManifestSha256: 'test',
  }, db);
  assert.deepEqual(errors, []);
  return db;
}
