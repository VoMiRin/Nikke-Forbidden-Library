import type { Script } from '../types';

// 2026-12-03 MessengerConditionTriggerTable과 ArchiveMessengerConditionTable을 대조했다.
// EventDungeonSpotBattleTable의 종료 장면(없으면 입장 장면) 아래에 선행 대화 순으로 둔다.
// 대화 ID는 MessengerDialogTable의 방과 한국어 대사를 금서고 원문에 맞춘 값이다.
// 화면 목록에서만 참조한다. 원래 장면 순서와 대본 등록부에는 추가하지 않는다.
const groupsByScene: Record<string, { stage: string; ids: string[] }[]> = {
  // Bunny x 777
  'bunny_x_777_02': [{ stage: '노멀 1-1', ids: ['blabla_bunnyx777_001'] }],
  'bunny_x_777_04': [{ stage: '노멀 1-3', ids: ['blabla_anis_004'] }],
  'bunny_x_777_07': [{ stage: '노멀 1-7', ids: ['blabla_bunnyx777_002'] }],
  'bunny_x_777_13': [
    { stage: '노멀 1-12', ids: ['blabla_bunnyx777_003', 'blabla_bunnyx777_004', 'blabla_bunnyx777_005', 'blabla_bunnyx777_006', 'blabla_anis_005'] },
  ],
  'bunny_x_777_14': [{ stage: '하드 1-12', ids: ['blabla_bunnyx777_007'] }],

  // Queen's Order
  'queen\'s_order_06': [{ stage: '노멀 1-5', ids: ['blabla_counters_014'] }],
  'queen\'s_order_09': [{ stage: '노멀 1-8', ids: ['blabla_counters_015'] }],
  'queen\'s_order_11': [{ stage: '노멀 1-10', ids: ['blabla_queensorder_001'] }],
  'queen\'s_order_13': [{ stage: '노멀 1-12', ids: ['blabla_queensorder_002', 'blabla_queensorder_003'] }],

  // BLUEWATER ISLAND
  'bluewater_wisland_02': [{ stage: '1부 노멀 1-1', ids: ['blabla_2023_summer_001'] }],
  'bluewater_wisland_07': [{ stage: '1부 노멀 1-6', ids: ['blabla_2023_summer_002'] }],
  'bluewater_wisland_17': [{ stage: '2부 노멀 1-3', ids: ['blabla_2023_summer_003'] }],
  'bluewater_wisland_26': [{ stage: '2부 노멀 1-12', ids: ['blabla_2023_summer_004', 'blabla_xxx_001'] }],
  'bluewater_wisland_27': [{ stage: '2부 하드 1-12', ids: ['blabla_2023_summer_005'] }],

  // NYA NYA PARADISE
  'nya_nya_paradise_06': [{ stage: '노멀 1-5', ids: ['blabla_nyanyaparadise_001'] }],
  'nya_nya_paradise_09': [{ stage: '노멀 1-8', ids: ['blabla_nyanyaparadise_002'] }],
  // 1-11은 별도 장면이 없는 전투라 1-10과 1-12 장면 사이에 표시한다.
  'nya_nya_paradise_11': [
    { stage: '노멀 1-10', ids: ['blabla_nyanyaparadise_003'] },
    { stage: '노멀 1-11', ids: ['blabla_nyanyaparadise_004'] },
  ],
  'nya_nya_paradise_13': [{ stage: '노멀 1-12', ids: ['blabla_nyanyaparadise_005'] }],
  'nya_nya_paradise_14': [{ stage: '하드 1-12', ids: ['blabla_nyanyaparadise_006'] }],

  // Golden Ship
  'golden_ship_04': [{ stage: '노멀 1-3', ids: ['blabla_goldenship_001'] }],
  'golden_ship_07': [{ stage: '노멀 1-7', ids: ['blabla_blueezs_001'] }],
  'golden_ship_13': [{ stage: '노멀 1-12', ids: ['blabla_goldenship_002', 'blabla_goldenship_003'] }],
  'golden_ship_14': [{ stage: '하드 1-12', ids: ['blabla_goldenship_004'] }],

  // SCHOOL OF LOCK
  'school_of_lock_04': [{ stage: '노멀 1-3', ids: ['blabla_schooloflock_001'] }],
  'school_of_lock_06': [{ stage: '노멀 1-5', ids: ['blabla_schooloflock_002'] }],
  'school_of_lock_07': [{ stage: '노멀 1-6', ids: ['blabla_schooloflock_003'] }],
  'school_of_lock_11': [{ stage: '노멀 1-10', ids: ['blabla_schooloflock_004'] }],
  'school_of_lock_13': [{ stage: '노멀 1-12', ids: ['blabla_schooloflock_005'] }],

  // DAZZLING CUPID
  'dazzling_cupid_02': [{ stage: '노멀 1-1', ids: ['blabla_dazzlingcupid_001'] }],
  'dazzling_cupid_04': [{ stage: '노멀 1-3', ids: ['blabla_cupidnaga_001', 'blabla_cupidtia_001'] }],
  'dazzling_cupid_07': [{ stage: '노멀 1-6', ids: ['blabla_cupidnaga_002', 'blabla_cupidtia_002'] }],
  'dazzling_cupid_14': [{ stage: '하드 1-12', ids: ['blabla_dazzlingcupid_002'] }],

  // A.C.P.U.! FREEZE!
  'a.c.p.u._freeze_04': [{ stage: '노멀 1-3', ids: ['blabla_freezeacpu_001'] }],
  'a.c.p.u._freeze_07': [{ stage: '노멀 1-6', ids: ['blabla_freezeacpu_002'] }],
  'a.c.p.u._freeze_13': [{ stage: '노멀 1-12', ids: ['blabla_freezeacpu_003'] }],
  // 005와 006은 각각 직전 대화만 조건으로 삼는다.
  'a.c.p.u._freeze_14': [
    { stage: '하드 1-12', ids: ['blabla_freezeacpu_004', 'blabla_freezeacpu_005', 'blabla_freezeacpu_006'] },
  ],

  // ALONE SURVIVOR
  'alone_survivor_02': [{ stage: '노멀 1-1', ids: ['blabla_alonesurviver_001'] }],
  'alone_survivor_07': [{ stage: '노멀 1-6', ids: ['blabla_alonesurviver_002'] }],
  'alone_survivor_09': [{ stage: '노멀 1-8', ids: ['blabla_alonesurviver_003'] }],
  'alone_survivor_13': [{ stage: '노멀 1-12', ids: ['blabla_survivor_001'] }],
  'alone_survivor_14': [{ stage: '하드 1-12', ids: ['blabla_alonesurviver_004'] }],

  // LION HEART
  'lion_heart_04': [{ stage: '노멀 1-3', ids: ['blabla_lionheart_001'] }],
  'lion_heart_06': [{ stage: '노멀 1-5', ids: ['blabla_lionheart_002'] }],
  'lion_heart_11': [{ stage: '노멀 1-10', ids: ['blabla_lionheart_003'] }],
  'lion_heart_13': [{ stage: '노멀 1-12', ids: ['blabla_lionheart_004'] }],
  'lion_heart_14': [{ stage: '하드 1-12', ids: ['blabla_lionheart_005'] }],

  // DIRTY BACKYARD
  'dirty_backyard_02': [{ stage: '노멀 1-1', ids: ['blabla_dirtybackyard_01_001'] }],
  'dirty_backyard_06': [{ stage: '노멀 1-5', ids: ['blabla_dirtybackyard_02_001'] }],
  'dirty_backyard_07': [{ stage: '노멀 1-6', ids: ['blabla_dirtybackyard_02_002'] }],
  'dirty_backyard_13': [{ stage: '노멀 1-12', ids: ['blabla_dirtybackyard_02_003'] }],

  // PERFECT MAID
  'perfect_maid_04': [{ stage: '노멀 1-3', ids: ['blabla_perfectmaid_001'] }],
  'perfect_maid_06': [{ stage: '노멀 1-5', ids: ['blabla_perfectmaid_002'] }],
  'perfect_maid_13': [{ stage: '노멀 1-12', ids: ['blabla_perfectmaid_003'] }],
  'perfect_maid_14': [{ stage: '하드 1-12', ids: ['blabla_perfectmaid_004'] }],

  // BOOMS DAY
  'booms_day_02': [{ stage: '노멀 1-1', ids: ['blabla_boomsday_01_001'] }],
  'booms_day_13': [{ stage: '노멀 1-12', ids: ['blabla_boomsday_02_001', 'blabla_boomsday_02_002'] }],
  'booms_day_14': [{ stage: '하드 1-12', ids: ['blabla_ether_007'] }],

  // KILL THE LORD
  'kill_the_lord_06': [{ stage: '노멀 1-5', ids: ['blabla_rose_001', 'blabla_killthelord_001'] }],
  'kill_the_lord_09': [{ stage: '노멀 1-8', ids: ['blabla_rose_002'] }],
  'kill_the_lord_13': [{ stage: '노멀 1-12', ids: ['blabla_killthelord_002'] }],

  // ONE MORE TIME
  'one_more_time_06': [{ stage: '노멀 1-5', ids: ['blabla_onemoretime_001', 'blabla_onemoretime_002'] }],
  'one_more_time_11': [{ stage: '노멀 1-10', ids: ['blabla_onemoretime_003'] }],
  'one_more_time_13': [{ stage: '노멀 1-12', ids: ['blabla_onemoretime_004'] }],

  // D.ARK HERO
  'd.ark_hero_02': [{ stage: '노멀 1-1', ids: ['blabla_darkhero_001', 'blabla_darkhero_002'] }],
  'd.ark_hero_04': [{ stage: '노멀 1-3', ids: ['blabla_darkhero_003'] }],
  'd.ark_hero_14': [{ stage: '하드 1-12', ids: ['blabla_blackrose_s_001'] }],

  // CLAY, MORE!
  'clay_more_07': [{ stage: '노멀 1-6', ids: ['blabla_claymore_001'] }],
  'clay_more_09': [{ stage: '노멀 1-8', ids: ['blabla_claymore_002'] }],
  'clay_more_13': [{ stage: '노멀 1-12', ids: ['blabla_claymore_003'] }],

  // JUVENILE DAYS
  'juvenile_days_06': [{ stage: '노멀 1-5', ids: ['blabla_juveniledays_001'] }],
  'juvenile_days_11': [{ stage: '노멀 1-10', ids: ['blabla_juveniledays_002', 'blabla_juveniledays_003'] }],
  'juvenile_days_14': [{ stage: '하드 1-12', ids: ['blabla_juveniledays_004'] }],

  // COLORLESS
  'colorless_07': [{ stage: '노멀 1-6', ids: ['blabla_colorless_01_001'] }],
  'colorless_11': [{ stage: '노멀 1-10', ids: ['blabla_colorless_02_001'] }],
  'colorless_13': [{ stage: '노멀 1-12', ids: ['blabla_colorless_03_001'] }],

  // JINX PLAYER
  'jinx_player_07': [{ stage: '노멀 1-6', ids: ['blabla_jinxplayer_001'] }],
  'jinx_player_11': [{ stage: '노멀 1-10', ids: ['blabla_jinxplayer_002'] }],
  'jinx_player_13': [{ stage: '노멀 1-12', ids: ['blabla_jinxplayer_003'] }],

  // PHANTOM THIEF VS DETECTIVE
  'phantom_thief_vs_detective_06': [{ stage: '노멀 1-5', ids: ['blabla_phantomthiefvsdetective_001'] }],
  'phantom_thief_vs_detective_11': [{ stage: '노멀 1-10', ids: ['blabla_phantomthiefvsdetective_002'] }],
  'phantom_thief_vs_detective_13': [{ stage: '노멀 1-12', ids: ['blabla_phantomthiefvsdetective_003'] }],
  'phantom_thief_vs_detective_14': [{ stage: '하드 1-12', ids: ['blabla_phantomthiefvsdetective_004'] }],

  // LIFE AGAIN
  'life_again_07': [{ stage: '노멀 1-6', ids: ['blabla_lifeagain_001'] }],
  'life_again_11': [{ stage: '노멀 1-10', ids: ['blabla_lifeagain_002'] }],
  'life_again_13': [{ stage: '노멀 1-12', ids: ['blabla_lifeagain_003'] }],
  'life_again_14': [{ stage: '하드 1-12', ids: ['blabla_lifeagain_004'] }],

  // SECRET GARDEN
  'secret_garden_06': [{ stage: '노멀 1-5', ids: ['blabla_secretgarden_001'] }],
  'secret_garden_09': [{ stage: '노멀 1-8', ids: ['blabla_secretgarden_002'] }],
  'secret_garden_11': [{ stage: '노멀 1-10', ids: ['blabla_secretgarden_003'] }],
  'secret_garden_13': [{ stage: '노멀 1-12', ids: ['blabla_secretgarden_004'] }],
  'secret_garden_14': [{ stage: '하드 1-12', ids: ['blabla_secretgarden_005'] }],

  // ROMANTIC VALENTINE
  'romantic_valentine_06': [{ stage: '노멀 1-5', ids: ['blabla_romanticvalentine_001'] }],
  'romantic_valentine_11': [{ stage: '노멀 1-10', ids: ['blabla_romanticvalentine_002'] }],
  'romantic_valentine_13': [{ stage: '노멀 1-12', ids: ['blabla_romanticvalentine_003'] }],
  'romantic_valentine_14': [{ stage: '하드 1-12', ids: ['blabla_romanticvalentine_004'] }],

  // NEW FLAVOR
  'new_flavor_06': [{ stage: '노멀 1-5', ids: ['blabla_newflavor_001'] }],
  'new_flavor_09': [{ stage: '노멀 1-8', ids: ['blabla_newflavor_002'] }],
  'new_flavor_13': [{ stage: '노멀 1-12', ids: ['blabla_newflavor_003'] }],
  'new_flavor_14': [{ stage: '하드 1-12', ids: ['blabla_newflavor_004'] }],

  // TRUE FLAVOR
  'true_flavor_06': [{ stage: '노멀 1-5', ids: ['blabla_trueflavor_001'] }],
  'true_flavor_11': [{ stage: '노멀 1-10', ids: ['blabla_trueflavor_002'] }],
  'true_flavor_13': [{ stage: '노멀 1-12', ids: ['blabla_trueflavor_003'] }],
  'true_flavor_14': [{ stage: '하드 1-12', ids: ['blabla_trueflavor_004'] }],

  // ARCANE ARCHIVE
  'arcane_archive_06': [{ stage: '노멀 1-5', ids: ['blabla_arcanearchive_001'] }],
  'arcane_archive_11': [{ stage: '노멀 1-10', ids: ['blabla_arcanearchive_002'] }],
  'arcane_archive_13': [{ stage: '노멀 1-12', ids: ['blabla_arcanearchive_003'] }],
  'arcane_archive_14': [{ stage: '하드 1-12', ids: ['blabla_arcanearchive_004'] }],

  // LORD FOR JUSTICE
  'lord_for_justice_06': [{ stage: '노멀 1-5', ids: ['blabla_lordforjustice_001'] }],
  'lord_for_justice_11': [{ stage: '노멀 1-10', ids: ['blabla_lordforjustice_002'] }],
  'lord_for_justice_13': [{ stage: '노멀 1-12', ids: ['blabla_lordforjustice_003'] }],
  'lord_for_justice_14': [{ stage: '하드 1-12', ids: ['blabla_lordforjustice_004'] }],

  // SIN EDITOR
  'sin_editor_06': [{ stage: '노멀 1-5', ids: ['blabla_sineditor_001'] }],
  'sin_editor_09': [{ stage: '노멀 1-8', ids: ['blabla_sineditor_002'] }],
  'sin_editor_14': [{ stage: '하드 1-12', ids: ['blabla_sineditor_003'] }],

  // FATAL MAID
  'fatal_maid_06': [{ stage: '노멀 1-5', ids: ['blabla_fatalmaid_001'] }],
  'fatal_maid_11': [{ stage: '노멀 1-10', ids: ['blabla_fatalmaid_002'] }],
  'fatal_maid_13': [{ stage: '노멀 1-12', ids: ['blabla_fatalmaid_003'] }],
  'fatal_maid_14': [{ stage: '하드 1-12', ids: ['blabla_fatalmaid_004'] }],

  // FULL FOOL DAY
  // 퀘스트 전투 6600105에 해당하는 퀘스트의 장면 아래에 표시한다.
  'full_fool_day_03': [
    { stage: '퀘스트 전투', ids: ['blabla_shifty_001', 'blabla_scouting_003', 'blabla_seraphim_003', 'blabla_mightytools_003', 'blabla_absolut_005'] },
  ],

  // LIAR'S END
  // 퀘스트 전투 6600405에 해당하는 퀘스트의 장면 아래에 표시한다.
  'liars_end_10': [
    { stage: '퀘스트 전투', ids: ['blabla_primadonna_006', 'blabla_dazzlingpearl_004', 'blabla_underworldqueen_005', 'blabla_schoolcircle_001'] },
  ],
};

export type EventBlablaIndex = Map<string, { stage: string; conversations: Script[] }[]>;

export function indexEventBlabla(scripts: Script[]): EventBlablaIndex {
  const byId = new Map(scripts.filter(s => s.categoryKey === 'blabla').map(s => [s.id, s]));
  const index: EventBlablaIndex = new Map();
  for (const [sceneId, groups] of Object.entries(groupsByScene)) {
    const available = groups.map(({ stage, ids }) => ({
      stage,
      conversations: ids.flatMap(id => byId.get(id) ?? []),
    })).filter(group => group.conversations.length > 0);
    if (available.length) index.set(sceneId, available);
  }
  return index;
}
