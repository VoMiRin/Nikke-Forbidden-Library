# Pass 3 회차군 1 감사 비교 (2026-12-07)

- 감사 카드 472장, 갈림 116건
- rejudge: 194장 중 갈림 55
- retract: 100장 중 갈림 15
- confirmed_high: 26장 중 갈림 9
- fix_A: 143장 중 갈림 35
- confirmed_low: 8장 중 갈림 1
- doubtful: 1장 중 갈림 1
- 같은 수정(A)·같은 철회 표본 불일치율 20.6% (문턱 20%)
- 확신도: 같음 250, 한 단계 차이 48(최종 값 유지), 두 단계 3 | evidence_tier 다름 122

| 카드 | 기록 | 층 | 갈림 | 최종 | Neon | GPT 1 / 2 | Carbon |
|---|---|---|---|---|---|---|---|
| A1_0002 | DR1__004__008 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT progression:SAME_STATE_SPLIT confidence:CONFIDENCE_TOO_HIGH / RETRACT progression:SAME_STATE_SPLIT confidence:CONFIDENCE_TOO_HIGH | - |
| A1_0004 | D1__034__001 | rejudge | confidence_gap | NEEDS_FIX(유력한 해석, carbon) | CONFIRMED(판단 보류) | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED |
| A1_0008 | D1__003__065 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED |
| A1_0009 | DR1__005__010 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | CONFIRMED / CONFIRMED | - |
| A1_0012 | D1__012__012 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:FALSE_CHANGE / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED |
| A1_0014 | D1__006__022 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT prev_link_ids:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED |
| A1_0017 | D1__009__013 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A1_0023 | D1__003__048 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | CONFIRMED |
| A1_0027 | D1__003__021 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / CONFIRMED | CONFIRMED |
| A1_0030 | DR1__001__159 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | undefined |
| A1_0031 | D1__012__008 | doubtful | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX supporting_evidence:EVIDENCE_NOT_SUPPORT / NEEDS_FIX supporting_evidence:EVIDENCE_NOT_SUPPORT rationale:QUOTE_CONTEXT_DISTORTED | undefined |
| A1_0037 | D1__019__003 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / CONFIRMED | CONFIRMED |
| A1_0046 | D1__003__059 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX prev_link_ids:ROLEPLAY_LINKED_TO_CANON progression:ROLEPLAY_LINKED_TO_CANON order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX prev_link_ids:ROLEPLAY_LINKED_TO_CANON progression:ROLEPLAY_LINKED_TO_CANON order_basis:ROLEPLAY_LINKED_TO_CANON | NEEDS_FIX prev_link_ids:ROLEPLAY_LINKED_TO_CANON progression:ROLEPLAY_LINKED_TO_CANON order_basis:ROLEPLAY_LINKED_TO_CANON |
| A1_0047 | D1__033__049 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT progression:FALSE_CHANGE | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED |
| A1_0048 | D1__029__008 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A1_0051 | DR1__007__042 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | RETRACT record_whole:SAME_STATE_SPLIT / CONFIRMED | CONFIRMED |
| A1_0053 | D1__026__052 | confirmed_low | confidence_gap | CONFIRMED(유력한 해석, gpt) | CONFIRMED(판단 보류) | CONFIRMED / CONFIRMED | - |
| A1_0054 | DR1__007__049 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | RETRACT progression:SAME_STATE_SPLIT bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG |
| A1_0055 | D1__024__020 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | CONFIRMED / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE | CONFIRMED |
| A1_0056 | D1__010__032 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED | CONFIRMED / CONFIRMED | - |
| A1_0058 | D1__026__016 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | undefined |
| A1_0063 | DR1__006__021 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / NEEDS_FIX rationale:RATIONALE_OVERREACH prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED | undefined |
| A1_0064 | D1__034__052 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH anchor:ANCHOR_INVALID | CONFIRMED |
| A1_0065 | DR1__007__028 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX progression:FALSE_CHANGE / CONFIRMED | NEEDS_FIX progression:FALSE_CHANGE |
| A1_0066 | D1__008__029 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:SAME_STATE_SPLIT claimants:WRONG_CLAIMANT order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED |
| A1_0068 | D1__022__039 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT progression:FALSE_CHANGE record_whole:SAME_STATE_SPLIT | CONFIRMED / RETRACT record_whole:SAME_STATE_SPLIT progression:FALSE_CHANGE | CONFIRMED |
| A1_0069 | DR1__001__117 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | CONFIRMED / NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED | CONFIRMED |
| A1_0070 | D1__008__004 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | - |
| A1_0071 | D1__010__027 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX supporting_evidence:EVIDENCE_NOT_SUPPORT rationale:QUOTE_CONTEXT_DISTORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX supporting_evidence:EVIDENCE_NOT_SUPPORT temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID | NEEDS_FIX supporting_evidence:EVIDENCE_NOT_SUPPORT prev_link_ids:ORDER_BASIS_UNSUPPORTED rationale:QUOTE_CONTEXT_DISTORTED |
| A1_0075 | D1__056__021 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A1_0077 | DR1__007__030 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(가능성) | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT |
| A1_0080 | DR1__005__012 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH progression:ORDER_BASIS_UNSUPPORTED / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH progression:EVIDENCE_NOT_SUPPORT |
| A1_0082 | D1__014__003 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH / CONFIRMED | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A1_0087 | D1__020__034 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX anchor:ANCHOR_INVALID order_basis:ORDER_BASIS_UNSUPPORTED |
| A1_0093 | D1__003__014 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) progression:SAME_STATE_SPLIT prev_link_ids:SAME_STATE_SPLIT order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED |
| A1_0095 | DR1__001__152 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | CONFIRMED / CONFIRMED | - |
| A1_0096 | D1__010__003 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT | CONFIRMED |
| A1_0101 | D1__008__027 | rejudge | neon_fix | NEEDS_FIX(가능성, carbon) | NEEDS_FIX(가능성) order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX claimants:WRONG_CLAIMANT order_basis:ORDER_BASIS_UNSUPPORTED / CONFIRMED | NEEDS_FIX claimants:WRONG_CLAIMANT |
| A1_0110 | D1__023__042 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID / CONFIRMED | CONFIRMED |
| A1_0111 | DR1__003__050 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG |
| A1_0116 | D1__014__019 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE progression:SAME_STATE_SPLIT prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX relation_type:WRONG_RELATION_TYPE progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX relation_type:WRONG_RELATION_TYPE progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED |
| A1_0117 | D1__013__029 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED |
| A1_0131 | D1__003__045 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT progression:FALSE_CHANGE | NEEDS_FIX progression:EVIDENCE_NOT_SUPPORT order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX progression:EVIDENCE_NOT_SUPPORT order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:EVIDENCE_NOT_SUPPORT order_basis:ORDER_BASIS_UNSUPPORTED |
| A1_0145 | D1__169__012 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | NEEDS_FIX rationale:RATIONALE_OVERREACH / CONFIRMED | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A1_0164 | D1__010__026 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A1_0165 | D1__013__052 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED |
| A1_0169 | D1__056__028 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG progression:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG |
| A1_0171 | DR1__001__030 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) subject:DIRECTION_REVERSED target:DIRECTION_REVERSED temporal_anchor:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX anchor:ANCHOR_INVALID | undefined |
| A1_0175 | DR1__004__019 | rejudge | neon_holds | RETRACT(가능성, carbon) | NEEDS_FIX(가능성) context_scope:WRONG_CONTEXT_SCOPE bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH context_scope:WRONG_CONTEXT_SCOPE / RETRACT bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH record_whole:SAME_STATE_SPLIT | RETRACT bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH record_whole:SAME_STATE_SPLIT |
| A1_0181 | D1__169__019 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE prev_link_ids:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A1_0182 | D1__168__023 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH / NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED |
| A1_0189 | D1__012__014 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT order_basis:ORDER_BASIS_UNSUPPORTED | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | CONFIRMED |
| A1_0191 | D1__027__049 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED |
| A1_0192 | D1__003__008 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | CONFIRMED |
| A1_0204 | D1__024__021 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE | CONFIRMED |
| A1_0208 | D1__023__041 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | NEEDS_FIX anchor:ANCHOR_INVALID / CONFIRMED | CONFIRMED |
| A1_0209 | D1__010__011 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:SAME_STATE_SPLIT anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE order_basis:ORDER_BASIS_UNSUPPORTED confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE order_basis:ORDER_BASIS_UNSUPPORTED confidence:CONFIDENCE_TOO_HIGH |
| A1_0210 | D1__024__007 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(가능성) | NEEDS_FIX relation_type:WRONG_RELATION_TYPE temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | RETRACT record_whole:EVIDENCE_NOT_SUPPORT |
| A1_0211 | D1__018__021 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT claimants:WRONG_CLAIMANT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT claimants:WRONG_CLAIMANT | undefined |
| A1_0217 | D1__018__025 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED supporting_evidence:SAME_STATE_SPLIT claimants:WRONG_CLAIMANT / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED supporting_evidence:SAME_STATE_SPLIT claimants:WRONG_CLAIMANT |
| A1_0220 | DR1__007__022 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | - |
| A1_0224 | DR1__003__011 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | RETRACT bidirectional:BIDIRECTIONAL_WRONG record_whole:SAME_STATE_SPLIT |
| A1_0228 | D1__010__002 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT | CONFIRMED |
| A1_0229 | DR1__006__047 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | CONFIRMED / CONFIRMED | - |
| A1_0234 | DR1__007__009 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:SAME_STATE_SPLIT record_whole:QUOTE_CONTEXT_DISTORTED | CONFIRMED / CONFIRMED | - |
| A1_0238 | D1__009__019 | confirmed_high | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | CONFIRMED / CONFIRMED | - |
| A1_0242 | DR1__001__168 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT prev_link_ids:EVIDENCE_NOT_SUPPORT progression:EVIDENCE_NOT_SUPPORT / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT prev_link_ids:EVIDENCE_NOT_SUPPORT progression:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT prev_link_ids:EVIDENCE_NOT_SUPPORT progression:EVIDENCE_NOT_SUPPORT |
| A1_0243 | D1__003__049 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(가능성) bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | CONFIRMED |
| A1_0248 | D1__028__002 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT temporal_anchor:PAST_AS_PRESENT | NEEDS_FIX anchor:ANCHOR_INVALID supporting_evidence:SAME_STATE_SPLIT claimants:WRONG_CLAIMANT / NEEDS_FIX anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID |
| A1_0249 | DR1__001__185 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | CONFIRMED / CONFIRMED | - |
| A1_0260 | D1__008__040 | rejudge | neon_retract | CONFIRMED(가능성, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT claimants:WRONG_CLAIMANT | CONFIRMED |
| A1_0262 | D1__169__033 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH / RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH temporal_anchor:PAST_AS_PRESENT | - |
| A1_0265 | DR1__006__030 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED progression:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED progression:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED progression:ORDER_BASIS_UNSUPPORTED |
| A1_0266 | D1__034__053 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH anchor:ANCHOR_INVALID | CONFIRMED |
| A1_0268 | D1__029__053 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED |
| A1_0274 | D1__005__018 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT progression:SAME_STATE_SPLIT / RETRACT progression:SAME_STATE_SPLIT | - |
| A1_0278 | D1__003__026 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED supporting_evidence:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH / NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED supporting_evidence:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH |
| A1_0283 | D1__010__017 | rejudge | neon_retract | CONFIRMED(가능성, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | CONFIRMED |
| A1_0286 | D1__003__058 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A1_0289 | D1__003__057 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A1_0292 | D1__025__031 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED |
| A1_0297 | D1__031__018 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(가능성) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | undefined |
| A1_0301 | D1__023__038 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT progression:SAME_STATE_SPLIT prev_link_ids:PREV_LINK_RETRACTED | - |
| A1_0307 | D1__030__057 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | undefined |
| A1_0309 | D1__006__002 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT anchor:ANCHOR_INVALID / RETRACT record_whole:EVIDENCE_NOT_SUPPORT anchor:ANCHOR_INVALID | - |
| A1_0324 | DR1__004__010 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT progression:SAME_STATE_SPLIT confidence:CONFIDENCE_TOO_HIGH / RETRACT progression:SAME_STATE_SPLIT confidence:CONFIDENCE_TOO_HIGH | - |
| A1_0330 | DR1__001__088 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | undefined |
| A1_0332 | DR1__007__060 | fix_A | neon_undecided | NEEDS_FIX(가능성, gpt) | UNDECIDED supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A1_0344 | D1__009__015 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A1_0351 | DR3__001__007 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A1_0353 | DR1__001__205 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A1_0369 | D1__016__032 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT claimants:WRONG_CLAIMANT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT claimants:WRONG_CLAIMANT | - |
| A1_0370 | D1__023__039 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT prev_link_ids:PREV_LINK_RETRACTED / RETRACT progression:SAME_STATE_SPLIT prev_link_ids:PREV_LINK_RETRACTED | - |
| A1_0385 | DR1__001__203 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(가능성) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A1_0389 | DR1__001__181 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) supporting_evidence:EVIDENCE_NOT_SUPPORT | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A1_0390 | D1__034__003 | fix_A | confidence_gap | NEEDS_FIX(유력한 해석, gpt) | CONFIRMED(판단 보류) | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A1_0392 | D1__033__059 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A1_0396 | D1__023__032 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) subject:WRONG_SUBJECT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | - |
| A1_0399 | D1__056__063 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG claimants:WRONG_CLAIMANT order_basis:ORDER_BASIS_UNSUPPORTED | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A1_0415 | D1__008__060 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) progression:SAME_STATE_SPLIT order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A1_0420 | D1__033__018 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A1_0421 | D1__031__039 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:FALSE_CHANGE order_basis:PREV_LINK_RETRACTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:FALSE_CHANGE order_basis:PREV_LINK_RETRACTED | undefined |
| A1_0422 | D1__016__005 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT claimants:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT claimants:WRONG_CLAIMANT | undefined |
| A1_0428 | D1__056__023 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A1_0431 | D1__003__061 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) supporting_evidence:EVIDENCE_NOT_SUPPORT | RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH / RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH | - |
| A1_0435 | D1__014__004 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT claimants:WRONG_CLAIMANT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT claimants:WRONG_CLAIMANT | - |
| A1_0436 | D1__008__023 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A1_0445 | D1__029__020 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | undefined |
| A1_0447 | DR1__001__032 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A1_0448 | DR1__007__050 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A1_0451 | DR1__006__009 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | - |
| A1_0453 | DR1__001__116 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) context_scope:WRONG_CONTEXT_SCOPE | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A1_0454 | D1__031__045 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A1_0455 | D1__056__059 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A1_0456 | D1__015__010 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH anchor:ANCHOR_INVALID / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH anchor:ANCHOR_INVALID | - |
| A1_0462 | DR1__007__064 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | undefined |

## 갈린 기록의 원문 근거

### DR1__004__008 (A1_0002)

- 원 rationale: 상태: 민트가 아니스가 잘 지내는 것 같다며 특수별동대에서 활약이 대단하다고 들었다고 말한다 / 선후·근거: 앞 기록(연표 91~120)보다 공식 연표가 뒤인 main_38_07(연표 780)에서 현재 소속 활동에 대한 전언을 말한다

### D1__034__001 (A1_0004)

- 원 rationale: 상태: 니힐리스타가 사망하기 전의 토커티브를 자신이 꽤 아끼던 심복이었다고 말하되 복수극을 벌일 만큼 정이 많지는 않다고 덧붙인다 / 선후·근거: main_20_07 발화 이전의 과거 상태를 회고하나 성립 시점을 특정할 장면이 없어 독립 기록으로 둔다

### D1__003__065 (A1_0008)

- 원 rationale: 상태: 예전처럼 울먹이며 설득하진 않는다는 아니스의 말에 라피가 "···울먹인 적은 없어."라고 부정한다 / 선후·근거: 같은 장면 L127-128의 아니스 진술(D1__003__071) 바로 뒤 L129의 부정이며, "예전"이 언제인지 원문이 특정하지 않아 anchor 없이 둔다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — 데이파라_00 L127~129: 아니스: 라피도 예전처럼 [지휘관, 다시 생각해보시는 게 좋을 것 같습니다.] 하고, / 아니스: 울먹이면서 설득하진 않는 걸 보니 그런 것 같고. / 라피: ···울먹인 적은 없어.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — 데이파라_00 L136~136: 라피: ···걱정은 했습니다.

### DR1__005__010 (A1_0009)

- 원 rationale: 상태: 마리안이 유사 세계로 퀸을 가두려다 포기하고 다크 매터의 벽으로 퀸의 빔 공격인 붉은 빛을 막아서나 붉은 빛이 검은 벽을 꿰뚫고 나아간다 / 선후·근거: 공식 연표 840인 앞 기록 DR1__005__005의 적대 발현에 이어 공식 연표 970인 chapter_50_00에서 양측이 직접 맞부딪치는 교전으로 전개된다
- Neon progression:FALSE_CHANGE — goddess_fall_19 L154~165: 동시에, 끓어오르는 분노를 느꼈다. / 마리안은 다시 고개를 들어 하늘을 바라본다. / 구름 너머까지 뻗어있는 전선에 몸을 맡기고 있는 그것을 바라본다. / 아무렇지도 않게 아래를 내려다보고 있는, 퀸을. / 마리안: ···너구나. / 마리안: 너였어. / 마리안의 몸에서 검은빛이 뿜어져 나왔다. / 검은 입자가 흩날린다. 지면이 흔들린다. / 마리안: 너 때문에···! / 마리안: 너 때문에 우리들은! / 마리안: 우리들은--!! / 검은 빛이 터져나왔다.
- Neon progression:FALSE_CHANGE — chapter_50_00 L8~9: 마리안이 다시 한번 유사 세계의 영역을 좁히고 밀도를 높인다. / 더는 영역을 줄일 순 없다. 퀸을 전부 가둘 수 있는 최소한의 크기다.
- Neon progression:FALSE_CHANGE — chapter_50_00 L33~42: 퀸을 가두는 것은 포기한다. / 유사 세계를 구성하고 있던 다크 매터를 한 점에 집중 시킨다. / 밀도를 극도로 올린 다크 매터의 벽이, 붉은 빛을 막아낸다. / 카가가가가각---!! / 마리안: 막아라···! / 카가가가가각---!! / 마리안: 제발··· 막아···! / 붉은 빛의 기세가 약해진다. / 콰드드드득--! / 하지만 이윽고, 붉은 빛은 검은 벽을 꿰뚫고 지평선을 향해 질주한다.

### D1__012__012 (A1_0012)

- 원 rationale: 상태: 최후를 맞은 레드 후드 앞에서 라피가 침식된 레드 후드를 직접 쏘고 살아남겠다고 약속하며 레드 후드가 이를 받아들여 배웅이 이루어진다 / 선후·근거: footstep_walk_run_19 L31-36에서 직접 방아쇠를 당기게 될까 두려워 도망가길 바랐던 상태에서 같은 이야기 뒤 장면인 24 L31-36의 상호 약속으로 바뀌며, boom_the_ghost_11 L59-61은 그때 소원을 배우고 떠나보낸 일을 다시 전한다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — boom_the_ghost_11 L59~61: 레드 후드와 만나고 / 소원이라는 것을 배우고 / 레드 후드를 떠나보냈던 일을 덤덤하게 이야기했다.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — footstep_walk_run_19 L34~36: [아마 내 손으로 방아쇠를 당기게 되겠지.] / 그러고 싶지 않았다. / 라피는 레드 후드가 도망가주기를 바라며, 어둠 속에서 몸을 웅크렸다.

### D1__006__022 (A1_0014)

- 원 rationale: 상태: 1시간 전 M.M.R. 회상 장면에서 새 바디를 얻은 네온이 미실리스 소속이 되는 것을 거부하며 자신이 엘리시온의 니케라고 주장한다 / 선후·근거: 회상 메모이므로 엘리시온 소속이 성립한 main_43_13(연표 860)을 성립 시점 anchor로 적고, main_01_11(연표 120) 이후 미실리스에서 새 바디가 만들어진 main_44_17(연표 870) 시점으로 원문 근거에 따라 잇는다
- Neon record_whole:SAME_STATE_SPLIT — main_44_17 L288~293: 네온: 저 이제 미실리스 소속이 되는 건가요? 악덕 기업은 싫은데요. / 지엔: 당연히 그런 거 아니겠어요? 우리가 만들었으니까요. / 네온: 우리 사장님이 알면 가만히 안 있을 것 같은데요. / 네온: 감히 엘리시온의 니케를 미사일스가 강탈해 새로운 바디를 만들었다고? 택티컬하게 용서하지 않겠다. / 네온: 모르긴 몰라도 기업 전쟁 뭐 이런 거까지 일어날지도 모르겠는데요? / 지엔: 일리 있는 말이네요. 그건 잉그리드랑 얘기해서 잘 풀어볼게요.
- Neon record_whole:SAME_STATE_SPLIT — main_43_13 L35~35: 잉그리드: 좋다. 이제부터 너는 엘리시온에 소속된 니케가 된다.

### D1__009__013 (A1_0017)

- 원 rationale: 상태: 유니의 처벌이 논의될 당시 슈엔은 유니의 이야기만 들어도 경기를 일으키곤 하여 처벌을 직접 결정하지 않았고 지엔의 보고에 동의했는지도 불명이라고 마나가 말한다 / 선후·근거: main_24_04의 습격 사건 이후 그에 따른 유니의 처벌을 결정하던 시점임을 wordless_03 원문이 직접 밝힌다

### D1__003__048 (A1_0023)

- 원 rationale: 상태: 지휘관이 라피 일행에게 자신은 너희를 쏘지 않는다고 밝힌다 / 선후·근거: main_01_10 L67 선택지의 '난 너희를 쏘지 않아.' 갈래에서만 나오는 분기 기록이다
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_01_10 L68~69:   [OPTION TEXT="난 너희를 쏘지 않아."] /     라피: 그건 우리도 마찬가지입니다.

### D1__003__021 (A1_0027)

- 원 rationale: 상태: 동료로 생각한다고 답한 라피가 "나한테는 과분하다고 생각하고 있어."라며 일행을 과분하게 여긴다고 밝힌다. 동료 지목(D1__003__073)과 별개인 라피 쪽의 감정이다 / 선후·근거: 같은 장면 main_34_02 L47의 동료 지목 바로 뒤 L48의 진술이다
- Neon record_whole:SAME_STATE_SPLIT — main_34_02 L46~48: 아니스: 우리를 동료로 생각하고 있긴 해? / 라피: 물론이야. / 라피: 나한테는 과분하다고 생각하고 있어.

### DR1__001__159 (A1_0030)

- 원 rationale: 상태: 마리안이 황금빛으로 찬란하게 반짝이는 삶 속에 지휘관과 자신이 함께 있다고 여긴다 / 선후·근거: 합류 뒤 장면 fading_affection_2269의 내면 심경이라 독립으로 둔다
- Neon bidirectional:BIDIRECTIONAL_WRONG — fading_affection_2269 L11~18: "그날, 나를 믿어줘서 고마워." / "앞으로도 꼭··· 살아남아서." / "끝까지 함께 가자." / 언젠가 함께 보았던 반짝이던 호수처럼, 아니, 그보다 더 찬란하게 삶이 황금빛으로 반짝였다. / "그리고 미래를 맞이하자." / 그 속에 그가 있었다. / 그 속에 마리안이 있었다. / "예. 지휘관."
- Neon claimants:WRONG_CLAIMANT — fading_affection_2269 L10~18: 그가 마리안을 향해 웃는다. / "그날, 나를 믿어줘서 고마워." / "앞으로도 꼭··· 살아남아서." / "끝까지 함께 가자." / 언젠가 함께 보았던 반짝이던 호수처럼, 아니, 그보다 더 찬란하게 삶이 황금빛으로 반짝였다. / "그리고 미래를 맞이하자." / 그 속에 그가 있었다. / 그 속에 마리안이 있었다. / "예. 지휘관."

### D1__012__008 (A1_0031)

- 원 rationale: 상태: 라피가 레드 후드에게 취향을 강요하지 말아 달라고 선을 긋고, 위에서 자신을 찾으며 싸우는 레드 후드를 향해 자신을 버리고 도망가라며 희망을 주지 말라고 밀어낸다 / 선후·근거: footstep_walk_run_17 L36-40에서 처음 선을 긋고 19 L44-46에서 거부와 거리 두기를 거듭 말한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — footstep_walk_run_17 L36~42: 라피: 레드 후드. / 레드 후드: 응? / 라피: 네 취향을 나에게 강요하지 말아 줬으면 좋겠어. / 레드 후드: 강요라니 인마. 제안 제안. / 라피: ···안 하면 밀어붙이잖아. / 레드 후드: 적극적 제안, 적극적 제안. / 라피: 괜찮아. 필요 없어.

### D1__019__003 (A1_0037)

- 원 rationale: 상태: 입자포 사선에서 네온을 향해 위험하다고 달려간 아니스가 믿을 수 없다고 한 데 대한 네온의 항변을 듣고 미안하다고 사과한다 / 선후·근거: 같은 챕터 앞 장면 main_08_04(5번째)의 사과 거부에서 뒤 장면 main_08_07(8번째)의 보호 행동과 사과로 태도가 바뀐다
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_08_07 L13~15: 아니스와 네온은 서로를 향해 달려갔다. / 아니스: 위험해-! / 네온: 피해요-!
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_08_07 L41~44: 네온은 툭툭 털고 일어나 아니스에게 손을 내밀었다. / 네온: 나중에 얘기해 줘요. / 아니스: ···그래. / 아니스는 네온의 손을 잡았다.

### D1__003__059 (A1_0046)

- 원 rationale: 상태: 라피가 아빠의 부인인 엄마라고 하자 지휘관이 "아니··· 야."라고 부정하고, 라피가 "여보."라며 계속하자 "···이상한 상황극은 그만둬."라고 상황극임을 지적한다. 지휘관은 배우자 관계를 인정하지 않는다 / 선후·근거: 같은 장면 main_42_15 L175-176의 자칭(D1__003__030) 뒤 L178과 L188에서 부정한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_42_15 L175~176: 라피: 그래. 엄마야. / 라피: 아빠의 부인인 엄마야.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_42_15 L178~178: 아니··· 야.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_42_15 L186~186: 라피: 여보. 우리 아이 좀 봐요. 너무 예쁘지 않나요?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_42_15 L188~188: ···이상한 상황극은 그만둬.

### D1__033__049 (A1_0047)

- 원 rationale: 상태: 동맹의 증거로 전달된 쌍둥이 초거대 코어를 두고 요한이 한 번의 동맹 작전으로 같은 편이 됐다고 생각하지 말라며 방주를 경계한다 / 선후·근거: 공식 연표 870(main_44_08) 뒤에 이어지는 공식 연표 970(chapter_50_27) 장면에서도 한 번의 동맹 작전 이후 방주에 대한 경계를 유지한다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — chapter_50_27 L38~38: 요한: 에덴의 지상 탈환에 힘을 보탠 방주의 협조에 감사한다.
- Neon progression:FALSE_CHANGE — goddess_fall_27 L88~91: 요한: 그 녀석이 협력하지 않는다거나, 협력할 수 없는 상황이거나. / 요한: 협력했음에도 승산이 없을 땐. / 요한: ··· ···. / 요한: 그래. 방주의 힘을 빌린다.
- Neon progression:FALSE_CHANGE — chapter_50_27 L119~119: 요한: 경계하는 거다. 한 번의 동맹 작전으로 같은 편이 됐다고 생각하지 마라.

### D1__029__008 (A1_0048)

- 원 rationale: 상태: 바이퍼의 제안에 지휘관이 고개를 끄덕여 원격 폭탄 제어 장치가 든 핸드폰을 서로 바꿔 쓰기로 합의하며 공범자 관계가 성립한다 / 선후·근거: 같은 장면 d-outsiders_06의 추궁·재반박(L75-L87) 직후 핸드폰 교환 합의(L94-L95, L110-L116)로 전환된다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — d-outsiders_06 L75~77: 바이퍼: 자기는··· 뭐니? / 바이퍼: 핸드폰에 이딴 거나 숨기고 있고. / 바이퍼: 이런 게 자기가 말하는 신뢰라는 거야?
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — d-outsiders_06 L86~87: 바이퍼: 아니, 그러니까~ 그걸 우리가 어떻게 알겠냐고. / 바이퍼: 어쨌든, 여차하면 쓰려고 킵해두고 있던 거잖아.

### DR1__007__042 (A1_0051)

- 원 rationale: 상태: 이사벨이 지휘관을 내 사랑이라 부르며 불편한 게 있으면 언제 어디서든 바로 달려갈 테니 큰 소리로 자신을 불러 달라고 말한다 / 선후·근거: isabel_01의 DR1__007__040 및 입맞춤(DR1__007__041) 뒤 이어지는 isabel_02 첫머리에서 헌신 다짐을 이어 간다
- Neon record_whole:SAME_STATE_SPLIT — isabel_02 L2~4: 이사벨: ···그럼, 잘 자요. 내 사랑. / 이사벨: 혹시라도 불편한 게 있으면 큰 소리로 저를 불러 주세요. / 이사벨: 언제 어디서든 바로 당신에게 달려갈 테니까요.
- Neon record_whole:SAME_STATE_SPLIT — isabel_00 L115~116: 이사벨: 아직 불편하시잖아요. 다친 곳도 많고. / 이사벨: 제가 할 수 있는 거라면 뭐든 해 드리고 싶어요.

### D1__026__052 (A1_0053)

- 원 rationale: 상태: 미란다가 에닉을 방주의 주인이라고 부르며 영광이라 인사한다 / 선후·근거: main_22_15 첫 대면 대사(L6)에서 미란다가 말한 호칭·지위 인식이다

### DR1__007__049 (A1_0054)

- 원 rationale: 상태: 이사벨이 지휘관에게 낡은 엽서를 내밀며 두 사람 사랑의 증거라고 주장한다 / 선후·근거: DR1__007__037과 이후 전개를 거친 뒤에도 isabel_04에서 여전히 두 사람이 서로 사랑하는 사이라는 일방 주장을 이어 간다
- Neon record_whole:SAME_STATE_SPLIT — isabel_04 L36~39: 이사벨은 낡은 엽서를 내밀었다. / 이사벨: 우리 사랑의 증거예요. / 이사벨: 원래는 제 마음을 다 기록한 뒤에 드리려 했는데···. / 이사벨: 아무래도 지금의 당신께는 확신이 필요한 것 같아서요.
- Neon record_whole:SAME_STATE_SPLIT — isabel_00 L133~134: 이사벨: 서로 사랑하고 있잖아요, 우리. / 이사벨: 처음 당신을 본 순간부터 알아봤어요.

### D1__024__020 (A1_0055)

- 원 rationale: 상태: 선택지 한 갈래에서 메어리는 과거 페퍼가 자신을 깊이 믿고 존경해 마지않았다고 회고한다 / 선후·근거: 선택지 옵션 안 과거 진술이므로 branch 맥락의 독립 기록으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — bluewater_wisland_24 L85~86:     메어리: 그렇게나 믿었던 선배가. /     메어리: 존경해 마지않았던 선배가 사실은 환자들의 서류를 조작해,
- Neon context_scope:WRONG_CONTEXT_SCOPE — bluewater_wisland_24 L103~104:     메어리: 환자들에게는 백의의 천사라고 불리고, /     메어리: 귀여운 후배에게는 존경을 받던 한 의사가 있었습니다.

### D1__010__032 (A1_0056)

- 원 rationale: 상태: 미하라가 앞으로도 절대 유니를 혼자 두고 떠나는 일은 없을 것이라고 약속하고 유니가 이를 받아들인다 / 선후·근거: 아무 말도 안 해 주고 혼자 불안하게 했던 모든 일이 무사히 잘 끝난 뒤 침대를 다시 쓰며 나눈 약속이므로 물거품 정원 체류 중 불안 장면 뒤에 이어진다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — mihara_bondingchain_00 L76~79: 가슴속에 묻어두었던 불안들과 무력함이 하나둘씩 떠오르기 시작했다. / 미하라: ···아. / 유니를 지켜내지 못할 것 같다는 불안, / 믿으라고 했던 말들을 지키지 못할 것 같다는 불안,
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — unbreakable_sphere_dialog_18 L2~3: 미하라: 후후, 이 침대를 다시 사용하는 날이 왔네. / 미하라: 모든 일이 다 무사히 잘 끝나서 다행이야.

### D1__026__016 (A1_0058)

- 원 rationale: 상태: 에닉이 방주의 지상 부상 시퀀스를 개시·수행하여 방주 부상을 도왔다고 일레그가 회고한다 / 선후·근거: 공식 연표 93~470의 관리 활동 뒤에 연표 960(chapter_49_09)에서 방주 부상이 실제로 수행되었고 연표 970(chapter_50_18)에서 일레그가 이를 되짚는다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — chapter_50_18 L19~19: 일레그: 방주 부상이야 에닉 씨가 도와줘서 어떻게 됐다지먄···. 동력원의 힘이 너무 약해졌거든여.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — chapter_49_09 L240~240: 에닉: 현 시간부로 방주의 부상 시퀀스를 개시합니다.

### DR1__006__021 (A1_0063)

- 원 rationale: 상태: 크로우가 부사령관 선의 명령 자체를 거부할 수는 없으나 동네 주민을 팔아넘기는 배신자가 되기는 곤란하다며 신상 정보 제공 요청을 거절한다 / 선후·근거: d-outsiders_02에서 앞 기록 DR1__006__020의 정보 제공 요청 직후 이어지는 거절이다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — d-outsiders_02 L27~29: 크로우: 그건 좀 곤란한데. / 크로우: 우리가 아무리 대외적으로 정보부 소속이라지만. / 크로우: 안 그래도 척박한 동네 주민끼리 서로 팔아넘기는 건 좀 그렇지.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — d-outsiders_02 L34~36: 크로우: ···아니. / 크로우: 무려 부사령관 선에서 떨어진 명령인데 거부할 수야 있나. / 크로우: 단지 내 말은, 그게 날 배신자로 만드는 형태는 아니었으면 한다는 거야.

### D1__034__052 (A1_0064)

- 원 rationale: 상태: 요한의 꿈속에서 아나운서가 2차 지상 탈환전 실패에 따른 징계를 위해 중앙 정부가 총지휘관 '샛별'(요한)을 갱생관에 구속해 수사했으며 그가 탈출했다고 보도한다 / 선후·근거: 요한의 꿈 구간(L62)에서 나온 과거 보도이므로 dream_or_hypothetical 맥락의 독립 기록으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — goddess_fall_mini_09 L72~73: 요한: 그들은 진심으로 날 죽일 생각이었고, / 요한: 죽을 만큼의 부상을 입히기도 했으니까.
- Neon context_scope:WRONG_CONTEXT_SCOPE — goddess_fall_mini_09 L78~79: 세실: 예. 당신이 갱생관을 탈출해서 방주의 온 병력을 다 끌고 가 준 덕분에, / 세실: 제가 무사히 연구실을 빠져나와 아우터 림에 있는 엘리베이터를 타고 지상으로 올라갈 수 있었거든요.

### DR1__007__028 (A1_0065)

- 원 rationale: 상태: 이사벨이 지휘관의 의식 참여 부탁을 받아들여 마법진에 함께 선 뒤 영창에 맞춰 날아올라 한 쌍의 날개를 활짝 펼쳐 의식을 돕는다 / 선후·근거: DR1__007__027의 다짐 직후 같은 장면에서 실제로 비행을 수행해 조력을 실행한다
- Neon record_whole:SAME_STATE_SPLIT — wings_of_victory_01 L188~193: 이사벨: 이렇게나 사랑스러운 당신의 부탁인데. / 이사벨: 제가 어떻게 감히 거절할 수 있겠나요. / 이사벨: 그래서 제가 뭘 하면 되는 걸까요? / ···얼마 후. / 우리는 조각상 앞에 의식용 마법진을 그린 뒤, / 원 둘레의 세 지점에 각기 나누어 섰다.
- Neon record_whole:SAME_STATE_SPLIT — wings_of_victory_01 L204~205: 이사벨: 물론이죠, 사랑스러운 분. / 이사벨: 당신을 위해서라면 저는 못할 게 없답니다.

### D1__008__029 (A1_0066)

- 원 rationale: 상태: 리안이 "사장님 지시사항이 있어서 잠깐 들렀습니다."라고 하자 플로라가 "로벨리아 님의 지시사항이요?"라고 묻고 리안이 "예."라고 긍정한다. 리안은 미실리스 주가를 언급하며 사장님을 슈엔으로 이어지게 말한다. 지시 내용의 실제 전달은 따로 기록한다(D1__008__061) / 선후·근거: 같은 이야기 안 선형 진행으로 secret_garden_08(미실리스 슈엔 사장님 언급) 뒤 secret_garden_13에서 이어지며, 여러 장면을 결합해 로벨리아 님이 슈엔임을 확인한다
- Neon record_whole:SAME_STATE_SPLIT — secret_garden_13 L117~118: 리안: 이 정원의 영향인진 모르겠지만 미실리스의 주가도 조금씩 오르고 있어요. / 리안: 그러니 그 성격 나쁜 꼬맹··· 아니, 사장님도 느꼈겠죠.
- Neon record_whole:SAME_STATE_SPLIT — secret_garden_08 L66~66: 비스킷: 미실리스에 찾아가서 슈엔 사장님한테 시간을 좀 더 달라고 해보는 건요?
- Neon record_whole:SAME_STATE_SPLIT — project_matis_09 L14~14: 이사회의 여성 임원: 지금부터는 대 미실리스 인더스트리의 CEO예요.
- Neon claimants:WRONG_CLAIMANT — secret_garden_08 L66~66: 비스킷: 미실리스에 찾아가서 슈엔 사장님한테 시간을 좀 더 달라고 해보는 건요?
- Neon claimants:WRONG_CLAIMANT — project_matis_09 L14~14: 이사회의 여성 임원: 지금부터는 대 미실리스 인더스트리의 CEO예요.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — secret_garden_00 L28~29: 리안: 제가 이곳에 온 이유는. / 리안: 사장님의 지시사항을 전달하기 위해서입니다.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — project_matis_09 L14~14: 이사회의 여성 임원: 지금부터는 대 미실리스 인더스트리의 CEO예요.

### D1__022__039 (A1_0068)

- 원 rationale: 상태: 메이든이 익스터너 스쿼드 소속 니케라면 공과 사를 구분해 길로틴을 쓰러뜨려야겠지만 손도 못 내미는 히어로로 남아봤자 의미가 없다며 앞서 되뇌던 스쿼드 규율 우선 태도를 거둔다 / 선후·근거: 같은 이야기 안 선형 진행인 ice_dragon_saga_04·13·17 뒤의 ice_dragon_saga_24에서 태도가 전환된다
- Neon progression:FALSE_CHANGE — ice_dragon_saga_24 L14~20: 메이든: 익스터너 스쿼드 소속 니케 메이든이라면 당신을 쓰러뜨려야겠죠. / 메이든: 익스터너 스쿼드 소속 니케 메이든은 공과 사를 구분해야 하니까. / 메이든: 익스터너 스쿼드 소속 니케 메이든은 냉정 침착하고 방주를 위해 싸워야 하니까요. / 메이든: 그런데요. / 메이든: 그런데 말이죠. / 메이든: 당신에게 손도 못 내미는, / 메이든: 그런 히어로로 남아봤자 무슨 의미가 있겠어요.
- Neon progression:FALSE_CHANGE — ice_dragon_saga_24 L72~75: 익스터너 스쿼드. / 이레귤러가 된 니케를 제압 혹은 사살하기 위해 만들어져, / 그 존재 자체가 극비에 부쳐진 스쿼드. / 때문에 그들은 지금껏 소속감이란 걸 느껴본 적이 없었다.
- Neon record_whole:SAME_STATE_SPLIT — ice_dragon_saga_24 L14~16: 메이든: 익스터너 스쿼드 소속 니케 메이든이라면 당신을 쓰러뜨려야겠죠. / 메이든: 익스터너 스쿼드 소속 니케 메이든은 공과 사를 구분해야 하니까. / 메이든: 익스터너 스쿼드 소속 니케 메이든은 냉정 침착하고 방주를 위해 싸워야 하니까요.

### DR1__001__117 (A1_0069)

- 원 rationale: 상태: 마리안과의 추억이 갑자기 기억나지 않자 7호가 잊지 않겠다고 했었다며 이렇게 잊어버리면 안 된다고 다급해한다 / 선후·근거: 추락 이전 상황을 떠올린 fading_affection_3004의 다짐이라 독립으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — fading_affection_start L2~2: 오래된 프로젝트의 기록을 열람하기로 했다.
- Neon context_scope:WRONG_CONTEXT_SCOPE — fading_affection_3004 L21~25: 마리안과의 추억이 기억나지 않는다. / "왜··· 갑자기···?" / "잊지 않겠다고 했는데···." / "안 돼. 이렇게 잊어버리면 안 돼···!" / 7호는 다급하게 수송기에 탑승한다.
- Neon context_scope:WRONG_CONTEXT_SCOPE — fading_affection_3004 L34~34: [NEXT_ROUTE DEFAULT TARGET="fading_affection_3101"]

### D1__008__004 (A1_0070)

- 원 rationale: 상태: 2대 CEO 엔메의 실종을 숨기기 위해 정재계 인사들을 모아 연 승계식을 통해 슈엔이 미실리스 3대 CEO에 취임한다 / 선후·근거: project_matis_08의 차기 CEO 결정 보도에서 '이틀 뒤'(project_matis_09 L2) 승계식이 거행되어 직계·내정 상태에서 현직 CEO 직위로 전환된다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — project_matis_26 L285~286: 슈엔: 이로써 모든 메티스의 니케들이 만들어졌으니! / 슈엔: 메티스의 니케들은 모두 메티스 스쿼드라는 이름으로,

### D1__010__027 (A1_0071)

- 원 rationale: 상태: 미하라가 이곳에 처음 떨어지던 날부터 자신이 가진 힘만으로 계속 유니를 지켜낼 수 있을지 고민해 왔다고 밝히고, 소중한 사람들을 만들 때 첫 번째로 유니를 꼽는다 / 선후·근거: unbreakable_sphere 01장면에서 처음 만난 리틀 머메이드와 대화하는 시점이므로 그 뒤에 이어진다
- Neon record_whole:SAME_STATE_SPLIT — mihara_bondingchain_00 L78~79: 유니를 지켜내지 못할 것 같다는 불안, / 믿으라고 했던 말들을 지키지 못할 것 같다는 불안,
- Neon record_whole:SAME_STATE_SPLIT — mihara_bondingchain_01 L76~79: 미하라: 그때부터 계속 고민했던 것 같아. / 미하라: 난 정말 이대로 괜찮은 걸까? / 미하라: 내가 가진 이 힘만으로, 계속 유니를 지켜낼 수 있을까? / 미하라: ···하고.
- Neon record_whole:SAME_STATE_SPLIT — mihara_bondingchain_02 L3~7: 리틀 머메이드: [이걸로 미하라의 소중한 사람들을 만들어줄게.] / 리틀 머메이드: [미하라가 사람들을 묘사해 주면,] / 리틀 머메이드: [내가 그걸 듣고 최대한 비슷하게 만들어볼게.] / 미하라: 음··· 그럼, 역시 첫 번째는~ / 미하라: 유니겠지?
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — mihara_bondingchain_00 L95~98: 리틀 머메이드: [미하라?] / 미하라: !! / 미하라: 세이렌···? / 리틀 머메이드: [···괜찮아?]
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — mihara_bondingchain_01 L58~60: 리틀 머메이드: [미하라가 가진 고민··· 듣고 싶어.] / 미하라: 후후, 정말··· 별거 아닌데. / 미하라: 그냥··· 지금의 상황이 조금 불안해진 것 같아.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — mihara_bondingchain_01 L69~70: 미하라: 여기에 처음 떨어지던 날, / 미하라: 그 사실을 정말 뼈저리게 깨달았어.

### D1__056__021 (A1_0075)

- 원 rationale: 상태: 리버렐리오가 레비아탄과 지즈 앞에서 지휘관 일행과 자신이 같은 편이라고 일방적으로 주장한다 / 선후·근거: main_40_07의 일방 제안 뒤에 이어지는 main_40_09에서 정식 합의 없이 같은 편이라고 말한다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_40_08 L86~88: 맥스웰: 협상은 결렬이네, 헬레틱. / 리버렐리오: 내 말을 들을 생각이 없네. / 리버렐리오: 아쉬워.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_40_09 L36~40: 리버렐리오: 저기 있는 인간과 유사 인간들이 알려줬어. / 리버렐리오: 우린 같은 편이거든. / 레비아탄: 뭐··· 라고···? / [CHOICE_START] /   [OPTION TEXT="듣지 마! 거짓말이야!"]

### DR1__007__030 (A1_0077)

- 원 rationale: 상태: 노아가 연락 없는 이사벨이 또 가짜(지휘관)에게 문자 폭탄을 보내고 있을 것이라고 말한다 / 선후·근거: blabla_inherit_001에서 노아가 추측한 내용으로 바로 뒤 지휘관의 부정 기록의 앞 상태로 둔다

### DR1__005__012 (A1_0080)

- 원 rationale: 상태: 은화가 과거에는 라피가 입만 산 녀석과 화력 멍청이의 부족한 움직임을 보완해 주었기에 카운터스가 강했다고 인정한다 / 선후·근거: main_34_01 L107의 '강했지만'은 L108의 '지금은'과 대비되는 과거 평가다. 강하다고 본 시점은 특정할 수 없지만 지금의 평가(DR1__005__013)보다 앞이라는 상대 순서는 이 문장이 직접 말한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_34_01 L94~95: 네온: 우, 우리도 잘 싸우는데요? / 은화: 그랬었지.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_34_01 L106~108: 은화: 구심점을 잃은 카운터스는 전력 외다. / 은화: 입만 산 녀석과 화력 멍청이의 부족한 움직임을 라피가 보완해 줬기에 카운터스는 강했지만. / 은화: 지금은 보완은커녕 상황을 망치고만 있군.

### D1__014__003 (A1_0082)

- 원 rationale: 상태: 베스티는 라피가 탈퇴한 이후 은화가 라피를 몇 번이나 찾아갔으나 만날 수 없었다고 들었다고 전해, 갑작스러운 이별 뒤에도 라피를 거듭 찾은 미련을 간접적으로 보여 준다 / 선후·근거: main_31_07 L57·L73의 '그 이후에' 표현으로 앱솔루트 함께 활동하던 시기(D1__014__001) 직후임이 원문으로 확인된다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_31_07 L70~74: 엠마: 그런데 이별이 그런 식으로 되어버렸으니까, 이해가 안 가는 건 아니지. / 아니스: 쟤 성격에 찾아가서 멱살이라도 잡고 물어봤을 것 같은데. / 베스티: 으, 은화 있잖아. / 베스티: 그 이후에 라피를 몇 번이나 찾아갔어. / 베스티: 그런데 만날 수 없었다고··· 했어.

### D1__020__034 (A1_0087)

- 원 rationale: 상태: 베스티는 임무에서 자꾸 뒤에만 있으라고 하는 은화에게 베히모스와의 싸움에서 진 일 때문에 이제 자신을 믿을 수 없어진 것이냐고 따지며 갈등을 겪는다 / 선후·근거: 택티컬 업 플랜과 베히모스 복수 이후 시점인 absolute_04에서 불신 의구심으로 전환되었고 같은 대화가 absolute_14의 회상으로 다시 제시된다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — absolute_04 L65~68: 베스티: 베히모스랑 싸우라고 남았을 때···. / 베스티: 내, 내가 져서 그래? / 은화: 뭐? / 베스티: 그때 이기지 못해서··· 이젠 날 믿을 수 없어진 거야?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — absolute_04 L76~81: 베스티: 내, 내가 잘못한 거겠지? / 베스티: 라피한테 그랬는데···. / 베스티: 더 많이 시간을 보내고···. / 베스티: 더 많이 친해질 거라고 했는데···. / 베스티: 라피가 부러워할 정도로···. / 베스티: 친해질 거라고··· 했는데···.

### D1__003__014 (A1_0093)

- 원 rationale: 상태: 지휘관이 라피와 자신이 전우에 가까운 느낌이라는 라플라스의 말에 맞다고 동의한다 / 선후·근거: 같은 main_11_04 장면 안에서 라플라스의 질문(L38-L42) 직후 지휘관이 답하는(L43-L46) 줄 순서 진행이다
- Neon progression:SAME_STATE_SPLIT — main_11_04 L35~42: 라플라스: ···라피. 넌 지휘관과 무슨 관계지? / 라피: ?? 니케와 지휘관의 관계야. / 라플라스: 아냐. 그런 걸 물어본 게 아니다. / 라플라스: 실례되는 행동이지만, 둘의 작전 수행 내역을 살펴봤다. / 라플라스: 그 결과. 단순한 지휘관과 니케의 관계라고는 생각되지 않아. / 맥스웰: 오~ 뭐야 뭐야? 설마 둘이···? / 라플라스: 나의 감상으로는···. 전우에 가까운 느낌이었다. / 라플라스: 내가 느낀 바가 맞나?
- Neon progression:SAME_STATE_SPLIT — main_11_04 L44~44: [OPTION TEXT="맞아."]
- Neon prev_link_ids:SAME_STATE_SPLIT — main_11_04 L35~42: 라플라스: ···라피. 넌 지휘관과 무슨 관계지? / 라피: ?? 니케와 지휘관의 관계야. / 라플라스: 아냐. 그런 걸 물어본 게 아니다. / 라플라스: 실례되는 행동이지만, 둘의 작전 수행 내역을 살펴봤다. / 라플라스: 그 결과. 단순한 지휘관과 니케의 관계라고는 생각되지 않아. / 맥스웰: 오~ 뭐야 뭐야? 설마 둘이···? / 라플라스: 나의 감상으로는···. 전우에 가까운 느낌이었다. / 라플라스: 내가 느낀 바가 맞나?
- Neon prev_link_ids:SAME_STATE_SPLIT — main_11_04 L44~44: [OPTION TEXT="맞아."]
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_11_04 L41~42: 라플라스: 나의 감상으로는···. 전우에 가까운 느낌이었다. / 라플라스: 내가 느낀 바가 맞나?
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_11_04 L44~44: [OPTION TEXT="맞아."]

### DR1__001__152 (A1_0095)

- 원 rationale: 상태: 지휘관이 마리안도 자신을 지키고 싶어 했음을 기뻐하며 이 좁고 어두운 곳에서 나가 마리안과 더 많은 곳에 가보고 행복한 미래를 맞이하고 싶다며 이겨내서 호수 밖으로 나가자고 제안한다 / 선후·근거: 앞 장면 고백(DR1__001__149)에 이어 2257에서 함께 호수 밖으로 나가 행복해지자는 제안으로 이어진다
- Neon bidirectional:BIDIRECTIONAL_WRONG — fading_affection_2257 L2~5: "저도··· 그래요." / "사실은··· 저도 무서워요. 그런데도···." / 마리안도 지휘관과 눈을 마주했다. / "지휘관과 함께여서 다행이라고 생각해요."
- Neon bidirectional:BIDIRECTIONAL_WRONG — fading_affection_2257 L15~16: "이 좁고 어두운 곳에서 나가서, 마리안과 더 많은 곳에 가보고 싶어." / "행복한 미래를 맞이하고 싶어."
- Neon bidirectional:BIDIRECTIONAL_WRONG — fading_affection_2257 L22~23: "예. 지휘관. 반드시 이겨서···." / "행복해져요, 우리."

### D1__010__003 (A1_0096)

- 원 rationale: 상태: 미하라가 유니와 헤어지기 싫다는 말에 자신도 그렇다고 동의한다 / 선후·근거: 같은 4장 앞선 00장면의 유대 진술 뒤에 이어지는 08장면 대사다
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_04_08 L15~16: 유니: 유니는 폐기되기 싫어. 미하라랑 헤어지기 싫은걸. / 미하라: ···그래. 나도 그래.

### D1__008__027 (A1_0101)

- 원 rationale: 상태: 에닉이 "3대 기업 CEO 및 두 분 부사령관님께 회의를 요청 드렸습니다."라고 하자 슈엔이 "우리 미실리스에선 이미 이것저것 많이 해결해주고 있는 것 같은데."라고 답한다. 슈엔이 미실리스를 "우리"라고 부르며 미실리스 쪽 사람으로 말하지만, 이 문답에서 누구도 슈엔을 CEO라고 직접 말하지 않으므로 CEO 직위 진술로 보는 것은 가능성이다. 회의에서 미실리스를 대표해 발언한 행위는 따로 기록한다(D1__008__060) / 선후·근거: project_matis_09에서 처음 취임한 뒤의 재임 상태로 읽는다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — bluewater_wisland_00 L4~6: 에닉: 3대 기업 CEO 및 두 분 부사령관님께 회의를 요청 드렸습니다. / 슈엔: ···위기 상황이라. / 슈엔: 우리 미실리스에선 이미 이것저것 많이 해결해주고 있는 것 같은데.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — project_matis_09 L14~14: 이사회의 여성 임원: 지금부터는 대 미실리스 인더스트리의 CEO예요.

### D1__023__042 (A1_0110)

- 원 rationale: 상태: 라피가 지난 총력전에서 언체인드로 쏜 대상을 '마리안'이라 부르려다 당시 명칭인 '모더니아'로 고쳐 말한다 / 선후·근거: main_15_10(연표 330) 선택지 다른 갈래의 회고 대사라 배타 갈래 규칙에 따라 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_15_10 L48~49:     라피: 지난 총력전에서 지휘관이 마리안···. /     라피: 아니, 모더니아를 언체인드로 쐈을 때.

### DR1__003__050 (A1_0111)

- 원 rationale: 상태: 지휘관실에서 아이돌 아니스 단독 콘서트를 열자는 아니스의 제안을 지휘관이 좋다고 받아들인다 / 선후·근거: blabla_anis_012에서 DR1__003__049의 제안 직후 지휘관의 수락으로 합의된다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_anis_012 L191~202:   [MSG SENDER="아니스"] /     지휘관님만 원하면 /   [MSG_END] /   [MSG SENDER="아니스"] /     지휘관실에서 아이돌 아니스 단독 콘서트!!! /   [MSG_END] /   [MSG SENDER="아니스"] /     같은 거 어때ㅐㅐ?!?! /   [MSG_END] /   [MSG SENDER="지휘관" IS_SENDER="true"] /     좋지 /   [MSG_END]
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_anis_012 L204~204:     라피, 네온과 각자 T.T. STAR 멤버 한 명씩 맡아 찍어주기로 했던 건 비밀로 하자··· ···.

### D1__014__019 (A1_0116)

- 원 rationale: 상태: 베스티는 신입으로 앱솔루트에 들어왔을 당시 왜 자신이 앱솔루트에 들어오게 되었는지 이해할 수 없어 몇 번이고 도망치고 싶었다고 회고한다 / 선후·근거: absolute_07 L9-L11·L26-L28에서 스쿼드 합류 직후(D1__014__017 뒤)부터 첫 임무 전까지의 상태임이 원문으로 확인된다
- Neon relation_type:WRONG_RELATION_TYPE — absolute_07 L9~11: 엠마: 어휴~ 이제 막 온 신입한테 뭐라고 하는 거야~ / 엠마: 반가워. 네가 베스티지? / 베스티: 어, 으, 응··· 마, 맞아. 베스티···.
- Neon relation_type:WRONG_RELATION_TYPE — absolute_07 L24~28: 진짜 얘랑은 잘 지낼 수 없겠다고 생각했어. / 내가 왜 저런 애랑 같이 있는지, / 왜 내가 앱솔루트에 들어오게 되었는지··· 전부 이해할 수 없었어. / 몇 번이고 도망치고 싶었던 것 같아. / 그런데 첫 임무를 했던 날···.

### D1__013__029 (A1_0117)

- 원 rationale: 상태: 슈엔이 "나는 지금 네 하인이니까. 안그래?"라며 자신이 지휘관의 하인이라고 말하고 지휘관이 방법을 찾아오면 도와주겠다고 밝힌다. 부리는 쪽은 지휘관, 부려지는 쪽은 슈엔이다 / 선후·근거: 연표 910(main_45_02)의 지원 제안(D1__013__045)에 이어 연표 970(chapter_50_24)에서 스스로 하인 처지임을 말한다
- Neon record_whole:SAME_STATE_SPLIT — chapter_50_24 L219~221: 슈엔: 뭐, 그래. 둘이나 셋이나 보관하는데 드는 비용은 거기서 거기니까. / 슈엔: 왕자님이 방법을 찾아오면, 도와줄게. / 슈엔: 나는 지금 네 하인이니까. 안그래?
- Neon record_whole:SAME_STATE_SPLIT — main_45_02 L135~140: 슈엔: 작전 중에 필요한 건 뭐 없어? 있으면 말해. 갖다 바쳐줄 테니까. / [CHOICE_START] /   [OPTION TEXT="지금은 됐어. 필요하면 얘기할게."] /   [OPTION_END] / [CHOICE_END] / 슈엔: 그래그래. 마음~껏 지갑처럼 부려 먹어주세요, 예?

### D1__003__045 (A1_0131)

- 원 rationale: 상태: 네온의 반박 뒤 "진짜 울었어?"라는 지휘관의 물음에 라피가 "···걱정은 했습니다."라고 답한다. 울었다는 것은 받아들이지 않았지만 지휘관을 걱정했다는 점은 인정한다 / 선후·근거: 같은 장면 L130-131의 네온 반박(D1__003__060) 뒤 L133-136에서 이어진다. 걱정한 과거 시점은 특정되지 않아 anchor는 두지 않는다
- Neon record_whole:SAME_STATE_SPLIT — 데이파라_00 L130~131: 네온: 그렇지 않아요. 그때 라피는 분명히 울고 있었어요. / 네온: 스승님을 걱정하는 마음에, 가슴으로 울고 있었다구요!
- Neon record_whole:SAME_STATE_SPLIT — 데이파라_00 L136~136: 라피: ···걱정은 했습니다.
- Neon progression:FALSE_CHANGE — 데이파라_00 L130~131: 네온: 그렇지 않아요. 그때 라피는 분명히 울고 있었어요. / 네온: 스승님을 걱정하는 마음에, 가슴으로 울고 있었다구요!
- Neon progression:FALSE_CHANGE — 데이파라_00 L136~136: 라피: ···걱정은 했습니다.

### D1__169__012 (A1_0145)

- 원 rationale: 상태: 슈엔이 정의가 자기 곁에 있는데 누가 자신을 심판하느냐고 일축하며, 머스탱에게 게임 센터에 하이에나들이 어슬렁거린다던데 갖고 있는 것들 관리나 잘하라고 맞받아친다 / 선후·근거: main_18_14 L37-L41에서 앞 기록 D1__169__011 직후 슈엔이 머스탱의 죄 지적을 부정하며 역으로 조롱한다
- Neon progression:FALSE_CHANGE — main_18_14 L33~36: 머스탱: 너무 그렇게 자만하지 않는 게 좋을 거예Yo. / 머스탱: ENIKK이 심판하지 않았다고 해도. / 머스탱: You의 죄를 아는 사람은 어디에나 있Go. / 머스탱: 그들이 모두 You의 죄가  죄가 아니라고 인정한 건 아니니까Yo.
- Neon progression:FALSE_CHANGE — main_18_14 L37~41: 슈엔: 하하! 누가 나를 심판해? / 슈엔: 정의가 내 곁에 있는데. / 슈엔: 그러는 너나 갖고 있는 것들 관리 잘하셔. / 슈엔: 게임 센터인지 뭔지 하는 곳에 왠 하이에나들이 어슬렁 거린다던데. / 슈엔: 그러다 토끼 뱃속에 있는 황금들을 다 파 먹혀 버릴 테니까!

### D1__010__026 (A1_0164)

- 원 rationale: 상태: 미하라가 처음 방주를 떠날 때 새로운 바디를 받았으니 어떻게 해서든 유니와 함께 희귀 랩쳐를 잡을 수 있을 거라고 생각했다고 회고한다 / 선후·근거: wordless 13장면에서 바디 교체를 마치고 랩쳐 희귀 개체 탐색을 첫 목표로 방주를 떠나던 시점의 생각으로 이어진다
- Neon record_whole:SAME_STATE_SPLIT — mihara_bondingchain_01 L63~64: 미하라: 처음 방주를 떠날 때만 해도 새로운 바디를 받았겠다~ / 미하라: 어떻게 해서든 유니와 함께 희귀 랩쳐를 잡을 수 있을 거라고 생각했거든.
- Neon record_whole:SAME_STATE_SPLIT — wordless_13 L85~87: 미하라: 후후, 많이 낯설어? / 유니: ··· ···. / 미하라: 괜찮아. 내가 늘 유니 옆에 있을 테니까.
- Neon record_whole:SAME_STATE_SPLIT — wordless_13 L89~90: 미하라: 앞으로 한 달 안에 랩쳐 희귀 개체를 찾는 것. / 미하라: 그게 우리의 첫 번째 목표가 될 거야.

### D1__013__052 (A1_0165)

- 원 rationale: 상태: "우리 협력하자."는 슈엔의 제안에 지휘관이 "거절한다."라고 답한다. main_15_12의 메신저에서도 언체인드를 가져오면 테러 계획서를 없애 주겠다는 거래에 곧바로 "됐어"라고 답하고 "조작된 문서란 걸 밝히면 그만이야"라고 반박하며, 손잡자는 말에도 "절대로", "그럴 생각은"이라며 협력을 거절한다 / 선후·근거: main_15_11·main_15_12(연표 330)에서 같은 거절이 되풀이되어 한 기록으로 묶는다
- Neon relation_type:WRONG_RELATION_TYPE — main_15_11 L86~86: 슈엔: 이러지 말고 우리 협력하자.
- Neon relation_type:WRONG_RELATION_TYPE — main_15_11 L94~94:   [OPTION TEXT="거절한다."]
- Neon relation_type:WRONG_RELATION_TYPE — main_15_12 L116~118:   [MSG SENDER="지휘관" IS_SENDER="true"] /     됐어 /   [MSG_END]
- Neon relation_type:WRONG_RELATION_TYPE — main_15_12 L128~129:   [MSG SENDER="지휘관" IS_SENDER="true"] /     조작된 문서란 걸 밝히면 그만이야
- Neon relation_type:WRONG_RELATION_TYPE — main_15_12 L197~207:   [MSG SENDER="슈엔"] /     나랑 손 잡는 거 /   [MSG_END] /   [MSG SENDER="지휘관" IS_SENDER="true"] /     절대로 /   [MSG_END] /   [MSG SENDER="슈엔"] /     네가 언체인드의 샘플을 구해오고 /   [MSG_END] /   [MSG SENDER="지휘관" IS_SENDER="true"] /     그럴 생각은

### D1__056__028 (A1_0169)

- 원 rationale: 상태: 지휘관이 리버렐리오와 자신도 대화를 통해 협력하기로 한 관계라고 현재의 협력 관계를 규정한다 / 선후·근거: main_41_03의 한시적 동맹 성립 이후 협력 동행 중인 liberalio_02에서 현재 협력 관계의 성격을 대화의 결과로 말한다
- Neon record_whole:SAME_STATE_SPLIT — liberalio_02 L60~60:   [OPTION TEXT="아니지, 너랑 나도 대화를 통해 협력하기로 한 거잖아."]
- Neon record_whole:SAME_STATE_SPLIT — liberalio_01 L49~50: 리버렐리오: 어쨌든 왜 경계하는 건지 이해할 수가 없어. / 리버렐리오: 한시적이지만, 협력하기로 했잖아.
- Neon record_whole:SAME_STATE_SPLIT — main_41_03 L49~51: 리버렐리오: 그 말은, 협력한다는 의미로 받아들이면 될까? / [CHOICE_START] /   [OPTION TEXT="한시적 동맹이라고 해두자."]

### DR1__001__030 (A1_0171)

- 원 rationale: 상태: 지휘관이 마리안이 자신에게 삶의 의미를 찾게 해주었다고 회고한다 / 선후·근거: maria-n_14에서 함께 살아남기로 한 이후의 동행을 되짚는 진술이다
- Neon subject:DIRECTION_REVERSED — maria-n_22 L214~214:   [OPTION TEXT="···고마워. 삶의 의미를 찾게 해줘서."]
- Neon target:DIRECTION_REVERSED — maria-n_22 L214~214:   [OPTION TEXT="···고마워. 삶의 의미를 찾게 해줘서."]
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — maria-n_22 L214~214:   [OPTION TEXT="···고마워. 삶의 의미를 찾게 해줘서."]

### DR1__004__019 (A1_0175)

- 원 rationale: 상태: 시프티로 위장한 슈엔이 카운터스 일행을 동료들이라 부르며 이별하고 싶지 않다고 말한다; main_09_07과 결합해 화자가 슈엔으로 특정된다 / 선후·근거: main_08_05(연표 250)에서 위장 상태로 말한 쌍방 동료 지칭을 일방 감정과 나눠 적는다
- Neon context_scope:WRONG_CONTEXT_SCOPE — main_09_07 L24~24: 슈엔: 쨘- 사실 시프티는 미실리스의 CEO 슈엔이었습니다!
- Neon context_scope:WRONG_CONTEXT_SCOPE — main_09_07 L40~43: 아니스: 시프티는 어떻게 했지? / 슈엔: 정기 합숙 훈련인가 뭐던가. 아무튼 한 달 전부터 거기서 교육 중이야. / 아니스: 아, 그럼 처음부터 시프티인 척 한 건가? / 슈엔: 그렇지.
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_08_05 L76~79: 시프티: 저는 여러분이 오래 살아남았으면 좋겠어요. / 시프티: 그걸 도와주고 싶고요. / 시프티: 이젠··· 이별하고 싶지 않거든요. / 시프티: 동료들과.
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_08_05 L81~83: 시프티: 믿어 주시면··· 안 될까요? / 아니스: ···미안. 완전히 믿는다는 건 나한테는 불가능한 일이야. / 아니스: 그래도, 힘은 내볼게.

### D1__169__019 (A1_0181)

- 원 rationale: 상태: 폴리의 동행 제안에 지휘관이 가자고 답해 A.C.P.U.와 카운터스의 동행이 성립한다 / 선후·근거: main_22_01 L67-L72에서 앞 기록 D1__169__018의 제안 직후 수락으로 상호 동행이 확정된다
- Neon progression:FALSE_CHANGE — main_22_01 L68~68: 폴리: A.C.P.U.가 카운터스와 동행하겠습니닷!
- Neon progression:FALSE_CHANGE — main_22_01 L70~70: [OPTION TEXT="응. 가자."]
- Neon prev_link_ids:SAME_STATE_SPLIT — main_22_01 L68~68: 폴리: A.C.P.U.가 카운터스와 동행하겠습니닷!
- Neon prev_link_ids:SAME_STATE_SPLIT — main_22_01 L70~70: [OPTION TEXT="응. 가자."]

### D1__168__023 (A1_0182)

- 원 rationale: 상태: 슈엔이 장난질에 방해가 될 것 같아 엑시아를 그렇게 만들었다는 지적은 오해라며 중앙 정부 해킹 범죄에 대해 방주의 시민으로서 의무를 수행했을 뿐이라고 동기를 달리 말한다 / 선후·근거: main_09_07 L52-L54에서 D1__168__022의 사적 동기를 부정하며 두 과거 진술 모두 성립 시점이 특정되지 않아 order_basis는 unknown으로 둔다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_09_07 L45~46: 슈엔: 응. 중앙 정부 해킹이라니, 너무 하잖아. / 슈엔: 왠지 슬슬 나에 대해 눈치챌 것 같기도 해서. 그냥 치워버렸어.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_09_07 L53~54: 슈엔: 오해가 있나 보네. 중앙 정부 해킹은 엄연한 범죄야. / 슈엔: 난 방주의 시민으로서 의무를 수행했을 뿐이고.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_09_07 L56~56: 슈엔: 난 괜찮아. 지들이 어쩔 건데. 너희도 마찬가지고.

### D1__012__014 (A1_0189)

- 원 rationale: 상태: 컨트리 풍 음악이 자신의 취향과 맞지 않지만 레드 후드가 남겨준 카세트 플레이어이기에 취향을 맞춰보려 노력하겠다고 애정을 드러낸다 / 선후·근거: main_26_11 L88-94에서 레드 후드가 유언 녹화를 부탁하고 떠난 뒤, blabla_counters_018 L97에서 그 녹화본 전달 여부를 묻는 대화가 나와 main_26_11 이후임이 확인된다
- Neon record_whole:SAME_STATE_SPLIT — main_26_11 L137~138: 라피: 나의 친구, 나의 스승. / 라피: 나의 이상향.
- Neon record_whole:SAME_STATE_SPLIT — main_36_12 L85~86: 라피: 후후. 예. 그렇습니다. / 라피: 예나 지금이나, 저는 취향이 한결같군요.
- Neon record_whole:SAME_STATE_SPLIT — blabla_counters_018 L82~82: 레드 후드가 남겨준 거니까.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — blabla_counters_018 L97~97: 레드 후드 녹화한 거 필그림 애들한테 보냈어?
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_26_11 L88~88: 레드 후드: 나 녹화해 줘.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_36_12 L85~86: 라피: 후후. 예. 그렇습니다. / 라피: 예나 지금이나, 저는 취향이 한결같군요.

### D1__027__049 (A1_0191)

- 원 rationale: 상태: 드레이크가 메티스라는 지목에 자신이 메티스가 아니라 앱솔루트라고 부인한다 / 선후·근거: perfect_maid_02 회상 장면 L60의 엔터 헤븐 남성 발언(D1__027__048)을 바로 뒤 L61에서 부정하나 회상 시점을 특정할 수 없어 unknown으로 잇는다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — perfect_maid_02 L60~63: 엔터 헤븐 남성: 이, 이 사람···! 메티스예요! / 드레이크: 아니다! 난 앱솔루트다! / 엔터 헤븐 남성: 거짓말! / 드레이크: ···들켰군. 사실은 메티스다.

### D1__003__008 (A1_0192)

- 원 rationale: 상태: 라피가 니케는 인간이 아니라 병기일 뿐이며 대파된 니케가 다시 나타나는 것도 흔한 일이니 복잡한 표정을 짓지 말아 달라며 지휘관과 감정적 거리를 둔다 / 선후·근거: main_02_12(연표 130)에서 처음 확인되는 태도다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_02_12 L60~64: 라피: 이 기회에 확실히 말씀드리자면···. / 라피: 우리 니케는 인간이 아닙니다. / 라피: 인류의 적인 랩쳐와 맞서 싸우기 위해, 큰 힘과 불멸을 가둬두고 있는 병기일 뿐입니다. / 라피: 대파된 니케가 아무렇지도 않게 다시 나타나는 건 흔히 있는 일이죠. / 라피: 그러니 그런 복잡한 표정은 짓지 말아 주십시오.

### D1__024__021 (A1_0204)

- 원 rationale: 상태: 선택지 한 갈래에서 메어리는 과거 자신이 환자 서류를 조작해 뇌를 넘겨 니케로 만든 장본인이었고 그 죄를 끊어내기 위해 페퍼가 자신을 계단에서 밀었다고 말한다 / 선후·근거: 선택지 옵션 안 과거 진술이므로 branch 맥락의 독립 기록으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — bluewater_wisland_24 L88~88: 메어리: 그 선배의 죄를 끊어내기 위해 계단에서 밀었던 범인이,
- Neon context_scope:WRONG_CONTEXT_SCOPE — bluewater_wisland_24 L89~89: 메어리: 바로 페퍼 자신이었다는 걸.
- Neon context_scope:WRONG_CONTEXT_SCOPE — bluewater_wisland_24 L121~121: 메어리: 그 악마 같은 모습을 보다못한 후배는,
- Neon context_scope:WRONG_CONTEXT_SCOPE — bluewater_wisland_24 L122~122: 메어리: 결국 그 의사의 죄를 끊어내기 위해 아주 높은 곳에서 등을 밀어버렸죠.
- Neon context_scope:WRONG_CONTEXT_SCOPE — bluewater_wisland_26 L110~111: 마침내 [인간 페퍼]가 [인간 메어리]의 등을 밀어 심판했던 / 바로 그 계단 앞에 다다른 순간.

### D1__023__041 (A1_0208)

- 원 rationale: 상태: 네온이 과거 언체인드를 쏜 대상을 '마리안'이라 부르려다 당시 명칭인 '모더니아'로 고쳐 말한다 / 선후·근거: main_15_10(연표 330) 선택지 한 갈래의 회고 대사라 배타 갈래 규칙에 따라 독립 기록으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — main_15_10 L28~28: 네온: 원래 우리가 갖고 있던 언체인드는 마리안···.
- Neon context_scope:WRONG_CONTEXT_SCOPE — main_15_10 L29~29: 네온: 아니, 모더니아랑 싸울 때 쏴 버렸잖아요.
- Neon context_scope:WRONG_CONTEXT_SCOPE — main_15_10 L48~48: 라피: 지난 총력전에서 지휘관이 마리안···.
- Neon context_scope:WRONG_CONTEXT_SCOPE — main_15_10 L49~49: 라피: 아니, 모더니아를 언체인드로 쐈을 때.

### D1__010__011 (A1_0209)

- 원 rationale: 상태: 처벌로 나가기 직전 마지막 1분을 얻은 유니가 고개를 들어 카메라를 조심스레 응시하며 미하라를 불러 한마디를 남기려 한다 / 선후·근거: 회상 장면이나 마나가 발언을 허락한 wordless 00장면(연표 500) 시점의 일이므로 공식 연표 490(24장 04장면)의 거부 상태에서 바뀐 행동이다
- Neon record_whole:SAME_STATE_SPLIT — wordless_00 L45~46: 유니: 딱 한마디만···. / 유니: 미하라에게 딱 한 마디만 하게 해주세요··· 부탁할게요··· 네?
- Neon record_whole:SAME_STATE_SPLIT — wordless_10 L36~37: 그러고는 고개를 들어 카메라를 조심스레 응시했다. / 유니: ···미하라.
- Neon anchor:ANCHOR_INVALID — wordless_10 L31~32: 마나: ···마지막으로 1분 드리겠습니다. / 마나: 이제 정말 나가야 합니다.

### D1__024__007 (A1_0210)

- 원 rationale: 상태: 지금의 페퍼는 죽어도 남을 해치기 싫은 사람이므로 인간 페퍼 역시 누군가를, 하물며 메어리 선배를 밀었을 리 없다고 주장한다 / 선후·근거: 인간 페퍼가 인간 메어리의 등을 밀어 심판했던 과거 사건 이후 지금의 페퍼가 그 가능성을 부정하므로 원문상 뒤이며 앞 사실과 부딪힌다

### D1__018__021 (A1_0211)

- 원 rationale: 상태: 토커티브가 유사 인간의 편에서 랩쳐를 막는 마리안을 자신들의 편에 있어야 할 자신의 꿈이라 여기며 유사 인간들이 빼앗아 갔다고 분노한다. 마리안이 다른 편에 서게 된 변화 자체는 D1__018__070에 있다 / 선후·근거: 연표 540인 last_kingdom_38에서 토커티브의 집착이 처음 직접 드러난다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — last_kingdom_38 L15~16: 토커티브: [저렇게 될 수가 없다! 운명이자 숙명을 거스를 순 없다!] / 토커티브: [어째서 우리의 편이 아니라, 네놈들의 편에 서서 싸우고 있는 건가!]
- Neon record_whole:EVIDENCE_NOT_SUPPORT — last_kingdom_38 L27~28: 토커티브: [나의 사명···! 나의 긍지···! 나의 자리를 빼앗아 간 것도 모자라···!] / 토커티브: [나의 꿈마저 빼앗아 갈 셈이냐!!]
- Neon record_whole:EVIDENCE_NOT_SUPPORT — last_kingdom_42 L6~8: 인디빌리아: ···토커티브가 당신한테 관심이 매우 많은 것 같더군요. / 인디빌리아: 헬레틱에서 다시 돌아온 유일한 존재···. / 인디빌리아: 라는데.

### D1__018__025 (A1_0217)

- 원 rationale: 상태: 마리안을 먹으라는 인디빌리아의 제안을 토커티브가 "거절한다."라고 물리치고 "나는 마리안을 지켜야 하니까.", "마리안은 퀸의 다음 몸이 될 것이다.", "온전해야 할 필요가 있다는 얘기지."라고 이유를 밝힌다. 앞서 인디빌리아가 말한 토커티브의 큰 관심이 마리안을 퀸의 다음 몸으로 온전히 지키려는 것이었다고 다시 읽힌다. 이를 들은 인디빌리아의 해석은 따로 기록한다(D1__018__066) / 선후·근거: 연표 540의 last_kingdom_42에서 인디빌리아가 말한 관심(D1__018__022) 뒤 연표 820의 goddess_fall_07 L75-84에서 그 이유가 공개된다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — goddess_fall_07 L78~81: 토커티브: [나는 마리안을 지켜야 하니까.] / 인디빌리아: ···뭐라고요? / 토커티브: [마리안은 퀸의 다음 몸이 될 것이다.] / 토커티브: [온전해야 할 필요가 있다는 얘기지.]
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — goddess_fall_07 L85~86: 인디빌리아: 후후. 그래서 그렇게 애지중지했던 것이군요. / 인디빌리아: 퀸 인자를 담을 수 있는 그릇··· 이 필요했던 것이군요.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — goddess_fall_07 L104~104: 토커티브: [그건··· 구미가 당기는군.]

### DR1__007__022 (A1_0220)

- 원 rationale: 상태: 지휘관이 이사벨이 말한 둘만의 작은 결혼식 계획에 자신이 동의한 적이 없다고 밝힌다 / 선후·근거: DR1__007__021 직후 같은 장면에서 D가 동의한 일이냐고 묻자 지휘관이 아니라고 답해 이사벨의 일방 계획을 부정한다
- Neon bidirectional:BIDIRECTIONAL_WRONG — church_04 L128~130: 이사벨: 그리고 신이 축복하는 이곳에서, 우리만의 작은 결혼식을 올리는 거야···. / D: ··· ···. / D: (너도 동의한 일이야?)
- Neon bidirectional:BIDIRECTIONAL_WRONG — church_04 L132~132: [OPTION TEXT="(아니.)"]

### DR1__003__011 (A1_0224)

- 원 rationale: 상태: 아니스가 일단은 자신들도 지휘관을 믿어 보겠다고 답한다 / 선후·근거: main_01_10 선택지 두 번째 갈래에서 처음 확인되는 아니스 쪽 진술이다
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_01_10 L72~75:   [OPTION TEXT="난 너희를 믿어."] /     아니스: 하하. 도대체 뭘 보고 우릴 믿는다고 말하는지 원. /     아니스: 좋아. 우리도 지휘관님을 믿어볼게. /     아니스: 일단은 말이야.

### D1__010__002 (A1_0228)

- 원 rationale: 상태: 유니가 미하라와 헤어지기 싫다며 폐기되기 싫다고 말한다 / 선후·근거: 4장 08장면(연표 160)에서 처음 확인되는 유니의 감정 진술이다
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_04_08 L15~16: 유니: 유니는 폐기되기 싫어. 미하라랑 헤어지기 싫은걸. / 미하라: ···그래. 나도 그래.

### DR1__006__047 (A1_0229)

- 원 rationale: 상태: 슈엔이 에닉이 죄를 묻지 않았으니 자신은 방주 시민들에게 해를 끼치는 잘못을 한 것이 아니라며 잉그리드의 질책에 맞서고 메티스의 인기가 부러워 그러느냐고 비꼰다 / 선후·근거: main_18_14에서 앞 기록 DR1__006__046의 질책 직후 이어지는 슈엔의 반박이다
- Neon progression:FALSE_CHANGE — main_18_14 L14~18: 잉그리드: 진지하게 대답해라! / 잉그리드: 넌 지금 이 일이 얼마나 심각한 일인지 모르나? / 슈엔: 뭐. / 슈엔: 뭐가 그렇게 또 심각해야 하는 건데. / 슈엔: 내가 뭐 잘못했어?
- Neon progression:FALSE_CHANGE — main_18_14 L29~31: 슈엔: 다들 우리 메티스의 인기가 부러워서  어쩔 줄 모르겠나 본데. / 슈엔: 부러우면 너희도 하시던가! / 슈엔: 통할지 모르겠지만.

### DR1__007__009 (A1_0234)

- 원 rationale: 상태: 노아가 이사벨이 집요하게 가짜(지휘관)의 일거수일투족을 다 감시하며 그 때문에 가짜도 고생 좀 했다고 말한다 / 선후·근거: 연표 460인 DR1__007__005 뒤 연표 800인 eden_spear_02에서도 노아가 이사벨의 집요한 감시를 거듭 지적하며, 지휘관이 별칭(가짜)으로만 언급되므로 가능성으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — main_21_17 L194~194: 노아: 뻥치지 마. 틈만 나면 스토커 짓 하면서.
- Neon record_whole:SAME_STATE_SPLIT — eden_spear_02 L25~27: 노아: 키득키득. 너 이제 큰일 났다. 이사벨이 얼마나 집요한지 모르지? / 노아: 가짜도 그것 때문에 고생 좀 한 걸로 하는데. / 노아: 일거수일투족을 다 감시한다니까?
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — eden_spear_02 L25~30: 노아: 키득키득. 너 이제 큰일 났다. 이사벨이 얼마나 집요한지 모르지? / 노아: 가짜도 그것 때문에 고생 좀 한 걸로 하는데. / 노아: 일거수일투족을 다 감시한다니까? / 이사벨: 감시가 아니라 지켜보고 있는 거야. / 이사벨: 만나고 싶을 때 만날 수 없다는 건 슬프네. / 이사벨: 분명 그분도 같은 마음이겠지.

### D1__009__019 (A1_0238)

- 원 rationale: 상태: 아니스가 기분이나 원하는 바를 말하지 않는 라피에게 은화가 왜 난리를 피웠는지 완벽히 이해했다며 일행을 시중드는 사람이나 독심술사로 보느냐고 화를 내고 동료로 생각하긴 하느냐고 따진다 / 선후·근거: 공식 연표 160~640의 우호 상태(D1__009__017) 뒤인 연표 670(main_34_02 L36-L46)에서 불만과 의심 표출로 전환된다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_34_02 L42~42: 아니스: 네가 무슨 기분인지, 뭘 고민하고 있는지 얘기를 해야 뭐라도 대응을 할 것 아냐!
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_34_02 L47~49: 라피: 물론이야. / 라피: 나한테는 과분하다고 생각하고 있어. / 아니스: 그런데 왜 말을 안 하는데!
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_34_02 L111~114: 아니스: ···라피. / 아니스: 얘기해 줘. / 아니스: 지금 네가 어떤 기분인지, 무슨 생각을 하는지. / 아니스: 동료잖아 우리.

### DR1__001__168 (A1_0242)

- 원 rationale: 상태: 지휘관도 마리안과 함께라면 뭘 해도 좋다며 마주 보고 웃는다 / 선후·근거: 앞 장면 결심(DR1__001__165)에 이어 2322에서 애정 표현이 이어진다
- Neon progression:FALSE_CHANGE — fading_affection_2322 L8~12: "후후, 지휘관과 함께라면 뭘 해도 좋을 거 같아요." / "지휘관은요?" / "나도 그래." / "마리안과 함께라면, 뭘 해도 좋아." / 지휘관도 마주 보고 웃었다.

### D1__003__049 (A1_0243)

- 원 rationale: 상태: 라피가 쏘지 않겠다는 지휘관에게 자신들도 마찬가지라고 답한다 / 선후·근거: main_01_10 L67 선택지의 '난 너희를 쏘지 않아.' 갈래에서만 나오는 분기 기록이다
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_01_10 L68~68: [OPTION TEXT="난 너희를 쏘지 않아."]
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_01_10 L69~69: 라피: 그건 우리도 마찬가지입니다.
- Neon claimants:WRONG_CLAIMANT — main_01_10 L68~68: [OPTION TEXT="난 너희를 쏘지 않아."]
- Neon claimants:WRONG_CLAIMANT — main_01_10 L69~69: 라피: 그건 우리도 마찬가지입니다.

### D1__028__002 (A1_0248)

- 원 rationale: 상태: 자칼이 화보 촬영 동행 자리에서 자신이 지휘관과 바이퍼의 보조라며 뛰어다니고 무거운 것을 들겠다고 밝힌다 / 선후·근거: beauty_full_shot_03의 이틀 전 회상 장면에서 화보 촬영 보조 역할을 맡았다고 밝힌다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — beauty_full_shot_03 L138~140: 자칼: 나는 지휘관이랑 바이퍼 보조야! / 자칼: 막 뛰어다니고! 무거운 거 들고! 맛있는 거 먹을 거야! / 바이퍼: 후후. 내가 요청했어. 자칼도 이런 경험은 해봐야지.
- Neon temporal_anchor:PAST_AS_PRESENT — beauty_full_shot_03 L41~41: 이틀 전.
- Neon temporal_anchor:PAST_AS_PRESENT — beauty_full_shot_03 L219~219: 그리고, 현재.

### DR1__001__185 (A1_0249)

- 원 rationale: 상태: 마리안의 결혼식 제안에 지휘관이 당연히 해야 한다며 기쁘게 수락하고 제일 예쁜 반지를 준비해 놓기로 두 사람이 약속한다 / 선후·근거: 앞 기록 DR1__001__184의 제안 직후 같은 장면 L18~L23에서 지휘관의 수락으로 쌍방 결혼·반지 약속이 성립한다
- Neon progression:FALSE_CHANGE — fading_affection_8201 L14~19: "음··· 결혼식도 해보면 좋겠네요." / "결혼식?" / "하얀 머리 될 때까지 같이 살려면, 결혼 정도는 해야 하는 거 아닌가요?" / 지휘관이 벙찐 듯 마리안을 바라보다, / "하하! 그럼 당연히 해야지." / 기쁘게 웃었다.

### D1__008__040 (A1_0260)

- 원 rationale: 상태: 크로우가 거짓 쉘터 방송을 꾸민 유니를 가리켜 랩쳐 포획 스쿼드답게 감옥을 짜는 재주가 있다고 평한다 / 선후·근거: 공식 연표 160(main_04_05) 뒤에 이어지는 연표 480(main_23_15) 진술이며, 랩쳐 포획 스쿼드가 워드리스를 가리킴은 main_02_13·main_04_08을 결합해 확인된다
- Neon record_whole:SAME_STATE_SPLIT — main_04_05 L95~95: 라피: 워드리스와 지휘관을 데리고 안전지대로! 서두르자!
- Neon record_whole:SAME_STATE_SPLIT — main_23_15 L31~32: 크로우: 확실히, 랩쳐 포획 스쿼드답게. / 크로우: 감옥을 짜는 것에는 재주가 있군.
- Neon record_whole:SAME_STATE_SPLIT — main_02_13 L102~102: 슈엔: 아, 워드리스는 여기 미하라와 유니를 말하는 거야.

### D1__169__033 (A1_0262)

- 원 rationale: 상태: 굴착용 폭탄의 작은 화면에 크로우의 가명인 [JohnD] 글자가 출력되며 섬광과 함께 폭탄이 작동한다 / 선후·근거: main_22_14 L15-L21 회상 구간에서 [JohnD] 표식 출력과 작동이 묘사되고, [JohnD]가 크로우임은 main_18_17 L43-L47과 결합해 확인된다

### DR1__006__030 (A1_0265)

- 원 rationale: 상태: 지휘관이 크로우에게 자칼이 전초기지에서 모두와 어울려 지내고 매번 A.C.P.U.에 잡혀가지 않도록 자신이 예절과 인내를 잘 교육해 보겠다고 맡겨 달라고 제안한다 / 선후·근거: 다른 이야기와의 선후 근거가 없는 jackal_00에서 지휘관이 꺼낸 자칼 위탁 교육 제안이다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — jackal_00 L196~197: 크로우: 자칼이 왜 모두와 어울려 지내야 하지? / 크로우: 쓸 데 없는 오지랖이 수명을 단축시킬 거란 생각은 못 하나 보군.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — jackal_00 L209~211: 크로우: 그러면 이렇게 하지. / 크로우: 딱 일주일을 줄 테니 그 예절과 인내라는 거 잘 가르쳐 봐. / 크로우: 대신 일주일 뒤에 내가 찾으러 왔을 땐 손목 하나를 내놓아야 할 거야.

### D1__034__053 (A1_0266)

- 원 rationale: 상태: 요한의 꿈속에서 중앙 정부 간부가 갱생관을 탈출한 '샛별'(요한)과 그를 두둔하는 자들을 방주의 배신자로 규정하며 사살을 명령한다 / 선후·근거: 요한의 꿈 구간(L62)에서 나온 과거 발화이므로 dream_or_hypothetical 맥락의 독립 기록으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — goddess_fall_mini_09 L72~73: 요한: 그들은 진심으로 날 죽일 생각이었고, / 요한: 죽을 만큼의 부상을 입히기도 했으니까.
- Neon context_scope:WRONG_CONTEXT_SCOPE — goddess_fall_mini_09 L78~79: 세실: 예. 당신이 갱생관을 탈출해서 방주의 온 병력을 다 끌고 가 준 덕분에, / 세실: 제가 무사히 연구실을 빠져나와 아우터 림에 있는 엘리베이터를 타고 지상으로 올라갈 수 있었거든요.

### D1__029__053 (A1_0268)

- 원 rationale: 상태: 지휘관이 폭탄 제어 장치를 숨겨 둔 데 사과하면서도 실제로 사용할 생각은 없었다고 해명한다 / 선후·근거: 같은 장면 d-outsiders_06 앞 대목(L75-L77) 바이퍼의 추궁에 바로 이어 L78-L85에서 가해 의도를 부정한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — d-outsiders_06 L75~77: 바이퍼: 자기는··· 뭐니? / 바이퍼: 핸드폰에 이딴 거나 숨기고 있고. / 바이퍼: 이런 게 자기가 말하는 신뢰라는 거야?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — d-outsiders_06 L83~83: 실제로 사용할 생각은 없었어.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — d-outsiders_06 L86~87: 바이퍼: 아니, 그러니까~ 그걸 우리가 어떻게 알겠냐고. / 바이퍼: 어쨌든, 여차하면 쓰려고 킵해두고 있던 거잖아.

### D1__005__018 (A1_0274)

- 원 rationale: 상태: 에닉이 방주 수뇌부 대표 결정 및 아우터 림용 쉘터 준비를 전하며 잉그리드를 엘리시온의 CEO로 호칭한다 / 선후·근거: 잉그리드가 CEO 자리를 물려받은 시점(D1__005__013) 뒤인 본편 45·47장(연표 910·940)에서 현직 CEO로 언급한 진술이다

### D1__003__026 (A1_0278)

- 원 rationale: 상태: 라피가 레드 후드에게 이어받은 힘과 사명, 동료들, 그리고 자신을 이끌어 줄 지휘관이 있으니 레드 후드처럼 되는 일에 실패할 이유가 없다고 신뢰를 밝힌다 / 선후·근거: 공식 연표 번호는 본 장면이 80이고 앞 기록(34장)이 670으로 반대이나, 원문 L67-L73에서 '현재. 지휘관실'이라 밝히고 지휘관·네온과 만나 여기까지 왔으며 L89-L95·L106에서 레드 후드에게 받은 선물과 이어받은 힘·사명을 언급하므로 원문 사건 순서상 앞 기록 뒤다
- Neon record_whole:SAME_STATE_SPLIT — main_34_12 L183~186: 라피: 지휘관을 실망시킬 수 없어. / 라피: 지휘관의 옆에 있으면, 아니스와 네온이 함께 있으면. 계승하면서 나아갈 수 있어. / 라피: 나아가고 나아가다 보면. / 라피: 난 나로서 완성되고, 계승도 완성될 거야.
- Neon record_whole:SAME_STATE_SPLIT — footstep_walk_run_26 L92~95: 라피: 저에게는 레드 후드에게 이어받은 힘과 사명 / 라피: 죽거나 망가지는 것이 상상되지 않는 동료들과 / 라피: 나를 이끌어줄 지휘관이 있으니까요. / 라피: 실패할 이유가 없습니다.

### D1__010__017 (A1_0283)

- 원 rationale: 상태: 마나가 새롭게 롤아웃되기 전의 미하라는 유니와 공범으로 의심받았던 인물이었다고 말한다 / 선후·근거: wordless 09장면 이전 과거에 대한 제3자 마나의 언급이며 실제 공모가 아닌 의심 진술이므로 가능성 및 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — wordless_09 L11~14: 마나: 새롭게 롤아웃된 니케가. / 마나: 범죄자에게 연민을 가지거나,  그 사상에 감화되어서는 안되니까요. / 마나: 특히나 당신은 유니와 공범으로 의심받았던 인물인 만큼. / 마나: 더욱 신경 써서 정보들이 배제되었을 겁니다.

### D1__003__058 (A1_0286)

- 원 rationale: 상태: 레비아탄·신데렐라·맥스웰이 모두 "뭐?"라고 되묻자 라피가 "농담이야."라며 두 사람이 연인이라는 말을 바로 거둔다 / 선후·근거: 같은 장면 main_36_00 L145의 "연인" 발언(D1__003__057) 뒤 L146-149에서 철회한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_36_00 L145~149: 라피: 동료가 아니야. 연인이다. / 레비아탄: 뭐? / 신데렐라: 뭐? / 맥스웰: 뭐? / 라피: 농담이야.

### D1__003__057 (A1_0289)

- 원 rationale: 상태: 동료한테도 의심받는다는 레비아탄의 말에 라피가 "동료가 아니야. 연인이다."라고 말한다. 화자는 라피 한 명이지만 동료라는 앞말을 바꾸어 두 사람 사이의 관계를 연인으로 지목한 진술이다 / 선후·근거: 같은 장면 main_36_00 L144의 레비아탄 발언(D1__003__072) 바로 뒤 L145이며, 곧바로 철회된다(D1__003__058)
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_36_00 L145~149: 라피: 동료가 아니야. 연인이다. / 레비아탄: 뭐? / 신데렐라: 뭐? / 맥스웰: 뭐? / 라피: 농담이야.

### D1__025__031 (A1_0292)

- 원 rationale: 상태: 애드미가 꿈 이야기를 전하며 사실은 지휘관이 자신과 이야기하는 것을 불편해하는 건 아닌지 걱정한다고 말한다 / 선후·근거: 연표 번호가 없는 blabla_admi_004에서 지휘관의 호의·편안함을 우려하며 제기한 문답의 앞 진술이다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_admi_004 L148~148: 이것도 좋은 꿈일까요?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_admi_004 L151~151: 사실은 저랑 얘기하는 게 불편하신 건 아닌지 걱정돼요

### D1__031__018 (A1_0297)

- 원 rationale: 상태: 맥스웰이 지휘관과 함께 무기를 개발하고 싶다고 호의를 밝힌다 / 선후·근거: maxwell_00 L167-168에서 개발 대상을 밝히고 L209-210에서 처음 제안한다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — maxwell_00 L167~168: 맥스웰: 마이 러블리 베이비~♥ / 맥스웰: 내 무기야.

### D1__023__038 (A1_0301)

- 원 rationale: 상태: 아르카나가 과거 기록의 '코드네임 모더니아'를 언급한 뒤 지휘관에게 현재 '마리안 님'으로 부르며 안부를 묻는다 / 선후·근거: 공식 연표 530(last_kingdom_02) 뒤인 연표 680(arcane_archive_12)에서도 모더니아로 기록되었던 인물이 마리안으로 지칭된다

### D1__030__057 (A1_0307)

- 원 rationale: 상태: 라푼젤이 왜곡 필드를 전개해 빔 병기를 막아주며 지원하고 홍련이 좋네, 함께 가세라고 화답해 동료로서 합동 전투에 나섬 / 선후·근거: 같은 장면 L85-L88에서 새 동료로 받아들인 독백(D1__030__017) 직후 L91-L95에서 실제 합동 교전으로 확인됨
- Neon record_whole:SAME_STATE_SPLIT — hongryeon_blackshadow_04 L81~81: 라푼젤: 불편한 곳이 있다면 얘기해 줘요! 바로 치료할게요!
- Neon record_whole:SAME_STATE_SPLIT — hongryeon_blackshadow_04 L85~88: 새 동료가 생겼네. / 자네들과는 결이 많이 다른 이들이지만. / 인류를 위해 싸운다는 고귀한 사명은 똑같은 동료들일세. / 난 이들과 함께 싸울 걸세.
- Neon record_whole:SAME_STATE_SPLIT — hongryeon_blackshadow_04 L91~95: 라푼젤: 왜곡 필드 전개! 빔 병기를 막아낼게요! / 스노우 화이트: 다리를 노릴게요! 도로시와 홍련이 가서 코어를 노려줘요! / 도로시: 준비됐나요? / 그러니. / 홍련: 좋네! 함께 가세!

### D1__006__002 (A1_0309)

- 원 rationale: 상태: 네온이 자신들이 스승님(지휘관)의 호위 겸 발전소를 부순 일등 공신이라 전초 기지에 배정되었다고 말한다 / 선후·근거: main_01_11(연표 120) 뒤 main_02_09(연표 130)에서 엔더슨이 지휘관과 휘하 스쿼드를 호위와 함께 전초 기지로 배속시켰고 main_02_10에서 그 배정 사유를 언급하므로 공식 연표로 잇는다

### DR1__004__010 (A1_0324)

- 원 rationale: 상태: 에닉이 호출하는 아니스를 특수별동대원 아니스라고 부르며 응답한다 / 선후·근거: 앞 기록(연표 91~120)보다 공식 연표가 뒤인 main_42_08(연표 850)에서 소속이 유지된다

### DR1__001__088 (A1_0330)

- 원 rationale: 상태: 손과 팔이 엉망이 되도록 멈추지 않는 지휘관과 자신을 부르며 옆에 있겠다는 목소리를 들은 마리안이 지휘관을 정말 상냥하고 자신이 그렇게나 사랑하는 사람이라고 여긴다 / 선후·근거: 처분·뇌세척·이별을 거친 뒤 연표 970(chapter_50_16)에서 기억을 되찾은 마리안의 사랑 고백이 옛 다짐(DR1__001__041, 연표 95)에 이어 다시 나타난다
- Neon record_whole:SAME_STATE_SPLIT — maria-n_26 L345~347: ···고마워요. / 지휘관은 끝까지 상냥한 사람이군요. / 너무 좋아.
- Neon record_whole:SAME_STATE_SPLIT — maria-n_26 L457~457: 사랑해요. 지휘관.
- Neon record_whole:SAME_STATE_SPLIT — chapter_50_16 L180~181: 마리안: ··· ···. / 마리안: 역시··· 상냥한 사람.
- Neon record_whole:SAME_STATE_SPLIT — chapter_50_16 L547~550: ···아. 아아. / 정말··· 상냥한 사람. / 그렇기에 내가··· 그렇게나···. / 사랑하는 사람.

### DR1__007__060 (A1_0332)

- 원 rationale: 상태: 이사벨이 지휘관은 자신의 소속 지휘관이 주지 않는 것을 자신에게 준다고 말한다 / 선후·근거: blabla_isabel_001의 선택지 갈래에서 지휘관으로부터 받는 것에 대해 이사벨이 밝힌 인식으로 branch·독립 기록으로 둔다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_isabel_001 L108~108: [OPTION TEXT="다른 지휘관 소속인 네가 왜 내 호출 신호에 응했지?"]
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_isabel_001 L110~110: 그야 당신은 제 지휘관이 주지 않으시는 걸
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_isabel_001 L113~113: 제게 주시니까요

### D1__009__015 (A1_0344)

- 원 rationale: 상태: 앱솔루트를 탈퇴하고 용병처럼 떠돌던 라피와 명령 불복종으로 떠돌던 아니스가 만나 단 둘뿐인 같은 스쿼드 동료로 배정되었다 / 선후·근거: 회상 장면 footstep_walk_run_27에서 첫 만남과 2인 스쿼드 배정이 확인되고 뒤 장면 boom_the_ghost_11에서 같은 과거 경위를 다시 전하며, 원문상 지휘관·네온을 만나 카운터스가 결성되기 전 시점이다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — footstep_walk_run_27 L21~26: 아니스: 그럼 오늘부터 너랑 나랑 같은 스쿼드야? / 라피: 그런 모양이야. / 아니스: 다른 애들은 없고? / 라피: 우리 둘 뿐이야. / 아니스: 거 너무 하네. / 아니스: 처리하기 힘든 둘을 그냥 한 곳에 넣어서 대충 굴리겠다는 얘기 아냐 이거.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — boom_the_ghost_11 L75~76: 용병처럼 떠돌다 아니스와 만난 일. / 카운터스가 결성되고 난 이후의 이야기들.

### DR3__001__007 (A1_0351)

- 원 rationale: 상태: 다음 날 지휘관이 잘 잤다고 답한 선택지 갈래에서 라푼젤이 다행이라며 자신은 형제님을 지키느라 한숨도 못 잤다고 말한다 / 선후·근거: rapunzel_01 L194~L199의 선택지 한 갈래(branch)에서 주무셨냐고 묻는 다음 날 시점에 그보다 앞서 한숨도 못 자며 지켰다고 말하므로 past_before_scene이며 배타 갈래라 사슬 밖 standalone으로 둔다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — rapunzel_01 L188~193: 라푼젤: 아아··· 안됩니다. 저는 참을 수 없을 것 같습니다. / 라푼젤: 저는 두렵습니다. 망상에서 끝나지 않을까 봐 두렵습니다. / 라푼젤: 지금 제 옆에서 무방비 상태로 잠든 형제님을 보고 있자니···! 참을 수 없을 것 같습니다···! / 라푼젤: 하악 하악···! / ··· ···. / 잠들지 않도록 조심해야겠다.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — rapunzel_01 L199~199: 라푼젤: 저는 형제님을 지키느라 한숨도 못 잤답니다.

### DR1__001__205 (A1_0353)

- 원 rationale: 상태: 메모리 작성자(마리안)가 지휘관도 무섭고 두려운 그곳에서 자신을 지키고 싶어 했고 자신이 있어 다행이라고 생각하고 있었다고 회고한다 / 선후·근거: 1201의 자기 언급 및 2257의 동명 메모리 저장 줄과 결합해 작성자가 마리안으로 특정되며 배타 메모리 갈래라 가능성·독립으로 둔다
- Neon bidirectional:BIDIRECTIONAL_WRONG — fading_affection_memory_1220 L5~8: 나를 지키고 싶었던 지휘관. / 지휘관을 지키고 싶었던 나. / 무섭고 두려운 이곳에서 서로가 있어서 다행이라고 생각하고 있었어. / 서로 같은 생각을 하고 있었다니···!
- Neon bidirectional:BIDIRECTIONAL_WRONG — fading_affection_2257 L4~8: 마리안도 지휘관과 눈을 마주했다. / "지휘관과 함께여서 다행이라고 생각해요." / "하, 하하···! 그렇구나." / 지휘관이 기쁘게 웃는다. / "나 혼자만이 아니야. 마리안도 나를 지키고 싶었어."

### D1__016__032 (A1_0369)

- 원 rationale: 상태: 여자 아나운서가 한슨 이사의 일 이후 머스탱 CEO가 기업 자체를 뜯어고치겠다고 선언하고 거친 내부 청소를 거쳐 테트라 라인을 좋은 기업이라는 압도적 여론을 얻는 기업으로 바꾸어 놓았다고 전한다 / 선후·근거: 같은 이야기 star_anis의 뒤 장면(star_anis_25)이자 '한슨 이사의 일이 있고 난 후'라는 원문 표현으로 star_anis_18 뒤임이 확인된다
- Neon record_whole:SAME_STATE_SPLIT — star_anis_18 L38~38: ELYSION Line. 0: 테트라 라인은 방주의 3대 회사 중 하나다. 머스탱은 그것의 CEO고.
- Neon record_whole:SAME_STATE_SPLIT — star_anis_25 L5~5: 여자 아나운서: 한슨 이사의 일이 있고 난 후, 머스탱 CEO가 기업 자체를 뜯어고치겠다고 선언했었죠.
- Neon record_whole:SAME_STATE_SPLIT — coin_rush_show_down_08 L36~36: 잉그리드: 테트라의 CEO가 초대한 식사 자리다. 거절하는 것도 실례야.

### D1__023__039 (A1_0370)

- 원 rationale: 상태: 파피용이 '모더니아'라 부른 대상을 라푼젤이 '마리안'이라 부르고 파피용이 두 이름이 같은 인물을 가리킴을 확인한다 / 선후·근거: 공식 연표 680(arcane_archive_12) 뒤인 연표 820(goddess_fall_09)에서도 두 호칭 대응이 이어진다

### DR1__001__203 (A1_0385)

- 원 rationale: 상태: 메모리 작성자(마리안)가 니케인 자신에게 반을 내주려고 함께 먹는 게 더 맛있다는 말을 둘러대며 지휘관이 음식을 건네주었다고 회고한다 / 선후·근거: 1201의 자기 언급 및 2235의 동명 메모리 저장 줄과 결합해 작성자가 마리안으로 특정되며 배타 메모리 갈래라 가능성·독립으로 둔다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — fading_affection_memory_1201 L5~5: 마리안이라고 불리기 전, 마리아의 기억들도 분명 의미가 있을 거야.

### DR1__001__181 (A1_0389)

- 원 rationale: 상태: 남자(지휘관)가 밖으로 나가려는 마리안의 앞을 가로막는다 / 선후·근거: 엔딩 갈래 fading_affection_7204에서 마리안을 막아선 실제 제지 행동이라 독립으로 둔다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — fading_affection_7204 L4~5: "비켜줘요." / 남자가 밖으로 나가려는 마리안의 앞을 가로막았다.

### D1__034__003 (A1_0390)

- 원 rationale: 상태: 니힐리스타가 한심한 토커티브를 자신의 소중한 동료라고 부르며 받아 가겠다고 일방적으로 말한다 / 선후·근거: main_22_15(연표 470)에서 동료 지칭이 처음 나타난다

### D1__033__059 (A1_0392)

- 원 rationale: 상태: 지휘권자는 자신이며 세실이 판단할 일이 아니라고 선을 그은 요한에게 세실이 겁을 먹고 안전한 길만 골라 가서는 아무것도 할 수 없다며 맞서고 정찰대에게 뭐라도 알아낸 후 복귀하라고 지시한다 / 선후·근거: 같은 장면(main_46_03) 바로 앞 줄의 요한의 지휘권 주장에 세실이 곧장 반박하며 퇴각 명령과 반대되는 지시를 내린다

### D1__023__032 (A1_0396)

- 원 rationale: 상태: 형식 번호 '마리아-n'으로 자칭하던 니케에게 지휘관이 '마리안'이라는 이름을 붙여 부르기로 제안하고 본인이 수락해 '마리안'이 된다 / 선후·근거: maria-n_13(연표 93)에서 '마리안' 호칭이 처음 성립한다
- Neon subject:WRONG_SUBJECT — maria-n_13 L326~326: [OPTION TEXT="마리안이라고 부를게. 괜찮지?"]
- Neon subject:WRONG_SUBJECT — maria-n_13 L336~336: 마리안: 예. 그렇게 불러줘요.
- Neon subject:WRONG_SUBJECT — maria-n_21 L295~296: 마리안: 후후. 마리안이라고 불러주세요. 지휘관. / 마리안: 그편이 더 부르기 쉽잖아요.

### D1__056__063 (A1_0399)

- 원 rationale: 상태: 공존 논리에 설득되어 협력하겠다고 답한 리버렐리오에게 지휘관이 고맙다고 감사를 표한다 / 선후·근거: 동행 대화로 편안해진 상태(liberalio_02) 및 동료 재합류 뒤 main_42_02에서 리버렐리오의 협력 수락(L80) 직후 L81-84에서 감사를 밝힌다
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_42_02 L31~31: [OPTION TEXT="협력해야 해. 네 말대로 확률을 높이려면."]
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_42_02 L79~80: 리버렐리오: 하지만 네 얘기는 설득력이 있어. / 리버렐리오: 그래서 설득됐어. 협력할게.
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_42_02 L82~82: [OPTION TEXT="···고마워."]
- Neon claimants:WRONG_CLAIMANT — main_42_02 L79~80: 리버렐리오: 하지만 네 얘기는 설득력이 있어. / 리버렐리오: 그래서 설득됐어. 협력할게.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — liberalio_02 L60~60: [OPTION TEXT="아니지, 너랑 나도 대화를 통해 협력하기로 한 거잖아."]
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — liberalio_02 L63~64: 리버렐리오: 협력하기로 한 건, 그냥 필요에 의한 거래야. / 리버렐리오: 내가 조건을 제시했고, 합리적인 근거에 의해 너는 받아들였을 뿐.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_42_02 L79~80: 리버렐리오: 하지만 네 얘기는 설득력이 있어. / 리버렐리오: 그래서 설득됐어. 협력할게.

### D1__008__060 (A1_0415)

- 원 rationale: 상태: 에닉이 "3대 기업 CEO 및 두 분 부사령관님께 회의를 요청"한 자리에 슈엔이 실제로 참석해 미실리스를 대표해 발언하고, 채굴 포인트 문제를 "내가 해결해 줄게. 우리 메티스 애들 보내 준다고."라며 회사 소속 스쿼드 투입을 제안한다. CEO로서 회사를 대표하고 소속 전력을 움직이겠다고 나선 행사다 / 선후·근거: 같은 장면 bluewater_wisland_00 L4-6의 참석 뒤 L36-38에서 미실리스 전력 투입을 내건다
- Neon progression:SAME_STATE_SPLIT — bluewater_wisland_00 L4~6: 에닉: 3대 기업 CEO 및 두 분 부사령관님께 회의를 요청 드렸습니다. / 슈엔: ···위기 상황이라. / 슈엔: 우리 미실리스에선 이미 이것저것 많이 해결해주고 있는 것 같은데.
- Neon progression:SAME_STATE_SPLIT — bluewater_wisland_00 L36~38: 슈엔: 아 뭘 그렇게 복잡하게 생각해. / 슈엔: 그러니까 그 뭐냐··· 채굴 포인트라는 걸 찾아주면 되는 거지? / 슈엔: 내가 해결해 줄게. 우리 메티스 애들 보내 준다고.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — bluewater_wisland_00 L2~7: 에닉: 안녕하십니까. / 에닉: 현 시점에서 반드시 타개해야 할 위기 상황이 있어, / 에닉: 3대 기업 CEO 및 두 분 부사령관님께 회의를 요청 드렸습니다. / 슈엔: ···위기 상황이라. / 슈엔: 우리 미실리스에선 이미 이것저것 많이 해결해주고 있는 것 같은데. / 슈엔: 뭐 여기서 더 케어해야 할 문제가 있어?

### D1__033__018 (A1_0420)

- 원 rationale: 상태: 지휘관이 세실은 도로시의 동료이니 도와달라고 말할 수 있다고 말한다 / 선후·근거: dorothy_01에서 제3자인 지휘관이 두 사람을 동료 관계로 지목한다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — dorothy_01 L188~188: [OPTION TEXT="시키라는 게 아니야. 동료잖아."]
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — dorothy_01 L196~198: 도로시: ···동료? / 도로시: 세실이 아무리 낙원의 일원이라고 해도 [인간]인걸요. / 도로시: 인간이 어떻게 니케의 동료가 될 수 있죠?

### D1__031__039 (A1_0421)

- 원 rationale: 상태: 오퍼레이터로서 멀리서 지켜보게 된 맥스웰이 라플라스의 돌진을 재미있어하며 응원한다 / 선후·근거: main_37_06 L103-107에서 같이 다닐 때 화가 났던 과거(D1__031__038)와 대비해 현재 감상이 달라졌음을 밝힌다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_37_06 L103~107: 맥스웰: 쟤들이랑 같이 다닐 땐 저런 미친 짓 할 때마다 너무 화가 났는데. / 맥스웰: 이렇게 멀리서 보니까 재밌어. / 앵커: 가까이에선 비극, 멀리선 희극이라고 하잖아. / 헬름: ···좀 다르지 않을까. / 맥스웰: 달려 달려! 라플라스! 드레이크!

### D1__016__005 (A1_0422)

- 원 rationale: 상태: 미하라가 지원군으로 강하한 앱솔루트를 엘리시온의 최강 스쿼드라고 말한다 / 선후·근거: 공식 연표 94(project_matis_10) 뒤인 연표 160(main_04_11)에서 엘리시온 소속 최강 스쿼드임이 이어져 확인된다
- Neon record_whole:SAME_STATE_SPLIT — project_matis_10 L2~2: 뉴스 앵커: [이번 분기, 엘리시온 사의 앱솔루트 스쿼드가 최고 실적을 달성했음이 발표되면서,]
- Neon record_whole:SAME_STATE_SPLIT — main_04_11 L31~31: 미하라: ···앱솔루트. 엘리시온의 최강 스쿼드.

### D1__056__023 (A1_0428)

- 원 rationale: 상태: 리버렐리오가 지휘관을 무엇 하나 버리지 못하는 인간이라서 여기까지 올 수 있었던 것일지도 모른다고 긍정적으로 평가한다 / 선후·근거: main_41_03에서 한시적 동맹을 맺은 직후 다음 대사로 이어진다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_41_03 L54~55: 리버렐리오: 무엇 하나 버리질 못하는 인간이네. / 리버렐리오: ···그래서, 여기까지 올 수 있었던 것일지도 모르지.

### D1__003__061 (A1_0431)

- 원 rationale: 상태: 자신들이 무엇으로 보이느냐는 라피의 물음에 지휘관이 "괴물로 보여."라고 답한다. 라피(니케)를 인간과 다른 존재로 본다는 지휘관→라피 방향의 인식이다. 사는 세계가 다르니 놔두라는 거리 두기는 L70~73 라피의 말이라 이 기록에 넣지 않는다(D1__003__051). 이름이나 호칭을 정하는 장면이 아니고 공격·적대도 없어 우호·신뢰 축에 적는다 / 선후·근거: main_02_12 L68 선택지의 '괴물로 보여.' 갈래에서만 나오는 분기 기록이다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_02_12 L69~69: [OPTION TEXT="괴물로 보여."]
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_02_12 L75~76: [OPTION TEXT="인간으로 보여."] /     라피: 우릴 인간으로 봐주는 건 감사한 일입니다만.

### D1__014__004 (A1_0435)

- 원 rationale: 상태: 말 한마디 없이 서류 쪼가리로 앱솔루트를 떠난 라피에게 강한 배신감과 불신을 품고, 라피를 불량품·배신자 자식이라 부르며 동료로 생각하지 않았다고 몰아세우거나 비아냥거리는 적대 상태를 되풀이한다 / 선후·근거: main_04_11 L64와 main_10_06 L50-L51에서 이미 라피의 말없는 서면 탈퇴 이후 시점임이 확인되어 탈퇴 전 호의(D1__014__001)에서 전환됐으며, 연표 160·270·640에 걸쳐 변화 없이 같은 적대 태도가 이어진다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_04_11 L63~64: 엠마는 라피를 끌어안았다. / 엠마: 그때 말도 없이 가버리고. 내가 얼마나 섭섭했는지 알아?

### D1__008__023 (A1_0436)

- 원 rationale: 상태: 교과서 [방주의 역사] 사진 설명을 통해 과거 슈엔이 갓 미실리스의 CEO가 되었던 사실이 확인된다 / 선후·근거: rei_02의 선택지 한 옵션 안에서만 나오는 과거 사진 기록이므로 배타 갈래 규칙에 따라 사슬 밖 독립 기록으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — rei_02 L78~79:     교과서 [방주의 역사], 274페이지. /     슈엔이 갓 미실리스의 CEO가 되었을 당시의 사진이다.
- Neon context_scope:WRONG_CONTEXT_SCOPE — project_matis_09 L4~4: 정재계의 유명 인사들을 모아놓은 자리에서, 미실리스 3대 CEO의 승계는 더욱 화려하게 이루어졌다.

### D1__029__020 (A1_0445)

- 원 rationale: 상태: 바이퍼가 대장의 쓸데없는 노파심이라며 지휘관을 그저 갖고 놀기 좋은 장난감이라 칭해 진심이 될 것이라는 크로우의 평가를 부인한다 / 선후·근거: 같은 장면 viper_04 앞 대목(L132-L138) 크로우의 말에 이어 L140-L152에서 노파심이자 장난감 얘기였다고 맞받아친다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — viper_04 L137~137: 바이퍼: 내가 우리 자기한테 진심이 되기라도 한다는 거야~?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — viper_04 L144~145: 바이퍼: 설마 그렇겠니~ 우리 자기가 뱀도 아니고. / 바이퍼: 그냥 대장의 노파심이야~
- Neon record_whole:EVIDENCE_NOT_SUPPORT — viper_04 L150~152: 바이퍼: ···그렇네. 그냥. / 바이퍼: ··· ··· ···. / 바이퍼: 갖고 놀기 좋은, 장난감 얘기였으니까.

### DR1__001__032 (A1_0447)

- 원 rationale: 상태: 잠들기 직전 사랑한다는 지휘관의 말에 마리안이 자신도 사랑한다고 답한다 / 선후·근거: 앞 기록 DR1__001__021의 사랑 고백이 maria-n_24 L203에서도 이어진다
- Neon bidirectional:BIDIRECTIONAL_WRONG — maria-n_24 L198~198:   [OPTION TEXT="사랑해. 마리안."]
- Neon bidirectional:BIDIRECTIONAL_WRONG — maria-n_24 L203~203: 마리안: 저도 사랑해요.

### DR1__007__050 (A1_0448)

- 원 rationale: 상태: 지휘관이 사지가 묶인 지금의 관계를 정상이 아니라고 규정하며 거부한다 / 선후·근거: isabel_04의 선택지 첫째 갈래에서 시작되는 갈등 진술이므로 branch·초기 기록으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — isabel_04 L56~56:   [OPTION TEXT="···그만."]
- Neon context_scope:WRONG_CONTEXT_SCOPE — isabel_04 L61~61:   [OPTION TEXT="이런 관계는 정상이 아니야."]
- Neon context_scope:WRONG_CONTEXT_SCOPE — isabel_04 L66~66:   [OPTION TEXT="이런 것은 사랑이 아니야."]
- Neon context_scope:WRONG_CONTEXT_SCOPE — isabel_04 L76~76:   [OPTION TEXT="그럴 수는 없어."]

### DR1__006__009 (A1_0451)

- 원 rationale: 상태: 바이퍼에게 지휘관을 인질로 잡게 한 크로우가 직접 총을 쏘아 철판에 튕긴 탄환으로 지휘관의 몸을 뚫는다 / 선후·근거: main_16_15에서 앞 기록 DR1__006__008의 살해 선언 직후 실제로 총격을 가해 실행으로 옮긴다
- Neon progression:FALSE_CHANGE — main_16_14 L50~51: 크로우: 그 신뢰, 반드시 보답하도록 하지. / 크로우: 아웃로의 방식대로.
- Neon progression:FALSE_CHANGE — main_16_15 L41~44: 크로우: 바이퍼는 인질 확보하고. / 바이퍼: 네네~ / 철컥- / ··· ···관자놀이에 바이퍼의 총구가 닿았다.
- Neon progression:FALSE_CHANGE — main_16_15 L55~56: 크로우: 아, 알지. 아주 잘 알지. / 크로우: 그런데 그럴 각오 하고서라도,  네 지휘관 님은 죽여두는 게 좋겠더라고.
- Neon progression:FALSE_CHANGE — main_16_15 L86~88: 탕!! / 크로우의 탄환은 자칼이 눈 위에 세워둔 철판을 맞고 튕겨서, / 내 몸을 그대로 뚫고 지나갔다.

### DR1__001__116 (A1_0453)

- 원 rationale: 상태: 7호가 마리안이 먼저 임무 지역으로 떠난 것인지 살피며 임무 지역에는 블랙스미스가 있어 혼자 가면 안 된다고 걱정한다 / 선후·근거: 선택 경로 갈래(7호의 기록) 안 추락 이전 회상 장면인 fading_affection_3004의 걱정 대사라 독립으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — fading_affection_3004 L14~15: "마리안은 먼저 임무 지역으로 떠난 건가?" / "혼자 가면 안 되는데··· 가면··· [REDACT]블랙스미스[/REDACT]가···."

### D1__031__045 (A1_0454)

- 원 rationale: 상태: 라플라스가 자신을 악당으로 생각하고 싶지 않다며 만류하자 슈엔이 비난에 격분해 라플라스에게 잔을 집어던지고 나가라고 소리친다 / 선후·근거: 몇 시간 전 회상(main_18_15 L51-53) 안에서 라플라스를 치켜세우며 고마워하던 L62-65(D1__031__010) 직후 L75-88에서 갈등 행동으로 전환된다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — main_18_15 L79~84: 슈엔이 라플라스에게 잔을 집어던졌다. / 쨍그랑-! / 슈엔: 악당이라니··· 악당이라니!! 어떻게 네가 날 비난해! / 슈엔: 너만큼은 나한테 뭐라고 하면 안 돼! / 슈엔: 내가 누구 때문에 이렇게까지 했는데···. / 슈엔: 너한테 히어로라는 이름 달아주려고 내가! 어떤 위험을 감수했는데!
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — main_18_15 L107~108: 슈엔: ···그 약속 지켜. / 슈엔: 나도 약속할 테니까.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_18_15 L51~53: 몇 시간 전. / 슈엔이 허공에 잔을 들어 올렸다. / 슈엔: 다시 히어로로 부활한 라플라스를 위해! 건배-!
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_18_15 L62~65: 슈엔: 넌 역시 내가 만든 최고의 니케야. 다른 고철들이랑은 달라! / 슈엔: 난 네가 다시 일어설 수 있을 거라고 믿었···. / 라플라스: 슈엔. 너에게는 진심으로 감사한다. / 슈엔: 응~ 그래. 나도 고마워.

### D1__056__059 (A1_0455)

- 원 rationale: 상태: 리버렐리오가 이간질이라는 말은 틀린 말이라 반박하며 약해진 자신과 협력해 포비스트가 만들 퀸과 포비스트를 없애야 한다고 다시 협력을 요구한다 / 선후·근거: main_41_03에서 지휘관의 이간질 반박(L17, L26) 직후 L20-24와 L36-40에서 재반박하며 협력을 제안한다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_41_03 L17~17:   [OPTION TEXT="네가 이간질 하는 바람에 포비스트와···."]
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_41_03 L26~26:   [OPTION TEXT="너 때문이잖아."]

### D1__015__010 (A1_0456)

- 원 rationale: 상태: 시뮬레이션 진입 직전 은화가 여럿이 몰려다니는 것보다 꼴통 후배인 지휘관만 있는 편이 낫겠다고 말한다 / 선후·근거: eunhwa_tactical_02에서 예전에 자신의 무덤에 데려온 일(eunhwa_04)을 언급하므로 D1__015__008 뒤이며, eunhwa_tactical_00의 '조금 전.' 회상으로 시뮬레이션 진입 직전 시점임이 확인된다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — eunhwa_tactical_00 L51~52: 은화: 쯧. 시뮬레이션 테스트 같은 건, 나 혼자서도 충분하다고 했잖아. / 은화: 굳이 꼴통 후배까지 부를 이유가 있어?
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — eunhwa_tactical_00 L55~56: 잉그리드: 혹시 많은 편이 더 좋았던 건가? / 은화: ···하아. 꼴통 후배만 있는 편이 여럿이서 몰려다니는 것보단 낫겠네.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — eunhwa_tactical_00 L42~43: 조금 전. / 잉그리드: 두 명 모두 왔나.

### DR1__007__064 (A1_0462)

- 원 rationale: 상태: 지휘관이 이사벨의 연락 요청을 허락하고 이사벨이 감사하며 앞으로도 종종 문자 연락을 주고받기로 정한다 / 선후·근거: DR1__007__063의 요청 직후 지휘관이 그렇게 하라고 수락해 연락 관계가 성립한다
- Neon progression:FALSE_CHANGE — blabla_isabel_001 L190~190: 앞으로도 종종 연락해도 괜찮을까요?
- Neon progression:FALSE_CHANGE — blabla_isabel_001 L193~193: 당신이 떠오를 때마다 문자하고 싶어요
- Neon progression:FALSE_CHANGE — blabla_isabel_001 L196~196: 그렇게 해
- Neon progression:FALSE_CHANGE — blabla_isabel_001 L199~199: 고마워요

