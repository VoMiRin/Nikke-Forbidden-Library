# Pass 3 회차군 6 감사 비교 (2026-12-15)

- 감사 카드 594장, 갈림 71건
- confirmed_low: 247장 중 갈림 22
- confirmed_high: 138장 중 갈림 14
- rejudge: 147장 중 갈림 26
- fix_A: 53장 중 갈림 4
- retract: 9장 중 갈림 5
- 같은 수정(A)·같은 철회 표본 불일치율 14.5% (층마다 문턱 20%)
- 확신도: 같음 504, 한 단계 차이 47(최종 값 유지), 두 단계 1 | evidence_tier 다름 79

| 카드 | 기록 | 층 | 갈림 | 최종 | Neon | GPT 1 / 2 | 재판정 |
|---|---|---|---|---|---|---|---|
| A6_0011 | DI3__020__056 | confirmed_high | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | CONFIRMED / CONFIRMED | - |
| A6_0012 | DI3__015__053 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A6_0016 | DI3__023__031 | confirmed_low | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) subject:WRONG_SUBJECT | CONFIRMED / CONFIRMED | - |
| A6_0022 | DI3__004__031 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A6_0026 | DI3__015__040 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) temporal_anchor:PRESENT_AS_PAST | NEEDS_FIX progression:CHAIN_MISLINKED rationale:RATIONALE_OVERREACH / NEEDS_FIX progression:CHAIN_MISLINKED | NEEDS_FIX progression:CHAIN_MISLINKED |
| A6_0037 | CI3__004__005 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | CONFIRMED / CONFIRMED | - |
| A6_0050 | DI3__003__046 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) prev_link_ids:CHAIN_MISLINKED | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT |
| A6_0052 | DI3__019__015 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | CONFIRMED / CONFIRMED | - |
| A6_0062 | DI3__002__007 | rejudge | neon_retract | NEEDS_FIX(판단 보류, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | CONFIRMED / NEEDS_FIX claimants:WRONG_CLAIMANT | NEEDS_FIX claimants:WRONG_CLAIMANT confidence:CONFIDENCE_TOO_HIGH |
| A6_0069 | DI3__023__022 | confirmed_high | neon_fix | CONFIRMED(가능성, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:PRESENT_AS_PAST | CONFIRMED / CONFIRMED | - |
| A6_0072 | DI3__006__001 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX prev_link_ids:CHAIN_MISLINKED progression:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED |
| A6_0078 | DI3__007__002 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX supporting_evidence:ANCHOR_INVALID supporting_evidence:PAST_AS_PRESENT / NEEDS_FIX anchor:ANCHOR_INVALID progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED |
| A6_0100 | C1__207__018 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | CONFIRMED / CONFIRMED | - |
| A6_0114 | DI3__018__015 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) epistemic_status:CLAIM_AS_ESTABLISHED | CONFIRMED / CONFIRMED | - |
| A6_0115 | DI3__023__014 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED |
| A6_0117 | DI3__015__052 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX progression:CHAIN_MISLINKED / NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED rationale:RATIONALE_OVERREACH | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED |
| A6_0121 | DI3__022__071 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A6_0122 | DI3__001__031 | retract | neon_holds | RETRACT(가능성, gpt) | NEEDS_FIX(유력한 해석) target:WRONG_TARGET prev_link_ids:CHAIN_MISLINKED progression:CHAIN_MISLINKED | RETRACT record_whole:WRONG_TARGET rationale:RATIONALE_OVERREACH / RETRACT target:WRONG_TARGET record_whole:EVIDENCE_NOT_SUPPORT | - |
| A6_0125 | DI3__016__087 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A6_0134 | DI3__003__052 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | RETRACT context_scope:WRONG_CONTEXT_SCOPE record_whole:SAME_STATE_SPLIT / CONFIRMED | RETRACT context_scope:WRONG_CONTEXT_SCOPE record_whole:SAME_STATE_SPLIT |
| A6_0143 | DI3__002__027 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) temporal_anchor:PRESENT_AS_PAST | CONFIRMED / NEEDS_FIX temporal_anchor:PRESENT_AS_PAST anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH | CONFIRMED |
| A6_0145 | DI3__015__055 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) epistemic_status:CLAIM_AS_ESTABLISHED | CONFIRMED / CONFIRMED | - |
| A6_0149 | DI3__004__015 | confirmed_low | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED | CONFIRMED / CONFIRMED | - |
| A6_0152 | DI3__003__048 | confirmed_low | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) prev_link_ids:CHAIN_MISLINKED | CONFIRMED / CONFIRMED | - |
| A6_0160 | DI3__021__059 | confirmed_low | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) claimants:WRONG_CLAIMANT | CONFIRMED / CONFIRMED | - |
| A6_0175 | CI3__006__014 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | CONFIRMED / CONFIRMED | - |
| A6_0176 | DI3__017__032 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) prev_link_ids:CHAIN_MISLINKED progression:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED | CONFIRMED / NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED |
| A6_0188 | DI3__002__036 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED |
| A6_0201 | DI3__011__030 | confirmed_low | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED | CONFIRMED / CONFIRMED | - |
| A6_0210 | DI3__024__002 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) anchor:ANCHOR_INVALID | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A6_0221 | DI3__015__051 | confirmed_low | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED | CONFIRMED / CONFIRMED | - |
| A6_0224 | DI3__017__036 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | CONFIRMED / NEEDS_FIX rationale:RATIONALE_OVERREACH | CONFIRMED |
| A6_0228 | DI3__024__015 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED / CONFIRMED | CONFIRMED |
| A6_0237 | DI3__016__050 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED / CONFIRMED | - |
| A6_0239 | DI3__017__028 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG order_basis:ORDER_BASIS_UNSUPPORTED |
| A6_0251 | DI3__011__043 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED | CONFIRMED / CONFIRMED | - |
| A6_0254 | DI3__014__025 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A6_0267 | DI3__008__108 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX prev_link_ids:CHAIN_MISLINKED / NEEDS_FIX prev_link_ids:CHAIN_MISLINKED | NEEDS_FIX prev_link_ids:CHAIN_MISLINKED |
| A6_0268 | DI3__012__014 | confirmed_low | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A6_0271 | DI3__004__009 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:PRESENT_AS_PAST | CONFIRMED / CONFIRMED | - |
| A6_0272 | DI3__015__010 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED |
| A6_0278 | DI3__021__055 | confirmed_low | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED | CONFIRMED / CONFIRMED | - |
| A6_0286 | DI3__010__028 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A6_0299 | DI3__019__009 | confirmed_low | confidence_gap | CONFIRMED(유력한 해석, gpt) | CONFIRMED(판단 보류) | CONFIRMED / CONFIRMED | - |
| A6_0303 | DI3__018__043 | confirmed_low | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A6_0314 | DI3__003__047 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | RETRACT context_scope:WRONG_CONTEXT_SCOPE record_whole:SAME_STATE_SPLIT / RETRACT context_scope:WRONG_CONTEXT_SCOPE record_whole:SAME_STATE_SPLIT | - |
| A6_0322 | DI3__020__070 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A6_0333 | DI3__020__071 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED |
| A6_0338 | DI3__024__003 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A6_0350 | DI3__020__016 | confirmed_low | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED | CONFIRMED / CONFIRMED | - |
| A6_0355 | DI3__020__015 | confirmed_low | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED | CONFIRMED / CONFIRMED | - |
| A6_0376 | DI3__018__035 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(가능성) epistemic_status:CLAIM_AS_ESTABLISHED | CONFIRMED / CONFIRMED | - |
| A6_0394 | DR5__001__012 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) epistemic_status:CLAIM_AS_ESTABLISHED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / CONFIRMED | CONFIRMED |
| A6_0417 | DI3__012__004 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A6_0428 | CI3__010__004 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | CONFIRMED / CONFIRMED | - |
| A6_0442 | DI3__016__086 | confirmed_high | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED / CONFIRMED | - |
| A6_0450 | CI3__006__005 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A6_0451 | DI3__004__017 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED | CONFIRMED |
| A6_0459 | DI3__001__034 | rejudge | neon_fix | NEEDS_FIX(가능성, carbon) | NEEDS_FIX(유력한 해석) epistemic_status:CLAIM_AS_ESTABLISHED | NEEDS_FIX target:WRONG_TARGET prev_link_ids:CHAIN_MISLINKED progression:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED / NEEDS_FIX target:WRONG_TARGET prev_link_ids:CHAIN_MISLINKED progression:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX target:WRONG_TARGET prev_link_ids:CHAIN_MISLINKED progression:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED |
| A6_0463 | DI3__012__057 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED |
| A6_0474 | DI3__015__046 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED |
| A6_0478 | DI3__010__023 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED / NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED |
| A6_0484 | DI3__020__053 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED |
| A6_0489 | DI3__018__033 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT supporting_evidence:EVIDENCE_NOT_SUPPORT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG progression:CHAIN_MISLINKED / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG progression:CHAIN_MISLINKED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG progression:CHAIN_MISLINKED |
| A6_0490 | DI3__024__024 | confirmed_low | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | CONFIRMED / CONFIRMED | - |
| A6_0495 | DI3__012__066 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A6_0499 | DI3__001__043 | confirmed_low | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID | CONFIRMED / CONFIRMED | - |
| A6_0521 | DI3__023__033 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED / NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:CHAIN_MISLINKED prev_link_ids:CHAIN_MISLINKED order_basis:CHAIN_MISLINKED |
| A6_0548 | DI3__003__054 | confirmed_high | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A6_0561 | DI3__018__034 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | CONFIRMED / CONFIRMED | - |
| A6_0569 | DI3__018__028 | confirmed_low | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |

## 갈린 기록의 원문 근거

### DI3__020__056 (A6_0011)

- 원 rationale: 상태: 시험 삼아 지휘관이 이름만 부르자 센티가 자재 발주 건 확인과 다음 일정에 맞춘 선주문 의도를 정확히 짚어내고 이미 처리해 놓았다며 상호 호흡을 실제로 입증한다 / 선후·근거: 같은 장면 앞 줄의 DI3__020__053 진술 직후 실행으로 두 사람의 호흡이 확인된다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — centi_04 L179~179: 당장 주문 취소해.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — centi_04 L190~191: 아무래도 아직 센티와 완벽하게 뜻이 통하기까지는, / 몇 번의 대형 사고를 더 거쳐야 할 듯하다.

### DI3__015__053 (A6_0012)

- 원 rationale: 상태: 지휘관이 슈가에게 자신이 숙이면 어떠냐고 다시 키스를 제안한다 / 선후·근거: 앞 기록 DI3__015__052의 사양이 끼어 있어 앞 기록 DI3__015__051에 합치지 않고 그 뒤에 이어지는 재제안으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_sugar_05 L126~126: 키스할까?
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_sugar_05 L134~134: 그래? 그럼 내가 숙이면?

### DI3__023__031 (A6_0016)

- 원 rationale: 상태: 라플라스가 지금은 아무도 니케를 히어로라고 생각하지 않으며 니케라는 존재의 필요성에 의문을 느끼는 이들까지 생겨났다고 말한다 / 선후·근거: treasurestory_laplace_03에서 현재 인류 측의 불신·회의 상태를 말하며 인류→니케 방향의 앞 기록이 없어 initial로 둔다
- Neon subject:WRONG_SUBJECT — treasurestory_laplace_03 L101~102: 라플라스: 아무도 니케를 히어로라고 생각하지 않는다. / 라플라스: 심지어 니케라는 존재의 필요성에 의문을 느끼고 있는 이들도 생겨났다.
- Neon subject:WRONG_SUBJECT — treasurestory_laplace_03 L104~104: 니케 포비아를 말하는 거구나.
- Neon subject:WRONG_SUBJECT — treasurestory_laplace_03 L107~108: 라플라스: ···그래. / 라플라스: 하지만 그들뿐만이 아니다.

### DI3__004__031 (A6_0022)

- 원 rationale: 상태: 라플라스와 드레이크가 뛰쳐나간 뒤 맥스웰이 듣기로 저 둘은 슈엔의 성능 좋은 장난감이 되고 싶어서 자원한 녀석들이라고 전하며 자세한 것은 본인들만 알 것이라고 덧붙인다 / 선후·근거: hightech_toy_14 L82-L84에서 맥스웰이 사실 여부를 모른다고 단서를 단 전언이라 맥스웰의 주장·가능성으로 두고, 자원 시점은 장면 이전이라는 것만 알 수 있어 독립 기록으로 둔다. 저 둘이 라플라스와 드레이크라는 것은 L47-L52에서 두 사람이 차례로 방을 뛰쳐나간 직후라는 데서 확인한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — hightech_toy_14 L80~84: 맥스웰: 글쎄? 그건 나야 모르지. / 맥스웰: 저 시끄러운 녀석들이 뭘 생각하는지 내가 어떻게 알겠어? / 맥스웰: 뭐, 듣기로 메티스는··· 아니 저 둘은. / 맥스웰: 슈엔의 성능 좋은 장난감이 되고 싶어서  자원한 녀석들이라곤 하던데. / 맥스웰: 자세한 건 쟤들만 알겠지.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — hightech_toy_14 L98~99: 맥스웰: 우리가 단순히 슈엔의 성능 좋은 장난감일지. / 맥스웰: 진짜 히어로일지.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — project_matis_14 L124~125: 그리하여 마침내 소녀는, / 라플라스는 히어로가 되기 위해 문 앞에 섰다.

### DI3__015__040 (A6_0026)

- 원 rationale: 상태: 흙먼지가 묻은 채 돌아온 슈가에게 지휘관이 의뢰가 힘들었나 보다고 하자 슈가가 파트너인 지휘관이 없었기 때문이라고 말하며 의뢰에서의 의지를 드러낸다 / 선후·근거: treasurestory_sugar_00 직전 단독 의뢰 당시를 가리키는 과거 진술이며 성립 시점 장면이 따로 없어 standalone으로 둔다
- Neon temporal_anchor:PRESENT_AS_PAST — treasurestory_sugar_00 L20~21: 슈가: 뭐, 평소대로였어. / 슈가의 몸 곳곳에는 흙먼지가 묻어 있다.
- Neon temporal_anchor:PRESENT_AS_PAST — treasurestory_sugar_00 L26~26: 슈가: 그야 파트너가 없었으니까.

### CI3__004__005 (A6_0037)

- 원 rationale: 질문: 첫 휴대폰을 켤 방법이 없다던 바이퍼가 방법을 만들겠다며 내일 보자고 한 '자기'는 누구이며 무슨 방법을 뜻했는가 / 답: '자기'는 지휘관이며, 단종되어 충전이 안 되는 충전기 문제를 도와달라고 다음 날 아침 지휘관실로 찾아오는 것이었다(treasurestory_viper_01 L25-L26, L76-L79) / 근거: 다음 날 아침 지휘관을 찾아와 '자기'라 부르며 충전이 안 되는 첫 휴대폰과 충전기를 꺼내 도와달라고 할 사람이 자기밖에 생각나지 않아 왔다고 말한다.
- Neon record_whole:NOT_A_REVEAL — treasurestory_viper_00 L17~19: 바이퍼: 방법이 없으면···. / 바이퍼: 만들면 되지~ 후후. / 바이퍼: 내일 봐, 자기♡
- Neon record_whole:NOT_A_REVEAL — treasurestory_viper_01 L75~79: 바이퍼는 너덜너덜해진 휴대폰 충전기를 꺼내 들었다. / 바이퍼: 너무 오래돼서 충전이 안 되는 거 있지. / 바이퍼: 같은 충전기는 단종돼서 팔지도 않고. / 바이퍼: 도와달라고 할 사람이 자기밖에 생각이 안 나더라구. / 바이퍼: 그래서 왔어♡

### DI3__003__046 (A6_0050)

- 원 rationale: 상태: 1주년 이벤트를 이해하지 못한 라플라스가 버드 보이(지휘관)는 아무런 죄가 없다며 자신이 구해주겠다고 나서고, 지상에 있는 그 어떤 것도 지휘관에게 위협이 되지 못한다고 당당히 말할 수 있어야 한다고 하며, 위험에 빠져 자신을 히어로라고 불러준다면 언제든 슈퍼 그레이트 히어로이자 희망을 지킬 최강의 니케로서 앞에 서겠다고 보호 의지를 다짐한다 / 선후·근거: 앞 기록 DI3__003__039 이후 지휘관을 버드 보이라 부르며 anniversary_01(L54-L63)·treasurestory_laplace_03(L44-L45, L69-L71)·treasurestory_laplace_05(L74-L81)에서 같은 수호 다짐을 거듭 밝힌다
- Neon prev_link_ids:CHAIN_MISLINKED — blabla_laplace_001 L76~76: 그렇다면 넌 오늘 나의 사이드 킥이다!
- Neon prev_link_ids:CHAIN_MISLINKED — blabla_laplace_001 L82~82: 버드 보이가 좋겠군!
- Neon prev_link_ids:CHAIN_MISLINKED — anniversary_01 L62~63: 라플라스: 버드 보이, 아무 걱정할 필요 없다! / 라플라스: 내가 구해줄 테니!
- Neon prev_link_ids:CHAIN_MISLINKED — treasurestory_laplace_05 L74~75: 라플라스: 버드 보이. / 라플라스: 네가 위험에 빠진다면 언제든!

### DI3__019__015 (A6_0052)

- 원 rationale: 상태: 괜히 모두를 의심했다고 돌아본 팬텀이 자신을 괴도 사서 팬텀이라 소개하며 정의 괴도단 일행에게 앞으로도 함께해도 되겠냐고 묻는다 / 선후·근거: 같은 이야기의 뒤 장면인 treasurestory_phantom_05에서 DI3__019__014의 의심을 거두고 앞으로도 함께 활동하자는 요청으로 전환된다
- Neon relation_type:WRONG_RELATION_TYPE — treasurestory_phantom_01 L57~57: 팬텀: 사실 우리 괴도단을 의심하고 있기 때문이오.
- Neon relation_type:WRONG_RELATION_TYPE — treasurestory_phantom_05 L15~16: 팬텀: 괜히 모두를 의심했다는 생각이 드오. / 팬텀: 더욱이, 다들 나를 도와준다고 하지 않소.
- Neon relation_type:WRONG_RELATION_TYPE — treasurestory_phantom_05 L334~334: 팬텀: 앞으로도 그대들과 함께해도 되겠소?

### DI3__002__007 (A6_0062)

- 원 rationale: 상태: 드레이크가 자리를 비워 슈엔·라플라스·맥스웰 셋만 모인 자리에서 맥스웰이 드레이크도 없던 시절의 완전 메티스 초기 중의 초기 멤버라고 말한다 / 선후·근거: project_matis_00(연표 94) L42에서 드레이크 합류 이전의 초기 시절을 회고한다. 초기 일행에 슈엔이 든다는 말이 곧 스쿼드 소속을 뜻하는지는 원문이 직접 밝히지 않아 가능성으로 두며, 다른 기록과 선후 사슬을 이루지 않아 독립 기록으로 둔다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — project_matis_00 L9~9: 맥스웰: 요즘 바쁘다고 직접 테스트하러 오진 않았잖아.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — project_matis_00 L33~33: 슈엔: 오랜만에 얼굴도 볼 겸 겸사겸사 온 거야.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — project_matis_00 L40~44: 라플라스: 이 멤버로만 있는 것도 정말 오랜만이고! / 맥스웰: 그러고 보니 그렇네~ / 맥스웰: 드레이크도 없던 시절의, 완전 메티스 초기 중의 초기 멤버잖아? / 라플라스: 그렇다! / 라플라스: 그런 의미에서, 이번 테스트는 마치 프로토타입이었던 그 시절을 떠올리며!
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — project_matis_00 L57~59: 슈엔은 중앙에 서 있는 라플라스의 뒷모습과, / 오퍼레이션실의 모니터를 보고 있는 맥스웰을 바라보았다. / 슈엔: 그때도 분명 이랬었지···.

### DI3__023__022 (A6_0069)

- 원 rationale: 상태: 율리아가 과거 은사님에게서 예술가일수록 감성을 팔아 설득하는 말에 쉽게 넘어가선 안 된다는 가르침을 받았다고 말한다 / 선후·근거: blabla_julia_002에는 은사님이라는 호칭만 나와 다른 장면과 결합해야 머스탱임이 특정되므로 가능성·standalone으로 둔다
- Neon temporal_anchor:PRESENT_AS_PAST — julia_00 L89~89:   [OPTION TEXT="율리아의 은사님이 머스탱이었어?"]
- Neon temporal_anchor:PRESENT_AS_PAST — julia_00 L92~93: 율리아: 네··· 그렇습니다. / 율리아: 흥의 기운으로 가득 차신 분이시죠.
- Neon temporal_anchor:PRESENT_AS_PAST — julia_00 L97~97: 율리아: 은사님의 말씀이 맞습니다.

### DI3__006__001 (A6_0072)

- 원 rationale: 상태: 헤도니아 조직원들이 아우터 림 방벽 앞에 늘어서고 로산나가 앞으로 나아가 우리만의 벤데타를 시작하자며 이끌며, 헤도니아 대관식에서는 조직원들이 차례로 한쪽 무릎을 꿇고 로산나의 손을 받들어 반지에 입술을 댄다 / 선후·근거: queen's_order_12와 treasurestory_rosanna_04에서 보스로서의 통솔과 복종 의식이 직접 확인되며 두 장면 모두 공식 연표 번호가 없어 독립 기록으로 둔다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — queen's_order_12 L85~86: 헤도니아 조직원들이 하나둘씩 모습을 드러내어, / 아우터 림 방벽 앞에 늘어섰다.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — queen's_order_12 L92~93: 로산나: 자, 얘들아. / 로산나: 우리만의 벤데타를 시작하자.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — treasurestory_rosanna_03 L13~14: 리타: 어, 언더월드 퀸? / 리타: 헤도니아의 수장이 어째서 여기에···.

### DI3__007__002 (A6_0078)

- 원 rationale: 상태: 헬름이 우리 이지스, 우리 이지스 스쿼드라고 부르고 이지스 스쿼드 소속이 되었을 때부터 나침반을 갖고 있었다고 말하며 자신이 이지스 스쿼드 소속임을 밝힌다 / 선후·근거: main_38_00, sea_you_again_15(회상), courthouse_03, treasurestory_helm_03에서 같은 화자 헬름의 같은 소속 진술과 소속 이후 경위 회고가 변화 없이 되풀이되어 한 기록으로 묶는다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_38_00 L123~124: 헬름: 우리 이지스는 그 누구보다 공적이 필요해. / 헬름: 하지만 무리하지 않았어. 굴욕 속에 살지언정, 무리는 하지 않았어.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — sea_you_again_15 L53~53: 헬름: 어드마이어 호는 우리 이지스 스쿼드 말고 다른 사람들은 시동을 켜지 못하게 되어있어.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — courthouse_03 L75~76: 헬름: 알았어. 이건 우리 이지스 스쿼드의 정식 의뢰니까. / 헬름: 우리가 감당할 수 있는 범위 내의 부탁은 들어줄게.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — treasurestory_helm_02 L17~18: 마스트: 뭐··· 우리 이지스 스쿼드가 좀 바쁘긴 했지. / 마스트: 큰 공을 세운 임무를 나갔다 왔는데도.

### C1__207__018 (A6_0100)

- 원 rationale: 질문: 제니퍼가 유언비어라고 한, 기관에서 아이들을 가둬 놓고 학대한다는 의혹은 사실이었나 / 답: 제니퍼는 뒤에 센터를 암살자 양성으로 바꾼 결과를 말하며 그 아이들을 '학대만 받던 쓸모없는 아이들'이라고 부른다(LIE CAUSE RECOL_22 L118) / 근거: 같은 제니퍼가 지휘관에게 과거 의뢰 때의 센터 사정을 털어놓는 자리에서 한 말이다. 누가 어디서 학대했는지는 밝히지 않아 센터의 학대를 시인한 것인지는 문맥으로 읽어야 하므로 가능성이다.
- Neon record_whole:NOT_A_REVEAL — 제니퍼f_00 L170~170: 저희 기관에서 아이들을 가둬놓고 학대한다거나
- Neon record_whole:NOT_A_REVEAL — 제니퍼f_00 L173~173: 성인이 되면 강제로 뇌 기증을 해서 니케로 만든다거나
- Neon record_whole:NOT_A_REVEAL — LIE CAUSE RECOL_22 L116~119: 제니퍼: 왜 말이 안 되죠? / 제니퍼: 모든 건 계기가 중요한 법이랍니다. / 제니퍼: 그 결과로 학대만 받던 쓸모없는 아이들이, 센터에서 웃고 떠들며 지내고 있어요. / 제니퍼: 감사해요, 계기를 주셔서.

### DI3__018__015 (A6_0114)

- 원 rationale: 상태: 프리바티가 츠바이에게 실수한 책임을 지겠다며 미안하다고 사과하고, 따로 사과하지 않아도 된다는 츠바이의 말에도 시험의 의미를 진작 알았더라면 츠바이가 홀로 무리하도록 내버려 두지 않았을 것이라며 그래서 사과하는 것이라고 거듭 말한다 / 선후·근거: colorless_12 L11에서 사과가 직접 이뤄지고 L16-L22에서 그 까닭을 밝히며 거듭 사과하므로 사과 행위가 성립한 기록으로 두며, 츠바이를 향한 프리바티의 사과가 처음 나오는 장면이라 initial로 둔다
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — colorless_12 L11~12: 프리바티: 미안해요. / 프리바티: 시험에서 탈락한다는 게 어떤 의미인지 모르고 함부로 이야기했어요.
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — colorless_12 L17~18: 프리바티: ···시험의 의미를 진작 알았더라면. / 프리바티: 전 츠바이를 내버려 두지 않았을 거예요.
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — colorless_12 L21~22: 프리바티: 그래서예요. / 프리바티: 그래서··· 사과하는 거예요.

### DI3__023__014 (A6_0115)

- 원 rationale: 상태: 내가 해 주겠다는 지휘관이 가능하겠느냐는 물음에 아마도라고 답하자 프림이 불안하지만 믿는다고 말한다 / 선후·근거: treasurestory_frima_06의 선택지 한 갈래에서 프림이 직접 신뢰를 밝혀 branch·standalone으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_frima_05 L115~116: 프림: 여. 계속. 함께함. / 프림: 불안. 안 함. 행복.
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_frima_06 L32~33:     프림: ···불안. /     프림: 하지만. 믿음!
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_frima_06 L37~37:     프림: 믿음직. 훌륭!
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_frima_06 L87~92: 프림: ···여. / 프림: 나. 더 이상. 준비. 안 함. / 프림: 대신. / 프림: 믿음. / 프림: 여. 옆에 있음. / 프림: 행복해짐.

### DI3__015__052 (A6_0117)

- 원 rationale: 상태: 슈가가 시선을 살짝 옆으로 돌린 채 다시 몸을 일으키기 힘들다며 지금은 별로 안 내킨다고 말로 사양하고 눈을 천천히 두 번 깜빡인다 / 선후·근거: 앞 기록 DI3__015__051의 키스 제안 직후 몸을 일으켜야 하는 방식의 제안을 거절하므로 contradicts로 잇는다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — treasurestory_sugar_05 L130~132: 슈가의 시선이 살짝 옆으로 향한다. / 슈가: ···지금은 별로 안 내키는데. 다시 몸 일으키기 힘들어. / 그리고 천천히, 눈이 두 번 깜빡인다.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — treasurestory_sugar_05 L134~134:   [OPTION TEXT="그래? 그럼 내가 숙이면?"]
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — treasurestory_sugar_05 L138~139: 슈가: 그건··· 나쁘지 않군. / 입 안에 달콤한 슈가 커피의 맛이 감겨든다.

### DI3__022__071 (A6_0121)

- 원 rationale: 상태: 맥스웰은 슈엔이 3대 CEO로서 능력을 보여 준 첫 성과로 프로젝트 메티스를 만들었으며 모두가 거부했던 최악의 신체 조건의 라플라스를 프로젝트 총책임자라는 권한을 사용하면서까지 실험에 참가하도록 받아 주었다고 회고한다 / 선후·근거: treasurestory_laplace_04에서 맥스웰이 과거 프로젝트 메티스 당시 슈엔의 총책임자 권한 행사를 회고하며 연표 없는 이야기의 과거 진술이므로 독립 기록으로 둔다
- Neon anchor:ANCHOR_INVALID — treasurestory_laplace_04 L99~101: 맥스웰: 방주 전체의 통신망을 구축한 2대 CEO가 물러난 후, / 맥스웰: 선대들과 계속 비교당해서 위치가 흔들리기 시작했던, / 맥스웰: 슈엔이 3대 CEO로서 자신의 능력을 보여준 첫 성과가.
- Neon anchor:ANCHOR_INVALID — project_matis_12 L12~13: Missilis Industry Advanced Technology Invincible Squad. / 슈엔: [이름하여, PROJECT MATIS!]
- Neon anchor:ANCHOR_INVALID — project_matis_12 L92~92: 맥스웰: 아니, 총책임자는 넌데 어떻게 너 없이···!
- Neon anchor:ANCHOR_INVALID — project_matis_15 L160~160: 슈엔: 그래서 뭐. 내가 총 책임자잖아.

### DI3__001__031 (A6_0122)

- 원 rationale: 상태: 3대 기업 CEO 회의 자리에서 '우리 미실리스'라 말한 슈엔이 채굴 포인트를 찾아 주면 되느냐며 '내가 해결해 줄게. 우리 메티스 애들 보내 준다고.'라고 제안하나, 잉그리드의 반박을 받아 실행되지 않는다. 미실리스 대표로서의 통솔 관계가 대사 결합에서 추론되므로 가능성으로 둔다 / 선후·근거: 같은 장면 앞 기록 DI3__001__030(L3-L7) 뒤에 이어지는 L36-L42 발언이다
- Neon target:WRONG_TARGET — bluewater_wisland_00 L38~38: 슈엔: 내가 해결해 줄게. 우리 메티스 애들 보내 준다고.
- Neon target:WRONG_TARGET — bluewater_wisland_00 L41~42: 잉그리드: 메티스를 그곳에 상시 주둔이라도 시킬 셈인가? / 슈엔: ···아니?
- Neon prev_link_ids:CHAIN_MISLINKED — bluewater_wisland_00 L3~6: 에닉: 현 시점에서 반드시 타개해야 할 위기 상황이 있어, / 에닉: 3대 기업 CEO 및 두 분 부사령관님께 회의를 요청 드렸습니다. / 슈엔: ···위기 상황이라. / 슈엔: 우리 미실리스에선 이미 이것저것 많이 해결해주고 있는 것 같은데.
- Neon prev_link_ids:CHAIN_MISLINKED — bluewater_wisland_00 L38~38: 슈엔: 내가 해결해 줄게. 우리 메티스 애들 보내 준다고.
- Neon progression:CHAIN_MISLINKED — bluewater_wisland_00 L3~6: 에닉: 현 시점에서 반드시 타개해야 할 위기 상황이 있어, / 에닉: 3대 기업 CEO 및 두 분 부사령관님께 회의를 요청 드렸습니다. / 슈엔: ···위기 상황이라. / 슈엔: 우리 미실리스에선 이미 이것저것 많이 해결해주고 있는 것 같은데.
- Neon progression:CHAIN_MISLINKED — bluewater_wisland_00 L38~38: 슈엔: 내가 해결해 줄게. 우리 메티스 애들 보내 준다고.

### DI3__016__087 (A6_0125)

- 원 rationale: 상태: 폴리가 오늘 일은 이미 다 끝내 놓았지만 평소 근무 시간인 이 시간에 경찰서가 아니라 다른 곳에 있는 것 자체가 어색하다고 말해 경찰서에 상시 근무하는 소속감을 드러낸다 / 선후·근거: 같은 이야기 앞선 DI3__016__086에서 경찰서를 잠시 나선 뒤 02장면에서 오늘 업무를 마친 상태이며 평소 이 시간에 경찰서에 있어 왔음을 밝힌다
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_poli_00 L66~67: 폴리: 오늘 급한 민원이나 사건 같은 건 없었으닝. / 폴리: 저는 잠시 나갔다 올게영.
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_poli_00 L79~80: 폴리: 그리고 저는 오늘 파업이니까. / 폴리: 그런 줄 알공, 경찰서 잘 지키고 계세영!
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_poli_02 L60~61: 폴리: 넹, 이미 다 끝내놨졍. / 폴리: 갑자기 큰 일이 생기지 않는 이상은 없어영.
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_poli_02 L73~73: 폴리: 이 시간에 경찰서가 아니라 다른 곳에 있는 것 자체가 좀 어색하거든영.

### DI3__003__052 (A6_0134)

- 원 rationale: 상태: 히어로의 사명을 말한 라플라스에게 지휘관이 오만하다고 평하면서도 응원하겠다고 말한다 / 선후·근거: treasurestory_laplace_03 L133 선택지의 한 갈래(L134-L139)에서만 나오는 대사이므로 독립 갈래 기록으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — treasurestory_laplace_03 L137~137: [OPTION TEXT="하지만 응원할게."]
- Neon context_scope:WRONG_CONTEXT_SCOPE — treasurestory_laplace_03 L144~144: [OPTION TEXT="그러니 응원할게."]
- Neon context_scope:WRONG_CONTEXT_SCOPE — treasurestory_laplace_03 L150~150: [OPTION TEXT="네가 히어로의 사명을 이룰 수 있도록."]

### DI3__002__027 (A6_0143)

- 원 rationale: 상태: 프리바티가 훈장이 자신에게 특히 더 의미 있는 물건이라며 과거 자신이 중앙 정부 일을 하면서 있었던 일을 말하려다 얀이 돌아와 말을 멈춘다 / 선후·근거: 연표 번호가 없는 회상 장면 treasurestory_privaty_03에서 그보다 앞선 중앙 정부 근무 시절을 언급하며 성립 시점과 다른 기록과의 선후를 특정할 수 없어 독립 기록으로 둔다
- Neon temporal_anchor:PRESENT_AS_PAST — treasurestory_privaty_03 L72~72: 얀: ···긍지 넘치는 군인이네.
- Neon temporal_anchor:PRESENT_AS_PAST — treasurestory_privaty_03 L86~86: 프리바티: 제가 중앙 정부 일을 하면ㅅ···.

### DI3__015__055 (A6_0145)

- 원 rationale: 상태: 델타가 메신저로 지휘관에게 스카우팅 스쿼드의 담당 범위에서 특별한 이상을 발견하지 못했다고 보고하고 델타 보고를 마친다고 알려, 스카우팅 스쿼드 대원으로서 보고 직무를 실제로 수행한다 / 선후·근거: 연표 번호가 없는 blabla_scouting_005(L3-L11, L18-L20)에서 소속 소개가 아니라 직무 수행이 직접 이뤄지므로 자기소개 기록 DI3__015__013과 나누어 성립으로 두고, 다른 기록과의 선후 근거가 없어 독립 기록으로 둔다
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — blabla_scouting_005 L10~10: 스카우팅 스쿼드의 담당 범위에서 특별한 이상은 발견하지 못했습니다
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — blabla_scouting_005 L19~19: 이상 델타 보고 마칩니다

### DI3__004__015 (A6_0149)

- 원 rationale: 상태: 라플라스가 슈엔이 또다시 입지를 잃고 무리해 악이 되기를 바라지 않으며, 자신의 손으로 슈엔을 처단하고 싶지 않아 결과물로서 길을 바로잡아 주려 한다고 밝힌다 / 선후·근거: 앞 기록 DI3__004__014에서 정의에 어긋나는 일을 하지 않겠다고 약속한 뒤, main_36_12에서 슈엔이 또다시 입지를 잃으면 또 무리할 것이라며 앞선 사건 이후임을 원문 대사로 직접 가리키므로 script 순서로 잇는다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_36_12 L38~39: 라플라스: 이곳에서 물러서면 슈엔은 또다시 입지를 잃는다. / 라플라스: 그러면 또 무리를 할 게 뻔해.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_18_15 L96~97: 라플라스: 그러니 약속해라! / 라플라스: 다시는 이런 식으로 정의에 어긋나는 일을 하지 않겠다고.

### DI3__003__048 (A6_0152)

- 원 rationale: 상태: 라플라스가 버드 보이(지휘관)는 자신이 인정한 남자라며 히어로 송을 만드는 데 힘을 빌려달라고 하고, 정확한 평가를 내려줄 것이라 믿어 후배 양성 포스터 확인을 부탁한 뒤 의견을 듣고 자신이 생겼다며 고마워한다 / 선후·근거: 앞 기록 DI3__003__039 이후 지휘관을 버드 보이라 부르며 trendy_bar_03(L57-L59)과 laplace_ultimatehero_00(L37-L39, L116-L118)에서 안목과 조언을 신뢰한다
- Neon prev_link_ids:CHAIN_MISLINKED — blabla_laplace_001 L76~76: 그렇다면 넌 오늘 나의 사이드 킥이다!
- Neon prev_link_ids:CHAIN_MISLINKED — blabla_laplace_001 L82~82: 버드 보이가 좋겠군!
- Neon prev_link_ids:CHAIN_MISLINKED — trendy_bar_03 L59~59: 라플라스: 왜냐하면 버드 보이는 내가 인정한 남자기 때문이지!

### DI3__021__059 (A6_0160)

- 원 rationale: 상태: 걱정하지 말라는 지휘관의 말에 율리아가 마에스트로가 그렇게 말한 것만으로도 지금까지의 걱정이 신기루처럼 사라진다며 지휘관에게서 받은 위로를 말한다 / 선후·근거: treasurestory_julia_05 선택지 합류 뒤 공통 구간에서 지휘관이 준 격려의 효과를 율리아가 말한 진술이며 다른 정사 현재 기록과 사슬을 이루지 않아 독립 기록으로 둔다
- Neon claimants:WRONG_CLAIMANT — treasurestory_julia_05 L22~22: [OPTION TEXT="그런 건 걱정하지 마."]
- Neon claimants:WRONG_CLAIMANT — treasurestory_julia_05 L33~34: 율리아: 마에스트로가 그렇게 말씀한 것만으로도, / 율리아: 지금까지의 걱정이 마치 신기루처럼 사라지는군요.

### CI3__006__014 (A6_0175)

- 원 rationale: 질문: 키리는 왜 폴리가 아닌 수건 쪽을 보며 폴리에게 말을 거는가 / 답: 키리의 시력이 좋지 않아서 일상처럼 벌어지는 일이며, 폴리가 그 예로 자신이 아닌 수건을 보고 말하는 것을 든다(quiry_04 L37-L44) / 근거: 다른 이야기에서 폴리가 키리의 시력이 좋지 않아 생기는 일상적인 일이라며 '제가 아닌 수건을 보고 말하고 있잖아영'이라고 같은 착각을 직접 짚는다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — treasurestory_poli_00 L50~52: 미란다: 거기는 수건이기 때문입니다! / 키리: 허어억···! / 폴리: 에흉··· 오자마자 또 시작이네영.
- Neon record_whole:CLUE_TO_CLUE_ONLY — quiry_04 L37~37: 폴리: 그건 키리가 시력이 좋지 않아서 생기는 일상적인 이슈들이잖아영.
- Neon record_whole:CLUE_TO_CLUE_ONLY — quiry_04 L42~44: 폴리: ···하지만 평소에 생기는 그런 일들은 키리랑 있으면 일상처럼 벌어지는 일인 걸영. / 폴리: 예를 들면 지금도. / 폴리: 제가 아닌 수건을 보고 말하고 있잖아영.

### DI3__017__032 (A6_0176)

- 원 rationale: 상태: 지휘관이 침묵 속에서도 밀크와 불편함이나 어색함이 느껴지지 않는다고 생각하고, 부끄러운 말을 아무렇지 않게 하는 밀크가 그래서 좋다며 항상 지켜보고 있다고 말하며, 나답지 않은 행동을 하는 모습도 전부 똑같고 점점 더 성장하며 강해지는 밀크라고 긍정한 뒤 말을 맺지 못하는 밀크에게 말 안 해도 안다고 답한다 / 선후·근거: treasurestory_milk_02·04·05 전반에서 밀크에 대한 편안함·애정·신뢰·이해를 일관되게 드러내며 다른 이야기의 지휘관→밀크 기록과는 연표·원문 선후 근거가 없어 독립 기록으로 둔다
- Neon prev_link_ids:CHAIN_MISLINKED — treasurestory_milk_02 L25~26: 곧 지휘관실에 침묵이 내려앉았다. / 당연하지만, 불편함이나 어색함은 느껴지지 않는다.
- Neon prev_link_ids:CHAIN_MISLINKED — treasurestory_milk_04 L79~79: 그래서 좋아해.
- Neon prev_link_ids:CHAIN_MISLINKED — treasurestory_milk_05 L9~10: 그 이후로도 몇 개의 의뢰를 밀크와 함께 처리했다. / 조금 무리한 일정이었지만, 의욕이 넘치는 밀크를 말릴 생각은 들지 않았다.
- Neon progression:CHAIN_MISLINKED — treasurestory_milk_04 L79~79: 그래서 좋아해.
- Neon progression:CHAIN_MISLINKED — treasurestory_milk_05 L9~10: 그 이후로도 몇 개의 의뢰를 밀크와 함께 처리했다. / 조금 무리한 일정이었지만, 의욕이 넘치는 밀크를 말릴 생각은 들지 않았다.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — treasurestory_milk_02 L25~26: 곧 지휘관실에 침묵이 내려앉았다. / 당연하지만, 불편함이나 어색함은 느껴지지 않는다.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — treasurestory_milk_05 L9~10: 그 이후로도 몇 개의 의뢰를 밀크와 함께 처리했다. / 조금 무리한 일정이었지만, 의욕이 넘치는 밀크를 말릴 생각은 들지 않았다.

### DI3__002__036 (A6_0188)

- 원 rationale: 상태: 라플라스가 메티스의 로고가 그려져 있는 로봇을 보고 히어로의 로고라며 맥스웰이 말한 맥스웰의 로봇인 듯하다고 알아본다 / 선후·근거: 로봇에 그려진 메티스의 로고를 매개로 맥스웰의 메티스 소속이 간접적으로 드러나므로 확신도를 가능성으로 두어 직접 지칭 기록(DI3__002__031)과 나누고, 연표 번호가 없는 treasurestory_laplace_03 장면이라 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — treasurestory_laplace_03 L167~170: 메티스의 로고가 그려져 있는 로봇 주위에 랩쳐 무리가 몰려있는 것이 보였다. / 라플라스: 히어로의 로고! 저게 맥스웰이 말한 로봇인듯하군! / 라플라스: 좋아! / 라플라스: 어서 가서 맥스웰의 로봇도 히어로 교본도 모두 구해내는 거다!

### DI3__011__030 (A6_0201)

- 원 rationale: 상태: 목단이 지휘관에게 다음에도 이렇게 만날 수 있는지 물으며 다음에는 보스가 아닌 자기답게 진짜 잘 준비해서 오겠다고 다음 만남을 제안한다 / 선후·근거: treasurestory_moran_04 L130-L134에서 지휘관의 수락 직전에 내놓은 일방 제안이다
- Neon progression:CHAIN_MISLINKED — treasurestory_moran_04 L95~98: 목단: 동생한테는 그런 말을 들어도 자존심 상하지 않아. / 목단: 오히려··· 기뻐. / 목단: 동생 앞에서만큼은, 나도 보스가 아닌··· 그냥 목단으로 보이고 싶어서 그런가. / 목단: 아니, 여자로···.
- Neon progression:CHAIN_MISLINKED — treasurestory_moran_04 L130~134: 목단: ···그, 저기. / 목단: 다음에도 이렇게 만날 수 있을까? / 목단: 다음엔 내가 진짜 잘 준비해서 올게! / 목단: 보스답··· 아니, 아니. / 목단: 나답게!
- Neon prev_link_ids:CHAIN_MISLINKED — treasurestory_moran_04 L95~98: 목단: 동생한테는 그런 말을 들어도 자존심 상하지 않아. / 목단: 오히려··· 기뻐. / 목단: 동생 앞에서만큼은, 나도 보스가 아닌··· 그냥 목단으로 보이고 싶어서 그런가. / 목단: 아니, 여자로···.
- Neon prev_link_ids:CHAIN_MISLINKED — treasurestory_moran_04 L130~134: 목단: ···그, 저기. / 목단: 다음에도 이렇게 만날 수 있을까? / 목단: 다음엔 내가 진짜 잘 준비해서 올게! / 목단: 보스답··· 아니, 아니. / 목단: 나답게!
- Neon order_basis:CHAIN_MISLINKED — treasurestory_moran_04 L95~98: 목단: 동생한테는 그런 말을 들어도 자존심 상하지 않아. / 목단: 오히려··· 기뻐. / 목단: 동생 앞에서만큼은, 나도 보스가 아닌··· 그냥 목단으로 보이고 싶어서 그런가. / 목단: 아니, 여자로···.
- Neon order_basis:CHAIN_MISLINKED — treasurestory_moran_04 L130~134: 목단: ···그, 저기. / 목단: 다음에도 이렇게 만날 수 있을까? / 목단: 다음엔 내가 진짜 잘 준비해서 올게! / 목단: 보스답··· 아니, 아니. / 목단: 나답게!

### DI3__024__002 (A6_0210)

- 원 rationale: 상태: 엑시아가 니케가 되기 전 니케가 되어 에닉을 서포트해 볼 생각이 없냐는 제안을 받았고, 그렇게 지낼 바엔 차라리 니케가 되는 게 낫겠다고 생각하여 쓰던 물건을 전부 처분했다고 말한다 / 선후·근거: treasurestory_exia_03 L40~L46·L51~L59에서 장면 이전 인간 시절의 일을 회고하며 성립 시점이 특정되지 않아 standalone으로 둔다
- Neon anchor:ANCHOR_INVALID — treasurestory_exia_03 L40~40: 엑시아: 아시다시피 난- 니케가 되기 전-
- Neon anchor:ANCHOR_INVALID — treasurestory_exia_03 L46~46: 엑시아: 그때 한 가지 제안이 왔습니다-
- Neon anchor:ANCHOR_INVALID — treasurestory_exia_03 L51~51: 엑시아: 니케가 되어 에닉을 서포트해 볼 생각이 없냐고 말이죠-

### DI3__015__051 (A6_0221)

- 원 rationale: 상태: 지휘관이 슈가를 부른 뒤 키스할지 제안한다 / 선후·근거: treasurestory_sugar_05에서 지휘관이 먼저 꺼낸 키스 제안이므로 initial로 둔다
- Neon progression:CHAIN_MISLINKED — treasurestory_sugar_05 L105~105: 슈가: ···소중한 파트너니까?
- Neon progression:CHAIN_MISLINKED — treasurestory_sugar_05 L107~107: 소중한 파트너니까.
- Neon progression:CHAIN_MISLINKED — treasurestory_sugar_05 L126~126: 키스할까?
- Neon prev_link_ids:CHAIN_MISLINKED — treasurestory_sugar_05 L105~105: 슈가: ···소중한 파트너니까?
- Neon prev_link_ids:CHAIN_MISLINKED — treasurestory_sugar_05 L107~107: 소중한 파트너니까.
- Neon prev_link_ids:CHAIN_MISLINKED — treasurestory_sugar_05 L126~126: 키스할까?
- Neon order_basis:CHAIN_MISLINKED — treasurestory_sugar_05 L107~107: 소중한 파트너니까.
- Neon order_basis:CHAIN_MISLINKED — treasurestory_sugar_05 L126~126: 키스할까?

### DI3__017__036 (A6_0224)

- 원 rationale: 상태: 배우고 싶은 게 있으면 언제든 놀러 오라는 루피의 권유에 아인이 찾아오겠다고 하고 루피가 기다리겠다고 답해 방문 약속이 성립하며, 뒤에 아인이 그 말을 들어 지금이 그때라며 찾아가고 루피가 아인의 디자인 태블릿을 직접 살피고 도움이 될 또 다른 태블릿을 건네 지도한다 / 선후·근거: juvenile_days_11 L63-L74의 상호 약속(blabla_juveniledays_002 L39-L44에서 회고)을 ein_01 L60-L62에서 아인이 직접 가리켜 다시 찾아가고, ein_03 L67-L73, L97-L99의 태블릿 확인 및 전달 실행으로 확인된다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — ein_02 L16~18: 루피: 그런데 오늘은 어쩐 일이야? / 루피: 두 사람이 같이 온 걸 보니, 아인이 볼일이 있는 걸까? / 아인: 맞아요, 언니.

### DI3__024__015 (A6_0228)

- 원 rationale: 상태: 율리아가 도와주지 못한 것 같다는 코코아에게 이미 충분한 도움을 받았다며 코코아가 자신의 뮤즈가 되어 영혼에 신선한 바람을 넣어 주었다고 말한다 / 선후·근거: treasurestory_julia_03 L19에서 오늘 처음 왔다고 밝힌 같은 장면의 방문 말미 L152~L157에서 말한 현재 장면의 관계다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — treasurestory_julia_03 L19~19: 율리아: 저는 오늘 이곳에 처음 저의 영혼을 들였습니다.

### DI3__016__050 (A6_0237)

- 원 rationale: 상태: 클레이가 어땠는지 묻자 베이가 잘하더라고 칭찬한다 / 선후·근거: 베이 애장품 이야기 02장면에서 클레이의 연습을 긍정적으로 평가한 진술로 다른 이야기 기록과 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — treasurestory_bay_02 L47~47: 베이는 그런 나를 바라보았다.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — treasurestory_bay_02 L53~53: 베이: 아, 코치님이 클레이를 너무 빤히 쳐다보는 것 같아서.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — treasurestory_bay_02 L73~76: 클레이: 베이는 어떠셨나요옷? / 베이: 어. / 베이: 어? / 베이: 으응, 잘하더라.

### DI3__017__028 (A6_0239)

- 원 rationale: 상태: 파트너와 애초에 키스를 하지 않았다는 슈가의 결론에 밀크가 키스 정도는 했다고 반박한다 / 선후·근거: treasurestory_milk_01 L13-L15, L29-L34에서 앞 기록 DI3__017__027의 슈가 주장을 바로 부정하나 키스한 시점은 이 대사만으로 특정되지 않아 unknown으로 잇는다
- Neon anchor:ANCHOR_INVALID — treasurestory_milk_01 L32~32: 밀크: ···했다고. 키스 정도는.
- Neon anchor:ANCHOR_INVALID — milk_04 L149~150: 밀크: !? / 밀크: 어··· 읍···!
- Neon anchor:ANCHOR_INVALID — milk_04 L156~156: 밀크: 마, 말이라도 하고 하라고 이 쨔샤-!!

### DI3__011__043 (A6_0251)

- 원 rationale: 상태: 엑시아가 지휘관(뉴비)에게 자신들이 동료가 맞는지 묻고 지휘관이 당연하다고 답하자 엑시아가 게임기를 남겨두길 잘했다며 서로 동료 관계임을 확인한다 / 선후·근거: treasurestory_exia_05 L261-L266의 문답으로 두 사람의 동료 관계가 성립·확인되며 다른 이야기의 성립 기록과 선후 근거가 없어 독립 기록으로 둔다
- Neon progression:CHAIN_MISLINKED — treasurestory_exia_03 L39~39: 엑시아: ··· ···네, 뭐. 뉴비한테 숨길 건- 아니겠죠-
- Neon progression:CHAIN_MISLINKED — treasurestory_exia_05 L261~266: 엑시아: 뉴비- 우린 동료가 맞습니까-? / [CHOICE_START] /   [OPTION TEXT="당연하지."] /   [OPTION_END] / [CHOICE_END] / 엑시아: 게임기, 남겨두길 잘했네요-
- Neon prev_link_ids:CHAIN_MISLINKED — treasurestory_exia_03 L39~39: 엑시아: ··· ···네, 뭐. 뉴비한테 숨길 건- 아니겠죠-
- Neon prev_link_ids:CHAIN_MISLINKED — treasurestory_exia_05 L261~266: 엑시아: 뉴비- 우린 동료가 맞습니까-? / [CHOICE_START] /   [OPTION TEXT="당연하지."] /   [OPTION_END] / [CHOICE_END] / 엑시아: 게임기, 남겨두길 잘했네요-
- Neon order_basis:CHAIN_MISLINKED — treasurestory_exia_03 L39~39: 엑시아: ··· ···네, 뭐. 뉴비한테 숨길 건- 아니겠죠-
- Neon order_basis:CHAIN_MISLINKED — treasurestory_exia_05 L261~266: 엑시아: 뉴비- 우린 동료가 맞습니까-? / [CHOICE_START] /   [OPTION TEXT="당연하지."] /   [OPTION_END] / [CHOICE_END] / 엑시아: 게임기, 남겨두길 잘했네요-

### DI3__014__025 (A6_0254)

- 원 rationale: 상태: 츠바이가 자신이 더 찾지 않아도 된다며 포기하려던 책갈피를 끝까지 찾아 준 아인을 비롯한 대상들을 자기 인생의 최고의 행운이라고 평가한다 / 선후·근거: treasurestory_zwei_05에서 아인에 대한 츠바이의 단방향 호감·평가가 드러나며 다른 이야기와 작중 선후 근거가 없어 사슬 밖에 둔다

### DI3__008__108 (A6_0267)

- 원 rationale: 상태: 지휘관과 프리바티가 해가 중천에 떴을 때 간신히 눈을 뜨고 지독한 숙취에 수업에 들어가지 못해 책임을 다하지 못했다는 이유로 함께 선생님 자리에서 내려오게 되어 동료 교사 활동이 끝난다 / 선후·근거: 앞 기록 DI3__008__104 뒤 이어진 배드 엔딩 2x2_love_1ch_32(L82-L85)에서 종료된다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — 2x2_love_1ch_32 L82~85: 우리는 해가 중천에 올랐을 때쯤에 간신히 눈을 떴고. / 지독한 숙취에 수업에 들어가지 못했으며. / 책임을 다하지 못했다는 이유로, 결국 선생님 자리에서 내려오게 되었다. / 배드 엔딩 no.4 -기억이라도 났으면-

### DI3__012__014 (A6_0268)

- 원 rationale: 상태: 로산나가 자신에게 휘말려 고생하고 함께해 준 지휘관에게 고마워하며, 지휘관이 없었으면 자신도 여기 없었을 것이고 신세 진 것도 많으니 옷 한 벌을 제대로 지어주겠다고 거듭 밝힌다 / 선후·근거: 앞 기록 DI3__012__008 뒤 queen's_order_11 L71-L72·L80에서 감사를 표하고, 잉그리드와 머스탱이 폭력 사건을 처리해 주기로 한 소식을 전하는 blabla_queensorder_002 L45-L53·L96-L104와 그때 바빠 옷도 제대로 못 입히고 다녔지만 지금은 아니라는 blabla_queensorder_003 L42-L56에서 같은 감사를 되풀이한다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_queensorder_002 L45~53:   [MSG SENDER="지휘관" IS_SENDER="true"] /     잉그리드가 머스탱과 이야기해서 /   [MSG_END] /   [MSG SENDER="로산나"] /     응 /   [MSG_END] /   [MSG SENDER="지휘관" IS_SENDER="true"] /     폭력 사건은 그쪽에서 처리해 주기로 했어 /   [MSG_END]

### DI3__004__009 (A6_0271)

- 원 rationale: 상태: 슈엔의 신호로 바디 메이커가 작동해 라플라스의 메티스 프로토타입 바디 생성이 이뤄졌고, 라플라스는 뒤 장면들에서 슈엔이 자신을 니케 바디로 만들어 주었다고 거듭 말한다 / 선후·근거: 바디 제작이 성립한 project_matis_17을 성립 시점으로 두고, 뒤 장면들의 같은 제작 경위 회고를 함께 묶는다
- Neon temporal_anchor:PRESENT_AS_PAST — project_matis_17 L96~101: 슈엔: 시작해. / 슈엔의 신호와 함께, 바디 메이커의 작동이 시작되었다. / 우우우웅--- 큰 기계음이 들려왔다. / 메티스 프로토타입 바디 생성이 시작되었다. / 보글 보글- / 캡슐 안에서, 라플라스는 눈을 떴다.
- Neon temporal_anchor:PRESENT_AS_PAST — main_36_12 L42~43: 라플라스: 그렇기에 슈엔이 악이 되길 바라지 않는다. / 라플라스: 만든 이가 악인이라면, 결과물이 길을 바로 잡아줄 수 있을 거다.

### DI3__015__010 (A6_0272)

- 원 rationale: 상태: 토브가 언리미티드 스쿼드의 선배님들과 함께 북부 기지에서 많은 조난자들을 구조하고 위기 상황을 겪으면서 생존에 대한 생각이 바뀌었다고 말하며, 선배 호칭과 합동 구조 활동에서 소속이 간접적으로 드러난다 / 선후·근거: treasurestory_tove_04 발화 이전의 소속 활동을 회고하나 성립 시점을 특정할 수 없고 소속을 직접 단정하지는 않아 가능성·독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_tove_03 L19~21: 토브: 지금의 경우, 짐작가는 일이라면···. / 토브: 언리미티드 스쿼드에 가게 해달라고 미실리스에 떼쓰는 바람에. / 토브: 가기로 내정되어 있던 곳에 가지 않아서, 일까요?
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_tove_04 L52~52: 토브: 하지만 그러다 언리미티드 스쿼드의 선배님들과 함께 북부 기지에서 많은 조난자분들을 구조하고.

### DI3__021__055 (A6_0278)

- 원 rationale: 상태: 율리아가 오늘 마에스트로와 함께하며 지휘관에게만큼은 자신의 음악이 닿기를 간절히 소망하게 되었다고 밝히고, 자신의 이야기가 지휘관에게 닿아 기억될 수 있다는 증거로서 노트가 완성된다면 받아 달라고 부탁한다 / 선후·근거: treasurestory_julia_04에서 밝힌 소망과 노트 수령 부탁으로 직후 약속 성립과 뒤이은 연결 다짐 사슬의 시작이므로 initial로 둔다
- Neon progression:CHAIN_MISLINKED — treasurestory_julia_03 L145~150: 율리아: 영혼의 선율에 아름다운 색을 더할 수는 있었으나, 제 목적은 그것을 완성하는 것이기에. / 율리아: 그때까지 잘 부탁드립니다. / [CHOICE_START] /   [OPTION TEXT="그래. 잘 부탁해."] /   [OPTION_END] / [CHOICE_END]
- Neon progression:CHAIN_MISLINKED — treasurestory_julia_04 L55~59: 율리아: 이런 저라도 오늘 마에스트로와 함께하며, / 율리아: 당신에게만큼은 저의 음악이 닿기를 간절히 소망하게 되었습니다. / 율리아: 그래서 부탁드립니다. / 율리아: 이 노트가 완성된다면, 마에스트로가 받아주시길 바랍니다. / 율리아: 제 이야기가 당신에게 닿아, 기억될 수 있다는 증거로서요.
- Neon prev_link_ids:CHAIN_MISLINKED — treasurestory_julia_03 L145~150: 율리아: 영혼의 선율에 아름다운 색을 더할 수는 있었으나, 제 목적은 그것을 완성하는 것이기에. / 율리아: 그때까지 잘 부탁드립니다. / [CHOICE_START] /   [OPTION TEXT="그래. 잘 부탁해."] /   [OPTION_END] / [CHOICE_END]
- Neon order_basis:CHAIN_MISLINKED — treasurestory_julia_03 L145~150: 율리아: 영혼의 선율에 아름다운 색을 더할 수는 있었으나, 제 목적은 그것을 완성하는 것이기에. / 율리아: 그때까지 잘 부탁드립니다. / [CHOICE_START] /   [OPTION TEXT="그래. 잘 부탁해."] /   [OPTION_END] / [CHOICE_END]
- Neon order_basis:CHAIN_MISLINKED — treasurestory_julia_04 L55~59: 율리아: 이런 저라도 오늘 마에스트로와 함께하며, / 율리아: 당신에게만큼은 저의 음악이 닿기를 간절히 소망하게 되었습니다. / 율리아: 그래서 부탁드립니다. / 율리아: 이 노트가 완성된다면, 마에스트로가 받아주시길 바랍니다. / 율리아: 제 이야기가 당신에게 닿아, 기억될 수 있다는 증거로서요.

### DI3__010__028 (A6_0286)

- 원 rationale: 상태: 메이드 카페에서 코코아가 지휘관을 주인이라 부르고, 가게에는 주인님과 메이드뿐이라 손님은 없다는 지휘관의 말을 받아 자신은 주인을 손님이라고 생각한 적이 없다고 말한다 / 선후·근거: 연표 번호가 없는 treasurestory_julia_03(L98, L105-L113)에서 코코아가 지휘관을 주인으로 대한다고 밝힌 말이다. 가게가 방문객 모두에게 쓰는 접객 호칭은 주인님(L87)이고, 코코아의 주인은 가게 밖에서도 지휘관을 가리켜 쓰는 말이다(blabla_cocoa_001에서 주인으로 지목해 성립한 DI3__010__005·DI3__010__007). L113은 지휘관을 손님으로 여긴 적이 없다는 코코아 자신의 인식이라 배역 대사가 아닌 canon으로 둔다. 주종 관계가 성립한 blabla_cocoa_001의 기록과 작중 선후를 정할 근거가 없어 잇지 않고 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — treasurestory_julia_03 L86~87: 율리아: 본디 카페라는 것은 손님에게 커피 한 잔을 대접하는 곳. / 율리아: 하지만, 이곳을 방문하는 분들은 모두 주인님입니다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — treasurestory_julia_03 L113~113: 코코아: 마자! 코코아는 주인을 손님이라고 생각한 적 업써!
- Neon record_whole:EVIDENCE_NOT_SUPPORT — treasurestory_julia_03 L115~115:   [OPTION TEXT="그러니까 율리아도 손님이 아니라 아가씨인 거지."]

### DI3__019__009 (A6_0299)

- 원 rationale: 상태: 팬텀이 우리 모두 복숭아나무 아래에서 한 번 정의 괴도단은 영원한 정의 괴도단이라고 약속하지 않았냐고 주장한다 / 선후·근거: go_ninja_thief_08에서 발화 시점 이전의 약속을 주장하나 실제 성립 장면이나 시점 표현이 없으며, 같은 장면에서 곧바로 부정되는 주장 사슬의 시작이므로 initial로 둔다

### DI3__018__043 (A6_0303)

- 원 rationale: 상태: 팬텀이 미란다를 자신의 괴도단 동료이자 자신과 함께 괴도단으로 활동하고 있는 이라고 지목한다 / 선후·근거: persona_on_frontline_09 L72-L73과 treasurestory_phantom_01 L57, L63-L64에서 팬텀 한 사람이 거듭 밝힌 동료 지목이라 팬텀 쪽 한 방향으로 두며 다른 이야기와의 선후 근거가 없어 독립으로 둔다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — treasurestory_phantom_01 L57~57: 팬텀: 사실 우리 괴도단을 의심하고 있기 때문이오.

### DI3__003__047 (A6_0314)

- 원 rationale: 상태: 지상에 있는 것이 조금 겁난다는 지휘관의 말에 라플라스가 자신은 아직 멀었다며 존재하는 것만으로도 버드 보이에게 안심을 시켜줘야 한다고 말한다 / 선후·근거: treasurestory_laplace_03 L46 선택지의 한 갈래(L47-L55)에서만 나오는 대사이므로 독립 갈래 기록으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — treasurestory_laplace_03 L55~55: 라플라스: 버드 보이. 난 존재하는 것만으로도 네게 안심을 시켜줘야 한다.
- Neon context_scope:WRONG_CONTEXT_SCOPE — treasurestory_laplace_03 L66~66: 라플라스: 난 존재하는 것만으로도 네게 안심을 시켜줘야 한다.

### DI3__020__070 (A6_0322)

- 원 rationale: 상태: 지휘관이 플로라를 처음 봤을 때는 조금 신비롭게 느껴졌고 어딘가 쉽게 닿을 수 없는 사람처럼 보였다고 돌아본다 / 선후·근거: treasurestory_flora_02 L148-L153에서 처음 봤을 때라고 시점을 직접 가리킨 과거 첫인상이므로 장면 이전으로 두고 그 줄을 anchor로 적는다. 알아가며 달라진 지금의 인식(DI3__020__022)의 앞 상태다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — treasurestory_flora_02 L148~148: 플로라를 처음 봤을 땐, 조금 신비롭게 느껴졌어.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — treasurestory_flora_02 L153~153: 응, 어딘가 쉽게 닿을 수 없는 사람처럼 보였거든.

### DI3__020__071 (A6_0333)

- 원 rationale: 상태: 자신이 첫사랑인 거냐는 지휘관의 물음에 센티가 놀라며 아니라고, 자신이 어떻게 감히 반장님께 그러겠느냐고 부정한다 / 선후·근거: treasurestory_centi_05 L161-L166에서 바로 앞 물음에 답한 부정이다. 지휘관이 자신이 센티의 첫사랑이냐고 직접 물은 것은 이 물음(L162)이 처음이고, 앞 장면의 DI3__020__065는 설렘과 두근거림을 말했을 뿐 지휘관이 첫사랑이라고 밝힌 것이 아니어서 이 부정과 부딪히지 않으므로 앞 기록 없이 둔다. 바로 뒤 DI3__020__066이 이 부정을 뒤집는다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — treasurestory_centi_05 L166~169: 센티: 아, 아님다! 제가 어떻게 감히 반장님께···. / 센티: 아니··· 아닌 건 아닌데···. / 센티: 첫사랑이 뭔지도 모르던 선머슴 같은 여자가 갑자기 그런 말을 하면···. / 센티: 반장님께서 곤란해질 수도 있지 않슴까···.

### DI3__024__003 (A6_0338)

- 원 rationale: 상태: 프림이 머스탱을 사장님이라 부르며, 머스탱이 카페 창업 비용으로 준 카드를 사용해 베개를 샀다고 확인한다 / 선후·근거: treasurestory_frima_04 L31~L40에서 장면 이전에 창업 비용 카드를 받아 사용한 일을 말하며 성립 시점이 특정되지 않아 standalone으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — treasurestory_frima_04 L34~35: 프림: 카페. 창업. 비용. 사용. / 프림: 사장님. 카드. 굿.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — treasurestory_frima_04 L37~37: 카페 창업 비용으로 준 머스탱 카드로 샀다고?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — treasurestory_frima_04 L40~40: 프림: 정답.

### DI3__020__016 (A6_0350)

- 원 rationale: 상태: 플로라가 꽃말이 당신은 매력적입니다인 라넌큘러스가 지휘관(꽃님)과 잘 어울린다며 꽃님은 자신이 본 사람 중에 가장 많은 매력을 가지고 있다고 호감을 밝힌다 / 선후·근거: DI3__020__004에서 정한 호칭 꽃님을 쓰는 개인 메신저 대화로 DI3__020__008 뒤로 호감 표현이 이어진다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — blabla_flora_002 L88~88: 무엇보다도 라넌큘러스의 꽃말이 꽃님과 잘어울려서요✿
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — blabla_flora_001 L4~4: 꽃님 안녕하세요✿
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — blabla_flora_001 L10~10: 플로라라고 합니다✿
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — flora_04 L138~139: 플로라: 꽃님에게는 정원을 언제나 열어둘게요. / 플로라: 아이들을 만나고 싶을 때, 언제든 와서 보고 가세요.

### DI3__020__015 (A6_0355)

- 원 rationale: 상태: 플로라가 꽃들은 지휘관(꽃님)을 아주 좋아한다며 자신이 느끼는 것처럼 좋은 향기와 다정함에 이끌리는 것이라고 호감을 밝힌다 / 선후·근거: DI3__020__004에서 정한 호칭 꽃님을 쓰는 장면으로 DI3__020__008 뒤로 플로라의 호감 표현이 이어진다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — flower_park_02 L100~101: 플로라: 꽃들은 꽃님을 아주 좋아한답니다. / 플로라: 제가 느끼는것 처럼, 좋은 향기와 다정함에 이끌리는 것이겠죠.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — flora_04 L138~139: 플로라: 꽃님에게는 정원을 언제나 열어둘게요. / 플로라: 아이들을 만나고 싶을 때, 언제든 와서 보고 가세요.

### DI3__018__035 (A6_0376)

- 원 rationale: 상태: 팬텀이 급한 마음에 의심했다며 퀀시에게 그 자리에서 직접 사과한다 / 선후·근거: treasurestory_phantom_04 L68-L70에서 DI3__018__032의 의심 상태에서 벗어나 직접 사과를 수행한다
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — treasurestory_phantom_04 L67~70: 퀀시: 같은 단원에 대한 신뢰가 너무 없는 것 아냐~? 위대하신 괴도 팬텀님? / 팬텀: ··· ···. / 팬텀: 미안하오. / 팬텀: 급한 마음에 그만···.

### DR5__001__012 (A6_0394)

- 원 rationale: 상태: AFX를 탔던 그날의 회상 장면에서 남자 아이가 디젤을 누나라 부르며 함께 AFX를 타고 대화를 나누며, 이어지는 디젤의 말에서 그날 열차에 함께 탄 상대가 동생임이 확인돼 남매 관계가 드러난다 / 선후·근거: treasurestory_diesel_05에서 회상 표지 없이 과거로 넘어가는 첫 줄(L136)을 기준 시점으로 삼은 회상 장면(L136-L142)과 전후 대사(L82-L84, L158-L162)로 확인되며, 다른 기록과 선후를 잇지 않아 standalone으로 둔다
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — treasurestory_diesel_05 L136~137: 남자 아이: 누나! 출발한다~! / 디젤: 후후, 그렇게 좋아?
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — treasurestory_diesel_05 L160~161: 디젤: 열차에서 내리면, 동생이 배고파할 것 같았거든요. / 디젤: 그래서 동생 하나··· 저 하나···.

### DI3__012__004 (A6_0417)

- 원 rationale: 상태: 로산나가 더 이상 지휘관의 편의를 봐주면서 움직이지 않겠다는 조건을 걸어 동행을 허락하고 지휘관이 알겠다고 수락해 동행이 성립하며, 지휘관실에 박힌 총알들을 묻는 카운터스에게 지휘관이 로산나와 당분간 함께 다니기로 했다고 전한다 / 선후·근거: 앞 기록 DI3__012__001·DI3__012__002의 귀가·연루 차단 태도와 DI3__012__003의 동행 주장 뒤 queen's_order_06에서 상호 합의로 동행이 성립하고, blabla_counters_014는 queen's_order_02 지휘관실 총격전 이후 성립한 동행을 다시 전하는 메모다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — queen's_order_02 L119~126: 로산나: 엎드려!! / 몸을 숙였다! / 투두두두두두두-!! / 탕-! 탕-! / ???: 크윽···! / 로산나가 쏜 총알이 적들의 어깨를 꿰뚫었다! / 로산나: 가자! / 로산나의 손에 이끌려 지휘관실 바깥으로 뛰어나갔다.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — queen's_order_06 L61~63: 로산나: 하아··· 그래, 마음대로 해. / 로산나: 하지만 더 이상 미스터의 편의를 봐주면서 움직이진 않을 거야. / 로산나: 그건 명심해 둬.

### CI3__010__004 (A6_0428)

- 원 rationale: 질문: 팬텀이 편지에서 사라졌다고 알린 소중한 물건은 왜 사라졌으며 어디에 있나 / 답: 누군가 훔쳐 간 것이 아니라 팬텀 자신이 더 소중히 보관하려고 작업실의 소설책 [괴도 P군의 가면] 안에 끼워 두고 잊어버린 상태였다(treasurestory_phantom_05 L185-L193) / 근거: 편지에서 사라졌다고 알린 소중한 물건(첫 괴도 가면)이 팬텀의 도서관 작업실 책 속에서 그대로 발견되며 팬텀이 끼워 뒀던 일을 기억해 낸다.
- Neon record_whole:NOT_A_REVEAL — treasurestory_phantom_01 L6~6: 평소보다 맞춤법 파괴가 심한 것 같은데.
- Neon record_whole:NOT_A_REVEAL — treasurestory_phantom_01 L13~14: 팬텀: 그대, 내가 왔소. / 팬텀: 예고장은 받았소?
- Neon record_whole:NOT_A_REVEAL — treasurestory_phantom_05 L190~193: 낡은 가면이었다. / 팬텀: 아···. / 팬텀: 이제야 기억났소. / 팬텀: 더 소중히 보관하고 싶어서, 이 책에 끼워뒀었지.

### DI3__016__086 (A6_0442)

- 원 rationale: 상태: 폴리가 오늘 파업이라며 경찰서를 잘 지키라는 말을 남기고 실제로 경찰서를 떠나 근무지를 잠시 비운다 / 선후·근거: 같은 00장면 앞선 DI3__016__085 직후 경찰서를 떠나는 실행이 확인되며 이어진 01장면에서 미란다와 키리가 폴리가 그만둔다고 말하지는 않았으나 오늘 파업한다며 경찰서를 나간 경위를 전한다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — treasurestory_poli_00 L84~84: 폴리는 그 말을 마지막으로, 경찰서를 떠났다.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — treasurestory_poli_01 L34~35: 키리: 그만둔다고 말하지는 않으셨지만. / 키리: 오늘 파업한다고 하셨어요.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — treasurestory_poli_02 L11~12: 폴리: 으으음, 화가 난 건 아니고용. / 폴리: 그냥 혼자 있고 싶어서 그랬어영.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — treasurestory_poli_02 L60~60: 폴리: 넹, 이미 다 끝내놨졍.

### CI3__006__005 (A6_0450)

- 원 rationale: 질문: 평소 종이컵만 쓰던 밀크가 자연스럽게 주방에서 양손에 들고 와 지휘관에게 건넨 머그잔에 감춰진 사정은 무엇인가 / 답: 밀크가 지휘관에게 선물하려고 준비했다가 안 주려던 것을 용기 내어 커피를 담아 건넨 선물 머그잔(treasurestory_milk_05 L42-L48) / 근거: 밀크가 다시 양손에 머그잔을 들고 오자 지휘관이 앞서 보고 잊고 있던 것을 떠올리며 이 컵이 선물임을 짚어낸다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — treasurestory_milk_02 L2~2: 다음날. 지휘관실.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — treasurestory_milk_02 L10~11: 밀크는 자연스럽게 주방으로 향했다가, / 양손에 들고 온 머그잔 중 하나를 건네주고는, 책상에 걸터 앉았다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — treasurestory_milk_05 L2~2: 영업이 끝난 카페로 돌아온 밀크와 나는 의자에 털썩 주저앉았다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — treasurestory_milk_05 L31~32: 의자에서 몸을 일으킨 밀크는 주방으로 향했다. / 달그락거리는 소리가 잠시 이어지고, 밀크가 양손에 머그잔을 들고 돌아왔다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — treasurestory_milk_05 L45~45: 밀크: 커, 컵이 왜? 혹시 마음에 안 들어?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — treasurestory_milk_05 L48~48: 선물인 거지? 고마워.

### DI3__004__017 (A6_0451)

- 원 rationale: 상태: 라플라스가 정의에 어긋난 길을 가지 말라며 슈엔을 악당으로 생각하고 싶지 않다고 말하자, 슈엔이 자신을 비난했다며 격분해 라플라스에게 잔을 집어던지고 나가라고 소리친다 / 선후·근거: 몇 시간 전 회상인 main_18_15 안에서 앞 기록 DI3__004__010 직후 갈등 행동으로 전환된다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — project_matis_26 L262~264: 슈엔: 그래··· 라플라스. 네가 있었어. / 슈엔: 세상에서 유일하게··· 내 부름에 응답해준···. / 슈엔: 나의 히어로···!
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_18_15 L51~51: 몇 시간 전.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_18_15 L79~81: 슈엔이 라플라스에게 잔을 집어던졌다. / 쨍그랑-! / 슈엔: 악당이라니··· 악당이라니!! 어떻게 네가 날 비난해!

### DI3__001__034 (A6_0459)

- 원 rationale: 상태: 리안이 사장님 지시사항으로 정원을 앞으로도 계속 유지하기로 했다는 결정과 두 번 다시 허락 없이 이런 일을 벌이면 가만두지 않겠다는 경고를 전달하여 사장의 지휘·결정이 실제로 행사된다. 사장님=슈엔은 앞 기록 DI3__001__032·DI3__001__033과의 장면 결합에 기대므로 가능성으로 둔다 / 선후·근거: 같은 장면 앞 기록 DI3__001__033(L107-L109) 확인 뒤 L113-L120에서 지시 내용이 실제로 전달된다
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — secret_garden_11 L80~81: 리안: 제가 정원에 온 이유는 슈엔 사장님의 지시사항 때문입니다. / 리안: 정원을 당장 없애라는 지시요.
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — secret_garden_13 L107~109: 리안: 사장님 지시사항이 있어서 잠깐 들렀습니다. / 플로라: 로벨리아 님의 지시사항이요? / 리안: 예.
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — secret_garden_13 L120~120: 리안: 하지만 두 번 다시 자신의 허락 없이 이딴 일을 벌이면 가만두지 않겠다고 전하라고 하더군요.

### DI3__012__057 (A6_0463)

- 원 rationale: 상태: 로산나가 그동안 지휘관실에 신세 진 적이 많아 이제 갚을 때가 됐다 싶어 단순한 호의로 지휘관을 저택에 불러들였다고 밝힌다 / 선후·근거: treasurestory_rosanna_01 아침 식사 자리에서 그동안 지휘관실에 진 신세에 보답하려는 현재 호의를 밝히며 앞선 기록과의 직접 전환 사슬 없이 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_rosanna_01 L23~24: 로산나: 부담 갖지 말고 마음껏 들어. / 로산나: 그동안 신세 진 것에 대한 보답이니까.
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_rosanna_01 L32~33: 로산나: 역시 내 남자라면 이 정돈 거뜬해야지. / 로산나: 미스터도 그렇게 생각하지 않아?
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_rosanna_01 L114~116: 로산나: 첫 번째는 단순한 호의. / 로산나: 왜, 그동안 내가 지휘관실에 신세 진 적이 많잖아? / 로산나: 그걸 이제 갚을 때가 됐다- 싶었던 거지.

### DI3__015__046 (A6_0474)

- 원 rationale: 상태: 지휘관이 밀크 앞에서 슈가를 파트너라고 지칭하고, 소중한 파트너니까냐는 슈가의 물음에 소중한 파트너니까라고 확인한다 / 선후·근거: treasurestory_sugar_03·05에서 지휘관이 서로의 파트너 관계를 거듭 확인한 진술로 한쪽의 구출 다짐(DI3__015__045)과 나누어 standalone으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_sugar_03 L33~33: ···그래도 그냥 둘 수는 없어.
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_sugar_03 L37~37: [파트너]니까.
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_sugar_05 L102~102: 다음에 또 비밀 작전 있으면 이번보다 먼저 구해줄게.
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_sugar_05 L105~105: 슈가: ···소중한 파트너니까?
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_sugar_05 L107~107: 소중한 파트너니까.

### DI3__010__023 (A6_0478)

- 원 rationale: 상태: 리타는 휴가 옷을 챙겨 준 센티와 자신이 옳다고 지지해 준 센티에게 고마움을 표하고, 힘들어하는 후배 센티를 손 놓고 있는 건 선배의 도리가 아니라며 도와주겠다고 밝힐 뿐 아니라 센티는 거짓말할 아이가 아니라며 신뢰를 드러낸다 / 선후·근거: for_rest_02, liter_02, treasurestory_centi_03, blabla_mightytools_001에서 리타가 직접 센티에 대한 감사와 조력 의지·신뢰를 일관되게 말하며 이야기 사이 작중 선후 근거가 없어 독립 기록으로 둔다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — treasurestory_centi_05 L86~87: 리타: 그 의뢰를 맡긴 의뢰자는···. / 리타: 사실 이 몸이니까 말이야.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — for_rest_02 L41~41: 리타: 그래도 휴가라고 이렇게 옷까지 챙겨줘서 고맙구나.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — liter_02 L138~139: 센티: 저는 리타 선배가 옳다고 생각함다! / 리타: 그래. 고맙구나.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — blabla_mightytools_001 L106~106: 센티는 거짓말할 아이능 아닌에

### DI3__020__053 (A6_0484)

- 원 rationale: 상태: 센티가 사실 이제 반장님(지휘관)과 자신이 한 몸 같기도 하다고 두 사람의 호흡을 표현하며, 뒤의 회상 장면에서도 같은 대사를 그대로 떠올린다 / 선후·근거: centi_04에서 센티가 두 사람의 호흡을 한 몸 같다고 표현한 첫 진술이며, 이를 그대로 재현한 회상 메모 treasurestory_centi_01__rln_003을 함께 묶는다
- Neon record_whole:SAME_STATE_SPLIT — centi_04 L128~129: 센티: 그건 저도 그렇슴다! / 센티: 사실 이제 반장님과 저는 한 몸 같기도 함다!
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_centi_01 L69~70: 센티: 그건 저도 그렇슴다! / 센티: 사실 이제 반장님과 저는 한 몸 같기도 함다!

### DI3__018__033 (A6_0489)

- 원 rationale: 상태: 퀀시가 자신과 팬텀을 같은 괴도단 단원으로 묶어 말한다 / 선후·근거: treasurestory_phantom_04 L67, L78-L82에서 퀀시가 같은 단원 및 우리라고 지칭하며 다른 이야기와의 선후 근거가 없어 독립으로 둔다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — treasurestory_phantom_04 L67~67: 퀀시: 같은 단원에 대한 신뢰가 너무 없는 것 아냐~? 위대하신 괴도 팬텀님?
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — treasurestory_phantom_04 L71~71: 퀀시: 에이~ 농담인데 너무 다큐로 받네.
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_phantom_04 L71~74: 퀀시: 에이~ 농담인데 너무 다큐로 받네. / 퀀시: 도움이 필요하면 말해 줘. / 퀀시: 탈옥왕이라는 수식어가 괜히 붙은 게 아니니까. / 퀀시: 범인의 집까지 단번에 가는 루트를 뚫어줄게!
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_phantom_04 L78~82: 팬텀: 실은, 내 가면을 훔쳐 갈 만한 사람은 정의 괴도 단원들밖에 없을 것이라 생각하고. / 팬텀: 모두를 의심하면서 다녔소. / 팬텀: 그런데, 다들 범인이 아니었고. / 팬텀: 하나같이 입을 모아 나를 도와준다고 하더군. / 퀀시: 키킥! 우리가 그걸 훔쳤을 리가 없잖아~

### DI3__024__024 (A6_0490)

- 원 rationale: 상태: 묶인 손으로 앉아 있던 이상한 악당이 슈가를 '위대한 스승 슈가 님'이라 부르며 선발대로 모시고 먼저 올라왔다가 참변이 아니라 가르침을 받았다고 말한다 / 선후·근거: treasurestory_sugar_04 L46~L47·L57~L60에서 장면 이전에 겪은 일을 스승의 가르침으로 말하며 성립 시점이 특정되지 않아 standalone으로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — treasurestory_sugar_04 L46~47: 폐허에 걸터앉아 우리에게 말을 건 남자는. / 묶인 손으로 돌멩이를 들고, 마치 커피를 마시듯 입가에 기울이고 있다.
- Neon relation_type:WRONG_RELATION_TYPE — treasurestory_sugar_04 L57~60: 이상한 악당: 우리는 선발대였다네. / 이상한 악당: 위대한 스승 슈가 님을 모시고 먼저 올라왔다가. / 이상한 악당: 참변··· 아, 아니. / 이상한 악당: 가르침을 받았지.
- Neon relation_type:WRONG_RELATION_TYPE — treasurestory_sugar_04 L62~63: 이상한 악당: 뒤따라 올라온 우리 본대와 교전··· 아니. / 이상한 악당: 가르침을 내리시는 중이라네.

### DI3__012__066 (A6_0495)

- 원 rationale: 상태: 본인이 미끼와 제압을 동시에 하겠다니 그런 깡이 어디서 나오냐는 로산나의 말에 지휘관이 자신이 로산나의 남자이기 때문이라고 답한다 / 선후·근거: 앞 기록 DI3__012__062에 이어 대관식 이후인 treasurestory_rosanna_05 초반에서 스스로를 로산나의 남자라 칭하는 태도가 이어진다

### DI3__001__043 (A6_0499)

- 원 rationale: 상태: 맥스웰이 인간 책임 연구원으로 함께했던 [프로젝트, 메티스] 실험을 라플라스가 유일하게 끝까지 견뎌내고 프로토타입이자 첫 번째 성공작인 최초의 메티스가 되었으며, 드레이크도 없던 시절 메티스 초기 중의 초기 멤버였다고 회고한다 / 선후·근거: '드레이크도 없던 시절'과 '인간이었을 때의 나도 그 프로젝트에 함께 했었거든'·'최초의 메티스가 되었지'라는 원문 시점 표현으로 드레이크 합류 이전의 초기 메티스 소속을 같은 화자가 되풀이 회고하므로 한 기록으로 묶는다
- Neon anchor:ANCHOR_INVALID — project_matis_00 L42~42: 맥스웰: 드레이크도 없던 시절의, 완전 메티스 초기 중의 초기 멤버잖아?
- Neon anchor:ANCHOR_INVALID — project_matis_24 L70~70: 프로젝트 메티스가 성공을 알리는 순간이었다.
- Neon anchor:ANCHOR_INVALID — project_matis_25 L11~18: 슈엔: 다시 한 번 모두에게 소개할게! / 슈엔: 우리 미실리스 인더스트리의 첫 번째 히어로 니케! / 슈엔: 라플라스를! / 라플라스: 히어로~ 등장! / 환호 속에서 라플라스가 무대 위로 멋지게 착지했다. / 라플라스: 방주의 시민들이여, 만나서 반갑다! 라플라스라고 한다! / 라플라스: 모두에게 다시 니케가 히어로라고 불릴 수 있도록! / 라플라스: 앞으로 방주는 우리 메티스가, 최강의 히어로인 내가 반드시 지켜내겠다!

### DI3__023__033 (A6_0521)

- 원 rationale: 상태: 드레이크가 테러파이를 현존하는 모든 애니메이션 빌런 캐릭터 중 제일 극악무도하며 최고의 빌런 드레이크를 있게 해 준 캐릭터라고 치켜세운다 / 선후·근거: treasurestory_drake_01에서 애니메이션 빌런 캐릭터임이 직접 드러나므로 장면 결합이 필요한 DI3__023__032와 확신도를 구분해 유력한 해석·standalone으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_drake_00 L19~20: 드레이크: 오늘은 네놈이 했던 악행을 따라 해야겠다! / 드레이크: 그게 내가 빌런이 되고 싶었던 이유기도 하니까.
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_drake_01 L61~64: 드레이크: 이건 평범한 빌런 캐릭터 피규어가 아니다. / 드레이크: 현존하는 모든 애니메이션 빌런 캐릭터 중에. / 드레이크: 제일 극악무도한 빌런 캐릭터지. / 드레이크: 마치 나처럼.
- Neon record_whole:SAME_STATE_SPLIT — treasurestory_drake_01 L69~69: 드레이크: 어떻게 보면 최고의 빌런 드레이크를 있게 해준 캐릭터다!

### DI3__003__054 (A6_0548)

- 원 rationale: 상태: 라플라스를 뭐라고 생각하느냐는 맥스웰의 물음에 지휘관이 성능 좋은 니케라고 답해 역량을 긍정 평가한다 / 선후·근거: hightech_toy_13 L85 선택지의 한 갈래(L89-L91)에서만 나오는 평가 진술이므로 독립 갈래 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — hightech_toy_13 L84~84: 맥스웰: 베이비는 라플라스가 뭐라고 생각해?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — hightech_toy_13 L89~90:   [OPTION TEXT="성능 좋은 니케."] /     맥스웰: 알면서 이러는 거였어?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — hightech_toy_13 L96~96: 맥스웰: 지휘관이 돼서 그렇게 정이 많으면 어떻게 해.

### DI3__018__034 (A6_0561)

- 원 rationale: 상태: 퀀시가 자신은 그런 가면을 훔치지 않고 가면에 대해 오늘 처음 듣는다며 부인하고 팬텀에게 신뢰가 너무 없는 것 아니냐고 반박한다 / 선후·근거: treasurestory_phantom_04 L46-L47, L66-L67에서 DI3__018__032의 가면 절도 의심에 바로 맞서 부인하고 따진다
- Neon subject:DIRECTION_REVERSED — treasurestory_phantom_04 L39~39: 팬텀: 역시, 퀀시! 그대가 나의 괴도 가면을 가져간 것이오?!
- Neon subject:DIRECTION_REVERSED — treasurestory_phantom_04 L46~47: 퀀시: 응, 맞긴 한데. / 퀀시: 나는 그런 건 안 훔쳐.
- Neon subject:DIRECTION_REVERSED — treasurestory_phantom_04 L66~67: 퀀시: 그리고~ 난 그 가면에 대해 오늘 처음 얘기 듣는 건데, 어디에 있는 줄 알고 그걸 훔쳐. / 퀀시: 같은 단원에 대한 신뢰가 너무 없는 것 아냐~? 위대하신 괴도 팬텀님?
- Neon subject:DIRECTION_REVERSED — treasurestory_phantom_04 L71~71: 퀀시: 에이~ 농담인데 너무 다큐로 받네.
- Neon target:DIRECTION_REVERSED — treasurestory_phantom_04 L39~39: 팬텀: 역시, 퀀시! 그대가 나의 괴도 가면을 가져간 것이오?!
- Neon target:DIRECTION_REVERSED — treasurestory_phantom_04 L46~47: 퀀시: 응, 맞긴 한데. / 퀀시: 나는 그런 건 안 훔쳐.
- Neon target:DIRECTION_REVERSED — treasurestory_phantom_04 L66~67: 퀀시: 그리고~ 난 그 가면에 대해 오늘 처음 얘기 듣는 건데, 어디에 있는 줄 알고 그걸 훔쳐. / 퀀시: 같은 단원에 대한 신뢰가 너무 없는 것 아냐~? 위대하신 괴도 팬텀님?
- Neon target:DIRECTION_REVERSED — treasurestory_phantom_04 L71~71: 퀀시: 에이~ 농담인데 너무 다큐로 받네.

### DI3__018__028 (A6_0569)

- 원 rationale: 상태: 팬텀이 퀀시를 자신의 괴도단 동료이자 자신과 함께 괴도단으로 활동하고 있는 이라고 지목한다 / 선후·근거: persona_on_frontline_09 L72-L73과 treasurestory_phantom_01 L57, L63-L64에서 팬텀 한 사람이 거듭 밝힌 동료 지목이라 팬텀 쪽 한 방향으로 두며 다른 이야기와의 선후 근거가 없어 독립으로 둔다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — treasurestory_phantom_01 L57~57: 팬텀: 사실 우리 괴도단을 의심하고 있기 때문이오.

