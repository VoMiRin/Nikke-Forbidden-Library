# 화자 판정 카드 견주기 — who1

- 카드 517 · 견준 카드 517 · 한쪽 답 없음 0
- 결과: both_named 35 · both_not 477 · split 5
- unlinked: both_named 11 · both_not 464 · split 3
- inferred: both_named 22 · both_not 5 · split 1
- control: both_named 2 · both_not 8 · split 1
- 지금 그래프와(inferred·control): differ 2 · none 13 · same 24
- both_named 가운데 장면이 다른 것 0 · label_links 초안 11(overrides.json에는 쓰지 않음)

## 확인용(control) 11

| 카드 | 이야기 | 이름표 | 1회차 | 2회차 | 결과·그래프 | 1회차 근거 | 2회차 근거 |
|---|---|---|---|---|---|---|---|
| WHO-8ac457e0c4 | main_story__chapter_05 | 소녀 | NOT_NAMED | NOT_NAMED | both_not · none (entity:char_닥터_마리아) | main_05_04 L29 "소녀: 내 이름은···." | main_05_04 L29 "소녀: 내 이름은···." |
| WHO-63b49087f4 | main_story__chapter_48 | 소녀 | NAMED 마리안 `entity:char_마리안` [NARRATION,EVENT_MATCH] | UNSURE 마리안 `entity:char_마리안` [EVENT_MATCH] | split · differ (entity:char_닥터_마리아) | chapter_48_04 L114 "마리안은 그 감각 안으로, 모든 것을 내던졌다." | chapter_48_04 L132 "마리안: 지휘관. 이쪽에도 붕대를 감아주세요." |
| WHO-b074bf0851 | event_stories__red_ash | 소녀 | NAMED 프리시아 `entity:char_프리시아` [SELF_NAMED,CALLED_BY_NAME,LABEL_CHANGE] | NAMED 프리시아 `entity:char_프리시아` [SELF_NAMED,CALLED_BY_NAME,LABEL_CHANGE] | both_named · same (entity:char_프리시아) | red_ash_19 L78 "레드 후드: 꼬맹이. 이름이 뭐야?" | red_ash_19 L79 "소녀: 프리시아." |
| WHO-f21af10383 | event_stories__persona_on_frontline | 인자해 보이는 남자 | NOT_NAMED | NOT_NAMED | both_not · none (entity:char2_앨든) | persona_on_frontline_13 L111 "하하. 놀라는 걸 보니 기억하시는 모양이네요." | persona_on_frontline_13 L111 "하하. 놀라는 걸 보니 기억하시는 모양이네요." |
| WHO-7bd177c93a | event_stories__acpu_ho_ho_hold_it | 낡은 옷을 입은 소녀 | NAMED 핀치 `entity:char2_핀치` [SELF_NAMED,LABEL_CHANGE,CALLED_BY_NAME] | NAMED 핀치 `entity:char2_핀치` [SELF_NAMED,LABEL_CHANGE,CALLED_BY_NAME] | both_named · same (entity:char2_핀치) | acpuhohoholdit_14 L107 "혹시 이름이 뭐야?" | acpuhohoholdit_14 L107 "혹시 이름이 뭐야?" |
| WHO-f8cc79c628 | side_stories__pretty_star | 반장 | NOT_NAMED | NOT_NAMED | both_not · none (entity:char_요요) | pretty_star_02 L50 "반장: 대장은 나라고! 내가 반장이라고! 네가 아니라!" | pretty_star_02 L50 "대장은 나라고! 내가 반장이라고! 네가 아니라!" |
| WHO-ca761630ac | character_episodes__은화 | 훈련생 13호 | NOT_NAMED | NOT_NAMED | both_not · none (entity:char2_하얀_올빼미) | eunhwa_00 L18 "훈련생 13호입니다." | eunhwa_00 L18 "훈련생 13호입니다." |
| WHO-d808e35777 | character_episodes__은화 | 훈련생 2호 | NOT_NAMED | NOT_NAMED | both_not · none (entity:char2_빨간_올빼미) | eunhwa_00 L8 "후, 훈련생 2호입니다!" | eunhwa_00 L8 "후, 훈련생 2호입니다!" |
| WHO-8b5ba9e2ee | character_episodes__은화 | 훈련생 3호 | NOT_NAMED | NOT_NAMED | both_not · none (entity:char2_파란_올빼미) | eunhwa_00 L9 "훈련생 3호입니다." | eunhwa_00 L9 "훈련생 3호입니다." |
| WHO-6d51ed1f2b | character_episodes__은화 | 훈련생 5호 | NOT_NAMED | NOT_NAMED | both_not · none (entity:char2_노란_올빼미) | eunhwa_00 L10 "훈련생 5호입니다." | eunhwa_00 L10 "훈련생 5호입니다." |
| WHO-4f57423c01 | character_episodes__은화 | 훈련생 8호 | NOT_NAMED | NOT_NAMED | both_not · none (entity:char2_회색_올빼미) | eunhwa_00 L11 "훈련생 8호···." | eunhwa_00 L11 "훈련생 8호···." |

## inferred 가운데 same이 아닌 것 6

| 카드 | 이야기 | 이름표 | 1회차 | 2회차 | 결과·그래프 | 1회차 근거 | 2회차 근거 |
|---|---|---|---|---|---|---|---|
| WHO-270108968e | main_story__chapter_13 | 소녀 | UNSURE 마리안 `entity:char_마리안` [EVENT_MATCH] | NOT_NAMED | split · differ (entity:char_닥터_마리아) | main_13_10 L187 "소녀: 내가 니케가 된다면." | main_13_10 L187 "내가 니케가 된다면." |
| WHO-cdace185c9 | event_stories__new_year_new_sword | 인류연합군 장교 | NOT_NAMED | NOT_NAMED | both_not · none (entity:char2_중위) | new_year_new_sword_08 L21 "우리 스쿼드의 지휘관 아닌가!" | new_year_new_sword_03 L76 "인류연합군 장교가 허둥지둥 떠나갔다." |
| WHO-c43bdcc361 | side_stories__pretty_star | 여학생 | NOT_NAMED | NOT_NAMED | both_not · none (entity:char_리스) | pretty_star_12 L48 "여학생: 반장이랑 계속, 이렇게 지낼 거야?" | pretty_star_05 L173 "여학생은 아니스 앞에서 우물쭈물하다, 자기 자리로 돌아간다." |
| WHO-1337277a1c | sub_quests__2호_쉘터_관리계정 | 사이비 교도 | NOT_NAMED | NOT_NAMED | both_not · none (entity:char_엘세리아_나인) | 2호_쉘터_관리계정_00 L61 "난리통에 사이비 여자 하나가 실종된 것만 빼면요" | - |
| WHO-5f857e05c1 | character_episodes__센티 | 지배인 | NOT_NAMED | NOT_NAMED | both_not · none (entity:char_캘리) | centi_03 L132 "지배인: 저는 이 호텔의 지배인 되는 사람입니다." | centi_03 L132 "저는 이 호텔의 지배인 되는 사람입니다." |
| WHO-9a88c376cd | character_episodes__은화 | 훈련생 11호 | NOT_NAMED | NOT_NAMED | both_not · none (entity:char2_보라_올빼미) | eunhwa_00 L17 "훈련생 11호입니다." | eunhwa_00 L17 "훈련생 11호입니다." |

## unlinked의 both_named 11

| 카드 | 이야기 | 이름표 | 1회차 | 2회차 | 초안 to·장면 | 1회차 근거 | 2회차 근거 |
|---|---|---|---|---|---|---|---|
| WHO-25ffe6c634 | event_stories__maid_in_valentine | 홀로그램 | NAMED 스윗 조니 [SELF_NAMED,LABEL_CHANGE] | NAMED 스윗 조니 [SELF_NAMED,LABEL_CHANGE] | (대상 없음) · maid_in_valentine_06 | maid_in_valentine_06 L17 "홀로그램: 마침내 왔는가···." | maid_in_valentine_06 L17 "홀로그램: 마침내 왔는가···." |
| WHO-4683962614 | event_stories__school_of_lock | 양산형 니케 | NAMED 트리세라 `entity:char_트리세라` [CALLED_BY_NAME,LABEL_CHANGE] | NAMED 트리세라 `entity:char_트리세라` [CALLED_BY_NAME,LABEL_CHANGE] | entity:char_트리세라 · school_of_lock_10 | school_of_lock_10 L4 "엘리베이터 앞에 양산형 니케 한 명만 덩그러니 서 있는 모습이 보였다." | school_of_lock_10 L11 "마르차나: 양산형 분들의 복장을 입고 뭘 하는 건가요." |
| WHO-8038552f4a | event_stories__red_ash | 양산형 니케 | NAMED 라피 `entity:char_라피` [SELF_NAMED] | NAMED 라피 `entity:char_라피` [SELF_NAMED] | entity:char_라피 · red_ash_27 | red_ash_27 L78 "레드 후드: 그래서, 네 이름." | red_ash_27 L78 "그래서, 네 이름." |
| WHO-5818007032 | event_stories__d_ark_hero | 양산형 니케 | NAMED 일레그 `entity:char_일레그` [LABEL_CHANGE,CALLED_BY_NAME,NARRATION] | NAMED 일레그 `entity:char_일레그` [LABEL_CHANGE,CALLED_BY_NAME,NARRATION] | entity:char_일레그 · d.ark_hero_00 | d.ark_hero_00 L67 "이렇게 잡으면 되나여?" | d.ark_hero_00 L67 "양산형 니케: 이렇게 잡으면 되나여?" |
| WHO-62ac73c42b | event_stories__colorless | 알 수 없음 | NAMED 마르차나 `entity:char_마르차나` [EVENT_MATCH] | NAMED 마르차나 `entity:char_마르차나` [EVENT_MATCH,NARRATION] | entity:char_마르차나 · colorless_10 | colorless_10 L21 "금일 진행 예정인 보충 수업을 위해 교실에서 기다리고 있습니다." | colorless_10 L21 "금일 진행 예정인 보충 수업을 위해 교실에서 기다리고 있습니다." |
| WHO-cb13ca4570 | event_stories__coins_in_rush | 문신을 한 경호원 | NAMED 제임스 `entity:char2_제임스` [CALLED_BY_NAME] | NAMED 제임스 `entity:char2_제임스` [CALLED_BY_NAME] | entity:char2_제임스 · coins_in_rush_11, coins_in_rush_12 | coins_in_rush_12 L3 "문신을 한 경호원: 크아아악!" | coins_in_rush_12 L3 "문신을 한 경호원: 크아아악!" |
| WHO-438ae8d3d4 | lost_relics__통화기록028594 | B | NAMED 레이첼 호프 `entity:char2_레이첼_호프` [SELF_NAMED,CALLED_BY_NAME] | NAMED 레이첼 호프 `entity:char2_레이첼_호프` [SELF_NAMED,CALLED_BY_NAME] | entity:char2_레이첼_호프 · 통화기록028594_00 | 통화기록028594_00 L5 "레이첼 호프. 희망이 가득하다고 할 때 그 희망이에요." | 통화기록028594_00 L5 "레이첼 호프. 희망이 가득하다고 할 때 그 희망이에요." |
| WHO-fed52322c7 | outpost_stories__장난감_상점 | 수상한 남자 | NAMED 조나단 `entity:char2_조나단` [SELF_NAMED] | NAMED 조나단 `entity:char2_조나단` [SELF_NAMED] | entity:char2_조나단 · toy_shop_04 | toy_shop_04 L47 "내 이름은 조나단. 직업은 스토커지." | toy_shop_04 L47 "내 이름은 조나단. 직업은 스토커지." |
| WHO-5fdf15d827 | treasure_story__miranda | 눈을 빛내는 그림자 | NAMED 노벨 `entity:char_노벨` [EVENT_MATCH] | NAMED 노벨 `entity:char_노벨` [EVENT_MATCH] | entity:char_노벨 · treasurestory_miranda_00 | treasurestory_miranda_00 L5 "복슬복슬한 그림자: 다들 준비는 끝나셨나영?" | treasurestory_miranda_00 L4 "세 개의 그림자가 나타났다." |
| WHO-7094d76bac | treasure_story__miranda | 벽을 보고 있는 그림자 | NAMED 키리 `entity:char_키리` [NARRATION,EVENT_MATCH] | NAMED 키리 `entity:char_키리` [NARRATION,EVENT_MATCH] | entity:char_키리 · treasurestory_miranda_00 | treasurestory_miranda_00 L7 "벽을 보고 있는 그림자: 네! 완벽히 준비했어요!" | treasurestory_miranda_00 L7 "벽을 보고 있는 그림자: 네! 완벽히 준비했어요!" |
| WHO-1afef8b19e | treasure_story__miranda | 복슬복슬한 그림자 | NAMED 폴리 `entity:char_폴리` [EVENT_MATCH] | NAMED 폴리 `entity:char_폴리` [EVENT_MATCH] | entity:char_폴리 · treasurestory_miranda_00 | treasurestory_miranda_00 L18 "복슬복슬한 그림자: 그동안 코드네임 [오렌지]가 응당 받아야 할 대가를 못 받은 만큼." | treasurestory_miranda_00 L18 "복슬복슬한 그림자: 그동안 코드네임 [오렌지]가 응당 받아야 할 대가를 못 받은 만큼." |

## split 5

| 카드 | 이야기 | 이름표 | 1회차 | 2회차 | 1회차 근거 | 2회차 근거 |
|---|---|---|---|---|---|---|
| WHO-270108968e | main_story__chapter_13 | 소녀 | UNSURE 마리안 `entity:char_마리안` [EVENT_MATCH] | NOT_NAMED | main_13_10 L187 "소녀: 내가 니케가 된다면." | main_13_10 L187 "내가 니케가 된다면." |
| WHO-63b49087f4 | main_story__chapter_48 | 소녀 | NAMED 마리안 `entity:char_마리안` [NARRATION,EVENT_MATCH] | UNSURE 마리안 `entity:char_마리안` [EVENT_MATCH] | chapter_48_04 L114 "마리안은 그 감각 안으로, 모든 것을 내던졌다." | chapter_48_04 L132 "마리안: 지휘관. 이쪽에도 붕대를 감아주세요." |
| WHO-3d94686bba | character_episodes__프리바티 | 마른 체격의 병사 | UNSURE 마른 멸치 안 먹음 `entity:char_마른_멸치_안_먹음` [EVENT_MATCH] | UNSURE 마른 멸치 안 먹음 `entity:char_마른_멸치_안_먹음` [EVENT_MATCH] | privaty_01 L90 "마른 체격의 병사: 뭐랄까 그건 아는데. 좀 괴물 같잖아." | privaty_01 L90 "마른 체격의 병사: 뭐랄까 그건 아는데. 좀 괴물 같잖아." |
| WHO-d03588ac0b | character_episodes__프리바티 | 키 큰 병사 | UNSURE 기린 보다 큼 `entity:char_기린_보다_큼` [EVENT_MATCH] | UNSURE 기린 보다 큼 `entity:char_기린_보다_큼` [EVENT_MATCH] | privaty_01 L92 "키 큰 병사: 나도 인간 같지 않은 건 좀 싫더라." | privaty_01 L92 "키 큰 병사: 나도 인간 같지 않은 건 좀 싫더라." |
| WHO-361bdb9879 | blabla__group__nyanyaparadise | 알 수 없음 | UNSURE 루루 `entity:char_루루` [EVENT_MATCH] | NAMED 루루 `entity:char_루루` [EVENT_MATCH] | blabla_nyanyaparadise_005 L79 "집사는 안 나가냥" | blabla_nyanyaparadise_004 L115 "집사랑 나는 루루한테 꽃 한 송이 받았다냥" |

both_not 477장은 수만 적는다.
