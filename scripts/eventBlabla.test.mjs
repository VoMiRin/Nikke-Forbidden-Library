import assert from 'node:assert/strict';
import test from 'node:test';
import { indexEventBlabla } from '../data/eventBlabla.ts';
import { blablaScripts } from '../data/new_scripts/blabla.ts';
import { eventStoryScripts } from '../data/new_scripts/eventStory.ts';
import { specialStoryScripts } from '../data/new_scripts/specialStory.ts';

const stories = [...eventStoryScripts, ...specialStoryScripts];
const index = indexEventBlabla([...stories, ...blablaScripts]);
const chatIds = sceneId => index.get(sceneId).flatMap(group => group.conversations.map(chat => chat.id));

test('이벤트와 특별 스토리의 대화는 등록된 블라블라를 한 번씩 참조한다', () => {
  const scenes = new Map(stories.map(scene => [scene.id, scene]));
  const original = new Map(blablaScripts.map(chat => [chat.id, chat]));
  const seen = new Set();
  const counts = { event_stories: 0, special_stories: 0 };
  const titles = new Set();
  for (const [sceneId, groups] of index) {
    const scene = scenes.get(sceneId);
    assert.ok(scene, sceneId);
    titles.add(scene.title);
    for (const { conversations } of groups) {
      for (const chat of conversations) {
        assert.equal(chat, original.get(chat.id));
        assert.ok(!seen.has(chat.id), chat.id);
        seen.add(chat.id);
        counts[scene.categoryKey]++;
      }
    }
  }
  assert.equal(titles.size, 32);
  assert.deepEqual(counts, { event_stories: 135, special_stories: 9 });
});

test('단체방에서 개인 대화로 넘어가거나 선행 대화가 연속되는 순서를 유지한다', () => {
  assert.deepEqual(chatIds('bunny_x_777_13'), [
    'blabla_bunnyx777_003', 'blabla_bunnyx777_004', 'blabla_bunnyx777_005', 'blabla_bunnyx777_006', 'blabla_anis_005',
  ]);
  assert.deepEqual(chatIds('a.c.p.u._freeze_14'), [
    'blabla_freezeacpu_004', 'blabla_freezeacpu_005', 'blabla_freezeacpu_006',
  ]);
  assert.deepEqual(chatIds('booms_day_14'), ['blabla_ether_007']);
});

test('장면이 없는 전투와 앞 장면의 대화를 구분하고 없는 대화는 표시하지 않는다', () => {
  const groups = index.get('nya_nya_paradise_11');
  assert.deepEqual(groups.map(group => group.stage), ['노멀 1-10', '노멀 1-11']);
  assert.deepEqual(chatIds('nya_nya_paradise_11'), ['blabla_nyanyaparadise_003', 'blabla_nyanyaparadise_004']);
  assert.equal(indexEventBlabla(stories).size, 0);
  assert.equal(index.has('school_of_lock_03'), false);
  assert.deepEqual(chatIds('school_of_lock_04'), ['blabla_schooloflock_001']);
});
