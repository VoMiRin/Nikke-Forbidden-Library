# Pass 3 증분 반영 보고서 (inc3, inc_003)

## 가르기

- D: 바닥 확정본 11729·철회 583 | 지금 Pass 2 12477 | 그대로 넘김 10684(철회 538) · 이어받기 801 · 새로 판정 493 · 대체됨 1045(철회 45) · 바닥 다시 판정 0 · 미검증 넘김 0 · 키 바뀜 4
- D:   새로 판정 까닭 ambiguous_counterpart 2, audit_text_fix 29, chain_mate 94, changed_fields 69, new_memo 292, new_pair 30, no_counterpart 25
- D:   바닥과 부딪힌 기록 reverted_fix 7, revived_retract 3
- D:   사슬 무리 때문에 딸려 온 기록 94
- D:   감사 뒤 글만 고친 기록 목록 29 · 그 가운데 새 기록 29 · 이 까닭만으로 새로 판정 11
- C: 바닥 확정본 4449·철회 67 | 지금 Pass 2 4614 | 그대로 넘김 4447(철회 67) · 이어받기 0 · 새로 판정 100 · 대체됨 0(철회 0) · 바닥 다시 판정 2 · 미검증 넘김 0 · 키 바뀜 0
- C:   새로 판정 까닭 changed_orig 2, new_record 98
- B: 바닥 확정본 404·철회 2 | 지금 Pass 2 406 | 그대로 넘김 403(철회 2) · 이어받기 0 · 새로 판정 1 · 대체됨 0(철회 0) · 바닥 다시 판정 1 · 미검증 넘김 0 · 키 바뀜 0
- B:   새로 판정 까닭 new_record 1

## 상태

- 바닥 확정본 15306 · 바닥 철회 607 · 이어받기 801 · 새로 판정 594 · 바닥 미검증(상태 아님) 228
- 종류별: BASE:D 10684 · BASE:C 4261 · BASE:B 361 · BASE:D(철회) 538 · BASE:C(철회) 67 · BASE:B(철회) 2 · INHERIT:D 801 · JUDGE:D 493 · JUDGE:C 100 · JUDGE:B 1
- 지금 상태 17319: BASE 15913 · INHERIT 801 · JUDGE 594 · P3F_SPLIT 11

## 새로 판정 기록

| 맨 위 층 | 수 |
|---|---|
| GPT | 412 |
| R | 131 |
| J | 51 |

| 판정 | 수 |
|---|---|
| CONFIRMED | 388 |
| NEEDS_FIX | 193 |
| RETRACT | 13 |

## 키 치환

- 바뀐 기록 4: BASE 4
  - D1__091__038 (BASE) entity:char_맥스 || term:A2__058#E12 → entity:char_맥스 || term:A2__065#E2
  - D1__091__039 (BASE) entity:char_맥스 || term:A2__058#E12 → entity:char_맥스 || term:A2__065#E2
  - D1__091__040 (BASE) entity:char_맥스 || term:A2__058#E12 → entity:char_맥스 || term:A2__065#E2
  - D1__177__042 (BASE) entity:char_비스킷 || term:A2__058#E12 → entity:char_비스킷 || term:A2__065#E2
- 키 치환 대기열 0
- 대체된 앞 기록 옮김(prev_remap) 0
- 설명 글의 대체된 번호 옮김(rationale_remap): 이어받기 209건(언급 226, 옮김만 있는 기록 209) · 짝 없는 번호가 남은 이어받기 2건(대기열 inherit_stale_ref) · 바닥 0건(언급 0) · 짝 없는 번호가 남은 바닥 0건(대기열 superseded_ref)

## 기계 정리

- 1회(키 치환·덮어쓰기 1단계 뒤): 되살림 뒤처리 근거 0·사슬 0 / 철회 사슬 prev 뺌 0·initial 0·standalone 0·이음 0·대기열 0 / 분할 철회 근거 있음 143·옮김 0·대기열 3 / 같은 줄 0·인용 후보 3·tier 0·P3F 뺀 줄 0·standalone→initial 0
- P3F 9회차 뒤: 되살림 뒤처리 근거 0·사슬 0 / 철회 사슬 prev 뺌 0·initial 0·standalone 0·이음 0·대기열 0 / 분할 철회 근거 있음 143·옮김 0·대기열 3 / 같은 줄 0·인용 후보 0·tier 0·P3F 뺀 줄 0·standalone→initial 0
- P3F 10회차 뒤: 되살림 뒤처리 근거 0·사슬 0 / 철회 사슬 prev 뺌 0·initial 0·standalone 0·이음 0·대기열 0 / 분할 철회 근거 있음 143·옮김 0·대기열 3 / 같은 줄 0·인용 후보 0·tier 0·P3F 뺀 줄 0·standalone→initial 0
- P3F 11회차 뒤: 되살림 뒤처리 근거 0·사슬 0 / 철회 사슬 prev 뺌 0·initial 0·standalone 0·이음 0·대기열 0 / 분할 철회 근거 있음 143·옮김 0·대기열 3 / 같은 줄 0·인용 후보 1·tier 0·P3F 뺀 줄 0·standalone→initial 0

## P3F

- 9회차: 입힘 53 · 나눔 10
- 10회차: 입힘 21 · 나눔 1
- 11회차: 입힘 7 · 나눔 0
- 덮어쓰기: override1 0 · override9 0 · override10 2 · override11 0
- 다음 대기열 0

## 바닥·이어받기 상태의 변화

- 11건: BASE:merged_key 4 · INHERIT:p3f 5 · INHERIT:rationale_remap+p3f 1 · INHERIT:p3f_context_addition+p3f 1
  - D1__091__038 (BASE) 단계 merged_key · 칸 target·pair_key
  - D1__091__039 (BASE) 단계 merged_key · 칸 target·pair_key
  - D1__091__040 (BASE) 단계 merged_key · 칸 target·pair_key
  - D1__177__042 (BASE) 단계 merged_key · 칸 target·pair_key
  - DI3__001__009 (INHERIT) 단계 p3f · 칸 verdict·status·source·rationale
  - DI3__001__022 (INHERIT) 단계 rationale_remap·p3f · 칸 verdict·status·source·progression·prev_link_ids·order_basis·rationale
  - DI3__002__004 (INHERIT) 단계 p3f · 칸 verdict·status·source·progression·prev_link_ids·order_basis·rationale
  - DI3__003__007 (INHERIT) 단계 p3f_context_addition·p3f · 칸 verdict·status·source·progression·prev_link_ids·order_basis·rationale·supporting_evidence
  - DI3__021__029 (INHERIT) 단계 p3f · 칸 verdict·status·source·progression·rationale·supporting_evidence
  - DI3__021__030 (INHERIT) 단계 p3f · 칸 verdict·status·source·progression·prev_link_ids·order_basis·rationale
  - DI3__022__051 (INHERIT) 단계 p3f · 칸 verdict·source·rationale

## 버린 바닥 전용 대기열

| 종류 | 수 |
|---|---|
| split_evidence | 3 |

- [split_evidence] D1__076__024 — 옮길 줄 main_45_06:111-112
- [split_evidence] D1__129__049, D1__129__028, D1__129__029, D1__129__030, D1__129__031, D1__129__033, D1__129__035 — 옮길 줄 blabla_volume_006:21-29
- [split_evidence] DR1__008__048, DR1__008__037, DR1__008__038, DR1__008__039, DR1__008__040, DR1__008__041, DR1__008__042 — 옮길 줄 chapter_50_21:29-29

## 대기열(남긴 것)

| 종류 | 수 |
|---|---|
| split_pending | 11 |
| inherit_stale_ref | 2 |
| rationale_stale | 1 |

- [inherit_stale_ref · 9회차] DI3__001__009 — 설명 글이 D1__008__007가 대체됐고 이어받은 기록이 없다(to: DI3__001__008, DI3__001__009, DI3__001__010)
- [inherit_stale_ref · 9회차] DI3__022__051 — 설명 글이 DR1__021__046가 대체됐고 이어받은 기록이 없다(to: DI3__022__045, DI3__022__046)
- [rationale_stale · 9회차] DI3__023__037 — 철회 기록 언급 DI3__023__036
- [split_pending · 10회차] DI3__003__050__s1 — 나눈 새 기록이 아직 1:1 판정을 받지 않음
- [split_pending · 10회차] DI3__001__008__s1 — 나눈 새 기록이 아직 1:1 판정을 받지 않음
- [split_pending · 10회차] DI3__001__008__s2 — 나눈 새 기록이 아직 1:1 판정을 받지 않음
- [split_pending · 10회차] DI3__001__008__s3 — 나눈 새 기록이 아직 1:1 판정을 받지 않음
- [split_pending · 10회차] DI3__003__006__s1 — 나눈 새 기록이 아직 1:1 판정을 받지 않음
- [split_pending · 10회차] DI3__004__010__s1 — 나눈 새 기록이 아직 1:1 판정을 받지 않음
- [split_pending · 10회차] DI3__004__012__s1 — 나눈 새 기록이 아직 1:1 판정을 받지 않음
- [split_pending · 10회차] DI3__004__012__s2 — 나눈 새 기록이 아직 1:1 판정을 받지 않음
- [split_pending · 10회차] DI3__004__020__s1 — 나눈 새 기록이 아직 1:1 판정을 받지 않음
- [split_pending · 10회차] DI3__004__020__s2 — 나눈 새 기록이 아직 1:1 판정을 받지 않음
- [split_pending · 11회차] DI3__004__010__s2 — 나눈 새 기록이 아직 1:1 판정을 받지 않음

## 바닥과 부딪힌 기록

- DI3__005__015 (revived_retract): 바닥과 다른 쪽, 정한 층 J(P3J6__003), 판정 CONFIRMED
- DI3__008__155 (revived_retract): 바닥과 다른 쪽, 정한 층 J(P3J6__002), 판정 NEEDS_FIX
- DI3__012__014 (reverted_fix): 바닥과 다른 쪽, 정한 층 J(P3J6__002), 판정 NEEDS_FIX
- DI3__012__016 (reverted_fix): 바닥과 다른 쪽, 정한 층 J(P3J6__002), 판정 CONFIRMED
- DI3__013__023 (reverted_fix): 바닥과 다른 쪽, 정한 층 J(P3J6__002), 판정 CONFIRMED
- DI3__016__058 (reverted_fix): 바닥과 다른 쪽, 정한 층 J(P3J6__003), 판정 CONFIRMED
- DI3__019__010 (reverted_fix): 바닥과 같은 쪽, 정한 층 R(P3R6__006), 판정 NEEDS_FIX
- DI3__019__050 (reverted_fix): 바닥과 같은 쪽, 정한 층 R(P3R6__005), 판정 NEEDS_FIX
- DI3__021__063 (revived_retract): 바닥과 다른 쪽, 정한 층 J(P3F9__003), 판정 NEEDS_FIX
- DI3__023__018 (reverted_fix): 바닥과 다른 쪽, 정한 층 J(P3J6__004), 판정 CONFIRMED

## 파생 칸이 달라진 바닥 기록

- 0건

## 옮기거나 버린 예외

- 옮김 0 · 버림 0

## 경고

| 코드 | 수 |
|---|---|
| LINE_BOTH_SUPPORT_AND_CONTRA | 104 |
| OVERRIDE_RATIONALE_CITE_OUTSIDE | 1 |

## 관문

- 통과: 왕복 확인 통과(바닥 상태 17005)
- 통과: 판정 층: 회차군 6, 새로 판정 594건이 모두 층에 있다, 감사 전수·도장·갈림 처리·바닥과 부딪힌 기록 확인 통과
- 통과: P3F 9~11회차, 고정점 도달
- 통과: check 오류 0, 경고 1526
- 통과: 되살림 감사: 증분 P3F가 되살린 기록 0

## 확정본

- D 11978건: adjudicated 473 · confirmed 8091 · fixed 1347 · followup 524 · overridden 32 · rechecked 203 · rejudged 1308 · retracted 549
- C 4545건: adjudicated 30 · confirmed 3034 · fixed 885 · followup 35 · overridden 2 · rejudged 373 · retracted 69 · unvalidated 186
- B 404건: adjudicated 1 · confirmed 263 · fixed 68 · followup 2 · overridden 3 · rejudged 25 · retracted 2 · unvalidated 42
- 철회 620 · 상향 후보 1199 · 대안 후보 54 · 파생 칸 다시 계산 1397
- 바닥 항목 그대로 15302(철회 607) · 파생 칸이 달라진 바닥 기록 0
