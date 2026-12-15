# 장면 새로 뽑기 견주기 — recall1

- 카드 130 · 견준 장면 130 · 한쪽 답 없음 0 · 합친 항목 677
- 그래프 판정: CLUE:event_only 193 · CLUE:relation 50 · CLUE:same 150 · RELATION:clue 14 · RELATION:memo_only 2 · RELATION:near 34 · RELATION:none 75 · RELATION:pair_other 39 · RELATION:pair_scene 8 · RELATION:same 107 · SPEAKER:none 5

## 1. 층마다

| 층 | 장면 | 1회차 항목 | 2회차 항목 | 두 번 다 | 빠진 후보(KEY) | 장면당(KEY) | 거꾸로 잰 비율 |
|---|---|---|---|---|---|---|---|
| quiet | 40/40 | 104 | 104 | 90 | 90(51) | 2.25(1.27) | 0/0 - |
| thin | 40/40 | 169 | 172 | 149 | 91(53) | 2.28(1.33) | 22/38 57.9% |
| normal | 50/50 | 337 | 340 | 310 | 57(31) | 1.14(0.62) | 124/167 74.3% |

## 2. 두 번 다 나온 빠진 후보 238

### quiet 90

| 장면 | 종류 | 두 끝 | 관계·단서 종류 | 그래프 | weight | 줄 | 1회차 인용 | 2회차 인용 |
|---|---|---|---|---|---|---|---|---|
| golden_coin_rush_27 | CLUE | 지휘관 `entity:char_지휘관` | PAST_EVENT | event_only | KEY/KEY | 42-50 | L48 "애초에 우리 팀은 내가 시도조차 하지 못했으니···." | L48 "애초에 우리 팀은 내가 시도조차 하지 못했으니···." |
| golden_coin_rush_27 | CLUE | 소다 Team `entity:squad_소다_Team` | OPEN_QUESTION | event_only | KEY/KEY | 42-54 | L42 "저희 이길 수 있을까요오···?" | L42 "저희 이길 수 있을까요오···?" |
| golden_coin_rush_28 | CLUE | 볼륨 `entity:char_볼륨` | PAST_EVENT | event_only | KEY/KEY | 35-52 | L52 "볼륨이 올라가는 사이에 내려놓은 Gold Bar 4개를 무효 처리 하도록 하겠습니Da." | L38 "볼륨은 장치를 타고 올라가는 순간부터 Bar를 내려놓았습니Da!" |
| golden_coin_rush_28 | CLUE | Key | ITEM_OR_CODE | event_only | KEY/KEY | 74-79 | L77 "부디 이 Key의 주인이 될 수 있도록." | L77 "부디 이 Key의 주인이 될 수 있도록." |
| phantom_thief_vs_detective_10 | RELATION | 지휘관 `entity:char_지휘관` → 정의 괴도단 `entity:org_정의_괴도단` | affiliation | pair_other | KEY/KEY | 29-50 | L41 "···정의 괴도단이야!" | L41 "···정의 괴도단이야!" |
| phantom_thief_vs_detective_10 | RELATION | 키리 `entity:char_키리` → 경찰 `surface:경찰@event_stories__phantom_thief_vs_detective` | affiliation | none | MINOR/MINOR | 98-101 | L100 "미란다가 말했던 경찰 중 하나로군." | L100 "미란다가 말했던 경찰 중 하나로군." |
| phantom_thief_vs_detective_10 | CLUE | 키리 `entity:char_키리` | TRAIT | event_only | KEY/KEY | 103-116 | L116 "제가 잘 안 보여서 그러는데, 혹시 누구신가요···?" | L116 "제가 잘 안 보여서 그러는데, 혹시 누구신가요···?" |
| phantom_thief_vs_detective_10 | CLUE | 예고장 | ITEM_OR_CODE | event_only | KEY/KEY | 138-140 | L140 "결론은, 이 노벨을 혼란스럽게 만들기 위한 미끼였단 것입니다!" | L140 "이 노벨을 혼란스럽게 만들기 위한 미끼였단 것입니다!" |
| life_again_04 | CLUE | 나디아 `entity:char_나디아` | TRAIT | event_only | KEY/KEY | 45-83 | L83 "휠체어를 탄 제가 이걸 어떻게 이겨요." | L83 "휠체어를 탄 제가 이걸 어떻게 이겨요." |
| life_again_04 | CLUE | 나디아 `entity:char_나디아` | PAST_EVENT | event_only | MINOR/MINOR | 71-76 | L75 "나랑 한 약속 안 잊었지? 오늘 하루 놀기로 한 거." | L75 "나랑 한 약속 안 잊었지? 오늘 하루 놀기로 한 거." |
| life_again_04 | RELATION | 루마니 `entity:char_루마니` → 나디아 `entity:char_나디아` | status_or_rank | none | MINOR/MINOR | 88-94 | L93 "이 정도면 트레이너가 아니라. 스승인데?" | L93 "이 정도면 트레이너가 아니라. 스승인데?" |
| blank_ticket_01 | CLUE | 노라 `entity:char_노라` | OPEN_QUESTION | event_only | KEY/KEY | 57-85 | L61 "왜 운행이 끝난 열차에 앉아 있냐고." | L61 "왜 운행이 끝난 열차에 앉아 있냐고." |
| blank_ticket_01 | RELATION | 솔린 `entity:char_솔린` → 열차 | status_or_rank | none | MINOR/MINOR | 61-68 | L66 "이 열차의 승무원이라고!" | L66 "이 열차의 승무원이라고!" |
| 2x2_love_2ch_19 | CLUE | 아인 `entity:char_아인` | PAST_EVENT | event_only | MINOR/MINOR | 8-14 | L14 "이것 때문에··· 밤 새웠어요··· 흐아아암." | L10 "제가 직접 보고, 원단까지 확인해서 산 것들이에요." |
| 2x2_love_2ch_19 | RELATION | 크러스트 `entity:char_크러스트` → 에이미 `entity:char_에이미` | kinship_or_creation | pair_other | MINOR/MINOR | 37-45 | L37 "에이미에게는 요리사를 한 명 붙여줄 테니까, 한 번 배워보자." | L37 "에이미에게는 요리사를 한 명 붙여줄 테니까, 한 번 배워보자." |
| 2x2_love_2ch_19 | RELATION | 크러스트 `entity:char_크러스트` → 아삭바삭 쿠킹 클래스 `term:A2__089#E1` | affiliation | none | MINOR/MINOR | 41-47 | L45 "아삭바삭 쿠킹 클래스의 그 크러스트 말씀이신가요?" | L45 "아삭바삭 쿠킹 클래스의 그 크러스트 말씀이신가요?" |
| 2x2_love_2ch_19 | CLUE | 츠바이 `entity:char_츠바이` | PAST_EVENT | event_only | MINOR/MINOR | 66-75 | L72 "근처 식료품점은 다 돌아다닌 것 같아." | L72 "근처 식료품점은 다 돌아다닌 것 같아." |
| 2x2_love_2ch_19 | CLUE | 에이미 `entity:char_에이미` | PAST_EVENT | event_only | KEY/KEY | 74-78 | L76 "에이미도, 요 며칠 잠도 못 자고 요리만 했대." | L76 "에이미도, 요 며칠 잠도 못 자고 요리만 했대." |
| 2x2_love_2ch_26 | CLUE | 반 학생들 | PAST_EVENT | event_only | KEY/KEY | 38-44 | L41 "그래서, 그냥 살 수 있는 재료들 급하게 사 와서 다시 꾸미고 있었어요." | L41 "그래서, 그냥 살 수 있는 재료들 급하게 사 와서 다시 꾸미고 있었어요." |
| 2x2_love_2ch_26 | CLUE | 교실 | PAST_EVENT | event_only | KEY/MINOR | 88-91 | L90 "어제 갑자기 무슨 난동이 있었대서 방문 못 했었는데." | L90 "어제 갑자기 무슨 난동이 있었대서 방문 못 했었는데." |
| 2x2_love_2ch_26 | CLUE | 깐깐한 남성 | OPEN_QUESTION | event_only | KEY/KEY | 101-117 | L112 "저 사람들이 에테르가 말했던 외부 손님과 미실리스 관계자가 아닐까요?" | L112 "저 사람들이 에테르가 말했던 외부 손님과 미실리스 관계자가 아닐까요?" |
| 2x2_love_2ch_26 | CLUE | 깐깐한 여성 | OPEN_QUESTION | event_only | KEY/KEY | 102-117 | L112 "저 사람들이 에테르가 말했던 외부 손님과 미실리스 관계자가 아닐까요?" | L112 "저 사람들이 에테르가 말했던 외부 손님과 미실리스 관계자가 아닐까요?" |
| little_witch_trick_01 | CLUE | 할로윈 축제 `term:A2__156#E2` | LORE | event_only | MINOR/MINOR | 10-15 | L14 "방주에서 2주 동안 열리는 할로윈 축제인데, 거기서 우리 부스를 여는 거야♡" | L14 "방주에서 2주 동안 열리는 할로윈 축제인데, 거기서 우리 부스를 여는 거야♡" |
| little_witch_trick_01 | CLUE | 미카 `entity:char_미카` | PAST_EVENT | event_only | MINOR/MINOR | 32-35 | L34 "저도 오랜만에 설온장에서 입었던 옷을 꺼내 입어 봤어요." | L34 "저도 오랜만에 설온장에서 입었던 옷을 꺼내 입어 봤어요." |
| little_witch_trick_01 | CLUE | 장난감 부스 | PAST_EVENT | event_only | KEY/KEY | 80-96 | L88 "그래서 이틀 전부터 벨로타랑 접수대 앞에서 기다렸어요." | L88 "그래서 이틀 전부터 벨로타랑 접수대 앞에서 기다렸어요." |
| little_witch_trick_01 | CLUE | 할로윈 축제 `term:A2__156#E2` | LORE | event_only | KEY/KEY | 97-109 | L103 "거기서 1등을 하면, 상금도 받고 다음 축제 우선 참가권도 얻을 수 있어♡" | L103 "거기서 1등을 하면, 상금도 받고 다음 축제 우선 참가권도 얻을 수 있어♡" |
| little_witch_trick_01 | RELATION | 크러스트 `entity:char_크러스트` → 장난감 부스 | status_or_rank | none | KEY/KEY | 133-140 | L138 "우리 부스의 디저트 담당으로 불렀어♡" | L138 "우리 부스의 디저트 담당으로 불렀어♡" |
| little_witch_trick_01 | RELATION | 미카 `entity:char_미카` → 장난감 부스 | status_or_rank | none | KEY/KEY | 152-155 | L154 "미카는 장난감 담당♡" | L154 "미카는 장난감 담당♡" |
| little_witch_trick_01 | RELATION | 지휘관 `entity:char_지휘관` → 장난감 부스 | status_or_rank | none | KEY/KEY | 160-197 | L163 "그래서 아저씨는 만능 담당이야♡" | L163 "그래서 아저씨는 만능 담당이야♡" |
| little_witch_trick_01 | RELATION | 벨로타 `entity:char_벨로타` → 장난감 부스 | status_or_rank | none | KEY/KEY | 208-214 | L211 "나는 이번 부스의 총괄♡" | L211 "나는 이번 부스의 총괄♡" |
| toy_shop_02 | CLUE | 애드미 `entity:char_애드미` | PAST_EVENT | event_only | MINOR/MINOR | 38-41 | L40 "끈으로 놀아주니까 되게 좋아하더라고요." | L40 "끈으로 놀아주니까 되게 좋아하더라고요." |
| toy_shop_02 | CLUE | 폭죽 | PAST_EVENT | event_only | MINOR/MINOR | 155-164 | L163 "새로 개발한 폭죽을 빨리 보고 싶어서 정신없이 하다 보니 이 시간이 됐지 뭐야!" | L163 "새로 개발한 폭죽을 빨리 보고 싶어서 정신없이 하다 보니 이 시간이 됐지 뭐야!" |
| toy_shop_02 | RELATION | 벨로타 `entity:char_벨로타` → 장난감 가게 `surface:장난감가게@event_stories__neverland` | lore_or_management | pair_other | MINOR/MINOR | 155-170 | L165 "흐흥~ 매출이 살짝 올랐을까 기대했는데." | L165 "매출이 살짝 올랐을까 기대했는데." |
| toy_shop_02 | RELATION | 미카 `entity:char_미카` → 장난감 가게 `surface:장난감가게@event_stories__neverland` | lore_or_management | pair_other | MINOR/MINOR | 155-170 | L164 "우우··· 역시 매출은 그대로에요." | L164 "우우··· 역시 매출은 그대로에요." |
| workshop_03 | RELATION | 마이티 툴즈 `entity:squad_마이티_툴즈` → 공방 `term:A2I3__001#E20` | lore_or_management | none | MINOR/MINOR | 2-6 | L2 "못 만드는 게 없는 마이티 툴즈의 공방임다!" | L2 "못 만드는 게 없는 마이티 툴즈의 공방임다!" |
| workshop_03 | RELATION | 리타 `entity:char_리타` → 센티 `entity:char_센티` | command_or_hierarchy | pair_other | MINOR/MINOR | 3-6 | L4 "선배는 잠깐 새로 들어온 기계 좀 보러 나갔슴다!" | L4 "선배는 잠깐 새로 들어온 기계 좀 보러 나갔슴다!" |
| workshop_03 | CLUE | 구시대의 보드 | LORE | event_only | KEY/KEY | 8-13 | L11 "구시대엔 눈 위에서 탈 수 있는 보드가 있었대요!" | L11 "에피넬한테 들었는데, 구시대엔 눈 위에서 탈 수 있는 보드가 있었대요!" |
| workshop_03 | CLUE | 수첩 | ITEM_OR_CODE | event_only | MINOR/MINOR | 101-104 | L104 "보드를 타다가 수첩을 잃어버릴까봐 걱정이 돼서요." | L104 "보드를 타다가 수첩을 잃어버릴까봐 걱정이 돼서요." |
| workshop_03 | CLUE | 지상 | LORE | event_only | MINOR/MINOR | 110-112 | L110 "이 보드를 탈 만큼 눈이 쌓인 곳으로 가려면  지상으로 나가야 하고." | L110 "이 보드를 탈 만큼 눈이 쌓인 곳으로 가려면  지상으로 나가야 하고." |
| workshop_03 | CLUE | 수납장 | ITEM_OR_CODE | event_only | KEY/KEY | 135-142 | L137 "이 널판지에 달려 있는 수납장은, 내일 중앙 정부군에 납품하기로 한 것이고." | L137 "이 널판지에 달려 있는 수납장은, 내일 중앙 정부군에 납품하기로 한 것이고." |
| workshop_03 | CLUE | 눈송이 포장지 | ITEM_OR_CODE | event_only | KEY/KEY | 135-142 | L138 "겉에 붙여놓은 이 눈송이 포장지는, 달란트 몰에서 오늘 저녁까지 요청한 것인데?" | L138 "겉에 붙여놓은 이 눈송이 포장지는, 달란트 몰에서 오늘 저녁까지 요청한 것인데?" |
| milk_03 | CLUE | 밀크 `entity:char_밀크` | PAST_EVENT | event_only | MINOR/KEY | 4-11 | L9 "경기장 조명이 움직이는 바람에, 그 녀석이 잠깐 눈을 찡그려서." | L9 "경기장 조명이 움직이는 바람에, 그 녀석이 잠깐 눈을 찡그려서." |
| milk_03 | CLUE | 밀크 `entity:char_밀크` | PAST_EVENT | event_only | KEY/KEY | 60-67 | L67 "상대는 1회전에서 밀크에게 패배를 안겨줬던 그 니케였다." | L67 "상대는 1회전에서 밀크에게 패배를 안겨줬던 그 니케였다." |
| milk_03 | CLUE | 밀크 `entity:char_밀크` | TRAIT | event_only | KEY/KEY | 69-88 | L71 "상대가 나보다 강할 것 같으면 정면 승부는 피했어." | L71 "상대가 나보다 강할 것 같으면 정면 승부는 피했어." |
| milk_03 | CLUE | 밀크 `entity:char_밀크` | PAST_EVENT | event_only | KEY/KEY | 73-83 | L80 "결국 승률 100%. 의뢰 달성률 100%가 되더라?" | L80 "결국 승률 100%. 의뢰 달성률 100%가 되더라?" |
| milk_03 | CLUE | 물건 | ITEM_OR_CODE | event_only | KEY/KEY | 103-120 | L115 "물건이 우승 상품으로 걸려있으니까, 온갖 고수들이 다 참전했고." | L119 "1회전 때의 나랑 결승전 때의 내가 너무 달라져서, 경의를 표한다나 뭐라나." |
| soda_00 | RELATION | 소다 `entity:char_소다` → 메이드 카페 `term:A2__049#E15` | affiliation | pair_other | MINOR/MINOR | 3-26 | L24 "주문받았습니다아~ 잠시만 기다려주세요!" | L24 "주문받았습니다아~ 잠시만 기다려주세요!" |
| soda_00 | CLUE | 소다 `entity:char_소다` | TRAIT | event_only | KEY/KEY | 43-61 | L61 "소다는 도합 37번의 실수를 저질렀다." | L61 "소다는 도합 37번의 실수를 저질렀다." |
| noir_02 | CLUE | 누아르 `entity:char_누아르` | PAST_EVENT | event_only | MINOR/MINOR | 82-95 | L94 "블랑이랑 했을 때는 딱 맞았는데." | L94 "블랑이랑 했을 때는 딱 맞았는데." |
| moran_02 | CLUE | 순수해 보이는 여자 `entity:char2_순수해_보이는_여자` | PAST_EVENT | event_only | KEY/KEY | 98-102 | L99 "제가 아는 사람한테 다섯 달 전쯤에 100만 크레디트를 빌려줬었는데 지금까지 못 받고 있어요." | L99 "제가 아는 사람한테 다섯 달 전쯤에 100만 크레디트를 빌려줬었는데 지금까지 못 받고 있어요." |
| moran_02 | RELATION | 초췌한 여자 → 가족들 | status_or_rank | none | KEY/KEY | 159-164 | L160 "제가 혼자서 가족들을 보살피고 있는 실질적인 가장이라 당장 돈이 없어서요." | L160 "제가 혼자서 가족들을 보살피고 있는 실질적인 가장이라 당장 돈이 없어서요." |
| moran_02 | CLUE | 초췌한 여자 | PAST_EVENT | event_only | MINOR/MINOR | 165-174 | L169 "저도 몇 번이고 그 사람 집을 찾아갔었는데 못 만났어요···!" | L169 "저도 몇 번이고 그 사람 집을 찾아갔었는데 못 만났어요···!" |
| moran_02 | RELATION | 안타까운 남자 → 동생 `entity:char2_동생` | kinship_or_creation | none | MINOR/MINOR | 218-220 | L218 "제가 아픈 동생을 보살피고 있어서요." | L218 "제가 아픈 동생을 보살피고 있어서요." |
| moran_02 | CLUE | 사연있는 여자 | PAST_EVENT | event_only | MINOR/MINOR | 226-228 | L226 "제가 빌린 돈을 또 사기당해버려서요." | L226 "제가 빌린 돈을 또 사기당해버려서요." |
| eleggboomandshock_03 | RELATION | 지휘관 `entity:char_지휘관` → 도로시 `entity:char_도로시` | conflict_or_hostility | pair_other | MINOR/MINOR | 25-39 | L35 "지휘관 씨는 왜 이렇게 도로시 씨를 경계하는 거져?" | L35 "지휘관 씨는 왜 이렇게 도로시 씨를 경계하는 거져?" |
| eleggboomandshock_03 | CLUE | 라피 `entity:char_라피` | PAST_EVENT | event_only | MINOR/MINOR | 61-64 | L62 "갑자기 제 핸드폰에서 BOOM이 실행됐을 땐, 해킹이라도 당한 줄 알았습니다." | L62 "갑자기 제 핸드폰에서 BOOM이 실행됐을 땐, 해킹이라도 당한 줄 알았습니다." |
| eleggboomandshock_03 | CLUE | 일레그 `entity:char_일레그` | TRAIT | event_only | KEY/KEY | 77-89 | L87 "그러니까 BOOM의 멋짐을 아는 저에겐 BOOM을 모두에게 알려줘야 할 사명이 있는 거져." | L87 "그러니까 BOOM의 멋짐을 아는 저에겐 BOOM을 모두에게 알려줘야 할 사명이 있는 거져." |
| eleggboomandshock_03 | CLUE | BOOM `term:A2__007#E6` | LORE | event_only | KEY/KEY | 115-125 | L122 "네가 분수에 설치한 BOOM은 물을 디스플레이로 사용하는 거지?" | L122 "네가 분수에 설치한 BOOM은 물을 디스플레이로 사용하는 거지?" |
| eleggboomandshock_03 | CLUE | 구름 | OPEN_QUESTION | event_only | KEY/KEY | 127-151 | L141 "구름··· 을 디스플레이로 사용해 보는 건, 어때?" | L141 "구름··· 을 디스플레이로 사용해 보는 건, 어때?" |
| cinderella_crystalwave_01 | CLUE | 잡지 | ITEM_OR_CODE | event_only | KEY/KEY | 3-9 | L5 "우선은 자연스럽게 손을 잡으면 된다는 거네." | L5 "우선은 자연스럽게 손을 잡으면 된다는 거네." |
| blabla_drake_006 | CLUE | 빌런 연합 `entity:org_빌런_연합` | LORE | event_only | MINOR/MINOR | 6-10 | L7 "빌런 연합의 정기 미팅 날이다!" | L7 "빌런 연합의 정기 미팅 날이다!" |
| blabla_drake_006 | CLUE | 드레이크 `entity:char_드레이크` | PAST_EVENT | event_only | KEY/KEY | 29-59 | L59 "그 지갑은 주워서 경찰에 넘겼다" | L59 "그 지갑은 주워서 경찰에 넘겼다" |
| blabla_drake_006 | CLUE | 지휘관 `entity:char_지휘관` | PAST_EVENT | event_only | KEY/MINOR | 88-104 | L104 "그때 계속 바지 지퍼가 열려 있었다!!" | L104 "그때 계속 바지 지퍼가 열려 있었다!!" |
| blabla_leona_002 | CLUE | 코디악 베어 | PAST_EVENT | event_only | KEY/KEY | 63-67 | L67 "상처가 나서 쓰러져있는 걸 발견해서 데려왔어" | L67 "상처가 나서 쓰러져있는 걸 발견해서 데려왔어" |
| blabla_mica_002 | CLUE | 미카 `entity:char_미카` | PAST_EVENT | event_only | KEY/KEY | 15-28 | L22 "벨로타랑 이 주제로 내기를 했는데" | L22 "벨로타랑 이 주제로 내기를 했는데" |
| blabla_mica_002 | RELATION | 미카 `entity:char_미카` → 벨로타 `entity:char_벨로타` | affinity_or_trust | pair_other | MINOR/MINOR | 62-69 | L69 "벨로타가 들으면 실망할 거 같아서 8ㅁ8" | L69 "벨로타가 들으면 실망할 거 같아서 8ㅁ8" |
| blabla_mint_002 | CLUE | 지휘관 `entity:char_지휘관` | PAST_EVENT | event_only | KEY/MINOR | 54-61 | L58 "안부 물으면서 편하게 하면 된다고" | L58 "안부 물으면서 편하게 하면 된다고" |
| blabla_mint_002 | RELATION | 민트 `entity:char_민트` → 선배님 | affinity_or_trust | none | MINOR/MINOR | 102-106 | L106 "평소 좋아하던 선배님이랑 같이하는 프로그램이거든요" | L106 "평소 좋아하던 선배님이랑 같이하는 프로그램이거든요" |
| blabla_mint_002 | CLUE | 선배님 | OPEN_QUESTION | event_only | KEY/KEY | 105-115 | L112 "그건 당연히 비밀~" | L112 "그건 당연히 비밀~" |
| blabla_sakura_003 | CLUE | 온천 | LORE | event_only | MINOR/MINOR | 25-30 | L30 "온천은 방주에서 쉽게 접할 수 없으니 그러실 만도 하십니다" | L30 "온천은 방주에서 쉽게 접할 수 없으니 그러실 만도 하십니다" |
| blabla_sakura_003 | CLUE | 온천탕 | PAST_EVENT | event_only | KEY/KEY | 39-54 | L42 "저택에 인공 온천수를 끌어와 온천탕을 지었습니다" | L42 "저택에 인공 온천수를 끌어와 온천탕을 지었습니다" |
| blabla_sakura_003 | RELATION | 사쿠라 `entity:char_사쿠라` → 부하들 | command_or_hierarchy | none | MINOR/MINOR | 50-54 | L51 "부하들에게 정원에 온천을 조성할 수 있는지 알아보라 했는데" | L51 "부하들에게 정원에 온천을 조성할 수 있는지 알아보라 했는데" |
| blabla_soda_006 | RELATION | 소다 `entity:char_소다` → 메이드 | status_or_rank | none | KEY/KEY | 95-110 | L110 "저는 프로 메이드니까요~~!" | L110 "저는 프로 메이드니까요~~!" |
| blabla_soda_006 | CLUE | 방 | OPEN_QUESTION | event_only | KEY/KEY | 128-158 | L143 "누구 방을 청소한 거야···?" | L143 "누구 방을 청소한 거야···?" |
| blabla_alice_006 | CLUE | 반딧불이 | LORE | event_only | MINOR/MINOR | 48-66 | L51 "지상에는 엉덩이가 빛나는 생물이 있다고요!" | L51 "지상에는 엉덩이가 빛나는 생물이 있다고요!" |
| blabla_d_005 | RELATION | 지휘관 `entity:char_지휘관` → D `entity:char_D` | affinity_or_trust | pair_other | MINOR/MINOR | 75-94 | L88 "에이~ 당신보다 중요한 게 어디 있다고" | L88 "에이~ 당신보다 중요한 게 어디 있다고" |
| blabla_darkhero_001 | RELATION | 엑시아 `entity:char_엑시아` → 광합성 좀 하자 | lore_or_management | none | MINOR/MINOR | 2-22 | L19 "앞으로 레이드 공지는 여기다 할 테니 참고하셈" | L19 "앞으로 레이드 공지는 여기다 할 테니 참고하셈" |
| blabla_darkhero_001 | RELATION | 일레그 `entity:char_일레그` → 광합성 좀 하자 | identity_or_naming | none | KEY/MINOR | 21-34 | L34 "이런 이름 붙여달라고 했어여" | L34 "이런 이름 붙여달라고 했어여" |
| blabla_darkhero_001 | CLUE | 일레그 `entity:char_일레그` | PAST_EVENT | event_only | MINOR/MINOR | 24-34 | L25 "저번에 엑시아 씨랑 트로니 씨랑 방 팠을 땐" | L25 "저번에 엑시아 씨랑 트로니 씨랑 방 팠을 땐" |
| blabla_alonesurviver_001 | RELATION | 토브 `entity:char_토브` → 설산 생존 연합방 | lore_or_management | none | KEY/MINOR | 4-43 | L43 "블라방이 하나 있으면 소통하기에 더 좋을 거 같아서요 ㅎㅎㅎ" | L43 "블라방이 하나 있으면 소통하기에 더 좋을 거 같아서요 ㅎㅎㅎ" |
| blabla_freezeacpu_001 | RELATION | 폴리 `entity:char_폴리` → 시민방 | lore_or_management | none | KEY/MINOR | 2-25 | L22 "기존 A.C.P.U.단체방에 인원을 추가해서" | L22 "기존 A.C.P.U.단체방에 인원을 추가해서" |
| blabla_freezeacpu_001 | RELATION | 미란다 `entity:char_미란다` → 시민방 | identity_or_naming | none | KEY/MINOR | 27-43 | L34 "제 의견입니다!" | L34 "제 의견입니다!" |
| blabla_colorless_01_001 | RELATION | 프리바티 `entity:char_프리바티` → 아인 `entity:char_아인` | status_or_rank | none | MINOR/MINOR | 36-46 | L43 "쌤~" | L43 "쌤~" |
| blabla_colorless_01_001 | RELATION | 프리바티 `entity:char_프리바티` → 츠바이 `entity:char_츠바이` | status_or_rank | none | MINOR/MINOR | 51-61 | L52 "프리바티 선생님?" | L52 "프리바티 선생님?" |
| blabla_colorless_01_001 | RELATION | 프리바티 `entity:char_프리바티` → 라이 `entity:char_라이` | status_or_rank | none | MINOR/MINOR | 63-73 | L64 "선생님 칠칠맞다" | L64 "선생님 칠칠맞다" |
| blabla_colorless_01_001 | CLUE | 여행 | OPEN_QUESTION | event_only | KEY/KEY | 111-139 | L115 "그래서 우리 어디가?" | L115 "그래서 우리 어디가?" |
| blabla_colorless_01_001 | RELATION | 츠바이 `entity:char_츠바이` → 아인 `entity:char_아인` | status_or_rank | pair_other | MINOR/MINOR | 162-172 | L169 "츠바이 선배 진짜" | L169 "츠바이 선배 진짜" |
| blabla_pioneer_003 | CLUE | 라푼젤 `entity:char_라푼젤` | PAST_EVENT | event_only | MINOR/KEY | 9-13 | L13 "라푼젤이 안전하게 데려다줬어" | L13 "라푼젤이 안전하게 데려다줬어" |
| blabla_pioneer_003 | CLUE | 홍련 `entity:char_홍련` | PAST_EVENT | event_only | MINOR/MINOR | 21-25 | L22 "그런데생각해보니모처럼다같이만났는데" | L22 "그런데생각해보니모처럼다같이만났는데" |
| blabla_pioneer_003 | CLUE | 홍련 `entity:char_홍련` | TRAIT | event_only | KEY/KEY | 45-64 | L55 "산책을하면서한잔하고싶어지지뭔가" | L55 "산책을하면서한잔하고싶어지지뭔가" |

### thin 91

| 장면 | 종류 | 두 끝 | 관계·단서 종류 | 그래프 | weight | 줄 | 1회차 인용 | 2회차 인용 |
|---|---|---|---|---|---|---|---|---|
| one_more_time_06 | CLUE | 클레이 `entity:char_클레이` | OPEN_QUESTION | event_only | KEY/KEY | 107-145 | L140 "오늘따라 안 하던 실수를 많이 하네." | L140 "오늘따라 안 하던 실수를 많이 하네." |
| jinx_player_02 | RELATION | 블랑 `entity:char_블랑` → 누아르 `entity:char_누아르` | kinship_or_creation | pair_other | MINOR/MINOR | 46-86 | L84 "쌍둥이들이 부탁했군요." | L84 "쌍둥이들이 부탁했군요." |
| jinx_player_02 | RELATION | 블랑 `entity:char_블랑` → 루주 `entity:char_루주` | affinity_or_trust | pair_other | KEY/KEY | 84-97 | L86 "어디 아픈 건 아닌지, 무슨 일이 있는 건 아닌지 걱정하더라." | L86 "어디 아픈 건 아닌지, 무슨 일이 있는 건 아닌지 걱정하더라." |
| jinx_player_02 | RELATION | 누아르 `entity:char_누아르` → 루주 `entity:char_루주` | affinity_or_trust | pair_other | KEY/KEY | 84-97 | L86 "어디 아픈 건 아닌지, 무슨 일이 있는 건 아닌지 걱정하더라." | L86 "어디 아픈 건 아닌지, 무슨 일이 있는 건 아닌지 걱정하더라." |
| jinx_player_02 | CLUE | 루주 `entity:char_루주` | PAST_EVENT | event_only | KEY/KEY | 89-97 | L90 "며칠 동안 방에서 안 나왔었다면서?" | L90 "며칠 동안 방에서 안 나왔었다면서?" |
| 2x2_love_1ch_00 | CLUE | 프리바티 `entity:char_프리바티` | OPEN_QUESTION | event_only | KEY/KEY | 190-213 | L201 "그래? 그럼 뭐 때문에 긴장했는데?" | L201 "그래? 그럼 뭐 때문에 긴장했는데?" |
| 2x2_love_1ch_00 | RELATION | 학생들 → 프리바티 `entity:char_프리바티` | affinity_or_trust | none | MINOR/MINOR | 195-199 | L199 "학생들도 저를 많이 의지해주고요." | L199 "학생들도 저를 많이 의지해주고요." |
| 2x2_love_1ch_44 | CLUE | 아르카나 `entity:char_아르카나` | PAST_EVENT | event_only | MINOR/MINOR | 218-220 | L219 "그래도··· 선생님이 칭찬해 주기로 했잖아요." | L219 "그래도··· 선생님이 칭찬해 주기로 했잖아요." |
| 2x2_love_2ch_13 | RELATION | 츠바이 `entity:char_츠바이` → 아인 `entity:char_아인` | status_or_rank | pair_other | MINOR/MINOR | 79-85 | L84 "대박! 선배, 선배 덕분이에요!" | L84 "대박! 선배, 선배 덕분이에요!" |
| 2x2_love_2ch_13 | RELATION | 라이 `entity:char_라이` → 에이미 `entity:char_에이미` | status_or_rank | none | MINOR/MINOR | 89-92 | L90 "라이 선배랑 선생님은 먼저 나와계시네요?" | L90 "응? 그나저나, 라이 선배랑 선생님은 먼저 나와계시네요?" |
| 2x2_love_2ch_13 | RELATION | 츠바이 `entity:char_츠바이` → 에이미 `entity:char_에이미` | status_or_rank | none | MINOR/MINOR | 109-113 | L110 "츠바이 선배, 일단 천천히···." | L110 "츠바이 선배, 일단 천천히···." |
| 2x2_love_2ch_38 | CLUE | 사진부 `entity:org_사진부` | PAST_EVENT | event_only | MINOR/MINOR | 23-25 | L25 "어제 손님 열일곱 분 왔거든요." | L25 "어제 손님 열일곱 분 왔거든요." |
| 2x2_love_2ch_39 | RELATION | 지휘관 `entity:char_지휘관` → 점술부 `entity:org_점술부` | affiliation | none | MINOR/MINOR | 18-36 | L21 "줄은 우리 점술부 줄이었고." | L21 "줄은 우리 점술부 줄이었고." |
| 2x2_love_2ch_39 | RELATION | 아르카나 `entity:char_아르카나` → 점술부 `entity:org_점술부` | affiliation | pair_other | MINOR/MINOR | 21-34 | L21 "줄은 우리 점술부 줄이었고." | L21 "줄은 우리 점술부 줄이었고." |
| 2x2_love_2ch_39 | RELATION | 화사한 여자 → 지휘관 `entity:char_지휘관` | affinity_or_trust | none | MINOR/KEY | 25-50 | L44 "제가··· 짝사랑 중이거든요?" | L44 "제가··· 짝사랑 중이거든요?" |
| 2x2_love_2ch_39 | CLUE | 아르카나 `entity:char_아르카나` | OPEN_QUESTION | event_only | KEY/KEY | 165-183 | L183 "···아니, 누가 봐도 평소의 모습은 아니었다." | L183 "···아니, 누가 봐도 평소의 모습은 아니었다." |
| 2x2_love_2ch_60 | CLUE | 켈리 `entity:char_켈리` | PAST_EVENT | event_only | KEY/KEY | 110-117 | L116 "아까 학교에서 길 잃었을 때, 언니가 엄마 찾아줬어!" | L116 "아까 학교에서 길 잃었을 때, 언니가 엄마 찾아줬어!" |
| 2x2_love_2ch_60 | RELATION | 켈리 `entity:char_켈리` → 부드러운 인상의 여자 `surface:부드러운인상의여자@event_stories__2x2_love_2ch` | kinship_or_creation | pair_other | KEY/KEY | 114-133 | L116 "언니가 엄마 찾아줬어!" | L116 "언니가 엄마 찾아줬어!" |
| 2x2_love_2ch_60 | RELATION | 부드러운 인상의 여자 `surface:부드러운인상의여자@event_stories__2x2_love_2ch` → 험상궂은 인상의 남자 | kinship_or_creation | none | KEY/KEY | 119-141 | L141 "저도 켈리랑··· 남편이랑 같이 집에서 볼게요." | L141 "저도 켈리랑··· 남편이랑 같이 집에서 볼게요." |
| 2x2_love_2ch_60 | RELATION | 험상궂은 인상의 남자 → 부드러운 인상의 여자 `surface:부드러운인상의여자@event_stories__2x2_love_2ch` | affinity_or_trust | none | KEY/KEY | 128-131 | L130 "여보가 둘째 임신도 했고···." | L130 "여보가 둘째 임신도 했고···." |
| 2x2_love_2ch_60 | RELATION | 지휘관 `entity:char_지휘관` → 미미르 부속고 축제 실행 위원회 | status_or_rank | none | KEY/KEY | 149-166 | L161 "책임자인 내가 결정한 거니까." | L161 "책임자인 내가 결정한 거니까." |
| b-side_idol_03 | CLUE | 아니스 `entity:char_아니스` | PAST_EVENT | event_only | KEY/KEY | 2-3 | L2 "딸기 맛도 까먹은데다가 민트에게 2개를 넘겨준 것 때문에." | L2 "딸기 맛도 까먹은데다가 민트에게 2개를 넘겨준 것 때문에." |
| b-side_idol_03 | CLUE | 민트 `entity:char_민트` | OPEN_QUESTION | event_only | KEY/KEY | 75-89 | L89 "그런데 내가 왜 좋아하는 거야." | L89 "그런데 내가 왜 좋아하는 거야." |
| b-side_idol_03 | CLUE | 민트 `entity:char_민트` | TRAIT | event_only | MINOR/MINOR | 128-134 | L133 "평소에는 집에서 자기 관리 하면서 쉬는 걸 좋아해요." | L133 "평소에는 집에서 자기 관리 하면서 쉬는 걸 좋아해요." |
| b-side_idol_03 | CLUE | 민트 `entity:char_민트` | PAST_EVENT | event_only | MINOR/MINOR | 154-157 | L155 "일주일간 민트 얼굴로 살기 VS 1000만 크레디트 한 번에 입금 받기." | L155 "일주일간 민트 얼굴로 살기 VS 1000만 크레디트 한 번에 입금 받기." |
| great_villain_union_13 | CLUE | 다크 매터 `term:A2__018#E2` | LORE | event_only | KEY/KEY | 10-38 | L35 "다크 매터로 싸여져, 글러트니에게 흡수되지 않은 채." | L35 "다크 매터로 싸여져, 글러트니에게 흡수되지 않은 채." |
| great_villain_union_13 | CLUE | 글러트니 `entity:char2_글러트니` | PAST_EVENT | event_only | MINOR/MINOR | 83-89 | L88 "상대는 메티스 버스터 조차 삼켜버리는 괴물 같은 놈." | L88 "상대는 메티스 버스터 조차 삼켜버리는 괴물 같은 놈." |
| great_villain_union_13 | RELATION | 그레이브 `entity:char_그레이브` → 빌런 연합 `entity:org_빌런_연합` | affiliation | pair_other | KEY/KEY | 169-195 | L195 "사상 최악의 빌런 연합이라고--!!" | L195 "사상 최악의 빌런 연합이라고--!!" |
| great_villain_union_13 | RELATION | 지즈 `entity:char_지즈` → 빌런 연합 `entity:org_빌런_연합` | affiliation | pair_other | KEY/KEY | 169-195 | L195 "사상 최악의 빌런 연합이라고--!!" | L195 "사상 최악의 빌런 연합이라고--!!" |
| great_villain_union_13 | RELATION | 지휘관 `entity:char_지휘관` → 빌런 연합 `entity:org_빌런_연합` | affiliation | pair_other | KEY/KEY | 178-195 | L178 "그렇게 나는 드레이크의 손을 잡고 일어나 삼인방의 옆에 섰다." | L178 "그렇게 나는 드레이크의 손을 잡고 일어나 삼인방의 옆에 섰다." |
| hotel_08 | CLUE | 사진 | ITEM_OR_CODE | event_only | KEY/MINOR | 111-124 | L113 "사진에는 나와 앨리스가 나란히 서있었다." | L113 "사진에는 나와 앨리스가 나란히 서있었다." |
| hotel_08 | RELATION | 토끼 씨 → 지휘관 `entity:char_지휘관` | identity_or_naming | none | KEY/KEY | 111-125 | L125 "토끼 씨에 대해서 알려달라고 하셨으니까요!" | L120 "나였네···." |
| maid_cafe_01 | CLUE | 비스킷 `entity:char_비스킷` | TRAIT | event_only | KEY/KEY | 40-56 | L49 "비스킷은 카페인을 먹으면 안 되는데," | L49 "비스킷은 카페인을 먹으면 안 되는데," |
| maid_cafe_01 | CLUE | 비스킷 `entity:char_비스킷` | TRAIT | event_only | KEY/KEY | 104-115 | L109 "사실 비스킷은 케첩도 먹으면 안 돼." | L109 "사실 비스킷은 케첩도 먹으면 안 돼." |
| trendy_bar_08 | SPEAKER | ??? → 목단 `entity:char_목단` | - | none | MINOR/MINOR | 3-12 | L9 "아늬이~ 왜 놔는 안 되는 거냐구!" | L9 "아늬이~ 왜 놔는 안 되는 거냐구!" |
| trendy_bar_12 | CLUE | 폴크방 `entity:char_폴크방` | TRAIT | event_only | MINOR/MINOR | 31-45 | L45 "길을 걷고 있는데, 너무 더워서 시원한 거라도 마시려고 들어왔어요." | L45 "길을 걷고 있는데, 너무 더워서 시원한 거라도 마시려고 들어왔어요." |
| signal_01 | CLUE | 시그널 `entity:char_시그널` | PAST_EVENT | event_only | KEY/KEY | 29-32 | L30 "카페에서 시그널을 도와주셨다고 들었습니다." | L30 "카페에서 시그널을 도와주셨다고 들었습니다." |
| signal_01 | SPEAKER | ??? → 로잘린 `entity:char_로잘린` | - | none | KEY/KEY | 51-61 | L51 "선배를 좋아해!" | L51 "선배를 좋아해!" |
| signal_01 | RELATION | 로잘린 `entity:char_로잘린` → 선배 `entity:char_올란도` | affinity_or_trust | pair_other | MINOR/MINOR | 51-71 | L51 "선배를 좋아해!" | L51 "선배를 좋아해!" |
| signal_01 | CLUE | 시그널 `entity:char_시그널` | OPEN_QUESTION | event_only | KEY/KEY | 229-257 | L234 "그게··· 비, 비밀이에요!" | L234 "그게··· 비, 비밀이에요!" |
| admi_03 | RELATION | 프리바티 `entity:char_프리바티` → 애드미 `entity:char_애드미` | affinity_or_trust | pair_other | MINOR/MINOR | 2-10 | L10 "걱정돼서 그래요. 정말 무슨 일 있는 거 아니죠?" | L10 "걱정돼서 그래요. 정말 무슨 일 있는 거 아니죠?" |
| admi_03 | CLUE | 애드미 `entity:char_애드미` | PAST_EVENT | event_only | KEY/KEY | 49-51 | L50 "애드미와 연락이 되지 않는다." | L49 "마지막으로 코스모 버거에 간 이후부터." |
| admi_03 | CLUE | 고양이 인형 | ITEM_OR_CODE | event_only | KEY/KEY | 112-117 | L112 "이제 오늘만 먹으면 고양이 인형을 얻을 수 있겠네." | L112 "이제 오늘만 먹으면 고양이 인형을 얻을 수 있겠네." |
| soda_02 | RELATION | 소다 `entity:char_소다` → 메이드 카페 `term:A2__049#E15` | status_or_rank | pair_other | MINOR/MINOR | 2-14 | L14 "메이드로서 손님분들을 모셔야 하니까" | L14 "메이드로서 손님분들을 모셔야 하니까···." |
| soda_02 | CLUE | 소다 `entity:char_소다` | TRAIT | event_only | KEY/KEY | 11-25 | L21 "계속해서 손님들 기색만 신경 쓰느라." | L21 "계속해서 손님들 기색만 신경 쓰느라." |
| soda_02 | CLUE | 소다 `entity:char_소다` | TRAIT | event_only | KEY/KEY | 70-88 | L70 "소다는 눈을 감은 채로 서빙을 하고 있다." | L70 "소다는 눈을 감은 채로 서빙을 하고 있다." |
| soda_02 | CLUE | 메이드 카페 `term:A2__049#E15` | LORE | event_only | MINOR/MINOR | 133-136 | L136 "지명 메뉴는 무조건 지명받은 사람이 만드러." | L136 "지명 메뉴는 무조건 지명받은 사람이 만드러." |
| biscuit_01 | CLUE | 비스킷 `entity:char_비스킷` | TRAIT | event_only | MINOR/MINOR | 38-41 | L41 "이내 비스킷의 꼬리가 축 처졌다." | L41 "이내 비스킷의 꼬리가 축 처졌다." |
| biscuit_01 | CLUE | 로열사료 `term:A2__043#E12` | ITEM_OR_CODE | event_only | KEY/KEY | 57-70 | L69 "시중에서 제일 비싸다는 [로열사료]?!" | L69 "시중에서 제일 비싸다는 [로열사료]?!" |
| biscuit_01 | CLUE | 베아트리체 `entity:char_베아트리체` | TRAIT | event_only | MINOR/KEY | 144-148 | L146 "뭐?! 요일별로 사료가 다르다고?!" | L146 "뭐?! 요일별로 사료가 다르다고?!" |
| rouge_01 | CLUE | 게임 | LORE | event_only | MINOR/MINOR | 19-39 | L36 "카드의 합이 더 높은 사람이 패배하게 돼요." | L36 "카드의 합이 더 높은 사람이 패배하게 돼요." |
| rouge_01 | CLUE | 루주 `entity:char_루주` | TRAIT | event_only | KEY/KEY | 126-144 | L126 "표정이 드러난 루주를 보는 건 처음이라 새로웠어." | L126 "표정이 드러난 루주를 보는 건 처음이라 새로웠어." |
| rouge_01 | CLUE | 루주 `entity:char_루주` | OPEN_QUESTION | event_only | KEY/KEY | 143-166 | L156 "지금 상태로는 게임 진행이 불가할 것 같아요." | L156 "지금 상태로는 게임 진행이 불가할 것 같아요." |
| quency_escapequeen_02 | CLUE | 이상한 도둑들 | PAST_EVENT | event_only | KEY/KEY | 49-64 | L56 "여자 한 명과 남자 한 명이 벽을 부수려고 했다고 합니다!" | L56 "여자 한 명과 남자 한 명이 벽을 부수려고 했다고 합니다!" |
| quency_escapequeen_02 | RELATION | 폴리 `entity:char_폴리` → 미란다 `entity:char_미란다` | command_or_hierarchy | pair_other | MINOR/MINOR | 79-81 | L81 "폴리가 조금이라도 이상하다 싶으면 다 경찰서로 데려오라고 했기 때문입니다!" | L81 "폴리가 조금이라도 이상하다 싶으면 다 경찰서로 데려오라고 했기 때문입니다!" |
| quency_escapequeen_02 | CLUE | 퀀시 `entity:char_퀀시` | TRAIT | event_only | KEY/KEY | 149-152 | L151 "이리저리 잘 빠져나가는 걸로." | L151 "이리저리 잘 빠져나가는 걸로." |
| quency_escapequeen_02 | CLUE | 범인 | OPEN_QUESTION | event_only | KEY/KEY | 178-185 | L185 "우리 눈앞에 범인이 제 발로 나타났다." | L185 "퀀시의 말대로. 우리 눈앞에 범인이 제 발로 나타났다." |
| prika_01 | CLUE | [PA] | ITEM_OR_CODE | event_only | KEY/KEY | 121-135 | L126 "펜을 들어, 프리카의 이름 앞에 [PA]를 추가한다." | L126 "펜을 들어, 프리카의 이름 앞에 [PA]를 추가한다." |
| belorta_pumpkinwitch_03 | CLUE | 지휘관 `entity:char_지휘관` | PAST_EVENT | event_only | MINOR/MINOR | 5-12 | L7 "[울음 참기 챌린지] 영상을 보자마자 바로 울어버릴 줄은~" | L7 "[울음 참기 챌린지] 영상을 보자마자 바로 울어버릴 줄은~" |
| belorta_pumpkinwitch_03 | CLUE | 미카 `entity:char_미카` | TRAIT | event_only | MINOR/MINOR | 12-16 | L16 "아, 미카는 보여줄 때마다 울더라?" | L16 "아, 미카는 보여줄 때마다 울더라?" |
| belorta_pumpkinwitch_03 | SPEAKER | ??? → 미카 `entity:char_미카` | - | none | KEY/KEY | 130-141 | L141 "뭐야~ 미카였구나~" | L141 "뭐야~ 미카였구나~" |
| belorta_pumpkinwitch_03 | CLUE | 녹음기 | ITEM_OR_CODE | event_only | KEY/KEY | 152-164 | L157 "녹음기에서 내 비명소리가 재생된다." | L157 "녹음기에서 내 비명소리가 재생된다." |
| treasurestory_privaty_04 | CLUE | 구연산 | ITEM_OR_CODE | event_only | KEY/KEY | 163-175 | L165 "두 분께 드릴 구연산은 짐에 같이 넣어놨으니, 바로 꺼내서 가져가시면 된다고 적혀있어요." | L165 "두 분께 드릴 구연산은 짐에 같이 넣어놨으니, 바로 꺼내서 가져가시면 된다고 적혀있어요." |
| treasurestory_privaty_04 | CLUE | 에이드 `entity:char_에이드` | PAST_EVENT | event_only | KEY/KEY | 196-213 | L204 "조금이나마 마음의 짐을 덜어드리려고 했는데···." | L204 "조금이나마 마음의 짐을 덜어드리려고 했는데···." |
| treasurestory_flora_03 | RELATION | 센티 `entity:char_센티` → 란타나님 | identity_or_naming | none | MINOR/MINOR | 60-65 | L63 "괜찮습니다, 란타나님." | L63 "괜찮습니다, 란타나님." |
| treasurestory_flora_03 | CLUE | 화분 | ITEM_OR_CODE | event_only | KEY/KEY | 194-223 | L223 "그렇게 우리는 한동안 손을 포갠 채, 함께 화분을 천천히 다듬어갔다." | L223 "그렇게 우리는 한동안 손을 포갠 채, 함께 화분을 천천히 다듬어갔다." |
| blabla_marciana_003 | RELATION | 지휘관 `entity:char_지휘관` → 학생들 | status_or_rank | none | MINOR/MINOR | 3-13 | L7 "이번에도 임시 교사로 오신다고 전해 들었습니다." | L7 "이번에도 임시 교사로 오신다고 전해 들었습니다." |
| blabla_marciana_003 | CLUE | 협동 평가 | LORE | event_only | MINOR/MINOR | 9-13 | L13 "그리고 두번의 평균값으로 성적을 산출하는 방식입니다." | L13 "그리고 두번의 평균값으로 성적을 산출하는 방식입니다." |
| blabla_marciana_003 | CLUE | 블라 `term:A2__068#E10` | LORE | event_only | MINOR/KEY | 30-67 | L52 "태블릿에도 블라가 연동되어 있던 모양입니다." | L37 "큐티 돌즈 한정판 굿즈 구매" |
| blabla_marciana_003 | RELATION | 마르차나 `entity:char_마르차나` → 학생들 | status_or_rank | none | MINOR/MINOR | 57-61 | L58 "이 물품들은··· 교사로서···." | L58 "이 물품들은··· 교사로서···." |
| blabla_brid_002 | CLUE | 수상한 승객 | PAST_EVENT | event_only | KEY/KEY | 34-58 | L43 "라는 유언비어를 퍼트리고 다니는 승객이 있다는" | L43 "라는 유언비어를 퍼트리고 다니는 승객이 있다는" |
| blabla_brid_002 | CLUE | CCTV | PAST_EVENT | event_only | MINOR/MINOR | 64-73 | L70 "부끄럽게도 오늘 담당자의 실수로 카메라가 망가져" | L70 "부끄럽게도 오늘 담당자의 실수로 카메라가 망가져" |
| blabla_brid_002 | CLUE | AFX 열차 테러 사건 `term:A2__005#E11` | PAST_EVENT | event_only | KEY/KEY | 133-139 | L136 "아무래도 이전에 AFX 열차 테러 사건이 있었던 터라" | L136 "아무래도 이전에 AFX 열차 테러 사건이 있었던 터라" |
| blabla_brid_002 | RELATION | 수상한 승객 → 노벨 `entity:char_노벨` | identity_or_naming | none | KEY/KEY | 172-202 | L202 "노벨에게 연락해서 주의하라고 전해야겠다." | L202 "노벨에게 연락해서 주의하라고 전해야겠다." |
| blabla_brid_006 | RELATION | 지휘관 `entity:char_지휘관` → 브리드 `entity:char_브리드` | affinity_or_trust | pair_other | MINOR/MINOR | 25-43 | L28 "제대로 쉬고 있나 해서" | L28 "제대로 쉬고 있나 해서" |
| blabla_eunhwa_002 | CLUE | 엠마 `entity:char_엠마` | PAST_EVENT | event_only | KEY/KEY | 65-88 | L74 "엠마가 며칠 내내 귀찮게 굴길래" | L88 "방금 건 엠마를 대신한 질문이었어" |
| blabla_helm_005 | CLUE | 수영복 | PAST_EVENT | event_only | MINOR/MINOR | 60-81 | L60 "기부 받은 옷이라서 일단" | L60 "기부 받은 옷이라서 일단" |
| blabla_helm_005 | RELATION | 헬름 `entity:char_헬름` → 지휘관 `entity:char_지휘관` | affinity_or_trust | pair_other | MINOR/MINOR | 185-196 | L196 "귀관이라면 다르지 않을까 기대하며 문자한 거였거든" | L196 "귀관이라면 다르지 않을까 기대하며 문자한 거였거든" |
| blabla_lordforjustice_004 | RELATION | 케이 `entity:char_K` → K `entity:char_K` | identity_or_naming | memo_only | MINOR/MINOR | 2-7 | L4 "아르카나님이 케이 님을 초대하였습니다." | L4 "아르카나님이 케이 님을 초대하였습니다." |
| blabla_lordforjustice_004 | CLUE | K `entity:char_K` | PAST_EVENT | event_only | MINOR/MINOR | 4-31 | L10 "블라 아이디 만드셨다면서요?" | L10 "블라 아이디 만드셨다면서요?" |
| blabla_lordforjustice_004 | CLUE | 아르카나 `entity:char_아르카나` | PAST_EVENT | event_only | MINOR/MINOR | 70-74 | L74 "저 혼자 정리하느라 엄청 힘들었다구요" | L74 "저 혼자 정리하느라 엄청 힘들었다구요" |
| blabla_lordforjustice_004 | CLUE | 목단 `entity:char_목단` | PAST_EVENT | event_only | KEY/KEY | 70-89 | L80 "그건 목단 쟤가 한건데" | L80 "그건 목단 쟤가 한건데" |
| blabla_lordforjustice_004 | CLUE | 목단 `entity:char_목단` | PAST_EVENT | event_only | MINOR/MINOR | 127-146 | L131 "엉 공룡 대백과 빌려왔는데" | L131 "엉 공룡 대백과 빌려왔는데" |
| blabla_bestseller_004 | CLUE | 제1회 베스트셀러배 다가회 `term:A2__122#E7` | PAST_EVENT | event_only | KEY/KEY | 156-181 | L163 "우리 셋이 너를 초대하려 했어" | L163 "우리 셋이 너를 초대하려 했어" |
| blabla_external_005 | CLUE | 메이든 `entity:char_메이든` | PAST_EVENT | event_only | KEY/KEY | 152-189 | L174 "게임 중이었구나!" | L174 "게임 중이었구나!" |
| blabla_external_005 | CLUE | 녹음 | ITEM_OR_CODE | event_only | KEY/KEY | 191-204 | L201 "당연히 빈틈없이 했지" | L201 "당연히 빈틈없이 했지" |
| blabla_external_005 | CLUE | 교회 첨탑의 그림자 | ITEM_OR_CODE | event_only | MINOR/MINOR | 206-216 | L210 "만월이 뜨면 보이는 교회 첨탑의 그림자" | L210 "만월이 뜨면 보이는 교회 첨탑의 그림자" |
| blabla_bunnyx777_001 | CLUE | 루주 `entity:char_루주` | PAST_EVENT | event_only | MINOR/MINOR | 9-22 | L16 "아까 너무 차갑게 말씀드린 것 같아서 따로 잠시 이야기 나누고자 방을 하나 팠어요" | L16 "아까 너무 차갑게 말씀드린 것 같아서 따로 잠시 이야기 나누고자 방을 하나 팠어요" |
| blabla_fatalmaid_003 | CLUE | 휴게실 화이트보드 | LORE | event_only | MINOR/MINOR | 96-106 | L103 "휴게실 화이트보드에 적어놓으시면 돼요~" | L103 "휴게실 화이트보드에 적어놓으시면 돼요~" |
| blabla_fatalmaid_003 | CLUE | 벨벳 `entity:char_벨벳` | PAST_EVENT | event_only | KEY/KEY | 111-148 | L130 "먹여줬어♥" | L130 "먹여줬어♥" |
| blabla_primadonna_002 | RELATION | 찌질이 래퍼 → 볼륨 `entity:char_볼륨` | conflict_or_hostility | none | KEY/KEY | 115-122 | L119 "날 디스하는 여론몰이를 하는 찌질이 래퍼가 있어" | L119 "날 디스하는 여론몰이를 하는 찌질이 래퍼가 있어" |

### normal 57

| 장면 | 종류 | 두 끝 | 관계·단서 종류 | 그래프 | weight | 줄 | 1회차 인용 | 2회차 인용 |
|---|---|---|---|---|---|---|---|---|
| main_01_05 | CLUE | 블랙스미스 `term:A2__068#E9` | ITEM_OR_CODE | event_only | MINOR/MINOR | 87-89 | L88 "타일런트 모델 003 블랙스미스" | L88 "타일런트 모델 003 블랙스미스" |
| main_45_07 | RELATION | 에닉 `entity:char_에닉` → 엔드리스 `entity:char_엔드리스` | kinship_or_creation | pair_other | KEY/KEY | 85-89 | L88 "에닉···! 얼마나 괴물 같은 걸 만든 거야!" | L88 "에닉···! 얼마나 괴물 같은 걸 만든 거야!" |
| main_45_07 | CLUE | 화력 | ITEM_OR_CODE | event_only | MINOR/MINOR | 171-184 | L182 "주위에 사람이 없으니 맘껏 쏟아부으라는 말씀이시죠?" | L182 "주위에 사람이 없으니 맘껏 쏟아부으라는 말씀이시죠? 알겠습니다!" |
| main_45_07 | CLUE | 아니스 `entity:char_아니스` | TRAIT | event_only | KEY/KEY | 316-349 | L330 "날아가는 총알이 보인다. 폭발이 천천히 퍼진다. 흩날리는 파편을 잡을 수 있을 것 같다." | L330 "날아가는 총알이 보인다. 폭발이 천천히 퍼진다. 흩날리는 파편을 잡을 수 있을 것 같다." |
| chapter_49_01 | RELATION | 아우터 림 주민 → 아우터 림 `term:A2__011#E7` | origin_or_transformation | none | KEY/MINOR | 10-15 | L10 "우리는 아우터 림에서 태어났다." | L10 "우리는 아우터 림에서 태어났다." |
| chapter_49_01 | RELATION | 아우터 림 주민 → 아우터 림 `term:A2__011#E7` | affinity_or_trust | none | KEY/KEY | 14-29 | L24 "이 곳, 우리의 세계인 아우터 림에서 잠들기로." | L24 "이 곳, 우리의 세계인 아우터 림에서 잠들기로." |
| chapter_49_01 | RELATION | E.H. `entity:char_E_H` → 자칼 `entity:char_자칼` | command_or_hierarchy | pair_other | MINOR/MINOR | 32-39 | L39 "아니. 둬. 언더월드 퀸한테 연락할게." | L38 "이제 옮기면 돼?" |
| chapter_49_01 | CLUE | 방주 `term:A2__001#E1` | OPEN_QUESTION | event_only | KEY/KEY | 49-59 | L56 "이렇게 서두를 수밖에 없는 이유가 있겠지." | L56 "이렇게 서두를 수밖에 없는 이유가 있겠지." |
| chapter_49_01 | RELATION | 자칼 `entity:char_자칼` → 지상 | affinity_or_trust | none | MINOR/MINOR | 57-65 | L62 "응! 지상 좋아!" | L62 "응! 지상 좋아!" |
| chapter_49_01 | RELATION | 잉그리드 `entity:char_잉그리드` → 엘리시온 `entity:org_엘리시온` | status_or_rank | none | MINOR/MINOR | 76-89 | L79 "택티컬의 선두주자 엘리시온이 똑똑히 보여줄 것이다!" | L79 "랩쳐 놈들에게 택티컬의 선두주자 엘리시온이 똑똑히 보여줄 것이다!" |
| chapter_49_01 | CLUE | 3차 지상 탈환전 `term:A2__002#E8` | LORE | event_only | KEY/KEY | 76-91 | L90 "중앙 정부 주요 인사들의 3차 지상 탈환전 이후에 있을 막대한 이득에 대해 늘어놓는 프로그램이 재생된다." | L90 "이어서 중앙 정부 주요 인사들의 3차 지상 탈환전 이후에 있을 막대한 이득에 대해 늘어놓는 프로그램이 재생된다." |
| chapter_49_01 | RELATION | 슈엔 `entity:char_슈엔` → 미실리스 `entity:org_미실리스` | status_or_rank | pair_other | MINOR/MINOR | 80-89 | L83 "미실리스가 다 알아서 지상을 갖다바쳐줄 테니까" | L83 "미실리스가 다 알아서 지상을 갖다바쳐줄 테니까, 파티나 준비하라고." |
| chapter_49_01 | RELATION | 머스탱 `entity:char_머스탱` → Tetra `entity:org_테트라_라인` | status_or_rank | none | MINOR/MINOR | 84-89 | L89 "[3차 지상 탈환전 기념 CEO들의 인사]" | L87 "Entertainment Power로 무장한 Tetra의 Girl들E!" |
| chapter_49_01 | CLUE | 이터널 스카이 정비공 | PAST_EVENT | event_only | MINOR/MINOR | 113-115 | L113 "좀 전에 쉘터로 강제 이동시킨 시민 한 분은, 어제 이터널 스카이 정비공으로 취직했다고 했어요." | L113 "좀 전에 쉘터로 강제 이동시킨 시민 한 분은, 어제 이터널 스카이 정비공으로 취직했다고 했어요." |
| chapter_49_01 | CLUE | 해피 주 `entity:squad_해피_주` | LORE | event_only | MINOR/MINOR | 149-155 | L152 "거리를 떠도는 고양이들은 해피 주 녀석들이 빠짐없이 데려가고 있어." | L152 "거리를 떠도는 고양이들은 해피 주 녀석들이 빠짐없이 데려가고 있어." |
| miracle_snow_14 | CLUE | 앤 `entity:char_앤` | OPEN_QUESTION | event_only | KEY/KEY | 75-84 | L76 "그 원인에 대해 알고 있는 게 있나요-" | L76 "그 원인에 대해 알고 있는 게 있나요-" |
| miracle_snow_14 | CLUE | 앤 `entity:char_앤` | TRAIT | event_only | KEY/KEY | 75-84 | L84 "앤의 기억이 매일 리셋되는 건 마음 아픈 일입니다만- 지금 상태는 명백히 [정상 작동]하지 않는 것입니다-" | L84 "앤의 기억이 매일 리셋되는 건 마음 아픈 일입니다만- 지금 상태는 명백히 [정상 작동]하지 않는 것입니다-" |
| miracle_snow_14 | RELATION | 루피 `entity:char_루피` → 앤 `entity:char_앤` | affinity_or_trust | pair_other | KEY/KEY | 97-104 | L103 "그랬다가 앤이 다시 원래대로 돌아가면 어떡해···!" | L103 "그랬다가 앤이 다시 원래대로 돌아가면 어떡해···!" |
| bluewater_wisland_19 | SPEAKER | ??? → 페퍼 `entity:char_페퍼` | - | none | KEY/KEY | 92-98 | L98 "그 장소에서 페퍼가, 제 등을 밀었던 걸." | L98 "그 장소에서 페퍼가, 제 등을 밀었던 걸." |
| nya_nya_paradise_11 | RELATION | 루루 `entity:char_루루` → 사람 | affinity_or_trust | none | KEY/KEY | 81-94 | L82 "루루는 처음 보는 사람들에게 자기 턱을 쉽게 내어줬고, 경계 또한 하지 않았다." | L94 "사람에게 사랑을 듬뿍 받는 고양이가 되어있었다." |
| dazzling_cupid_14 | RELATION | 나가 `entity:char_나가` → 졸업반 | status_or_rank | none | MINOR/MINOR | 44-46 | L45 "우린 아직 학생인 데다 졸업반인걸." | L45 "우린 아직 학생인 데다 졸업반인걸." |
| red_ash_14 | RELATION | 지휘관 `entity:char_엔더슨` → 갓데스 스쿼드 `entity:squad_갓데스_스쿼드` | command_or_hierarchy | pair_other | MINOR/MINOR | 2-31 | L10 "1시간 뒤. 다들 준비해." | L10 "1시간 뒤. 다들 준비해." |
| red_ash_14 | CLUE | 갓데스 스쿼드 `entity:squad_갓데스_스쿼드` | PAST_EVENT | event_only | MINOR/MINOR | 11-13 | L13 "정확히는 2주간 단 하루도 빼놓지 않고 전투 중이죠." | L13 "정확히는 2주간 단 하루도 빼놓지 않고 전투 중이죠." |
| red_ash_14 | CLUE | 인류 | PAST_EVENT | event_only | KEY/KEY | 15-16 | L15 "인류가 패배를 인정하고 방주로 이주하기로 결정한 것이 두 달 전이야." | L15 "인류가 패배를 인정하고 방주로 이주하기로 결정한 것이 두 달 전이야." |
| red_ash_14 | CLUE | 랩쳐 `term:A2__011#E19` | OPEN_QUESTION | event_only | KEY/KEY | 15-16 | L16 "비밀리에 이주를 준비하고 있었지만, 어째서인지 랩쳐 놈들에게 그게 발각되었지." | L16 "비밀리에 이주를 준비하고 있었지만, 어째서인지 랩쳐 놈들에게 그게 발각되었지." |
| red_ash_14 | RELATION | 랩쳐 `term:A2__011#E19` → 방주 입구 | conflict_or_hostility | none | KEY/KEY | 16-23 | L21 "놈들은 방주 입구를 부수기 위해 전력을 다하고 있다." | L21 "놈들은 방주 입구를 부수기 위해 전력을 다하고 있다." |
| red_ash_14 | CLUE | 방주 입구 | PAST_EVENT | event_only | KEY/KEY | 17-20 | L19 "221회에요 지휘관." | L19 "221회에요 지휘관." |
| red_ash_14 | RELATION | 갓데스 스쿼드 `entity:squad_갓데스_스쿼드` → 승리의 여신 `entity:squad_갓데스_스쿼드` | identity_or_naming | none | MINOR/MINOR | 28-29 | L29 "승리의 여신인, 갓데스 스쿼드가." | L29 "승리의 여신인, 갓데스 스쿼드가." |
| phantom_thief_vs_detective_06 | CLUE | 팬텀 `entity:char_팬텀` | PAST_EVENT | event_only | MINOR/MINOR | 2-5 | L3 "나는 옆집을 다녀온 사람으로서, 이미 방의 구조를 알고 있소." | L3 "나는 옆집을 다녀온 사람으로서, 이미 방의 구조를 알고 있소." |
| phantom_thief_vs_detective_06 | RELATION | 키리 `entity:char_키리` → 경찰 `surface:경찰@event_stories__phantom_thief_vs_detective` | affiliation | none | MINOR/MINOR | 46-50 | L49 "왜냐하면 그 경찰은 키리거나, 폴리일 것이기 때문입니다!" | L49 "그 경찰은 키리거나, 폴리일 것이기 때문입니다!" |
| phantom_thief_vs_detective_06 | RELATION | 폴리 `entity:char_폴리` → 경찰 `surface:경찰@event_stories__phantom_thief_vs_detective` | affiliation | none | MINOR/MINOR | 46-50 | L49 "왜냐하면 그 경찰은 키리거나, 폴리일 것이기 때문입니다!" | L49 "그 경찰은 키리거나, 폴리일 것이기 때문입니다!" |
| unbreakable_sphere_24 | RELATION | 세이렌 → 리틀 머메이드 `entity:char_리틀_머메이드` | identity_or_naming | none | KEY/KEY | 39-45 | L41 "···세이렌?" | L41 "···세이렌?" |
| unbreakable_sphere_24 | CLUE | 모리 `entity:char_모리` | PAST_EVENT | event_only | KEY/KEY | 39-46 | L44 "이걸 전해주기 위해, 무서운 이곳으로 다시 들어온 거야?" | L44 "이걸 전해주기 위해, 무서운 이곳으로 다시 들어온 거야?" |
| lord_for_justice_10 | CLUE | 목단 `entity:char_목단` | PAST_EVENT | event_only | KEY/KEY | 49-53 | L51 "마을을 부순 것도, 걔네들을 가슴에 묻고 살아가는 것도." | L51 "마을을 부순 것도, 걔네들을 가슴에 묻고 살아가는 것도." |
| lord_for_justice_10 | SPEAKER | ??? → VII `entity:char_VII` | - | none | KEY/KEY | 97-104 | L103 "나는 VII." | L103 "나는 VII." |
| over_the_horizon_05 | CLUE | 스카이 `entity:char_스카이` | PAST_EVENT | event_only | MINOR/MINOR | 2-6 | L4 "의무실까지 오게 만들다니···." | L3 "평소보다 더 험하게 운행해서," |
| over_the_horizon_05 | CLUE | 소라 `entity:char_소라` | OPEN_QUESTION | event_only | KEY/KEY | 91-100 | L98 "···소라?" | L98 "···소라?" |
| 2x2_love_2ch_29 | CLUE | 프리바티 `entity:char_프리바티` | PAST_EVENT | event_only | KEY/KEY | 19-24 | L22 "취해서 이런저런··· 것들도 했고." | L22 "취해서 이런저런··· 것들도 했고." |
| ark_ranger_01 | CLUE | 아크레인저 레드 `entity:char_아크레인저_레드` | PAST_EVENT | event_only | MINOR/MINOR | 111-121 | L116 "나 그거 먹고 3일 동안 앓아누웠다고." | L114 "너 또 이상한 거 먹으려고 그러지." |
| project_matis_03 | CLUE | 니케 설계도 | LORE | event_only | KEY/KEY | 25-34 | L30 "우리가 건드릴 수 있는 부분은 외장을 더하는 것 정도라 설계도라고 하기엔 어폐가 있지만." | L30 "우리가 건드릴 수 있는 부분은 외장을 더하는 것 정도라 설계도라고 하기엔 어폐가 있지만." |
| project_matis_16 | CLUE | 라플라스 `entity:char_라플라스` | PAST_EVENT | event_only | KEY/KEY | 40-45 | L42 "네가 그 CEO님이 특별히 붙여줬다는 애지?" | L42 "네가 그 CEO님이 특별히 붙여줬다는 애지?" |
| project_matis_16 | RELATION | 실험 후보들 → 라플라스 `entity:char_라플라스` | conflict_or_hostility | none | KEY/KEY | 54-65 | L59 "그리고 그것은 익숙한 악의를 띠기도 했다." | L59 "그리고 그것은 익숙한 악의를 띠기도 했다." |
| project_matis_16 | CLUE | 라플라스 `entity:char_라플라스` | TRAIT | event_only | KEY/KEY | 77-85 | L83 "남들보다 허약한 몸을 보고 사람들이 비웃고 지나갔다." | L83 "남들보다 허약한 몸을 보고 사람들이 비웃고 지나갔다." |
| theater_10 | CLUE | 엠마 `entity:char_엠마` | TRAIT | event_only | KEY/KEY | 36-51 | L41 "강불에 3분만 볶아도 되지 않을까?" | L41 "강불에 3분만 볶아도 되지 않을까?" |
| clothing_store_03 | CLUE | 옷 가게 | LORE | event_only | MINOR/MINOR | 50-64 | L62 "취미 생활을 즐기기 위해 옷 가게를 만들었다니." | L62 "취미 생활을 즐기기 위해 옷 가게를 만들었다니." |
| crow_02 | CLUE | 에닉 `entity:char_에닉` | LORE | event_only | KEY/KEY | 24-28 | L26 "방주 유지라는 목적에 걸맞게 재구성되어 대중에 알려진다." | L26 "방주 유지라는 목적에 걸맞게 재구성되어 대중에 알려진다." |
| crow_02 | RELATION | 자칼 `entity:char_자칼` → 아우터 림 `term:A2__011#E7` | status_or_rank | none | MINOR/MINOR | 59-62 | L59 "나와 자칼, 바이퍼는 아우터 림 내에서도 특수한 입지에 있다 보니." | L59 "나와 자칼, 바이퍼는 아우터 림 내에서도 특수한 입지에 있다 보니." |
| crow_02 | RELATION | 노부부 → 아이 | kinship_or_creation | none | KEY/KEY | 93-97 | L95 "가난한 노부부가 와서 아이를 입양해 갔다." | L95 "가난한 노부부가 와서 아이를 입양해 갔다." |
| yan_01 | RELATION | 네온 `entity:char_네온` → 지휘관 `entity:char_지휘관` | kinship_or_creation | pair_other | MINOR/MINOR | 134-136 | L135 "스승니이임!" | L135 "스승니이임!" |
| d_killerwife_00 | CLUE | 지휘관실 `term:A2__127#E6` | LORE | event_only | MINOR/MINOR | 69-82 | L77 "많은 [니케]들이 오긴 하지만, [인간]은 오지 않으니." | L77 "많은 [니케]들이 오긴 하지만, [인간]은 오지 않으니." |
| clay_04 | CLUE | 클레이 `entity:char_클레이` | PAST_EVENT | event_only | MINOR/MINOR | 61-71 | L70 "아니스랑 프림한테 배웠거든요옷!" | L70 "아니스랑 프림한테 배웠거든요옷!" |
| bready_01 | CLUE | 브래디 `entity:char_브래디` | TRAIT | event_only | KEY/KEY | 3-6 | L6 "요새 브래디가 매일 같이 나를 찾아와서는 핥아댄다." | L6 "요새 브래디가 매일 같이 나를 찾아와서는 핥아댄다." |
| bready_01 | CLUE | 도시락 | PAST_EVENT | event_only | MINOR/MINOR | 141-149 | L145 "우리가 밤새 만든 도시락을 미미한테 줬는데," | L145 "우리가 밤새 만든 도시락을 미미한테 줬는데," |
| marian_queen_02 | RELATION | 마리안 `entity:char_마리안` → 지휘관 `entity:char_지휘관` | affinity_or_trust | pair_other | KEY/MINOR | 17-27 | L18 "마리안이 지휘관을 걱정스레 바라본다." | L18 "마리안이 지휘관을 걱정스레 바라본다." |
| full_fool_day_11 | RELATION | 네온 `entity:char_네온` → 지휘관 `entity:char_지휘관` | kinship_or_creation | pair_other | MINOR/MINOR | 85-86 | L86 "오늘 하루 수고하셨어요. 스승님." | L86 "오늘 하루 수고하셨어요. 스승님." |
| blabla_brid_005 | CLUE | 브리드 `entity:char_브리드` | TRAIT | event_only | KEY/MINOR | 50-60 | L51 "비록 지난 일주일 동안 30시간도 자지 못했지만" | L51 "비록 지난 일주일 동안 30시간도 자지 못했지만" |
| blabla_bunnyx777_004 | RELATION | 블랑 `entity:char_블랑` → 누아르 `entity:char_누아르` | kinship_or_creation | pair_other | MINOR/MINOR | 162-172 | L163 "언니!!" | L163 "언니!!" |

## 3. 한 번만 나온 KEY 빠진 후보 28

### quiet 11

| 장면 | 종류 | 두 끝 | 관계·단서 종류 | 그래프 | weight | 줄 | 회차 | 인용 |
|---|---|---|---|---|---|---|---|---|
| golden_coin_rush_28 | RELATION | 소다 Team `entity:squad_소다_Team` → Coin Rush `term:A2__136#E2` | status_or_rank | none | KEY/- | 55-79 | 1 | L60 "소다 Team의 승리 입니Da!!!!" |
| golden_coin_rush_28 | RELATION | 777 Squad `entity:squad_777_스쿼드` → Coin Rush `term:A2__136#E2` | status_or_rank | none | KEY/- | 74-79 | 1 | L78 "777 Squad도, 소다 Team도 준비 부탁드립니Da." |
| toy_shop_02 | CLUE | 디젤 `entity:char_디젤` | PAST_EVENT | event_only | KEY/- | 14-18 | 1 | L15 "벨로타와 미카가 가게를 잠깐 봐달라는 거예요~" |
| toy_shop_02 | RELATION | 디젤 `entity:char_디젤` → 장난감 가게 `surface:장난감가게@event_stories__neverland` | lore_or_management | none | -/KEY | 14-26 | 2 | L15 "벨로타와 미카가 가게를 잠깐 봐달라는 거예요~" |
| toy_shop_02 | CLUE | 디젤 `entity:char_디젤` | TRAIT | event_only | -/KEY | 105-141 | 2 | L105 "그럼 가기 전에 맥스웰도 딸기 사탕 하나 받아 가세요~" |
| toy_shop_02 | CLUE | 딸기 사탕 | ITEM_OR_CODE | event_only | KEY/- | 147-153 | 1 | L152 "그 후로도 장난감 가게에 가면 공짜로 딸기 사탕을" |
| milk_03 | CLUE | 밀크 `entity:char_밀크` | PAST_EVENT | event_only | KEY/- | 112-120 | 1 | L119 "1회전 때의 나랑 결승전 때의 내가 너무 달라져서, 경의를 표한다나 뭐라나." |
| eleggboomandshock_03 | CLUE | BOOM `term:A2__007#E6` | PAST_EVENT | event_only | KEY/- | 77-82 | 1 | L80 "수영장 전광판, 야외무대, 알림 표지판, 분수대, 상점 계산대, 창문 디스플레이, 드링크 바 디스펜서···." |
| cinderella_crystalwave_01 | RELATION | 신데렐라 `entity:char_신데렐라` → 지휘관 `entity:char_지휘관` | affinity_or_trust | pair_other | -/KEY | 118-129 | 2 | L124 "이대로 조금만 더 잡고 있어 줄래?" |
| blabla_alonesurviver_001 | RELATION | 여왕님 `entity:char2_퀸` → 루드밀라 `entity:char_루드밀라` | identity_or_naming | none | KEY/- | 84-97 | 1 | L94 "여왕님 몸에 ㅎㅅㅎ)" |
| blabla_alonesurviver_001 | RELATION | 여왕님 `entity:char2_퀸` → 루드밀라 `entity:char_루드밀라` | identity_or_naming | none | -/KEY | 122-144 | 2 | L144 "루드밀라 씨의 말대로 다시 확인하고 나가겠습니다~!" |

### thin 9

| 장면 | 종류 | 두 끝 | 관계·단서 종류 | 그래프 | weight | 줄 | 회차 | 인용 |
|---|---|---|---|---|---|---|---|---|
| alone_survivor_12 | CLUE | 홰 | ITEM_OR_CODE | event_only | KEY/- | 92-99 | 1 | L98 "선배님들이 글리터 산맥 어디에 계시든 저희의 불빛과 연기를" |
| jinx_player_02 | CLUE | 루주 `entity:char_루주` | TRAIT | event_only | KEY/- | 131-138 | 1 | L135 "그중에 가장 영향을 많이 끼치는 건 동전 던지기고." |
| 2x2_love_2ch_60 | CLUE | 아르카나 `entity:char_아르카나` | OPEN_QUESTION | event_only | KEY/- | 221-244 | 1 | L223 "마치 온기와··· 위안을 얻으려는 것처럼." |
| admi_03 | CLUE | 배지 | ITEM_OR_CODE | event_only | KEY/- | 166-172 | 1 | L169 "배지를 모았던 순간들만···." |
| biscuit_01 | CLUE | 비스킷 `entity:char_비스킷` | TRAIT | event_only | KEY/- | 81-88 | 1 | L88 "헤헤, 불쌍해 보이니까 한입 먹어도 된대요!" |
| quency_escapequeen_02 | RELATION | 퀀시 `entity:char_퀀시` → 이상한 도둑들 | identity_or_naming | none | -/KEY | 89-92 | 2 | L90 "미란다가 말하는 이상한 도둑들. 우리 말하는 거 같지." |
| quency_escapequeen_02 | RELATION | 지휘관 `entity:char_지휘관` → 이상한 도둑들 | identity_or_naming | none | -/KEY | 89-92 | 2 | L90 "미란다가 말하는 이상한 도둑들. 우리 말하는 거 같지." |
| prika_01 | CLUE | 노트 | ITEM_OR_CODE | event_only | KEY/- | 58-78 | 1 | L68 "프리카가 텅 빈 노트를 보여준다." |
| blabla_primadonna_002 | CLUE | 찌질이 래퍼 | PAST_EVENT | event_only | -/KEY | 115-119 | 2 | L116 "래퍼 커뮤니티에 다중 계정을 만들어서" |

### normal 8

| 장면 | 종류 | 두 끝 | 관계·단서 종류 | 그래프 | weight | 줄 | 회차 | 인용 |
|---|---|---|---|---|---|---|---|---|
| main_29_03 | CLUE | 리버린 `entity:char_리버린` | PAST_EVENT | event_only | -/KEY | 6-15 | 2 | L6 "리버린이 탐색 임무에 같이 온 게 사실이냐고··· 물었어요." |
| main_29_03 | RELATION | 리버린 `entity:char_리버린` → 프레자일 `entity:char_프레자일` | lore_or_management | memo_only | KEY/- | 20-22 | 1 | L22 "같은 스쿼드 멤버한테도 얘기 안 하고 탐색 임무에 자원했다?" |
| miracle_snow_14 | CLUE | 니케 `term:A2__011#E2` | LORE | event_only | KEY/- | 30-43 | 1 | L32 "지상으로 올라가 사람을 대신해 싸우지도, 사람의 명령에 무조건적으로 따르지도 않겠죠-" |
| nya_nya_paradise_11 | RELATION | 루루 `entity:char_루루` → 사람 | affinity_or_trust | none | -/KEY | 81-83 | 2 | L82 "루루는 처음 보는 사람들에게 자기 턱을 쉽게 내어줬고, 경계 또한 하지 않았다." |
| nya_nya_paradise_11 | RELATION | 사람 → 루루 `entity:char_루루` | affinity_or_trust | none | KEY/- | 87-94 | 1 | L94 "사람에게 사랑을 듬뿍 받는 고양이가 되어있었다." |
| nya_nya_paradise_11 | CLUE | 루루 `entity:char_루루` | PAST_EVENT | event_only | -/KEY | 87-94 | 2 | L93 "사람에게 상처받았던 고양이는." |
| yuni_01 | CLUE | 유니 `entity:char_유니` | TRAIT | event_only | -/KEY | 2-27 | 2 | L27 "그래도 유니는 재밌는걸." |
| yan_01 | CLUE | 얀 `entity:char_얀` | TRAIT | event_only | KEY/- | 123-128 | 1 | L127 "굳이 손님 옆에 붙어서 귀찮게 안 해도, 얼마든지 물건을 사고 싶게 만들 방법이 많는데." |

## 4. type_differs · direction_differs 18

| 장면 | 표시 | 답(두 끝·종류) | 맞은 기록 |
|---|---|---|---|
| main_45_07 | type_differs | 아니스 `entity:char_아니스` → 방주 `term:A2__001#E1` conflict_or_hostility | D1__066__004 affinity_or_trust entity:char_아니스 → term:A2__001#E1 |
| hightech_toy_04 | type_differs | 맥스웰 `entity:char_맥스웰` → 미실리스 `entity:org_미실리스` status_or_rank | D1__062__012 affiliation entity:char_맥스웰 → entity:org_미실리스 |
| bluewater_wisland_19 | type_differs | 메어리 `entity:char_메어리` → 페퍼 `entity:char_페퍼` status_or_rank | D1__024__006 conflict_or_hostility entity:char_페퍼 → entity:char_메어리<br>D1__024__013 affinity_or_trust entity:char_메어리 → entity:char_페퍼<br>D1__024__015 affinity_or_trust entity:char_메어리 → entity:char_페퍼 |
| bluewater_wisland_19 | type_differs | 페퍼 `entity:char_페퍼` → 리페어 센터 `term:A2__078#E7` affinity_or_trust | D1__098__040 lore_or_management entity:char_페퍼 → term:A2__078#E7 |
| last_kingdom_00 | type_differs | 킬로 `entity:char_킬로` → T.A.L.O.S. `entity:char_T_A_L_O_S` command_or_hierarchy | D1__117__054 lore_or_management entity:char_킬로 → entity:char_T_A_L_O_S<br>D1__117__055 lore_or_management entity:char_킬로 → entity:char_T_A_L_O_S |
| last_kingdom_00 | type_differs | 킬로 `entity:char_킬로` → T.A.L.O.S. `entity:char_T_A_L_O_S` status_or_rank | D1__117__054 lore_or_management entity:char_킬로 → entity:char_T_A_L_O_S<br>D1__117__055 lore_or_management entity:char_킬로 → entity:char_T_A_L_O_S |
| lord_for_justice_10 | type_differs | VII `entity:char_VII` → 지휘관 `entity:char_지휘관` lore_or_management | D1__135__045 command_or_hierarchy entity:char_VII → entity:char_지휘관<br>D1__135__046 conflict_or_hostility entity:char_지휘관 → entity:char_VII |
| ark_ranger_01 | type_differs | 아크레인저 블랙 `entity:char_아크레인저_블랙` → 호프 `entity:char_호프` identity_or_naming | D1__150__054 affinity_or_trust entity:char_아크레인저_블랙 → entity:char_호프<br>D1__150__055 affinity_or_trust entity:char_아크레인저_블랙 → entity:char_호프 (양방향) |
| project_matis_03 | type_differs | 슈엔 `entity:char_슈엔` → 엔메 `entity:char_엔메` kinship_or_creation | D1__152__065 command_or_hierarchy entity:char_엔메 → entity:char_슈엔 |
| project_matis_05 | type_differs | 슈엔 `entity:char_슈엔` → 맥스웰 `entity:char_맥스웰` command_or_hierarchy | D1__021__015 affinity_or_trust entity:char_맥스웰 → entity:char_슈엔 (양방향) |
| project_matis_05 | type_differs | 맥스웰 `entity:char_맥스웰` → 슈엔 `entity:char_슈엔` kinship_or_creation | D1__021__015 affinity_or_trust entity:char_맥스웰 → entity:char_슈엔 (양방향) |
| project_matis_05 | type_differs | 슈엔 `entity:char_슈엔` → 미실리스 `entity:org_미실리스` affiliation | DI3__001__003 status_or_rank entity:char_슈엔 → entity:org_미실리스 |
| project_matis_05 | type_differs | 슈엔 `entity:char_슈엔` → 미실리스 `entity:org_미실리스` affiliation | DI3__001__003 status_or_rank entity:char_슈엔 → entity:org_미실리스 |
| project_matis_16 | type_differs | 맥스웰 `entity:char_맥스웰` → 프로젝트 메티스 `term:A2__152#E6` status_or_rank | DI3__022__072 lore_or_management entity:char_맥스웰 → term:A2__152#E6 |
| maid_cafe_01 | type_differs | 지휘관 `entity:char_지휘관` → 비스킷 `entity:char_비스킷` status_or_rank | D1__159__041 command_or_hierarchy entity:char_지휘관 → entity:char_비스킷 |
| theater_10 | type_differs | 크러스트 `entity:char_크러스트` → 아삭바삭 쿠킹 클래스 `term:A2__089#E1` status_or_rank | D1__132__043 lore_or_management entity:char_크러스트 → term:A2__089#E1<br>D1__132__044 lore_or_management entity:char_크러스트 → term:A2__089#E1 |
| blabla_exotic_001 | type_differs | 이그조틱 `entity:squad_이그조틱` → 엔터 헤븐 `entity:org_엔터_헤븐` lore_or_management | DR1__007__068 affiliation entity:squad_이그조틱 → entity:org_엔터_헤븐 |
| blabla_bunnyx777_004 | type_differs | 음침한 남자 `surface:음침한남자@blabla__group__bunnyx777` → Coin Rush `term:A2__136#E2` status_or_rank | D1__212__026 affiliation surface:음침한남자@blabla__group__bunnyx777 → term:A2__136#E2 |

