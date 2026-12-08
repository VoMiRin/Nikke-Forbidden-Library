# Pass 3 회차군 2 감사 비교 (2026-12-08)

- 감사 카드 972장, 갈림 207건
- confirmed_high: 127장 중 갈림 20
- rejudge: 614장 중 갈림 122
- fix_A: 92장 중 갈림 15
- retract: 123장 중 갈림 45
- confirmed_low: 16장 중 갈림 5
- 같은 수정(A)·같은 철회 표본 불일치율 27.9% (층마다 문턱 20%)
- 확신도: 같음 571, 한 단계 차이 97(최종 값 유지), 두 단계 1 | evidence_tier 다름 202

| 카드 | 기록 | 층 | 갈림 | 최종 | Neon | GPT 1 / 2 | 재판정 |
|---|---|---|---|---|---|---|---|
| A2_0009 | D1__077__024 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A2_0020 | D1__136__126 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / CONFIRMED | CONFIRMED |
| A2_0024 | D1__131__069 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT | CONFIRMED |
| A2_0026 | D1__110__073 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | CONFIRMED / CONFIRMED | - |
| A2_0030 | D1__128__016 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / CONFIRMED | CONFIRMED |
| A2_0044 | D1__051__016 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE order_basis:FALSE_CHANGE rationale:RATIONALE_OVERREACH / NEEDS_FIX progression:FALSE_CHANGE rationale:RATIONALE_OVERREACH bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT | NEEDS_FIX progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE order_basis:FALSE_CHANGE rationale:RATIONALE_OVERREACH |
| A2_0050 | D1__081__007 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) supporting_evidence:PAST_AS_PRESENT | NEEDS_FIX rationale:RATIONALE_OVERREACH / CONFIRMED | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A2_0051 | D1__129__061 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX anchor:ANCHOR_INVALID / CONFIRMED | NEEDS_FIX anchor:ANCHOR_INVALID |
| A2_0052 | D1__117__069 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A2_0053 | D1__128__040 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT progression:FALSE_CHANGE / RETRACT record_whole:EVIDENCE_NOT_SUPPORT progression:FALSE_CHANGE | - |
| A2_0055 | D1__116__033 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT progression:FALSE_CHANGE | NEEDS_FIX progression:FALSE_CHANGE rationale:RATIONALE_OVERREACH / CONFIRMED | CONFIRMED |
| A2_0056 | D1__096__022 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT claimants:SAME_STATE_SPLIT | CONFIRMED |
| A2_0061 | D1__090__011 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT progression:FALSE_CHANGE | NEEDS_FIX rationale:RATIONALE_OVERREACH / CONFIRMED | CONFIRMED |
| A2_0070 | D1__128__035 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT | CONFIRMED |
| A2_0074 | D1__083__007 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT target:WRONG_TARGET claimants:WRONG_CLAIMANT record_whole:QUOTE_CONTEXT_DISTORTED | CONFIRMED / CONFIRMED | - |
| A2_0075 | D1__111__016 | confirmed_high | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED / CONFIRMED | - |
| A2_0087 | DR1__014__030 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH progression:EVIDENCE_NOT_SUPPORT prev_link_ids:EVIDENCE_NOT_SUPPORT order_basis:ORDER_BASIS_UNSUPPORTED confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH |
| A2_0088 | D1__118__029 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED | CONFIRMED / RETRACT progression:SAME_STATE_SPLIT | CONFIRMED |
| A2_0102 | D1__122__043 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX prev_link_ids:ROLEPLAY_LINKED_TO_CANON progression:ROLEPLAY_LINKED_TO_CANON order_basis:ROLEPLAY_LINKED_TO_CANON / NEEDS_FIX prev_link_ids:ROLEPLAY_LINKED_TO_CANON progression:ROLEPLAY_LINKED_TO_CANON order_basis:ROLEPLAY_LINKED_TO_CANON | NEEDS_FIX prev_link_ids:ROLEPLAY_LINKED_TO_CANON progression:ROLEPLAY_LINKED_TO_CANON order_basis:ROLEPLAY_LINKED_TO_CANON |
| A2_0105 | D1__080__018 | rejudge | neon_retract | NEEDS_FIX(판단 보류, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED supporting_evidence:EVIDENCE_NOT_SUPPORT confidence:CONFIDENCE_TOO_HIGH prev_link_ids:PREV_LINK_RETRACTED progression:FALSE_CHANGE order_basis:PREV_LINK_RETRACTED / NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED supporting_evidence:EVIDENCE_NOT_SUPPORT confidence:CONFIDENCE_TOO_HIGH prev_link_ids:PREV_LINK_RETRACTED progression:FALSE_CHANGE order_basis:PREV_LINK_RETRACTED | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED supporting_evidence:EVIDENCE_NOT_SUPPORT confidence:CONFIDENCE_TOO_HIGH prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED |
| A2_0114 | D1__085__132 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED |
| A2_0128 | DR1__011__003 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A2_0141 | DR1__013__068 | rejudge | neon_retract | CONFIRMED(가능성, carbon) | RETRACT record_whole:SAME_STATE_SPLIT supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED | CONFIRMED |
| A2_0143 | D1__098__029 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED |
| A2_0148 | D1__175__038 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) temporal_anchor:PAST_AS_PRESENT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / CONFIRMED | CONFIRMED |
| A2_0149 | D1__100__054 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT | CONFIRMED |
| A2_0155 | D1__101__056 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | RETRACT progression:SAME_STATE_SPLIT rationale:QUOTE_CONTEXT_DISTORTED / RETRACT progression:SAME_STATE_SPLIT | RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:QUOTE_CONTEXT_DISTORTED |
| A2_0160 | D1__107__001 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A2_0169 | D1__069__033 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(가능성) claimants:WRONG_CLAIMANT | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED progression:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH / NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED progression:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED progression:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH |
| A2_0175 | D1__128__032 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX prev_link_ids:EVIDENCE_NOT_SUPPORT / RETRACT progression:SAME_STATE_SPLIT | NEEDS_FIX prev_link_ids:EVIDENCE_NOT_SUPPORT |
| A2_0180 | D1__110__002 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A2_0192 | DI2__004__002 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED / CONFIRMED | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED |
| A2_0194 | DR1__013__003 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED |
| A2_0205 | D1__039__016 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT progression:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A2_0209 | DR1__019__063 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED / CONFIRMED | - |
| A2_0219 | D1__183__007 | confirmed_high | neon_undecided | CONFIRMED(가능성, gpt) | UNDECIDED subject:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A2_0226 | D1__073__048 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:PAST_AS_PRESENT | CONFIRMED / CONFIRMED | - |
| A2_0229 | DI2__005__024 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A2_0230 | D1__136__068 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A2_0236 | D1__087__024 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX claimants:WRONG_CLAIMANT / CONFIRMED | CONFIRMED |
| A2_0240 | D1__133__016 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED |
| A2_0241 | D1__059__008 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED |
| A2_0243 | D1__081__047 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED / CONFIRMED | CONFIRMED |
| A2_0244 | D1__130__055 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) temporal_anchor:PAST_AS_PRESENT | NEEDS_FIX anchor:ANCHOR_INVALID prev_link_ids:PREV_LINK_RETRACTED / NEEDS_FIX anchor:ANCHOR_INVALID prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED | NEEDS_FIX anchor:ANCHOR_INVALID prev_link_ids:PREV_LINK_RETRACTED |
| A2_0253 | D1__127__024 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A2_0257 | D1__039__029 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED |
| A2_0259 | D1__121__048 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | RETRACT record_whole:EVIDENCE_NOT_SUPPORT |
| A2_0262 | DR1__019__060 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A2_0266 | D1__049__063 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(가능성) progression:FALSE_CHANGE | CONFIRMED / CONFIRMED | - |
| A2_0276 | D1__039__019 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED |
| A2_0280 | D1__066__022 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX progression:FALSE_CHANGE / NEEDS_FIX progression:FALSE_CHANGE rationale:RATIONALE_OVERREACH | NEEDS_FIX progression:FALSE_CHANGE rationale:RATIONALE_OVERREACH |
| A2_0297 | D1__175__037 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(가능성) temporal_anchor:PAST_AS_PRESENT | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / CONFIRMED | CONFIRMED |
| A2_0303 | D1__095__021 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH / NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED progression:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH |
| A2_0306 | D1__076__053 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / CONFIRMED | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT |
| A2_0313 | D1__039__006 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT progression:SAME_STATE_SPLIT prev_link_ids:PREV_LINK_RETRACTED / RETRACT record_whole:SAME_STATE_SPLIT prev_link_ids:PREV_LINK_RETRACTED | - |
| A2_0314 | D1__084__006 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED |
| A2_0315 | D1__131__051 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT |
| A2_0324 | D1__109__033 | confirmed_high | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT context_scope:WRONG_CONTEXT_SCOPE | CONFIRMED / CONFIRMED | - |
| A2_0326 | D1__176__062 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT progression:SAME_STATE_SPLIT prev_link_ids:PREV_LINK_RETRACTED / RETRACT record_whole:SAME_STATE_SPLIT prev_link_ids:PREV_LINK_RETRACTED | - |
| A2_0327 | D1__135__010 | confirmed_high | neon_undecided | CONFIRMED(가능성, gpt) | UNDECIDED subject:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A2_0329 | D1__129__052 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG temporal_anchor:PAST_AS_PRESENT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG |
| A2_0332 | DI2__006__053 | rejudge | neon_fix | CONFIRMED(가능성, carbon) | NEEDS_FIX(가능성) claimants:WRONG_CLAIMANT | NEEDS_FIX target:WRONG_TARGET / NEEDS_FIX target:WRONG_TARGET | CONFIRMED |
| A2_0334 | DR1__021__069 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A2_0340 | D1__072__007 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / NEEDS_FIX rationale:RATIONALE_OVERREACH | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A2_0345 | D1__128__033 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX prev_link_ids:EVIDENCE_NOT_SUPPORT / NEEDS_FIX prev_link_ids:EVIDENCE_NOT_SUPPORT | NEEDS_FIX prev_link_ids:EVIDENCE_NOT_SUPPORT |
| A2_0350 | DR1__011__047 | rejudge | neon_retract | CONFIRMED(가능성, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED |
| A2_0359 | D1__065__003 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED |
| A2_0361 | D1__060__032 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED supporting_evidence:EVIDENCE_NOT_SUPPORT / NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED supporting_evidence:EVIDENCE_NOT_SUPPORT |
| A2_0362 | D1__085__002 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | NEEDS_FIX progression:EVIDENCE_NOT_SUPPORT / NEEDS_FIX progression:EVIDENCE_NOT_SUPPORT | NEEDS_FIX progression:EVIDENCE_NOT_SUPPORT |
| A2_0369 | D1__102__042 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / CONFIRMED | RETRACT record_whole:EVIDENCE_NOT_SUPPORT |
| A2_0371 | D1__094__017 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE rationale:RATIONALE_OVERREACH / CONFIRMED | CONFIRMED |
| A2_0372 | D1__079__058 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED |
| A2_0389 | D1__064__010 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID progression:FALSE_CHANGE / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED |
| A2_0396 | D1__103__036 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:WRONG_SUBJECT target:WRONG_TARGET / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED |
| A2_0397 | D1__139__006 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT bidirectional:BIDIRECTIONAL_WRONG | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED |
| A2_0422 | D1__099__009 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / CONFIRMED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG |
| A2_0428 | D1__085__120 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | CONFIRMED / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED |
| A2_0434 | D1__075__022 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT | CONFIRMED |
| A2_0444 | D1__064__045 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID | - |
| A2_0452 | D1__136__052 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(가능성) temporal_anchor:EVIDENCE_NOT_SUPPORT anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID |
| A2_0460 | D1__136__124 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | CONFIRMED / CONFIRMED | - |
| A2_0463 | D1__138__017 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED |
| A2_0473 | D1__110__061 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | CONFIRMED / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | CONFIRMED |
| A2_0475 | D1__139__001 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | - |
| A2_0482 | D1__100__025 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE order_basis:FALSE_CHANGE rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE order_basis:FALSE_CHANGE | NEEDS_FIX rationale:RATIONALE_OVERREACH progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE order_basis:FALSE_CHANGE |
| A2_0483 | D1__056__065 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / CONFIRMED | RETRACT record_whole:SAME_STATE_SPLIT |
| A2_0485 | D1__121__049 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | CONFIRMED / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT prev_link_ids:PREV_LINK_RETRACTED | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT |
| A2_0487 | DR1__008__041 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) claimants:WRONG_CLAIMANT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID |
| A2_0489 | D1__129__060 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG anchor:ANCHOR_INVALID / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG anchor:ANCHOR_INVALID |
| A2_0491 | D1__130__021 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | RETRACT progression:SAME_STATE_SPLIT / RETRACT progression:SAME_STATE_SPLIT | RETRACT record_whole:SAME_STATE_SPLIT |
| A2_0496 | D1__101__041 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | CONFIRMED / CONFIRMED | - |
| A2_0497 | D1__129__035 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED |
| A2_0498 | D1__117__079 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID supporting_evidence:SAME_STATE_SPLIT | undefined |
| A2_0505 | D1__081__027 | rejudge | neon_retract | CONFIRMED(가능성, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE order_basis:FALSE_CHANGE rationale:RATIONALE_OVERREACH / NEEDS_FIX progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE order_basis:ORDER_BASIS_UNSUPPORTED | CONFIRMED |
| A2_0506 | D1__047__018 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED | CONFIRMED / RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED |
| A2_0514 | DI2__004__016 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED |
| A2_0515 | D1__179__008 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) anchor:ANCHOR_INVALID | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT anchor:ANCHOR_INVALID | - |
| A2_0516 | D1__055__023 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT temporal_anchor:PAST_AS_PRESENT | CONFIRMED / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID progression:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH | CONFIRMED |
| A2_0517 | D1__084__040 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | RETRACT record_whole:SAME_STATE_SPLIT |
| A2_0520 | DR1__013__013 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(가능성) order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE |
| A2_0524 | D1__110__004 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | undefined |
| A2_0526 | D1__057__019 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(가능성) context_scope:WRONG_CONTEXT_SCOPE | CONFIRMED / CONFIRMED | - |
| A2_0530 | D1__077__023 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A2_0534 | D1__121__050 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | CONFIRMED / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT prev_link_ids:PREV_LINK_RETRACTED | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT |
| A2_0537 | D1__129__049 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(가능성) context_scope:WRONG_CONTEXT_SCOPE | CONFIRMED / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED |
| A2_0547 | D1__110__007 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A2_0551 | D1__063__026 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT claimants:WRONG_CLAIMANT record_whole:SAME_STATE_SPLIT | CONFIRMED / RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED |
| A2_0559 | D1__172__009 | rejudge | neon_fix | CONFIRMED(가능성, carbon) | NEEDS_FIX(가능성) bidirectional:BIDIRECTIONAL_WRONG | CONFIRMED / NEEDS_FIX rationale:PRIOR_KNOWLEDGE_AS_EVIDENCE confidence:CONFIDENCE_TOO_HIGH | CONFIRMED |
| A2_0561 | D1__172__039 | confirmed_high | neon_undecided | CONFIRMED(가능성, gpt) | UNDECIDED supporting_evidence:EVIDENCE_NOT_SUPPORT order_basis:ORDER_BASIS_UNSUPPORTED | CONFIRMED / CONFIRMED | - |
| A2_0562 | DR1__007__067 | rejudge | neon_fix | CONFIRMED(가능성, carbon) | NEEDS_FIX(가능성) bidirectional:BIDIRECTIONAL_WRONG | CONFIRMED / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | CONFIRMED |
| A2_0564 | D1__047__022 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED |
| A2_0565 | D1__128__028 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX prev_link_ids:EVIDENCE_NOT_SUPPORT supporting_evidence:SAME_STATE_SPLIT / NEEDS_FIX prev_link_ids:EVIDENCE_NOT_SUPPORT supporting_evidence:SAME_STATE_SPLIT | NEEDS_FIX prev_link_ids:EVIDENCE_NOT_SUPPORT supporting_evidence:SAME_STATE_SPLIT |
| A2_0570 | D1__061__031 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX rationale:RATIONALE_OVERREACH / CONFIRMED | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A2_0571 | D1__133__004 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | CONFIRMED / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | RETRACT record_whole:EVIDENCE_NOT_SUPPORT |
| A2_0573 | D1__088__012 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:WRONG_RELATION_TYPE / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A2_0579 | DR1__021__049 | rejudge | neon_fix | CONFIRMED(가능성, carbon) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / CONFIRMED | CONFIRMED |
| A2_0583 | D1__135__028 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(가능성) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT |
| A2_0588 | D1__085__100 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A2_0592 | D1__129__034 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / CONFIRMED | RETRACT record_whole:EVIDENCE_NOT_SUPPORT |
| A2_0594 | DR1__013__060 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A2_0604 | DR1__013__057 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | RETRACT record_whole:SAME_STATE_SPLIT |
| A2_0607 | D1__131__073 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT |
| A2_0608 | DR1__009__035 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED |
| A2_0610 | D1__133__006 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE order_basis:FALSE_CHANGE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE |
| A2_0612 | D1__061__023 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT progression:SAME_STATE_SPLIT | - |
| A2_0613 | D1__047__002 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED |
| A2_0619 | D1__119__049 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX progression:FALSE_CHANGE / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT progression:FALSE_CHANGE | NEEDS_FIX progression:FALSE_CHANGE |
| A2_0620 | D1__072__046 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | undefined |
| A2_0629 | D1__112__010 | confirmed_high | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED / CONFIRMED | - |
| A2_0631 | D1__110__006 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID |
| A2_0636 | D1__120__021 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / CONFIRMED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED |
| A2_0639 | D1__102__044 | retract | neon_holds | RETRACT(가능성, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:EVIDENCE_NOT_SUPPORT prev_link_ids:PREV_LINK_RETRACTED / RETRACT record_whole:WRONG_RELATION_TYPE prev_link_ids:PREV_LINK_RETRACTED | - |
| A2_0640 | D1__039__064 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE | NEEDS_FIX progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE / CONFIRMED | CONFIRMED |
| A2_0645 | D1__074__007 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / NEEDS_FIX rationale:RATIONALE_OVERREACH | RETRACT record_whole:EVIDENCE_NOT_SUPPORT |
| A2_0650 | D1__138__048 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED |
| A2_0657 | D1__080__021 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED |
| A2_0658 | D1__050__005 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED | CONFIRMED / CONFIRMED | - |
| A2_0659 | D1__127__043 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX supporting_evidence:EVIDENCE_NOT_SUPPORT rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX supporting_evidence:EVIDENCE_NOT_SUPPORT rationale:QUOTE_CONTEXT_DISTORTED |
| A2_0662 | D1__083__003 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A2_0670 | D1__041__040 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED | CONFIRMED / CONFIRMED | - |
| A2_0671 | D1__138__043 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | CONFIRMED |
| A2_0685 | D1__074__036 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG context_scope:WRONG_CONTEXT_SCOPE | RETRACT record_whole:SAME_STATE_SPLIT context_scope:WRONG_CONTEXT_SCOPE bidirectional:BIDIRECTIONAL_WRONG rationale:QUOTE_CONTEXT_DISTORTED / RETRACT record_whole:SAME_STATE_SPLIT context_scope:WRONG_CONTEXT_SCOPE bidirectional:BIDIRECTIONAL_WRONG | RETRACT record_whole:SAME_STATE_SPLIT |
| A2_0701 | D1__059__010 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(가능성) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX progression:FALSE_CHANGE rationale:RATIONALE_OVERREACH / CONFIRMED | CONFIRMED |
| A2_0704 | D1__171__006 | rejudge | neon_undecided | RETRACT(유력한 해석, carbon) | UNDECIDED supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX target:WRONG_TARGET supporting_evidence:EVIDENCE_NOT_SUPPORT progression:ORDER_BASIS_UNSUPPORTED / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | RETRACT record_whole:EVIDENCE_NOT_SUPPORT |
| A2_0705 | DI2__003__048 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT prev_link_ids:PREV_LINK_RETRACTED / RETRACT record_whole:EVIDENCE_NOT_SUPPORT prev_link_ids:PREV_LINK_RETRACTED | - |
| A2_0708 | D1__173__039 | rejudge | neon_retract | CONFIRMED(가능성, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX subject:WRONG_SUBJECT / CONFIRMED | CONFIRMED |
| A2_0709 | D1__135__048 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE temporal_anchor:PAST_AS_PRESENT progression:FALSE_CHANGE | RETRACT record_whole:EVIDENCE_NOT_SUPPORT progression:FALSE_CHANGE / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE order_basis:FALSE_CHANGE | RETRACT record_whole:EVIDENCE_NOT_SUPPORT progression:FALSE_CHANGE |
| A2_0712 | DR1__013__070 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED | CONFIRMED |
| A2_0716 | D1__069__031 | rejudge | neon_fix | NEEDS_FIX(가능성, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG confidence:CONFIDENCE_TOO_HIGH |
| A2_0718 | D1__109__038 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A2_0719 | D1__126__036 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A2_0725 | D1__116__021 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) temporal_anchor:PAST_AS_PRESENT | CONFIRMED / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | CONFIRMED |
| A2_0745 | D1__066__020 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED progression:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH / NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED progression:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH |
| A2_0757 | D1__085__122 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) claimants:WRONG_CLAIMANT | CONFIRMED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED | CONFIRMED |
| A2_0758 | D1__129__051 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | CONFIRMED / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT |
| A2_0760 | D1__049__062 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX progression:FALSE_CHANGE / NEEDS_FIX progression:FALSE_CHANGE rationale:RATIONALE_OVERREACH | NEEDS_FIX progression:FALSE_CHANGE rationale:RATIONALE_OVERREACH |
| A2_0762 | D1__130__053 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) anchor:ANCHOR_INVALID | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A2_0770 | D1__080__016 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH / RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH | - |
| A2_0778 | D1__085__082 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED |
| A2_0779 | D1__064__030 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(판단 보류) context_scope:WRONG_CONTEXT_SCOPE progression:FALSE_CHANGE | CONFIRMED / NEEDS_FIX progression:FALSE_CHANGE | CONFIRMED |
| A2_0783 | D1__138__023 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A2_0792 | D1__133__007 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | CONFIRMED |
| A2_0794 | D1__104__017 | confirmed_high | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A2_0803 | D1__047__025 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED |
| A2_0812 | D1__107__002 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX progression:EVIDENCE_NOT_SUPPORT / NEEDS_FIX progression:EVIDENCE_NOT_SUPPORT | CONFIRMED |
| A2_0817 | D1__110__051 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX rationale:RATIONALE_OVERREACH bidirectional:BIDIRECTIONAL_WRONG | undefined |
| A2_0818 | D1__094__031 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH |
| A2_0821 | D1__043__005 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED progression:FALSE_CHANGE | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A2_0830 | D1__085__104 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | CONFIRMED / RETRACT record_whole:SAME_STATE_SPLIT | RETRACT record_whole:SAME_STATE_SPLIT |
| A2_0835 | D1__079__040 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT temporal_anchor:PAST_AS_PRESENT | NEEDS_FIX anchor:ANCHOR_INVALID / CONFIRMED | NEEDS_FIX anchor:ANCHOR_INVALID |
| A2_0844 | DR1__018__004 | confirmed_high | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A2_0850 | D1__102__043 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:WRONG_RELATION_TYPE prev_link_ids:PREV_LINK_RETRACTED / RETRACT record_whole:WRONG_RELATION_TYPE | - |
| A2_0852 | D1__135__029 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID order_basis:ORDER_BASIS_UNSUPPORTED | CONFIRMED / NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH | CONFIRMED |
| A2_0855 | D1__049__052 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | CONFIRMED / NEEDS_FIX rationale:RATIONALE_OVERREACH | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A2_0861 | D1__171__007 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | NEEDS_FIX(가능성) order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX target:WRONG_TARGET supporting_evidence:EVIDENCE_NOT_SUPPORT order_basis:ORDER_BASIS_UNSUPPORTED confidence:CONFIDENCE_TOO_HIGH / RETRACT record_whole:EVIDENCE_NOT_SUPPORT prev_link_ids:PREV_LINK_RETRACTED | RETRACT record_whole:EVIDENCE_NOT_SUPPORT prev_link_ids:PREV_LINK_RETRACTED |
| A2_0865 | D1__135__057 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT prev_link_ids:PREV_LINK_RETRACTED rationale:RATIONALE_OVERREACH / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT prev_link_ids:PREV_LINK_RETRACTED rationale:RATIONALE_OVERREACH |
| A2_0876 | D1__071__039 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | RETRACT record_whole:SAME_STATE_SPLIT / CONFIRMED | CONFIRMED |
| A2_0883 | D1__080__008 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT progression:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A2_0886 | D1__054__012 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT progression:SAME_STATE_SPLIT | - |
| A2_0891 | D1__054__002 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT progression:SAME_STATE_SPLIT | - |
| A2_0892 | D1__061__014 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT progression:SAME_STATE_SPLIT | - |
| A2_0893 | D1__135__037 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED / RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | - |
| A2_0895 | D1__039__017 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT progression:SAME_STATE_SPLIT prev_link_ids:PREV_LINK_RETRACTED / RETRACT record_whole:SAME_STATE_SPLIT prev_link_ids:PREV_LINK_RETRACTED | - |
| A2_0896 | D1__071__036 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT progression:SAME_STATE_SPLIT | - |
| A2_0899 | D1__043__045 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) context_scope:WRONG_CONTEXT_SCOPE temporal_anchor:PAST_AS_PRESENT | RETRACT record_whole:EVIDENCE_NOT_SUPPORT prev_link_ids:PREV_LINK_RETRACTED / RETRACT record_whole:EVIDENCE_NOT_SUPPORT prev_link_ids:PREV_LINK_RETRACTED | - |
| A2_0902 | D1__061__043 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT progression:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A2_0903 | DR1__013__023 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT progression:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A2_0907 | DI2__005__039 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A2_0910 | D1__110__062 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) bidirectional:BIDIRECTIONAL_WRONG | RETRACT progression:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A2_0916 | D1__090__050 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT prev_link_ids:PREV_LINK_RETRACTED / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT prev_link_ids:PREV_LINK_RETRACTED | - |
| A2_0917 | D1__049__024 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE order_basis:ORDER_BASIS_UNSUPPORTED | RETRACT record_whole:EVIDENCE_NOT_SUPPORT progression:FALSE_CHANGE / RETRACT record_whole:EVIDENCE_NOT_SUPPORT progression:FALSE_CHANGE | - |
| A2_0918 | D1__076__041 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A2_0920 | D1__043__012 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) context_scope:WRONG_CONTEXT_SCOPE | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT context_scope:WRONG_CONTEXT_SCOPE | - |
| A2_0924 | D1__079__057 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A2_0928 | D1__127__029 | retract | neon_holds | RETRACT(가능성, gpt) | NEEDS_FIX(가능성) context_scope:WRONG_CONTEXT_SCOPE anchor:ANCHOR_INVALID | RETRACT record_whole:WRONG_TARGET prev_link_ids:PREV_LINK_RETRACTED / RETRACT record_whole:EVIDENCE_NOT_SUPPORT prev_link_ids:PREV_LINK_RETRACTED | - |
| A2_0932 | D1__110__079 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A2_0934 | DR1__013__048 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT progression:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A2_0937 | D1__105__013 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A2_0939 | D1__039__018 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT progression:SAME_STATE_SPLIT prev_link_ids:PREV_LINK_RETRACTED / RETRACT record_whole:SAME_STATE_SPLIT prev_link_ids:PREV_LINK_RETRACTED | - |
| A2_0942 | D1__127__028 | retract | neon_holds | RETRACT(가능성, gpt) | NEEDS_FIX(가능성) context_scope:WRONG_CONTEXT_SCOPE | RETRACT record_whole:WRONG_SUBJECT prev_link_ids:PREV_LINK_RETRACTED / RETRACT record_whole:EVIDENCE_NOT_SUPPORT prev_link_ids:PREV_LINK_RETRACTED | - |
| A2_0952 | D1__102__047 | retract | neon_holds | RETRACT(가능성, gpt) | NEEDS_FIX(가능성) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:EVIDENCE_NOT_SUPPORT prev_link_ids:PREV_LINK_RETRACTED / RETRACT record_whole:EVIDENCE_NOT_SUPPORT prev_link_ids:PREV_LINK_RETRACTED | - |
| A2_0954 | D1__084__003 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT progression:SAME_STATE_SPLIT | - |
| A2_0958 | D1__039__005 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID | RETRACT progression:SAME_STATE_SPLIT anchor:ANCHOR_INVALID / RETRACT record_whole:SAME_STATE_SPLIT anchor:ANCHOR_INVALID | - |
| A2_0965 | D1__115__037 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A2_0968 | D1__055__037 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) progression:FALSE_CHANGE | RETRACT record_whole:EVIDENCE_NOT_SUPPORT progression:FALSE_CHANGE rationale:RATIONALE_OVERREACH / RETRACT record_whole:EVIDENCE_NOT_SUPPORT progression:FALSE_CHANGE rationale:RATIONALE_OVERREACH | - |
| A2_0970 | D1__127__027 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A2_0971 | D1__062__003 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) progression:FALSE_CHANGE | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT prev_link_ids:PREV_LINK_RETRACTED / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT prev_link_ids:PREV_LINK_RETRACTED | - |

## 갈린 기록의 원문 근거

### D1__077__024 (A2_0009)

- 원 rationale: 상태: 코어를 꿰뚫린 장화가 숨을 거두며 홍련에게 누구에게도 휘둘리지 않도록 강해져야 한다고 당부하고 동생을 혼자 두고 가 미안하다고 유언을 남긴다 / 선후·근거: new_year_new_sword_12의 결투 요구 직후 이어진 new_year_new_sword_13의 임종 발화이며 ark_guardian_25(연표 51)에서 같은 유언이 그대로 회상된다
- Neon record_whole:SAME_STATE_SPLIT — new_year_new_sword_13 L37~45: 홍련이 무너져 내리는 장화를 감싸 안았다. / 홍련: 언니···! / 장화: 련··· 강해져야 해. / 장화가 홍련을 끌어안았다. / 장화: 누구에게도··· 휘둘리지 않도록···. / 홍련: 알겠네, 알겠으니까···! / 장화: 내 동생···. / 장화: 혼자··· 두고 가서··· 언니가···. / 장화: 미안··· 해···.
- Neon record_whole:SAME_STATE_SPLIT — ark_guardian_25 L36~37: 장화: 련··· 강해져야 해. / 장화: 누구에게도··· 휘둘리지 않도록···.

### D1__136__126 (A2_0020)

- 원 rationale: 상태: 다른 여성들이 지휘관에게 몰려들자 아르카나가 화를 참고 있던 끝에 가 버리겠다며 기숙사도 아닌 도서관으로 그대로 돌아가 버린다 / 선후·근거: 배드 엔딩 갈래인 2x2_love_2ch_40에서 먼저 일어난 갈등·이탈 상태다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — 2x2_love_2ch_40 L123~127: 빠직. / ···뭔가 들릴 수 없는. / 아니··· 들려서는 안 되는 소리가, 들린 것 같다. / 아르카나: ··· ···. / 아르카나: ···나 갈래.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — 2x2_love_2ch_40 L143~146: ···그렇게 아르카나는 그대로, / 기숙사도 아니고 도서관으로 돌아가 버렸다. / 나중에 자기가 너무 예민했다고 사과하고, 어찌어찌 풀리긴 했지만. / ···아르카나와는 축제가 끝나고 한참 후에나 다시 만날 수 있었다.

### D1__131__069 (A2_0024)

- 원 rationale: 상태: 센티가 방향성을 반장님이 잘 잡아 주신 덕에 자신도 믿고 달릴 수 있었다며 오히려 자신이 십만 배 더 감사하다고 거듭 감사를 표한다 / 선후·근거: 앞 장면 D1__131__066에 이어 시공 합격 판정 직후 centi_04에서 신뢰와 감사를 밝힌다
- Neon record_whole:SAME_STATE_SPLIT — centi_03 L28~29: 센티: 그래도 제겐 명령을 내려주실 반장님이 계심다! / 센티: 이번에도 반장님만 철썩같이 믿고 가겠슴다!
- Neon record_whole:SAME_STATE_SPLIT — centi_04 L63~65: 센티: 아무리 제가 날고 기어도, 방향성 자체가 잘못되면 어떻게 할 방법이 없슴다! / 센티: 그런데 그 부분을 반장님이 잘 잡아 주신 덕에 저도 믿고 달릴 수 있었슴다! / 센티: 그러니까 오히려 제가 더 감삼다!!

### D1__110__073 (A2_0026)

- 원 rationale: 상태: 벨로타가 평소 항상 미카를 괴롭혀 오지 않았느냐고 지휘관이 말한다 / 선후·근거: blabla_belorta_006에서 벨로타의 평소 행동을 지휘관이 평가한 진술이다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_belorta_006 L31~31: 미카를 기쁘게 해 줄 방법이 있거든~?
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_belorta_006 L37~37: 항상 미카를 괴롭히지 않았어?
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_belorta_006 L46~46: 다 애정이 있으니까 하는 거라구♡
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_belorta_006 L64~64: 평소엔 그냥 장난치는 거구

### D1__128__016 (A2_0030)

- 원 rationale: 상태: 플로라가 울타리를 만든 비스킷에게 주변에서 울타리를 제일 잘 만드시는 분 같다고 칭찬하고, 축제 마지막 날까지 확실히 돕겠다는 비스킷(해바라기님)을 믿음직스럽다고 평가한다 / 선후·근거: 앞 기록 D1__128__013·D1__128__015 뒤 이어지는 09장면과 다른 축제 장면에서 플로라의 호평과 신뢰가 되풀이된다
- Neon record_whole:SAME_STATE_SPLIT — secret_garden_08 L118~119: 플로라: 꽃님, 해바라기님, 스타티스님, / 플로라: 혹시 저를 도와주실 수 있으십니까?
- Neon record_whole:SAME_STATE_SPLIT — secret_garden_09 L76~77: 플로라: 후후, 정말 잘 만드시는군요. / 플로라: 제 주변에서 울타리를 제일 잘 만드시는 분 같습니다.
- Neon record_whole:SAME_STATE_SPLIT — for_rest_14 L14~14: 플로라: 역시 해바라기님은 믿음직스럽군요.

### D1__051__016 (A2_0044)

- 원 rationale: 상태: 트로니가 일레그의 무사함에 안도하며 또 밖에 나가 놀자는 말에 응하고, 일레그는 포기하지 않는다고 격려·신뢰하며, 같이 있으면 괜찮다는 말에 자신도 그렇다고 의지한다 / 선후·근거: main_29_01에서 자신만 친하게 여기는지 불안해하던 상태에서 같은 29장 뒤 장면 main_29_10에서 안도와 동의로 전환된 뒤 main_30_16(연표 630)·main_45_03(연표 910)에서 같은 신뢰와 의지가 이어진다
- Neon record_whole:SAME_STATE_SPLIT — d.ark_hero_05 L50~52: 트로니: 지금까지 일레그한테 받아오기만 했으니까. / 트로니: 이번엔 내가 먼저 뭔갈 해주고 싶어서, / 트로니: 그날 선물을 줄까 하는데.
- Neon record_whole:SAME_STATE_SPLIT — d.ark_hero_12 L130~131: 트로니: 그러니 부탁할게, 메이든. / 트로니: 우릴 일레그에게 보내줘.
- Neon record_whole:SAME_STATE_SPLIT — main_29_10 L12~14: 트로니: 아··· 다행이다. 무사해서. / 일레그: 그럼여. 무사해야져. 그래야 또 트로니 씨랑 밖에 나가서 놀져. / 트로니: ···응.
- Neon record_whole:SAME_STATE_SPLIT — main_30_16 L19~21: 트로니: 괜찮아. / 트로니: 다시 해보면 되잖아. / 트로니: 일레그는 포기하지 않으니까.
- Neon record_whole:SAME_STATE_SPLIT — main_45_03 L169~171: 트로니: 괜··· 찮아. 익숙해져야지. 일레그야 말로 괜찮아? / 일레그: 트로니 씨가 같이 있으면 괜찮아여. / 트로니: 으, 응. 나도.

### D1__081__007 (A2_0050)

- 원 rationale: 상태: 스노우 화이트가 방에 틀어박혀 무기만 만들던 자신에게 용기를 주어 갓데스에 합류하게 해 준 릴리바이스를 누구와도 비교할 수 없을 만큼 강하고 완성된 존재로 좋아하고 동경·존경하며 언니처럼 강해지고 싶어 한다 / 선후·근거: snowwhite_young_04, red_ash_03·16·20, red_ash_mini_00에서 거듭 나타나는 같은 동경 상태와 이를 뒤에서 다시 전하는 red_ash_lost_08, snowwhite_heavyarms_01의 회고를 한 기록에 묶는다
- Neon supporting_evidence:PAST_AS_PRESENT — snowwhite_heavyarms_01 L21~25: 스노우 화이트: 아크 가디언 작전에서 첫 번째로 크게 사고 전환이 왔고. / 스노우 화이트: 그 후 방주 밀봉을 하며 여러 일들을 겪고 나면서 잃었던 기억의 일부를 되찾았었다. / 스노우 화이트: 그 덕분에 늦게나마 언니에게 마지막 인사를 하러 갈 수 있기도 했지. / 스노우 화이트: 두 번째는 그 후에···. / 스노우 화이트: 언니의 머리를 잃어버렸을 때 왔다.
- Neon supporting_evidence:PAST_AS_PRESENT — snowwhite_heavyarms_01 L51~55: 스노우 화이트: 그래. 좋아했다. / 스노우 화이트: 동경하고··· 존경했고, 많은 걸 의지했다. / 스노우 화이트: 최초이자 최강의 니케라는 수식어답게. / 스노우 화이트: 누구보다 강하고···. / 스노우 화이트: 아름다웠으니까.

### D1__129__061 (A2_0051)

- 원 rationale: 상태: 과거 회상에서 길로틴이 자신이 망설인 탓에 자신의 손으로 클로이를 다치게 만들었다며 괴로워하고 자책한다 / 선후·근거: 도심 총기 난사 사건 직후의 회상인 ice_dragon_saga_14와 ice_dragon_saga_23에서 드러난 죄책감이다
- Neon record_whole:SAME_STATE_SPLIT — ice_dragon_saga_14 L21~22: 길로틴: 그리고···. / 길로틴: 하나뿐인 벗, 클로이를··· 내 손으로 다치게 만들었다···.
- Neon record_whole:SAME_STATE_SPLIT — ice_dragon_saga_23 L14~15: 길로틴: 그리고···. / 길로틴: 하나뿐인 벗, 클로이를··· 내 손으로 다치게 만들었다···.

### D1__117__069 (A2_0052)

- 원 rationale: 상태: 킬로가 탈로스를 질투한다고 털어놓는다 / 선후·근거: 31장면에서 사과 직전에 직접 드러나는 질투 감정이다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — last_kingdom_31 L90~90: 킬로: 나··· 너 질투해.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — last_kingdom_31 L115~119: 킬로: 나···! 실은 자랑하고 싶었어···! / 킬로: 나랑 탈로스···! 너무 멋지지 않냐고···! 자랑하고 싶었어···! / 킬로: 그런데 그게 잘 안돼서···! 너는 잘났는데···! 내가 부족한 것 같아서···! / 킬로: 내가 네 발목만 잡는 것 같아서···! 질투하고···! / 킬로: 그래서 그랬어···!

### D1__128__040 (A2_0053)

- 원 rationale: 상태: 리안이 정원을 없애지 않게 됐으니 플로라가 머리를 똑똑하게 잘 굴렸다고 인정하고 꽃도 피워냈다고 평가한다 / 선후·근거: 같은 이야기의 앞 기록 D1__128__037 뒤 13장면에서 플로라의 수완과 성과를 인정하는 태도로 바뀐다

### D1__116__033 (A2_0055)

- 원 rationale: 상태: 무대 쪽에 선 클레이가 아직까지 긴장되고 무섭다며 베이 없이 혼자 잘 해낼 수 있을지 불안해한다 / 선후·근거: 같은 이야기 앞선 D1__116__032 뒤 경기 직전인 12장면에서 베이 부재에 대한 불안과 두려움으로 전환된다
- Neon record_whole:SAME_STATE_SPLIT — clay_more_11 L107~108: 클레이: 베이가 보고 싶네요옷. / 클레이: 얼른 완전체인 리와인드로 치어리딩을 하러 나가고 싶어요옷.
- Neon record_whole:SAME_STATE_SPLIT — clay_more_12 L60~62: 클레이: 헷헷··· 코치님 앞에서는 아무렇지 않게 이야기했지만. / 클레이: 역시··· 아직까지는 긴장되고··· 무섭네엣. / 클레이: 베이없이··· 나 혼자 잘 해낼 수 있을까앗.
- Neon progression:FALSE_CHANGE — clay_more_11 L107~108: 클레이: 베이가 보고 싶네요옷. / 클레이: 얼른 완전체인 리와인드로 치어리딩을 하러 나가고 싶어요옷.
- Neon progression:FALSE_CHANGE — clay_more_12 L60~62: 클레이: 헷헷··· 코치님 앞에서는 아무렇지 않게 이야기했지만. / 클레이: 역시··· 아직까지는 긴장되고··· 무섭네엣. / 클레이: 베이없이··· 나 혼자 잘 해낼 수 있을까앗.

### D1__096__022 (A2_0056)

- 원 rationale: 상태: 블랑이 지휘관이 지켜줄 테니 괜찮다고 신뢰하며 앞으로 지휘관(점장님)의 행운의 토끼가 되어 계속 행운을 전달하겠다고 다짐하고 정말 좋아한다고 고백을 되풀이한다 / 선후·근거: 앞 기록 D1__096__021의 합의 직후 이어지는 blanc_04 L273-L284에서 애정과 신뢰를 재확인한다
- Neon record_whole:SAME_STATE_SPLIT — blanc_04 L218~218: 블랑: 저··· 아무래도 점장님을 좋아하는 거 같아요!
- Neon record_whole:SAME_STATE_SPLIT — blanc_04 L272~274: 블랑은 내 대답을 듣자마자 내 품에 폭 안겨 왔다. / 블랑: 앞으로 점장님의 행운의 토끼가 되어 드릴게요. / 블랑: 제 행운을 계속 전달하고 싶으니까요.
- Neon record_whole:SAME_STATE_SPLIT — blanc_04 L283~284: 블랑: 점장님이 지켜줄 테니 괜찮아요. / 블랑: 정말 좋아해요 점장님.

### D1__090__011 (A2_0061)

- 원 rationale: 상태: 시그널이 고백한 일을 자책하며 이제 지휘관 얼굴을 어떻게 보냐고 위축되어 전초기지에도 올라오면 안 되는지 고민한다 / 선후·근거: 같은 이야기의 다음 장면인 signal_04에서 고백 직후 대면을 두려워하며 거리를 두려는 상태로 바뀐다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — signal_04 L31~36: 시그널: 더 망한 건 나지. 내 현실이지. / 시그널: 어쩌자고 거기서 고백을 해··· 시그널 이 바보 멍청아. / 시그널: 으으으으··· 이제 어떡하지. / 시그널: 이제 지휘관 얼굴을 어떻게 봐. / 시그널: 전초기지에도 올라오면 안 되는 걸까···. / 시그널: 이래서 사내 연애에 도전하는 건 망하는 지름길인 건가?
- Neon progression:FALSE_CHANGE — signal_03 L115~116: 시그널: 그래도··· 좋아해요. / 시그널: 좋아해요. 지휘관.
- Neon progression:FALSE_CHANGE — signal_04 L32~35: 시그널: 어쩌자고 거기서 고백을 해··· 시그널 이 바보 멍청아. / 시그널: 으으으으··· 이제 어떡하지. / 시그널: 이제 지휘관 얼굴을 어떻게 봐. / 시그널: 전초기지에도 올라오면 안 되는 걸까···.

### D1__128__035 (A2_0070)

- 원 rationale: 상태: 플로라가 자신도 지휘관(꽃님)이 아주 많이 보고 싶다고 호감을 고백한다 / 선후·근거: 같은 개인 메신저의 앞 기록 D1__128__033과 지휘관의 문자 D1__128__034 뒤에 이어지는 답장으로 호감이 깊어진다
- Neon record_whole:SAME_STATE_SPLIT — blabla_flora_002 L94~94: 당신은 매력적입니다 예요✿
- Neon record_whole:SAME_STATE_SPLIT — blabla_flora_002 L100~100: 가장 많은 매력을 가지고 있어요✿
- Neon record_whole:SAME_STATE_SPLIT — blabla_flora_003 L94~94: 보고 싶어요✿
- Neon record_whole:SAME_STATE_SPLIT — blabla_flora_003 L97~97: 그것도 아주 많이

### D1__083__007 (A2_0074)

- 원 rationale: 상태: 엔더슨(지휘관)은 처음 만났을 때 릴리바이스가 자신을 돈만 되면 뭐든 하는 더러운 용병이라고 했다고 회상한다 / 선후·근거: red_ash_08(L34-L35)에서 '우리가 처음 만났을 때'로 시점을 직접 밝힌 첫 만남 평가 주장이다
- Neon target:WRONG_TARGET — red_ash_08 L34~35: 릴리바이스: 우리가 처음 만났을 때를 기억하시나요? / 지휘관: 기억나지. 너 나보고 돈만 되면 뭐든 하는 더러운 용병이라고 했잖아.
- Neon claimants:WRONG_CLAIMANT — red_ash_08 L35~35: 지휘관: 기억나지. 너 나보고 돈만 되면 뭐든 하는 더러운 용병이라고 했잖아.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — red_ash_08 L34~38: 릴리바이스: 우리가 처음 만났을 때를 기억하시나요? / 지휘관: 기억나지. 너 나보고 돈만 되면 뭐든 하는 더러운 용병이라고 했잖아. / 릴리바이스: ···그렇게까지 말하진 않았어요. / 릴리바이스: 그때 지휘관은 조금 더 뭐랄까···. / 릴리바이스: 야성적인 매력이 있었다고 할까요.

### D1__111__016 (A2_0075)

- 원 rationale: 상태: 미카가 걱정할 일은 없지만 걱정해 주어 감사하다고 답한다 / 선후·근거: blabla_mica_006 L19 첫 번째 선택 갈래 안의 반대 방향 감사 진술이라 따로 세운다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_mica_006 L20~20: [OPTION TEXT="미카가 걱정 되니까"]
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_mica_006 L22~22: 저 걱정같은 거 없는데ㅎㅎ
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_mica_006 L25~25: 그래도 걱정해 주셔서 감사해요!

### DR1__014__030 (A2_0087)

- 원 rationale: 상태: 고마워하는 지휘관에게 목단이 우리 사이에 이런 일로 고마워할 것 없다고 말하며 두 사람의 막역한 사이를 확인한다 / 선후·근거: 같은 장면에서 DR1__014__029의 상호 조력 합의 직후 이어진 발언이다
- Neon record_whole:SAME_STATE_SPLIT — lord_for_justice_05 L68~68: 목단: 좋아. 도와줄게.
- Neon record_whole:SAME_STATE_SPLIT — lord_for_justice_05 L76~77: 목단: 내가 동생이랑 저기, K를 도와서 문제를 해결하고 나면, / 목단: 그다음에 동생이 날 도와줘.
- Neon record_whole:SAME_STATE_SPLIT — lord_for_justice_05 L82~82: 목단: 우리 사이에 이런 걸로 뭘 고마워하고 그래.

### D1__118__029 (A2_0088)

- 원 rationale: 상태: 킬로가 깨어난 차임을 보고 살아나서 정말 다행이라며 안도감을 밝힌다 / 선후·근거: 성립 장면 연표 530인 앞 기록 D1__118__028보다 뒤인 연표 540 장면의 현재 발화다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — last_kingdom_30 L8~11: 킬로: 차임···! / 킬로: 사, 살아나서···! 정말 다행이에요···! / 차임: ···너와 탈로스가 애써주었다고 들었다. / 차임: 고맙구나. 덕분에 살았다.

### D1__122__043 (A2_0102)

- 원 rationale: 상태: 메이든이 사장님과 이번 임무를 끝으로 기억소거를 받기로 약속해 자신이 지휘관을 보는 건 이번 임무가 마지막이라고 밝힌다 / 선후·근거: ice_dragon_saga_13에서 앞 기록 D1__122__042의 평생 함께 살겠다는 말과 달리 이번 임무로 관계가 끝날 예정임을 털어놓는다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — ice_dragon_saga_13 L50~52: 메이든: 별 거 없는데요. / 메이든: 말 그대로예요. / 메이든: 제가 지휘관을 보는 건 이번 임무가 마지막이거든요.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — ice_dragon_saga_13 L57~59: 메이든: 그게요. / 메이든: 사장님하고 약속했어요. / 메이든: 이번 임무를 끝으로 기억소거를 받기로요.

### D1__080__018 (A2_0105)

- 원 rationale: 상태: 감격스러운 재회의 순간이라 말하는 엔더슨을 스노우 화이트가 다시 지휘관이라 부르며 옛 상관으로 알아본다 / 선후·근거: 공식 연표 51인 ark_guardian_24에서 명령이 필요 없다며 지휘관 정보를 버렸던 상태에서 연표 960인 chapter_49_07에서 다시 지휘관으로 호칭하는 상태로 바뀐다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — chapter_49_07 L106~107: 엔더슨: 감격스러운 재회의 순간이잖아. 그러니 빨리 이리 와. / 스노우 화이트: ···지휘··· 관.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — chapter_49_07 L110~111: 라푼젤: ···누군가요, 당신. / 스노우 화이트: 질 나쁜 농담은 집어치워라.

### D1__085__132 (A2_0114)

- 원 rationale: 상태: 지휘관이 프리바티의 연습 도움 제안을 거절하며 안 가겠다고 답한다 / 선후·근거: 앞 기록 D1__085__031 직후 blabla_privaty_009(L122-124)에서 거절한다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_privaty_009 L117~117: 절대 주인님한테 좋아하는 마음을 담아서 연습하고 싶다거나
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_privaty_009 L120~120: 그런 건 아니니까 오해하진 말아요!
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_privaty_009 L123~123: 그럼 안 갈래
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_privaty_009 L141~141: 사람 대 사람으로서 좋아하는 마음을 담을 테니까!
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_privaty_009 L147~147: 흐음 고민되네

### DR1__011__003 (A2_0128)

- 원 rationale: 상태: 글러트니의 내부를 물거품으로 조사하며 기록을 남긴 작성자(리틀 머메이드)가 에이브(그레이브)가 자신에게 준 물거품이라면 반드시 할 수 있다고 믿는다 / 선후·근거: unbreakable_sphere_lost_01 L9-L10이다. 장비를 준 일은 두 사람 사이의 창조·혈연 관계의 근거가 아니어서, 준 사람에 대한 믿음(리틀 머메이드→그레이브)으로 둔다. 기록 작성자가 리틀 머메이드라는 것은 unbreakable_sphere_26의 물거품 조사 대사와 결합해야 특정되므로 가능성으로 두고, 성립 시점을 특정할 수 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — unbreakable_sphere_lost_00 L6~6: 혹시라도 신데렐라가, 에이브가 위험한 상황에 처해 있다면···
- Neon record_whole:SAME_STATE_SPLIT — unbreakable_sphere_lost_01 L10~10: 에이브가 내게 준 물거품이라면··· 반드시.
- Neon record_whole:SAME_STATE_SPLIT — unbreakable_sphere_lost_02 L14~14: 신데렐라와 에이브라면 분명 [그것]을 이길 방법을 찾아낼 테니까,

### DR1__013__068 (A2_0141)

- 원 rationale: 상태: 차임이 백성이 되었으면 왕국을 위해 일을 해야 한다고 킬로에게 말한다 / 선후·근거: last_kingdom_03의 왕국·백성 표기를 last_kingdom_30의 크라운 왕국 언급과 결합해 대상이 이어지며, 같은 이야기 안 앞 장면 last_kingdom_01의 DR1__013__067 뒤에 백성의 의무를 말한다
- Neon record_whole:SAME_STATE_SPLIT — last_kingdom_01 L24~25: 크라운: 차임. 지금 이 크라운 왕국에 백성이 몇 명이나 있었죠? / 차임: 킬로까지 포함해서 총 82명 입니다요.
- Neon record_whole:SAME_STATE_SPLIT — last_kingdom_03 L22~24: 킬로: 저, 저는 그냥 여기 있으면 안 될까요? 아직 탈로스도 회복 안 됐고···. / 차임: 이놈! 일하지 않은 자, 먹지도 말라했다! / 차임: 백성이 되었으면 왕국을 위해 일을 해야 하는 것이다!
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — last_kingdom_30 L47~47: 크라운: 크라운 왕국의 첫 번째 백성이자, 왕의 비서인 차임이 얼마나 두려운 존재인지.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — last_kingdom_30 L56~56: 크라운: 왕국을, 백성을 욕보인 자는.

### D1__098__029 (A2_0143)

- 원 rationale: 상태: 페퍼 언니를 왜 좋아하느냐는 주황색 머리의 소녀의 물음에 지휘관이 가장 좋아하는 걸 말했을 뿐이라고 답한다 / 선후·근거: pepper_00에서 합의한 가짜 남자친구 역할로 소녀에게 한 대답(pepper_01 L126-L127)이라 roleplay_or_sim 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — pepper_01 L110~110: 페퍼 언니 왜 좋아해요?
- Neon record_whole:SAME_STATE_SPLIT — pepper_01 L114~114: [OPTION TEXT="예뻐서"]
- Neon record_whole:SAME_STATE_SPLIT — pepper_01 L119~119: [OPTION TEXT="성격이 좋아서"]
- Neon record_whole:SAME_STATE_SPLIT — pepper_01 L127~127: 가장 좋아하는 걸 말했을 뿐이야

### D1__175__038 (A2_0148)

- 원 rationale: 상태: 온리 원이 자신에게 별을 던졌다는 이유로 아니스 언니는 싫다며 안아주겠다는 제안을 거절하고 반감을 드러낸다 / 선후·근거: 회상 시점(chapter_47_00 L75-L76, chapter_47_04 L157-L158) 안의 chapter_47_04 L79-L83에서 앞 기록 D1__175__037의 제안을 바로 거절하므로 contradicts로 잇는다
- Neon temporal_anchor:PAST_AS_PRESENT — chapter_47_00 L75~76: 그리고 잠시 후, 우린 궤도 엘리베이터가 보이는 지면에 착지했다. / 며칠 전.
- Neon temporal_anchor:PAST_AS_PRESENT — chapter_47_04 L79~83: 아니스: 내··· 가 안아줄까? 내가 더 푹신푹신할걸? / 라피: ··· ···. / 온리 원: 언니는 싫어. / 아니스: ···왜··· 싫어? / 온리 원: 언니 나한테 별 던졌어.
- Neon temporal_anchor:PAST_AS_PRESENT — chapter_47_04 L157~158: 그리고, 현재. / 우리는 궤도 엘리베이터 인근에 착지 후, 주위를 둘러보았다.

### D1__100__054 (A2_0149)

- 원 rationale: 상태: 해적 영화를 개봉할 때마다 보러 간다는 지휘관에게 마스트가 자신과 이렇게까지 잘 맞아도 되느냐며 친밀감을 드러낸다 / 선후·근거: blabla_mast_002 선택지 한 갈래에만 나오는 진술이라 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — blabla_mast_001 L122~122: 역시 선장 양반이랑 난 통하는 데가 있구만
- Neon record_whole:SAME_STATE_SPLIT — blabla_mast_002 L60~60: 이렇게까지 나랑 잘 맞아도 되는 거요??

### D1__101__056 (A2_0155)

- 원 rationale: 상태: 미미르 부속고가 미실리스 산하라는 아르카나의 말에 지휘관이 그렇기는 하다고 수긍한다 / 선후·근거: 같은 선택지 갈래 안 앞 기록 D1__101__055 바로 뒤 줄에서 지휘관의 수긍 대사로 이어진다

### D1__107__001 (A2_0160)

- 원 rationale: 상태: 범인을 잡겠다는 노벨에게 지휘관이 선택지에서 같이 범인을 잡아내자고 협력을 말한다 / 선후·근거: a.c.p.u._freeze_03 선택지 갈래에서 처음 확인된다
- Neon record_whole:SAME_STATE_SPLIT — a.c.p.u._freeze_03 L126~127:   [OPTION TEXT="같이 범인을 잡아내자!"] /     노벨: 역시 왓슨, 저의 완벽한 파트너인 것입니다!

### D1__069__033 (A2_0169)

- 원 rationale: 상태: 민트가 불화나 계약 문제 없이 자연스럽게 셋에서 둘이 되어 프리카와 둘이서 아이돌 활동을 이어가고 있다고 밝힌다 / 선후·근거: 같은 대화에서 프리카가 지휘관을 '뮤즈'라 부르므로 bitter_spice 이후 시점에 확인되는 2인조 협력 활동 진술이다
- Neon claimants:WRONG_CLAIMANT — blabla_ttstar_001 L69~70:   [MSG SENDER="프리카"] /     파티 준비는 우리가 다 알아서 할 테니까

### D1__128__032 (A2_0175)

- 원 rationale: 상태: 플로라가 꽃들은 지휘관(꽃님)을 아주 좋아하며 자신이 느끼는 것처럼 좋은 향기와 다정함에 이끌리는 것이라며 호감을 밝힌다 / 선후·근거: 앞 기록 D1__128__021에서 호칭이 꽃님으로 바뀐 뒤의 시점으로 플로라의 호감 표현이 이어진다
- Neon record_whole:SAME_STATE_SPLIT — flower_park_02 L100~101: 플로라: 꽃들은 꽃님을 아주 좋아한답니다. / 플로라: 제가 느끼는것 처럼, 좋은 향기와 다정함에 이끌리는 것이겠죠.
- Neon record_whole:SAME_STATE_SPLIT — flora_02 L139~140: 플로라: 그래서 저도, 이 아이도 느낄 수 있는 거죠. / 플로라: 튤립님이 얼마나 다정한 분인지를요.
- Neon record_whole:SAME_STATE_SPLIT — flora_04 L86~87: 플로라: 그래서 호칭을 바꾸기로 했답니다. / 플로라: 꽃님으로요.

### D1__110__002 (A2_0180)

- 원 rationale: 상태: 니케가 되기 전 고아원 시절 벨로타가 없었으면 외로워서 진작 죽었을 것이라며 벨로타에게 깊이 의지했음을 미카가 밝힌다 / 선후·근거: 니케가 되기 전 고아원에 있었던 시절을 회고한 초기 상태다
- Neon record_whole:SAME_STATE_SPLIT — mica_01 L49~50: 미카: 네! 고아원 원장님이요. / 미카: 저랑 벨로타랑 니케가 되기 전에 있었던 곳에 있어요!
- Neon record_whole:SAME_STATE_SPLIT — mica_01 L83~85: 미카: 네! / 미카: 엄청 친했어요. / 미카: 전 벨로타가 없었으면 외로워서 진작 죽었을 거예요.

### DI2__004__002 (A2_0192)

- 원 rationale: 상태: 로산나가 무슨 일이 있었는지 묻는 지휘관에게 더 알게 되면 자신들 쪽과 엮이니 안 된다며 모른 채 있는 것이 더 안전하다고 비밀을 숨긴다 / 선후·근거: queen's_order_03에서 처음 확인되는 연루 차단 및 선 긋기 태도다
- Neon record_whole:SAME_STATE_SPLIT — queen's_order_03 L14~16: 로산나: 내가 안 괜찮아서 그래. / 로산나: 빗물에 흐트러진 남자는 섹시하지만, / 로산나: 이런 일 때문이라는 게 마음에 들지 않네.
- Neon record_whole:SAME_STATE_SPLIT — queen's_order_03 L26~27: 로산나: 비밀. / 로산나: 더 알게 되면 이쪽이랑 엮이니까 안돼.
- Neon record_whole:SAME_STATE_SPLIT — queen's_order_03 L32~32: 로산나: 그래도 모른채 있는 게 더 안전해.

### DR1__013__003 (A2_0194)

- 원 rationale: 상태: 신데렐라 때문에 두려움을 품은 퀸이 지상의 퀸 자리를 오랫동안 비운 동안 미러가 멋대로 날뛰는 랩쳐와 헬레틱들을 대신 열심히 수습했다고 회고한다 / 선후·근거: goddess_fall_09에서 신데렐라 때문에 지상의 퀸 자리가 공석이 된 뒤의 일로 밝히나 앞선 기록과의 정확한 선후는 특정되지 않는다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — goddess_fall_09 L20~22: 미러: 질려서요. 실망했고. / 장화: 퀸에게? / 미러: 예.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — goddess_fall_09 L53~58: 미러: ···신데렐라 때문에 퀸은 겁쟁이가 되어 버렸어요. / 미러: 퀸의 그 두려움 때문에 지상은 너무 오랫동안 퀸의 자리가 공석이 되었고. / 미러: 랩쳐는 물론 헬레틱들이 다들 멋대로 날뛰기 시작했죠. / 미러: 저는 그걸, 열심히 수습했고. / 장화: 저런. 남 뒷수습하는 게 정말 최악인데. / 미러: 그러게 말이예요.

### D1__039__016 (A2_0205)

- 원 rationale: 상태: 식스오(#000000)가 E.H.를 현 중앙 정부의 개라고 지칭한다 / 선후·근거: 공식 연표 810(main_40_11) 뒤에 이어지는 공식 연표 830(main_41_13 L128-L129, L136-L138)에서도 중앙 정부에 종속된 인물로 평가된다

### DR1__019__063 (A2_0209)

- 원 rationale: 상태: 라이가 보낸 학교 설명 끝에 츠바이가 라이를 부를 때 쓰는 '선배'라는 호칭이 섞여 있자(L85), 지휘관이 츠바이가 라이에게 알려 준 대답을 그대로 복사해 붙였다고 지적한다(L88) / 선후·근거: 지휘관의 주장이라 claimed이고, 라이가 바로 아니라고 부정한다(L91). 누가 원문을 썼는지는 확정할 수 없어 '선배' 호칭에서 추론한 지휘관의 주장으로 가능성으로 두고, 츠바이가 선배인 라이를 도와 답을 알려 주었다는 간접 정황을 기록한다. 연표 없는 메신저라 독립 기록으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_rei_002 L88~88: 츠바이가 알려 준 걸 그대로 복붙했구나
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_rei_002 L91~91: 아닌데?

### D1__183__007 (A2_0219)

- 원 rationale: 상태: 비스킷이 약속시간을 못 지킬 때 사장님(말투로 머스탱으로 추론)께 말씀드리면 나쁘게 대하지 않고 'My Cute Puppy'라 부르며 시간이 더 필요하면 어쩔 수 없다고 너그럽게 이해해 준다고 말한다 / 선후·근거: secret_garden_08에서 슈엔 사장님한테 시간을 좀 더 달라고 해 보자는 대화 중 평소 자기 사장님의 호의적 태도를 현재형으로 전한다
- Neon subject:EVIDENCE_NOT_SUPPORT — secret_garden_08 L74~77: 비스킷: 저도 약속시간을 못 지킬 때가 있어서 사장님께 말씀드릴때가 있는데. / 비스킷: Oh-! My Cute Puppy! Schedule이 의미 없군Yo-! / 비스킷: But! Time이 더 필요하면 어쩔 수 없Jyo! 알겠습니Da! / 비스킷: 라고 이야기해 주시거든요! 슈엔 사장님도 그렇게 이야기해 주시지 않을까요?

### D1__073__048 (A2_0226)

- 원 rationale: 상태: 신데렐라의 꿈속 장면에서 릴리바이스가 자신들을 인류의 희망이자 승리의 여신인 갓데스라고 소개한다 / 선후·근거: 신데렐라가 갓데스와 처음 만났던 날의 꿈을 꾼 장면(old_tales_00)이므로 꿈 맥락의 독립 기록으로 둔다
- Neon temporal_anchor:PAST_AS_PRESENT — old_tales_00 L83~83: 신데렐라: 갓데스와 처음 만났던 날의 꿈을 꿨어.

### DI2__005__024 (A2_0229)

- 원 rationale: 상태: 경비 팀장의 뒤를 캐보지 않아도 되냐는 물음에 지휘관이 최대한 조심하는 게 좋다며 일단은 슈가를 믿어보자고 말한다 / 선후·근거: 연표 550인 앞 기록 DI2__005__017보다 공식 연표가 뒤인 연표 922 장면에서 슈가에 대한 신뢰가 이어진다
- Neon record_whole:SAME_STATE_SPLIT — dirty_backyard_02 L80~80:   [OPTION TEXT="같이 해결해줬으면 하는 일이 있어서 왔어."]
- Neon record_whole:SAME_STATE_SPLIT — coin_rush_show_down_17 L248~248:   [OPTION TEXT="일단은 슈가를 믿어보자."]

### D1__136__068 (A2_0230)

- 원 rationale: 상태: 아르카나가 학교에 오기 전 두 사람은 지휘관과 프로페셔널 직장인 사이였다고 말한다. 이 표현은 업무로 맺어진 사이라는 것까지이고 상하 지휘 관계를 확정하지 않는다 / 선후·근거: 병렬 갈래 장면(2x2_love_1ch_30)에서 학교 배역 이전의 업무상 관계를 회고한 진술로 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — 2x2_love_1ch_30 L152~153: 아르카나: 그건 지휘관과 프로페셔널 직장인 사이였을 때잖아요. / 아르카나: 지금은 갓 부임한 젊은 남자 선생님이랑 의문의 미소녀 전학생인데요?

### D1__087__024 (A2_0236)

- 원 rationale: 상태: 루피가 방송에서 방주의 유명인이자 바쁜 지휘관이 자신의 남자친구라고 소개하며 연말 선물을 고른다 / 선후·근거: 오픈채팅에서 앞선 커플쇼핑 시리즈 이후 잘 사귀고 있는 것이 맞다고 언급하여 앞 기록 D1__087__021의 연인 성립 뒤임이 원문으로 확인된다
- Neon bidirectional:BIDIRECTIONAL_WRONG — rupee_wintershopper_00 L6~9: 루피: 올해의 루피한텐, 무려어어··· ···.! / 루피: 방주 1급 희귀 동물! 핸섬 앤 고저스한 남자친구가 생겼거든☆ / 루피: 비록 루피의 남자친구는 방주의 유명인이고, / 루피: 칩 빠지게 바쁜 지휘관이라 쇼핑에 함께할 순 없지만, 괜찮아.

### D1__133__016 (A2_0240)

- 원 rationale: 상태: 브래디가 크러스트의 연구에서 파생된 결과로 진심이라는 맛과 다양한 형태의 행복의 맛을 알게 되어 이제 음식을 맛보는 것이 마냥 지루하지만은 않아졌다며 고마워한다 / 선후·근거: true_flavor_13(D1__133__014)에 이어 다음 장면인 true_flavor_14에서 크러스트에게 거듭 감사를 전한다
- Neon record_whole:SAME_STATE_SPLIT — true_flavor_13 L82~83: 브래디: 그런데 오늘은 나만을 위한 초대장, 시간, 요리를 만들어줬잖아. / 브래디: 더 행복해.
- Neon record_whole:SAME_STATE_SPLIT — true_flavor_14 L81~84: 브래디: 고마워, 크러스트. / 크러스트: 으응?! 갑자기?! / 브래디: 크러스트가 한 연구에서 파생된 결과니까. / 브래디: 진심이라는 맛을 알게 된 덕분이야.

### D1__059__008 (A2_0241)

- 원 rationale: 상태: 스노우 화이트가 마지막까지 함께 있었으면 해서 귀향을 반대했으나 레드 후드의 마지막 옆에 있거나 자신이 레드 후드를 쏴야 할 때가 오면 못 견딜 것 같다고 고백한다 / 선후·근거: 같은 이야기 앞선 red_ash_04·06의 잔류 요청 뒤에 이어지는 red_ash_08에서 두려움을 털어놓는다
- Neon record_whole:SAME_STATE_SPLIT — red_ash_06 L103~104: 스노우 화이트: 마지막 순간엔 우리와 함께 있는 거예요. / 스노우 화이트: 고향으로 돌아가지 마요.
- Neon record_whole:SAME_STATE_SPLIT — red_ash_08 L63~66: 스노우 화이트: 마, 만약 제가. 제가 레드 후드를 쏴야 할 때가 온다면. / 스노우 화이트: 저, 저는 못 견딜 것 같아요. 사, 상상하기도 싫어요. / 홍련: 그럼 레드 후드가 고향으로 돌아가는 것은 왜 반대했는가. / 스노우 화이트: ···그건··· 우리와 함께 마지막까지 있었으면 해서···.

### D1__081__047 (A2_0243)

- 원 rationale: 상태: 자신을 책사라고 부르는 크라운에게 지휘관이 책사는 안 한다고 했지 않느냐며 책사 관계를 부정한다 / 선후·근거: chime_03에서 크라운의 책사 호칭 바로 뒤에 이어진 지휘관의 반박이며, 앞 기록(D1__081__038)에 chime_03과 선후를 정할 수 없는 chapter_50_04가 함께 묶여 있어 순서 근거는 미상으로 둔다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — chime_03 L127~127: 크라운: 네. 책사 또한 훌륭한 신하를 두고 있다는 것을 알게 되었답니다.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — chime_03 L129~129: ···책사는 안 한다고 했잖아.

### D1__130__055 (A2_0244)

- 원 rationale: 상태: 상자를 열어보지 말고 얌전히 넣어 주기만 하라는 지엔의 압박 섞인 지시에 마나가 알겠다고 답해 요구를 받아들인다 / 선후·근거: 같은 회상 장면 앞 기록 D1__130__053의 반발과 D1__130__054의 압박 끝에 마나가 복종하여 수락한다
- Neon temporal_anchor:PAST_AS_PRESENT — unbreakable_sphere_21 L103~103: 미하라: 내 바디에 그걸 넣어줬으면 해.
- Neon temporal_anchor:PAST_AS_PRESENT — unbreakable_sphere_21 L179~180: 미하라는 이를 악물었다. / 지엔이 예고했던 대로,  감히 스릴이라 표현할 수 없는 고통이 밀려들어왔다.

### D1__127__024 (A2_0253)

- 원 rationale: 상태: 기록 작성자(레드 슈즈 후보)가 신데렐라가 퀸에게 선택받아 자신을 기반으로 진화한 인격 데이터까지 동원해 헬레틱의 길로 인도되었다며 자신감을 가지고 아나키오르였을 때 가장 아름다웠음을 기억해 달라고 말한다 / 선후·근거: 수집형 유실물 old_tales_lost_14에서 현재의 신데렐라에게 당부하는 기록으로 작성자 특정이 간접적이고 연표 번호가 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — old_tales_lost_13 L4~6: 신데렐라가더아름답게완벽하게신데렐라가더아름답게완벽하게 / 아름다운아나키오르아름다운아나키오르아름다운아나키오르 / 저를이끌어주소서화합의로의길을이끌어주소서
- Neon record_whole:SAME_STATE_SPLIT — old_tales_lost_14 L9~11: 그러니 신데렐라. 자신감을 가져도 좋아요. / 그리고 언제나 기억해 줘요. / 당신은 아나키오르였을 때, 가장 아름다웠다는 것을.

### D1__039__029 (A2_0257)

- 원 rationale: 상태: 바이퍼도 로산나가 싫고 출발선·종착지가 다를 것이며 영원히 서로 이해하지 못할 것임을 안다고 동의하면서, 로산나가 자신을 아직까지 부하 취급한다고 응수한다 / 선후·근거: beauty_full_shot_19 뒤 이어지는 beauty_full_shot_20 L185-L191에서 격앙된 공격성은 가라앉았으나 싫어함과 거리감은 유지된다
- Neon record_whole:SAME_STATE_SPLIT — beauty_full_shot_19 L77~77: 바이퍼: 너무 빛나. 너무 빛나서, 부러워서, 다 부숴버리고 싶을 정도야.
- Neon record_whole:SAME_STATE_SPLIT — beauty_full_shot_20 L184~189: 로산나: 난 여전히 네가 싫어. / 바이퍼: 나랑 같네. / 로산나: 너랑 나는 다르고. 출발선은 물론 종착지까지 다르겠지. / 바이퍼: 당연히 그렇겠지. / 로산나: 아마 우린 영원히 서로를 이해하지 못할 거야. / 바이퍼: 나도 알아.

### D1__121__048 (A2_0259)

- 원 rationale: 상태: 진행자가 이전 경기들에서 루비(밀크)가 늘 마린에게 약했었다고 말한다 / 선후·근거: 해당 경기 승리 직전까지의 과거 전적을 가리키므로 현재 경기 결과 발표에 앞선다
- Neon anchor:ANCHOR_INVALID — clay_more_09 L159~160: 진행자: 이변입니다! / 진행자: 늘 마린에게 약하던 루비! 회심의 펀치 한 방으로 복수에 성공합니다!

### DR1__019__060 (A2_0262)

- 원 rationale: 상태: 양산형 니케가 된 아트가 과거 기억을 잃어 콤을 전혀 기억하지 못한다고 말한다 / 선후·근거: memories_teller_29 회상에서 방주로 복귀하는 과정에 부상을 입고 양산형 니케가 된 뒤의 상태임이 드러난다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — memories_teller_29 L14~15: 콤: 아트. 나를 기억하나? / 아트: 어··· 기억 안 나요.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — memories_teller_29 L27~28: 콤: 아트. 나를 기억하나? / 아트: 그··· 죄, 죄송해요. 전혀 기억이···.

### D1__049__063 (A2_0266)

- 원 rationale: 상태: 등을 뚫고 나온 수정 때문에 벽에 붙어 있던 해머링을(L18) 지휘관의 지시대로(L52, L66) 드릴리가 수정을 부숴(L74-L78) 벽에서 떼어 내고 걸을 수 있는지 묻는다(L93) / 선후·근거: 같은 30장 진행에서 main_30_05·30_06의 수색 다짐 뒤 main_30_11에서 실제 구출이 실행되고 지휘관이 선발대를 모두 구출했다고 보고한다(L113). 같은 자리의 드릴리의 감정·만류 발화는 062로 나눈다
- Neon progression:FALSE_CHANGE — main_30_06 L56~57: 드릴리: 그래서. / 드릴리: 그래서 그 바보 구해야 해.
- Neon progression:FALSE_CHANGE — main_30_11 L74~78: 드릴리: ···그럼, 한다. / 기이이이잉--!! / 카가가가각--!! / 해머링: 아윽···! / 드릴리: 참아. 금방 끝낼게.
- Neon progression:FALSE_CHANGE — main_30_11 L92~93: 잠시 후. / 드릴리: 일단 떼어냈어. 걸을 수 있어?

### D1__039__019 (A2_0276)

- 원 rationale: 상태: 잉그리드는 테러 조직 수장이었던 E.H.가 엔터 헤븐 해체를 속여 보고하고 잔당을 보호한 것 아니냐고 중앙 정부가 의심하며 진위 파악을 요구한다고 말한다 / 선후·근거: 공식 연표 870(main_44_12) 뒤 공식 연표 890(enter_heaven_01 L76-L85)에서 잔당 활동 첩보로 인해 중앙 정부의 불신·의심이 불거졌다
- Neon progression:FALSE_CHANGE — enter_heaven_01 L83~85: 잉그리드: 중앙 정부에서는 그렇게 의심할 수 있지. / 잉그리드: 그들에게 있어서 E.H.는 엄연한 테러 조직의 수장이었던 인물이니까. / 잉그리드: 그래서 내게 E.H.의 진위를 파악해오라고 요구하는 것일 테고.
- Neon progression:FALSE_CHANGE — enter_heaven_12 L186~190: 멜런: 중앙 정부의 개가 찾는다고 얼굴을 보여야 함까? / 멜런: 어차피 만나봤자, 엔터 헤븐에서 탈퇴해라고 할 거 아니었슴까? / E.H.: 왜 이런 짓을 저지른 거지? / 멜런: 당신이 원망스러워서 그랬슴다. / 멜런: 우리를 이끌어줬던 당신이,  정부에 개가 되었다는 게 믿기지 않아서 말임다!
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — enter_heaven_01 L76~78: 잉그리드: 하지만 진짜로 잔당이 남아 있을 경우도 배제할 수는 없는 상황이다. / 잉그리드: 그래서 E.H.가 해체했다고 속여서 보고하고, / 잉그리드: 엔터 헤븐의 잔당을 보호한 것이 아니냐는 의문이 제기되었지.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — enter_heaven_12 L186~190: 멜런: 중앙 정부의 개가 찾는다고 얼굴을 보여야 함까? / 멜런: 어차피 만나봤자, 엔터 헤븐에서 탈퇴해라고 할 거 아니었슴까? / E.H.: 왜 이런 짓을 저지른 거지? / 멜런: 당신이 원망스러워서 그랬슴다. / 멜런: 우리를 이끌어줬던 당신이,  정부에 개가 되었다는 게 믿기지 않아서 말임다!

### D1__066__022 (A2_0280)

- 원 rationale: 상태: 프리카가 옛정을 생각해서 같이 해주는 것이니 할 거면 하고 말 거면 말라며 열심히 해줄 거란 기대는 하지 말라고 차갑게 선을 긋는다 / 선후·근거: 같은 이야기의 앞 장면 main_38_07(연표 780) 다음 날 이어지는 main_38_08(연표 780, L78-L80)에서 냉담한 태도로 전환된다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_38_08 L78~80: 프리카: 옛정 생각해서 같이 해주는 거잖아 우리가. / 프리카: 그러니 할 거면 하고, 말 거면 말아. / 프리카: 대신 우리가 열심히 해줄 거란 기대는 하지 말고.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_38_08 L118~123: 프리카: 티 너무 났어? / 민트: 글쎄. 나는 알고 있었으니까 모르겠는데. / 민트: 네온이 화내고 아니스가 주눅 든 거 보니 티 안 난 것 같기도 하고. / 프리카: ··· ···. / 민트: 잘하네. 우리 프리카. / 프리카: 자극하자고 한 건 너잖아.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_38_08 L144~146: 프리카: 틀렸어. / 민트: 뭐가? / 프리카: 아니스랑 같이 할 수 있어서 좋은 거야. 새 노래, 새 옷, 넓은 무대에서.

### D1__175__037 (A2_0297)

- 원 rationale: 상태: 아니스가 온리 원에게 자신이 더 푹신푹신할 거라며 안아줄지 호의적으로 제안한다 / 선후·근거: 궤도 엘리베이터 착지 며칠 전 회상 구간(chapter_47_00 L75-L76, chapter_47_04 L157-L158) 안의 chapter_47_04 L76-L79에서 처음 나온 제안이라 initial로 둔다
- Neon temporal_anchor:PAST_AS_PRESENT — chapter_47_00 L75~76: 그리고 잠시 후, 우린 궤도 엘리베이터가 보이는 지면에 착지했다. / 며칠 전.
- Neon temporal_anchor:PAST_AS_PRESENT — chapter_47_04 L79~79: 아니스: 내··· 가 안아줄까? 내가 더 푹신푹신할걸?
- Neon temporal_anchor:PAST_AS_PRESENT — chapter_47_04 L157~158: 그리고, 현재. / 우리는 궤도 엘리베이터 인근에 착지 후, 주위를 둘러보았다.

### D1__095__021 (A2_0303)

- 원 rationale: 상태: 홍련이 언니가 죽은 뒤 만난 릴리스와 레드 후드가 좋은 이들이었기에 힘내서 또 싸웠다고 회고한다 / 선후·근거: 언니 사후 일행을 만나 함께 싸우던 시점을 직접 가리키므로 앞 기록 D1__095__015에 이어지는 과거 우호다
- Neon record_whole:SAME_STATE_SPLIT — hongryeon_blackshadow_04 L85~88: 새 동료가 생겼네. / 자네들과는 결이 많이 다른 이들이지만. / 인류를 위해 싸운다는 고귀한 사명은 똑같은 동료들일세. / 난 이들과 함께 싸울 걸세.
- Neon record_whole:SAME_STATE_SPLIT — ark_guardian_01 L39~43: 도로시: ···레드 후드가, 있었죠. / 라푼젤: ··· ···. / 홍련: 그리운가. / 라푼젤: 예. 할 수만 있다면, 다시 찾아오고 싶을 정도로요. / 홍련: 너무 그러지 말게. 미련 없이 다 태우고 간 친구일세.
- Neon record_whole:SAME_STATE_SPLIT — over_zone_11 L66~69: 홍련: 그러다 자네들을 만났네. / 홍련: 릴리스도, 레드 후드도 좋은 이들이었지. / 홍련: 아. 물론 자네들도 좋은 이들일세. / 홍련: 그래서 힘내서 또 싸웠네.

### D1__076__053 (A2_0306)

- 원 rationale: 상태: 나유타가 미러를 외도라 부르며 이제 말도 섞지 않고 단 하나도 알려주지 않겠다고 독백으로 다짐한다 / 선후·근거: 같은 이야기 안 chapter_50_03의 적대 행동에 이어 chapter_50_04에서 적대·단절 의지를 밝힌다
- Neon record_whole:SAME_STATE_SPLIT — main_46_10 L153~156: 나유타: 외도··· 놈···! / 미러: 너무 그렇게 보지 말아요. 저는 진심으로 당신들한테 협력했어요. 믿었고. / 미러: 너무 실망해서 그렇지, 그때의 마음만은 진심이었다는 걸 알아줘요. / 나유타: 네놈은···! 반드시···!
- Neon record_whole:SAME_STATE_SPLIT — chapter_50_04 L70~71: 아, 이 모든 것들 중 단 하나도 미러 소저에게 알려주진 않을 것이오. / 소인, 이제 외도와는 말도 섞지 않을 것이라 다짐했으니.
- Neon record_whole:SAME_STATE_SPLIT — chapter_50_28 L212~215: 나유타: ···미러 소저와 긴 시간을 함께 해왔지만. / 나유타: 처음으로, 속내를 들은 것 같소. / 미러: 그런가요. / 나유타: 뭐, 관심없지만.

### D1__039__006 (A2_0313)

- 원 rationale: 상태: 잉그리드가 방주에 구멍이 뚫린 테러 사태의 범인으로 몰린 E.H.를 아우터 림 테러 조직 엔터 헤븐의 수장이라고 말한다 / 선후·근거: 사건 발생 3시간 전인 main_22_09 뒤 실제 방주 테러 사태가 벌어진 main_23_02 L75-L77, L81 시점이다

### D1__084__006 (A2_0314)

- 원 rationale: 상태: 율하가 두 사람이 함께 호텔에 갔다는 소문이 퍼졌는데 또 호텔에 왔다며 누가 볼까 봐 경계한다 / 선후·근거: 앞 기록 D1__084__040에 이어 같은 이야기의 yulha_03 전반부에서도 소문을 의식해 동행을 경계한다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — yulha_03 L83~87: 율하의 팔을 잡고 호텔 방 문 앞에 섰다. / 율하: 네놈은 정신이 있는 거냐, 없는 거냐! / 율하: 불여우가 했던 말 못 들었어? / 율하: 함께 호텔에 갔다는 소문이 그렇게 났는데, 또 여길 오다니···! / 율하: 누가 보면 어쩌려고!
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — yulha_03 L92~92: 율하: 아니, 그렇게 자고 싶으면 숙직실에서 자면 될 거 아냐. 왜 굳이 호텔에···!

### D1__131__051 (A2_0315)

- 원 rationale: 상태: 벚나무를 같이 보러 갈 힘이 없다는 린네의 말에 트리나가 자신이 너무 늦게 온 탓이라며 조금만 더 빨리 왔다면 좋았을 것이라고 자책하며 안타까워한다 / 선후·근거: D1__131__049에서 영원의 벚꽃이 만개한 날 린네를 찾아간 뒤 병실 안에서 이어지는 대화다
- Neon record_whole:SAME_STATE_SPLIT — for_rest_08 L80~85: 트리나: 오랜 연구 끝에 마침내 [영원의 벚꽃]이 만개한 날. / 트리나: 전 제일 먼저 린네를 찾아갔어요. / 트리나: 그때 처음 알았죠. / 트리나: 니케가 된 저와 달리, / 트리나: 인간으로서의 삶을 택한 린네의 시간은 빠르게 흘러갔다는 사실을요. / 트리나: 린네는 결국 [영원의 벚꽃]을 보지 못했어요.
- Neon record_whole:SAME_STATE_SPLIT — for_rest_12 L11~12: 마침내 [영원의 벚꽃]이 만개한 날. / 전 제일 먼저 린네를 찾아갔어요.
- Neon record_whole:SAME_STATE_SPLIT — for_rest_12 L27~33: 린네: 미안해···. / 린네: 같이 벚나무 보러 못 가서···. / 린네: 이젠··· 그럴 힘이 없네···. / 트리나: ··· ···. / 트리나: 제가 너무 늦게 온 바람에···. / 트리나: 제가 조금만 더 빨리 왔다면···. / 트리나: 제가···.

### D1__109__033 (A2_0324)

- 원 rationale: 상태: 지휘관이 선택지 둘째 갈래에서 베스티와 블라를 주고받는 것이 자신에게 휴식이라고 말한다 / 선후·근거: 배타적 선택지 갈래 안의 진술이라 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — blabla_vesti_001 L49~49: 베스티랑 블라 주고받는 건 즐거워
- Neon record_whole:SAME_STATE_SPLIT — blabla_vesti_001 L60~60: 베스티와 블라 주고받는 게 나에겐 휴식이야
- Neon context_scope:WRONG_CONTEXT_SCOPE — blabla_vesti_001 L49~49: 베스티랑 블라 주고받는 건 즐거워
- Neon context_scope:WRONG_CONTEXT_SCOPE — blabla_vesti_001 L60~60: 베스티와 블라 주고받는 게 나에겐 휴식이야
- Neon context_scope:WRONG_CONTEXT_SCOPE — blabla_vesti_001 L66~66: 그렇게 말해줘서 고마워 지휘관님 ㅜㅜ

### D1__176__062 (A2_0326)

- 원 rationale: 상태: 레비아탄이 그 아이가 왜 마리안에게 그걸 주겠냐며 그 말을 믿으라는 거냐고 다시 불신한다(chapter_49_03 L308) / 선후·근거: 앞 기록 D1__176__061의 마리안의 부인·해명 직후 같은 장면 L308에서 재반박한다

### D1__135__010 (A2_0327)

- 원 rationale: 상태: 아르카나가 사장님이 자신들을 위해 열심히 기억 소거 기술을 개선해 주었다고 말한다 / 선후·근거: 장면 이전의 기술 개선 노력을 회고하며 사장님 호칭만 나오고 성립 장면을 특정할 수 없어 standalone·가능성으로 둔다
- Neon subject:EVIDENCE_NOT_SUPPORT — arcana_03 L195~196: 아르카나: 이건 다 사장님이 저희를 위해서 열심히 기억 소거 기술을 개선하시고, / 아르카나: 제가 지금까지 이 악물고 버틴 덕분이죠.

### D1__129__052 (A2_0329)

- 원 rationale: 상태: 선택지 갈래에서 볼륨이 솔직하게 자신과 지휘관이 위험한 관계라고 말했음을 밝힌다 / 선후·근거: blabla_primadonna_005의 선택지 한 갈래에서 볼륨이 두 사람의 현재 관계를 위험한 관계로 규정한 첫 주장이다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_primadonna_005 L162~162: 나랑 매니저와의 관계를
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_primadonna_005 L185~185: 위험한 관계라고
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_primadonna_005 L188~188: 그건 솔직한 게 아니잖아
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_primadonna_005 L191~191: 왜 여러 의미로 위험한 관계 맞잖아?

### DI2__006__053 (A2_0332)

- 원 rationale: 상태: 정의 괴도단이 느슨해지지 않도록 특훈을 지켜보겠다는 쪽지를 본 델타가 필체로 보아 팬텀이 보낸 것 같다고 말한다 / 선후·근거: seedy_club_08 앞부분에서 필체로 추론한 진술이라 확신도를 가능성으로 두며 다른 이야기 기록과의 직접 선후 근거는 없다
- Neon claimants:WRONG_CLAIMANT — seedy_club_08 L18~21: [이거슨 트쿤이요.] / [정이 게도단이 느스내지지 안토록 하기 위하미니 너무 서우내하지 마시요.] / [과연 그데가 잘 이교넬 쑤 이쓸지.] / [지캬보구 잇도록 하개쏘.]
- Neon claimants:WRONG_CLAIMANT — seedy_club_08 L26~27: 델타: 필체를 봐선 팬텀이 보낸 것 같습니다만, / 델타: 내용은 무슨 암호인지··· 도무지 이해할 수가 없습니다.

### DR1__021__069 (A2_0334)

- 원 rationale: 상태: 괴도 활동을 마친 뒤 팬텀이 자신도 도서관을 너무 오래 비워 두었다며 사서로 일하는 도서관으로 돌아가야 함을 말한다 / 선후·근거: persona_on_frontline_26은 phantom 이야기와 다른 이야기라 phantom_00·02의 기록과 앞뒤를 정할 수 없어 standalone으로 둔다. 도서관은 arcane_archive_02와 결합해 방주 도서관으로 특정하므로 가능성이다
- Neon record_whole:SAME_STATE_SPLIT — persona_on_frontline_26 L203~203: 팬텀: 그러고 보니 나도 도서관을 너무 오래 비워 두었소.
- Neon record_whole:SAME_STATE_SPLIT — phantom_00 L104~105: 팬텀: 내 이름은 팬텀. / 팬텀: 도서관에서 사서로 일하고 있소.
- Neon record_whole:SAME_STATE_SPLIT — arcane_archive_02 L22~23: 팬텀: 우리는 베스트셀러 스쿼드. / 팬텀: 방주 도서관의 사서이자, 지식을 수호하는 숭고한 사명을 지닌 자들이오.

### D1__072__007 (A2_0340)

- 원 rationale: 상태: 리틀 머메이드가 모리를 반드시 구하고 싶다고 하고(unbreakable_sphere_10 L153-L154), 외로운 물거품 속에서 선물 같은 존재였으니 자신을 나쁘게 말하지 말라고 하며(unbreakable_sphere_12 L77-L80), 미안하다며 모리가 세상에 오래오래 살아 있었으면 좋겠다고 말하고(L129, L131), 조용해진 놀이터에서 함께 놀던 모리를 떠올리며 보고 싶다고 그리워한다(unbreakable_sphere_dialog_08) / 선후·근거: 09장면의 화해 뒤 같은 이야기 10·12장면에서 이어지는 리틀 머메이드 한 방향의 마음이다. 필드 대화 08은 놀이터에서 함께 놀았던 일을 회상하며 조용해진 놀이터에서 보고 싶다고 말해 헤어진 뒤임이 원문으로 확인된다. 같은 대사 속 모리를 친구라 부른 말은 쌍방 기록으로 따로 둔다
- Neon record_whole:SAME_STATE_SPLIT — unbreakable_sphere_10 L152~154: 리틀 머메이드: [이 긴 외로움을 잊게 해준 너희를··· 친구라고 생각하니까.] / 리틀 머메이드: [난 내 소중한 친구들을 반드시 구하고 싶어.] / 리틀 머메이드: [그러니 이해해 줘.]
- Neon record_whole:SAME_STATE_SPLIT — unbreakable_sphere_12 L129~131: 리틀 머메이드: [미안해. 모리.] / 리틀 머메이드: [너는 정말 좋은 친구고,] / 리틀 머메이드: [여전히 나는 내 좋은 친구들이  세상에 오래오래 살아 있었으면 좋겠어.]

### D1__128__033 (A2_0345)

- 원 rationale: 상태: 플로라가 꽃말이 당신은 매력적입니다인 라넌큘러스가 지휘관(꽃님)과 잘 어울린다며 자신이 본 사람 중 가장 많은 매력을 가지고 있다고 호감을 밝힌다 / 선후·근거: 앞 기록 D1__128__021에서 호칭이 꽃님으로 바뀐 뒤의 개인 메신저 대화로 호감 표현이 이어진다
- Neon record_whole:SAME_STATE_SPLIT — blabla_flora_002 L94~94: 당신은 매력적입니다 예요✿
- Neon record_whole:SAME_STATE_SPLIT — blabla_flora_002 L100~100: 가장 많은 매력을 가지고 있어요✿
- Neon record_whole:SAME_STATE_SPLIT — flora_04 L144~145: 플로라: 그럼요, 당연하죠. / 플로라: 꽃님도 제가 알고 싶은 꽃들 중 하나니까요.

### DR1__011__047 (A2_0350)

- 원 rationale: 상태: 미러가 곧 태어날 리버렐리오에게 위에 홀로 외롭게 떠돌고 계실 어머니(퀸)에게 [머리]를 안겨줄 중요한 역할을 맡고 있다고 말한다 / 선후·근거: 어머니 호칭을 퀸으로 특정하려면 다른 장면을 결합해야 하므로 가능성으로 두고 제3자 진술이라 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — ark_guardian_26 L263~268: 미러: 그리고, 어머니가 설계한 두 번째 작품이기도 하고. / 미러: 어서 태어나요. 당신은 저 위에 홀로 외롭게 떠돌고 계실. / 미러: 우리 어머니에게 [머리]를 안겨줄 중요한 역할을 맡고 있으니. / 미러: 빨리 보고 싶네요. / 부글부글. / 미러: 리버렐리오.

### D1__065__003 (A2_0359)

- 원 rationale: 상태: 나만의 작은 별로서 빛나는 모습을 보고 싶다며 포기할 수 없다는 아비스타의 호소에, 아니스가 그 친구에게 이제 다른 아이돌을 찾는 게 좋을 거라고 전해달라며 거절하고 혼자 있고 싶다고 밀어낸다 / 선후·근거: main_39_18(연표 790)에서 처음 드러난 아니스→아비스타 방향의 태도다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_39_18 L148~151: 아니스: 그 친구한테 전해줘. / 아니스: 이제 다른 아이돌을 찾는 게 좋을 거라고. / 아비스타: 아니스. / 아니스: 미안. 혼자 있고 싶어.

### D1__060__032 (A2_0361)

- 원 rationale: 상태: 재회한 뒤 함께 행동하는 리틀 머메이드가 안색이 나빠 갑판으로 간 신데렐라를 걱정하고, 전투 중 광선이 집중된 신데렐라에게 도망가라 외치다 승리의 의지를 확인한 뒤 신데렐라가 아름답다고 호응한다 / 선후·근거: 재회를 고대하며 물거품 인형을 보내고 기다리던 상태(D1__060__031) 뒤 실제로 신데렐라·그레이브와 재회해 함께 여정과 전투에 나선 장면들이므로 script 근거로 잇는다
- Neon record_whole:SAME_STATE_SPLIT — wave_to_you_03 L43~44: 리틀 머메이드: [신데렐라, 괜찮아?] / 리틀 머메이드: [안색이 너무 안 좋아보여.]
- Neon record_whole:SAME_STATE_SPLIT — wave_to_you_03 L52~52: 리틀 머메이드: [···걱정되네.]
- Neon record_whole:SAME_STATE_SPLIT — chapter_50_13 L193~193: 리틀 머메이드: [신데렐라! 도망가!]
- Neon record_whole:SAME_STATE_SPLIT — chapter_50_13 L200~202: 리틀 머메이드: [···아니야.] / 헨젤: ···응. 아니야. / 그레텔: 신데렐라는 이길 생각이야.
- Neon record_whole:SAME_STATE_SPLIT — unbreakable_sphere_lost_02 L14~14: 신데렐라와 에이브라면 분명 [그것]을 이길 방법을 찾아낼 테니까,
- Neon record_whole:SAME_STATE_SPLIT — old_tales_25 L82~83: 리틀 머메이드: [신데렐라가 기뻐했으면 좋겠어.] / 리틀 머메이드: [기쁜 일이 없었으니까.]

### D1__085__002 (A2_0362)

- 원 rationale: 상태: 프리바티가 지휘관을 좋아한다고 한 말은 이성으로서가 아니라 군인으로서 존경한다는 의미였다고 해명하며 이성적 호감을 부인한다 / 선후·근거: 앞 기록 D1__085__001 직후 아니스가 고백이라 지적하자(L178-180) L183에서 해명한다
- Neon progression:FALSE_CHANGE — memories_teller_10 L176~177: 프리바티: 저는 지휘관이 모든 걸 소중하게 여긴다는 게 미덕이라고 생각하고, 그것 때문에 좋아하지만. / 프리바티: 그 때문에 방주의 눈밖에 나진 않았으면 좋겠어요.
- Neon progression:FALSE_CHANGE — memories_teller_10 L180~183: 아니스: 좋아한다고 말했잖아 방금! / 프리바티: 제, 제가요? 아, 아닌···! / 프리바티: ···어. / 프리바티: 그, 그그그그. 구, 군인으로서 존경한다는 의미였어요! 이성으로서가 아니라!

### D1__102__042 (A2_0369)

- 원 rationale: 상태: 에테르가 미미르 부속고 인식 개선 프로젝트를 위해 축제가 끝날 때까지 지휘관이 학교에 들어가 분위기를 자연스럽게 풀어달라고 요청한다 / 선후·근거: 2x2_love_1ch_01에서 신학기를 앞두고 학교 투입을 먼저 제안한다

### D1__094__017 (A2_0371)

- 원 rationale: 상태: K가 이번 임무에서도 지휘관이 타겟의 생사를 결정하고 D와 자신이 그 결정을 따르는 쪽이라고 말한다 / 선후·근거: kill_the_lord_02의 선택지 한 갈래에만 나오는 진술이라 배타 갈래 기준에 따라 독립으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — kill_the_lord_02 L11~12: D: 모든 [사실] 조사가 끝나면 결정을 내려. / K: 한 번 해봤으니까, 두 번 설명은 필요 없지?
- Neon context_scope:WRONG_CONTEXT_SCOPE — kill_the_lord_02 L22~22: K: 이번에도 네가 결정하고, 우리가 따르는 쪽이지만.
- Neon context_scope:WRONG_CONTEXT_SCOPE — kill_the_lord_02 L31~31: [OPTION TEXT="왜 또 내가 결정권자가 된 거야?"]
- Neon context_scope:WRONG_CONTEXT_SCOPE — kill_the_lord_02 L35~36: K: 네가 지난번에 일을 깔끔하게 잘 처리했잖아? / K: 그래서 또 맡긴 거지 뭐.

### D1__079__058 (A2_0372)

- 원 rationale: 상태: 스노우 화이트는 전장으로 복귀해 활약한 홍련과 라푼젤에게 잘 돌아와 줘서 고맙다고 감사를 전한다 / 선후·근거: 공식 연표 51(ark_guardian_24) 뒤인 연표 950(chapter_48_06)에서 동료로 돌아온 홍련에게 고마움을 표한다
- Neon record_whole:SAME_STATE_SPLIT — red_ash_08 L79~79: 스노우 화이트: 고, 고마워요. 홍련.
- Neon record_whole:SAME_STATE_SPLIT — chapter_48_06 L310~314: 스노우 화이트: 둘. / 스노우 화이트: 잘 돌아와줘서 고맙다. / 홍련: ··· ···. / 라푼젤: ··· ···. / 홍련: 뭘 새삼스럽게.

### D1__064__010 (A2_0389)

- 원 rationale: 상태: 글러트니 앞에서 망설이다 세이렌이 먹히게 두고 도망친 뒤, 레비아탄은 자신이 중요한 순간에 도망쳐 세이렌을 배신했다고 단정하며 마주하기를 피한다 / 선후·근거: mudfish_08~12의 배신하지 않고 지키겠다는 다짐 뒤 같은 이야기의 mudfish_14에서 도주 직후 배신 주장을 시작해 main_42_02(연표 850)까지 이어진다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — mudfish_14 L128~131: 레비: 내가 망설여서··· 죽었는데. / 레비: 나, 나는··· 이런 능력이 있었는데···! / 레비: 마, 망설여서··· 세, 세이렌을··· 세이렌을···! / 레비: 날 믿어준 세이렌을 배신했어···!
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_42_02 L138~140: 세이렌을 잡아먹은 글러트니. 세이렌을 배신한 레비아탄. 그때 왜 달려들지 못했을까. 왜 도망갔을까. / 세이렌. 세이렌이 여기 왜 있지? 진짜인가? 진짜라고 했는데. / 세이렌은 날 원망하겠지. 그렇게 중요한 순간에 도망가 버렸으니까. 생선구이 맛있었는데. 물거품 다루는 거 재밌었는데.

### D1__103__036 (A2_0396)

- 원 rationale: 상태: 츠바이가 이번 일도 친구니까 발 벗고 나선 것이라며 이미 아인을 친구로 여기고 있었음을 밝힌다 / 선후·근거: 같은 이야기의 뒤 장면(juvenile_days_13)에서 앞 기록 D1__103__026의 판단과 정면으로 부딪힌다
- Neon record_whole:SAME_STATE_SPLIT — juvenile_days_12 L49~51: 츠바이: 그리고 저는. / 츠바이: 학교에서 아인과 가장 가까이 지내는 학생으로서. / 츠바이: 아인이 누군가를 괴롭히거나, 왕따를 시키는 걸 본 적은 없었습니다.
- Neon record_whole:SAME_STATE_SPLIT — juvenile_days_13 L64~64: 츠바이: 이번 일도 친구니까 발 벗고 나선 거야.

### D1__139__006 (A2_0397)

- 원 rationale: 상태: 엠마가 은화를 앱솔루트의 동료이자 한 팀의 스쿼드 동료로 묶어 부른다 / 선후·근거: 앞 기록 D1__139__001 이후 여러 장면에서 같은 팀·스쿼드 동료 관계를 거듭 말한다
- Neon record_whole:SAME_STATE_SPLIT — absolute_15 L94~95: 엠마: 내 동료들은 분명히~ 살아 있을 거거든. / 엠마: [우린] 앱솔루트니까.
- Neon record_whole:SAME_STATE_SPLIT — hotel_11 L35~37: 엠마: 후후, 그야~ 오늘은 너희들을 깜짝 놀라게 해 주고 싶었으니까? / 베스티: 그, 그럼. 오늘은 뭘 하는 건데? / 엠마: 후후, 팀의 사기 진작을 위한 모임이랄까.
- Neon record_whole:SAME_STATE_SPLIT — eunhwa_04 L127~128: 엠마: 우리한테도 자세한 얘긴 들려 줘야지. / 엠마: 올빼미들한텐 그렇게 잘해 줬다면서, 스쿼드 동료한테 이러기야?
- Neon bidirectional:BIDIRECTIONAL_WRONG — hotel_11 L18~18: 은화: 나, 베스티, 삼류.
- Neon bidirectional:BIDIRECTIONAL_WRONG — eunhwa_04 L129~129: 은화: 진짜 별 거 없었다니까.

### D1__099__009 (A2_0422)

- 원 rationale: 상태: 리페어 센터로 돌아간 메어리가 지휘관과 자신이 남들이 들으면 안 될 이야기를 나누는 공범자 관계라고 말하며 일회성 비밀 대화방을 연다 / 선후·근거: 리페어 센터에 돌아간 뒤의 뒷이야기를 들려주므로 bluewater_wisland_24의 복귀 다짐 이후다
- Neon record_whole:SAME_STATE_SPLIT — bluewater_wisland_24 L266~267: 메어리: 돌아갈게요. / 메어리: 돌아가서, 제 [공범자]에게 한 약속들을 지키겠어요.
- Neon record_whole:SAME_STATE_SPLIT — blabla_xxx_001 L19~19: 우리 공범자잖아요
- Neon record_whole:SAME_STATE_SPLIT — blabla_xxx_001 L22~22: 남들이 들으면 안 될 이야기들을 해야 하니까

### D1__085__120 (A2_0428)

- 원 rationale: 상태: 지휘관이 프리바티에게 거짓말한 적도 누구에게 돈을 빌린 적도 없다고 반박한다 / 선후·근거: 앞 기록 D1__085__013 직후 courthouse_02(L8-18)에서 부인한다
- Neon subject:DIRECTION_REVERSED — courthouse_02 L4~4: 프리바티: 지휘관이 저에게 계속 거짓말을 하고 있어요!
- Neon subject:DIRECTION_REVERSED — courthouse_02 L9~9: 난 거짓말한 적 없어.
- Neon subject:DIRECTION_REVERSED — courthouse_02 L13~13: 프리바티: 지휘관이 저에게 크레디트를 빌려 가놓고 빌린 적 없대요!
- Neon subject:DIRECTION_REVERSED — courthouse_02 L16~16: 난 그 누구에게도 돈을 빌린 적이 없어!
- Neon target:DIRECTION_REVERSED — courthouse_02 L4~4: 프리바티: 지휘관이 저에게 계속 거짓말을 하고 있어요!
- Neon target:DIRECTION_REVERSED — courthouse_02 L9~9: 난 거짓말한 적 없어.
- Neon target:DIRECTION_REVERSED — courthouse_02 L13~13: 프리바티: 지휘관이 저에게 크레디트를 빌려 가놓고 빌린 적 없대요!
- Neon target:DIRECTION_REVERSED — courthouse_02 L16~16: 난 그 누구에게도 돈을 빌린 적이 없어!

### D1__075__022 (A2_0434)

- 원 rationale: 상태: 공장에 진입한 목단이 앞을 가로막는 슈가에게 비키라며 슈가와 싸우고 싶지 않다고 말한다 / 선후·근거: blabla_dirtybackyard_01_001에서 의뢰로 협력했던 뒤인 dirty_backyard_12에서도 목단은 슈가와 싸우기를 꺼리는 태도를 유지한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — dirty_backyard_12 L29~33: 목단은 부하들과 함께 공장으로 난입했다. / 그때. / 타앙-! 타앙-! / 목단: ···슈가. / 목단: 비켜, 난 너와 싸우고 싶지 않아.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — dirty_backyard_12 L67~68: 두 사람은 각자의 정의를 위해. / 다시 한번 더 거세게 부딪혔다.

### D1__064__045 (A2_0444)

- 원 rationale: 상태: 베르누이아가 헨젤과 그레텔은 신데렐라의 가족이 아니라 지금은 자기 소유의 귀한 망아지들이라고 부인한다 / 선후·근거: gingerbreadhouse_17의 어제 저녁 회상에서 내 가족들이라 부른 신데렐라의 말을 바로 다음 줄에서 직접 반박한다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — gingerbreadhouse_17 L155~157: 베르누이아: 네 가족이 아니야. / 베르누이아: 내 망아지들이란다. / 베르누이아: 과거엔 어떨지 모르지만, 지금은 내 소유의 귀한 것들이야.
- Neon bidirectional:BIDIRECTIONAL_WRONG — gingerbreadhouse_17 L154~157: 베르누이아: 웃기는 소리를 하는구나. / 베르누이아: 네 가족이 아니야. / 베르누이아: 내 망아지들이란다. / 베르누이아: 과거엔 어떨지 모르지만, 지금은 내 소유의 귀한 것들이야.

### D1__136__052 (A2_0452)

- 원 rationale: 상태: 아르카나가 체육복을 핑계로 선배(지휘관)를 방까지 끌어들였으나 무섭고 감당이 안 돼 그다음 일은 일부러 생각하지 않았을 것이라며 후배에 빗대 자신의 앞선 심정을 말한다 / 선후·근거: 방으로 끌어들일 당시의 과거 속마음을 회고한 진술로 순서 사슬에 쓰지 않고 독립 기록으로 둔다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — 2x2_love_1ch_11 L110~111: 아르카나가 내 손을 잡았다. / 아르카나를 따라 기숙사 방에 들어갔다.
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — 2x2_love_1ch_11 L391~392: 아르카나: ···아마 후배는 복잡한 마음이었겠죠? /     아르카나: 체육복을 핑계로 선배를 방까지 끌어들인 건 좋은데.
- Neon anchor:ANCHOR_INVALID — 2x2_love_1ch_11 L110~111: 아르카나가 내 손을 잡았다. / 아르카나를 따라 기숙사 방에 들어갔다.
- Neon anchor:ANCHOR_INVALID — 2x2_love_1ch_11 L392~392: 아르카나: 체육복을 핑계로 선배를 방까지 끌어들인 건 좋은데.

### D1__136__124 (A2_0460)

- 원 rationale: 상태: 받아 주라며 환호하는 학생들에게 지휘관이 자신과 아르카나는 원래 사귀고 있는 사이라고 말한다 / 선후·근거: 합류 뒤 갈린 35→47 경로 안에서 지휘관이 처음 말한 쌍방 연인 진술로 독립 기록으로 둔다
- Neon bidirectional:BIDIRECTIONAL_WRONG — 2x2_love_2ch_47 L244~244: [OPTION TEXT="아니아니. 우리 원래 사귀고 있···."]
- Neon bidirectional:BIDIRECTIONAL_WRONG — 2x2_love_2ch_47 L247~247: 아르카나: ··· ···.

### D1__138__017 (A2_0463)

- 원 rationale: 상태: 소라가 핸드폰에 캡틴♡으로 저장된 지휘관의 메시지와 프로필 사진을 보며 지상으로 임무 나간 지휘관을 보고 싶다고 그리워한다 / 선후·근거: D1__138__016 뒤 그로부터 오랜 시간이 지난 어느 날로 이어지는 다음 장면에서 그리움을 드러낸다
- Neon record_whole:SAME_STATE_SPLIT — over_the_horizon_13 L286~287: 소라: 어쨌든, 이런 이유로☆ / 소라: 전 애정과 믿음을 담아, 캡틴에게 이곳을 보여주고 싶었어요.
- Neon record_whole:SAME_STATE_SPLIT — over_the_horizon_14 L10~12: 소라: 이렇게 보고 있으니까 더 보고 싶네~ / 소라: 지상으로 임무 나가셨다고 들었는데, / 소라: 언제쯤 돌아오시려나~

### D1__110__061 (A2_0473)

- 원 rationale: 상태: 인간일 때도 자신과 미카는 늘 함께였다고 벨로타가 말한다 / 선후·근거: 니케가 되기 이전인 인간 시절의 상태임을 대사에서 직접 밝힌다
- Neon bidirectional:BIDIRECTIONAL_WRONG — anchor_02 L106~107: 벨로타: 가령 나랑 미카는 인간일 때도 늘 함께였고. / 벨로타: 그 상태가 니케일 때도 이어져 왔잖아?

### D1__139__001 (A2_0475)

- 원 rationale: 상태: 처음 만난 날 서로 이름을 밝히고 함께 앱솔루트 스쿼드의 동료가 된다 / 선후·근거: 앱솔루트 스쿼드 제안을 들었던 첫 만남이자 결성 날의 일로 absolute_14 회상에서 성립하고 absolute_05에서 다시 회고한다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — absolute_15 L94~95: 엠마: 내 동료들은 분명히~ 살아 있을 거거든. / 엠마: [우린] 앱솔루트니까.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — hotel_11 L35~37: 엠마: 후후, 그야~ 오늘은 너희들을 깜짝 놀라게 해 주고 싶었으니까? / 베스티: 그, 그럼. 오늘은 뭘 하는 건데? / 엠마: 후후, 팀의 사기 진작을 위한 모임이랄까.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — eunhwa_04 L127~128: 엠마: 우리한테도 자세한 얘긴 들려 줘야지. / 엠마: 올빼미들한텐 그렇게 잘해 줬다면서, 스쿼드 동료한테 이러기야?

### D1__100__025 (A2_0482)

- 원 rationale: 상태: 상관·부하라며 선을 긋는 헬름의 말을 들은 앵커가 실망해 헬름에게 뭔가를 집어던진 뒤 등을 돌려 뛰어간다 / 선후·근거: 같은 장면(helm_01) 직전 줄에서 친구 아니냐고 한 주장(D1__100__023)이 부정당한 직후 다툼 행동으로 전환된다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — helm_01 L141~147: 헬름: 나는 상관이고, 너희는 부하야. / 앵커: ···그렇구나. / 앵커는 품을 뒤적거렸다. / 그리고 뭔가를 헬름에게 집어던졌다! / 철퍽! / 헬름: !! / 앵커는 등을 돌려 뛰어갔다.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — helm_01 L167~169: 헬름: 내 얼굴에 부, 붙어있는 게. 뭐, 뭐뭔지 알려줄 수 있어? / [CHOICE_START] /   [OPTION TEXT="불가사리."]

### D1__056__065 (A2_0483)

- 원 rationale: 상태: 토커티브가 인디빌리아와 함께 공격하러 가되 마리안은 건드리지 말라고 조건을 걸며 명령이 아니라 협조를 바라는 것이라고 말한다 / 선후·근거: 연표 490(main_24_18 기준)의 연합 이후 연표 540(last_kingdom_23 L38-41)에서 토커티브가 인디빌리아에게 조건부 협조를 요청한다

### D1__121__049 (A2_0485)

- 원 rationale: 상태: 진행자가 루비(밀크)가 회심의 펀치 한 방으로 마린에게 복수에 성공했다고 이변의 승리를 선언한다 / 선후·근거: 늘 약하던 과거 전적(앞 기록 D1__121__048)에서 이번 경기 복수 성공으로 바뀌었다고 직접 말한다

### DR1__008__041 (A2_0487)

- 원 rationale: 상태: 경계를 풀지 말라는 라피에게 지휘관이 랩칠리언은 우리 친구이니 괜찮다고 말한다 / 선후·근거: main_27_00 선택지 한 갈래(branch)에서만 나오는 발언이므로 사슬 밖 standalone으로 둔다
- Neon claimants:WRONG_CLAIMANT — main_27_00 L60~60: 랩칠리언: 와! 친구들! 정말 오랜만이다!
- Neon claimants:WRONG_CLAIMANT — main_27_00 L203~203: 랩칠리언: 그리고 내 가장 소중한 친구! 지휘관!

### D1__129__060 (A2_0489)

- 원 rationale: 상태: 과거 회상에서 길로틴이 클로이를 자신의 하나뿐인 벗이라고 부른다 / 선후·근거: D1__129__057 이후 도심 총기 난사 사건 직후의 회상인 ice_dragon_saga_14와 ice_dragon_saga_23에서 거듭 클로이를 하나뿐인 벗으로 지칭한다
- Neon record_whole:SAME_STATE_SPLIT — ice_dragon_saga_14 L21~22: 길로틴: 그리고···. / 길로틴: 하나뿐인 벗, 클로이를··· 내 손으로 다치게 만들었다···.
- Neon record_whole:SAME_STATE_SPLIT — ice_dragon_saga_23 L14~15: 길로틴: 그리고···. / 길로틴: 하나뿐인 벗, 클로이를··· 내 손으로 다치게 만들었다···.

### D1__130__021 (A2_0491)

- 원 rationale: 상태: 리오가 테트라 니케 아이돌 오디션 참가 티켓을 건네준 라피에게 열심히 해보겠다며 진심으로 고맙다고 거듭 감사를 표한다 / 선후·근거: 앞 기록 D1__130__018과 같은 장면 앞 기록 D1__130__020 직후 리오가 감사를 밝힌다

### D1__101__041 (A2_0496)

- 원 rationale: 상태: 축제 교정에서 간식을 사 먹는 라이가 통합 P반의 학생들로 묘사된다 / 선후·근거: 선택 경로 그래프가 있는 2x2_love_2ch에서 첫 장면 분기 경로(2x2_love_2ch_17 이하) 안에 속한 장면이므로 branch 독립 기록으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — 2x2_love_2ch_28 L78~82: 라이: 좀 더 달콤한 건 없어? / 라이: 디저트 먹고 싶은데. / 에이미: 꼬치 먹고, 다른 곳도 둘러봐요. / 아인: 으으으···! 내일 진짜 재미있겠다! / 저 멀리서 보이는 통합 P반의 학생들.
- Neon context_scope:WRONG_CONTEXT_SCOPE — 2x2_love_2ch_01 L7~7: 프리바티: 오늘 저는 통합 P반의 담임으로서 마지막 출근 날입니다.
- Neon context_scope:WRONG_CONTEXT_SCOPE — 2x2_love_2ch_01 L21~21: 라이: 또 같이 놀자!

### D1__129__035 (A2_0497)

- 원 rationale: 상태: 볼륨의 매니저가 되어 달라는 머스탱의 요청을 지휘관이 알겠다며 수락한다 / 선후·근거: 같은 장면의 요청 D1__129__034 뒤에 지휘관의 수락으로 매니저 담당이 결정된다
- Neon relation_type:WRONG_RELATION_TYPE — volume_00 L78~78: 그러니 Commander지휘관이 볼륨의 매니저가 되어 주세Yo!
- Neon relation_type:WRONG_RELATION_TYPE — volume_00 L122~122: 그럼 Commander 지휘관 아니, Manager 지휘관만 믿겠습니Da!
- Neon relation_type:WRONG_RELATION_TYPE — volume_00 L125~125: 알겠어

### D1__117__079 (A2_0498)

- 원 rationale: 상태: 직설적인 애정 표현을 처음 들어 좋았다는 탈로스가 킬로에게 사랑한다고 말한다 / 선후·근거: 며칠 전 크라운 왕국 시점의 회상 장면에서 나온 직설적 애정 표현이다
- Neon record_whole:SAME_STATE_SPLIT — goddess_fall_05 L44~46: T.A.L.O.S.: 그와 같은 직설적인 애정 표현은 처음 들어봤습니다. 좋았습니다. / 차임: 좋았냐? 응? / T.A.L.O.S.: 사랑합니다, 킬로.
- Neon record_whole:SAME_STATE_SPLIT — goddess_fall_14 L56~57: 킬로: 저 부하 좀 영입해 주시면 안 되나요? 저 빼고 다 한자리하고 있어서, 일반 백성은 좀 외롭네요. / T.A.L.O.S.: 킬로에겐 제가 있지 않습니까.
- Neon record_whole:SAME_STATE_SPLIT — last_kingdom_31 L99~103: T.A.L.O.S.: 킬로는 저의 유일한 파일럿이자. / T.A.L.O.S.: 제가 자랑스러워하는. / T.A.L.O.S.: 저의. / T.A.L.O.S.: 연산 중. / T.A.L.O.S.: 살아갈 이유입니다.

### D1__081__027 (A2_0505)

- 원 rationale: 상태: 검의 극의에 오른 에고비스타가 바스러져 사라지기 직전, 지금의 자신이라면 홍련과 검의 대화를 나눌 수 있었을지도 모르겠다며 참으로 아쉽다고 교감에 대한 아쉬움을 밝힌다 / 선후·근거: 같은 main_story__chapter_50의 01장면에서 홍련을 치러 가겠다고 적대 의사를 보였으나(D1__081__026) 10장면에서 검의 극의를 깨달은 뒤 검의 대화를 나누지 못한 것을 아쉬워하는 태도로 바뀌며, 검의 대화라는 비유적 표현에서 호의적 교감 열망을 읽어야 하므로 가능성으로 판정한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — chapter_50_10 L377~377: 에고비스타: 고맙네. 덕분에 이 경지에까지 오를 수 있었네.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — chapter_50_10 L381~383: 에고비스타: 아아··· 지금의 본인이라면. / 에고비스타: 홍련과 검의 대화를 나눌 수 있었을지도 모르겠군. / 에고비스타: 참으로··· 아쉬워.

### D1__047__018 (A2_0506)

- 원 rationale: 상태: 스노우 화이트가 홍련·라푼젤과 함께 전투에 나서며 파이오니아 스쿼드로 호명한다 / 선후·근거: 지상에서 동료들과 재회해 파이오니아 이름을 받은 시점(D1__047__017) 이후 세 사람이 파이오니아 스쿼드로 함께 싸운다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_26_01 L415~416: 라피: 혹시 과거에도 너희 스쿼드의 이름이 [파이오니아]였나? / 라푼젤: 아뇨. 이건 지상에서 두 분을 다시 만났을 때 받은 이름이에요. 원래 이름은···.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — last_kingdom_20 L39~43: 스노우 화이트: 이야기는 나중이다. 가자. / 홍련: 그래. 가세나. / 라푼젤: 막아내죠. / 스노우 화이트: 파이오니아 스쿼드. 레디. / 스노우 화이트: 인카운터.

### DI2__004__016 (A2_0514)

- 원 rationale: 상태: 로산나가 자신에게 휘말려 고생하고 함께해 준 지휘관에게 고마워하며, 지휘관이 없었으면 자신도 여기 없었을 것이고 신세 진 것도 많으니 옷 한 벌을 제대로 지어주겠다고 거듭 밝힌다 / 선후·근거: 앞 기록 DI2__004__011 뒤 queen's_order_11에서 감사를 표하고, 폭력 사건을 머스탱 쪽에서 처리해 주기로 한 뒤인 blabla_queensorder_002와 바빴던 때가 지난 blabla_queensorder_003에서 같은 감사를 되풀이한다
- Neon record_whole:SAME_STATE_SPLIT — queen's_order_07 L92~95: 로산나: 그거 알아? / 로산나: 내가 목을 맡긴 건 인간, 니케 생을 통틀어 단 한 번 밖에 없었어. / 로산나: 두 번째가 바로 미스터라고. / 로산나: 그러니 잘 부탁해.
- Neon record_whole:SAME_STATE_SPLIT — queen's_order_11 L80~80: 로산나: 함께해서 고마웠어.
- Neon record_whole:SAME_STATE_SPLIT — blabla_queensorder_002 L100~100: 우리 미스터 없었으면
- Neon record_whole:SAME_STATE_SPLIT — blabla_queensorder_002 L103~103: 나도 여기 없었을 거야~
- Neon record_whole:SAME_STATE_SPLIT — blabla_queensorder_003 L55~55: 미스터 옷 한 벌 제대로 지어줘야지 않겠어~?
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_queensorder_002 L46~46: 잉그리드가 머스탱과 이야기해서
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_queensorder_002 L52~52: 폭력 사건은 그쪽에서 처리해 주기로 했어

### D1__179__008 (A2_0515)

- 원 rationale: 상태: 리타가 자신이 탈출선을 만들 수 있다고 말했었다고 회고한다 / 선후·근거: bluewater_wisland_21 L129-L131에서 앞선 장면 bluewater_wisland_16 L17-L19의 탈출용 선박 설계·제작 가능 발표를 되짚는다
- Neon anchor:ANCHOR_INVALID — bluewater_wisland_16 L14~14: 리타: 실은 내 오늘 모두에게 발표할 게 있느니라.
- Neon anchor:ANCHOR_INVALID — bluewater_wisland_16 L17~19: 리타: 그래서 내가, 작업 도중 틈틈이 설계를 해 보았다. / 리타: 니케의 하중을 버틸 수 있으면서도. / 리타: 이 섬에 있는 재료만으로도 만들어낼 수 있는··· 탈출용 선박을.
- Neon anchor:ANCHOR_INVALID — bluewater_wisland_20 L3~5: 리타: ···좋다. / 리타: 이제 재료도 다 모였겠다, / 리타: 본격적으로 탈출용 선박을 만들어 보자꾸나!

### D1__055__023 (A2_0516)

- 원 rationale: 상태: 레비아탄이 자신들이 열심히 만들고 있는 것에 신데렐라를 재료로 쓰려 하기에 필요하며 그래서 죽어도 상관없었다고 신데렐라에게 밝힌다 / 선후·근거: main_33_05(연표 660, D1__055__022)에서 몸만 받아가겠다고 공격한 데 이어 main_34_09(연표 670)에서도 현재 만들고 있는 것의 재료로 삼으려는 목적을 유지하므로 official_timeline 순서의 continues로 잇는다. main_36_02(L21-L24)는 최초의 헬레틱이라는 최고의 재료가 있으면 새 지평을 열지 모른다고 생각했다며 같은 동기를 되짚는 회고라 이 기록에 넣는다(그 장면의 단념은 026)
- Neon record_whole:SAME_STATE_SPLIT — main_32_08 L70~72: 레비아탄: 우리한테 필요한 건 그것의 몸이지, 그것이 아냐. / 레비아탄: 그러니 그냥 열어. / 레비아탄: 죽어도 쓸 수 있거든~
- Neon record_whole:SAME_STATE_SPLIT — main_34_09 L24~26: 레비아탄: 정확히 얘기하면~ 너를 재료로 쓰면 좀 더 좋지 않을까~ 하는 거지. / 신데렐라: 나를 재료로 쓴다고? / 레비아탄: 응. 재료로. 그러니 네가 죽어도 상관없었어.
- Neon record_whole:SAME_STATE_SPLIT — main_36_02 L21~23: 그레이브: 신데렐라를 노린 이유는 그 때문인가. / 레비아탄: ···뭐. 나는 그랬어. / 레비아탄: 최초의 헬레틱이라는 최고의 재료가 있다면, 또 어떤 새로운 지평을 열지도 모른다고 생각했거든.
- Neon temporal_anchor:PAST_AS_PRESENT — main_36_02 L21~23: 그레이브: 신데렐라를 노린 이유는 그 때문인가. / 레비아탄: ···뭐. 나는 그랬어. / 레비아탄: 최초의 헬레틱이라는 최고의 재료가 있다면, 또 어떤 새로운 지평을 열지도 모른다고 생각했거든.
- Neon temporal_anchor:PAST_AS_PRESENT — main_36_02 L28~29: 레비아탄: 아무튼 지금은 둘 다 물 건너갔지. / 레비아탄: 너를 이길 수 있을 거란 생각은 안 들고, 우리 편이 돼줄 거란 생각도 안 들거든.

### D1__084__040 (A2_0517)

- 원 rationale: 상태: 율하가 어제 일은 피차 사고였던 것으로 치고 서로 잊자고 제안하며 입단속을 잘하고 엮이지 말자고 경고한다 / 선후·근거: yulha_01에서 처음 확인되는 율하의 사적 거리 두기 제안·경고다
- Neon relation_type:WRONG_RELATION_TYPE — yulha_01 L57~60: 율하: 됐어, 그럼 기억하지 마. / 율하: 잘 됐네. / 율하: 그럼 어제는 피차 '사고'였던 거니까. / 율하: 서로 잊는 걸로 하자고.
- Neon relation_type:WRONG_RELATION_TYPE — yulha_01 L65~66: 율하: 미리 경고하는데, 입단속 잘 하는 게 좋을 거다. / 율하: 엮이지 말자고. 알겠어?

### DR1__013__013 (A2_0520)

- 원 rationale: 상태: 나유타가 미러는 사라진 퀸을 포함해 누구도 모시지 않았으며 실체를 숨긴 채 퀸을 뒤에서 조종해 실제로 세계를 주무르고 싶었을 뿐이라고 말한다 / 선후·근거: chapter_50_28에서 이전 퀸이 사라진 뒤 과거 관계를 평한 회고로 DR1__013__010의 참모 주장과 부딪히며 성립 시점은 특정되지 않는다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — chapter_49_04 L57~58: 미러: 당신의 말은 인상적이네요. 퀸께서 저를 불쾌해한다는 말. / 미러: 저는 오랫동안 퀸의 참모로-
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — chapter_50_28 L166~170: 나유타: 모시던 퀸이 사라지자 바로 갈아타는군. / 미러: 너무 그렇게 나쁘게 말하지 말아요. 제 목적은 언제나 단순했으니까. / 나유타: 그래. 미러 소저는 그 누구도 모시지 않았지. / 나유타: 그저 퀸을 뒤에서 조종하며 실제로 세계를 주무르고 싶었던 것뿐. / 나유타: 그 실체를 누구에게도 드러내지 않고 말이오.

### D1__110__004 (A2_0524)

- 원 rationale: 상태: 벨로타가 지휘관에게 미카는 자신의 친구이며 미카와 친구로 있고 싶다고 밝힌다 / 선후·근거: 미카가 지휘관을 찾아오기 전 벨로타가 먼저 찾아왔던 회상 장면에서 밝힌 쌍방 친구 관계다
- Neon record_whole:SAME_STATE_SPLIT — mica_03 L140~141: 벨로타: 그야···. / 벨로타: 친구니까.
- Neon record_whole:SAME_STATE_SPLIT — mica_03 L146~146: 벨로타: 응. 난 걔랑 친구로 있고 싶은데.
- Neon record_whole:SAME_STATE_SPLIT — mica_03 L164~164: 벨로타: 아저씨. 미카는 내 친구야.

### D1__057__019 (A2_0526)

- 원 rationale: 상태: 엠마가 지휘관은 늘 자신들을 위해 많은 걸 해주고 싶어 한다고 말한다 / 선후·근거: blabla_emma_003 선택지 갈래 안인 L76-L78에서만 나오는 진술이므로 branch 독립 기록으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — blabla_emma_003 L160~160: 그러니까 지휘관이 우리를 소중하게 대해 주듯이
- Neon context_scope:WRONG_CONTEXT_SCOPE — blabla_emma_003 L187~187: 지휘관이 항상 우릴 챙기듯이

### D1__077__023 (A2_0530)

- 원 rationale: 상태: 동료와 인간을 벤 장화가 스스로 인류의 배신자이자 적이라 칭하며, 생의 마지막을 홍련과 검을 맞대다 끝내고 싶다고 예전부터 정했다면서 자신을 베지 않으면 계속 베고 다니겠다고 홍련을 압박한다 / 선후·근거: 평온하던 new_year_new_sword_03·06 뒤 내일 임무 합의를 깨고 벌어진 new_year_new_sword_12 장면에서 다정한 언니의 태도가 결투 강요로 바뀐다
- Neon anchor:ANCHOR_INVALID — new_year_new_sword_12 L62~65: 장화: 우리 련이가 마지막을 지어줄 때까지. / 장화: 이걸 눈에 가리고서 뭐라도 열심히 베고 있어야지. / 장화: 그것이 랩쳐든··· 인간이든···. / 장화: 그래야 내 동생의 검이 망설임 없이 이 목을 향해 올 테니까.

### D1__121__050 (A2_0534)

- 원 rationale: 상태: 언더 아레나 대결에서 마린이 링 위에 쓰러져 카운트가 끝나고 마이크를 든 남자가 밀크의 손을 들어 밀크의 승리가 확정된다 / 선후·근거: 같은 이야기 뒤 장면(clay_more_09)에서 매번 패배하던 앞 기록 D1__121__047과 달리 경기 승리가 성립한다

### D1__129__049 (A2_0537)

- 원 rationale: 상태: 선택지 갈래에서 Hi babe라고 인사한 지휘관에게 볼륨이 이래야 자신의 매니저라며 만족감을 드러낸다 / 선후·근거: blabla_volume_006의 선택지 한 갈래에서 확인되는 만족 표현이다
- Neon context_scope:WRONG_CONTEXT_SCOPE — blabla_volume_006 L4~4: Hi Honey~
- Neon context_scope:WRONG_CONTEXT_SCOPE — blabla_volume_006 L28~28: 이래야 내 매니저지~
- Neon context_scope:WRONG_CONTEXT_SCOPE — blabla_volume_006 L31~31: [OPTION TEXT="Hi babe~"]
- Neon context_scope:WRONG_CONTEXT_SCOPE — blabla_volume_006 L36~36: So lovely~
- Neon context_scope:WRONG_CONTEXT_SCOPE — blabla_volume_006 L39~39: 매일 그렇게 불러줘

### D1__110__007 (A2_0547)

- 원 rationale: 상태: 미카가 벨로타를 여태까지 자신에게 유일했던 소중한 친구라고 거듭 부른다 / 선후·근거: 앞 기록 D1__110__001의 니케가 되기 전 고아원 시절 친분에서 이어져 mica_00부터 mica_03 L105까지 같은 친구 인식이 되풀이된다
- Neon record_whole:SAME_STATE_SPLIT — mica_00 L3~4: 제겐 소중한 친구가 한 명 있습니다. / 이름은 벨로타!
- Neon record_whole:SAME_STATE_SPLIT — mica_02 L63~63: 미카: 전 여태까지 친구는 벨로타밖에 없어서···.
- Neon record_whole:SAME_STATE_SPLIT — mica_03 L105~105: 미카: 그거야··· 친구니까요.

### D1__063__026 (A2_0551)

- 원 rationale: 상태: 모리가 헨젤에게 그레텔이 헨젤은 무서운 것을 본 것처럼 자신을 마주보지 않고 피해서 그레텔을 미워할지도 모른다고 생각하고 있음을 전한다 / 선후·근거: gingerbreadhouse_11(12번째) L57-64에서 제3자 모리가 전한 헨젤→그레텔 방향의 오해 진술이다
- Neon claimants:WRONG_CLAIMANT — gingerbreadhouse_11 L57~58: 모리: 그레텔도 그러던데. / 모리: 헨젤이 그레텔을 미워할지도 모른다고.
- Neon claimants:WRONG_CLAIMANT — gingerbreadhouse_11 L62~64: 모리: 헨젤이 그레텔을 마주보지 않는다고 했어. / 헨젤: !! / 모리: 무서운 걸··· 본 것처럼 피한다고 했어.
- Neon claimants:WRONG_CLAIMANT — gingerbreadhouse_11 L70~71: 모리: 그렇다면 그 마음을 직접 말해보면 어때? / 모리: 서로 더 오해하고 멀어지기 전에.
- Neon record_whole:SAME_STATE_SPLIT — gingerbreadhouse_07 L66~68: 그레텔: 그레텔을 바라봐주지 않아. / 그레텔: 눈을 마주쳐도, 눈을 돌려 버려. / 그레텔: 무서운 걸··· 본 것처럼.
- Neon record_whole:SAME_STATE_SPLIT — gingerbreadhouse_07 L75~75: 그레텔: 그레텔을··· 싫어하는 거 같아.
- Neon record_whole:SAME_STATE_SPLIT — gingerbreadhouse_11 L57~58: 모리: 그레텔도 그러던데. / 모리: 헨젤이 그레텔을 미워할지도 모른다고.

### D1__172__009 (A2_0559)

- 원 rationale: 상태: 나유타가 자신이 선구자 부대의 네 번째 식객으로 금장발 소저와 같은 뜻을 품고 움직이며 상시 행동이나 정기 모임은 함께하지 않고 특별한 일이 있을 때만 모여 논의한다고 밝힌다 / 선후·근거: main_39_05의 현재 진술이며 금장발 소저라는 호칭에서 선구자 부대 구성원인 라푼젤을 추론해야 하므로 가능성으로 둔다
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_39_05 L6~8: 나유타: 소인은 선구자 부대의 네 번째 식객으로, 백설 소저, 금장발 소저, 홍련 소저와 같은 뜻을 품고 움직이고 있소. / 나유타: 그렇다고 하여 상시 행동을 같이하는 것은 아니외다. 정기 모임에도 참여하지 아니하고, 개인적으로 행동하오. / 나유타: 특별한 일이 있을 때만 함께 모여 논의하는 셈이라 할 수 있겠소.
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_39_05 L10~11: 라피: 믿기 어려운데. / 라피: 필그림을 사칭하는 것만큼 쉬운 게 없어서.

### D1__172__039 (A2_0561)

- 원 rationale: 상태: 자칼이 안대 쓴 애와 다시 붙으면 지기 싫어서 연습을 많이 했다며 다음에 붙으면 박살 내버릴 것이라고 다짐한다 / 선후·근거: 앞 기록 D1__172__038(연표 480) 이후인 main_40_12(연표 810)에서 다시 붙으면 지기 싫다고 밝혔으므로 공식 연표와 원문 모두 뒤다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_40_12 L15~16: 네온: 응? 누구랑요? / 자칼: 응! 안대 쓴 애랑, 마스크 쓴 애!
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_40_12 L14~18: 자칼: 다시 붙으면 지기 싫어! / 네온: 응? 누구랑요? / 자칼: 응! 안대 쓴 애랑, 마스크 쓴 애! / 네온: 그렇군요! / 자칼: 응! 다음에 붙으면, 박살? 내버릴 거야!

### DR1__007__067 (A2_0562)

- 원 rationale: 상태: 엔더슨이 아웃로 범죄자 출신인 이그조틱 스쿼드가 테러 단체 엔터 헤븐과 엮여 있다는 소문까지 있다고 전한다 / 선후·근거: d-outsiders_01에서 엮여 있다는 소문 표현으로부터 결탁·협력 관계를 추론하므로 가능성으로 두며, 다른 기록과 작중 선후 근거가 없어 독립 기록으로 둔다
- Neon bidirectional:BIDIRECTIONAL_WRONG — d-outsiders_01 L31~32: 엔더슨: 그들은 악명이 높지. / 엔더슨: 전원이 아웃로 범죄자 출신에,  엔터 헤븐과 엮여 있다는 소문까지 있다네.

### D1__047__022 (A2_0564)

- 원 rationale: 상태: 갓데스 스쿼드의 지휘관이 레드 후드가 승리의 여신이라는 상징인 갓데스 소속이라고 말한다 / 선후·근거: 첫 합류 장면(D1__047__020) 이후 현역 대원인 레드 후드의 처분 명령을 논의하는 red_ash_08 장면이다
- Neon record_whole:SAME_STATE_SPLIT — red_ash_08 L18~25: 지휘관: 상부에서 명령이 떨어졌다. / 지휘관: 레드 후드를 처분하라더군. / 릴리바이스: ···이럴 땐 결정이 빠르네요. / 지휘관: 침식에 대해 잘 알지 못하는 상황에서 불안요소를 안고 가고 싶지 않은 거야. / 지휘관: 그리고 레드 후드는 갓데스다. / 지휘관: 승리의 여신이라는 상징이 침식에 오염되었다는 사실이 밝혀지면 사기가 미친 듯이 떨어질 거라는 얘기야. / 릴리바이스: ···처분하되, 전사로 처리하라? / 지휘관: 그래.

### D1__128__028 (A2_0565)

- 원 rationale: 상태: 플로라가 몇 주간 묵묵히 정원일을 도와준 것과 먹을 것을 사러 다녀오겠다는 지휘관(꽃님)을 다정하신 분이라 부르며 감사하고, 메신저에서도 이 방 또한 간직할 만한 가치가 있다며 꽃님과 함께 나가지 않고 있겠다고 말한다 / 선후·근거: 앞 기록 D1__128__021에서 호칭이 꽃님으로 바뀐 뒤의 시점이며 정원 개방 마무리와 직후 대화에서 감사와 친밀감이 이어진다
- Neon record_whole:SAME_STATE_SPLIT — secret_garden_13 L166~167: 플로라: 후후, 다정하신 분. / 플로라: 감사합니다, 꽃님.
- Neon record_whole:SAME_STATE_SPLIT — blabla_secretgarden_004 L169~169: 그럼 저도 꽃님과 함께 나가지 않고 있겠습니다✿
- Neon record_whole:SAME_STATE_SPLIT — for_rest_14 L51~51: 플로라: 두 분껜 감사하고 있답니다, 후후.

### D1__061__031 (A2_0570)

- 원 rationale: 상태: 미세스 미스가 T.T.STAR의 이명이었던 '스마일 박스'가 현재 테트라 법무팀의 관리로 글을 올리는 즉시 지워지는 금지어·금기가 되었다고 말한다 / 선후·근거: 스마일 박스라 불리던 star_anis_17(연표 92) 이후 main_41_09(연표 830) 현재 그 이명이 금지어로 바뀐 상태를 밝힌다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_41_09 L107~109: 미세스 미스: 혹시나 싶어 스마일 박스라는 제목으로 글을 올렸는데, 2초 만에 지워지더구나. / 미세스 미스: 바로, 테트라 법무팀에서 연락이 왔었고. / 미세스 미스: 너희들의 이명이 금지어, 금기, 그 자체가 되었어.

### D1__133__004 (A2_0571)

- 원 rationale: 상태: 크러스트의 꿈속에서 브래디가 비슷한 맛만 나는 크러스트의 음식은 새롭지도 행복해지지도 않아 이제 먹을 이유가 없다며 자신을 위한 파티에서 빠지려 한다 / 선후·근거: true_flavor_00의 꿈 장면 속 관계이므로 정사 사슬 밖의 독립 기록으로 둔다

### D1__088__012 (A2_0573)

- 원 rationale: 상태: 도라는 루피가 자신보다 쇼핑몰 신상에 더 관심이 많다며 잘 지내보라는 말에 차라리 개와 고양이를 붙여 놓으라고 선을 긋는다 / 선후·근거: dolla_00의 선택지 한 갈래(L259)에서만 나오는 발언이라 사슬 밖 독립 기록으로 둔다

### DR1__021__049 (A2_0579)

- 원 rationale: 상태: 선택지 갈래에서 팬텀이 방주에서 가장 큰 도서관(방주 도서관)이 자신이 사서로 일하는 곳이라고 소개한다 / 선후·근거: persona_on_frontline_19의 선택지 옵션 안 대사라 branch 맥락으로 두고 arcane_archive_02와 결합해 방주 도서관으로 특정하므로 가능성으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — arcane_archive_02 L22~23: 팬텀: 우리는 베스트셀러 스쿼드. / 팬텀: 방주 도서관의 사서이자, 지식을 수호하는 숭고한 사명을 지닌 자들이오.

### D1__135__028 (A2_0583)

- 원 rationale: 상태: VII이 K에게 거는 기대가 아주 크다고 말한다 / 선후·근거: 도서관 증축 시기의 과거 회상 장면에서 VII이 K에 대한 기대를 밝힌다
- Neon relation_type:WRONG_RELATION_TYPE — lord_for_justice_09 L4~5: VII: 너에게 거는 기대가 아주 크다. / VII: 바꾸어 말하면, 그만큼 책임도 막중하다는 뜻이지.
- Neon relation_type:WRONG_RELATION_TYPE — lord_for_justice_09 L14~14: VII: 그것이 없다면, 네게 이 임무를 맡길 수 없다.

### D1__085__100 (A2_0588)

- 원 rationale: 상태: 잡았던 손을 놓은 뒤 소문 좀 나도 되지 않느냐는 지휘관의 말에 프리바티가 불편해서 싫다고 답한다 / 선후·근거: 2x2_love_2ch_00(L317-322) 선택지 갈래 안의 진술이다

### D1__129__034 (A2_0592)

- 원 rationale: 상태: 머스탱이 볼륨의 스케줄은 밀려 있고 매니저는 없는 비상사태라며 지휘관에게 볼륨의 매니저가 되어 달라고 요청한다 / 선후·근거: volume_00 도입부에서 지휘관이 매니저를 맡기 직전에 머스탱이 건넨 요청이다
- Neon relation_type:WRONG_RELATION_TYPE — volume_00 L75~75: 볼륨의 Schedule은 밀려있고 매니저는 없는 상태! 바로 비상사태 입니Da!
- Neon relation_type:WRONG_RELATION_TYPE — volume_00 L78~78: 그러니 Commander지휘관이 볼륨의 매니저가 되어 주세Yo!

### DR1__013__060 (A2_0594)

- 원 rationale: 상태: 히어로들 사이에서 소외감을 느낀 드레이크가 빌런 연합(신 빌런 연합)이 좋았다며 그립다고 말하고 지즈와 그레그레(그레이브)가 함께 왔는지 찾는다 / 선후·근거: chapter_49_06의 지즈·그레그레 언급을 great_villain_union_11의 신 빌런 연합 구성원 언급과 결합해 대상이 이어지며, 연표 852의 DR1__013__059 뒤에 오는 연표 960 장면에서 호감이 이어진다
- Neon record_whole:SAME_STATE_SPLIT — great_villain_union_14 L26~27: 드레이크: 빌런 연합이 없었다면 해내지 못했겠지. / 드레이크: 지금도 감사하고 있다.
- Neon record_whole:SAME_STATE_SPLIT — chapter_49_06 L117~118: 드레이크: 크윽···! 어딜보나 히어로 뿐이라 소외감을 느낀다···! / 드레이크: 하··· 빌런 연합··· 좋았지. 그립다.
- Neon record_whole:SAME_STATE_SPLIT — chapter_49_06 L126~127: 드레이크: 후후. 그래. / 드레이크: 외로운 나를 위해 빌런 연합이 왔다!!

### DR1__013__057 (A2_0604)

- 원 rationale: 상태: 그레이브가 드레이크를 신 빌런 연합의 리더라고 부른다 / 선후·근거: 같은 이야기 안 앞 장면 great_villain_union_11의 DR1__013__056 리더 복귀 뒤에 이어지는 great_villain_union_14에서 리더 지위가 재확인된다

### D1__131__073 (A2_0607)

- 원 rationale: 상태: 함께 일하는 것이 즐겁다는 지휘관의 말에 센티도 지휘관과 함께 일하는 것이 즐겁다고 화답한다 / 선후·근거: 같은 장면 앞부분의 D1__131__069 뒤에 이어지는 대화다
- Neon record_whole:SAME_STATE_SPLIT — centi_04 L64~65: 센티: 그런데 그 부분을 반장님이 잘 잡아 주신 덕에 저도 믿고 달릴 수 있었슴다! / 센티: 그러니까 오히려 제가 더 감삼다!!
- Neon record_whole:SAME_STATE_SPLIT — centi_04 L67~67: [OPTION TEXT="아니야! 내가 더 고맙지!"]
- Neon record_whole:SAME_STATE_SPLIT — centi_04 L124~124: [OPTION TEXT="센티와 함께 일하는 게 즐거워서 그래."]
- Neon record_whole:SAME_STATE_SPLIT — centi_04 L128~128: 센티: 그건 저도 그렇슴다!

### DR1__009__035 (A2_0608)

- 원 rationale: 상태: 그레이브가 더 이상 관에 누운 신데렐라를 보고 싶지 않다며 침대가 필요하면 비슷한 크기로 만들어 줄 테니 더는 관 안에 눕지 말라고 제안·당부한다 / 선후·근거: 관짝이_01에서 그레이브가 먼저 꺼낸 일방 제안이다
- Neon record_whole:SAME_STATE_SPLIT — old_tales_22 L113~114: 에이브: 나는 널 믿어. / 에이브: 무슨 일이 있어도 널 믿어.
- Neon record_whole:SAME_STATE_SPLIT — 관짝이_01 L346~349: 그레이브: 침대가 필요하면 만들어 주겠다. / 그레이브: 어떻게 해서든 이것과 비슷한 크기의 것을 만들겠다. / 그레이브: 그러니 더는 관 안에 눕지 마라. / 그레이브: 더 이상··· 관에 누운 널 보고 싶지 않다.

### D1__133__006 (A2_0610)

- 원 rationale: 상태: 크러스트가 오늘부터 주방을 닫고 요리 연구에 들어가겠다며 연구가 끝날 때까지 브래디의 주방 출입을 금지한다 / 선후·근거: 공식 연표 360(D1__133__001)의 스쿼드 협업 상태에서 연표 370의 true_flavor_00에 이르러 연구 기간 동안 브래디의 주방 출입을 제한한다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — true_flavor_00 L89~96: 크러스트: 나, 크러스트. / 크러스트: 오늘부터 주방을 닫고! / 크러스트: 요리 연구에 들어가겠어! / 브래디: ···갑자기? / 크러스트: 그리고 연구가 끝날 때까지. / 크러스트: 브래디는 주방에 출입 금지야! / 브래디: ··· ···. / 브래디: 에엑?

### D1__061__023 (A2_0612)

- 원 rationale: 상태: 프리카가 현재 T.T. STAR에 아니스도 없이 민트와 둘이서 해야 하는 상태임을 말한다 / 선후·근거: 같은 이야기 bitter_spice_00(1번째) 뒤에 이어지는 bitter_spice_07(8번째)에서 아니스가 빠진 상태가 유지된다

### D1__047__002 (A2_0613)

- 원 rationale: 상태: 크라운이 차임에게 당신의 왕의 뒷모습을 지켜보라고 명하고 차임이 알겠다고 복종한다 / 선후·근거: 첫 만남에서 왕·신하 관계가 성립한 회상(D1__047__001) 이후 시점인 chapter_50_15에서 이미 성립된 왕으로서 명령을 내린다
- Neon record_whole:SAME_STATE_SPLIT — last_kingdom_32 L53~57: 차임: 저는 이 목숨이 다 할 때까지 당신을 모시겠습니다. / 차임: 나의 왕이시여. / 크라운: ···차임이 안겨준 저의 사명. / 크라운: 기쁘게 받아들이겠습니다. / 크라운: 차임의 왕이 되겠습니다.
- Neon record_whole:SAME_STATE_SPLIT — chapter_50_15 L341~345: 크라운: 차임. / 크라운: 당신의 왕의 뒷모습을 지켜봐요. / 차임: ··· ···. / 차임: 알겠습니다요. / 크라운이 계속 걸어간다.

### D1__119__049 (A2_0619)

- 원 rationale: 상태: 실패한 선배라 미안하다던 아크레인저 레드가 그렇게 생각한 적 없다는 블랙의 대답을 듣고 눈물 난다며 고맙다고 한다 / 선후·근거: 같은 장면에서 레드의 사과(D1__119__012)와 블랙의 반박(D1__119__008) 뒤에 이어지는 응답이다
- Neon record_whole:SAME_STATE_SPLIT — ark_ranger_10 L59~61: 아크레인저 레드: 힘내라. / 아크레인저 레드: 내가 뭐 도와줄 수 있는 게 없네. / 아크레인저 레드: 실패한 선배라서 미안하다.
- Neon record_whole:SAME_STATE_SPLIT — ark_ranger_10 L64~64: 아크레인저 레드: ···눈물 나는구만. 고맙다.

### D1__072__046 (A2_0620)

- 원 rationale: 상태: 리틀 머메이드가 긴 외로움을 잊게 해 준 모리 일행을 친구라고 생각한다고 하고(unbreakable_sphere_10 L152), 모리에게 너는 정말 좋은 친구라고 말한다(unbreakable_sphere_12 L130) / 선후·근거: 09장면에서 손을 맞잡은 화해(006) 뒤 같은 이야기 10·12장면에서 리틀 머메이드가 모리를 친구로 지목한다. 3.3절대로 두 사람 사이 친구 관계 지칭은 쌍방이며 화자는 리틀 머메이드다
- Neon record_whole:SAME_STATE_SPLIT — unbreakable_sphere_10 L152~154: 리틀 머메이드: [이 긴 외로움을 잊게 해준 너희를··· 친구라고 생각하니까.] / 리틀 머메이드: [난 내 소중한 친구들을 반드시 구하고 싶어.] / 리틀 머메이드: [그러니 이해해 줘.]
- Neon record_whole:SAME_STATE_SPLIT — unbreakable_sphere_12 L129~131: 리틀 머메이드: [미안해. 모리.] / 리틀 머메이드: [너는 정말 좋은 친구고,] / 리틀 머메이드: [여전히 나는 내 좋은 친구들이  세상에 오래오래 살아 있었으면 좋겠어.]

### D1__112__010 (A2_0629)

- 원 rationale: 상태: 지휘관이 2시간 안에 신곡을 만들게 일을 벌이자 노이즈가 미쳤냐고 따지며 도움을 달랬더니 일을 이렇게 처리하면 어떡하냐고 반발한다 / 선후·근거: D1__112__009 뒤 같은 장면 후반부에서 신뢰하던 태도가 항의·갈등으로 바뀐다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — noise_03 L152~155: 노이즈: 뭔 짓이야 이게! / 노이즈: 신곡을 만드는 데 도움을 달랬더니 일을 이렇게 처리하면 어떡···!! / 노이즈: 바, 반드시 신곡을 만들 수 있다고 얘기한 게 이런 의미였어? / 노이즈: 사, 상식적으로 2시간 안에 곡을 만들 수 있을 리가 없잖아!
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — noise_03 L214~218: 노이즈: ···그래. / 노이즈: 한다. / 노이즈: 한다고 해! / 노이즈: 신곡! 쓴다고! / 노이즈: 쓰면 될 것 아냐!

### D1__110__006 (A2_0631)

- 원 rationale: 상태: 자신이 자꾸 미카에게 새장이자 족쇄가 된다고 자책하며, 미카가 밖으로 나가 자유롭고 행복해질 수 있도록 혼자 잠시 떨어질 테니 미카를 이끌어 달라고 지휘관에게 부탁한다 / 선후·근거: 미카가 찾아오기 전 벨로타가 지휘관을 찾아왔던 회상 장면에서 밝힌 배려와 일시적 거리 두기 결심이다
- Neon record_whole:SAME_STATE_SPLIT — mica_03 L140~141: 벨로타: 그야···. / 벨로타: 친구니까.
- Neon record_whole:SAME_STATE_SPLIT — mica_03 L146~146: 벨로타: 응. 난 걔랑 친구로 있고 싶은데.
- Neon record_whole:SAME_STATE_SPLIT — mica_03 L164~164: 벨로타: 아저씨. 미카는 내 친구야.

### D1__120__021 (A2_0636)

- 원 rationale: 상태: 에테르가 지난번에 조합한 불로불사약을 첫 실험체로서 먹어 달라고 제안하고, 건강검진에 협력해 혈액 채취 때 골수 일부, 내시경 때 내장 일부, MRI 때 뇌의 일부를 조금씩 달라고 요구한다 / 선후·근거: 앞 기록 D1__120__019와 D1__120__020 뒤로 이어지는 blabla_ether_004에서 다시 신체 실험 협력을 요구한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_ether_004 L34~34: 첫 실험체로써 먹어줄래?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_ether_004 L87~87: 혈액 채취할 때 골수 일부를
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_ether_004 L93~93: MRI 할 때는 뇌의 일부를
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_ether_004 L105~105: 대답할 가치조차 못 느끼겠다.

### D1__102__044 (A2_0639)

- 원 rationale: 상태: 여자 교복의 냄새를 맡고 허리춤에 대본 일로 학교에 둘 수 없으니 돌아가 달라는 말을 듣고 오해를 사, 학교 기숙사에 머물며 하던 이번 작전에서 빠지게 된다(학교에 소속된 적이 없어 소속 해제가 아니라 학교 체류의 끝이다) / 선후·근거: 앞 기록 D1__102__043의 기숙사 입소 뒤 교실 선택 경로로 이어진 배드 엔딩이며 이 장면에서는 학교라고만 불러 앞 장면과 결합해야 대상이 특정된다
- Neon relation_type:WRONG_RELATION_TYPE — 2x2_love_1ch_02 L68~69: 프리바티: 하지만, 그런 분을 학교에 둘 수는 없죠. / 프리바티: 죄송하지만, 돌아가 주셔야겠어요.
- Neon relation_type:WRONG_RELATION_TYPE — 2x2_love_1ch_02 L77~78: 여자 교복의 냄새를 맡고 허리춤에 대본 것으로 큰 오해를 사게 된 나는. / 결국 이번 작전에서 빠지게 되었다.

### D1__039__064 (A2_0640)

- 원 rationale: 상태: 거래를 수락한 직후 로산나가 그 약속을 녹화했다고 확인하고 사쿠라 일행이 떠나자, 도반은 물건을 집어던지며 뒷골목 깡패 자식들이 자신을 이렇게 만들었다고 격분한다 / 선후·근거: 같은 장면 L83의 거래 성립(D1__039__053) 뒤 L85~97에서 녹화 확인과 격분이 이어지므로 줄 순서대로 잇는다
- Neon progression:FALSE_CHANGE — main_44_15 L4~4: 도반: 미리 말해놓지만, 헛소리를 하는 순간 벌집이 될 줄 알아라.
- Neon progression:FALSE_CHANGE — main_44_15 L43~43: 도반: 빌어먹을 놈들이···! 감히 방주의 부사령관을 협박하다니 죽고 싶어 환장한 모양이군!
- Neon progression:FALSE_CHANGE — main_44_15 L79~79: 도반: 깡패 자식들이 잘도 지껄이는군.
- Neon progression:FALSE_CHANGE — main_44_15 L95~96: 도반: 빌어먹을! 빌어먹을! / 도반: 뒷골목 깡패 자식들이 나를! 나를···!!
- Neon prev_link_ids:FALSE_CHANGE — main_44_15 L4~4: 도반: 미리 말해놓지만, 헛소리를 하는 순간 벌집이 될 줄 알아라.
- Neon prev_link_ids:FALSE_CHANGE — main_44_15 L79~79: 도반: 깡패 자식들이 잘도 지껄이는군.

### D1__074__007 (A2_0645)

- 원 rationale: 상태: 스노우 화이트가 방주를 지키는 전투 중 사고 전환을 겪으며 향후 전투에서 매우 유의미한 도로시에 대한 정보는 남기되 함께한 추억은 필요하지 않다며 버린다 / 선후·근거: 방주 건립 이전 시절(white_memory_page_1001223 L14) 뒤 방주를 지키는 시점인 ark_guardian_24 L2-L11, L24-L28, L47에서 추억을 잃고 전투 정보만 남기는 상태로 바뀐다

### D1__138__048 (A2_0650)

- 원 rationale: 상태: 스카이가 걱정된다며 마중 나오고 실례된다며 궁금한 것을 억지로 캐묻지 않는 지휘관을 지금도 자상한 분으로 느끼며 믿고 따르려 한다고 밝힌다 / 선후·근거: D1__138__041의 첫 만남 인상과 D1__138__043에 이어 현재도 변함없는 신뢰를 직접 전한다
- Neon record_whole:SAME_STATE_SPLIT — sky_02 L63~66: 스카이: 강아지들은 믿고 따를 수 있는 존재를 주인으로 삼고 싶어 하고, / 스카이: 제 마음도 그것과 비슷하다는 걸요. / 스카이: 그래서 저는 캡틴···. / 스카이: 아니, 주인님을 믿고 따르니까 주인님이라고 부르는 거예요.
- Neon record_whole:SAME_STATE_SPLIT — sky_04 L102~102: 스카이: 전 캡틴처럼 자상하신 분을 믿고 따르려는 것 같아요.
- Neon record_whole:SAME_STATE_SPLIT — sky_04 L126~129: 스카이: 그리고 지금도 느껴요. / 스카이: 걱정된다고 마중까지 나와주시고, / 스카이: 실례된다고 궁금한 걸 억지로 캐묻지도 않으시고···. / 스카이: 역시 그때 제 생각은 틀리지 않았나 봐요.

### D1__080__021 (A2_0657)

- 원 rationale: 상태: 홍련이 과거에 수십 번은 이런 식으로 대화하며 함께 전투했을 거라고 짐작하자 엔더슨이 수십 번이 뭐냐며 수백, 수천 번은 될 거라고 바로 고쳐 말한다(L60) / 선후·근거: 공식 연표 960인 chapter_49_09에서 홍련의 짐작(056) 바로 뒤의 정정이다. 과거 동행 전투를 두고 오간 문답이라 성립 시점 anchor가 없어 order_basis는 unknown으로 두고 줄 순서만 적는다
- Neon progression:FALSE_CHANGE — chapter_49_09 L59~60: 홍련: 아마도 과거에, 수십 번은 이런 식으로 대화를 나누며 전투했겠지. / 엔더슨: ···수십 번이 뭐야. 수백, 수천 번은 될 거다.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — chapter_49_09 L59~60: 홍련: 아마도 과거에, 수십 번은 이런 식으로 대화를 나누며 전투했겠지. / 엔더슨: ···수십 번이 뭐야. 수백, 수천 번은 될 거다.

### D1__050__005 (A2_0658)

- 원 rationale: 상태: 지휘관이 그레이브에게 자신은 절대(그레이브를 배신하고 해치는) 인간이 되지 않겠다고 다짐하고 그레이브가 그래라며 받아들인다 / 선후·근거: main_29_15(연표 620)의 사진 삭제 다짐 뒤에 main_30_08(연표 630)에서 상호 수락으로 성립한다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_30_02 L148~148: [OPTION TEXT="언노운과 약속했어. 사진을 지워주기로."]
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_30_08 L115~115: [OPTION TEXT="나는 절대. 인간이 되지 않을게."]

### D1__127__043 (A2_0659)

- 원 rationale: 상태: 그레이브가 아주 오래전 똑같이 생긴 누군가들이 있었다는 어렴풋한 기억 외에는 과거의 그레텔을 기억하지 못한다며 거듭 미안하다고 말한다 / 선후·근거: gingerbreadhouse_00과 gingerbreadhouse_02에서 현재 기억 상실 상태와 그레텔을 향한 미안함을 같은 화자가 반복해 밝힌다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — gingerbreadhouse_02 L32~36: 그레이브: 그렇··· 다. / 그레이브: 미안하다. 과거는 기억하지 못한다. / 헨젤: 기억을··· 못해? / 그레텔: 헨젤과 그레텔도? / 그레이브: ···그렇다.

### D1__083__003 (A2_0662)

- 원 rationale: 상태: 나유타가 요한에게 마리안을 퀸으로 만드는 데 힘을 빌려 달라고 요청하면서도, 마리안이 말한 모두가 모두를 사랑하는 세계가 올 것이라 믿느냐는 질문에 그럴 리가 있겠느냐고 부정하며 이기기 위해선 무슨 일이든 하겠다고 밝힌다 / 선후·근거: 앞 기록 D1__083__002(연표 820)보다 뒤인 연표 840 장면(goddess_fall_15 L28-L39)에서 마리안이 말한 세계가 올 것이라는 믿음을 부정한다

### D1__041__040 (A2_0670)

- 원 rationale: 상태: 도반이 방주가 갓데스 스쿼드를 버렸다는 도로시의 말에 너희가 방주를 버렸다며, 갓데스 스쿼드가 방주의 절반과 최고 권력자의 자리, 병력과 자원을 요구하며 무력으로 협박하다 방주의 힘에 막혀 패배한 뒤 도망쳤다고 반박한다 / 선후·근거: main_46_12(연표 920)에서 도로시의 앞선 배척 주장(D1__041__047)을 정면으로 부정하나 도반이 내세운 허위 과거사에는 실제 성립 시점이 없어 순서는 미상으로 둔다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_46_12 L164~165: 도로시: 왜 우릴 버렸나요? / 도반: 무슨 소리지? 너희가 방주를 버리지 않았나.

### D1__138__043 (A2_0671)

- 원 rationale: 상태: 스카이가 지휘관 앞에서 강아지가 믿고 따를 존재를 주인으로 삼고 싶어 하듯 자신의 마음도 비슷하며 지휘관을 믿고 따른다고 밝힌다 / 선후·근거: 같은 이야기에서 전날 동물 보호소에 다녀온 D1__138__042 뒤에 이어 지휘관 본인 앞에서 직접 밝힌다
- Neon record_whole:SAME_STATE_SPLIT — sky_01 L75~76: 스카이: 그리고 캡틴을 생각하는 제 마음이, / 스카이: 주인을 생각하는 강아지의 마음과 같다는 것도 알겠어요.
- Neon record_whole:SAME_STATE_SPLIT — sky_02 L61~66: 스카이: 어제 강아지들의 마음을 알고 싶어서, 동물 보호소에 잠깐 다녀왔어요. / 스카이: 그리고 알게 됐죠. / 스카이: 강아지들은 믿고 따를 수 있는 존재를 주인으로 삼고 싶어 하고, / 스카이: 제 마음도 그것과 비슷하다는 걸요. / 스카이: 그래서 저는 캡틴···. / 스카이: 아니, 주인님을 믿고 따르니까 주인님이라고 부르는 거예요.

### D1__074__036 (A2_0685)

- 원 rationale: 상태: 세르반이 지휘관에게 자신 대신 지상에서 모종을 가져와 주면 앞으로 자기 지분의 절반을 나누어 주겠다고 조건부 사업 협력을 제안한다 / 선후·근거: 세르반_02 L92 선택지의 두 번째 옵션 갈래에서 앞선 제안(L85-L90)을 첫 기록(initial)으로 둔다
- Neon bidirectional:BIDIRECTIONAL_WRONG — 세르반_02 L86~86: 후배님이 저 대신 모종을 가져와 주시면
- Neon bidirectional:BIDIRECTIONAL_WRONG — 세르반_02 L89~89: 앞으로 제 지분의 절반을 나누어 드리겠습니다
- Neon bidirectional:BIDIRECTIONAL_WRONG — 세르반_02 L101~101: [OPTION TEXT="내키지 않는데"]
- Neon context_scope:WRONG_CONTEXT_SCOPE — 세르반_02 L86~86: 후배님이 저 대신 모종을 가져와 주시면
- Neon context_scope:WRONG_CONTEXT_SCOPE — 세르반_02 L89~89: 앞으로 제 지분의 절반을 나누어 드리겠습니다
- Neon context_scope:WRONG_CONTEXT_SCOPE — 세르반_02 L92~92: [CHOICE_START]

### D1__059__010 (A2_0701)

- 원 rationale: 상태: 등 돌리고 떠나는 레드 후드에게 가지 말라고 매달려도(L168-L173) 레드 후드가 걸어가자 스노우 화이트가 가서 혼자 외롭게 죽으라며 나쁜 놈, 거짓말쟁이, 진짜 싫다고 외친다(L182-L186) / 선후·근거: 같은 이야기 앞선 red_ash_06·08의 잔류 약속과 애착에서 red_ash_13의 일방 결별 순간 미움으로 바뀐다. 같은 장면 끝(L188-L191)에서 다시 가지 말라고 애원하는 변화는 따로 둔다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — red_ash_13 L168~172: 스노우 화이트: 레드 후드! 가지 마요! / 스노우 화이트: 여기에 있어요! 예!? / 스노우 화이트: 내, 내가 쏠게요! 내가 쏘면 되잖아요! / 스노우 화이트: 아, 안 울 수 있어요! 표정 하나 안 바꾸고 쏠 수 있어요! / 스노우 화이트: 그러니까 가지 마요! 가지 말라고!!
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — red_ash_13 L188~191: 스노우 화이트: ···!! / 스노우 화이트: 레드··· 후드···! / 스노우 화이트: 으··· 가지··· 마요···. / 스노우 화이트: 가지 마···.

### D1__171__006 (A2_0704)

- 원 rationale: 상태: 지휘관이 자신들은 니힐리스타, 리버렐리오, 인디빌리아와 싸우거나 만나봤고 일부는 이기기까지 했다고 말한다 / 선후·근거: main_33_08 L208-L219에서 여러 헬레틱과의 과거 조우·교전을 묶어 말하므로 단일 성립 장면을 지정하지 않고 standalone으로 둔다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_33_08 L209~209: [OPTION TEXT="니힐리스타, 리버렐리오, 인디빌리아."]
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_33_08 L213~213: [OPTION TEXT="우리는 그 헬레틱들과 싸우거나 만나봤고,"]
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_33_08 L217~217: [OPTION TEXT="일부는 이기기까지 했어."]

### DI2__003__048 (A2_0705)

- 원 rationale: 상태: 헬름이 주인장을 싫어하는 것이냐는 마스트의 말에 그런 말이 아니라고 부인한다 / 선후·근거: 같은 장면 앞 기록 DI2__003__047 바로 뒤에서 반박한다

### D1__173__039 (A2_0708)

- 원 rationale: 상태: 여사제가 과거 배드 드림의 마담에게 성하를 맡길 때 당시 V.T.C.의 모든 돈을 지급했다고 말한다(main_43_10 L110-L113) / 선후·근거: main_43_10 L107-L113에서 3년 전 성하를 맡길 때의 거래임을 밝힌다. 그 마담을 빅 마담으로 정하는 것은 다른 장면의 결합이다: 빅 마담 가게는 배드 드림에 있고(main_43_01 L60) 프린세스는 처음 2년을 빅 마담의 가게에서 지냈다(main_43_05 L71). 그래서 가능성으로 둔다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_43_10 L113~113: 여사제: 배, 배드 드림의 마담에게 성하를 맡길 때 지급했던 금액이··· 당시로서는 V.T.C.의 모든 돈이었습니다.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_43_10 L139~139: 여사제: 그 마담에게 돈을 냈다고는 하지만 쓰레기장의 존재들이라 당연히 약속이 지켜질 리가 없을거라 생각했습니다.

### D1__135__048 (A2_0709)

- 원 rationale: 상태: VII이 저지스는 정의로워야 하고 왕좌는 완전무결한 정의만을 위한 자리인데 자신이 믿어왔던 정의가 악이 되어 스스로 판결과 심판을 받아야 한다고 선언한다 / 선후·근거: 앞 기록 D1__135__047(06장면)에 이어 자신을 타겟으로 지목한 직후의 조금 전 일을 떠올린 회상이므로 script로 잇는다
- Neon relation_type:WRONG_RELATION_TYPE — lord_for_justice_07 L28~33: VII: [저지스]는 정의다. / VII: [저지스]는 정의로워야만 한다. / VII: 그러나 나는 [악]이다. / VII: 내가 지금껏 믿어왔던 정의가, 이제는 악이 되었다. / VII: 왕좌는 완전무결한 정의만을 위한 자리. / VII: ···나는 판결을 받아야 한다. 심판을 받아야 한다.
- Neon temporal_anchor:PAST_AS_PRESENT — lord_for_justice_07 L21~23: 말없이 입술을 깨무는 K를 보며, 조금 전 있었던 일을 떠올렸다. / VII: 이번 타겟은. / VII: 바로 나다.
- Neon progression:FALSE_CHANGE — lord_for_justice_06 L30~33: VII: 우리 [저지스]는 판결을 내린다. / VII: 우리 [저지스]는 정의를 실현한다. / VII: 우리 [저지스]는···. / VII: 정의다.
- Neon progression:FALSE_CHANGE — lord_for_justice_06 L70~72: VII: 이번 타겟은. / ···타겟을 지목했다. / VII: 바로 나다.
- Neon progression:FALSE_CHANGE — lord_for_justice_07 L28~33: VII: [저지스]는 정의다. / VII: [저지스]는 정의로워야만 한다. / VII: 그러나 나는 [악]이다. / VII: 내가 지금껏 믿어왔던 정의가, 이제는 악이 되었다. / VII: 왕좌는 완전무결한 정의만을 위한 자리. / VII: ···나는 판결을 받아야 한다. 심판을 받아야 한다.

### DR1__013__070 (A2_0712)

- 원 rationale: 상태: 방주에서 탈주했다는 킬로에게 크라운이 괜찮다며 지금은 크라운 왕국의 백성이라고 당당하게 얘기하라고 말한다 / 선후·근거: 연표 840의 DR1__013__069 뒤에 오는 chapter_50_03(연표 970)에서 백성 소속이 이어진다
- Neon record_whole:SAME_STATE_SPLIT — last_kingdom_00 L130~131: 크라운: 저희의 은혜를 입고 왕국에 발을 들이셨으니, / 크라운: 당신은 이제부터 이 크라운 왕국의 백성입니다.
- Neon record_whole:SAME_STATE_SPLIT — chapter_50_03 L399~399: 크라운: 괜찮습니다. 지금은 크라운 왕국의 백성이라고 당당하게 얘기하세요.

### D1__069__031 (A2_0716)

- 원 rationale: 상태: 프리카가 방송에서 민트와 딱히 불화까지는 아니라고 밝힌다 / 선후·근거: 앞서 bitter_spice_05에서 기사로 제기된 불화설을 화해 이후인 bitter_spice_14에서 당사자 프리카가 직접 부인한다
- Neon relation_type:WRONG_RELATION_TYPE — bitter_spice_14 L26~28: 프리카: 그렇네요. / 프리카: 저희가 이번 곡 작업하면서 많이 싸우긴 했거든요? / 프리카: 그런데 딱히 불화까지는 아니에요.

### D1__109__038 (A2_0718)

- 원 rationale: 상태: 지휘관이 자신은 베스티와 친한 친구가 아니었나 보다고 말한다 / 선후·근거: 같은 메신저 이야기의 뒤 장면에서 앞 기록 D1__109__036과 D1__109__037의 친구 진술과 반대되는 말을 한다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_vesti_008 L76~76: 나는 베스티랑 친한 친구가 아니었나 봐
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_vesti_008 L133~133: 농담이었어
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_vesti_008 L136~136: 농담이었다고

### D1__126__036 (A2_0719)

- 원 rationale: 상태: 나디아가 루마니와 한 팀을 하는 것이 싫다고 거절한다 / 선후·근거: 같은 장면 앞 기록 D1__126__035의 한 팀 선언 직후 곧바로 거부한다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — life_again_10 L62~65: 루마니: 아무튼 이번 이어달리기에선 너와 내가 한 팀이야. / 나디아: 네? 왜요? 싫어요. / 루마니: 싫어도 어쩔 수 없어. / 루마니: 난 네 재활 트레이너니까.

### D1__116__021 (A2_0725)

- 원 rationale: 상태: 쓰러져 있던 클레이에게 베이가 체념하지 말고 일어나라고 외쳐 몸을 일으키게 하고, 관중들의 야유와 집중되는 이목 속에서도 조금 떨어진 무대에서 클레이를 똑바로 바라보며 화려하게 치어리딩으로 응원한다 / 선후·근거: 12장면 회상과 직후 독백에서 클레이가 그날 리와인드에 들어가기로 결심했음이 드러나 입단 이전 초기 기록으로 둔다
- Neon temporal_anchor:PAST_AS_PRESENT — clay_more_12 L115~115: 여느 때와 같이 언더 아레나에서 경기를 뛰던 어느 날.
- Neon temporal_anchor:PAST_AS_PRESENT — clay_more_12 L152~153: 아··· 맞아. 이제야 떠올랐어. / 그때 처음으로 응원이란 걸 받아봤지.
- Neon temporal_anchor:PAST_AS_PRESENT — clay_more_12 L162~164: 클레이가 다시 눈을 뜨자. / 링 위에 쓰러져있는 밀크가, 아니. / 과거의 자신의 모습이 보였다.

### D1__066__020 (A2_0745)

- 원 rationale: 상태: 아니스가 자신 없이도 잘하고 있는 프리카와 민트에게 서운해하지 않고 자랑스러워하며, 이제 같은 멤버가 아니라 괜히 나서지 않지만 프리카가 강하다고 믿어 걱정하지 않고, 지상 탈환 후 다시 아이돌로 데뷔해 프리카와 함께 무대에 서고 싶어 한다 / 선후·근거: 은퇴 공연 전 갈등이던 main_38_08(연표 780)과 달리, 세 명일 때를 지나 민트·프리카가 둘만의 정식 앨범을 내며 활동하는 bitter_spice_01·bitter_spice_09와 지상 탈환 후 다시 아이돌 데뷔를 결심하는 blabla_anis_014에서 우호와 신뢰로 돌아선 상태가 확인된다
- Neon record_whole:SAME_STATE_SPLIT — star_anis_17 L89~90: 아니스: 아무것도 없는 나를 위해 계속 따라와 줬어. 부끄러워서 말한 적은 없지만 너무 고마워. 진짜 고마워. / 아니스: 미안해 얘들아. 고마워 얘들아. 너희가 있어서 견딜 수 있어.
- Neon record_whole:SAME_STATE_SPLIT — main_38_07 L32~34: 아니스: 알아. ···그리고 나오는 건 다 사고 있어. / 아니스: 굿즈 같은 것들도···. / 아니스: 프리카가 만든 액세서리도···.
- Neon record_whole:SAME_STATE_SPLIT — bitter_spice_01 L35~37: 아니스: 에이~ 둘이 잘하고 있다는데, 서운할 리가 없지. / 아니스: 나 그렇게 속 좁은 사람 아니라고. / 아니스는 자랑스럽다는 표정으로, TV 속의 민트와 프리카를 바라본다.
- Neon record_whole:SAME_STATE_SPLIT — bitter_spice_09 L56~57: 아니스: 뭐 됐어, 나는 걱정 안 해. / 아니스: 둘은 강하니까.

### D1__085__122 (A2_0757)

- 원 rationale: 상태: 율하가 사칭 피싱 문자임을 짚어 주자 프리바티가 지휘관이 아니었음을 깨닫고 오해였다고 인정한다 / 선후·근거: 앞 기록 D1__085__121 뒤 courthouse_02(L55-62)에서 오해를 시인한다
- Neon claimants:WRONG_CLAIMANT — courthouse_02 L55~58: 율하: 하아··· 이거 전형적인 피싱 문자 같은데. / 프리바티: 피, 피싱이요? / 프리바티: 그, 그럼 지휘관이 아니라···. / 율하: 그래. 사칭이라고.

### D1__129__051 (A2_0758)

- 원 rationale: 상태: 볼륨의 신곡 피처링 부탁에 지휘관이 절대 안 될 것 같다며 거절한다 / 선후·근거: 같은 장면의 제안 D1__129__050 바로 뒤에 이어진 거절이다

### D1__049__062 (A2_0760)

- 원 rationale: 상태: 찾아낸 해머링에게 드릴리가 바보같이 사니까 이 꼴이 난다고 타박하면서도 그렇게 사는 게 좋다고 인정하고(main_30_11 L87-L91), 위험하면 머리를 잘라 달라는 해머링에게 잘못되면 어쩌냐며 만류한다(main_30_12 L7-L11) / 선후·근거: 같은 30장 진행에서 main_30_05·30_06의 수색 다짐 뒤 main_30_11에서 해머링을 찾아내 수정을 떼어 내는 중에(실행은 063) 나온 말이라, 실종자를 찾던 상태에서 곁에 있는 해머링을 아끼고 만류하는 상태로 바뀐다
- Neon record_whole:SAME_STATE_SPLIT — main_30_06 L26~28: 드릴리: 말이라고. / 난 자리에서 일어나 드릴리의 옆에서 수정 더미를 뒤졌다. / 드릴리: 그런 녀석은 다시 찾아볼 수 없을 거야.
- Neon record_whole:SAME_STATE_SPLIT — main_30_06 L54~57: 드릴리: 착하지. / 드릴리: 너무할 정도로 착하지. / 드릴리: 그래서. / 드릴리: 그래서 그 바보 구해야 해.
- Neon record_whole:SAME_STATE_SPLIT — main_30_11 L87~91: 드릴리: 바보같이. / 드릴리: 그렇게 바보같이 사니까 이 꼴이 나는 거 아냐. / 해머링: 드릴리도 좋아하지 않··· 슴까···. / 해머링: 바보같이··· 사는 거···. / 드릴리: ···그래. 좋다.
- Neon record_whole:SAME_STATE_SPLIT — main_30_12 L9~11: 드릴리: 말 진짜 쉽게 하네. / 드릴리: 그러다 잘못되면. / 드릴리: 너야 죽으면 끝이지만, 나는.

### D1__130__053 (A2_0762)

- 원 rationale: 상태: 마나가 니케의 바디에 그것을 넣는 일은 너무 위험하며 니케 코어와 랩쳐 코어는 공존할 수 없다고 맞서며 그것이 좋은 일이냐고 반박한다 / 선후·근거: 같은 회상 장면 앞 기록 D1__130__052의 요구에 마나가 위험성을 들어 반발한다
- Neon anchor:ANCHOR_INVALID — unbreakable_sphere_21 L128~130: 지엔: 예전에 약속했던 것 기억해요? / 지엔: 내가 좋은 일 할 때, 한 번 도와달라고. / 지엔: 이번이 그때인 것 같은데.
- Neon anchor:ANCHOR_INVALID — unbreakable_sphere_21 L134~134: 마나: 니케의 바디에 저걸 넣는 일이, 좋은 일이라고요?

### D1__080__016 (A2_0770)

- 원 rationale: 상태: 사고 전환을 겪는 스노우 화이트의 머릿속에서 자발적 판단이 최우선이라 명령은 필요하지 않다며 지휘관(엔더슨)에 대한 정보를 버린다 / 선후·근거: 공식 연표 51인 ark_guardian_24에서 사고 전환 중 명령 관계를 끊고 정보를 버리는 과정이 지문으로 확인된다

### D1__085__082 (A2_0778)

- 원 rationale: 상태: 지휘관이 프리바티에게 부담임으로서 이 정도는 해야 한다고 협력 태도를 밝힌다 / 선후·근거: 병렬 루트 2x2_love_1ch_28 선택지 갈래 안 진술(L246-249)이다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — 2x2_love_1ch_28 L214~215: 어찌 되었든, 나는 지금 선생으로 학교에 와 있다. / 선생의 본분을 지켜야, 이 학교생활을 별일 없이 마무리할 수 있겠지.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — 2x2_love_1ch_28 L245~245: 프리바티: ···도와줘서 고마워요.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — 2x2_love_1ch_28 L247~247: [OPTION TEXT="부담임으로서 이 정도는 해야죠."]

### D1__064__030 (A2_0779)

- 원 rationale: 상태: 유사 방주에서 세이렌을 다시 본 레비아탄이 중요한 순간에 도망가 버렸으니 세이렌이 자신을 원망할 것이라고 추측한다 / 선후·근거: 연표 90(mudfish_07~12)에 세이렌의 호의·보호를 알던 상태에서 도주 사건을 거친 연표 850(main_42_02)에서 원망할 것이라는 추측으로 바뀐다
- Neon context_scope:WRONG_CONTEXT_SCOPE — main_42_02 L139~141: 세이렌. 세이렌이 여기 왜 있지? 진짜인가? 진짜라고 했는데. / 세이렌은 날 원망하겠지. 그렇게 중요한 순간에 도망가 버렸으니까. 생선구이 맛있었는데. 물거품 다루는 거 재밌었는데. / 세이렌을 보면 뭐라고 얘기해야 할까? 세이렌은 죽었어. 아무 소용없는 생각이야. 저건 가짜야. 진짜일지도 몰라.
- Neon progression:FALSE_CHANGE — main_42_02 L139~141: 세이렌. 세이렌이 여기 왜 있지? 진짜인가? 진짜라고 했는데. / 세이렌은 날 원망하겠지. 그렇게 중요한 순간에 도망가 버렸으니까. 생선구이 맛있었는데. 물거품 다루는 거 재밌었는데. / 세이렌을 보면 뭐라고 얘기해야 할까? 세이렌은 죽었어. 아무 소용없는 생각이야. 저건 가짜야. 진짜일지도 몰라.
- Neon progression:FALSE_CHANGE — main_42_02 L178~179: 레비아탄은 공중에서 돌고 있는 물거품의 안에서 / 자신의 눈을 바라보고 있는 리틀 머메이드와 눈을 마주쳤다.

### D1__138__023 (A2_0783)

- 원 rationale: 상태: 소라가 지휘관이 이제 자신의 머리부터 발끝까지 속속들이 전부 다 알고 있다고 말한다 / 선후·근거: 메신저 선택지 한 갈래에서만 나오는 대화라 독립 기록으로 둔다

### D1__133__007 (A2_0792)

- 원 rationale: 상태: 브래디가 크러스트가 내어 준 음식을 보며 안 그래도 크러스트가 해 준 음식이 그리웠다고 호감을 밝힌다 / 선후·근거: true_flavor_00 시점의 호감(D1__133__005) 뒤에 이어지는 같은 이야기의 true_flavor_04에서 크러스트의 음식을 그리워한다
- Neon record_whole:SAME_STATE_SPLIT — true_flavor_11 L4~6: 브래디: 음, 괜찮네. / 브래디: 모든 재료의 맛이 잘 어우러져 있어. / 브래디: 역시 크러스트야.
- Neon record_whole:SAME_STATE_SPLIT — true_flavor_04 L72~74: 브래디: 엄청 많이 했네? / 브래디: 안 그래도 크러스트가 해준 음식이 그리웠거든. / 브래디: 잘 먹을게.

### D1__104__017 (A2_0794)

- 원 rationale: 상태: 지휘관이 아르카나·에이미와 함께 이제는 익숙해진 통합 P반 교실로 등교해 학생들과 인사를 나눈다 / 선후·근거: 2x2_love_2ch_00의 학생·교정 선택지 갈래에서만 성립하는 배타 갈래 관계이므로 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — 2x2_love_1ch_03 L281~281: 프리바티: 재임 기간 동안 통합 P반을 맡게 된, 프리바티예요.
- Neon record_whole:SAME_STATE_SPLIT — 2x2_love_1ch_03 L308~308: 이번엔 학생으로서 여러분과 함께 수업을 듣게 되었습니다.
- Neon record_whole:SAME_STATE_SPLIT — 2x2_love_2ch_00 L171~171: 이제는 익숙해진 통합 P반의 모습과, 인사하는 학생들.

### D1__047__025 (A2_0803)

- 원 rationale: 상태: 작별 인사를 하러 스쿼드를 다시 찾은 레드 후드가 동료들 옆에는 있을 수 없다며 정식으로 작별 인사를 나누고 뒤돌아 떠난다 / 선후·근거: 같은 이야기 red_ash_17(D1__047__024)의 복귀 불가 상태에 이어 red_ash_26에서 정식 작별을 매듭짓고 스쿼드를 떠난다
- Neon record_whole:SAME_STATE_SPLIT — red_ash_13 L155~156: 레드 후드: 그러니 갈 거야. / 레드 후드: 가서··· 조용히 죽을 거야.
- Neon record_whole:SAME_STATE_SPLIT — red_ash_13 L173~173: 레드 후드는 말없이 등 돌린 채 걸어갔다.
- Neon record_whole:SAME_STATE_SPLIT — red_ash_26 L173~176: 레드 후드: 인사하러 왔어. / 레드 후드: 작별 인사. / 레드 후드: 아무리 생각해 봐도 너희들 옆은 안될 것 같아. / 레드 후드: 그래서, 인사하고 가려고.
- Neon record_whole:SAME_STATE_SPLIT — red_ash_26 L244~244: 레드 후드는 뒤돌아 걸어갔다.

### D1__107__002 (A2_0812)

- 원 rationale: 상태: 노벨이 지휘관을 왓슨이라 부르며 자신의 완벽한 파트너라고 지목한다 / 선후·근거: 앞 기록 D1__107__001 바로 다음 줄에서 같은 선택지 갈래 대화로 이어진다
- Neon bidirectional:BIDIRECTIONAL_WRONG — a.c.p.u._freeze_03 L126~126: [OPTION TEXT="같이 범인을 잡아내자!"]
- Neon bidirectional:BIDIRECTIONAL_WRONG — a.c.p.u._freeze_03 L127~127: 노벨: 역시 왓슨, 저의 완벽한 파트너인 것입니다!

### D1__110__051 (A2_0817)

- 원 rationale: 상태: 벨로타와 자신이 제일 친한 친구이며 하루의 절반 이상을 숙소에서 같이 붙어 있고 고민이 있을 때면 항상 침대에 같이 누워 고민한다고 미카가 말한다 / 선후·근거: 앞 기록 D1__110__015·D1__110__034에 이어 설온장 이후 이야기인 mica_snowbuddy에서도 제일 친한 친구 관계가 이어진다
- Neon record_whole:SAME_STATE_SPLIT — mica_04 L49~50: 미카: 앞으로 누구랑 친구가 돼도. / 미카: 벨로타가 내 첫 번째 친구인 건 변하지 않을 거야!
- Neon record_whole:SAME_STATE_SPLIT — mica_snowbuddy_02 L120~121: 미카: 벨로타와 저는 제일 친한 친구니까요! / 미카: 그리고 하루의 절반 이상을 같이 붙어있는걸요!
- Neon record_whole:SAME_STATE_SPLIT — mica_snowbuddy_03 L83~85: 미카: 벨로타라면 숙소에 있을 줄 알았어! / 미카: 하루에 절반 이상은 숙소에 있기도 하고. / 미카: 고민이 있을 땐, 항상 나랑 같이 침대에 누워서 고민하잖아.

### D1__094__031 (A2_0818)

- 원 rationale: 상태: D가 지휘관에 대한 흥미는 그대로이나 직접 확인한 모습이 지령과 너무 달라 지령 확인을 위해 동행을 여기까지 하겠다고 밝힌다 / 선후·근거: 앞 기록 D1__094__030에 이어 같은 이야기의 선형 진행에서 편견 해소에 뒤이어 지령을 재확인하려 동행을 멈춘다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — d_03 L157~158: D: 아니. 너에 대한 흥미는 아직 그대로다. / D: 하지만 다시 확인해야 할 것 같군.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — d_03 L163~166: D: 지령을. / D: 나에게 내려온 지령 속 네 모습과. / D: 내가 직접 확인한 네 모습이 너무나도 다르다. / D: 그래서 확인이 필요해.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — d_03 L181~185: D: 당장 널 죽이진 않겠지만. / D: 아직 안심하긴 이르다. / D: 동행은 우선 여기까지 하지. / D는 내 옆을 지나 걸어갔고. 나는 안도의 한숨과 함께 D의 뒤를 쫓았다. / 그렇게 D와 나의 섬뜩한 동행은 일단 마무리되었다.

### D1__043__005 (A2_0821)

- 원 rationale: 상태: 길로틴이 다시 지휘관을 벗이라 부르며 도움을 청하고 영혼의 맹약을 맺은 유일한 벗이라 일컫는다 / 선후·근거: 선형으로 이어지는 개인 메신저 이야기에서 002장면 말미의 절교 선언 뒤 003장면에서 다시 벗이라 부르고 006장면에서도 같은 벗 관계를 유지한다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — blabla_guillotine_002 L271~271: 아니 한때 [벗이었던] 자여
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — blabla_guillotine_002 L289~289: ···이후 길로틴은 한동안 방에 틀어박혀 나오지 않았다.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — blabla_guillotine_003 L40~40: 도움을 줄 수 있겠나?
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — blabla_guillotine_006 L13~13: 과연 나와 영혼의 맹약을 맺은
- Neon progression:FALSE_CHANGE — blabla_guillotine_002 L271~271: 아니 한때 [벗이었던] 자여
- Neon progression:FALSE_CHANGE — blabla_guillotine_003 L40~40: 도움을 줄 수 있겠나?
- Neon progression:FALSE_CHANGE — blabla_guillotine_006 L16~16: 유일한 벗이군

### D1__085__104 (A2_0830)

- 원 rationale: 상태: 지휘관이 어떻게 해야 프리바티와 술친구 다음 단계로 넘어갈 수 있을지 고민하며 관계 발전을 바란다 / 선후·근거: 2x2_love_2ch_17(L239-241) 선택지 갈래 안의 독백이다

### D1__079__040 (A2_0835)

- 원 rationale: 상태: 라푼젤은 레드 슈즈에게 자신이 먼저 한 발 앞서 인류의 희망이 될 테니 절대 포기하지 말고 꼭 따라와 그렇게 해 달라고 독려한다 / 선후·근거: old_tales_20에서 신데렐라에게 죽기 전 생전의 레드 슈즈에게 라푼젤이 건넨 독려다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — old_tales_20 L203~203: 신데렐라: 나는. 내가 레드 슈즈를 죽인 건 그럴 수 있는 거야?
- Neon temporal_anchor:PAST_AS_PRESENT — old_tales_20 L26~27: 레드 슈즈: 그냥 랩쳐와 같은 편이 되면 되는 것 아닌가? / 레드 슈즈: 침식의 시작은 니케를 잠깐 동안 마비시키는 보잘것없는 것이었어요.
- Neon temporal_anchor:PAST_AS_PRESENT — old_tales_20 L68~69: 레드 슈즈: 그게, 당신을 만든 거죠. / 레드 슈즈: 아나키오르라는, 이루 말할 수 없을 정도의 완벽한 결과물로 말이죠.

### DR1__018__004 (A2_0844)

- 원 rationale: 상태: 이름을 묻는 레드 후드에게 라피가 조용히 인식표를 내밀고 RR-15436이 이름이냐는 물음에 고개를 끄덕인다 / 선후·근거: DR1__018__002는 연표 80(footstep_walk_run_09)이고 이 기록의 red_ash_27은 연표 40이나, red_ash_27에서 핸드폰 날짜를 보고 30년 후라고 말하는 대사가 연표 80인 footstep_walk_run_13과 같은 만남을 재현하므로 footstep_walk_run 선형 진행(09 → 13)에 따라 뒤로 잇는다
- Neon record_whole:SAME_STATE_SPLIT — footstep_walk_run_08 L20~21: 요란한 양산형 니케: RR-15436. 맞지? / 라피: 그렇습니다.
- Neon record_whole:SAME_STATE_SPLIT — footstep_walk_run_13 L133~136: 라피는 조용히 인식표를 내밀었다. / 레드 후드: 양산형 니케···. ···RR-15436? 이게 이름이라고? / 라피는 고개를 끄덕였다. / 레드 후드: ···이게 진짜 이름일리가 없잖아.
- Neon record_whole:SAME_STATE_SPLIT — footstep_walk_run_13 L144~145: 라피: 라피. / 라피: 라피라고 합니다.

### D1__102__043 (A2_0850)

- 원 rationale: 상태: 지휘관이 에테르에게 받은 파일을 확인해 학교 기숙사에 들어가 생활해야 함을 알고 새 학기 전날 미미르 부속 고등학교 내부 기숙사에 들어와 지낸다(학교 안 거주이며 학생·교사로 소속된 것은 아니다) / 선후·근거: 같은 장면 앞부분 D1__102__042의 학교 투입 요청에 따라 기숙사에 들어온다
- Neon relation_type:WRONG_RELATION_TYPE — 2x2_love_1ch_01 L68~69: 나는 에테르에게 받은 파일을 확인했고. / 당분간 학교 기숙사에 들어가 생활해야 한다는 것을 알게 되었다.
- Neon relation_type:WRONG_RELATION_TYPE — 2x2_love_1ch_01 L145~146: 그리고 나는···. / 당분간 내가 지내야 하는 곳, 미미르 부속 고등학교 내부에 있는 기숙사로 들어왔다.

### D1__135__029 (A2_0852)

- 원 rationale: 상태: K가 과거 답이 정해져 있는 줄도 모르고 VII의 명령들을 어떻게 하면 더 완벽하고 효과적으로 수행할지 고민하며 판결을 내리겠다고 날뛰었다고 회고한다 / 선후·근거: 앞 기록 D1__135__027의 임무 수락 뒤 기록들에 남은 과거 임무 수행 시기를 말하므로 script로 잇는다
- Neon anchor:ANCHOR_INVALID — lord_for_justice_13 L41~45: K: ···너도 봤잖아? 그 기록들. / K: 누가 봐도 내가 더 나쁜 놈 아냐? / K: VII의 그런··· 미친 명령들을. / K: 나는 어떻게 하면 더 완벽하고 효과적으로 수행할 수 있을지 고민했어. / K: 답이 정해져 있는 줄도 모르고, [판결]을 내리겠다고 날뛰었어.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — lord_for_justice_09 L6~7: K: 정의를 실현하는 일이잖아? / K: 지금까지도 계속해 왔던 일이고, 그 무게도 잘 알고 있어.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — lord_for_justice_13 L41~45: K: ···너도 봤잖아? 그 기록들. / K: 누가 봐도 내가 더 나쁜 놈 아냐? / K: VII의 그런··· 미친 명령들을. / K: 나는 어떻게 하면 더 완벽하고 효과적으로 수행할 수 있을지 고민했어. / K: 답이 정해져 있는 줄도 모르고, [판결]을 내리겠다고 날뛰었어.

### D1__049__052 (A2_0855)

- 원 rationale: 상태: 그레이브가 지휘관 쪽으로 움직이려는 라피에게 위치를 이동하지 말고 자신을 믿으라고 요구한다 / 선후·근거: 같은 34장 앞 장면(main_34_05) 뒤 이어지는 main_34_07 L70-L72에서 전술적 신뢰를 요청한다
- Neon subject:DIRECTION_REVERSED — main_34_07 L70~73: 그레이브: 위치를 이동하지 마라. / 라피: ···! / 그레이브: 날 믿어라. / 라피: ···그래.
- Neon target:DIRECTION_REVERSED — main_34_07 L70~73: 그레이브: 위치를 이동하지 마라. / 라피: ···! / 그레이브: 날 믿어라. / 라피: ···그래.

### D1__171__007 (A2_0861)

- 원 rationale: 상태: 레비아탄이 니힐리스타, 리버렐리오, 인디빌리아와 싸우거나 만나봤고 일부는 이기기까지 했다는 지휘관의 말에 너희 같은 것들이 무슨 재주로 그랬겠냐며 헛소리하지 말라고 부정한다 / 선후·근거: 앞 기록 D1__171__006에 이어 L221-L222에서 부정하나 과거 사건의 성립 시점 anchor가 없으므로 unknown으로 잇는다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_33_08 L221~222: 레비아탄: 허, 헛소리하지 마. / 레비아탄: 너희 같은 것들이 무슨 재주로···.

### D1__135__057 (A2_0865)

- 원 rationale: 상태: K가 인간이 변한다는 점을 되게 싫어했었지만 이제는 신경 안 쓰기로 했다던 자신의 말을 떠올리며 그런 일도 있었다고 되새긴다 / 선후·근거: 앞 기록 D1__135__054의 과거 혐오 및 같은 이야기의 앞선 00장면 독백(앞 기록 D1__135__056) 뒤에 01장면에서 신경 쓰지 않기로 한 태도를 되짚으므로 script로 잇는다
- Neon record_whole:SAME_STATE_SPLIT — k_01 L93~95: K: 인간은 변해. 원래 인간이었던 니케도 마찬가지고. / K: 그래서··· 되게 싫어했었는데. / K: 이젠, 뭐. 신경 안 쓰기로 했어.
- Neon record_whole:SAME_STATE_SPLIT — lord_for_justice_13 L182~183: K: 어. / K: ···[예전]에는 그랬어.

### D1__071__039 (A2_0876)

- 원 rationale: 상태: 파피용이 노아에게 온리 원을 허니(지휘관)와 라피의 딸이라고 소개한다 / 선후·근거: chapter_47_01(연표 940) 라피의 재반박 주장 뒤인 chapter_50_27(연표 970)에서 제3자 파피용의 전언으로 이어진다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — chapter_50_27 L72~73: 요한: 수고 많았다. 고맙다. 지휘관. / 세실: 세상에.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — chapter_50_27 L98~99: 노아: 누구야. 가짜? / 파피용: 허니한테 연락온 거야? 둘이 뜨겁네~

### D1__080__008 (A2_0883)

- 원 rationale: 상태: 미러가 마리안은 자신을 싫어한다고 나유타에게 인정한다 / 선후·근거: 공식 연표 960인 chapter_49_04에서 마리안이 직접 불쾌감과 거부를 밝힌 상태가 연표 970인 chapter_50_28에서도 이어지고 있음을 미러가 진술한다

### D1__054__012 (A2_0886)

- 원 rationale: 상태: 그레이브가 깨어난 신데렐라는 과거 공포 대상이던 아나키오르였으나 지금은 아나키오르가 아니므로 사람들의 오해를 풀어야 한다고 말한다 / 선후·근거: 신데렐라가 깨어났다는 대사로 main_32_12 각성 이후 시점임이 드러난다

### D1__054__002 (A2_0891)

- 원 rationale: 상태: 에이브가 침식에 걸린 신데렐라가 현재 아나키오르라고 불리고 있으며 인류의 적이라고 전한다 / 선후·근거: 같은 이야기 old_tales의 앞선 장면 old_tales_08에서 아나키오르로 명명된 뒤 이어지는 old_tales_09에서 현재 그렇게 불리고 있다고 말한다

### D1__061__014 (A2_0892)

- 원 rationale: 상태: 네온이 미세스 미스에게 동료 아니스가 T.T.STAR의 멤버라고 소개한다 / 선후·근거: main_36_04(연표 750) 이후인 main_40_13(연표 810)에서 아니스를 T.T.STAR 멤버로 지목한다

### D1__135__037 (A2_0893)

- 원 rationale: 상태: X가 친근한 목소리를 지우고 싸늘한 목소리로 K의 말을 착각이라 규정하며 바로잡을 필요가 있다고 반박한다 / 선후·근거: 같은 00장면에서 앞 기록 D1__135__036의 사람 같다는 평가를 즉시 부정하므로 contradicts·script로 잇는다

### D1__039__017 (A2_0895)

- 원 rationale: 상태: 라이온은 E.H.가 이제 손을 씻고 중앙 정부의 개가 되기로 결정해 최근 방주 테러의 범인이 아니라고 말한다 / 선후·근거: 공식 연표 830(main_41_13) 뒤 공식 연표 870(main_44_12 L247-L249)에서 현재도 중앙 정부 밑에 있는 상태임을 재확인한다

### D1__071__036 (A2_0896)

- 원 rationale: 상태: 라피가 온리 원(퀸)을 '우리 아이', '나와 지휘관의 아이'라고 말한다 / 선후·근거: main_42_15(연표 850) 모녀 수락 뒤인 main_44_00(연표 870)과 chapter_47_01(연표 940, 아니스 반박 전 L121)에서 라피가 같은 모녀 관계를 되풀이해 주장한다

### D1__043__045 (A2_0899)

- 원 rationale: 상태: 지휘관이 아직 10년차가 되려면 한참 멀었다며 10년 전 중앙정부(조직) 일원으로 길로틴의 봉인 현장에 있었다는 주장을 반박한다 / 선후·근거: guillotine_00 L180-L194 주장 직후 L196 선택지의 첫 갈래(L197)에서 이어지는 반박이다
- Neon context_scope:WRONG_CONTEXT_SCOPE — guillotine_00 L197~197: [OPTION TEXT="아직 10년차가 되려면 한참 멀었는데"]
- Neon context_scope:WRONG_CONTEXT_SCOPE — guillotine_00 L199~199: [OPTION TEXT="중앙정부에 들어간지는 얼마 안 됐는데"]
- Neon temporal_anchor:PAST_AS_PRESENT — guillotine_00 L181~181: 10년 전
- Neon temporal_anchor:PAST_AS_PRESENT — guillotine_00 L197~197: [OPTION TEXT="아직 10년차가 되려면 한참 멀었는데"]

### D1__061__043 (A2_0902)

- 원 rationale: 상태: 자신에게도 상냥하게 이야기해 달라는 지즈에게 리틀 머메이드가 레비아탄은 지즈를 진짜 가족으로 여겨서 그렇게 대하는 것이라고 말한다 / 선후·근거: 레비아탄이 지즈를 가족이라 부른 main_39_00~main_41_00(연표 790~830) 이후인 main_42_06(연표 850)에서 리틀 머메이드가 그 가족 같은 유대를 짚는다

### DR1__013__023 (A2_0903)

- 원 rationale: 상태: 도로시가 늦기 전에 자신을 죽여 달라는 피나의 애원에 자신이 어떻게 그러냐며 못 한다고 거부한다 / 선후·근거: 같은 장면 over_zone_13에서 DR1__013__022의 죽여 달라는 요청 직후 이어지는 거절 대사다
- Neon progression:FALSE_CHANGE — over_zone_13 L24~33: 피나: 주, 주주주, 죽··· 여···! / 피나: 죽여 주···! / 도로시: 아··· 아아아···!! / 피나: 빠, 빨리···! 늦··· 기··· 전···! / 도로시: 모, 못해요! 제가, 제가 어떻게!! / 피나: 함께···! 싸워···! 영··· 광···! / 도로시: 으···! / 도로시: 으흑···! / 피나: 낙원···! 같이··· 으··· 면···! / 피나: 좋았···!
- Neon prev_link_ids:FALSE_CHANGE — over_zone_13 L24~33: 피나: 주, 주주주, 죽··· 여···! / 피나: 죽여 주···! / 도로시: 아··· 아아아···!! / 피나: 빠, 빨리···! 늦··· 기··· 전···! / 도로시: 모, 못해요! 제가, 제가 어떻게!! / 피나: 함께···! 싸워···! 영··· 광···! / 도로시: 으···! / 도로시: 으흑···! / 피나: 낙원···! 같이··· 으··· 면···! / 피나: 좋았···!

### DI2__005__039 (A2_0907)

- 원 rationale: 상태: 마르차나가 코코아가 있는 메이드 카페를 말하는지 묻자 지휘관이 ㅇㅇ라고 답해 확인한다 / 선후·근거: 메신저 선택지 한 갈래에서만 나오는 대사이므로 branch·standalone으로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — blabla_marciana_003 L99~107:         [MSG SENDER="마르차나"] /           코코아가 있는··· ···. /         [MSG_END] /         [MSG SENDER="마르차나"] /           메이드 카페 말입니까? /         [MSG_END] /         [MSG SENDER="지휘관" IS_SENDER="true"] /           ㅇㅇ /         [MSG_END]

### D1__110__062 (A2_0910)

- 원 rationale: 상태: 늘 함께였던 자신과 미카의 상태가 니케일 때도 이어져 왔다고 벨로타가 말한다 / 선후·근거: 앞 기록 D1__110__061의 인간 시절 상태가 니케가 된 현재까지 이어져 왔음을 같은 대사에서 직접 밝힌다
- Neon bidirectional:BIDIRECTIONAL_WRONG — anchor_02 L106~107: 벨로타: 가령 나랑 미카는 인간일 때도 늘 함께였고. / 벨로타: 그 상태가 니케일 때도 이어져 왔잖아?

### D1__090__050 (A2_0916)

- 원 rationale: 상태: 에이드의 제안에 지휘관이 괜찮다고 승낙해 앞으로도 요원 활동 연락을 기존 메신저로 주고받기로 합의한다 / 선후·근거: blabla_ade_004 줄 진행에 따라 앞 기록 D1__090__049의 제안이 지휘관의 승낙으로 성립한다

### D1__049__024 (A2_0917)

- 원 rationale: 상태: #000000(식스오)이 자신의 손발로 하나 마련해 둔 리버린을 두고 영 아니라며 낮게 평가한다 / 선후·근거: 연표 630(main_30_17)에서 마음에 든다고 했던 평가가 연표 830(main_41_14 L22-L24)에서 부정적 평가로 바뀐다
- Neon progression:FALSE_CHANGE — main_41_14 L2~6: #000000: 리버린 / #000000: 문 앞에서 망을 봐요 / #000000: 당신의 일 처리가 너무 엉망이라 불청객이 끼어들었으니 / #000000: 망보는 것 정도는 책임져주세요 / 리버린: 예, 예.
- Neon progression:FALSE_CHANGE — main_41_14 L22~24: #000000: 저는 제 손발이 돼줄 누군가가 필요하거든요 / #000000: 아우터 림과 방주에 대해 잘 알고 있으면 더 좋아요 / #000000: 하나 마련하긴 했는데 저건 영 아니라서
- Neon prev_link_ids:FALSE_CHANGE — main_41_13 L128~132: E.H.: ···그리고 식스오. 지? / #000000: 아 / #000000: 꼬리를 달고 오다니 / #000000: 도대체 어디까지 무능한 건가요 / 리버린: 죄, 죄송···!
- Neon prev_link_ids:FALSE_CHANGE — main_41_14 L2~6: #000000: 리버린 / #000000: 문 앞에서 망을 봐요 / #000000: 당신의 일 처리가 너무 엉망이라 불청객이 끼어들었으니 / #000000: 망보는 것 정도는 책임져주세요 / 리버린: 예, 예.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_41_13 L128~131: E.H.: ···그리고 식스오. 지? / #000000: 아 / #000000: 꼬리를 달고 오다니 / #000000: 도대체 어디까지 무능한 건가요
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_41_14 L22~24: #000000: 저는 제 손발이 돼줄 누군가가 필요하거든요 / #000000: 아우터 림과 방주에 대해 잘 알고 있으면 더 좋아요 / #000000: 하나 마련하긴 했는데 저건 영 아니라서

### D1__076__041 (A2_0918)

- 원 rationale: 상태: 라푼젤이 에덴에 연락하는 방안을 제안하자 스노우 화이트가 동의하지 않는다며 에덴에 도움을 청하는 것을 거부한다 / 선후·근거: 공식 연표 540인 last_kingdom_23에서 확인된다
- Neon relation_type:WRONG_RELATION_TYPE — last_kingdom_23 L13~16: 라푼젤: 에덴은 어떨까요? / 홍련: 에덴 말인가. 글쎄. 스노우 화이트가 동의할지 모르겠군. / 스노우 화이트: 동의하지 않는다. / 홍련: 것 보게.

### D1__043__012 (A2_0920)

- 원 rationale: 상태: 길로틴이 10년 전 자신의 오른쪽 눈에 마왕을 봉인할 때 지휘관이 조직의 일원으로서 모든 과정을 지켜보러 현장에 있었다고 주장한다 / 선후·근거: 발화 장면 기준 10년 전 봉인 당일의 일이라는 길로틴의 주장으로 뒤이어 지휘관의 반박 갈래가 이어진다
- Neon context_scope:WRONG_CONTEXT_SCOPE — guillotine_00 L10~10: 엑시아: 요즘 넷상에서 유명한 컨셉 계정에 올라온 새 글을- 읽어본 것뿐인데-
- Neon context_scope:WRONG_CONTEXT_SCOPE — guillotine_00 L197~199:       [OPTION TEXT="아직 10년차가 되려면 한참 멀었는데"] /       [OPTION_END] /       [OPTION TEXT="중앙정부에 들어간지는 얼마 안 됐는데"]
- Neon context_scope:WRONG_CONTEXT_SCOPE — guillotine_00 L212~217:   [MSG SENDER="방장봇"] /     맥락에 맞지 않는 발언을 하셨습니다 /   [MSG_END] /   [MSG SENDER="방장봇"] /     정정 부탁드립니다 /   [MSG_END]

### D1__079__057 (A2_0924)

- 원 rationale: 상태: 사고 전환을 겪은 스노우 화이트의 NIMPH는 향후 전투에서 매우 유의미하다며 홍련에 대한 정보는 남기되 함께한 추억은 버린다 / 선후·근거: 공식 연표 20(red_ash_08)에서 홍련에게 정서적 감사를 표하던 상태에서, 연표 51(ark_guardian_24)의 사고 전환으로 정서적 추억은 소거하고 전투상 유의미한 정보만 남기는 상태로 전환된다

### D1__127__029 (A2_0928)

- 원 rationale: 상태: 동화 서술자가 발을 억지로 빼앗으려 한 붉은 구두(레드 슈즈)에 소녀(신데렐라)가 빛나는 힘으로 큰 구멍을 뚫어 막아냈다고 전한다 / 선후·근거: 앞 기록 D1__127__027의 친구 관계 뒤 무도회에서 벌어진 습격에 맞서 격퇴한 전환이다
- Neon context_scope:WRONG_CONTEXT_SCOPE — old_tales_mini_memory_38 L11~15: 그렇게 모든 위기가 지나가고, / 소녀는 꿈꾸던 모든 걸 이뤄냈습니다. / 아름다운 사람들과 함께 세상의 잿빛을 청소하고, / 반짝반짝 빛나게 했습니다. / 세상엔 웃음이 넘치고 희망이 가득하고 평화로워졌습니다.
- Neon context_scope:WRONG_CONTEXT_SCOPE — old_tales_mini_memory_38 L17~17: …12시를 알리는 종이 울릴 때까지.
- Neon anchor:ANCHOR_INVALID — old_tales_mini_memory_38 L7~9: 소녀를 뒤따라온 붉은 구두가 나타나,  / 소녀의 발을 억지로 빼앗으려 했지만, / 소녀의 빛나는 힘으로 붉은 구두에 큰 구멍을 뚫어 막아냈습니다.

### D1__110__079 (A2_0932)

- 원 rationale: 상태: 다 같이 만나자는 지휘관의 말에 자신은 벨로타와 함께 지휘관을 만나도 상관없다는 태도를 미카가 밝힌다 / 선후·근거: blabla_ex_all_002 L118 선택지의 한 갈래에서만 나오는 대사라 사슬 밖에 둔다

### DR1__013__048 (A2_0934)

- 원 rationale: 상태: 스노우 화이트가 마리안은 살아남아 지금은 퀸이 되어 저 괴물의 앞을 막아주고 있다고 말한다 / 선후·근거: 같은 이야기 안 앞 장면 chapter_49_03의 DR1__013__047 뒤에 이어지는 chapter_49_05에서 현재 퀸 지위가 재확인된다

### D1__105__013 (A2_0937)

- 원 rationale: 상태: 트리세라가 마르차나도 자신을 도울 수 없는 상황임을 안다며 자신을 포기하고 더 가능성 있는 학생들을 도우러 가라고 요청한다 / 선후·근거: school_of_lock_10에서 자신을 포기해 달라는 트리세라의 요청이 처음 드러난다

### D1__039__018 (A2_0939)

- 원 rationale: 상태: 엔터 헤븐 잔당 멜런이 E.H.를 중앙 정부의 개라고 부르며 자신들을 이끌던 그녀가 정부의 개가 된 것이 원망스럽다고 비난한다 / 선후·근거: 공식 연표 870(main_44_12) 뒤 공식 연표 890(enter_heaven_12 L186-L190)에서도 같은 종속 관계 평가가 이어진다

### D1__127__028 (A2_0942)

- 원 rationale: 상태: 동화 서술자가 무도회로 향한 소녀(신데렐라)의 뒤를 몰래 따라온 붉은 구두(레드 슈즈)가 나타나 소녀의 발을 억지로 빼앗으려 했다고 전한다 / 선후·근거: 앞 기록 D1__127__027의 배웅 직후 무도회로 이어지는 동화 서사에서 적대 행위로 바뀐다
- Neon context_scope:WRONG_CONTEXT_SCOPE — old_tales_mini_memory_38 L8~9: 소녀의 발을 억지로 빼앗으려 했지만, / 소녀의 빛나는 힘으로 붉은 구두에 큰 구멍을 뚫어 막아냈습니다.
- Neon context_scope:WRONG_CONTEXT_SCOPE — old_tales_mini_memory_38 L12~12: 소녀는 꿈꾸던 모든 걸 이뤄냈습니다.
- Neon context_scope:WRONG_CONTEXT_SCOPE — old_tales_mini_memory_38 L17~17: …12시를 알리는 종이 울릴 때까지.
- Neon context_scope:WRONG_CONTEXT_SCOPE — old_tales_mini_memory_39 L17~18: 동화의 엔딩은 언제나 해피 엔딩으로 끝나야 하고, / 소녀의 동화 역시 해피 엔딩이 될 테니까요.

### D1__102__047 (A2_0952)

- 원 rationale: 상태: 지휘관과 프리바티에 대한 여러 소문이 돌아 학교의 분위기를 해쳤다는 이유로 학교에 머물며 하던 이번 임무에서 빠지게 된다 / 선후·근거: 앞 기록 D1__102__043 뒤 선택 경로에서 이어진 배드 엔딩이며 이 장면에서는 학교라고만 불러 앞 장면과 결합해야 대상이 특정된다
- Neon relation_type:WRONG_RELATION_TYPE — 2x2_love_1ch_37 L29~30: 이후, 나와 프리바티에 대한 여러 가지 소문이 돌았고. / 학교의 분위기를 해쳤다는 이유로, 이번 임무에서 빠지게 되었다.

### D1__084__003 (A2_0954)

- 원 rationale: 상태: 파피용이 중앙 정부에서 교육받는 지휘관에게 율하가 지금 지휘관의 멘토라고 말한다 / 선후·근거: 같은 이야기의 앞 장면 yulha_01에서 시작된 멘토 교육 상태를 이어지는 yulha_02에서 제3자인 파피용이 언급한다

### D1__039__005 (A2_0958)

- 원 rationale: 상태: 로산나가 엔터 헤븐 간부를 심문하며 E.H.를 엔터 헤븐의 대장으로 지칭한다 / 선후·근거: enter_heaven_11 L97-L98에서 테러 조직의 리더가 된 뒤 시간이 흘러 방주 테러 사건이 일어났다고 하며, main_22_09 L2는 그 사건 발생 3시간 전 시점이다
- Neon anchor:ANCHOR_INVALID — main_22_09 L2~2: 사건 발생 3시간 전. 아우터 림 슬럼가.
- Neon anchor:ANCHOR_INVALID — main_22_09 L8~11: 로산나: 자, 다시 물어볼게. / 로산나: E.H. 그러니까 너희 엔터 헤븐의 대장이. / 로산나: 중앙 정부의 고위급과 비밀리에 만났다고? / 엔터 헤븐 간부: 마, 맞아···!

### D1__115__037 (A2_0965)

- 원 rationale: 상태: D는 로산나에게 자신들은 이웃이 아니라고 부정한다 / 선후·근거: 같은 장면 바로 앞 줄의 D1__115__036을 정면으로 반박한다
- Neon bidirectional:BIDIRECTIONAL_WRONG — kill_the_lord_06 L119~120: D: 우린 이웃이 아니야. / 로산나: 지금은 옆집에 사니까 이웃 맞잖아.

### D1__055__037 (A2_0968)

- 원 rationale: 상태: 시프티가 헬레틱 신데렐라의 아군화가 알려지면 방주에 난리가 나고 버닝엄 부사령관이 당장 병력을 올려 보낼 것이라 엔더슨 부사령관 등 중앙 정부 극히 일부만 알고 극비로 정보 통제 중이라고 전한다 / 선후·근거: old_tales_24(연표 50, D1__055__036)의 공개적 무조건 말살 방침에서 main_33_00(연표 660)에서는 일부만 인지한 채 병력 파견과 혼란을 막기 위해 정보 통제하는 상태로 달라졌으므로 official_timeline 순서의 changes_from으로 잇는다
- Neon progression:FALSE_CHANGE — old_tales_24 L27~28: 오스왈드: 또한, 앞으로의 모든 선택지에 아나키오르를 포획하거나 설득하는 방안은 채택하지 않는다. / 오스왈드: 목표의 무조건적인 말살을 목표로 한다.
- Neon progression:FALSE_CHANGE — main_33_00 L18~19: 시프티: 음··· 지금은 극비 중의 극비인 상태예요. / 시프티: 그··· 예전의 건도 있고, 헬레틱의 아군화가 알려지면 방주에서 난리가 날 게 뻔해서.
- Neon progression:FALSE_CHANGE — main_33_00 L27~28: 시프티: ···특별히 신경 써서 정보 통제 중이에요. / 시프티: 이 사실을 알게 되면, 당장에 병력을 올려 보낼 테니까.

### D1__127__027 (A2_0970)

- 원 rationale: 상태: 동화 서술자가 요정님의 마법을 받아 푸른 눈의 소녀(신데렐라) 주위에 붉은 구두를 신은 소녀(레드 슈즈) 등 아름다운 친구들이 생겨 함께 미래를 그리고 무도회 출격을 배웅했다고 전한다 / 선후·근거: 동화 형식의 old_tales_mini_memory_37에서 요정님의 마법을 받은 시점에 성립한 친구 관계로 비유 표기를 거치므로 가능성으로 둔다

### D1__062__003 (A2_0971)

- 원 rationale: 상태: 오퍼레이터를 겸해 멀리서 지켜보게 된 맥스웰이 드레이크의 돌진을 재미있어하며 응원한다 / 선후·근거: main_37_06 L103-L107에서 같이 다닐 때 화가 났던 과거와 대비해 멀리서 보는 현재는 재미있다고 태도 변화를 밝힌다
- Neon progression:FALSE_CHANGE — main_37_06 L103~105: 맥스웰: 쟤들이랑 같이 다닐 땐 저런 미친 짓 할 때마다 너무 화가 났는데. / 맥스웰: 이렇게 멀리서 보니까 재밌어. / 앵커: 가까이에선 비극, 멀리선 희극이라고 하잖아.

