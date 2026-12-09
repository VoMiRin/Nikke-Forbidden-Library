# Pass 3 반영 보고서 (build, 2026-12-09T12:44:46.117Z)

덮어쓰기·뒤처리 판정(P3F) 없이 층 우선순위·되살림 뒤처리·기계 정리만 한 상태다.

기록 16960 (D 12267 · C 4330 · B 363), 되살린 기록 154

## 판정

| 판정 | 수 |
|---|---|
| CONFIRMED | 12380 |
| NEEDS_FIX | 3943 |
| RETRACT | 634 |
| UNDECIDED | 3 |

## 맨 위 층

| 층 | 수 |
|---|---|
| GPT | 14170 |
| R | 1831 |
| J | 656 |
| RX | 274 |
| JX | 29 |

## 상태

| pass3_status | 수 |
|---|---|
| confirmed | 11402 |
| fixed | 2400 |
| rejudged | 1711 |
| retracted | 634 |
| adjudicated | 524 |
| rechecked | 286 |
| undecided | 3 |

## 기계 정리

- 키 치환: 22
- 되살림 뒤처리: 근거 되돌림 63 · 사슬 되돌림 22
- 철회 사슬: 일부 prev만 뺌 1 · initial 2 · standalone 1 · 조상으로 이음 1 · 대기열 2
- 분할 철회 근거: 이미 있음 146 · 옮김 6 · 대기열 7
- 같은 줄 지움 760 · 인용된 보강 후보 올림 487줄 · tier 고침 0

## 뒤처리 대기열

| 종류 | 수 |
|---|---|
| rationale_stale | 21 |
| revive_evidence | 15 |
| split_evidence | 7 |
| merged_pair_overlap | 6 |
| undecided_user | 3 |
| revive_chain | 2 |
| chain_transition | 2 |

## 경고

| 코드 | 수 |
|---|---|
| LINE_BOTH_SUPPORT_AND_CONTRA | 23 |
| MOVED_EVIDENCE_NOT_IN_RATIONALE | 6 |
| PAIR_KEY_UNMAPPED | 2 |

## 대기열 목록

- [merged_pair_overlap] D1__024__026, D1__024__022, D1__024__023 — 키를 바꿔 같은 쌍(entity:char_마리안 || entity:squad_카운터스)·같은 종류가 됨
- [merged_pair_overlap] D1__168__044, D1__016__029, D1__168__025, D1__168__026 — 키를 바꿔 같은 쌍(entity:char_엔더슨 || entity:squad_카운터스)·같은 종류가 됨
- [merged_pair_overlap] D1__168__045, D1__168__009 — 키를 바꿔 같은 쌍(entity:char_잉그리드 || entity:squad_카운터스)·같은 종류가 됨
- [merged_pair_overlap] D1__174__041, D1__174__032 — 키를 바꿔 같은 쌍(entity:char_에닉 || entity:squad_카운터스)·같은 종류가 됨
- [merged_pair_overlap] D1__174__042, D1__174__032 — 키를 바꿔 같은 쌍(entity:char_에닉 || entity:squad_카운터스)·같은 종류가 됨
- [merged_pair_overlap] DR1__012__002, DR1__001__003, DR1__001__004, DR1__001__005 — 키를 바꿔 같은 쌍(entity:char_마리안 || entity:char_지휘관)·같은 종류가 됨
- [revive_evidence] DR1__001__027, DR1__001__032 — x 근거와 겹치는 줄 1개를 y rationale이 인용하거나 x 근거 범위를 넘는다
- [revive_evidence] DR1__001__115, DR1__001__116 — x 근거와 겹치는 줄 1개를 y rationale이 인용하거나 x 근거 범위를 넘는다
- [revive_evidence] DR1__003__010, DR1__003__011 — x 근거와 겹치는 줄 1개를 y rationale이 인용하거나 x 근거 범위를 넘는다
- [revive_evidence] DR1__002__034, DR1__002__035 — x 근거와 겹치는 줄 1개를 y rationale이 인용하거나 x 근거 범위를 넘는다
- [revive_evidence] DR1__004__004, DR1__004__008 — x 근거와 겹치는 줄 1개를 y rationale이 인용하거나 x 근거 범위를 넘는다
- [revive_evidence] DR1__004__004, DR1__004__010 — x 근거와 겹치는 줄 1개를 y rationale이 인용하거나 x 근거 범위를 넘는다
- [revive_evidence] DR1__004__008, DR1__004__013 — x 근거와 겹치는 줄 1개를 y rationale이 인용하거나 x 근거 범위를 넘는다
- [revive_evidence] DR1__004__010, DR1__004__013 — x 근거와 겹치는 줄 1개를 y rationale이 인용하거나 x 근거 범위를 넘는다
- [revive_chain] D1__008__029, D1__008__028 — 되살린 기록을 건너뛴 사슬이 철회 때문만은 아니다
- [revive_evidence] D1__018__021, D1__018__022 — x 근거와 겹치는 줄 1개를 y rationale이 인용하거나 x 근거 범위를 넘는다
- [revive_evidence] D1__018__029, D1__018__030 — x 근거와 겹치는 줄 1개를 y rationale이 인용하거나 x 근거 범위를 넘는다
- [revive_evidence] D1__019__006, D1__019__007 — x 근거와 겹치는 줄 1개를 y rationale이 인용하거나 x 근거 범위를 넘는다
- [revive_evidence] D1__023__036, D1__023__038 — x 근거와 겹치는 줄 1개를 y rationale이 인용하거나 x 근거 범위를 넘는다
- [revive_evidence] D1__023__036, D1__023__039 — x 근거와 겹치는 줄 1개를 y rationale이 인용하거나 x 근거 범위를 넘는다
- [revive_evidence] D1__034__019, D1__034__020 — x 근거와 겹치는 줄 1개를 y rationale이 인용하거나 x 근거 범위를 넘는다
- [revive_evidence] D1__128__028, D1__128__031 — x 근거와 겹치는 줄 1개를 y rationale이 인용하거나 x 근거 범위를 넘는다
- [revive_chain] D1__196__011, D1__196__010 — 되살린 기록의 종류·맥락·지위가 바뀌어 원래 사슬을 그대로 되돌릴 수 없다
- [chain_transition] D1__064__015, D1__064__010, D1__064__008 — prev D1__064__010 철회, 조상 D1__064__008, y contradicts
- [chain_transition] D1__064__016, D1__064__010, D1__064__008 — prev D1__064__010 철회, 조상 D1__064__008, y changes_from
- [split_evidence] D1__006__002, D1__006__001, D1__006__003, D1__006__004 — 옮길 줄 main_02_10:4-5
- [split_evidence] D1__013__029, D1__013__015, D1__013__024, D1__013__026, D1__013__025, D1__013__034, D1__013__035 — 옮길 줄 chapter_50_24:219-221
- [split_evidence] D1__063__026, D1__063__025, D1__063__028 — 옮길 줄 gingerbreadhouse_11:57-64
- [split_evidence] D1__129__049, D1__129__028, D1__129__029, D1__129__030, D1__129__031, D1__129__033, D1__129__035 — 옮길 줄 blabla_volume_006:21-29
- [split_evidence] DR1__021__069, DR1__021__046, DR1__021__047, DR1__021__048, DR1__021__049, DR1__021__050, DR1__021__051 — 옮길 줄 persona_on_frontline_26:201-204
- [split_evidence] D1__076__024 — 옮길 줄 main_45_06:111-112
- [split_evidence] D1__184__034 — 옮길 줄 romantic_valentine_14:100-103
- [rationale_stale] D1__003__030 — 철회 기록 언급 D1__003__059
- [rationale_stale] D1__012__009 — 철회 기록 언급 D1__012__008
- [rationale_stale] D1__014__017 — 철회 기록 언급 D1__014__018
- [rationale_stale] D1__023__038 — 기계 정리로 사슬이 바뀜
- [rationale_stale] DR1__006__019 — 철회 기록 언급 DR1__006__018
- [rationale_stale] D1__063__027 — 기계 정리로 사슬이 바뀜
- [rationale_stale] D1__072__047 — 철회 기록 언급 D1__072__046
- [rationale_stale] D1__079__058 — 철회 기록 언급 D1__079__057
- [rationale_stale] D1__121__051 — 철회 기록 언급 D1__121__050
- [rationale_stale] D1__130__050 — 철회 기록 언급 D1__130__049
- [rationale_stale] D1__130__054 — 철회 기록 언급 D1__130__053
- [rationale_stale] D1__137__048 — 철회 기록 언급 D1__137__047
- [rationale_stale] D1__139__067 — 철회 기록 언급 D1__139__077
- [rationale_stale] D1__164__086 — 철회 기록 언급 D1__164__080
- [rationale_stale] DR1__001__018 — 철회 기록 언급 DR1__001__037
- [rationale_stale] D1__012__005 — 철회 기록 언급 D1__012__006
- [rationale_stale] D1__030__042 — 철회 기록 언급 D1__030__041
- [rationale_stale] D1__136__010 — 철회 기록 언급 D1__136__009
- [rationale_stale] D1__148__055 — 철회 기록 언급 D1__148__048
- [rationale_stale] D1__156__042 — 철회 기록 언급 D1__156__043, D1__156__044
- [rationale_stale] DR1__017__013 — 철회 기록 언급 DR1__017__056
- [undecided_user] D1__186__013 — 판단 불가: 사용자 결정
- [undecided_user] D1__186__014 — 판단 불가: 사용자 결정
- [undecided_user] D1__020__005 — 판단 불가: 사용자 결정
