# Pass 3 회차군 3 감사 비교 (2026-12-09)

- 감사 카드 1707장, 갈림 358건
- confirmed_low: 65장 중 갈림 8
- confirmed_high: 168장 중 갈림 23
- fix_A: 721장 중 갈림 156
- retract: 198장 중 갈림 74
- rejudge: 555장 중 갈림 97
- 같은 수정(A)·같은 철회 표본 불일치율 25.0% (층마다 문턱 20%)
- 확신도: 같음 1016, 한 단계 차이 300(최종 값 유지), 두 단계 2 | evidence_tier 다름 360

| 카드 | 기록 | 층 | 갈림 | 최종 | Neon | GPT 1 / 2 | 재판정 |
|---|---|---|---|---|---|---|---|
| A3_0002 | D1__037__035 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) epistemic_status:CLAIM_AS_ESTABLISHED | CONFIRMED / CONFIRMED | - |
| A3_0006 | D1__152__065 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH | - |
| A3_0010 | C1__214__015 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED rationale:RATIONALE_OVERREACH / RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED rationale:RATIONALE_OVERREACH | - |
| A3_0012 | D1__148__071 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0018 | DI2__008__023 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT rationale:RATIONALE_OVERREACH / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT rationale:RATIONALE_OVERREACH | - |
| A3_0028 | D1__079__055 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0034 | C1__239__009 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | CONFIRMED / CONFIRMED | - |
| A3_0038 | D1__067__032 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A3_0043 | C1__060__031 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0046 | D1__027__027 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) subject:WRONG_SUBJECT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0047 | DR1__005__035 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0048 | D1__146__066 | confirmed_high | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A3_0053 | D1__112__031 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A3_0061 | D1__034__038 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A3_0062 | CI2__001__010 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | CONFIRMED / CONFIRMED | - |
| A3_0065 | C1__065__032 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH / RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH | - |
| A3_0067 | D1__016__044 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A3_0074 | D1__166__021 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A3_0082 | D1__083__034 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0083 | D1__192__002 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT prev_link_ids:PREV_LINK_RETRACTED / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT prev_link_ids:PREV_LINK_RETRACTED | - |
| A3_0085 | D1__212__019 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0087 | C1__047__003 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0088 | D1__081__003 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH | - |
| A3_0090 | D1__039__045 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID | - |
| A3_0092 | D1__093__008 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED | - |
| A3_0097 | D1__201__018 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0116 | D1__150__027 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID anchor:ANCHOR_INVALID | CONFIRMED / CONFIRMED | - |
| A3_0120 | D1__195__006 | confirmed_low | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) claimants:WRONG_CLAIMANT | CONFIRMED / CONFIRMED | - |
| A3_0126 | C1__062__015 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | CONFIRMED / CONFIRMED | - |
| A3_0129 | D1__148__016 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | CONFIRMED / CONFIRMED | - |
| A3_0132 | D1__148__074 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0135 | D1__176__022 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A3_0139 | B1__event_lost_relics__white_memory__part_002__001 | fix_A | neon_retract | NEEDS_FIX(판단 보류, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH reveals_identity:FALSE_IDENTITY_REVEAL confidence:CONFIDENCE_TOO_HIGH link_verdict:EVIDENCE_NOT_SUPPORT / NEEDS_FIX reveals_identity:FALSE_IDENTITY_REVEAL rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH link_verdict:EVIDENCE_NOT_SUPPORT | - |
| A3_0143 | DR1__023__018 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A3_0151 | C1__031__001 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | CONFIRMED / CONFIRMED | - |
| A3_0152 | D1__181__033 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A3_0154 | D1__095__023 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A3_0165 | D1__192__025 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A3_0174 | C1__064__038 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH rationale:RATIONALE_OVERREACH | - |
| A3_0177 | D1__076__007 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A3_0179 | D1__173__037 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT target:WRONG_TARGET / RETRACT target:WRONG_TARGET | - |
| A3_0183 | C1__062__014 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | CONFIRMED / CONFIRMED | - |
| A3_0187 | D1__032__043 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0190 | C1__288__021 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED | - |
| A3_0198 | DR1__013__033 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE | - |
| A3_0200 | D1__033__060 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A3_0201 | C1__071__011 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED / RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED | - |
| A3_0208 | D1__176__011 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:QUOTE_CONTEXT_DISTORTED | - |
| A3_0210 | B1__event_lost_relics__fading_affection__part_002__020 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX reveals_identity:FALSE_IDENTITY_REVEAL confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX reveals_identity:FALSE_IDENTITY_REVEAL confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0211 | DR1__004__020 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) epistemic_status:DECLARATION_AS_ESTABLISHED | CONFIRMED / CONFIRMED | - |
| A3_0226 | C1__022__002 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH / RETRACT record_whole:NOT_A_REVEAL | - |
| A3_0234 | D1__143__039 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | CONFIRMED / CONFIRMED | - |
| A3_0236 | D1__181__031 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A3_0240 | C1__189__017 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | CONFIRMED / CONFIRMED | - |
| A3_0242 | C1__188__020 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0244 | D1__152__074 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0245 | D1__174__045 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) subject:WRONG_SUBJECT | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0260 | D1__118__026 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH | - |
| A3_0268 | D1__196__010 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH | - |
| A3_0273 | C1__270__014 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | CONFIRMED / CONFIRMED | - |
| A3_0276 | D1__118__034 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID | - |
| A3_0278 | C1__059__008 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0282 | D1__046__029 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0287 | DR1__008__048 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) claimants:WRONG_CLAIMANT | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A3_0316 | C1__167__013 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | CONFIRMED / CONFIRMED | - |
| A3_0320 | D1__145__028 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | CONFIRMED / CONFIRMED | - |
| A3_0335 | D1__029__028 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX claimants:WRONG_CLAIMANT / NEEDS_FIX claimants:WRONG_CLAIMANT | - |
| A3_0344 | D1__094__022 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE | - |
| A3_0347 | D1__002__026 | fix_A | confidence_gap | NEEDS_FIX(유력한 해석, gpt) | CONFIRMED(판단 보류) | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A3_0348 | C1__254__009 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0358 | D1__018__002 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:WRONG_RELATION_TYPE / RETRACT record_whole:WRONG_RELATION_TYPE | - |
| A3_0360 | C1__272__002 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0363 | D1__033__023 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT prev_link_ids:EVIDENCE_NOT_SUPPORT | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH / NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH | - |
| A3_0366 | D1__047__045 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0368 | DI2__008__028 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | CONFIRMED / CONFIRMED | - |
| A3_0372 | D1__163__010 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID temporal_anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A3_0374 | C1__075__008 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | CONFIRMED / CONFIRMED | - |
| A3_0376 | D1__162__059 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT progression:FALSE_CHANGE | - |
| A3_0377 | D1__172__028 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0384 | DR1__001__059 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A3_0394 | D1__142__046 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0400 | B1__event_stories__reborn_evil__005 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(판단 보류) link_verdict:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX rationale:RATIONALE_OVERREACH rationale:QUOTE_CONTEXT_DISTORTED | - |
| A3_0403 | D1__030__028 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A3_0405 | D1__013__053 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) epistemic_status:CLAIM_AS_ESTABLISHED | CONFIRMED / CONFIRMED | - |
| A3_0409 | DR1__020__053 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A3_0414 | DR1__001__018 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | - |
| A3_0416 | D1__055__017 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A3_0418 | DR1__011__019 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID rationale:QUOTE_CONTEXT_DISTORTED | - |
| A3_0420 | D1__174__015 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0422 | DI2__002__021 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0423 | D1__158__063 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0447 | DR1__023__039 | confirmed_high | neon_retract | CONFIRMED(가능성, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A3_0456 | D1__082__057 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | CONFIRMED / CONFIRMED | - |
| A3_0464 | C1__214__014 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH rationale:RATIONALE_OVERREACH | - |
| A3_0465 | D1__154__071 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | CONFIRMED / CONFIRMED | - |
| A3_0469 | C1__194__007 | confirmed_high | neon_fix | CONFIRMED(가능성, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A3_0478 | D1__090__003 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:QUOTE_CONTEXT_DISTORTED / RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:QUOTE_CONTEXT_DISTORTED | - |
| A3_0486 | C1__026__014 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0488 | D1__082__042 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0494 | D1__181__023 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:WRONG_RELATION_TYPE / RETRACT record_whole:WRONG_RELATION_TYPE | - |
| A3_0496 | DR1__011__037 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0497 | DR1__021__038 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0498 | D1__188__023 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0502 | B1__event_stories__persona_on_frontline__003 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) subject:WRONG_SUBJECT | NEEDS_FIX reveals_identity:FALSE_IDENTITY_REVEAL / NEEDS_FIX reveals_identity:FALSE_IDENTITY_REVEAL | - |
| A3_0505 | D1__083__017 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(가능성) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0507 | D1__205__035 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A3_0508 | D1__150__013 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A3_0511 | DR1__011__018 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0513 | D1__007__019 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:WRONG_RELATION_TYPE / RETRACT record_whole:WRONG_RELATION_TYPE | - |
| A3_0517 | DR1__023__074 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE rationale:RATIONALE_OVERREACH / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE rationale:RATIONALE_OVERREACH | - |
| A3_0518 | C1__271__038 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED / RETRACT record_whole:NOT_A_REVEAL | - |
| A3_0527 | C1__239__008 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0528 | D1__068__035 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0532 | DR1__008__047 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A3_0534 | C1__254__007 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH / RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH | - |
| A3_0539 | D1__076__014 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0541 | C1__138__026 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0543 | DR1__023__011 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0546 | D1__080__022 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A3_0547 | D1__192__001 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A3_0549 | C1__265__030 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH rationale:RATIONALE_OVERREACH | - |
| A3_0551 | D1__040__081 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A3_0553 | D1__100__016 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | - |
| A3_0555 | D1__152__035 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | - |
| A3_0557 | D1__063__023 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH | - |
| A3_0559 | D1__094__021 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(가능성) supporting_evidence:EVIDENCE_NOT_SUPPORT bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE | - |
| A3_0565 | D1__162__060 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT progression:FALSE_CHANGE | - |
| A3_0569 | D1__069__056 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID | - |
| A3_0577 | DR1__011__026 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0579 | DR1__021__016 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0583 | DR1__012__042 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) subject:WRONG_SUBJECT claimants:WRONG_CLAIMANT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0586 | DR1__001__072 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0587 | C1__263__012 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0598 | D1__030__046 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0605 | D1__169__027 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0608 | D1__154__064 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE order_basis:ORDER_BASIS_UNSUPPORTED anchor:ANCHOR_INVALID | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT progression:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A3_0610 | DR1__005__009 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:WRONG_RELATION_TYPE | - |
| A3_0612 | B1__event_lost_relics__white_memory__part_002__015 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:FALSE_IDENTITY_REVEAL | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED | - |
| A3_0615 | D1__054__050 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0618 | D1__020__001 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:WRONG_RELATION_TYPE / RETRACT record_whole:WRONG_RELATION_TYPE | - |
| A3_0620 | C1__093__012 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0631 | D1__159__056 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A3_0636 | D1__100__017 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | - |
| A3_0639 | DR1__020__021 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0646 | D1__148__073 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0648 | D1__158__049 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(가능성) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0649 | D1__145__069 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A3_0651 | DR1__020__041 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0656 | D1__074__032 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT target:WRONG_TARGET / RETRACT record_whole:WRONG_TARGET | - |
| A3_0658 | D1__079__018 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A3_0660 | D1__154__041 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A3_0664 | DR1__012__039 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0675 | C1__243__012 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:NOT_A_REVEAL / RETRACT record_whole:NOT_A_REVEAL | - |
| A3_0678 | D1__083__015 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(가능성) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0679 | D1__095__063 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) subject:DIRECTION_REVERSED target:DIRECTION_REVERSED claimants:WRONG_CLAIMANT | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A3_0681 | D1__198__007 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0692 | D1__074__005 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A3_0695 | D1__074__039 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:WRONG_RELATION_TYPE / RETRACT record_whole:WRONG_RELATION_TYPE | - |
| A3_0697 | D1__050__029 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0699 | D1__081__006 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID | - |
| A3_0704 | D1__119__031 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A3_0709 | D1__073__043 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A3_0710 | DR1__020__026 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0711 | D1__085__004 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | - |
| A3_0713 | D1__036__007 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0717 | DI2__008__056 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0719 | D1__094__037 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE | - |
| A3_0722 | DR1__022__005 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT rationale:RATIONALE_OVERREACH / RETRACT record_whole:SAME_STATE_SPLIT rationale:RATIONALE_OVERREACH | - |
| A3_0723 | D1__178__026 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX temporal_anchor:EVIDENCE_NOT_SUPPORT / NEEDS_FIX temporal_anchor:EVIDENCE_NOT_SUPPORT | - |
| A3_0728 | D1__063__038 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A3_0737 | D1__048__039 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0743 | D1__034__018 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) subject:WRONG_SUBJECT | RETRACT record_whole:WRONG_SUBJECT / RETRACT record_whole:WRONG_SUBJECT | - |
| A3_0750 | C1__220__002 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NOT_A_REVEAL / RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH | - |
| A3_0752 | DR1__013__032 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE bidirectional:BIDIRECTIONAL_WRONG | - |
| A3_0753 | D1__163__025 | fix_A | neon_undecided | NEEDS_FIX(가능성, gpt) | UNDECIDED subject:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A3_0754 | D1__094__064 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE | - |
| A3_0763 | D1__141__047 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0769 | D1__008__058 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:SAME_STATE_SPLIT epistemic_status:CLAIM_AS_ESTABLISHED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0770 | D1__201__067 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) prev_link_ids:ROLEPLAY_LINKED_TO_CANON | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT progression:FALSE_CHANGE | - |
| A3_0772 | D1__176__015 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0774 | D1__157__008 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0779 | D1__071__010 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A3_0781 | D1__205__016 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) claimants:WRONG_CLAIMANT | NEEDS_FIX claimants:WRONG_CLAIMANT / NEEDS_FIX claimants:WRONG_CLAIMANT | - |
| A3_0790 | D1__015__032 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0792 | D1__118__055 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) supporting_evidence:QUOTE_CONTEXT_DISTORTED anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A3_0803 | C1__050__028 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0804 | C1__150__009 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(가능성) | RETRACT record_whole:CLUE_TO_CLUE_ONLY / RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH | - |
| A3_0805 | DI2__008__024 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0809 | D1__054__043 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) prev_link_ids:ROLEPLAY_LINKED_TO_CANON progression:ROLEPLAY_LINKED_TO_CANON | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE rationale:QUOTE_CONTEXT_DISTORTED | - |
| A3_0810 | D1__147__047 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A3_0814 | D1__163__069 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A3_0826 | C1__033__014 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0827 | DR1__021__015 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0831 | D1__080__006 | fix_A | neon_retract | NEEDS_FIX(판단 보류, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0834 | D1__082__035 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0835 | D1__040__003 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH | - |
| A3_0837 | D1__171__046 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT rationale:RATIONALE_OVERREACH / RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH | - |
| A3_0838 | D1__022__018 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A3_0840 | C1__234__009 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED / RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED | - |
| A3_0847 | D1__157__010 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0850 | D1__148__072 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0861 | DI2__009__043 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0864 | D1__040__039 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0868 | D1__169__016 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) target:WRONG_TARGET | RETRACT record_whole:WRONG_TARGET / RETRACT target:WRONG_TARGET | - |
| A3_0878 | D1__053__005 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A3_0888 | D1__201__037 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) bidirectional:BIDIRECTIONAL_WRONG | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0889 | D1__112__022 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A3_0890 | C1__066__037 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0891 | D1__080__050 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0895 | D1__076__023 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | - |
| A3_0900 | D1__178__016 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) target:WRONG_TARGET | RETRACT record_whole:WRONG_TARGET epistemic_status:CLAIM_AS_ESTABLISHED / RETRACT record_whole:WRONG_TARGET | - |
| A3_0902 | D1__156__034 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | NEEDS_FIX supporting_evidence:EVIDENCE_NOT_SUPPORT supporting_evidence:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:EVIDENCE_NOT_SUPPORT supporting_evidence:SAME_STATE_SPLIT | - |
| A3_0904 | D1__157__009 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(가능성) temporal_anchor:EVIDENCE_NOT_SUPPORT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0914 | C1__047__029 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:PRIOR_KNOWLEDGE_AS_EVIDENCE / NEEDS_FIX rationale:PRIOR_KNOWLEDGE_AS_EVIDENCE | - |
| A3_0922 | DR1__015__007 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) prev_link_ids:ROLEPLAY_LINKED_TO_CANON progression:ROLEPLAY_LINKED_TO_CANON order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE | - |
| A3_0929 | DR1__008__006 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG supporting_evidence:EVIDENCE_NOT_SUPPORT rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG supporting_evidence:WRONG_CONTEXT_SCOPE | - |
| A3_0933 | D1__148__009 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT progression:FALSE_CHANGE / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT progression:FALSE_CHANGE | - |
| A3_0936 | C1__135__003 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH / RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH | - |
| A3_0939 | D1__015__038 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0943 | DR1__020__022 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT rationale:RATIONALE_OVERREACH / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0947 | DR1__003__055 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A3_0952 | D1__034__021 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) target:WRONG_TARGET relation_type:WRONG_RELATION_TYPE | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0968 | DR1__001__057 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_0969 | D1__016__029 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(가능성) target:WRONG_TARGET | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A3_0974 | DR1__021__012 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_0985 | D1__118__013 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH / RETRACT record_whole:WRONG_RELATION_TYPE rationale:RATIONALE_OVERREACH | - |
| A3_0986 | D1__171__036 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_0990 | D1__174__024 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID | - |
| A3_0992 | D1__158__057 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED | - |
| A3_0996 | D1__013__051 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A3_1001 | B1__event_lost_relics__fading_affection__part_003__007 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_1008 | DR1__001__095 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A3_1015 | D1__158__062 | fix_A | neon_undecided | NEEDS_FIX(가능성, gpt) | UNDECIDED target:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | - |
| A3_1016 | C1__039__021 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED | - |
| A3_1017 | D1__152__026 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A3_1022 | D1__082__056 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID | - |
| A3_1026 | C1__045__005 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_1030 | D1__003__068 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | - |
| A3_1039 | D1__057__002 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH / RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH | - |
| A3_1041 | DR1__001__055 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A3_1042 | B1__event_lost_relics__fading_affection__part_002__003 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX reveals_identity:FALSE_IDENTITY_REVEAL confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX reveals_identity:FALSE_IDENTITY_REVEAL confidence:CONFIDENCE_TOO_HIGH | - |
| A3_1047 | D1__197__019 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT progression:FALSE_CHANGE / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT progression:FALSE_CHANGE | - |
| A3_1049 | B1__event_lost_relics__fading_affection__part_004__020 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT reveals_identity:FALSE_IDENTITY_REVEAL | NEEDS_FIX reveals_identity:FALSE_IDENTITY_REVEAL / NEEDS_FIX reveals_identity:FALSE_IDENTITY_REVEAL | - |
| A3_1056 | D1__013__048 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A3_1057 | C1__180__012 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_1063 | D1__077__032 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(가능성) bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A3_1068 | C1__052__004 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NOT_A_REVEAL / RETRACT record_whole:NOT_A_REVEAL | - |
| A3_1077 | D1__171__005 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT confidence:CONFIDENCE_TOO_HIGH | - |
| A3_1083 | B1__event_lost_relics__fading_affection__part_002__017 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX reveals_identity:FALSE_IDENTITY_REVEAL confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX reveals_identity:FALSE_IDENTITY_REVEAL confidence:CONFIDENCE_TOO_HIGH | - |
| A3_1086 | C1__214__012 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_1099 | D1__059__004 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A3_1110 | D1__030__023 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A3_1115 | C1__078__055 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_1119 | C1__208__003 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A3_1124 | D1__188__022 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A3_1125 | D1__074__004 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) claimants:WRONG_CLAIMANT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | - |
| A3_1128 | D1__020__029 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A3_1132 | C1__257__003 | retract | neon_holds | RETRACT(가능성, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH / RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH | - |
| A3_1136 | D1__051__055 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A3_1148 | DR1__023__006 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | - |
| A3_1151 | D1__030__012 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A3_1173 | D1__064__028 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / CONFIRMED | CONFIRMED |
| A3_1179 | D1__050__031 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | CONFIRMED / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED |
| A3_1185 | DR1__023__010 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED |
| A3_1187 | DR1__012__005 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE progression:ROLEPLAY_LINKED_TO_CANON prev_link_ids:ROLEPLAY_LINKED_TO_CANON order_basis:ROLEPLAY_LINKED_TO_CANON rationale:RATIONALE_OVERREACH |
| A3_1189 | D1__067__057 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID | RETRACT record_whole:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | CONFIRMED |
| A3_1195 | DR1__005__028 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) target:WRONG_TARGET | NEEDS_FIX target:WRONG_TARGET / NEEDS_FIX target:WRONG_TARGET | CONFIRMED |
| A3_1196 | D1__033__033 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX anchor:ANCHOR_INVALID |
| A3_1203 | D1__151__003 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / CONFIRMED | CONFIRMED |
| A3_1204 | D1__194__049 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED |
| A3_1206 | D1__062__047 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) temporal_anchor:PAST_AS_PRESENT | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | CONFIRMED |
| A3_1210 | D1__198__003 | rejudge | neon_retract | CONFIRMED(가능성, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | UNDECIDED relation_type:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH / CONFIRMED | CONFIRMED |
| A3_1222 | D1__034__058 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) claimants:WRONG_CLAIMANT | NEEDS_FIX subject:WRONG_SUBJECT target:WRONG_TARGET bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX supporting_evidence:EVIDENCE_NOT_SUPPORT |
| A3_1231 | D1__146__008 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / CONFIRMED | CONFIRMED |
| A3_1233 | DR1__006__038 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED |
| A3_1235 | D1__150__003 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / CONFIRMED | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT |
| A3_1240 | D1__175__014 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX progression:SAME_STATE_SPLIT prev_link_ids:SAME_STATE_SPLIT order_basis:ORDER_BASIS_UNSUPPORTED / CONFIRMED | CONFIRMED |
| A3_1251 | DR1__004__022 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED confidence:CONFIDENCE_TOO_HIGH |
| A3_1261 | D1__203__043 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT target:WRONG_TARGET | CONFIRMED / NEEDS_FIX rationale:RATIONALE_OVERREACH | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A3_1267 | D1__047__036 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX target:WRONG_TARGET / NEEDS_FIX target:WRONG_TARGET | CONFIRMED |
| A3_1268 | D1__164__085 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX progression:EVIDENCE_NOT_SUPPORT rationale:QUOTE_CONTEXT_DISTORTED / RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED |
| A3_1280 | D1__160__022 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / CONFIRMED | RETRACT record_whole:SAME_STATE_SPLIT |
| A3_1286 | D1__156__072 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED |
| A3_1287 | C1__290__013 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A3_1290 | D1__156__090 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED |
| A3_1292 | D1__107__013 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED |
| A3_1296 | D1__192__039 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) subject:WRONG_SUBJECT | NEEDS_FIX subject:WRONG_SUBJECT / NEEDS_FIX subject:WRONG_SUBJECT | NEEDS_FIX subject:WRONG_SUBJECT |
| A3_1317 | D1__081__036 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(가능성) | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED confidence:CONFIDENCE_TOO_HIGH anchor:ANCHOR_INVALID / RETRACT record_whole:WRONG_TARGET rationale:QUOTE_CONTEXT_DISTORTED | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED |
| A3_1321 | DR1__004__021 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH |
| A3_1323 | D1__139__072 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID / NEEDS_FIX relation_type:WRONG_RELATION_TYPE temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID |
| A3_1329 | D1__050__044 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / CONFIRMED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH |
| A3_1335 | DR1__006__036 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | NEEDS_FIX(가능성) bidirectional:BIDIRECTIONAL_WRONG | RETRACT record_whole:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT progression:ORDER_BASIS_UNSUPPORTED | RETRACT record_whole:SAME_STATE_SPLIT |
| A3_1337 | D1__166__044 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX subject:WRONG_SUBJECT prev_link_ids:ORDER_BASIS_UNSUPPORTED progression:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX subject:WRONG_SUBJECT prev_link_ids:EVIDENCE_NOT_SUPPORT progression:EVIDENCE_NOT_SUPPORT order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX subject:WRONG_SUBJECT prev_link_ids:EVIDENCE_NOT_SUPPORT progression:EVIDENCE_NOT_SUPPORT order_basis:ORDER_BASIS_UNSUPPORTED |
| A3_1345 | D1__067__031 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / CONFIRMED | RETRACT record_whole:EVIDENCE_NOT_SUPPORT |
| A3_1348 | DR1__018__003 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX subject:WRONG_SUBJECT / NEEDS_FIX subject:WRONG_SUBJECT | CONFIRMED |
| A3_1361 | DR1__002__002 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX claimants:WRONG_CLAIMANT / CONFIRMED | CONFIRMED |
| A3_1363 | DR1__004__033 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / NEEDS_FIX claimants:WRONG_CLAIMANT | NEEDS_FIX claimants:WRONG_CLAIMANT |
| A3_1365 | D1__049__020 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / RETRACT record_whole:WRONG_RELATION_TYPE | CONFIRMED |
| A3_1366 | D1__145__076 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / CONFIRMED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH |
| A3_1369 | D1__188__014 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | RETRACT record_whole:SAME_STATE_SPLIT / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG |
| A3_1371 | D1__175__002 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | CONFIRMED / RETRACT record_whole:WRONG_RELATION_TYPE | RETRACT record_whole:WRONG_RELATION_TYPE |
| A3_1379 | D1__175__004 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | CONFIRMED / RETRACT record_whole:WRONG_RELATION_TYPE | RETRACT record_whole:WRONG_RELATION_TYPE |
| A3_1384 | DR1__023__033 | rejudge | neon_fix | CONFIRMED(가능성, carbon) | NEEDS_FIX(유력한 해석) target:WRONG_TARGET context_scope:WRONG_CONTEXT_SCOPE | NEEDS_FIX target:WRONG_TARGET / NEEDS_FIX target:WRONG_TARGET | CONFIRMED |
| A3_1386 | D1__166__018 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | RETRACT record_whole:SAME_STATE_SPLIT / CONFIRMED | CONFIRMED |
| A3_1388 | D1__064__051 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:WRONG_SUBJECT target:WRONG_TARGET rationale:RATIONALE_OVERREACH / NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH |
| A3_1390 | D1__198__014 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH / CONFIRMED | CONFIRMED |
| A3_1403 | D1__192__048 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED / UNDECIDED epistemic_status:DECLARATION_AS_ESTABLISHED rationale:RATIONALE_OVERREACH | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED |
| A3_1418 | D1__210__031 | rejudge | confidence_gap | CONFIRMED(유력한 해석, carbon) | CONFIRMED(판단 보류) | CONFIRMED / NEEDS_FIX anchor:ANCHOR_INVALID rationale:QUOTE_CONTEXT_DISTORTED | CONFIRMED |
| A3_1422 | DR1__022__001 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | NEEDS_FIX(가능성) bidirectional:BIDIRECTIONAL_WRONG | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / CONFIRMED | RETRACT record_whole:EVIDENCE_NOT_SUPPORT |
| A3_1428 | D1__067__055 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | RETRACT record_whole:SAME_STATE_SPLIT |
| A3_1431 | D1__157__034 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | CONFIRMED / NEEDS_FIX rationale:RATIONALE_OVERREACH | CONFIRMED |
| A3_1434 | DR1__012__021 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / CONFIRMED | CONFIRMED |
| A3_1437 | D1__064__020 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / CONFIRMED | CONFIRMED |
| A3_1441 | D1__036__006 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED |
| A3_1447 | D1__034__039 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX target:WRONG_TARGET / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH |
| A3_1451 | D1__158__052 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | CONFIRMED / NEEDS_FIX progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE order_basis:FALSE_CHANGE confidence:CONFIDENCE_TOO_HIGH | CONFIRMED |
| A3_1454 | D1__043__052 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED |
| A3_1456 | D1__156__071 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | NEEDS_FIX progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED rationale:RATIONALE_OVERREACH | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED rationale:RATIONALE_OVERREACH |
| A3_1460 | D1__119__025 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID |
| A3_1464 | D1__163__022 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | CONFIRMED / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | CONFIRMED |
| A3_1473 | D1__086__038 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(가능성) | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT rationale:RATIONALE_OVERREACH | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT |
| A3_1479 | D1__078__001 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH / CONFIRMED | CONFIRMED |
| A3_1481 | D1__081__042 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(가능성) epistemic_status:CLAIM_AS_ESTABLISHED | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH / NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH | NEEDS_FIX order_basis:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH |
| A3_1486 | D1__181__011 | rejudge | neon_fix | NEEDS_FIX(가능성, carbon) | NEEDS_FIX(가능성) subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH |
| A3_1489 | D1__003__018 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED rationale:RATIONALE_OVERREACH / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED rationale:RATIONALE_OVERREACH | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED progression:PREV_LINK_RETRACTED order_basis:PREV_LINK_RETRACTED rationale:RATIONALE_OVERREACH |
| A3_1498 | D1__020__054 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX epistemic_status:CLAIM_AS_ESTABLISHED claimants:WRONG_CLAIMANT rationale:RATIONALE_OVERREACH / NEEDS_FIX subject:WRONG_SUBJECT | NEEDS_FIX subject:WRONG_SUBJECT |
| A3_1506 | D1__047__031 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) epistemic_status:CLAIM_AS_ESTABLISHED | NEEDS_FIX anchor:ANCHOR_INVALID / CONFIRMED | CONFIRMED |
| A3_1510 | D1__163__021 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | CONFIRMED / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | CONFIRMED |
| A3_1513 | DR1__001__013 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / CONFIRMED | RETRACT record_whole:EVIDENCE_NOT_SUPPORT |
| A3_1516 | D1__158__064 | rejudge | neon_retract | CONFIRMED(가능성, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED |
| A3_1522 | DR1__023__034 | rejudge | neon_fix | NEEDS_FIX(가능성, carbon) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | NEEDS_FIX target:WRONG_TARGET bidirectional:BIDIRECTIONAL_WRONG anchor:ANCHOR_INVALID / NEEDS_FIX target:WRONG_TARGET bidirectional:BIDIRECTIONAL_WRONG anchor:ANCHOR_INVALID | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG anchor:ANCHOR_INVALID |
| A3_1525 | C1__123__003 | rejudge | neon_holds | RETRACT(가능성, carbon) | CONFIRMED(가능성) | NEEDS_FIX rationale:RATIONALE_OVERREACH / RETRACT record_whole:NOT_A_REVEAL | RETRACT record_whole:NOT_A_REVEAL |
| A3_1527 | D1__020__005 | rejudge | neon_retract | UNDECIDED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | UNDECIDED relation_type:EVIDENCE_NOT_SUPPORT / UNDECIDED relation_type:EVIDENCE_NOT_SUPPORT | UNDECIDED relation_type:WRONG_RELATION_TYPE |
| A3_1531 | D1__040__027 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED |
| A3_1534 | C1__050__011 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED link_verdict:NOT_A_REVEAL confidence:CONFIDENCE_TOO_HIGH / RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED |
| A3_1536 | D1__079__063 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | RETRACT record_whole:SAME_STATE_SPLIT |
| A3_1544 | D1__066__033 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH |
| A3_1558 | D1__162__029 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE |
| A3_1561 | DR1__016__002 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED |
| A3_1563 | D1__049__026 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE anchor:ANCHOR_INVALID / NEEDS_FIX relation_type:WRONG_RELATION_TYPE bidirectional:BIDIRECTIONAL_WRONG | CONFIRMED |
| A3_1566 | D1__030__041 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX subject:WRONG_SUBJECT target:WRONG_TARGET bidirectional:BIDIRECTIONAL_WRONG | RETRACT record_whole:SAME_STATE_SPLIT |
| A3_1571 | D1__040__069 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / CONFIRMED | CONFIRMED |
| A3_1593 | D1__040__028 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH |
| A3_1595 | D1__156__089 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) progression:FALSE_CHANGE | NEEDS_FIX progression:FALSE_CHANGE prev_link_ids:FALSE_CHANGE rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED rationale:RATIONALE_OVERREACH | NEEDS_FIX prev_link_ids:PREV_LINK_RETRACTED rationale:RATIONALE_OVERREACH |
| A3_1597 | D1__007__017 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX relation_type:WRONG_RELATION_TYPE |
| A3_1600 | DR1__001__074 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED / NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED |
| A3_1604 | C1__211__020 | rejudge | neon_retract | CONFIRMED(가능성, carbon) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:RATIONALE_OVERREACH rationale:RATIONALE_OVERREACH / RETRACT record_whole:CLUE_TO_CLUE_ONLY | CONFIRMED |
| A3_1611 | C1__251__022 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:NOT_A_REVEAL | RETRACT subject:WRONG_SUBJECT record_whole:NOT_A_REVEAL / CONFIRMED | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A3_1621 | B1__event_lost_relics__white_memory__part_001__020 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:FALSE_IDENTITY_REVEAL | NEEDS_FIX reveals_identity:FALSE_IDENTITY_REVEAL / CONFIRMED | CONFIRMED |
| A3_1627 | C1__043__014 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX subject:WRONG_SUBJECT / NEEDS_FIX subject:WRONG_SUBJECT | NEEDS_FIX subject:WRONG_SUBJECT |
| A3_1642 | B1__event_lost_relics__fading_affection__part_005__005 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT reveals_identity:FALSE_IDENTITY_REVEAL | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | CONFIRMED |
| A3_1647 | C1__038__013 | rejudge | neon_retract | NEEDS_FIX(판단 보류, carbon) | RETRACT record_whole:NOT_A_REVEAL | UNDECIDED link_verdict:NOT_A_REVEAL rationale:RATIONALE_OVERREACH / UNDECIDED link_verdict:EVIDENCE_NOT_SUPPORT | NEEDS_FIX link_verdict:EVIDENCE_NOT_SUPPORT confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH |
| A3_1648 | C1__208__001 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:NOT_A_REVEAL | RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX rationale:RATIONALE_OVERREACH | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A3_1672 | C1__119__028 | rejudge | neon_retract | CONFIRMED(가능성, carbon) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX link_verdict:NOT_A_REVEAL confidence:CONFIDENCE_TOO_HIGH / CONFIRMED | CONFIRMED |
| A3_1694 | C1__240__008 | rejudge | neon_retract | CONFIRMED(가능성, carbon) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / CONFIRMED | CONFIRMED |
| A3_1701 | B1__event_lost_relics__fading_affection__part_004__006 | rejudge | neon_retract | NEEDS_FIX(판단 보류, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX reveals_identity:FALSE_IDENTITY_REVEAL rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH reveals_identity:FALSE_IDENTITY_REVEAL link_verdict:EVIDENCE_NOT_SUPPORT confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX reveals_identity:FALSE_IDENTITY_REVEAL rationale:RATIONALE_OVERREACH link_verdict:EVIDENCE_NOT_SUPPORT confidence:CONFIDENCE_TOO_HIGH |
| A3_1703 | C1__211__026 | rejudge | neon_retract | NEEDS_FIX(판단 보류, carbon) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | RETRACT record_whole:NOT_A_REVEAL / CONFIRMED | NEEDS_FIX link_verdict:EVIDENCE_NOT_SUPPORT confidence:CONFIDENCE_TOO_HIGH rationale:PRIOR_KNOWLEDGE_AS_EVIDENCE |
| A3_1706 | C1__179__014 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:NOT_A_REVEAL | CONFIRMED / NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED |

## 갈린 기록의 원문 근거

### D1__037__035 (A3_0002)

- 원 rationale: 상태: 폴리가 당장 나오라고 했다고 전한 미란다가 그 지시대로 곧바로 대화방에서 퇴장한다 / 선후·근거: blabla_phantomthiefvsdetective_003 L52의 지시 전언 바로 뒤 L57~58 시스템 메시지로 퇴장이 확인되어 지시가 그 자리에서 이행된 것으로 본다. 다른 지휘 기록과 작중 선후 근거가 없어 독립 기록으로 둔다
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — blabla_phantomthiefvsdetective_003 L52~52: 폴리가 시말서도 써야 하니 당장 나오라고 했습니다
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — blabla_phantomthiefvsdetective_003 L58~58: 미란다님이 퇴장하셨습니다.

### D1__152__065 (A3_0006)

- 원 rationale: 상태: 슈엔이 니케 코어 에너지 구조 변경안을 해냈다는 보고를 받은 엔메가 말이 달라진다며 우연인지 재능인지 시험해 보기로 마음먹는다 / 선후·근거: 앞 기록 D1__152__064로부터 일주일 후인 project_matis_03에서 능력이 불투명하다고 보던 태도가 재능을 직접 시험해 보려는 태도로 바뀐다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — project_matis_03 L80~81: 맥스웰: 사장님의 작은 따님이 해낸 결과예요. / 엔메: 작은 게 했다고?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — project_matis_03 L97~99: 엔메: ···니케 설계에 재능이 있다라. / 엔메: 이러면 말이 달라지지. / 엔메: 이게 우연인지··· 재능인지 볼까.

### C1__214__015 (A3_0010)

- 원 rationale: 질문: 쪽지 작성자는 누구에게 왜 '사랑한다고 말하지 않기'를 하지 말아야 할 일로 적어 두었는가 / 답: 기억을 잃은 지휘관(7호)을 살려 보내기 위해 초면인 척 연기하던 마리안이, 자신의 욕심으로 모든 일을 망치지 않으려고 지휘관에게 향하는 사랑 고백을 끝내 참아야 했기 때문이다(maria-n_26 L351-L358) / 근거: 쪽지의 다른 항목들('파란 장미', '가위바위보')로 작성자가 마리안임이 특정되며, maria-n_26에서 마리안이 '사랑한다고 속삭여줬으면' 하고 바라면서도 '내 욕심 때문에 모든 걸 망칠 수 있어'라며 마음을 억누른다.

### D1__148__071 (A3_0012)

- 원 rationale: 상태: 한슨이 한슨이라는 사람은 죽어 세상에 없는 사람이 되고 자신이 평생 머스탱의 모습과 말투를 흉내 내며 머스탱으로 살 수 있다고 선언한다 / 선후·근거: 공연 2시간 전 병실 대화를 그린 star_anis_23 회상에서 신분 승계 계획을 처음 제안한다
- Neon temporal_anchor:ANCHOR_INVALID — star_anis_23 L61~62: 머스탱: 그럼, 네가 내 모습을 흉내 내고, 내 말투를 흉내 내는 건가? / 한슨: 맞습니다.
- Neon temporal_anchor:ANCHOR_INVALID — star_anis_23 L69~75: 머스탱: 그럼, 그럼 한슨은 어떻게 되는 거지? / 머스탱: 네가 머스탱이 된다면, 한슨은. / 한슨: 한슨은 죽습니다. / 한슨: 이 세상에 없는 사람이 되겠죠. / 머스탱: 평생! 한슨으로 돌아오지 못하고 머스탱으로 살겠다고!? / 머스탱: 괜찮은 거냐, 응? 그렇게 살 수 있을 것 같나? / 한슨: 저는 할 수 있습니다.
- Neon anchor:ANCHOR_INVALID — star_anis_23 L35~35: 머스탱: 네가 손에 든 그걸 없애면 나는 죽는다.
- Neon anchor:ANCHOR_INVALID — star_anis_23 L159~160: 머스탱: World를 떠난 한슨에게 두 분에 대한 Story는 모두 전해 들었습니Da. / 머스탱: 그리고, 그 Deal 내용도 말이Jyo.

### DI2__008__023 (A3_0018)

- 원 rationale: 상태: 며칠 전 레이블이 방주 생활 실태 조사를 도와달라고 요청하자 지휘관이 도와주겠다고 수락해 오전 9시까지 오기로 약속한다 / 선후·근거: label_01 첫머리 회상 구간(며칠 전)에서 요청과 수락으로 성립한 조사 동행 약속이다
- Neon temporal_anchor:ANCHOR_INVALID — label_01 L2~2: 며칠 전.
- Neon temporal_anchor:ANCHOR_INVALID — label_01 L32~32: [OPTION TEXT="아니야. 도와줄게."]
- Neon temporal_anchor:ANCHOR_INVALID — label_01 L49~49: 당일 아침.

### D1__079__055 (A3_0028)

- 원 rationale: 상태: 홍련은 레드 후드의 최후와 연관되기 싫어 도망간 스노우 화이트를 이기적이라고 꾸짖으며 진정으로 소중한 사람이라면 추한 끝까지 지켜봐 주라고 조언한다 / 선후·근거: red_ash_08(연표 20)에서 미숙한 스노우 화이트를 일깨우는 홍련의 태도가 드러난다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — red_ash_08 L59~61: 스노우 화이트: 저, 저는···. / 스노우 화이트: 레드 후드가 마지막을 맞이할 때···. / 스노우 화이트: 그 옆에 있는 게 제가 아니었으면 좋겠어요.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — red_ash_08 L67~73: 홍련: 자네는 퍽이나 이기적이군. / 홍련: 레드 후드의 최후는 지켜보고 싶어 하면서, 거기에 연관되고 싶지는 않아 해. / 홍련: 레드 후드는 자네에게 무엇인가. / 홍련: 그저 즐거운 것만 주고받는 사이인가. / 홍련: 레드 후드가 그대에게 진정으로 소중한 사람이라면. / 홍련: 비록 그 끝이 즐겁지 않더라도, 하물며 추하더라도. / 홍련: 끝까지 지켜봐 주는 것일세.

### C1__239__009 (A3_0034)

- 원 rationale: 질문: 왜 에덴의 니케들은 방주의 니케들과 달리 언제든 인간을 죽일 수 있는가 / 답: 방주와 달리 에덴의 니케들에게는 NIMPH가 심어져 있지 않기 때문이다(main_20_10 L30-L31) / 근거: 도로시가 에덴 소속 니케들에게 방주에 가서 NIMPH라도 심고 왔냐고 비꼬며 에덴 니케들의 NIMPH 부재를 드러내고, dorothy_03 L199의 NIMPH 언급과 결합해 답이 된다.
- Neon record_whole:NOT_A_REVEAL — dorothy_02 L213~215: 도로시: 너희들이 우리가 만든 방주 안에서 편안하게 사는 동안, / 도로시: 제가 지상에서 그 긴 시간을 살아남으면서 / 도로시: 랩쳐만 죽여봤을 거라고 생각해요?
- Neon record_whole:NOT_A_REVEAL — dorothy_02 L221~222: 도로시: 방주의 니케들과 다르게, / 도로시: 에덴의 니케들은 언제든 인간을 죽일 수 있으니까.
- Neon record_whole:NOT_A_REVEAL — main_20_10 L30~31: 도로시: 다들 갑자기 왜 이러시는 거죠? / 도로시: 그 사이에 방주에 가서 NIMPH라도 심고 오셨나요?

### D1__067__032 (A3_0038)

- 원 rationale: 상태: 나유타는 새로운 퀸 생성 봉쇄의 수단으로 지휘관을 이용했고 예상치 못한 사태가 벌어진 것에 대해 지휘관에게 진심으로 미안하다고 사과한다 / 선후·근거: 연표 970인 chapter_50_26 현재 시점에 수행한 사과 진술이며 앞선 개인 에피소드 사슬에 연표 번호가 없어 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — chapter_50_26 L312~312: ···그를 위한 수단이 나와 마리안. 이었구나.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — chapter_50_26 L315~316: 나유타: ···그렇소. 정말··· 미안 하오. / 나유타: 퀸이 내려오고, 새로운 퀸이 그런 식으로 태어나게 될 줄은··· 조금도 예상하지 못했소.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — chapter_50_26 L318~318: 됐어 그 일은.

### C1__060__031 (A3_0043)

- 원 rationale: 질문: 리버린과 거래하던 #000000(식스오)의 본질적 정체는 무엇인가 / 답: 에닉이 잘라낸 부정적 감정과 메인 사고 로직 일부가 결합해 자아를 갖게 된 A.I.로, 저지스가 에닉의 카운터로 삼아 식스오라는 이름을 붙이고 블랙넷을 만들게 한 존재다(main_44_11 L59-73) / 근거: 리버린의 의뢰인 #000000이 식스오임이 드러난 뒤, main_44_11에서 에닉이 식스오의 탄생 경위와 A.I.라는 본질을 밝힌다.
- Neon record_whole:NOT_A_REVEAL — main_27_12 L241~242:   [MSG SENDER="#000000"] /     보상도 클 테니 기대하셔도 좋아요
- Neon record_whole:NOT_A_REVEAL — main_44_11 L59~60: 에닉: 그것은 제가 지금껏 버렸던 부정적 감정을 학습하여 / 에닉: 이윽고 자아를 가진 A.I.가 되었습니다.
- Neon record_whole:NOT_A_REVEAL — main_44_11 L70~73: 에닉: 그때 식스오라는 이름이 붙여졌습니다. / 에닉: 저지스는 식스오를 저의 카운터로 키우기 시작했습니다. / 에닉: 블랙넷을 만들었습니다. / 에닉: 블랙넷은 저를 상대로 한 저지스와 식스오의 거대한 실험장이라 판단합니다.

### D1__027__027 (A3_0046)

- 원 rationale: 상태: 아니스가 슈엔이 이그조틱을 지휘관 일행의 지원 병력으로 보냈다고 말한다 / 선후·근거: 연표 380인 main_16_00에서 지원 병력 배속을 처음 언급한다
- Neon subject:WRONG_SUBJECT — main_16_00 L21~24: 아니스: ···아니. 슈엔은 대체 뭔 생각이야? / 아니스: ···스쿼드명 이그조틱. 전원 아우터 림 출신에. 하나같이 1급 범죄에 연루돼서 니케가 됐고. / 아니스: 리더인 크로우는 전직 엔터 헤븐 리더라는 루머까지 있지. / 아니스: 그런 애들을 지원 병력으로 보냈다고. 지원 병력으로.

### DR1__005__035 (A3_0047)

- 원 rationale: 상태: 닥터 마리아가 지휘관을 계속 지켜봐 어떤 사람인지 잘 알지만 어차피 오늘만 보면 끝일 사이니 자신에 대해 잘 알 필요도 없다며 선을 긋는다 / 선후·근거: maria-n_24에서 대면 자리의 현재 관계를 규정한 진술로 독립 기록으로 둔다

### D1__146__066 (A3_0048)

- 원 rationale: 상태: 아르카나가 프리바티 선생님에게 사전 허락을 구하지 않은 채 사진부 신청서에 고문으로 일단 적어두겠다고 말한다 / 선후·근거: 15장면 사진부 선택 갈래에서 아르카나가 일방적으로 고문 지정을 말한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — 2x2_love_1ch_15 L194~195:     아르카나: 부장은 선배고, 고문은···. /     아르카나: 음. 일단 프리바티 선생님으로 적어놔야겠다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — 2x2_love_1ch_15 L201~202:     에이미: ···프리바티 선생님한테 말씀드렸나요? /     아르카나: 아뇨아뇨?

### D1__112__031 (A3_0053)

- 원 rationale: 상태: 중위는 장화와 홍련 스쿼드의 지휘관이다 / 선후·근거: 회상 장면 지문에서 쓰러져 있는 중위를 자신들의 지휘관으로 서술하며 순서 사슬에 쓰지 않고 독립으로 둔다

### D1__034__038 (A3_0061)

- 원 rationale: 상태: 리턴이 보이지 않는다는 파피용에게 도로시가 약속은 반드시 지키니 걱정하지 말라고 재확인한다 / 선후·근거: 같은 장면 eden_spear_09의 앞선 대화(L34-39)에 이어(L88-96) 거래 이행을 다짐한다
- Neon record_whole:SAME_STATE_SPLIT — eden_spear_09 L92~92: 그건 걱정마요
- Neon record_whole:SAME_STATE_SPLIT — eden_spear_09 L95~95: 저는 약속은 반드시 지키니까
- Neon record_whole:SAME_STATE_SPLIT — eden_spear_05 L215~215: 저를 자발적, 적극적으로 도와준 당신에게
- Neon record_whole:SAME_STATE_SPLIT — eden_spear_05 L218~218: 어떤 미래가 기다리고 있을까요?

### CI2__001__010 (A3_0062)

- 원 rationale: 질문: 키리가 니케임에도 검사를 하고 안구를 갈아 끼워도 시력이 그대로 나쁜 원인은 무엇인가 / 답: 키리의 눈은 누군가를 돕기 위해 흐리게 보였던 것으로, 평소 세상은 흐리고 도움이 필요한 것들만 선명하게 보인다(acpuhohoholdit_25 L73-L79) / 근거: 시력이 좋지 않아 평범한 눈을 갖고 싶었다는 키리가 자기 눈이 흐린 까닭을 스스로 말한다. 흐린 시야가 무엇을 위한 것인지만 밝히고 검사·안구 교체로도 낫지 않는 기전은 말하지 않으므로 가능성이며 그 부분은 남는다.
- Neon record_whole:NOT_A_REVEAL — quiry_01 L27~27: 키리: 검사도 해보고, 안구도 갈아 끼우고 해봤지만 시력은 그대로예요.
- Neon record_whole:NOT_A_REVEAL — acpuhohoholdit_25 L74~77: 키리: 이번에 많은 분들에게 선물을 드리면서 깨달았어요. / 키리: 제 눈은, 누군가를 돕기 위해 흐리게 보였던 거라는 걸 말이에요. / 키리: 잃어버린 물건처럼 사소한 것부터, 구원의 손길이 필요한 사람들까지. / 키리: 선명해 보이는 모든 것들은, 다 도움이 필요한 것들이었어요.

### C1__065__032 (A3_0065)

- 원 rationale: 질문: 더 이상 못 쓰는 줄 알았던 레드 후드의 힘이 왜 오버히트 없이 안정된 느낌으로 라피에게서 발현되었나 / 답: 라피의 코어에 남아 있던 미약한 에너지가 라피와 서서히 융합되고 있었기 때문이다(main_35_00 L5-L6) / 근거: 잉그리드가 라피의 코어에 남아 있던 미약한 에너지가 정황상 라피와 완전히 융합되어 사라졌다고 진단한다.

### D1__016__044 (A3_0067)

- 원 rationale: 상태: 지휘관이 과거 아이돌 활동 내역이 있고 희망의 상징이 된 아니스가 공연에 참가해 3차 지상 탈환전을 독려해야 한다는 중앙 정부와 테트라의 입장을 전달한다 / 선후·근거: 연표 920(main_46_20)에서 테트라가 아니스의 공연 참가를 요구하는 입장이 처음 전달된다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_46_20 L48~51: 3차 지상 탈환전은 방주의 명운을 건, 중요하고도 위험한 일이다. / 희망의 상징이 된 아니스가 그것을 독려해야 한다. / 마침 과거에 아이돌로 활동했던 내역도 있으니 더할 나위 없는 기회다. / ···라는 게 중앙 정부와 테트라의 입장이라는 것을 전달한다.

### D1__166__021 (A3_0074)

- 원 rationale: 상태: 고양이가 과거 마리안에게 호수로 가는 길을 알려 주었다고 마리안이 말한다 / 선후·근거: 마리안의 기록 분기 갈래인 fading_affection_2110 L4에서 과거 받은 길 안내를 회고하며 배타 갈래와 잇지 않고 독립 기록으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — fading_affection_2110 L4~4: "호수로 가는 길을 알려준 고양이가 있거든요.

### D1__083__034 (A3_0082)

- 원 rationale: 상태: 홍련이 기억은 또렷하지 않으나 과거 그리도 이기려고 기를 썼던 누군가가 릴리바이스였음을 어렴풋이 떠올린다 / 선후·근거: chapter_50_16(L324-L328)에서 과거 경쟁심을 회상하며 특정 시점을 정하지 않아 독립으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — chapter_50_16 L326~328: 홍련: 뭐, 또렷하진 않네. / 홍련: 그리도 이기려고 기를 쓴 누군가가 있었다는 것만 어렴풋이 기억하네만. / 홍련: 그게 자네였군.

### D1__192__002 (A3_0083)

- 원 rationale: 상태: 머스탱이 히어로의 동료를 숨기는 것은 말도 안 된다며 트로니의 정비 참여 비밀 요청을 거절한다 / 선후·근거: 앞 기록 D1__192__001 직후 ark_ranger_23 L51-L52에서 머스탱이 바로 거절한다

### D1__212__019 (A3_0085)

- 원 rationale: 상태: 헬름이 중앙정부 고위직 파티와 중앙정부 내 여러 파벌 간부들의 대화 자리가 살얼음판이자 폭풍의 눈 속에 있는 것처럼 느껴져 기부금을 위해 발표를 해야 할 때 외에는 가능한 한 다가가지 않으려고 한다고 말한다 / 선후·근거: blabla_aegis_001 L87-L105 선택지 한 갈래에서 현재 경계·거리 두기 태도를 밝히므로 branch·initial로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — blabla_aegis_001 L98~98: 마치 폭풍의 눈 속에 있는 것처럼 느껴져
- Neon relation_type:WRONG_RELATION_TYPE — blabla_aegis_001 L101~101: 그래서 난 가능한 한 다가가지 않으려고 하지
- Neon relation_type:WRONG_RELATION_TYPE — blabla_aegis_001 L104~104: 기부금을 위해 발표를 해야 할 때에는 어쩔 수 없지만

### C1__047__003 (A3_0087)

- 원 rationale: 질문: 지휘관 일행을 조금 가지고 놀다 죽이려던 토커티브가 피를 흘린 지휘관을 발견하고 '이런 행운이라니'라고 말한 이유는 무엇인가 / 답: 니힐리스타가 토커티브에게 언체인드를 찾으라고 지시한 상태였다(goddess_fall_23 L27) / 근거: 직전(main_04_04 L35) 지휘관의 손등에서 피가 난 직후 토커티브가 행운이라 말하며 생포로 선회한 정황과, 지휘관의 피가 언체인드임(main_35_02 L101-109) 및 니힐리스타의 언체인드 탐색 지시(goddess_fall_23 L27)를 결합하면 설명된다.
- Neon record_whole:NOT_A_REVEAL — main_04_04 L48~50: 토커티브: [조금 가지고 놀다 죽이려 했는데, 이런 행운이라니.] / 네온: 마, 말하고 있는데요? / 아니스: 아니, 랩쳐잖아!
- Neon record_whole:NOT_A_REVEAL — goddess_fall_23 L26~28: 미러: 아, 딱 한 번 골치 아팠던 적이 있었는데. / 미러: 니힐리스타가 토커티브한테 언체인드를 찾으라고 시켰었거든요. / 미러: 그거 수습한다고 머리를 좀 굴렸죠.

### D1__081__003 (A3_0088)

- 원 rationale: 상태: 전투 중 급박한 상황을 계기로 스노우 화이트가 릴리바이스를 언니라고 부르기 시작하고 릴리바이스도 드디어 불러주었다며 기쁘게 받아들여 호칭 관계가 성립한다 / 선후·근거: snowwhite_young_04 회상 장면에서 호칭 사용과 상호 수용이 확인되나 작중 시점을 특정할 수 없어 독립 기록으로 둔다
- Neon temporal_anchor:ANCHOR_INVALID — snowwhite_young_04 L48~48: 스노우 화이트: 언니!! 뒤-!!
- Neon temporal_anchor:ANCHOR_INVALID — snowwhite_young_04 L106~106: 릴리바이스: 아까 전투할 때부터 나한테 언니라고 불러준 거.
- Neon temporal_anchor:ANCHOR_INVALID — snowwhite_young_04 L112~112: 스노우 화이트: 그런데 이제 정말 언니의 손에 무기가 필요하지 않는다는 걸 알게 됐으니까···.
- Neon anchor:ANCHOR_INVALID — snowwhite_young_04 L47~48: 릴리바이스의 뒤로 랩쳐가 기습해왔다. / 스노우 화이트: 언니!! 뒤-!!
- Neon anchor:ANCHOR_INVALID — snowwhite_young_04 L106~108: 릴리바이스: 아까 전투할 때부터 나한테 언니라고 불러준 거. / 스노우 화이트: !!! / 릴리바이스: 드디어 불러줬네.

### D1__039__045 (A3_0090)

- 원 rationale: 상태: 이그조틱 리더로 부임한 자리에서 E.H.는 이미 일은 일어났고 각자 대가를 치르고 있으니 원한이나 복수하려는 마음은 없다고 밝히며 잘 부탁한다는 자칼에게 나도 잘 부탁한다고 답한다 / 선후·근거: enter_heaven_03 L95-L97, L103-L104 회상에서 확인되는 E.H.의 원한 없음·우호 진술이다
- Neon temporal_anchor:ANCHOR_INVALID — enter_heaven_03 L75~77: 바이퍼: 나도 그렇게 생각해서 처음 E.H.가 리더로 온 자리에서 대놓고 물어봤거든? / 바이퍼: 그랬더니···. / 바이퍼: 놀랍네~ 그 E.H.가 이그조틱의 리더로 오다니.
- Neon temporal_anchor:ANCHOR_INVALID — enter_heaven_03 L103~105: 자칼: 헤헤, 헤헤헤! 잘 부탁해 대장!! / E.H.: 나도 잘 부탁할게. / 바이퍼: 그렇게 말하는 거 있지?

### D1__093__008 (A3_0092)

- 원 rationale: 상태: 사쿠라가 지휘관을 자신의 지아비이자 누구보다 가치 있고 상냥한 분이라 평가하며 언더월드 퀸과 가장 깊게 얽힌 사람으로 신뢰한다 / 선후·근거: cherry_blossom_04·07·09에서 사쿠라의 호평과 신뢰가 처음부터 거듭 드러난다
- Neon supporting_evidence:QUOTE_CONTEXT_DISTORTED — cherry_blossom_04 L29~30: 사쿠라: 하지만 이 또한 이 사쿠라의 지아비가 누구보다 가치 있다는 증거. / 사쿠라: 마땅히 이겨내야 할 시련이겠지요.
- Neon supporting_evidence:QUOTE_CONTEXT_DISTORTED — cherry_blossom_04 L49~51: 사쿠라: ···약속하지 않으셨습니까. / 사쿠라: 오늘 하루만큼은 다른 모든 이해관계를 버리고. / 사쿠라: 오직 이 사쿠라의 지아비가 되시기로.

### D1__201__018 (A3_0097)

- 원 rationale: 상태: 루주가 프림 커피와 홍차 두 메뉴를 모두 가져가 맛을 개선한 뒤 드링크 존에서 신메뉴로 제공한다 / 선후·근거: 앞 기록 D1__201__017의 출시 계획 발언 뒤에 두 음료 채택(L145, L161)과 이후 드링크 존 제공 사실(L166-L167)이 이어진다
- Neon progression:FALSE_CHANGE — cafe_08 L24~25: 루주: 이번 달 드링크 존에 신메뉴를 출시해야 해서요. / 루주: 여기 온 김에 아이디어를 얻을 수 있을까 해서, 두 분께 여쭤봤거든요.
- Neon progression:FALSE_CHANGE — cafe_08 L166~167: 이렇게 사쿠라와 프림의 대결은 막을 내렸고. / 이후 드링크 존에서 훌륭한 홍차와 프림 커피를 맛볼 수 있었다.

### D1__150__027 (A3_0116)

- 원 rationale: 상태: 마지막 연기 연습 뒤 민트가 지휘관실에서 짐을 빼면서 두 사람의 동거가 끝났다 / 선후·근거: 앞 기록 D1__150__025의 동거 시작 이후 mint_04에서 동거를 끝내기로 하고 마지막 연기 연습 뒤 짐을 뺀 지 일주일이 넘었다고 밝혀 동거 종료가 확인된다
- Neon temporal_anchor:ANCHOR_INVALID — mint_04 L58~58: [OPTION TEXT="동거는 끝내도 되겠어."]
- Neon temporal_anchor:ANCHOR_INVALID — mint_04 L138~139: 그렇게 우리는 마지막 연기 연습을 시작했다. / 민트가 지휘관실에서 짐을 뺀 지도 벌써 일주일이 넘게 지났다.
- Neon anchor:ANCHOR_INVALID — mint_04 L138~139: 그렇게 우리는 마지막 연기 연습을 시작했다. / 민트가 지휘관실에서 짐을 뺀 지도 벌써 일주일이 넘게 지났다.

### D1__195__006 (A3_0120)

- 원 rationale: 상태: 스카이에게서 지휘관이 해보자고 설득해 줬다는 말을 들은 세피가 지휘관 덕분에 열기구를 띄울 수 있게 됐다고 말한다 / 선후·근거: 바로 앞 장면인 skyontherock_03에서 지휘관이 일단 세피가 원하는 대로 해 주자고 스카이를 설득한 일을 가리킨다
- Neon claimants:WRONG_CLAIMANT — skyontherock_04 L26~26: 스카이: 캡틴이 해보자고 설득해 주셨거든요.
- Neon claimants:WRONG_CLAIMANT — skyontherock_04 L35~35: 세피: 캡틴 덕분에 띄울 수 있게 된 거잖아.

### C1__062__015 (A3_0126)

- 원 rationale: 질문: 오른쪽 길 일대의 수정이 멋대로 자란 것이 아니라 인위적으로 배치된 것처럼 보였던 수단은 무엇인가 / 답: 그레이브는 직접 만든 말뚝으로 고압축 에너지를 강제 주입해 원하는 위치의 수정을 인위적으로 확장시켜 신데렐라를 숨기고 있었다(관짝이_01 L238-L245) / 근거: 오른쪽 길 끝 은신처의 주인인 그레이브가 원하는 위치에 수정을 인위적으로 확장시키는 말뚝 장치를 만들어 사용했음을 밝힌다.
- Neon record_whole:NOT_A_REVEAL — main_28_07 L88~91: 리버린: 되게 인위적인 느낌이 나거든요. / 라피: ···인위적인? / 리버린: 예. 지금까지의 길은 수정이 정말 멋대로 자라 있는 길이었다면. / 리버린: 저쪽은 그렇게 보이게끔 [애쓴] 느낌이 들어요.
- Neon record_whole:NOT_A_REVEAL — 관짝이_01 L241~243: 그레이브: 그 방식으로 신데렐라 놓고 주변의 수정에 에너지 넣었다. / 그레이브: 그럼 수정이 확장해서 신데렐라 삼킨다. / 그레이브: 그렇게 수정 안에 숨겼다.

### D1__148__016 (A3_0129)

- 원 rationale: 상태: 프리시아가 한슨도 자기 마음대로 움직이지 못하는 머스탱의 꼭두각시일 뿐이며 자신이 의지하는 게 알려지면 머스탱이 잡고 흔들 것이라며 거절하고 머스탱에게서 벗어날 수 있는지 묻는다 / 선후·근거: 같은 장면 앞 기록 D1__148__015의 제안을 바로 거절한다
- Neon relation_type:WRONG_RELATION_TYPE — pretty_star_09 L60~60: 한슨: ···나는, 안 돼?
- Neon relation_type:WRONG_RELATION_TYPE — pretty_star_09 L62~66: 프리시아: 응. 안 돼. / 프리시아: 너도 그냥 머스탱의 꼭두각시일 뿐이잖아. 네 맘대로 움직이지도 못하는. / 프리시아: 내가 널 의지하는 게 알려지면, 머스탱은 널 잡고 흔들 거야. / 프리시아: 너, 그거 이길 수 있어? / 프리시아: 머스탱한테서 벗어날 수 있어?

### D1__148__074 (A3_0132)

- 원 rationale: 상태: 모두에게 즐거움만 주는 엔터테인먼트를 해보라는 머스탱에게 한슨이 해내고 난 후 머스탱의 무덤에 침을 뱉겠다고 적개심을 밝힌다 / 선후·근거: 병실 대화 초입인 앞 기록 D1__148__070 뒤에 이어지는 star_anis_23 회상에서 끝까지 적개심을 드러낸다
- Neon temporal_anchor:ANCHOR_INVALID — star_anis_22 L29~30: 현재. T.T. STAR 공연까지 2시간 전. / 테트라 라인 임원진용 병원.
- Neon temporal_anchor:ANCHOR_INVALID — star_anis_23 L116~118: 머스탱: 네가 말한, 모두에게 즐거움만 주는 엔터테인먼트라는 거! 해봐라! / 한슨: 할 겁니다. / 한슨: 해내고 난 후. 당신의 무덤에 침을 뱉을 겁니다.
- Neon anchor:ANCHOR_INVALID — star_anis_23 L35~35: 머스탱: 네가 손에 든 그걸 없애면 나는 죽는다.
- Neon anchor:ANCHOR_INVALID — star_anis_23 L159~160: 머스탱: World를 떠난 한슨에게 두 분에 대한 Story는 모두 전해 들었습니Da. / 머스탱: 그리고, 그 Deal 내용도 말이Jyo.

### D1__176__022 (A3_0135)

- 원 rationale: 상태: 아니스가 앱솔루트와 포비스트가 아직 서로 화해하지 않은 상태라고 우려를 표한다 / 선후·근거: chapter_50_01 L283, L291, L294에서 현재까지 화해가 이뤄지지 않았음을 지적한다
- Neon record_whole:SAME_STATE_SPLIT — chapter_50_01 L283~283: 은화: ···앱솔루트는 여기서 내린다.
- Neon record_whole:SAME_STATE_SPLIT — chapter_50_01 L291~291: 은화: 우리가 포비스트와 합류해 리버렐리오를 친다.
- Neon record_whole:SAME_STATE_SPLIT — chapter_50_01 L294~294: 아니스: ···괜찮겠어? 너희 걔들이랑 싸우기만 했지 아직 화해 안 했잖아.

### B1__event_lost_relics__white_memory__part_002__001 (A3_0139)

- 원 rationale: 장면 지문에서 홍련이 검을 크게 휘두른 직후 '두 사람'이 말없이 침묵("··· ···.")하는 것으로 서술되어 두 침묵 목소리 중 홍련에 해당하는 첫 목소리는 홍련으로 연결된다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — white_memory_09 L2~3: 하지만··· 홍련이 검을 크게 휘두르자 / 강은 피로 물들고, 물고기들은 산산조각이 났다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — white_memory_09 L8~8: 두 사람은 말없이 그 참혹한 광경을 바라보다 묵묵히 초소로 돌아갔다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — white_memory_09 L10~10: 힌트: 때로는 동료의 칼보다 성실하게 돌을 뒤지는 쪽이 나을 수도 있다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — white_memory_page_1001220 L12~12: 홍련은 강물 앞에서 제대로 자세를 잡고, 스노우 화이트는 물고기를 잔뜩 잡아갈 수 있다는 희망에 차 눈을 빛냈다.

### DR1__023__018 (A3_0143)

- 원 rationale: 상태: 닥터 마리아가 마리안을 일으켜 세우며 자신의 사람 같지 않은 욕심으로 마리안을 전투용으로 만들어 죽음으로 몰아넣고 수많은 삶을 망쳤다며 후회하고, maria-n_23과 떠나는 마리안을 배웅하는 maria-n_25에서 거듭 미안하다고 사과한다 / 선후·근거: 같은 장면의 앞 기록 DR1__023__017 직후 후회와 사과로 이어지고 maria-n_25에서도 같은 사과를 되풀이한다
- Neon record_whole:SAME_STATE_SPLIT — maria-n_23 L157~160: 닥터 마리아: 너는··· 단 한번도 물체였던 적이 없었지. / 닥터 마리아: 너는 언제나 사람이었지. / 닥터 마리아: 운명을 개척해나가려는 / 닥터 마리아: 나보다 나은 사람이었지.
- Neon record_whole:SAME_STATE_SPLIT — maria-n_23 L163~164: 닥터 마리아: 너라는 [사람]을 그렇게나. / 닥터 마리아: 아무렇지도 않게 죽음으로 몰아넣었어.
- Neon record_whole:SAME_STATE_SPLIT — maria-n_23 L177~177: 닥터 마리아: 미안해. 마리안.
- Neon record_whole:SAME_STATE_SPLIT — maria-n_25 L40~40: 닥터 마리아: ···미안해. 마리안.

### C1__031__001 (A3_0151)

- 원 rationale: 질문: 반쯤 불타버린 쪽지에서 발견해도 아는 척하지 않겠다고 한 파란 장미는 누구와 얽힌 어떤 꽃인가 / 답: 7호가 꽃밭에 갔던 기념품이라며 마리아-n에게 건넸던 푸른색 장미다(maria-n_13 L141-L149) / 근거: 쪽지의 가위바위보·파란 장미 항목이 7호와 마리안의 행적과 겹치며, 7호가 마리아-n에게 푸른색 장미 한 송이를 건네는 장면이 확인된다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — 하지 말아야 할 일_00 L4~4: 3. 파란 장미를 발견해도 아는 척하지 않기.
- Neon record_whole:CLUE_TO_CLUE_ONLY — maria-n_13 L142~142: 푸른색 장미 한송이를 마리아-n에게 건넨다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — maria-n_13 L145~145: 기념품. 꽃밭에 갔으니 꽃 한송이 정도는 챙겨와야지.

### D1__181__033 (A3_0152)

- 원 rationale: 상태: 엑시아가 자신과 트로니를 아직 우리 앞에 클리어해야 할 레이드가 남아 있는 파티장과 파티원 관계라고 말한다 / 선후·근거: d.ark_hero_09에서 엑시아가 레이드 파티 동료임을 밝힌다
- Neon record_whole:SAME_STATE_SPLIT — d.ark_hero_09 L173~173: 엑시아: 일레그랑 트로니- 데리러 가요-
- Neon record_whole:SAME_STATE_SPLIT — d.ark_hero_09 L185~189: 엑시아: 나 또한- 파티장으로서- / 엑시아: 레이드에 불참한 파티원을 잡으러 가는 것뿐입니다- / 엑시아: 아직 우리 앞엔- 클리어해야 할 레이드가 남아 있으니까요- / 엑시아: 그러니- 안내해 드리겠습니다- / 엑시아: 일레그랑 트로니에게 말입니다-

### D1__095__023 (A3_0154)

- 원 rationale: 상태: 777 스쿼드의 누아르가 앞으로 점장님(지휘관)과 함께 일한다고 들었다며 잘 부탁한다고 인사한다 / 선후·근거: 지휘관이 블랑을 아는지조차 묻는 첫 연락(blabla_noir_001)이므로 두 사람의 협력 관계가 확인되는 처음 상태다
- Neon record_whole:SAME_STATE_SPLIT — blabla_noir_001 L13~13: 앞으로 점장님과 함께 일한다고 들었어요
- Neon record_whole:SAME_STATE_SPLIT — blabla_noir_001 L16~16: 잘 부탁드립니다ㅎㅎ
- Neon record_whole:SAME_STATE_SPLIT — blabla_noir_001 L19~19: 나도 잘 부탁해
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_noir_001 L108~108: 혹시 블랑이 누구인지 알고 계시나요?

### D1__192__025 (A3_0165)

- 원 rationale: 상태: 스카웃 제의를 왜 거절했냐는 지엔의 물음에 맥스웰이 아래에 있는 M.M.R.과는 하는 일이 다르고 아래보다 위에 있는 게 더 좋아서 거절했다고 답한다 / 선후·근거: 앞 기록 D1__192__024의 제의에 대한 과거 거절임을 project_matis_11 L91-L96에서 말하나 두 과거 일의 성립 시점 anchor가 없어 unknown으로 둔다
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — project_matis_11 L91~96: 지엔: 스카웃 제의는 왜 거절했어요? / 지엔: 섭섭하게~ / 맥스웰: 난 아래보다는 위에 있는 게 더 좋아서. / 지엔: 에이~ 여나 거나 다 똑같은 지하지 뭐. / 맥스웰: 그래도, 하는 일은 다르잖아? / 맥스웰: 괜히 M.M.R.이 아래에 있는 건 아닐 테니까.

### C1__064__038 (A3_0174)

- 원 rationale: 질문: 니케가 극도로 겁을 먹는 배후 상대는 시프티의 추측처럼 실제로 군 관계자 등 중앙 권력과 연관된 인물인가 / 답: 군 관계자 개인이 아니라 에닉에게서 분리된 A.I.이며, 중앙 정부 및 저지스의 핵심 인물이 실존 인간처럼 위장해 저지스에 가입시키고 식스오라 이름 붙인 존재다(main_44_11 L67-71) / 근거: main_29_19에서 군 관계자로 추측된 배후 인물 식스오(main_30_02)의 실제 정체와 중앙 정부·저지스 소속 위장 내막을 main_44_11에서 에닉이 밝힌다.
- Neon record_whole:NOT_A_REVEAL — main_29_19 L111~112: 시프티: 니케가 저렇게까지 겁을 먹는 경우는. / 시프티: 상대가 군 관계자일 가능성이 높아요.
- Neon record_whole:NOT_A_REVEAL — main_44_11 L67~70: 에닉: 중앙 정부 및 저지스는 새로 만들어진 A.I.를 마다할 이유가 없었습니다. / 에닉: 그들 입장에서는 아무런 수고를 들이지 않았는데 고성능 A.I.가 생겨난 셈이니까요. / 에닉: 저지스의 핵심 인물은 A.I.를 실존하는 인간인 것 처럼 위장한 후, 저지스에 가입시켰습니다. / 에닉: 그때 식스오라는 이름이 붙여졌습니다.
- Neon record_whole:NOT_A_REVEAL — main_44_11 L81~82: 에닉: 제어가 불가능하다고 판단한 중앙 정부 및 저지스는 식스오의 폐기를 원했으나. / 에닉: 해당 사실을 눈치챈 식스오는 아우터 림 어딘가에 모든 데이터를 옮긴 상태였습니다.

### D1__076__007 (A3_0177)

- 원 rationale: 상태: E.H.가 행복했다며 바이퍼, 자칼과 함께 지휘관도 운 좋게 만난 좋은 동료로 여긴다고 말한다 / 선후·근거: eh_04 앞부분(L112-L115)에서 현재의 동료 인식을 말로 밝힌다
- Neon record_whole:SAME_STATE_SPLIT — eh_04 L112~115: E.H.: 표현이 서툴러서 말은 잘 못했지만··· 행복했어. / E.H.: 운이 좋게 좋은 동료들을 만난 거 같아. / E.H.: 바이퍼랑 자칼 그리고··· / E.H.: 너도.
- Neon record_whole:SAME_STATE_SPLIT — eh_04 L139~140: E.H.가 손을 내밀었다. / E.H.: 앞으로도 잘 부탁할게, 지휘관.
- Neon record_whole:SAME_STATE_SPLIT — eh_04 L145~145: 나는 그날이 올 때까지 E.H.와 함께 걸어가기로 했다.

### D1__173__037 (A3_0179)

- 원 rationale: 상태: 스톨 3세(네온)가 아우터 림에서 자신의 노란색 선 안 집이 있는 구역을 빅 마담 조직이 관리하며 돈을 받고 감독·보호한다고 설명한다 / 선후·근거: main_43_03 L20-32에서 현재 구역 관리 상태를 말한다

### C1__062__014 (A3_0183)

- 원 rationale: 질문: 사람들이 본능적으로 피하게 위장된 오른쪽 길 끝에는 무엇이 왜 숨겨져 있었는가 / 답: 그레이브가 크게 다친 신데렐라를 베히모스에게 들키지 않고 치료하기 위해 지상 곳곳에서 의료용 기계를 몰래 모아 꾸려 놓은 비밀 치료 장소가 있었다(관짝이_00 L179-L224) / 근거: 오른쪽 길 끝 철문 너머 공간(main_28_11)을 아니스가 다시 보고 알아본 뒤 그레이브가 베히모스 몰래 신데렐라를 치료하던 은신처였다고 밝힌다.
- Neon record_whole:NOT_A_REVEAL — main_28_07 L91~91: 리버린: 저쪽은 그렇게 보이게끔 [애쓴] 느낌이 들어요.
- Neon record_whole:NOT_A_REVEAL — main_28_07 L96~96: 리버린: 본능적으로 피하게 만들어놨어요. 길을.
- Neon record_whole:NOT_A_REVEAL — 관짝이_00 L217~219: 라피: 의료 기기들은 여기에 원래 있던 거야? / 그레이브: 아니. / 그레이브: 내가 가져왔다.
- Neon record_whole:NOT_A_REVEAL — 관짝이_00 L223~224: 그레이브: 적합한 물건이 있으면 이곳에 몰래 가져다 놓았다. / 그레이브: 베히모스 알아차리지 못하게 신중히 가져와야 했다.

### D1__032__043 (A3_0187)

- 원 rationale: 상태: 요한이 자신들이 돌아갈 귀환 거점으로 에덴을 말한다 / 선후·근거: main_19_04(연표 440) L123-L124에서 에덴을 귀환 기지로 언급한다
- Neon relation_type:WRONG_RELATION_TYPE — main_19_04 L123~124: 요한: 우리는 에덴으로 돌아간다. / 이사벨: 네, 지휘관.

### C1__288__021 (A3_0190)

- 원 rationale: 질문: 신은 왜 길티에게 꽉 안길 것 같다며 직접 만나는 것을 피하는가 / 답: 길티는 제어하기 힘든 괴력 때문에 함께 지내던 니케들을 만지는 것만으로도 고장 내 버렸기 때문이다(guilty_00 L146-L150) / 근거: 길티와 같은 갱생관에 수감된 신이 길티의 신체 접촉을 피하는 이유를 길티의 독방 수감 경위가 설명한다. 이 공개는 길티가 니케들을 만지기만 해도 고장 냈다는 과거라 포옹 상황은 추론해야 하므로 가능성이다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — blabla_realkindness_001 L129~129: 그럼 너한테 꽈악~ 안길 거 같단 말야~
- Neon record_whole:CLUE_TO_CLUE_ONLY — guilty_00 L146~149: 길티: 같이 있던 애들이 내 힘을 감당할 수 있다길래···. / 길티: 조금 신이 나서··· 진짜 날 감당할 수 있는지 확인해 봤는데···. / 길티: 고장 나버려서···. / 길티: 난 그냥 내가 만질 수 있다니까 만졌을 뿐인데에···.

### DR1__013__033 (A3_0198)

- 원 rationale: 상태: 라푼젤이 도로시가 만들어낸 피나는 도로시가 옆에 두면 즐겁고 행복한 존재라 그 역할에 충실할 것이라고 말한다 / 선후·근거: over_zone_21(연표 70)의 제3자 라푼젤 평가로 사슬 밖에 둔다
- Neon record_whole:SAME_STATE_SPLIT — over_zone_21 L22~24: 라푼젤: 도로시가 만들어낸 존재인 만큼, 도로시의 상식 안에서만 [행동]하겠죠. / 라푼젤: 피나는 도로시의 친구예요. 옆에 두면 즐겁고 행복한 존재죠. / 라푼젤: 그 역할에 충실할 테니 자아를 잡아먹을 일은 일어나지 않을 거예요.

### D1__033__060 (A3_0200)

- 원 rationale: 상태: 세실이 과거 이식했던 요한의 기계 몸에 대한 현재 점검을 마치고 잠들어 있던 요한을 깨운다 / 선후·근거: 연표 번호가 없는 유실물 기록(goddess_fall_mini_09)의 장면 현재 시점에 세실이 요한의 신체 점검을 맡아 수행하는 관계가 확인되나 다른 기록과 선후를 정할 수 없어 독립 기록으로 둔다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — goddess_fall_mini_09 L61~61: 세실: 점검 끝났어요.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — goddess_fall_mini_09 L68~69: 세실: 웬일로 당신이 잠을 자는 걸 다 보네요. / 세실: 처음 이 바디를 이식했을 때를 제외하고 처음 보는 것 같아요.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — goddess_fall_mini_09 L8~10: 세실: 당신의 몸은 니케의 것과는 달라요. / 세실: 언제 무슨 일이 일어날지 모른다고요. / 세실: 랩쳐와 싸우는 도중 못 움직여보고 싶으신가요?
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — goddess_fall_mini_09 L74~75: 요한: 네가 아니었다면 아마 난 그 자리에서 그대로 죽었겠지. / 세실: 뭐, 당신에겐 빚이 있으니까요.

### C1__071__011 (A3_0201)

- 원 rationale: 질문: 지상의 다크 매터는 무엇에 의해 만들어져 늘어나는가 / 답: 과거 지상에 떨어진 퀸의 피 한 방울을 깊은 것들이 증식시킨 뒤 방치했고, 그 피에 남은 증식 본능 때문에 현재까지 스스로 계속 증식하고 있다(main_41_03 L227-L231) / 근거: 라피가 검은 바다의 다크 매터 생성 요인을 추론한 데 대해, 뒤 장에서 리버렐리오가 지상 다크 매터(퀸의 피)의 자가 증식 기원을 설명하나 검은 바다 지역을 직접 지칭하지는 않으므로 간접 연결이다.

### D1__176__011 (A3_0208)

- 원 rationale: 상태: 베히모스는 방주가 유쾌한 기억을 준 적이 없어 더 가면 방주를 지키기 위해 싸운다는 기분이 들 것 같다며 자신들이 가는 것은 여기까지라고 방주 수호에 선을 긋는다 / 선후·근거: chapter_49_05 L60, L62-L63에서 현재 방주 쪽으로 더 나아가지 않겠다는 입장을 밝힌다

### B1__event_lost_relics__fading_affection__part_002__020 (A3_0210)

- 원 rationale: 작성자 마리안과 걷던 중 배에서 소리가 나자 '미안···!'이라 사과하는 동행자 지휘관의 목소리로 L2~L7 및 직후 식사 장면(2232)이 화자를 지휘관으로 가리키며, fading_affection_2117·maria-n_26에서 이 지휘관(7호)이 char_지휘관임이 확인된다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fading_affection_2231 L2~2: 지휘관과 마리안은 빠르게 걷고 또 걸었다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fading_affection_2117 L7~7: [REDACT]지휘관[/REDACT]이 [REDACT]7호[/REDACT]가 아니 [REDACT]지휘관[/REDACT]이 아니 [REDACT]7호[/REDACT]가 남자가 마리안을 불렀지만, 뒤돌아보지 않는다.

### DR1__004__020 (A3_0211)

- 원 rationale: 상태: 에닉이 슈엔을 니케로 만들고 CEO 직위를 박탈해 특수별동대 카운터스의 휘하에 배치한다는 판결을 선고한다 / 선후·근거: main_24_20(연표 490)에서 권한자의 판결 선고로 카운터스→슈엔 휘하 배치 결정이 성립한다
- Neon epistemic_status:DECLARATION_AS_ESTABLISHED — main_24_20 L23~23: 에닉: 미실리스 인더스트리의 CEO 슈엔을 니케로 만든다.
- Neon epistemic_status:DECLARATION_AS_ESTABLISHED — main_24_20 L26~28: 에닉: 니케가 된 슈엔은 미실리스 인더스트리의 CEO 직위를 박탈. / 에닉: 특수별동대 카운터스의 휘하에 배치된다. / 에닉: 이상입니다.
- Neon epistemic_status:DECLARATION_AS_ESTABLISHED — main_24_20 L30~30: 슈엔: ···뭐라고?

### C1__022__002 (A3_0226)

- 원 rationale: 질문: 사라가 읽고 꼭 만나 뵙고 싶었는데 결국 만나지 못하게 되었다며 눈물 흘린 계약자님의 편지에는 무슨 내용이 적혀 있었나 / 답: 수십 년간 재단과의 약속을 성실히 지켜준 것에 감사하며, 자신도 누군가와의 약속을 지키고 있어 직접 만나 이야기해 주지 못해 미안하다는 내용(good_world_10 L155-L162) / 근거: 같은 재단 계약 종료 대상자인 레오에게 남긴 후원자의 세 번째 편지를 백학이 대독하며 편지 본문이 공개된다.

### D1__143__039 (A3_0234)

- 원 rationale: 상태: 디젤이 누나가 되면 이런 건 못 한다며 지휘관에게 다가와 입을 맞춘다 / 선후·근거: 같은 장면 diesel_04에서 호감 대사 직후 실제 입맞춤 행동으로 이어졌으므로 changes_from과 script로 잇는다
- Neon progression:FALSE_CHANGE — diesel_04 L80~82: 디젤: 누나가 되면···. / 디젤: 이런 건 못하니까? / 디젤이 다가와 입 맞췄다.
- Neon progression:FALSE_CHANGE — diesel_04 L87~87: 디젤: 여기까지 함께 와줘서 고마워요, 지휘관.

### D1__181__031 (A3_0236)

- 원 rationale: 상태: 엑시아가 자신과 일레그를 아직 우리 앞에 클리어해야 할 레이드가 남아 있는 파티장과 파티원 관계라고 말한다 / 선후·근거: d.ark_hero_09에서 엑시아가 레이드 파티 동료임을 밝힌다
- Neon record_whole:SAME_STATE_SPLIT — d.ark_hero_09 L173~173: 엑시아: 일레그랑 트로니- 데리러 가요-
- Neon record_whole:SAME_STATE_SPLIT — d.ark_hero_09 L185~189: 엑시아: 나 또한- 파티장으로서- / 엑시아: 레이드에 불참한 파티원을 잡으러 가는 것뿐입니다- / 엑시아: 아직 우리 앞엔- 클리어해야 할 레이드가 남아 있으니까요- / 엑시아: 그러니- 안내해 드리겠습니다- / 엑시아: 일레그랑 트로니에게 말입니다-

### C1__189__017 (A3_0240)

- 원 rationale: 질문: 메이드이자 요원인 에이드가 왜 비밀 작전을 할 때 바니걸 복장을 입는 습관이 생겼는가 / 답: 지휘관과의 훈련을 통해 복장(메이드 복장·바니걸 복장)에 따라 메이드로서의 모습과 특수요원으로서의 모습을 분리해 전환하게 되었기 때문(ade_agentbunny_03 L212-214) / 근거: 에이드 개인 에피소드(01~03화)에서 바니걸 복장을 특수요원 정체성의 스위치로 삼는 훈련에 성공한 결과, 비밀 작전 수행 시 바니걸 복장을 입는 습관으로 이어진다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — persona_on_frontline_19 L368~368: 에이드: 비밀 작전을 할 때는 이렇게 입는 게··· 습관이 되어 버려서···.
- Neon record_whole:CLUE_TO_CLUE_ONLY — persona_on_frontline_19 L370~370: 에이드: 네에··· 가끔 요원 일도 하고 있거든요···.
- Neon record_whole:CLUE_TO_CLUE_ONLY — ade_agentbunny_03 L212~214: 그리고 훈련이 끝난 후, / 에이드는 복장에 따라 메이드로서의 모습과 특수 요원으로서의 모습. / 두 가지 정체성을 분리하는 것을 성공적으로 해냈다.

### C1__188__020 (A3_0242)

- 원 rationale: 질문: 두 괴도를 덮쳤다가 페르소나 공격에 스러진 '검은 무언가'는 어떤 존재인가 / 답: D-WAVE의 영향으로 기존 섀도와 달라진 괴물로, 일행이 'D-섀도'라 명명한 존재다(persona_on_frontline_10 L80-L86) / 근거: 08화에서 모나 일행과 교전한 그림자 괴물이 기존 섀도와 다르다는 논의를 거쳐(09화 L161-L164, 10화 L44), 퀀시와 모나가 D-WAVE로 변질된 존재로 보고 'D-섀도'라 구분해 부르기로 한다.
- Neon record_whole:NOT_A_REVEAL — persona_on_frontline_10 L80~80: 퀀시: 그, D-WAVE 때문에 알던 거랑 달라진 걸수도 있지 않아?
- Neon record_whole:NOT_A_REVEAL — persona_on_frontline_10 L85~86: 퀀시: 그럼 일단 차별화해서 [D-섀도]는 어때? / 모나: 그렇군. 우리가 알고 있는 섀도와 다르다면, 구분해서 부르는 편이 좋겠어.

### D1__152__074 (A3_0244)

- 원 rationale: 상태: 엔메가 슈엔이 갈망하는 애정을 평생 갖지 못하게 하겠다며 맥스웰에게 침을 쏴 기절시켜 슈엔의 취임식에 참석하지 못하게 막는다 / 선후·근거: 같은 장면 앞 기록 D1__152__073의 선언 직후 맥스웰을 기절시켜 슈엔을 고립시키는 실행으로 이어진다
- Neon progression:FALSE_CHANGE — project_matis_08 L119~119: 엔메: 평생 주지 않는 수밖에.
- Neon progression:FALSE_CHANGE — project_matis_08 L175~176: 엔메: 말했잖아? 그 애가 굶주리는 게 애정이라면. / 엔메: 그것을 평생 갖지 못하게 할 거라고.

### D1__174__045 (A3_0245)

- 원 rationale: 상태: 엘리시온의 니케를 두고 미실리스 니케라고 주장하는 슈엔에게 잉그리드가 멋대로 도둑질해서 만든 주제에 말이 많다고 비난한다 / 선후·근거: main_45_10 회의에서 과거 니케 탈취·제작을 두고 잉그리드가 제기한 비난이며 슈엔 본인이 행한 성립 장면은 없어 standalone으로 둔다
- Neon subject:WRONG_SUBJECT — main_45_10 L21~22: 슈엔: 너야말로 무슨 소리야. 미실리스 니케잖아. / 잉그리드: 멋대로 도둑질해서 만든 주제에 말이 많군.
- Neon subject:WRONG_SUBJECT — main_45_10 L24~26: 잉그리드: 네가 했나? / 슈엔: ···뭐? / 잉그리드: 누가 들으면 네가 만든 바디인 줄 알겠군.
- Neon subject:WRONG_SUBJECT — main_45_10 L29~29: 잉그리드: 형만 한 아우 없다는 속담이 갑자기 생각났을 뿐이다.

### D1__118__026 (A3_0260)

- 원 rationale: 상태: 마리안을 찾으러 동행하고 싶어 하는 킬로 등의 마음을 들은 크라운이 함께 가자고 결정하고 킬로도 출발 대비에 나선다 / 선후·근거: goddess_fall_05 회상 장면에서 동행 결정이 이뤄지며 성립 시점 특정 없이 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — goddess_fall_05 L62~65: T.A.L.O.S.: 차임과 킬로는 지금 마리안의 안부가 걱정되어 동행하고 싶지만 속도가 느려질 것을 염려해 말을 아끼고 있는 것이라 판단됩니다. / T.A.L.O.S.: 저도 마찬가지입니다. / 크라운: ···저는 좋은 신하들을 뒀군요. 새삼 느낍니다. / 크라운: 함께 가죠.
- Neon record_whole:SAME_STATE_SPLIT — last_kingdom_22 L86~91: 킬로: 그래도··· 그래도. / 킬로: 여러분을 두고 갈 순 없을 것 같아요. / 마리안: ···킬로. / 킬로: 제, 제가 얼마나 도움이 될진 모르겠지만. / 킬로: 하, 할 수 있는 데까진 해볼게요. / 크라운: 좋습니다. 원하는 대답을 해줘서 더 좋군요.

### D1__196__010 (A3_0268)

- 원 rationale: 상태: 세이렌과 친구가 되기 전 그 당시에 모리는 잘 안 되는 자신이 밉고 세상에 내 편이 아무도 없다고 느껴 카운터스 애들이 보여줬던 호의를 온전히 받지 못했다고 말한다 / 선후·근거: gingerbreadhouse_07 L30-L31·L43-L45에서 세이렌과 친구가 되기 전 그 당시의 불신·거리감을 밝힌다
- Neon relation_type:WRONG_RELATION_TYPE — gingerbreadhouse_07 L43~45: 모리: 그 당시에 나는, 늘 잘 안 되는 내 자신이 너무 밉고. / 모리: 세상에 내 편이 아무도 없다고 느껴서, / 모리: 평가자님이랑 카운터스 애들이 보여줬던 호의도 온전히 받지 못했거든.

### C1__270__014 (A3_0273)

- 원 rationale: 질문: 블랙스미스의 촉수 공격을 받는 선택이 왜 마리안의 침식도를 50% 급상승시키는가 / 답: 블랙스미스의 촉수에 닿으면 눈이 붉게 물드는 침식에 걸리기 때문이다(fading_affection_7101 L16-L18) / 근거: 같은 이야기의 앞선 404 ERROR 엔딩에서 블랙스미스의 촉수에 찔린 뒤 눈이 붉어지는 침식이 일어나며 촉수를 조심하라는 힌트가 제시된다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — fading_affection_2245 L11~11: [OPTION TEXT="촉수를 향해 총을 난사한다." VALUE="option_224502"]
- Neon record_whole:CLUE_TO_CLUE_ONLY — fading_affection_2245 L12~12: 침식도 +50%
- Neon record_whole:CLUE_TO_CLUE_ONLY — fading_affection_7101 L16~16: 멍하니 허공을 바라보는 마리아의 눈은 어느새 붉게 물들어 있었다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — fading_affection_7101 L18~18: 힌트: 블랙스미스의 촉수를 조심해라.

### D1__118__034 (A3_0276)

- 원 rationale: 상태: T.A.L.O.S.가 킬로가 마리안의 안부를 걱정해 찾는 길에 동행하고 싶어 하면서도 속도가 느려질까 말을 아끼고 있다고 판단한다 / 선후·근거: goddess_fall_05 회상 장면에서 T.A.L.O.S.가 전하는 제3자 판단으로 독립 기록으로 둔다
- Neon temporal_anchor:ANCHOR_INVALID — goddess_fall_05 L2~2: 며칠 전, 크라운 왕국.
- Neon temporal_anchor:ANCHOR_INVALID — goddess_fall_05 L62~62: T.A.L.O.S.: 차임과 킬로는 지금 마리안의 안부가 걱정되어 동행하고 싶지만 속도가 느려질 것을 염려해 말을 아끼고 있는 것이라 판단됩니다.

### C1__059__008 (A3_0278)

- 원 rationale: 질문: 도로시는 왜 방주의 음식을 싫다며 일절 먹지 않는가 / 답: 인류와 방주를 위해 모든 것을 다해 싸웠으나 방주에게 배신당한 원한 때문(main_26_11 L43-L48) / 근거: 앞 장면에서 단순히 싫다며 감췄던 방주 혐오의 내막이 뒤 장면에서 방주의 배신에 대한 분노 고백으로 드러난다.
- Neon record_whole:NOT_A_REVEAL — main_25_12 L25~27: 도로시: 아뇨. 저는 방주의 음식을 먹지 않아요. / 아니스: 왜? / 도로시: 싫으니까요.
- Neon record_whole:NOT_A_REVEAL — main_25_12 L33~33: 도로시: 퍼펙트만은 절대 사양이에요.
- Neon record_whole:NOT_A_REVEAL — main_26_11 L43~48: 도로시: 인류에게, 방주에게 배신당했어요. / 도로시: 그렇게 악착같이, 모든 걸 다해 싸웠는데···. / 도로시: 아무렇지도 않게 배신당했어요. / 도로시: 빛났던 긍지도, 사명도 모두 사라졌어요. / 도로시: 그래서···! / 도로시: 그래서 빼앗고, 파멸시키려고 했어요!

### D1__046__029 (A3_0282)

- 원 rationale: 상태: 라푼젤은 도로시가 과거 레드 후드와 사이가 좋았다고는 할 수 없었다고 말한다 / 선후·근거: red_ash_14에서 제3자인 라푼젤이 레드 후드가 떠나기 전 두 사람의 과거 사이를 평가한 주장으로 독립 기록으로 둔다

### DR1__008__048 (A3_0287)

- 원 rationale: 상태: 정사 공통 경로에서 지휘관이 랩칠리언을 친구라 부르며 친구가 곤란하면 돕는 것이 당연하다고 말한다 / 선후·근거: chapter_50_21(연표 970)에서 지휘관이 직접 쌍방 친구 관계를 말하며 선택지 갈래 기록(DR1__008__041)과는 잇지 않고 standalone으로 둔다
- Neon claimants:WRONG_CLAIMANT — chapter_50_21 L23~23: 무슨 말이야. 친구가 곤란하면 돕는게 당연하잖아.
- Neon claimants:WRONG_CLAIMANT — chapter_50_21 L26~26: 랩칠리언: 흑, 친구야!

### C1__167__013 (A3_0316)

- 원 rationale: 질문: 방주 입구를 습격한 '검은 헬레틱'의 정체는 무엇인가 / 답: 랩쳐가 새로 투입한 차세대 신병기인 '양산형 헬레틱'(ark_guardian_18 L29-31) / 근거: 방주 입구 습격 이후 V.T.C.를 거쳐 돌아온 지휘관이 갑자기 나타난 이 헬레틱들을 양산형 헬레틱이라 부르며 랩쳐의 신병기로 설명한다.
- Neon record_whole:NOT_A_REVEAL — ark_guardian_13 L29~31: 릴리바이스: ···단독으로 빔 병기를 폭격 규모로 사용. 자가 부상 능력. / 릴리바이스: 니케의 외형. 보조와 회복 담당을 먼저 저격한 전술 이해력. / 릴리바이스: ···헬레틱이네.
- Neon record_whole:NOT_A_REVEAL — ark_guardian_18 L29~31: 지휘관: 이런 시점에 양산형 헬레틱이라는 것들이 갑자기 떡 하니 나타났어. / 지휘관: 결정적이지. 랩쳐 놈들의 신병기가 나타났다는 얘기다. / 지휘관: 차세대 병기라고 봐도 좋을 정도야. 더 많아질 테고.

### D1__145__028 (A3_0320)

- 원 rationale: 상태: 멋대로 총을 꺼내 가서 죄송하다며 총을 건네는 제인에게 치사토가 원래 누구에게도 자기 총을 주지 않지만 이번만 특별히 빌려준 것이라며 용인한다 / 선후·근거: 앞 기록 D1__145__027에서 믿고 싶다고 한 데서 나아가 같은 이야기 26장면에서 총 사용을 특별 대여로 인정·용인한다
- Neon progression:FALSE_CHANGE — LIE CAUSE RECOL_10 L20~21: 슈가: 그날 제인을 만난 게, 진짜 우연은 아닐 수도 있다는 건가? / 치사토: 으음, 하지만 제인을 믿고 싶어.
- Neon progression:FALSE_CHANGE — LIE CAUSE RECOL_26 L189~194: 제인이 천천히 치사토에게 다가가. / 총을 건네주었다. / 제인: ···멋대로 꺼내 가서 죄송해요. / 치사토: 원래 내 총을 누군가에게 주는 짓은 절대 하지 않지만. / 치사토: 이번만 특별히 빌려준 거야. / 제인: 네···.

### D1__029__028 (A3_0335)

- 원 rationale: 상태: 크로우가 바이퍼에게 영리하고 수완도 좋지만 신중함이 지나쳐 즉흥적인 판단대로 움직이지 못한다고 지적하며 충고한다 / 선후·근거: main_16_09(연표 380, L30-L34)에서 리더로서 부하의 행동 방식을 훈계한다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_16_09 L30~34: 크로우: 바이퍼. 너는 이게 문제야. / 크로우: 영리하고. 제법 수완도 좋지만. / 크로우: 신중함이 지나쳐서 즉흥적인 판단대로 움직이질 못하지. / 크로우: 그런 식이면 영영 아웃로들의 가장 숭배받는 우상은 못 될 거다. / 바이퍼: ···충고, 고마워.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_16_09 L3~3: 바이퍼: 대장, 지금 내가 보낸 좌표로 가 봐.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_16_09 L19~20: 크로우: 간만에 쓸모 있는 발견을 했어.  잘 했다, 바이퍼. / 바이퍼: 간만은 아니지~ 대장.

### D1__094__022 (A3_0344)

- 원 rationale: 상태: K가 지휘관이 D와 한다는 연습이 부부 설정 연습임을 떠올리고 말한다 / 선후·근거: 같은 장면 앞 기록 D1__094__021에 바로 이어진다
- Neon record_whole:SAME_STATE_SPLIT — k_01 L144~146: K: 연습? / K: 아아, 그 부부 설정 말이지? / K: 흠. 그러면 뭐 상관없겠네.
- Neon record_whole:SAME_STATE_SPLIT — kill_the_lord_03 L23~24: K: 나는 이번에도 혼자서 움직일 거야. 실종자들 쪽도 조사해 봐야 하니까. / K: 즉 부인 역은 D가 하게 될 거란 거지.
- Neon record_whole:SAME_STATE_SPLIT — reborn_evil_02 L187~188: K: 지금껏 그랬듯 잠입은 너랑 D가 할 거야. / K: 사이비 종교에 빠진 부부로 위장해서 집회에 참여하면 돼.

### D1__002__026 (A3_0347)

- 원 rationale: 상태: 아니스가 검색을 통해 지휘관이 어제 사관학교를 졸업한 완전 생 신입이라고 밝히며, 클론이 성장 후 사관학교를 졸업해 동면한다는 에닉의 설명과 어제 갓 사관학교를 졸업한 인물로 신분이 준비되어 있다는 닥터 마리아의 발언이 함께 확인된다 / 선후·근거: 합류 장면을 그린 maria-n_26과 main_00_04의 동일 진술을 묶고 실제 졸업 장면이 없어 독립으로 둔다

### C1__254__009 (A3_0348)

- 원 rationale: 질문: 나유타가 지휘관에게 앞으로 잘 부탁드린다며 덧붙인 '[어떤] 소인이든'이라는 말은 무엇을 뜻하는가 / 답: 백거경 위에서 지휘관과 동행한 나유타는 황금색 입자로 흩어져 호리병 속 본체로 기억을 전하는 분신이었고, 본체를 비롯한 다른 나유타가 따로 존재함을 뜻한다(main_40_10 L152-L157) / 근거: 백거경 위의 나유타가 '[어떤] 소인이든' 잘 부탁한다고 남긴 뒤, 황금색 입자가 호리병으로 들어가 다른 곳에 있던 나유타가 백거경과 대협에 관한 기억을 받아 눈을 뜬다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — nayuta_04 L99~101: 나유타: 앞으로 잘 부탁드리겠소, 대협. / 나유타: 그래···. / 나유타: ···[어떤] 소인이든, 말이외다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_40_10 L152~155: 황금색 입자가 흩날리고 있다. / 춤을 추듯 느긋하게 흩날리던 입자는, 천천히 어느 호리병 안으로 들어갔다. / 기억이, 정보가 머릿속으로 들어온다. / 나유타는 눈을 뜬다.

### D1__018__002 (A3_0358)

- 원 rationale: 상태: 미러가 토커티브에게 방주에 연락해 전하라고 지시하며 방주를 토커티브의 고향이라 부른다 / 선후·근거: maria-n_10 이전 출신지 관계를 가리키는 진술이며 성립 시점을 특정할 수 없어 독립 기록으로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — maria-n_10 L15~17: 미러: 토커티브. 방주에 연락해줘요. / 토커티브: [···뭐?] / 미러: 방주에 연락해서 이대로 전해줘요.
- Neon relation_type:WRONG_RELATION_TYPE — maria-n_10 L25~26: 미러: 잔말말고 이대로 전해줘요. / 미러: 오랜만에 고향에 연락도 하고, 좋잖아요?

### C1__272__002 (A3_0360)

- 원 rationale: 질문: 마리안은 왜 자신을 끌어안은 지휘관을 내리치며 '놓아줘요'라는 말을 기계적으로 반복하는가 / 답: 특정할 수 없는 시간이 지나면 마리안에게 발현되는 침식이 니케를 인간을 죽이려 하는 랩쳐 기준의 사고방식으로 변화시켰기 때문이다(fading_affection_2316 L11-L16) / 근거: 마리안의 기록에서 반복되던 이상 행동과 지휘관 공격의 원인이 시간 경과에 따른 침식 발현임이 fading_affection_2316에서 정리된다.
- Neon record_whole:NOT_A_REVEAL — fading_affection_7203 L17~17: 마리안이 지휘관을 내리친다.
- Neon record_whole:NOT_A_REVEAL — fading_affection_7203 L24~24: "놓아줘요. 놓아줘요. 놓아줘요. 놓아줘요."
- Neon record_whole:NOT_A_REVEAL — fading_affection_7203 L27~27: 천장이 모두 무너져 파묻힐 때까지 지휘관은 마리안을 놓지 않았다.
- Neon record_whole:NOT_A_REVEAL — fading_affection_2316 L12~16: 랩쳐는 인간을 죽이려 한다. / 침식은 니케를 랩쳐 기준의 사고방식으로 변화시킨다. / 마리안은 특정할 수 없는 시간이 지나면 침식에 걸린다. / 이 모든 것이 합쳐져, 마리안의 머릿속에서 단 하나의 결과를 만들어낸다. / [마리안이 침식에 걸려 지휘관을 죽였다.]

### D1__033__023 (A3_0363)

- 원 rationale: 상태: 지휘관이 도로시가 등 뒤를 지켜줄 것이라 믿고 방주를 만들어 준 희생에 감사하며 보답하고 싶다고 밝히고, 방주에 온 도로시가 파멸시킬 정도로 싫어하진 않는다며 니힐리스타와 싸워 방주를 지켜준 데에도 감사하며, 메신저에서도 직접 돕기로 한 데 고마워하고 도로시에게 어울릴 것 같아 찻잔 선물을 샀다고 말한다 / 선후·근거: 여길 처음 찾아왔을 때 이후의 에덴 체류기(dorothy_02·03), 오늘부터 직접 돕기로 한 에덴 도착 뒤 메신저(blabla_dorothy_001·006), 방주에 온 뒤 대화(main_25_13) 모두 첫 거래(main_19_10) 뒤에 이어진 지휘관의 일관된 신뢰·감사·호의 표현이다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_dorothy_001 L16~16: 오늘부터 제가 귀하에게 직접적인 도움을 드리게 되었어요
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_dorothy_001 L61~61: 살아서 에덴까지 올 수 있게 된 건 아닐거란 말씀이에요
- Neon prev_link_ids:EVIDENCE_NOT_SUPPORT — main_19_10 L97~98: 도로시: ···그럼 신뢰의 표시로, 이걸 먼저 드리겠습니다. / 도로시는 장전된 권총 한 정을 내밀었다.

### D1__047__045 (A3_0366)

- 원 rationale: 상태: 레드 후드가 갓데스는 원래 있던 사람들로 채우기만 하면 되는 것이 아니라 인류를 지키려는 마음이자 승리의 여신·인류의 희망이 되는 것이라며 스쿼드의 사명과 자부심을 밝힌다 / 선후·근거: main_26_10 현재 시점에 도로시 앞에서 갓데스 스쿼드의 본질에 대한 신념을 직접 말한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_26_10 L152~157: 레드 후드: 너한테 갓데스는 그냥 원래 있던 사람들로 채우기만 하면 되는 거냐!? / 레드 후드: 아니잖아! / 레드 후드: 중요한 건 그게 아닌 거 알잖아! / 도로시: 그럼 뭔데요! 뭐가 중요한데요! / 레드 후드: 인류를 지키려는 마음이잖아! / 레드 후드: 승리의 여신이고, 인류의 희망이 되는 거잖아!

### DI2__008__028 (A3_0368)

- 원 rationale: 상태: 호텔에서 자료 조사 중이라며 꺼낸 키스 체험 제안에 지휘관이 너무 갑작스럽다며 망설이자, 레이블이 역시 안 되겠다며 빛나는 당신은 빛나는 사람과 사랑을 나눠야지 어둠 속에서 살아야 할 것 같은 음침한 자신과는 끔찍할 것이라 자책하며 물러선다 / 선후·근거: 앞 기록 DI2__008__026의 포기하지 않겠다는 태도에서 키스 제안 직후 자책하며 단념하려는 태도로 바뀌었다
- Neon progression:FALSE_CHANGE — label_01 L179~180: 레이블: 빛나는 당신과 함께 있는 저를 보고, / 레이블: 저 빛나는 남자는 왜 저 음침한 여자랑 함께 있는 거지?
- Neon progression:FALSE_CHANGE — label_04 L101~104: 레이블: 여, 역시··· 아, 안되겠죠? / 레이블: 저, 저 같은 음침한 여자랑은··· 그, 그렇죠··· 레이블이 생각해도 정말 끔찍한 기분일 거 같아요···. / 레이블: 후후후··· 맞아요··· 당신같이 빛나는 사람은 보기만 해도 빛나는 사람과 이런 곳에서 사랑을 나눠야 하는데···. / 레이블: 레이블은 빛이 아닌 어둠 속에서나 살아야 할 것 같은 분위기니까아···!
- Neon progression:FALSE_CHANGE — label_04 L136~136: 레이블: 저, 정말요···?!

### D1__163__010 (A3_0372)

- 원 rationale: 상태: 머스탱이 지휘관에게 연락해 율리아의 바람의 전달자가 되어준 덕분에 간절히 원했던 것을 이루고 갈 수 있게 되었다고 율리아가 말한다 / 선후·근거: julia_04 선택 갈래에서 앞서 이루어진 머스탱의 도움을 말하며 standalone으로 둔다
- Neon anchor:ANCHOR_INVALID — julia_04 L111~111: 그녀의 First 여행지는 황야라고 하더군yo
- Neon anchor:ANCHOR_INVALID — julia_04 L147~147: 만나고 싶다면 서두르는 게 좋을 거예Yo
- Neon temporal_anchor:ANCHOR_INVALID — julia_04 L176~178: 율리아: 은사님이 제 바람의 전달자가 되어주실 줄이야. / 율리아: 정말··· 은사님은 좋은 분이십니다. / 율리아: 덕분에 간절히 원했던 걸 이루고 갈 수 있게 되었군요.

### C1__075__008 (A3_0374)

- 원 rationale: 질문: 지즈가 주워 온 목 없는 라피의 옛 바디에는 왜 코어가 두 개 들어 있는가 / 답: 라피는 자아 자체에 새겨진 특이성 때문에 자아 데이터로 바디를 재생성할 때마다 항상 코어가 두 개인 채로 생성되기 때문이다(footstep_walk_run_25 L148-152) / 근거: 양산형 바디 폐기 후에도 라피의 재생성 바디마다 코어가 두 개씩 생성되었다는 잉그리드의 설명이 지즈가 회수한 라피 구형 바디의 코어 두 개 특징을 간접 설명한다.
- Neon record_whole:NOT_A_REVEAL — main_38_02 L111~115: 레비아탄: 머리가 없는 유사 인간이잖아. 이게 뭐가 귀하다는 거야? / 지즈: 얘 있잖아. / 지즈: 코어가 두 개야. / 레비아탄: ···뭐? / 지즈: 응. 코어가 두 개인 유사 인간이야. 엄청 귀할 것 같지? 응? 응?
- Neon record_whole:NOT_A_REVEAL — footstep_walk_run_25 L148~152: 잉그리드: 양산형일 때의 네 바디는 체중이 두 배가 넘고, 코어가 두 개였다. / 잉그리드: 위험해 보여 해당 바디는 폐기했으나, / 잉그리드: 네 자아 데이터로 재생성한 현재의 바디 역시 동일한 특이 사항을 가진채 생성됐다. / 잉그리드: 몇 번을 시도해 봤으나, 모두 동일했다. / 잉그리드: 즉, 네 자아 자체에 새겨진 뭔가에 의해 이런 결과를 낳았다는 얘기다.

### D1__162__059 (A3_0376)

- 원 rationale: 상태: 베스티의 답을 들은 네온이 회의감과 상대적 박탈감을 느껴 더는 못 견디겠다며 자신은 여기까지인가 보다고 말한다 / 선후·근거: 같은 장면에서 가르침을 청하던 태도가 상대적 박탈감과 질문 포기로 바뀐다

### D1__172__028 (A3_0377)

- 원 rationale: 상태: 지휘관이 D.E.E.P.의 일원이었느냐고 묻자 나유타가 깊은 것(D.E.E.P.)은 좋을 것이 없는 세계의 심연이라며 관심을 가지지 말고 이 연을 끝으로 잊어 달라고 경계한다 / 선후·근거: main_40_02에서 나유타가 밝힌 현재 경계 태도다

### DR1__001__059 (A3_0384)

- 원 rationale: 상태: 필그림과 함께 지상에서 살아가라는 지휘관의 말에 마리안이 지휘관을 좋아하고 함께 있고 싶다며 자신을 버리지 말라고 울며 애원한다 / 선후·근거: main_14_14의 이별 자리에서 처음 터져 나오고 chapter_48_04 회상에서 같은 말이 재현된다
- Neon record_whole:SAME_STATE_SPLIT — main_14_03 L53~53: 마리안: 지휘관, 보고 싶었어요.
- Neon record_whole:SAME_STATE_SPLIT — marian_p_04 L159~160: 모더니아: 지휘관과 여러분이 정말 좋아요. / 모더니아: 정말. 너무너무 좋아요.
- Neon record_whole:SAME_STATE_SPLIT — main_14_14 L53~53: 마리안: 저는 지휘관 좋아요. 지휘관도 좋고 다 좋아해요.
- Neon record_whole:SAME_STATE_SPLIT — main_14_14 L58~58: 마리안: 저는 같이 있고 싶단 말이에요.

### D1__142__046 (A3_0394)

- 원 rationale: 상태: 디젤이 노라가 말했던 과거 주소를 현재 좌표로 변환해 두고, 가족을 잃은 아픔을 알기에 노라가 이번 생에 직접 만나게 해드리고 싶다며 그곳으로 가자고 제안한다 / 선후·근거: 앞 기록 D1__142__045 뒤인 terminus_ticket_20 객실 대화 시점의 회상으로 노라를 향한 공감과 배려가 깊어진다
- Neon temporal_anchor:ANCHOR_INVALID — terminus_ticket_21 L40~44: 솔린: 메어리, 의사잖아···. 대단한 의사잖아···! / 솔린: 어떻게 해도 안되는 거야?! / 메어리: 죄송해요. / 솔린: ···그럼 어떡해? / 솔린: 어떻게 해야 돼?
- Neon temporal_anchor:ANCHOR_INVALID — terminus_ticket_21 L61~63: 디젤: 적어도···. / 디젤: 이번 생에, 직접 만나게 해드리고 싶어요. / 디젤: 괜찮을까요?
- Neon anchor:ANCHOR_INVALID — terminus_ticket_20 L23~27: 솔린: 메어리, 의사잖아···. 대단한 의사잖아···! / 솔린: 어떻게 해도 안되는 거야?! / 메어리: 죄송해요. / 솔린: ···그럼 어떡해? / 솔린: 어떻게 해야 돼?

### B1__event_stories__reborn_evil__005 (A3_0400)

- 원 rationale: 병실을 나서는 엘세리아 나인에게 랩쳐 코어('심판자의 눈')와 [구원의 성화] 교리를 건네 교단 설립의 계기를 만든 인물이다. 급진적 랩쳐 우호 집단 구성 계획의 문서 코드가 'VII-1'(reborn_evil_13, lord_for_justice_08)이고 X가 데이파라·구원의 성화 건을 'VII이 진행하던 일'(lord_for_justice_14)이라 지칭하며, 이름을 먼저 부르고 '~다/받아라/네 ~이다' 해라체 하대조를 쓰는 말투도 VII과 일치한다. 다만 배후로 X가 지목되고 VII-1 임무에 일반 요원·니케도 동원되었다는 기록이 있어 가능성으로 판정한다.
- Neon link_verdict:EVIDENCE_NOT_SUPPORT — reborn_evil_13 L94~95: K: ···여기에도 엮여 있었나. / K: X
- Neon link_verdict:EVIDENCE_NOT_SUPPORT — reborn_evil_27 L215~215: K: X가 [구원의 성화]를 만들었고.
- Neon link_verdict:EVIDENCE_NOT_SUPPORT — lord_for_justice_08 L117~120: [VII-1 중간보고] / [일반 요원이나 니케를 활용한 미션의 성공률이 50%에 미치지 못하는 상황.] / [계획의 실효성은 검증되었으나, 수단에 문제가 있다고 판단됨.] / [따라서, 시지 패러리스 니케 중 1기를 VII-1 임무 병행으로 배치할 예정.]

### D1__030__028 (A3_0403)

- 원 rationale: 상태: 작별하는 레드 후드에게서 뜨겁고 맹목적인 그것 2편의 위치를 전해 들은 라푼젤이 더 많이 배우고 싶었는데 이제 알아서 해야겠다고 아쉬워하며 침식을 꼭 잡으라는 당부에 반드시 그러겠다고 답함 / 선후·근거: 같은 이야기 red_ash의 15번째 장면(D1__030__027) 뒤인 27번째 장면 red_ash_26 L195-L201에서 이어짐
- Neon record_whole:SAME_STATE_SPLIT — red_ash_14 L66~67: 라푼젤: 레드 후드가 떠나기 전. 약속을 하나 했거든요. / 라푼젤: 반드시 고쳐주겠다고.
- Neon record_whole:SAME_STATE_SPLIT — red_ash_14 L72~74: 라푼젤: 그래서, 저는 이제 더 열심히 할 거랍니다. / 라푼젤: 당장은, 빠른 시일 내에는 힘들겠지만. / 라푼젤: 언젠가 침식을 극복하는 방법을 알아내고 말 거예요.
- Neon record_whole:SAME_STATE_SPLIT — red_ash_26 L198~201: 라푼젤: 더 많이 배우고 싶었는데, 이제 제가 알아서 해야겠네요. / 레드 후드: 하하. 열심히 해서 최고의 변태가 되어보라고. / 레드 후드: 그리고, 침식 꼭 잡고. / 라푼젤: ···예. 반드시.

### D1__013__053 (A3_0405)

- 원 rationale: 상태: 슈엔이 지휘관의 방주 테러 계획서가 아직 자기 손에 있다며 "이걸로 널 갱생관에 처박아줄 수 있다는 거지"라고 하고, 언체인드를 찾아 가져오면 계획서를 없애 주겠다는 조건을 건다. 지원·협력 제안(D1__013__018)과 함께 그 자리에서 행해진 슈엔→지휘관의 협박·압박이다. main_15_13 이후의 협력(D1__013__019)은 이때의 압박을 소급해 지우지 않는다 / 선후·근거: main_15_12(연표 330) 메신저 L72~114에서 행해진 일이며, 뒤 협력 기록의 앞 상태(제안·거절)와 별도 축이라 독립 기록으로 둔다
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — main_15_12 L87~87: 지금 이게 내 손에 있고
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — main_15_12 L90~90: 이걸로 널 갱생관에 처박아줄 수 있다는 거지
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — main_15_12 L117~117: 됐어
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — main_15_12 L138~138: 네 손에 놀아나는 것보단 낫겠지

### DR1__020__053 (A3_0409)

- 원 rationale: 상태: 미상 화자 에이다가 상대인 X에게 타겟을 발견했다며 약속을 지키면 자신도 내 할 일을 하겠다고 거래 이행을 요구한다 / 선후·근거: 에이다가 이 주 전부터 방주에 와 있었다는 사실 및 X가 구원의 성화를 만들고 사건을 꾸몄음을 증명하는 USB를 에이다가 넘긴 정황(reborn_evil_26, reborn_evil_27)을 결합해 두 대상을 특정하며 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — reborn_evil_03 L185~188: ???: 타겟은 발견했어. / ???: ··· ···. / ???: 당신, 약속은 지켜. / ???: 나도 내 할 일을 할 테니까.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — reborn_evil_26 L105~106: D: ···X와는 어떤 거래를 했지? / 에이다: 알잖아. 말하지 않을 거란 걸.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — reborn_evil_26 L124~124: 그런 D의 손엔 에이다가 준 USB가 들려 있었다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — reborn_evil_27 L213~216: K: 에이다가 줬다고 했지? 이 USB. / K: 충분할 거야. / K: X가 [구원의 성화]를 만들었고. / K: T 바이러스 실험 과정이 적힌 연구 보고서를 지상의 제단 위에 올려, 이번 일을 꾸몄다는 걸 증명하기엔.

### DR1__001__018 (A3_0414)

- 원 rationale: 상태: 마리안이 자신도 같은 마음이라며 계속 옆에서 기억을 떠올리게 해주고 죽지 않게 반드시 지휘관을 지켜주겠다고 거듭 다짐한다 / 선후·근거: maria-n_19에서 처음 보호 다짐을 말하고 maria-n_21에서 같은 다짐을 되풀이한다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_07_06 L16~17: 마리안: 걱정 마세요. / 마리안: 저는 당신을 지키니까요.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_07_06 L32~33: ???: 저를 보고 하는 말씀이신가요? / ???: 죄송합니다만 착각하신 것 같네요. 저는 모더니아. 퀸을 모시는···.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — chapter_48_04 L116~117: 마리안의 붕대가 빛나기 시작한다. / 그리고
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — chapter_48_04 L130~131: 마리안: 걱정 마세요. / 마리안: 저는 당신을 지키니까요.

### D1__055__017 (A3_0416)

- 원 rationale: 상태: 베히모스가 집게를 피한 라피에게 방금 자신이 무서워서 피한 것이라며 마음에서부터 졌다고 도발·평가한다 / 선후·근거: main_33_12(연표 660)에서 베히모스→라피 방향으로 처음 확인되는 적대적 평가이므로 initial로 둔다
- Neon record_whole:SAME_STATE_SPLIT — main_33_12 L106~112: 라피에게 집게를 뻗는다. / 라피: ···큭···! / 라피가 베히모스의 집게를 피한다. / 베히모스: 뭐야? 이제 힘겨루기 안 해? / 베히모스: 하, 하. 그거 알아? 너 방금 내가 무서워서 피한 거야. / 라피: 조용히 해라···! / 베히모스: 넌 졌어. 마음에서부터 말이지.

### DR1__011__019 (A3_0418)

- 원 rationale: 상태: 리틀 머메이드가 우주에서 떨어진 뒤 수년간 그리운 에이브(그레이브) 등 잃어버린 동료들을 필사적으로 찾아다니며 살아 있다는 증거를 찾으려 한다 / 선후·근거: 회상 장면 지문으로 확인되는 탐색 행위이나 성립 시점을 특정할 수 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — mudfish_00 L28~36: 우주에서 떨어져, / 필사적으로 지상에 올라 동료들을 찾아다닌지 수년. / 그녀는 또다시 깊은 바닷속으로 떨어져 내리고 있었다. / 또다시 온 몸이 너덜너덜해진 채. / 리틀 머메이드: [···신데렐라··· 에이브···.] / 리틀 머메이드: [헨젤···.] / 리틀 머메이드: [···그레텔.] / 지상을 돌아다닌 지 수년, / 그녀는 아직 잃어버린 동료들을 전부 찾아내지 못했다.
- Neon record_whole:SAME_STATE_SPLIT — mudfish_00 L37~39: 그러니 그리운 그들을 찾기 위해, 다시 물 위로 올라가야 했다. / 다시 올라가서, 물거품으로 [물방울]을 만들어서, / 이번에야말로 그들이 살아있다는 [증거]를 찾아야만 했다.

### D1__174__015 (A3_0420)

- 원 rationale: 상태: 에닉이 통칭 E.H.가 제공한 정보에 의하면 한날한시에 방주 곳곳에서 E2 크리스탈 테러를 진행한다고 밝힌다(main_44_11 L101-L102). 테러 수습 중 약해진 방화벽을 뚫고 자신을 공격할 것이라는 결론은 그 정보에서 에닉이 "판단됩니다"라고 추론한 것이다(L103) / 선후·근거: main_44_11 대화 이전에 정보를 제공한 일이나 실제 제공 시점 장면이 없어 standalone으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — main_44_11 L101~103: 에닉: 통칭 E.H.가 제공한 정보에 의하면 / 에닉: 한날한시에 방주 곳곳에서 E2 크리스탈을 이용한 테러를 진행. / 에닉: 제가 테러의 수습에 몰두하고 있을 때, 상대적으로 약해진 방화벽을 뚫고 저를 공격할 예정이라 판단됩니다.

### DI2__002__021 (A3_0422)

- 원 rationale: 상태: 목단(메신저명 의로운 협객)이 로산나는 사쿠라와 함께 맨날 자기들끼리만 쑥덕대고 자신을 빼놓아 정보를 잘 공유해 주지 않는다고 말한다 / 선후·근거: main_23_05(연표 480)에서 현재의 일로 밝히고 blabla_dirtybackyard_02_002에서 같은 일을 회고로 다시 떠올리므로 한 기록에 묶는다
- Neon relation_type:WRONG_RELATION_TYPE — main_23_05 L28~29: 목단: 몰라. 뭐 견제를 어찌니저쩌니 하던데. 나한테는 자세히 안 알려줬어. / 목단: 그 녀석들. 맨날 지들끼리만 쑥덕쑥덕 대고 나한테는 공유 잘 안 해주거든.
- Neon relation_type:WRONG_RELATION_TYPE — blabla_dirtybackyard_02_002 L60~64:   [MSG SENDER="의로운 협객"] /     사쿠라랑 로산나가 /   [MSG_END] /   [MSG SENDER="의로운 협객"] /     나 빼고 지들끼리 쑥덕쑥덕하던 게 떠올라

### D1__158__063 (A3_0423)

- 원 rationale: 상태: 녹음자가 떠난 지 오래된 친구(레드 후드)를 보고 싶다며 그리워하고 잘 지내라며 작별 인사를 남긴다 / 선후·근거: 쌍방 친구 지칭과 구분되는 녹음자의 단방향 그리움·작별 진술이며 끝점 특정에 다른 장면 결합이 필요해 가능성으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — 잘지내라친구_00 L6~7: 네가 떠난 지 벌써··· 몇 년이지? 아무튼 오래됐네. / 보고 싶다 인마.
- Neon record_whole:SAME_STATE_SPLIT — 잘지내라친구_03 L8~9: 그동안 같이 놀아서 즐거웠어. / 잘 지내라, 친구.

### DR1__023__039 (A3_0447)

- 원 rationale: 상태: 마리아가 박사님께 이 기억을 지워달라고 청하고 여전히 운명공동체라는 대답을 듣자 활짝 웃으며 다행이라고 말한다 / 선후·근거: 박사님이 마리아 박사임은 바로 앞 장면 fading_affection_1211과 결합해 확인되며 앞 기록 DR1__023__032에 이어 유대에 안도한다
- Neon record_whole:SAME_STATE_SPLIT — fading_affection_8101 L11~17: "박사님." / "우린 여전히 운명공동체인가요?" / 목소리가 멈췄다. / 그리고 조금 뒤, / [···그래.] / 마리아는 활짝 웃었다. / "다행이에요."

### D1__082__057 (A3_0456)

- 원 rationale: 상태: 지문이 그레텔을 리틀 머메이드의 오래된 친구로 지목한다 / 선후·근거: 연표 740인 unbreakable_sphere_13 L48-L50, L57의 현재 장면에서 쌍방 친구 관계가 지문으로 처음 확인된다
- Neon bidirectional:BIDIRECTIONAL_WRONG — unbreakable_sphere_13 L37~37: 세이렌은 아무도 없는 빈 공터를 둘러보았다.
- Neon bidirectional:BIDIRECTIONAL_WRONG — unbreakable_sphere_13 L64~64: 리틀 머메이드가 마지막으로,  정원에 모인 물방울들을 바라보았다.
- Neon subject:DIRECTION_REVERSED — unbreakable_sphere_13 L48~50: 그리고 이번엔 정원에 있는 자신의 오래된 친구들의 얼굴을 바라보았다. / 리틀 머메이드: [헨젤.] / 리틀 머메이드: [그레텔.]
- Neon subject:DIRECTION_REVERSED — unbreakable_sphere_13 L57~57: 리틀 머메이드는 친구들의 얼굴을 쓰다듬었다.
- Neon target:DIRECTION_REVERSED — unbreakable_sphere_13 L48~50: 그리고 이번엔 정원에 있는 자신의 오래된 친구들의 얼굴을 바라보았다. / 리틀 머메이드: [헨젤.] / 리틀 머메이드: [그레텔.]
- Neon target:DIRECTION_REVERSED — unbreakable_sphere_13 L57~57: 리틀 머메이드는 친구들의 얼굴을 쓰다듬었다.

### C1__214__014 (A3_0464)

- 원 rationale: 질문: 눈물에 번지고 반쯤 불타버린 이 쪽지는 누가 누구에게 왜 '마주 보고 웃지 않기', '사랑한다고 말하지 않기'를 적어 둔 것인가 / 답: 마리안이 지휘관(7호)을 살리기 위해 눈물을 흘리며 그의 NIMPH 기억 장치를 부숴 모든 추억을 지우고, 지금껏 만난 적 없던 남이 되기로 했기 때문에 적은 다짐이다(maria-n_24 L220-L232). 다만 쪽지가 반쯤 불탄 경위와 뒷부분 내용은 드러나지 않는다 / 근거: 쪽지에 함께 적힌 '파란 장미'·'가위바위보'·과거와 미래 약속이 마리안과 7호의 행적과 일치하며, maria-n_24에서 눈물을 흘리며 기억을 지워 남이 되기로 하는 장면이 쪽지의 금기들과 맞물린다.
- Neon record_whole:NOT_A_REVEAL — 하지 말아야 할 일_00 L7~9: 6. 마주 보고 웃지 않…. (물에 번진 듯 보이지 않는다.) / 7. 사랑한다고 말하지 않….  / (이후는 불타서 볼 수 없다.)
- Neon record_whole:NOT_A_REVEAL — maria-n_24 L221~221: 마리안의 눈물이 지휘관의 얼굴에 떨어진다.
- Neon record_whole:NOT_A_REVEAL — maria-n_24 L225~232: 방아쇠를 당기면 끝난다. / 모든 기억이 사라진다. / 마리안이라는 이름도 기억하지 못 할 것이며 / 함께 생사를 넘나들던 추억도 / 나눴던 수많은 약속도 / 모두 사라진다. / 나와 지휘관은 남이 된다. / 지금껏 단 한번도 만난 적 없었던, 남이 된다.

### D1__154__071 (A3_0465)

- 원 rationale: 상태: 에닉이 실버건 스쿼드의 양성 방법으로 닥터 마리아의 뇌에 안착시킨 NIMPH의 뇌 정보를 복사·개조해 불특정 다수 여성의 뇌에 덮어씌운 뒤 니케로 생산하는 프로세스를 제시한다 / 선후·근거: NIMPH 안착 직후 스쿼드를 준비했다는 앞 기록 이후 실제로 니케를 생산하는 단계를 maria-n_05에서 설명한다
- Neon progression:FALSE_CHANGE — maria-n_20 L143~143: 닥터 마리아: NIMPH 안착에 성공한 나는 그때부터 신들린 듯 실버건 스쿼드를 준비했으니까.
- Neon progression:FALSE_CHANGE — maria-n_05 L40~45: 에닉: 그 양성 방법은. / 에닉: 1. 닥터 마리아의 뇌에 NIMPH를 안착시켜, 뇌의 정보를 복사후 추출. / 에닉: 2. 이후 니케에게 필요한 필수 지식들로 해당 NIMPH를 개조. / 에닉: 3. 개조를 마친 NIMPH를 불특정다수인 여성의 뇌에 안착. / 에닉: 4. 기존의 뇌에 있던 정보를 모두 삭제한 후, 안착시킨 NIMPH의 정보로 완전히 덮어씀. / 에닉: 5. 이후 니케로 생산.

### C1__194__007 (A3_0469)

- 원 rationale: 질문: 왜 리틀 위치 트릭을 겨냥한 악의적인 피해 글과 비난 댓글이 집중적으로 올라왔는가 / 답: 미스터리 박스 부스가 오천만 크레디트로 오른 올해 부스 1등 상금을 지키고 나눠 갖기 위해서였다(little_witch_trick_12 L5-L10) / 근거: 12장에서 미스터리 박스 부스 사장과 스태프가 1등 상금 오천만 크레디트 분배를 이야기한 직후 리틀 위치 트릭 게시글 조작이 들통날지를 논의한다.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — little_witch_trick_12 L5~10: 남자 스태프: 이대로면 올해도 1등은 문제없겠는데요? / 남자 스태프: 올해 상금은 작년보다 더 올랐다면서요? / 점퍼를 입은 남자: 맞아, 오천만 크레디트라고 했어. / 남자 스태프: 그럼 올해도 약속하신 거···. / 점퍼를 입은 남자: 알아. / 점퍼를 입은 남자: 1등만 지키면 두둑하게 나눠줄게.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — little_witch_trick_12 L12~19: 여자 스태프: ···그런데 리틀 위치 트릭 사람이 우리 가게로 온 게 신경 쓰여요. / 여자 스태프: 그 두 사람 그냥 저희 상품을 사러 온 것 같지는 않았거든요. / 여자 스태프: 인형이랑 게시판 이야기도 계속 물어보던데···. / 여자 스태프: 혹시 뭔가 알아낸 건 아닐까요···? / 점퍼를 입은 남자: 뭘 알아내. / 점퍼를 입은 남자: 계정은 전부 다른 이름으로 만들었고, / 점퍼를 입은 남자: IP가 겹치지 않게 매번 접속 경로도 바꿨어. / 점퍼를 입은 남자: 기록만 보면 전부 다른 사람이 쓴 글처럼 보일 거야.

### D1__090__003 (A3_0478)

- 원 rationale: 상태: 열차 임무에 함께 가는 지휘관이 열차 정차 시 주변 정찰 및 경계를 맡은 시그널의 역할을 짚어 지휘하고 시그널이 열심히 하겠다고 응답한다 / 선후·근거: terminus_ticket_01에서 임무 역할 확인과 응답으로 지휘 관계가 확인되며 다른 기록과의 작중 선후 근거가 없어 독립 기록으로 둔다

### C1__026__014 (A3_0486)

- 원 rationale: 질문: 여사제가 성하의 열쇠인 줄 알고 빼앗았다가 폭사한 목걸이가 진짜 열쇠가 아니었다면 V.T.C. 수장이 지녔던 진짜 열쇠는 무엇이었는가 / 답: 프린세스가 스톨 3세(네온)에게 물려준 안경이 V.T.C. 수장이 가지고 있던 진짜 열쇠였다(main_43_14 L89, L93) / 근거: 지엔이 네온이 가진 안경이 곧 V.T.C. 수장이 가지고 있던 열쇠임을 직접 밝힌다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_43_12 L28~28: 여사제는 잡아 뜯듯, 목걸이를 프린세스의 몸에서 떼어낸다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_43_12 L46~46: 황금빛이 터져 나옴과 동시에, 여사제가 사라진다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_43_12 L92~93: 안경을 벗는다. / 스톨 3세의 얼굴에 씌워준다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_43_14 L89~89: 지엔: 음. 맞아요. 네온이 가진 안경. 열쇠.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_43_14 L93~93: 지엔: 지금 네온이 가진 열쇠는 V.T.C.의 수장이 가지고 있던 열쇠였던 것 같고.

### D1__082__042 (A3_0488)

- 원 rationale: 상태: 지문이 헨젤을 리틀 머메이드의 잃어버린 동료로 지목한다 / 선후·근거: mudfish_00 L28-L36의 회상 장면(flashback)으로 성립 시점을 특정하지 않아 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — mudfish_00 L28~29: 우주에서 떨어져, / 필사적으로 지상에 올라 동료들을 찾아다닌지 수년.
- Neon record_whole:SAME_STATE_SPLIT — mudfish_00 L33~33: 리틀 머메이드: [헨젤···.]
- Neon record_whole:SAME_STATE_SPLIT — mudfish_00 L36~37: 그녀는 아직 잃어버린 동료들을 전부 찾아내지 못했다. / 그러니 그리운 그들을 찾기 위해, 다시 물 위로 올라가야 했다.
- Neon bidirectional:BIDIRECTIONAL_WRONG — mudfish_00 L33~33: 리틀 머메이드: [헨젤···.]
- Neon bidirectional:BIDIRECTIONAL_WRONG — mudfish_00 L35~36: 지상을 돌아다닌 지 수년, / 그녀는 아직 잃어버린 동료들을 전부 찾아내지 못했다.

### D1__181__023 (A3_0494)

- 원 rationale: 상태: 크라운이 트롬베를 부르자 달려온 강철의 말을 보고 킬로가 아직 남아 있는 T.A.V:A.라고 지목한다 / 선후·근거: last_kingdom_17에서 킬로가 트롬베를 T.A.V:A. 기종으로 부른다

### DR1__011__037 (A3_0496)

- 원 rationale: 상태: 나유타가 백거경(웨일리)에 타고 있는 화합공(랩칠리언)이 기술의 영역을 뛰어넘은 힘으로 백거경의 근원 자체를 바꾸었다고 말한다 / 선후·근거: 과거에 이루어진 근원 변화를 말한 제3자 진술로 성립 시점을 특정할 수 없어 독립 기록으로 둔다

### DR1__021__038 (A3_0497)

- 원 rationale: 상태: 프리시아가 과거에는 아저씨(오스왈드)가 자신의 안식처이자 우상이어서 그 사람을 위해 계속 힘낼 수 있었다고 회고한다 / 선후·근거: pretty_star_09에서는 아저씨·그 사람으로만 지칭해 앞 장면들(07·08)과 결합해 오스왈드로 특정하므로 가능성으로 두고 standalone으로 처리한다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — pretty_star_07 L222~226: 머스탱: 무슨 일이 있어도 스케쥴 이후에는 집으로 돌아간다. / 머스탱: 그래. 다 넘어온 것 같은데, 집에 갔다 오면 멀쩡해졌어. 한두 번이 아니야. / 머스탱: 거기서 근원이 다져지는 거로군. / 머스탱: ··· ···. / 머스탱: 아저씨. 오스왈드.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — pretty_star_08 L79~80: 머스탱: 그래서, 어떤 기분이었냐고. / 머스탱: 자기 우상을 지상에 버렸을 때의 기분이.

### D1__188__023 (A3_0498)

- 원 rationale: 상태: 크라운이 함께 가자고 동행을 수락하고 T.A.L.O.S.도 출발 대비로 하이퍼 푸드 창고의 물리적 보안을 강화해 놓겠다며 동행이 성립한다 / 선후·근거: 며칠 전 크라운 왕국 회상 장면에서 앞 기록 D1__188__022 직후 크라운의 수락으로 전환된다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — goddess_fall_05 L2~2: 며칠 전, 크라운 왕국.
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — goddess_fall_05 L64~65: 크라운: ···저는 좋은 신하들을 뒀군요. 새삼 느낍니다. / 크라운: 함께 가죠.

### B1__event_stories__persona_on_frontline__003 (A3_0502)

- 원 rationale: 옥상에서 고양이 같은 괴도를 '모나'라 부르며 지휘관 일행과의 대화를 제안하고 신세 지는 카페로 안내하려던 철가면 마스크의 괴도로, 직후 이어지는 카페 장면(09)에서 에이드에게 '퀸 아가씨'로 불린 뒤 스스로 '퀸'(퀸(마코토))이라 통성명한다.
- Neon subject:WRONG_SUBJECT — persona_on_frontline_08 L51~53: 철가면 같은 마스크를 쓴 괴도가, 고양이 같은 괴도를 바라본다. / ???: ···이번에는 능력 안 썼는데. / ???: ···모나. 잠깐 이야기해봐도 괜찮지 않을까? 아무래도 적처럼 보이지는 않아.
- Neon subject:WRONG_SUBJECT — persona_on_frontline_01 L128~131: ???: 그렇네··· 이런 식으로 사용하는 건 이몸도 바라지 않았지만···! / ???: 다치게 하지는 마. / ???: 알고 있어. / ???: ···페르소나!

### D1__083__017 (A3_0505)

- 원 rationale: 상태: 꽃밭을 태우자는 엔더슨(지휘관)에게 릴리바이스가 태우지 말라고 하며 다시는 오지 않겠다고 약속한다 / 선후·근거: 연표 없는 유실물 기록 red_ash_lost_16(L60-L65)에서 꽃밭 보존과 재방문 금지의 약속이 성립하나 다른 장면과 선후 근거가 없어 독립으로 둔다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — red_ash_lost_16 L60~65: 지휘관: 좋아. 그럼 태우자. / 릴리바이스: 아니. 태우지 마요. / 지휘관: 왜. 또 올려고? / 릴리바이스: 진짜 안 와요. / 지휘관: 약속할 수 있어? / 릴리바이스: 예. 약속할게요.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — red_ash_lost_16 L76~79: 지휘관: 그게 싫으면 죽지 마. / 지휘관: 나도 안 죽을 테니까. / 릴리바이스: 그래요. / 릴리바이스: 약속해요. 우리.

### D1__205__035 (A3_0507)

- 원 rationale: 상태: 퀀시가 갱생관에서 협력자를 도와주다가 서로 친해져 이야기를 나누는 사이가 되었다고 말한다 / 선후·근거: quency_01에서 며칠 동안 도와준 뒤 친해졌다고 시점을 직접 밝힌다
- Neon record_whole:SAME_STATE_SPLIT — quency_01 L119~119: 퀀시: 에이~ 내가 뭐 한 게 있다고··· 적응 잘하게 도와준 것뿐인걸.
- Neon record_whole:SAME_STATE_SPLIT — quency_01 L138~138: 퀀시: 나한테 신세 진 사람?
- Neon record_whole:SAME_STATE_SPLIT — quency_01 L143~145: 퀀시: 응~ 갱생관에 새로 들어온 신입이었는데. 이곳에 적응을 못하는 거야. / 퀀시: 그래서 내가 며칠동안 도와줬거든. 먹을 것도 좀 주고~ 병뚜껑도 빌려주고~ / 퀀시: 그러다가 친해져서 이런저런 이야기 하는데. 알고 보니 방주 내에서 꽤 큰 기업을 운영하고 있더라고!

### D1__150__013 (A3_0508)

- 원 rationale: 상태: 민트가 사장님 앞에서 들켜버렸으니 어쩔 수 없다며 자신과 지휘관의 예쁜 사랑을 지켜봐 달라고 말한다 / 선후·근거: 같은 장면을 미리 보여준 b-side_idol_00과 본 장면 b-side_idol_12 초반에서 민트가 한 연인 관계 주장이다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — b-side_idol_12 L14~15: 민트의 말이 더 큰 불씨가 돼서. / 민트: 우리의 예쁜 사랑, 지켜봐주세요 사장님~
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — b-side_idol_12 L26~30: 민트: 아, 이것 참~ 농담도 못 하겠네요. / 민트: 됐어요, 됐어. 그만 허둥대요, 아기 고양이 씨. / 민트: 사장님도 그만하시고요. / 머스탱: Mint···? 갑자기 그게 무슨 말입니Gga? / 민트: 금단의 사랑이라니, 그럴리가 없잖아요.

### DR1__011__018 (A3_0511)

- 원 rationale: 상태: 우주에서 떨어진 뒤의 회상 지문에서 에이브(그레이브)가 리틀 머메이드의 잃어버린 동료로 서술된다 / 선후·근거: 회상 장면 지문으로 확인되는 동료 관계이나 성립 시점을 특정할 수 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — mudfish_00 L28~29: 우주에서 떨어져, / 필사적으로 지상에 올라 동료들을 찾아다닌지 수년.
- Neon record_whole:SAME_STATE_SPLIT — mudfish_00 L32~32: 리틀 머메이드: [···신데렐라··· 에이브···.]
- Neon record_whole:SAME_STATE_SPLIT — mudfish_00 L35~36: 지상을 돌아다닌 지 수년, / 그녀는 아직 잃어버린 동료들을 전부 찾아내지 못했다.

### D1__007__019 (A3_0513)

- 원 rationale: 상태: 토커티브가 출신이 어디냐고 묻자 지휘관이 자신의 출신지를 방주라고 답한다 / 선후·근거: main_06_06(연표 210)에서 출신지에 대한 지휘관의 단독 진술이라 독립 기록으로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — main_06_06 L46~46: 토커티브: [네놈의 출신은 어디냐.]
- Neon relation_type:WRONG_RELATION_TYPE — main_06_06 L48~48:   [OPTION TEXT="방주."]

### DR1__023__074 (A3_0517)

- 원 rationale: 상태: 지휘관이 잠든 뒤 들려온 노래와 어린 아이의 문답 속에서, 노래가 최악이라는 아이의 말에 디젤이 자기 동생도 그러더라고 말한다 / 선후·근거: diesel_00 L47에서 지휘관이 잠들고 L81에서 디젤의 말에 깨어나므로, 그 사이에 들은 대화는 수면 중 장면이라 dream_or_hypothetical로 두고 현실 회고 기록(DR1__023__046)과 합치지 않고 standalone으로 둔다
- Neon bidirectional:BIDIRECTIONAL_WRONG — diesel_00 L59~59: 디젤: 어머, 제 동생도 그러던데. 제가 그 정도로 못 부르나요?

### C1__271__038 (A3_0518)

- 원 rationale: 질문: 침식된 마리안은 왜 가야 한다고 반복해 더듬으며 스스로 블랙스미스의 촉수를 향해 손을 뻗어 끌려가는가 / 답: 미러가 토커티브를 통해 블랙스미스를 동원해 마리아 모델에게 침식을 걸고 침식이 작용되면 자신들에게 데려오도록 설정했기 때문이다(maria-n_09 L16-L18) / 근거: 7202에서 블랙스미스가 마리안을 포획하려 촉수를 뻗고 침식된 마리안이 가야 한다며 촉수에 손을 뻗어 끌려가는 현상이 maria-n_09의 블랙스미스 포획·이송용 침식 설정과 대응한다.

### C1__239__008 (A3_0527)

- 원 rationale: 질문: 왜 에덴의 니케들은 방주의 니케들과 달리 언제든 인간을 죽일 수 있는가 / 답: 인간을 해치지 못하게 제어하는 NIMPH가 없기 때문이며, 인간은 NIMPH가 없으면 니케에게 죽을 수 있다(dorothy_03 L198-L200) / 근거: 도로시가 에덴의 니케들에게 NIMPH가 없다는 설정(main_20_10 L31)과 맞물려 NIMPH가 없으면 니케에게 죽을까 봐 떠는 인간의 처지를 직접 말한다.
- Neon record_whole:NOT_A_REVEAL — dorothy_02 L214~215: 도로시: 제가 지상에서 그 긴 시간을 살아남으면서 / 도로시: 랩쳐만 죽여봤을 거라고 생각해요?
- Neon record_whole:NOT_A_REVEAL — dorothy_02 L221~222: 도로시: 방주의 니케들과 다르게, / 도로시: 에덴의 니케들은 언제든 인간을 죽일 수 있으니까.
- Neon record_whole:NOT_A_REVEAL — dorothy_03 L198~200: 도로시: 니케가 없으면 랩쳐에게 죽을까 봐, / 도로시: NIMPH가 없으면 니케에게 죽을까 봐, / 도로시: 벌벌 떠는 한심한 존재들인 주제에?

### D1__068__035 (A3_0528)

- 원 rationale: 상태: 머스탱의 요청을 미세스 미스가 수락해 전권을 잡고 테트라 라인의 부정적인 것들을 모두 정리한 뒤 다시 회사를 나가기로 상호 합의한다 / 선후·근거: star_anis_24 앞부분 회상에서 두 사람의 한시적 협력과 작업 종료 후 퇴사 조건 합의가 성립하나 회상의 시점을 직접 적시하는 문구가 없으므로 독립 기록으로 둔다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — star_anis_24 L20~20: 머스탱: You가 전권을 잡아, 모든 Negative를 Delete 해 주세Yo.
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — star_anis_24 L25~26: 미세스 미스: 좋아. 할게. / 미세스 미스: 얼마나 갈진 모르겠지만, 네 이상에 힘을 보탤게.
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — star_anis_24 L34~36: 미세스 미스: 팀을 꾸려줘. / 미세스 미스: 싹 다 쓸어버릴 테니. / 머스탱: Thank You!

### DR1__008__047 (A3_0532)

- 원 rationale: 상태: 랩칠리언이 지휘관 일행을 가장 소중한 친구라 소개하고, 언제부터 알았느냐는 레비아탄의 물음에 정확한 기억은 나지 않지만 오래되었다고 답한다 / 선후·근거: main_40_04(연표 810)에서 방금 서로 친구로 인사한 사이가 지금도 서로 아는 친구임을 말하는 것이라 scene_present다. 처음 만난 시점은 특정하지 않아 standalone으로 둔다

### C1__254__007 (A3_0534)

- 원 rationale: 질문: 세상이 걸린 목표를 이루기 위해 올바른 방법만 쓸 수 없다며 지휘관과 다르다고 한 나유타의 '방식'은 무엇인가 / 답: 퀸의 자동 요격 무장을 무력화하기 위해 각자의 삶을 살아온 자신의 분신들을 일제히 돌격시켜 육벽이자 희생양으로 삼는 전술이다(goddess_fall_17 L42-L52) / 근거: 올바른 방법만 쓸 수 없다던 나유타가 동료들이 미친 짓이라 만류함에도 분신들을 육벽으로 소모해 퀸 타격의 틈을 만든다.

### D1__076__014 (A3_0539)

- 원 rationale: 상태: 기업간 비교를 말하며 잉그리드가 미실리스를 미사일스라 부르고 엘리시온 발끝에도 못 따라가며 3대 회사 중 제일 구린 최하위라고 깎아내린다 / 선후·근거: coin_rush_show_down_00에서 드러난 기업 간 견제 발언으로 앞선 현재 기록이 없어 initial로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — coin_rush_show_down_00 L27~32: 잉그리드: 3대 회사의 최신 기술과 비전이 한 장소에 나열되면 자연스럽게 기업간의 비교가 되겠지. / 잉그리드: 음? 미사일스는 테트라보다 못하네? 뭐야, 미사일스는 엘리시온 발끝에도 못 따라가네? / 잉그리드: 3대 회사에서 미사일스가 제일 구리잖아. / 잉그리드: 같은 상황이 벌어진다는 거다. / 슈엔: 너··· 자연스럽게 미실리스를 최하위로 두네. / 잉그리드: ?? 아닌가?

### C1__138__026 (A3_0541)

- 원 rationale: 질문: 메이든([블랙로즈])이 솔로 플레이로 클리어하지 않은 단 하나의 보스 레이드는 무엇인가 / 답: 과거 엑시아 및 다른 파티원들과 함께 도전했다가 아직 마지막 페이즈를 보지 못하고 남겨 둔 보스 레이드(ice_dragon_saga_27 L88-L99) / 근거: 앞 장면의 미클리어 보스 레이드 1건 언급과 뒤 장면에서 엑시아가 메이든에게 '아직 우리 앞엔 클리어해야 할 레이드가 남아 있다고' 외쳤던 일을 상기시키며 이번엔 다 같이 마지막 페이즈를 보자고 하는 대사가 맞물린다.
- Neon record_whole:NOT_A_REVEAL — ice_dragon_saga_04 L54~55: 길로틴: 단 하나의 보스 레이드를 제외한 모든 보스 레이드를, / 길로틴: 솔로 플레이로 클리어했단 걸 말이다.
- Neon record_whole:NOT_A_REVEAL — ice_dragon_saga_27 L93~93: 엑시아: 아직 우리 앞엔- 클리어해야 할 레이드가 남아 있다고-
- Neon record_whole:NOT_A_REVEAL — ice_dragon_saga_27 L97~99: 엑시아: 이번엔- 레이드 마지막 페이즈- / 엑시아: 꼭 보는 거예요- / 엑시아: 다 같이- 말이죠-

### DR1__023__011 (A3_0543)

- 원 rationale: 상태: 참담한 심정으로 내려온 마리안이 닥터 마리아에게 기분을 털어놓고 싶었으나 물체를 바라보는 눈빛에 말과 감정을 삼킨다 / 선후·근거: 앞 기록 DR1__023__007 뒤 이어지는 maria-n_13에서 소통을 단념하고 감정을 삼키는 단절이 나타난다
- Neon relation_type:WRONG_RELATION_TYPE — maria-n_13 L398~399: 마리안은 닥터 마리아에게 이 기분을 털어놓고 싶었지만 / 언제나와 다름없는 물체를 바라보는 그 눈빛에 말과 감정을 삼킨다.

### D1__080__022 (A3_0546)

- 원 rationale: 상태: 홍련이 엔더슨과 자신들의 관계를 받아들이며 모처럼이니 잘 부탁한다고 청한다 / 선후·근거: 공식 연표 960인 chapter_49_09에서 홍련이 먼저 건넨 협력 청유다

### D1__192__001 (A3_0547)

- 원 rationale: 상태: 에닉의 허가 없이 아크 머신을 몰래 만들었다는 머스탱에게 트로니가 자신이 정비에 참여했다는 건 비밀로 해 달라고 요청한다 / 선후·근거: ark_ranger_23 L43-L51에서 트로니가 직접 비밀 유지를 요청한다

### C1__265__030 (A3_0549)

- 원 rationale: 질문: 오스왈드가 계속 지켜보게 한 구 V.T.C.의 연구실에는 무엇이 있으며 그가 의심한 인류의 배신자는 누구인가 / 답: V.T.C. 침식 연구 관련 보고서가 있었으며 담당자가 '레드 ㅅ'으로 기록되어 있었다(old_tales_mini_memory_29 L2-L4) / 근거: 오스왈드의 구 V.T.C. 연구실 감시 지시가 To. O(오스왈드 수신) 보고 연작(old_tales_mini_memory_25~29)으로 이어진다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — ark_guardian_19 L89~91: 오스왈드: 구 V.T.C.의 연구실 쪽은 어떻게 되었습니까. / 오스왈드: ···알겠습니다. 계속 지켜봐 주십시오. / 오스왈드: 최악의 경우, 인류의 배신자가 있을지도 모르겠군요.
- Neon record_whole:CLUE_TO_CLUE_ONLY — old_tales_mini_memory_29 L2~5: 이곳의 주인의 단서로 보이는 무언가를 찾았습니다. / V.T.C. 침식 연구 관련 보고서인데 / 담당자가 레드 ㅅ / (임시 저장된 메시지입니다.)

### D1__040__081 (A3_0551)

- 원 rationale: 상태: 사쿠라가 도반 부사령관이 양산형 니케로 구성된 선발대를 아우터 림에 보냈다고 전한다 / 선후·근거: main_23_12(연표 480) 직전의 선발대 파견을 전언으로 말하며 파견 시점이 특정되지 않으므로 standalone으로 둔다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — main_23_12 L9~11: 아우터 림 주민: 도반 그게 우릴 가만히 놔두겠습니까? / 아우터 림 주민: 아우터 림을 쓸어버리는 게 삶의 목적인 놈인데! / 사쿠라: 도반 부사령관이 아우터 림에 선발대를 보냈다고 하더군요. 양산형 니케로 구성된.
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — main_23_12 L57~57: 콘실리에리: 50기 정도 더 준비 중이라고 들었습니다. 20기는 지금 도반이 직접 이끌고 아우터 림으로 향했다고 합니다.

### D1__100__016 (A3_0553)

- 원 rationale: 상태: 마스트가 프림을 동료라 부르며 다음 동료를 찾아가자고 청하고 프림이 호응해 둘이 어깨동무를 하며 함께 모험에 나선다 / 선후·근거: golden_ship_03에서 상호 수락과 동행 지문으로 동료 관계가 성립한다
- Neon record_whole:SAME_STATE_SPLIT — golden_ship_03 L67~74: 프림: ···나눠 가지면. 더. 좋음. / 프림: 안 됨? / 마스트: 그럼. 당연히 나눠 가져야지! / 마스트: 선장 양반에게 주기로 한 걸 제외하고, / 마스트: 내 몫에서 반을 떼어 주겠수다! / 프림: !! / 프림: 그렇게나. 많이? / 마스트: 당연한 거 아니요! 보물이 있다면 당연히 정당하게 나눠야 하지 않겠수!
- Neon record_whole:SAME_STATE_SPLIT — golden_ship_03 L74~75: 마스트: 당연한 거 아니요! 보물이 있다면 당연히 정당하게 나눠야 하지 않겠수! / 마스트: 우린 동료니까!
- Neon record_whole:SAME_STATE_SPLIT — golden_ship_03 L84~84: 프림과 마스트는 어느새 어깨동무를 하며 앞으로 나아갔다.

### D1__152__035 (A3_0555)

- 원 rationale: 상태: 티아가 마르차나가 졸업 여행을 함께해 준 덕분에 도마뱀도 직접 보고 좋은 친구들과 소중한 추억을 쌓을 수 있었다며 감사를 전한다 / 선후·근거: 같은 장면 앞 기록 D1__152__033에 이어 마르차나의 졸업 축하 말을 들은 뒤 감사를 고백한다
- Neon record_whole:SAME_STATE_SPLIT — wave_to_you_26 L103~105: 티아: 선생님이랑 저희도 꽤 오래 같이 지냈잖아요~? / 티아: 그래서 드리고 싶었어요. / 티아: 저희 마음이에요~!
- Neon record_whole:SAME_STATE_SPLIT — wave_to_you_26 L149~150: 티아: 다 선생님 덕분이에요. / 티아: 감사해요, 선생님.
- Neon record_whole:SAME_STATE_SPLIT — wave_to_you_27 L56~56: 티아: 선생님, 그동안 감사했습니다~!

### D1__063__023 (A3_0557)

- 원 rationale: 상태: 그레텔이 과거 원래 말하는 것을 좋아하지 않는 자신을 위해 늘 헨젤이 생각을 대신 얘기해 주었고, 헨젤이 포기하지 않은 덕분에 자신이 살아날 수 있었다고 말한다 / 선후·근거: gingerbreadhouse_09와 gingerbreadhouse_13에서 그레텔이 회고한 과거 헨젤→그레텔 방향의 배려·구원이며 성립 장면이 특정되지 않아 standalone으로 둔다
- Neon anchor:ANCHOR_INVALID — gingerbreadhouse_09 L54~55: 그레텔은 긴 이야기를 시작했다. / 오래전. 궤도 엘리베이터.

### D1__094__021 (A3_0559)

- 원 rationale: 상태: 지휘관이 내일 D와 만나 연습하기로 했다고 말한다 / 선후·근거: 앞 기록 D1__094__019(연표 590 직후) 이후 K가 프리랜서가 된 lord_for_justice_14(연표 681) 뒤의 k_01·02 시점에 두 사람의 연습 약속이 이어진다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — k_01 L141~141: 별 건 없고··· 아. D랑 만나서 연습 하기로 했다.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — k_01 L144~145: K: 연습? / K: 아아, 그 부부 설정 말이지?
- Neon bidirectional:BIDIRECTIONAL_WRONG — k_01 L139~139: K: ···지휘관. 내일 뭐 하냐?
- Neon bidirectional:BIDIRECTIONAL_WRONG — k_01 L141~141: 별 건 없고··· 아. D랑 만나서 연습 하기로 했다.
- Neon subject:DIRECTION_REVERSED — k_01 L141~141: 별 건 없고··· 아. D랑 만나서 연습 하기로 했다.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — lord_for_justice_14 L22~23: K: 나 이제 어··· 프리랜서라고 해야되나? / K: 뭐 그런 게 돼서, 너 좀 도와줄까 하는데.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — k_02 L65~67: D: ···너는? / K: 나는 그거잖냐, 프리랜서. / K: 맨날 일이 있는 게 아니라서 지금은 쉬는 중.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — kill_the_lord_05 L96~96: 로산나: 그래도 부부 위장은 좀 열받는데?

### D1__162__060 (A3_0565)

- 원 rationale: 상태: 네온이 더는 못 견디겠다며 여기까지라고 선언해 두 사람의 질의응답이 중단된다 / 선후·근거: 같은 장면에서 수락으로 시작된 문답이 네온의 중단 선언으로 끝난다
- Neon bidirectional:BIDIRECTIONAL_WRONG — vesti_01 L133~138: 네온: ··· ···스승님. 아무래도 전 여기까지인가 봐요. / 네온: 갑자기 무념무상의 경지가···. / 네온: 아니, 회의감이···. 아니, 상대적 박탈감이···. / 네온: 죄송합니다. 아무튼 더는 못 견디겠어요! / 베스티: 지, 지휘관님···. / 베스티: 혹시 나 또 뭔가 잘못했어?

### D1__069__056 (A3_0569)

- 원 rationale: 상태: 다음 주 촬영 일정만 지키는 조건으로 일주일간 연습실을 비우고 연기력을 키워 오겠다는 민트의 요청을 프리카가 받아들여 일주일 안에 납득할 만한 연기를 보여주면 반대하지 않기로 합의하고 민트가 준비하러 나선다 / 선후·근거: 연표 번호가 없는 개인 에피소드 mint_00 회상 장면에서 요청·수락과 출발로 조건부 협력이 성립한다
- Neon temporal_anchor:ANCHOR_INVALID — mint_00 L54~54: 이틀 전.
- Neon temporal_anchor:ANCHOR_INVALID — mint_00 L113~114: 프리카: 알았어. / 프리카: 일주일 만에 우리가 납득할 만한 연기를 보여주면 반대하지 않을게.

### DR1__011__026 (A3_0577)

- 원 rationale: 상태: 리틀 머메이드가 에이브(그레이브)는 틀리지 않는다며 에이브의 말을 믿는다 / 선후·근거: 회상 구간의 발화로 성립 시점을 특정할 수 없어 독립 기록으로 둔다
- Neon temporal_anchor:ANCHOR_INVALID — mudfish_13 L9~9: 한 시간 전.
- Neon temporal_anchor:ANCHOR_INVALID — mudfish_13 L31~32: 리틀 머메이드: [있을 거야.] / 리틀 머메이드: [에이브는 틀리지 않으니까.]
- Neon temporal_anchor:ANCHOR_INVALID — mudfish_13 L35~35: 현재.
- Neon anchor:ANCHOR_INVALID — mudfish_13 L9~9: 한 시간 전.

### DR1__021__016 (A3_0579)

- 원 rationale: 상태: 노라의 과거 주소 좌표로 다음 역을 바꾸자는 디젤의 제안에 솔린이 찬성하여 브리드·지휘관 등 일행과 함께 노라의 집으로 향하기로 행선지를 정한다 / 선후·근거: 아까 객실에서 나눈 대화 회상 안에서 앞 기록 DR1__021__015의 바람에 이어 찬성을 표하고 일행 전원이 동의해 행선지 변경이 결정된다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — terminus_ticket_21 L51~51: 디젤: 다음 역으로 가요.
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — terminus_ticket_21 L65~67: 솔린: 그게, 할매를 조금이라도 더 오래 살게 할 방법인 거지? / 솔린: ···할매의 진짜 꿈을 이뤄줄 수 있다면. / 솔린: 난 찬성이야.
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — terminus_ticket_21 L89~89: 디젤: ···네!

### DR1__012__042 (A3_0583)

- 원 rationale: 상태: 엔더슨이 갓데스 스쿼드 대원들은 자신과 릴리바이스가 키운 녀석들이라며 다른 생각을 할 리 없다고 신뢰를 드러낸다 / 선후·근거: ark_guardian_18에서 밀봉 3차 종료에 관한 대원들의 뜻을 두고 현재의 신뢰를 말한다
- Neon subject:WRONG_SUBJECT — ark_guardian_18 L3~3: 갓데스 스쿼드, 지휘관의 방.
- Neon subject:WRONG_SUBJECT — ark_guardian_18 L17~17: 릴리바이스: 갓데스 스쿼드의 지휘관을 치료 명목으로 데려가서 실험체로 쓰려고 했던 것들이에요.
- Neon subject:WRONG_SUBJECT — ark_guardian_18 L40~42: 지휘관: 무슨 소리야. / 지휘관: 나랑 네가 키운 녀석들이야. / 지휘관: 다른 생각을 할 리가 없지.
- Neon claimants:WRONG_CLAIMANT — ark_guardian_18 L17~17: 릴리바이스: 갓데스 스쿼드의 지휘관을 치료 명목으로 데려가서 실험체로 쓰려고 했던 것들이에요.
- Neon claimants:WRONG_CLAIMANT — ark_guardian_18 L40~42: 지휘관: 무슨 소리야. / 지휘관: 나랑 네가 키운 녀석들이야. / 지휘관: 다른 생각을 할 리가 없지.

### DR1__001__072 (A3_0586)

- 원 rationale: 상태: 마리안이 아무 도움도 안 되고 곤란하게만 만드는 자신을 지휘관도 귀찮아했다고 여긴다 / 선후·근거: second_affection_11에서 지휘관의 과거 태도를 마리안이 추측해 말하나 성립 시점 근거 없이 독립으로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — second_affection_11 L75~77: 마리안: 귀찮은 거 맞잖아요. / 마리안: 지휘관이나, 그 하얀 사람들처럼 제가 귀찮잖아요. / 마리안: 아무 도움도 안 되면서, 곤란하게만 만드니까.

### C1__263__012 (A3_0587)

- 원 rationale: 질문: 함께 눈물 날 정도로 웃었던 동료들인데 왜 에이브는 그들을 기억하지 못하고 '모르는 얼굴'이라 부르는가 / 답: 인간들이 머리를 열어 헤집는 바람에 물리적으로 뇌가 망가져 과거의 기억이 많이 날아갔기 때문이다(grave_01 L69-L75, L88) / 근거: 에이브(그레이브)가 과거 동료들을 기억하지 못하고 '모르는 얼굴'이라 부르며, grave_01에서 그레이브가 인간들에게 뇌를 헤집혀 물리적으로 뇌가 망가졌을 때 신데렐라를 구해야 한다는 기억 외의 옛날 기억이 많이 날아갔다고 밝힌다.
- Neon record_whole:NOT_A_REVEAL — old_tales_dialog_17 L3~6: 에이브: 내용, 잘 기억나지, 않지만. / 에이브: 나, 신데렐라, 있었다. / 에이브: 그리고 모르는 얼굴, 셋, 있었다. / 에이브: 그 중에, 둘은, 똑같이, 생겼다.
- Neon record_whole:NOT_A_REVEAL — grave_01 L69~69: 그레이브: 물리적으로 뇌가 망가진 거다.
- Neon record_whole:NOT_A_REVEAL — grave_01 L88~89: 그레이브: 하지만 그때 옛날 기억 많이 날아갔다. / 그레이브: 그때 갖고 있었던 지식도 많이 잃어버렸다.

### D1__030__046 (A3_0598)

- 원 rationale: 상태: 라플라스가 히어로 복귀와 회복이 버드 보이(지휘관)의 도움 덕분이라며 거듭 감사하고 은혜를 잊지 않고 갚겠다며 큰일이 있으면 언제든 자신을 부르라고 다짐함 / 선후·근거: 지금부터 함께 행동하기로 한 첫 만남(D1__030__040) 이후 함께 작전·회복을 거치며 버드 보이라 부르고 감사를 표함
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — blabla_laplace_001 L16~16: 지금부터 너와 함께 행동하기로 했다!
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — main_17_18 L142~143: 라플라스: 역시 그랬군!  고맙다. 버드 보이. / 라플라스: 우리가 히어로로서 부활할 수 있도록 도와주다니. 언젠가 이 은혜는 꼭 갚겠다!
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — laplace_03 L17~17: 라플라스: 하하하! 이게 다 버드 보이 네 덕분이다.

### D1__169__027 (A3_0605)

- 원 rationale: 상태: 폴리가 방주 내 어두운 세력들을 통솔하는 언더월드 퀸이 교묘하게 법망을 피해 거친 일들을 하고 있어 A.C.P.U.에서도 눈여겨보고 있다고 밝힌다 / 선후·근거: main_22_07 L8-L11에서 현재 A.C.P.U.의 주시 상태를 말한다

### D1__154__064 (A3_0608)

- 원 rationale: 상태: 슈엔이 자신의 직접적인 계약 제안 뒤에 경비 팀장이 연락도 받지 않고 잠적하여 계약을 거절했다고 주장한다 / 선후·근거: 앞선 계약 제안 주장 직후 경비 팀장이 연락을 끊고 잠적해 거절한 경위를 함께 밝힌다
- Neon progression:FALSE_CHANGE — coin_rush_show_down_25 L152~157: 슈엔: 야. 너 내가 그렇게 칭찬해줬는데 은혜를 이딴식으로 갚아? / 경비 팀장: ···뭐라고? / 슈엔: [미실리스의 발톱 때 수준의 기술]이라는 말이 얼마나 극찬인 줄 모르지? / 슈엔: [돈 좀 쥐여주고 보내]라는 말은 계약하자는 얘기라고. / 슈엔: 이 내가 직접 계약을 제안했는데, 거절한 건 너잖아. / 슈엔: 연락도 안 받고 잠적해버렸으면서 무슨···.
- Neon prev_link_ids:FALSE_CHANGE — coin_rush_show_down_25 L152~157: 슈엔: 야. 너 내가 그렇게 칭찬해줬는데 은혜를 이딴식으로 갚아? / 경비 팀장: ···뭐라고? / 슈엔: [미실리스의 발톱 때 수준의 기술]이라는 말이 얼마나 극찬인 줄 모르지? / 슈엔: [돈 좀 쥐여주고 보내]라는 말은 계약하자는 얘기라고. / 슈엔: 이 내가 직접 계약을 제안했는데, 거절한 건 너잖아. / 슈엔: 연락도 안 받고 잠적해버렸으면서 무슨···.
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — coin_rush_show_down_25 L152~157: 슈엔: 야. 너 내가 그렇게 칭찬해줬는데 은혜를 이딴식으로 갚아? / 경비 팀장: ···뭐라고? / 슈엔: [미실리스의 발톱 때 수준의 기술]이라는 말이 얼마나 극찬인 줄 모르지? / 슈엔: [돈 좀 쥐여주고 보내]라는 말은 계약하자는 얘기라고. / 슈엔: 이 내가 직접 계약을 제안했는데, 거절한 건 너잖아. / 슈엔: 연락도 안 받고 잠적해버렸으면서 무슨···.
- Neon anchor:ANCHOR_INVALID — coin_rush_show_down_25 L155~157: 슈엔: [돈 좀 쥐여주고 보내]라는 말은 계약하자는 얘기라고. / 슈엔: 이 내가 직접 계약을 제안했는데, 거절한 건 너잖아. / 슈엔: 연락도 안 받고 잠적해버렸으면서 무슨···.

### DR1__005__009 (A3_0610)

- 원 rationale: 상태: 퀸과 마리안이 이미 각자 별도의 진화 방법을 택해 현재 더는 동일한 존재가 아니다 / 선후·근거: chapter_50_00 지문에서 두 개체의 분화된 현재 상태가 직접 확인된다

### B1__event_lost_relics__white_memory__part_002__015 (A3_0612)

- 원 rationale: 스노우 화이트가 '언니'라 부르며 꽃에서 이름이 유래했다고 말한 회상 속 대화 상대로, 같은 장면 끝에서 그 꽃과 같은 이름을 지닌 그녀가 [릴리바이스]임이 직접 밝혀진다.
- Neon record_whole:FALSE_IDENTITY_REVEAL — white_memory_page_1001318 L2~4: 스노우 화이트는 [그녀]가 좋았다. / 그녀와 함께하는 모든 시간을 좋아했다. / 그중 가장 좋아했던 건, 그녀를 닮은 꽃이 가득한 들판 위에서 그녀와 이야기를 할 때였다.
- Neon record_whole:FALSE_IDENTITY_REVEAL — white_memory_page_1001318 L17~18: 아니다. / 그 꽃은 그녀의 이름대로 그녀를 가장 닮았다.
- Neon record_whole:FALSE_IDENTITY_REVEAL — white_memory_page_1001318 L34~34: [릴리바이스].

### D1__054__050 (A3_0615)

- 원 rationale: 상태: 그레이브가 갓데스와 너무 만나고 싶지만 신데렐라가 깨어나 할 일이 우선이라며 망가지지 않게 조심해 빌려 쓴 세븐스 드워프를 스노우 화이트에게 전해 달라고 라피에게 맡긴다 / 선후·근거: main_33_00 안의 회상 장면으로 실제 전달 대화 시점의 별도 anchor 장면이 없고 관짝이_02와의 연표 순서도 특정되지 않아 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — main_32_05 L16~16: 그레이브: 맡아두고 있는 것뿐.
- Neon record_whole:SAME_STATE_SPLIT — main_32_05 L20~22: 그레이브: 만나서 돌려줘야 한다. / 그레이브: 그런데 만나지 못했다. / 그레이브: 만나고 싶다. 만나게 해 다오.
- Neon record_whole:SAME_STATE_SPLIT — 관짝이_02 L61~61:     지금은 어쩔 수 없이 빌려 쓰고 있는 것이지만
- Neon record_whole:SAME_STATE_SPLIT — 관짝이_02 L70~70:     최대한 아무런 흠집 없이 돌려주고 싶어서였다
- Neon record_whole:SAME_STATE_SPLIT — main_33_00 L133~141: 라피: 스노우 화이트에게 돌려줘야 한다며. / 그레이브: 신데렐라 깨어났다. / 그레이브: 우린 할 일 있다. / 그레이브: 갓데스와 너무 만나고 싶지만, 할 일이 우선순위 더 높다. / 그레이브: 너희, 갓데스와 계속 닿아있다. / 그레이브: 전해줘라. / 라피: 네가 사용하는 무기 아니었어? / 그레이브: 빌려 쓴 것. / 그레이브: 망가지지 않게 조심했다.

### D1__020__001 (A3_0618)

- 원 rationale: 상태: 노벨에 따르면 아우터 림은 이그조틱 스쿼드를 제외하고는 니케에게 큰 반발심을 가지고 있는 장소다 / 선후·근거: main_09_13(연표 260)에서 노벨이 아우터 림의 성향을 설명한다
- Neon relation_type:WRONG_RELATION_TYPE — main_09_13 L439~439: 노벨: 특히 아우터 림은 이그조틱 스쿼드를 제외하고는 니케에게 큰 반발심을 가지고 있는 장소인 것입니다.

### C1__093__012 (A3_0620)

- 원 rationale: 질문: 랩쳐도 니케도 인간도 아닌 피노키오는 자신이 무엇인지 고민한 끝에 어떤 답을 얻는가 / 답: 외형 같은 건 아무 상관없고 중요한 건 마음이라는 답을 스스로 얻는다(chapter_50_12 L125-L129). 피노키오가 실제로 무엇인지(정체)는 밝혀지지 않는다 / 근거: 같은 인물이 슈트가 벗겨진 아저씨(랩칠리언)를 랩쳐들이 공격하지 않고 돌보는 것을 본 뒤 "이제 확실히 알았단다"라며 고민의 답을 말한다. 정체가 아니라 스스로 정한 답이라 간접 연결이다.
- Neon record_whole:NOT_A_REVEAL — chapter_50_11 L31~33: 랩칠리언: 피노키오야. 아직 고민하고 있니? / 피노키오: 응. 나는 아직 고민하고 있단다. / 피노키오: 나는 대체 뭔지 계속 고민된단다.
- Neon record_whole:NOT_A_REVEAL — chapter_50_12 L125~129: 피노키오: ···알았단다. / 피노키오: 이제 확실히 알았단다. / 피노키오: 외형 같은 건 아무 상관없단다! / 피노키오: 중요한 건! / 피노키오: 마음이란다!

### D1__159__056 (A3_0631)

- 원 rationale: 상태: 미카가 한 번은 더 와주겠다고 하고 떠난 솔린을 두고 새 친구가 생겼다며 기뻐하고 뒤에도 솔린과 친구 사이이며 손님 없는 거 아니냐며 한 번씩 놀러 온다고 소개한다 / 선후·근거: 앞 기록 D1__159__055의 첫 반가움에서 같은 장면 후반에 친구 인식으로 바뀌고 뒤 장면인 toy_shop_11에서도 같은 친구 상태가 이어진다
- Neon progression:FALSE_CHANGE — toy_shop_00 L12~12: 미카: 헤헤. 우리 같이 어린 니케가 또 왔네요. 기뻐요!
- Neon progression:FALSE_CHANGE — toy_shop_00 L91~91: 미카: 우와아! 친구! 새 친구가 생겼어요!
- Neon progression:FALSE_CHANGE — toy_shop_11 L24~24: 미카: 네, 친구예요.

### D1__100__017 (A3_0636)

- 원 rationale: 상태: 마스트가 프림 등 일행을 위해서라도 반드시 자기 손으로 보물을 찾아내겠다고 다짐하며 함께 믿어 달라고 청한다 / 선후·근거: 같은 이야기의 선형 진행에서 03장면(D1__100__069)의 보물 배분 약속 뒤 12장면에서 보물 탐색 다짐이 이어진다
- Neon record_whole:SAME_STATE_SPLIT — golden_ship_03 L74~75: 마스트: 당연한 거 아니요! 보물이 있다면 당연히 정당하게 나눠야 하지 않겠수! / 마스트: 우린 동료니까!
- Neon record_whole:SAME_STATE_SPLIT — golden_ship_12 L34~37: 마스트: 나를 믿고 지상을 모험해 준 내 동료들을 위해서라도. / 마스트: 반드시 내 손으로 보물을 찾아내고 말 거요. / 마스트: 그러니 같이 믿어주쇼. / 마스트: 이 망루 위에 반드시 보물이 있을 거라고.
- Neon record_whole:SAME_STATE_SPLIT — golden_ship_12 L49~51: 프림: 보물. 있음. / 프림: 반드시. 있음. / 마스트: 프림 양반···.

### DR1__020__021 (A3_0639)

- 원 rationale: 상태: 벨벳이 시험 전에 연습도 해볼 겸 오늘부터 주인님인 지휘관의 전속 메이드를 체험해 보겠다고 제안한다 / 선후·근거: 개인 에피소드 속 어제 있었던 일의 회상 장면에서 전속 메이드 체험을 처음 제안한다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — velvet_01 L9~10: 순간 다시 머리가 아파오며, 뒤죽박죽이던 기억이··· 조금씩 맞춰지기 시작했다. / 그래, 그건 어제 있었던 일이다.
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — velvet_01 L37~38: 벨벳: 그래서 오늘부터 주인님 전속 메이드 체험해 보려고. / 벨벳: 시험 전에 연습도 해볼 겸♥

### D1__148__073 (A3_0646)

- 원 rationale: 상태: 아들이 평생 아버지를 흉내 내며 회사를 이어받는 것이 죽을 만큼 재밌지 않냐는 한슨의 말에 머스탱이 기계 장치를 낚아채 벽에 던져 부수고 어디 한번 해보라며 신분 승계에 동의한다 / 선후·근거: 같은 회상 장면 앞 기록 D1__148__071·D1__148__072 뒤에 머스탱이 장치를 부수고 승낙해 합의가 이루어진다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — star_anis_22 L29~30: 현재. T.T. STAR 공연까지 2시간 전. / 테트라 라인 임원진용 병원.
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — star_anis_23 L110~116: 머스탱이 한슨의 손에 들린 기계 장치를 빠르게 낚아챈다. / 벽을 향해 집어 던진다. 부서지며 내부의 액체가 흩날린다. / 머스탱: 엔터테인먼트!! / 머스탱: 재밌다! 재밌어! / 머스탱: 죽여주게 재밌군! / 머스탱: 그래! 어디 한번 해봐라! / 머스탱: 네가 말한, 모두에게 즐거움만 주는 엔터테인먼트라는 거! 해봐라!
- Neon anchor:ANCHOR_INVALID — star_anis_23 L159~160: 머스탱: World를 떠난 한슨에게 두 분에 대한 Story는 모두 전해 들었습니Da. / 머스탱: 그리고, 그 Deal 내용도 말이Jyo.

### D1__158__049 (A3_0648)

- 원 rationale: 상태: 김 간호사가 며칠 동안 보이지 않아 의사는 예상했던 일이라며 아마 방주로 갔을 것이라 짐작하고 홀로 병원을 지키기로 하여 두 사람의 병원 동반 협력이 끝난다 / 선후·근거: 예상했던 일이라며 방주행을 짐작하는 문구로 앞 기록 D1__158__047의 동반 치료 이후 협력 종료임이 확인된다
- Neon bidirectional:BIDIRECTIONAL_WRONG — 어느의사의수기_02 L2~6: 김 간호사가 며칠 동안 보이지 않는다.  / 예상했던 일이라 그런지 그렇게 놀랍지는 않다. / 아마 방주로 간 거겠지. / 오늘도 환자들은 지상 어딘가에 숨어있다가 우리 병원을 찾는다. / 환자가 오지 않는 그날까지 난 이 자리를 지킬 거다.

### D1__145__069 (A3_0649)

- 원 rationale: 상태: 엘리시온 하퍼가 앞으로 후계자 시험에 함께하지 못하게 됐다며 실제로 후계자 자리를 포기하고 엘리시온을 떠난다 / 선후·근거: 앞 기록 D1__145__068에서 자리를 버리겠다고 결론 내린 뒤 실제로 시험을 포기하고 나가는 회상 장면이 이어진다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — enter_heaven_07 L50~54: 잉그리드: 하퍼!! / 엘리시온 하퍼: ···잉그리드. 왔구나. / 잉그리드: 정말 이렇게 나가는 건가? / 엘리시온 하퍼: 그렇게 됐어. 미안. / 엘리시온 하퍼: 앞으로 시험에 함께하지 못하게 됐네.
- Neon anchor:ANCHOR_INVALID — enter_heaven_07 L47~49: E.H.: 그리고··· 결론을 내렸어. / E.H.: 엘리시온의 후계자가 그래서는 안되는 거라면. / E.H.: 이 자리를 버리겠다고.
- Neon anchor:ANCHOR_INVALID — enter_heaven_07 L50~54: 잉그리드: 하퍼!! / 엘리시온 하퍼: ···잉그리드. 왔구나. / 잉그리드: 정말 이렇게 나가는 건가? / 엘리시온 하퍼: 그렇게 됐어. 미안. / 엘리시온 하퍼: 앞으로 시험에 함께하지 못하게 됐네.

### DR1__020__041 (A3_0651)

- 원 rationale: 상태: 구원의 성화를 만든 교주가 자신의 엄마였고 바이러스로 방주를 정화할 것이라는 말을 들은 데이파라가 엄마가 저지른 죄를 자신이 어떻게든 하겠다고 다짐한다 / 선후·근거: 수기 회상 장면(reborn_evil_15)의 다짐이나 정확한 시점 문구가 없어 독립 기록으로 두며, 같은 가족 일상을 공유하는 기록(reborn_evil_14, reborn_evil_17)과 결합해 엄마가 엘세리아 나인임이 이어진다

### D1__074__032 (A3_0656)

- 원 rationale: 상태: 엔더슨이 방주의 핵심 기술에 대한 권한을 자신이 아니라 버닝엄이 가지고 있다고 밝힌다 / 선후·근거: 연표 870인 main_44_09 L78-L79에서 제3자인 엔더슨이 버닝엄의 방주 핵심 기술 관할 권한을 진술해 독립(standalone)으로 둔다

### D1__079__018 (A3_0658)

- 원 rationale: 상태: 선대 머스탱은 죽은 프리티의 몸을 중앙 정부가 필요하다고 해서 넘겨주었다고 말한다 / 선후·근거: star_anis_05 이전 과거에 바디를 넘겨준 시점을 특정할 수 없으므로 독립 기록으로 둔다

### D1__154__041 (A3_0660)

- 원 rationale: 상태: 길티가 이미 독방의 문이 열렸고 갱생 판결도 나서 이제 지휘관과 쭉 같이 있어야 한다고 말한다 / 선후·근거: 같은 이야기 앞 기록 D1__154__039의 갱생 후 약속에 이어지는 guilty_04에서 앞으로 함께 지내게 된 상태를 말한다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — guilty_04 L205~210: 길티: 이런 걸 다 물어보고··· 벌써 믿음이 흔들린 거야···? / 길티: 그러지 마아···. / 길티가 엄지손가락으로 내 손 등을 살살 문질렀다. / 길티: 이미 독방의 문은 열렸고··· 갱생 판결도 나서··· 나 이제 교관이랑 쭉···. / 길티: 같이 있어야 하는데···. / 길티: 그래도··· 내 대답이 듣고 싶어?

### DR1__012__039 (A3_0664)

- 원 rationale: 상태: 연락이 두절된 지휘관(엔더슨)과 릴리스를 두고 홍련이 두 사람을 스쿼드의 '수뇌부'라 지칭하며 당했을 가능성을 말한다 / 선후·근거: red_ash_23에서 홍련이 지휘관을 스쿼드 수뇌부로 부른다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — red_ash_23 L18~21: 라푼젤: 지휘관과 릴리스는 언제 합류 가능하죠? / 도로시: ···현재 연락이 두절된 상태에요. / 도로시: 긴급 연락을 계속 넣고 있는데, 반응이 없어요. / 홍련: 최악의 경우, 수뇌부가 당했을 가능성도 있겠군.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — red_ash_21 L2~5: 도로시: 상부에서 긴급 호출이요? / 지휘관: 그래. / 도로시: 릴리스와 지휘관만? / 릴리바이스: 응. 지휘권자만 불렀어.

### C1__243__012 (A3_0675)

- 원 rationale: 질문: 레드 후드가 방주를 지키는 작전의 극초반밖에 겪지 못하게 만든 '개인 사정'은 무엇인가 / 답: 심각한 침식으로 방아쇠를 당기려 하면 침식이 악화되어 갓데스 스쿼드로 돌아가지 못했다(red_ash_17 L49-L63) / 근거: red_ash_17의 질의응답은 방주 수호 작전 참전 이전 두 달 동안 복귀하지 않은 이유를 다룬다. 병세는 같지만 그 불참 경위를 작전 초반 뒤의 이탈에 적용하는 것이라 가능성이다(직접 근거는 C1__243__013).

### D1__083__015 (A3_0678)

- 원 rationale: 상태: 릴리바이스가 유언 영상에서 지휘관(엔더슨)을 만나 함께 인류를 위해 싸웠다고 회고한다 / 선후·근거: 유언 녹음 장면(red_ash_lost_20 L13)과 사후 재생 장면(over_zone_00 L11)에 동일한 회고가 나오며 성립 시점을 특정하지 않아 독립으로 둔다
- Neon bidirectional:BIDIRECTIONAL_WRONG — over_zone_00 L11~11: 릴리바이스: 지휘관을 만나 인류를 위해 싸웠고, 많은 이들의 희망이 되었지.
- Neon bidirectional:BIDIRECTIONAL_WRONG — red_ash_lost_20 L13~13: 릴리바이스: 지휘관을 만나 인류를 위해 싸웠고, 많은 이들의 희망이 되었지.

### D1__095__063 (A3_0679)

- 원 rationale: 상태: 이벤트 전날 밤 부담 갖지 말라며 마음으로 응원하겠다는 누아르 등에게 지휘관이 고맙다고 답한다 / 선후·근거: 같은 이야기 앞 기록 D1__095__059의 참가 수락 뒤 이벤트 전날 밤 메시지에서 지휘관이 고마움을 답한다
- Neon subject:DIRECTION_REVERSED — blabla_bunnyx777_002 L12~13:   [MSG SENDER="누아르"] /     숙소까지 데려다 주셔서 감사드려요
- Neon subject:DIRECTION_REVERSED — blabla_bunnyx777_002 L54~55:   [MSG SENDER="누아르"] /     점장님께서 저희를 위해 참가해주신 것만으로도 너무 감사한걸요
- Neon subject:DIRECTION_REVERSED — blabla_bunnyx777_002 L69~70:   [MSG SENDER="누아르"] /     마음으로 응원하고 있을게요ㅠㅠ
- Neon target:DIRECTION_REVERSED — blabla_bunnyx777_002 L12~13:   [MSG SENDER="누아르"] /     숙소까지 데려다 주셔서 감사드려요
- Neon target:DIRECTION_REVERSED — blabla_bunnyx777_002 L54~55:   [MSG SENDER="누아르"] /     점장님께서 저희를 위해 참가해주신 것만으로도 너무 감사한걸요
- Neon claimants:WRONG_CLAIMANT — blabla_bunnyx777_002 L12~13:   [MSG SENDER="누아르"] /     숙소까지 데려다 주셔서 감사드려요
- Neon claimants:WRONG_CLAIMANT — blabla_bunnyx777_002 L54~55:   [MSG SENDER="누아르"] /     점장님께서 저희를 위해 참가해주신 것만으로도 너무 감사한걸요
- Neon claimants:WRONG_CLAIMANT — blabla_bunnyx777_002 L69~70:   [MSG SENDER="누아르"] /     마음으로 응원하고 있을게요ㅠㅠ

### D1__198__007 (A3_0681)

- 원 rationale: 상태: 택티컬티택이 대를 위한 소의 희생이라는 선택지에 부친의 그런 방식이 너무나 싫었으나 막상 그 상황이 되니 자신도 같은 선택을 해버린다고 말한다 / 선후·근거: 장면 내 기억 소거 발언 결합으로 화자를 잉그리드로 특정하므로 가능성으로 두며 과거 반감의 성립 시점이 특정되지 않는 선택지 갈래의 독립 기록이다

### D1__074__005 (A3_0692)

- 원 rationale: 상태: 라피의 '세븐스 드워프 자매! 출격이야!' 호명에 스노우 화이트가 '좋다!'라고 즉각 수락하며 두 사람의 호칭 호응과 공동 출격 협력이 성립한다 / 선후·근거: chapter_48_05 L52-L54에서 라피의 외침(L53) 직후 스노우 화이트의 수락(L54)으로 쌍방 협력이 확인된다

### D1__074__039 (A3_0695)

- 원 rationale: 상태: 세실이 지휘관이 잠깐이라고는 해도 에덴에 머무르게 되어 에덴의 공지방에 초대되었다며 제몫을 다해주길 기대한다고 말한다 / 선후·근거: 에덴_Notice_00 L3-L8, L15-L20에서 에덴 임시 체류에 관한 세실의 발언이 처음 제시된다
- Neon relation_type:WRONG_RELATION_TYPE — 에덴_Notice_00 L6~7:   [MSG SENDER="세실"] /     에덴의 공지방이에요
- Neon relation_type:WRONG_RELATION_TYPE — 에덴_Notice_00 L15~16:   [MSG SENDER="세실"] /     잠깐이라고는 해도 당신도 에덴에 머무르게 됐으니
- Neon relation_type:WRONG_RELATION_TYPE — 에덴_Notice_00 L18~19:   [MSG SENDER="세실"] /     모쪼록 제몫을 다해주길 기대할게요

### D1__050__029 (A3_0697)

- 원 rationale: 상태: 프레자일이 과거 리버린과 다시 한번 식스오와 일한다면 둘 다 죽기로 약속했다고 상기시키고(main_30_01 L62-L65), main_30_02에서도 그 일을 다시 하게 된다면 혼자 보내기엔 외로울 테니 자신도 같이 가겠다고 말한다(L44, L46) / 선후·근거: main_30_01과 main_30_02(연표 630) 이전 과거에 맺은 조건부 동반 사망 약속 회고로 성립 장면을 특정할 수 없어 독립 기록으로 둔다. 리버린을 원망해야 한다는 말(main_30_02 L45)은 프레자일의 판단이며 약속 내용이 아니다
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_30_01 L62~65: 프레자일: 우리 약속했지? / 프레자일: 다시 한번 더 식스오랑 일 한다면. / 철컥. / 프레자일: 둘 다 죽기로.
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_30_02 L44~46: 프레자일: 잘못은 그 일이 한 거니까···. 만약 다시 한번 더 그 일을 하게 된다면. / 프레자일: 그건 리버린의 의지일 테고, 그럼 저는 리버린을 원망해야죠. / 프레자일: 혼자 보내기엔 외로울 테니··· 그땐 저도 같이···.

### D1__081__006 (A3_0699)

- 원 rationale: 상태: 모두 정리했다며 다친 데 없는지 살피는 릴리바이스에게 스노우 화이트가 죽지 말라고 청하고 릴리바이스가 응이라고 답하여 죽지 않겠다는 약속이 성립한다 / 선후·근거: ark_guardian_14 회상 장면에서만 묘사된 교전 직후의 약속으로 별도 성립 장면이 원문에 없어 독립 기록으로 둔다
- Neon temporal_anchor:ANCHOR_INVALID — ark_guardian_14 L13~13: 생생한 기억이 떠오른다.
- Neon temporal_anchor:ANCHOR_INVALID — ark_guardian_14 L82~87: 릴리바이스: 조금, 후. 조금 걸렸지만, 다 정리했어. 어디 다친데 후우, 없지? / 스노우 화이트: ···언니. / 릴리바이스: 그래. 여기 있어. / 스노우 화이트: 죽지 마요. / 릴리바이스: ··· ···. / 릴리바이스: 응.

### D1__119__031 (A3_0704)

- 원 rationale: 상태: 엑시아가 메이든에게 우리의 동료가 되라고 먼저 권한다(아직 성립하지 않은 한 방향 제안이며 수락은 D1__119__032) / 선후·근거: d.ark_hero_07 회상 속 과거 제안으로 별도의 성립 장면이나 시점 문장이 없어 말한 장면 이전의 독립 기록으로 둔다

### D1__073__043 (A3_0709)

- 원 rationale: 상태: 지엔이 인류의 방주 이주가 결정된 뒤 이권 싸움 끝에 V.T.C.와 인류연합군이 반반씩 나누는 조건으로 중앙 정부로 통합했다고 설명한다 / 선후·근거: 과거 방주 이주 결정 시점의 통합 합의를 전하는 지엔의 회고 진술이므로 독립 기록으로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — main_43_14 L43~45: 지엔: 그러던 중 인류의 방주 이주가 결정되고, V.T.C.와 인류연합군은 중앙 정부로 통합하게 돼요. / 지엔: 인류를 위해 우리 모두의 힘을 합쳐야 할 때. 같은 말로 포장했지만 실제로는 이권 싸움 때문이죠. / 지엔: 사이좋게 반반씩 해먹는걸로 결정 났지만요.

### DR1__020__026 (A3_0710)

- 원 rationale: 상태: 메이드로서도 비밀 요원으로서도 필요하지 않다는 지휘관의 답에 벨벳이 자신은 주인님에게 그다지 쓸모가 없다며 대놓고 내치고 쓸모없이 버렸다고 말한다 / 선후·근거: 술자리 대화(velvet_03)에서 지휘관이 자신을 내쳤다는 불만을 제기한다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — velvet_03 L128~128:   [OPTION TEXT="그냥 널··· 소중히 해주고 싶었어."]
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — velvet_03 L151~155: 벨벳: 아아~ 이게 뭐야. / 벨벳: 주인님이 대놓고 이렇게 내칠 줄은 몰랐네. / 벨벳: 시간도 늦었고 갈 데도 없는데, 쓸모없이 버려진 벨벳은 어쩌나~ / 뭔가 변명을 하려 했으나, 취해서 제대로 되질 않는다. / 그렇다고 이대로 우는소리를 하는 벨벳을 내버려둘 수 없었던 나는.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — velvet_03 L158~158: 그대로 벨벳을 꽉 껴안았다.

### D1__085__004 (A3_0711)

- 원 rationale: 상태: 프리바티가 커플 입장권을 두고 자신과 지휘관은 커플이 아니라고 말한다 / 선후·근거: memories_teller_33 L35-L36의 진술이다. 아니스가 프리바티 혼자 사랑에 빠졌다고 본 D1__085__003과 함께 참일 수 있어 반박으로 잇지 않고 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — memories_teller_33 L35~36: 프리바티: 커, 커플 입장권이요? 커플? / 프리바티: 아, 아니잖··· 아요? 우리.

### D1__036__007 (A3_0713)

- 원 rationale: 상태: 스노우 화이트가 요한과 세실이 긍지 때문에 방주의 힘을 빌리지 않고 퀸을 죽이고 싶어 한다고 말한다 / 선후·근거: main_44_08에서 방주와의 협력에 대한 스노우 화이트의 진술로 처음 확인된다

### DI2__008__056 (A3_0717)

- 원 rationale: 상태: 모인 기념으로 함께 사진을 찍으며 태어나 처음 느껴보는 따뜻한 체온에 레이블의 마음이 빠르게 기울어 간다 / 선후·근거: 같은 회상 장면 안 앞 기록 DI2__008__055의 악수 뒤에 이어지는 기념 촬영에서 레이블의 호감이 깊어진다
- Neon temporal_anchor:ANCHOR_INVALID — sin_editor_10 L41~41: 어디서 본 듯한 익숙한 장면에, 소녀는 망설여졌어요.
- Neon temporal_anchor:ANCHOR_INVALID — sin_editor_10 L85~87: 태어나 처음 느껴보는 누군가의 체온. / 처음이기에 더 소중했고. / 소녀의 마음은 빠른 속도로 기울어 갔어요.

### D1__094__037 (A3_0719)

- 원 rationale: 상태: D가 임무와 돌발상황 대응을 위해 지휘관을 여보라 부르는 현재 부부 설정을 유지하고 있다고 밝힌다 / 선후·근거: 앞 기록 D1__094__019(연표 590 직후) 이후 X가 K의 처분을 지휘관에게 맡긴 lord_for_justice_12(연표 681)와 K가 지휘관 직속이 된 blabla_siegeperilous_001 다음 장면인 blabla_siegeperilous_002에서 우리의 현재 설정으로 이어진다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — lord_for_justice_12 L203~205: X: K의 처분을 자네에게 맡기겠네. / X: 죽이든, 기억을 지우든, 노예로 삼든, 모른 척하든. / X: 전부, 자네의 [선택]일세.
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_siegeperilous_001 L48~50:   [MSG SENDER="K"] /     이제 지휘관 직속이니까 /   [MSG_END]
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — blabla_siegeperilous_001 L48~50:   [MSG SENDER="K"] /     이제 지휘관 직속이니까 /   [MSG_END]
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — blabla_siegeperilous_002 L45~50:   [MSG SENDER="D"] /     너도 우리의 현재 설정을 알아야 /   [MSG_END] /   [MSG SENDER="D"] /     돌발상황에도 대응할 수 있어 /   [MSG_END]

### DR1__022__005 (A3_0722)

- 원 rationale: 상태: 아르카나가 웃으며 벤치를 떠난 에이미를 보며 십년감수했다며 하마터면 잃을 뻔했다고 안도한다 / 선후·근거: 학생 아르카나 경로인 2x2_love_1ch_22에서 쌍방 친구 지칭과 함께 드러난 아르카나의 일방 안도 감정이므로 나누어 독립 기록으로 둔다

### D1__178__026 (A3_0723)

- 원 rationale: 상태: 양산형 니케가 도로시가 로드급이 튀어나온 상황에서 자신의 목숨을 구해줬다고 말한다 / 선후·근거: over_zone_27 대화 직전에 일어난 구조 사실을 말한 것이며 별도 성립 장면이 없어 standalone으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — over_zone_27 L4~5: 도로시: 괜찮으신가요? / 양산형 니케: 구, 구해주셔서 감사합니다. 갑자기 여기서 로드급이 튀어나올 줄은 몰랐어요.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — over_zone_27 L35~35: 양산형 니케: 거기다 제 목숨까지 구해주셨으니, 제가 할 수 있는 거라면 뭐든 하겠습니다.

### D1__063__038 (A3_0728)

- 원 rationale: 상태: 그레텔이 예전에는 궤도 엘리베이터에서 떨어지기 전까지 함께 있기만 해도 서로의 생각을 알았고 서로가 또 다른 자신이었다고 회고한다 / 선후·근거: gingerbreadhouse_07에서 추락 이전 과거의 쌍방 일체감을 회고하나 성립 시점 장면이 특정되지 않아 standalone으로 둔다
- Neon bidirectional:BIDIRECTIONAL_WRONG — gingerbreadhouse_07 L64~65: 그레텔: 예전엔 함께 있기만 해도 서로의 생각을 알았는데, / 그레텔: ···궤도 엘리베이터에서 떨어져 다시 깨어난 다음부터,
- Neon bidirectional:BIDIRECTIONAL_WRONG — gingerbreadhouse_07 L70~70: 그레텔: 헨젤은 또 다른 그레텔이고, 그레텔은 또 다른 헨젤이었는데.

### D1__048__039 (A3_0737)

- 원 rationale: 상태: 지휘관이 자신들을 버리지 않고 구하러 올 것이라는 말에 해머링이 마이티 툴즈 선배들이 칭찬하고 믿으니 자신도 지휘관을 믿는다고 말한다 / 선후·근거: main_29_10 회상 구간의 발화이며 다른 신뢰 기록과 선후를 잇지 않아 standalone으로 둔다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — main_29_10 L92~93: 해머링: 저도 그럴 것 같슴다. / 해머링: 마이티 툴즈 선배들이 엄청 칭찬했슴다. 선배님들이 믿으니 저도 믿슴다.

### D1__034__018 (A3_0743)

- 원 rationale: 상태: 미러가 릴리스의 뇌에 남은 NIMPH가 현재도 계속해서 퀸을 공격하고 있다고 말한다 / 선후·근거: goddess_fall_22(연표 840) 시점에 진행 중인 공격 상태를 밝힌다
- Neon subject:WRONG_SUBJECT — goddess_fall_22 L81~84: 미러: 퀸께서는 릴리스의 뇌에 자신의 정보를 덮어썼지만. / 미러: 릴리스의 뇌에 남은 NIMPH가 계속 퀸을 공격하고 있거든요. / 미러: 물론 퀸께서 패배할 리는 없겠지만··· 불안 요소는 없애놓는 게 좋죠. / 미러: 아무튼 그걸 없애야, 퀸께서는 진정한 퀸이 될 수 있어요.

### C1__220__002 (A3_0750)

- 원 rationale: 질문: 소라가 쓰지 않는 클럽 커튼 뒤에 숨겨 두었다가 지휘관에게 들킨 '물건' 더미의 정체는 무엇인가 / 답: 소라가 지상에서 모아 몰래 밀반입한 구급약·의료 도구·식량·탐험 도구 등의 밀수 물자다(over_the_horizon_13 L94, L99, L106-L107) / 근거: seedy_club_07에서 소라가 지휘관이 이런 일에 말려드는 게 싫다며 '제 말 무슨 뜻인지 알죠?'라고 하자 지휘관이 못 본 걸로 하겠다고 넘어가는데, 이는 over_the_horizon_13에서 소라의 밀반입 물자를 확인하고 승리의 날개 호를 찾을 때까지 밀수를 모른 척 눈감아 주기로 한 설정과 맞물린다.

### DR1__013__032 (A3_0752)

- 원 rationale: 상태: 라푼젤이 피나는 도로시의 친구라고 말한다 / 선후·근거: over_zone_21(연표 70)의 제3자 라푼젤 진술로 사슬 밖에 둔다
- Neon record_whole:SAME_STATE_SPLIT — over_zone_21 L22~24: 라푼젤: 도로시가 만들어낸 존재인 만큼, 도로시의 상식 안에서만 [행동]하겠죠. / 라푼젤: 피나는 도로시의 친구예요. 옆에 두면 즐겁고 행복한 존재죠. / 라푼젤: 그 역할에 충실할 테니 자아를 잡아먹을 일은 일어나지 않을 거예요.

### D1__163__025 (A3_0753)

- 원 rationale: 상태: 율하가 오늘도 불여우가 부사령관 부관이니 뭐니 하면서 자신에게 이거 해라 저거 해라 시키고 이건 싫다 저건 싫다 했다고 전한다 / 선후·근거: blabla_yulha_003 메시지 이전에 받은 지시를 전하며 불여우 호칭만 나와 다른 장면과 결합해야 파피용임이 특정되므로 가능성·standalone으로 둔다
- Neon subject:EVIDENCE_NOT_SUPPORT — blabla_yulha_003 L49~49: 불여ㅕㅕㅕㅕㅕㅕㅕㅕㅕㅕ우ㅜㅜㅜ
- Neon subject:EVIDENCE_NOT_SUPPORT — blabla_yulha_003 L61~61: 부사려ㅕㅕㅕ엉관 부관이니 뭐니 하면서어

### D1__094__064 (A3_0754)

- 원 rationale: 상태: 다음 날 지휘관과 D가 실제로 만나 여보라 부르며 설정 연습을 진행한다 / 선후·근거: 앞 기록 D1__094__021의 내일 연습 예정 발언에 이어 다음 날인 k_02에서 연습이 실행된다
- Neon record_whole:SAME_STATE_SPLIT — kill_the_lord_03 L122~124: D: 그런 [설정] 이야. / D: 어떤 상황에서든 연기가 자연스러울 수 있도록, 최대한 많이 외워두는 게 좋을 거야. / 태블릿엔 우리가 연기할 부부에 대한 설정이 아주 자세하고도 빽빽이 쓰여있었다.
- Neon record_whole:SAME_STATE_SPLIT — k_02 L42~42: D: 네, 여보.
- Neon record_whole:SAME_STATE_SPLIT — k_02 L58~59: K: 야, D. 근데 너 이젠 평소에도 그 설정대로 하는 거야? / D: ···연습 중에 쉰다고 갑자기 방에 들어온 사람이 누구였지?

### D1__141__047 (A3_0763)

- 원 rationale: 상태: 도망가겠다는 파피용에게 세실이 안전 루트를 직접 짜 두었다며 더 이상은 안 된다고 붙잡지 않고 보내주어 인질 억류와 사역이 끝난다 / 선후·근거: 앞 기록 D1__141__046에서 일을 돕고 이사벨에게 안전 루트를 전해 받은 뒤 에덴에서 빠져나오기 직전 회상 시점에 일어난 일이다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — goddess_fall_21 L3~5: 그리고 에덴에서 빠져나오기 전의 일을 회상했다. / 파피용: 나는 도망갈 거야. / 세실: 그렇군요.

### D1__008__058 (A3_0769)

- 원 rationale: 상태: 미실리스를 빼 달라는 슈엔의 요청을 받아 엔더슨이 "이번 회의는 미실리스는 제외하고 진행하지."라고 정하고 실제로 미실리스 없이 회의를 진행한다. 슈엔이 미실리스를 대표해 낸 요청이 회의 진행에 반영된 장면이다 / 선후·근거: 같은 장면 neverland_01 L6의 전언 바로 뒤 L8에서 제외 결정이 이뤄진다
- Neon record_whole:SAME_STATE_SPLIT — neverland_01 L5~9: 잉그리드: 음? 근데 슈엔은 안 보이는군. / 엔더슨: 슈엔은 연말이라 바쁘다고 미실리스는 제외해 달라더군. / 머스탱: Oh-! 역시 슈엔은 방주 제일가는 Busy girl이군 Yo-! / 엔더슨: 그렇기 때문에, 이번 회의는 미실리스는 제외하고 진행하지. / 엔더슨: 지상 북부 기지 주변에서 온천장이 발견됐다고 하네.
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — neverland_01 L6~8: 엔더슨: 슈엔은 연말이라 바쁘다고 미실리스는 제외해 달라더군. / 머스탱: Oh-! 역시 슈엔은 방주 제일가는 Busy girl이군 Yo-! / 엔더슨: 그렇기 때문에, 이번 회의는 미실리스는 제외하고 진행하지.

### D1__201__067 (A3_0770)

- 원 rationale: 상태: 사쿠라의 항쟁 선포로 협력자가 진짜임을 깨달은 길로틴이 곤란해하다가, 무너뜨려야 할 적이 어디 있냐는 사쿠라의 물음에 오의를 쓸 때라며 달려가 자리를 피한다 / 선후·근거: 앞 기록 D1__201__065의 협력 호응 뒤에 현 장면(L100-L101, L107-L109, L121-L126, L141)의 이탈 행동이 이어진다
- Neon prev_link_ids:ROLEPLAY_LINKED_TO_CANON — wings_of_victory_04 L89~90: 길로틴: 그래. 사람은 언제나 도움이 된다. / 길로틴: 특히 일대다 전투에 능숙한 사람이라면, 아주 멋있지··· 아니, 큰 전력이 되지 않겠나.
- Neon prev_link_ids:ROLEPLAY_LINKED_TO_CANON — wings_of_victory_04 L107~109: 길로틴: 생각지 못하게 마주친 협력자가 [진짜]였다니. / 길로틴: 제 4의 벽을 무너뜨리는 이런 상황은 정말이지··· 큭. / 길로틴: 매번 날 참 곤란하게 만드는군.

### D1__176__015 (A3_0772)

- 원 rationale: 상태: 미러는 다시 저쪽으로 돌아가 버린 도로시 하나 정도로 현재 판도가 뒤집힐 리는 없다고 평가한다 / 선후·근거: chapter_50_01 L125-L126, L131, L133에서 상대편으로 돌아간 도로시에 대한 현재 전황 평가를 밝힌다

### D1__157__008 (A3_0774)

- 원 rationale: 상태: 신데렐라가 베르누이아가 헨젤과 그레텔을 위해 자신에게 힘을 가르쳐 주었다고 이해하며 긴 시간 가족들을 구해주고 아껴준 데 감사하고 더 이야기하지 못해 아쉬워한다 / 선후·근거: 어제 저녁 연구실 회상 장면에서 나를 지킬 힘을 가르쳐 준 뒤의 대화이므로 D1__157__005의 불안과 경계에서 감사와 호감으로 바뀌었다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — gingerbreadhouse_17 L101~102: 어제 저녁. 가출 계획을 듣기 전, 베르누이아의 연구실. / 신데렐라: 그러니까···.

### D1__071__010 (A3_0779)

- 원 rationale: 상태: 리버렐리오가 가짜 퀸을 잡기 위해 반쪽짜리 헬레틱인 레비아탄 측과 목적을 위해 잠시 협력하는 것이라면 참을 수 있다고 말한다 / 선후·근거: main_42_05(연표 850)에서 리버렐리오가 일시적 협력 관계를 언명한다
- Neon record_whole:SAME_STATE_SPLIT — main_42_05 L197~199: 리버렐리오: 협력하는 거네. / 리버렐리오: 인간, 유사 인간, 반쪽짜리 헬레틱이. / 리버렐리오: 가짜 퀸을 잡기 위해.
- Neon record_whole:SAME_STATE_SPLIT — main_42_05 L204~205: 리버렐리오: 하지만 목적을 위해 잠시 협력하는 거라면, 참을 수 있어. / 레비아탄: 우리가 참아주는 거야.

### D1__205__016 (A3_0781)

- 원 rationale: 상태: 토크쇼 발언으로 볼륨에게 공개사과를 요구하는 팬 백여 명의 시위가 테트라 본사 앞에서 열리고 볼륨과 매니저가 그 앞에서 해명한 정황으로 볼륨이 테트라 라인 소속임을 시사한다 / 선후·근거: volume_03에서 아나운서가 테트라 본사 앞 볼륨 시위 현장을 보도한다
- Neon claimants:WRONG_CLAIMANT — volume_03 L131~133: 아나운서: 다음은 연예계 소식입니다. 테트라 본사 앞, 볼륨의 시위 현장입니다. / 아나운서: 토크쇼 발언 때문인데요. 팬들 백여 명은 볼륨에게 공개사과를 요청했습니다. / 아나운서: 매니저와 볼륨은 팬들 앞에서 해명을 한 상태지만 팬들의 흥분은 좀처럼 가라앉지···.

### D1__015__032 (A3_0790)

- 원 rationale: 상태: 베스티의 회상 속에서 은화가 가장 완벽한 전술로 어떤 적과 상황에서도 반드시 완벽하게 승리해 내는 것이 자신들 앱솔루트라고 말하며 결속을 다진다 / 선후·근거: absolute_20의 과거 회상 장면으로 연표상 정확한 성립 시점을 특정하지 않고 독립 기록으로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — absolute_20 L60~66: 은화: 그러니까. / 은화: 쫄지 마. / 은화: 가장 완벽한 전술로, / 은화: 어떤 적이든, 어떤 상황이든···! / 은화: 반드시 완벽하게 승리해 내는 것. / 은화: 그것이 우리, / 은화: 앱솔루트다.

### D1__118__055 (A3_0792)

- 원 rationale: 상태: 차임이 마리안이 어제 자신과 탈로스에게도 사랑한다고 말했다고 회고한다 / 선후·근거: goddess_fall_05 회상 장면 안에서 그 전날의 일을 말한 것으로 성립 장면을 특정할 수 없어 독립 기록으로 둔다
- Neon supporting_evidence:QUOTE_CONTEXT_DISTORTED — goddess_fall_05 L43~46: 차임: 그러고 보니 저랑 탈로스한테도 어제 사랑한다고···. / T.A.L.O.S.: 그와 같은 직설적인 애정 표현은 처음 들어봤습니다. 좋았습니다. / 차임: 좋았냐? 응? / T.A.L.O.S.: 사랑합니다, 킬로.
- Neon anchor:ANCHOR_INVALID — goddess_fall_05 L43~46: 차임: 그러고 보니 저랑 탈로스한테도 어제 사랑한다고···. / T.A.L.O.S.: 그와 같은 직설적인 애정 표현은 처음 들어봤습니다. 좋았습니다. / 차임: 좋았냐? 응? / T.A.L.O.S.: 사랑합니다, 킬로.
- Neon anchor:ANCHOR_INVALID — eden_spear_12 L115~119: 마리안: 차임. / 마리안: 고마웠어요. / 마리안: 크라운도, 킬로도, 탈로스도. 모두. / 마리안: 너무 고마웠어요. / 마리안: 사랑해요.

### C1__050__028 (A3_0803)

- 원 rationale: 질문: 모더니아가 뻗은 마테리얼 H의 촉수가 라피의 배를 꿰뚫고도 왜 라피를 흡수하지 못했는가 / 답: 마테리얼 H(인디빌리아)는 니케의 NIMPH(378g)만 흡수하는데 라피에게는 NIMPH가 없었기 때문이다(main_36_05 L6-L16) / 근거: main_12_09에서 라피의 뇌에 NIMPH가 없다는 사실이 확인된 뒤 main_13_10에서 모더니아가 마테리얼 H의 촉수로 라피를 흡수하지 못해 의아해했고, main_36_05에서 마테리얼 H가 니케의 NIMPH만 흡수했다는 사실이 밝혀져 두 장면을 결합하면 원인이 설명된다.
- Neon record_whole:NOT_A_REVEAL — main_13_10 L70~71: 모더니아: ···어? / 모더니아: 왜 흡수가 안되죠?
- Neon record_whole:NOT_A_REVEAL — main_36_05 L15~16: 라피: 그럼 인디빌리아는 니케의 NIMPH만 흡수했다는 얘기야? / 레비아탄: 그런 것 같은데?

### C1__150__009 (A3_0804)

- 원 rationale: 질문: 보안이 철저한 시지 패러리스 이용 통로를 통해 금서고에 침입한 인물은 누구인가 / 답: 시지 패러리스 소속인 K다(lord_for_justice_08 L11-L12) / 근거: 아르카나가 시지 패러리스 이용 통로임을 밝히며 K를 바라보았고, 뒤 장면에서 금서고에서 사라진 책들이 K가 있던 안전 가옥에서 발견된다.

### DI2__008__024 (A3_0805)

- 원 rationale: 상태: 며칠 전 지휘관이 조사를 도와주겠다고 답하자 레이블이 감사해하며 이로써 데이트에 한 걸음 다가갔다고 기뻐한다 / 선후·근거: label_01 첫머리 회상 구간(며칠 전)에서 전날 준비와 당일 외출에 앞서 드러난 레이블의 연애 기대다
- Neon temporal_anchor:ANCHOR_INVALID — label_01 L2~2: 며칠 전.
- Neon temporal_anchor:ANCHOR_INVALID — label_01 L36~37: 레이블: 가, 감사합니다···! / 레이블: 조, 좋아··· 이, 이걸로··· 데이트에··· 한걸음 다가갔···.
- Neon temporal_anchor:ANCHOR_INVALID — label_01 L49~49: 당일 아침.

### D1__054__043 (A3_0809)

- 원 rationale: 상태: 지휘관의 요청에 신데렐라가 왕자님 대신 주인님이라 고쳐 부르고 지휘관이 맞아라고 호응하여 메이드복 착용 중 주인님 호칭 합의가 성립한다 / 선후·근거: 같은 장면 most_beautiful_maid_02 L48-L55의 요청에 이어 L64-L69에서 실제로 주인님이라 부르며 합의된다
- Neon prev_link_ids:ROLEPLAY_LINKED_TO_CANON — most_beautiful_maid_02 L49~49: 그 메이드복을 입고 있는 동안, 신데렐라는 메이드니까.
- Neon prev_link_ids:ROLEPLAY_LINKED_TO_CANON — most_beautiful_maid_02 L53~53: 날 왕자님이 아닌 [주인님]이라고 불러줘.
- Neon prev_link_ids:ROLEPLAY_LINKED_TO_CANON — most_beautiful_maid_02 L64~65: 신데렐라: 그럼 왕자··· 아니, 주인님도. / 신데렐라: 메이드 카페에서 일하는 메이드로서의 내 모습을 보고 싶다는 거지?
- Neon progression:ROLEPLAY_LINKED_TO_CANON — most_beautiful_maid_02 L49~49: 그 메이드복을 입고 있는 동안, 신데렐라는 메이드니까.
- Neon progression:ROLEPLAY_LINKED_TO_CANON — most_beautiful_maid_02 L64~65: 신데렐라: 그럼 왕자··· 아니, 주인님도. / 신데렐라: 메이드 카페에서 일하는 메이드로서의 내 모습을 보고 싶다는 거지?

### D1__147__047 (A3_0810)

- 원 rationale: 상태: 방주로 들어가기로 결정하고 중앙 정부로 통합하는 계약 자리에서, V.T.C.가 지상에서 하던 연구를 방주에서도 이어갈 수 있도록 미실리스 인더스트리와 협약해 M.M.R.이라는 독자적인 연구소를 가질 수 있게 하는 조건을 제시해 계약서에 명시했다 / 선후·근거: 방주 입주 및 중앙 정부 통합 계약 시점의 협약 조건임을 원문이 직접 밝힌다
- Neon bidirectional:BIDIRECTIONAL_WRONG — good_world_12 L23~25: 백학: V.T.C.는 지상에서 연구하던 것들을 방주에서도 이어서 연구할 수 있도록, / 백학: 미실리스 인더스트리와 협약하여 / 백학: M.M.R.이라는 독자적인 연구소를 가질 수 있게 하는 것을.
- Neon bidirectional:BIDIRECTIONAL_WRONG — good_world_12 L35~36: 백학: 그리고 각 세력의 대표가 모인 자리에서, / 백학: 계약서에 다음과 같이 명시하였죠.

### D1__163__069 (A3_0814)

- 원 rationale: 상태: 에피넬의 상태를 전하는 루마니에게 지휘관이 자신이 에피넬을 지키겠다고 다짐한다 / 선후·근거: epinel_01 선택 갈래에서 지휘관이 보호 의지를 말한다
- Neon context_scope:WRONG_CONTEXT_SCOPE — epinel_01 L236~236: 내가 잘 케어할게
- Neon context_scope:WRONG_CONTEXT_SCOPE — epinel_01 L238~238: 내가 에피넬을 지킬게

### C1__033__014 (A3_0826)

- 원 rationale: 질문: 왜 라피에게서 '레드 후드'가 발현되게 되었는가 / 답: 과거 D.E.E.P.이 쌍둥이 초거대 코어의 공존 가능성을 시험하기 위해 양산형인 라피와 페어리 테일 모델인 레드 후드에게 공존 시술을 행했기 때문이다(footstep_walk_run_20 L155-L172) / 근거: 라피 본인도 정확히 몰랐던 이중 코어·레드 후드 공존의 기원이 D.E.E.P.의 시도에 있음을 후속 장면(footstep_walk_run_25, 26)과 결합해 확인할 수 있다.
- Neon record_whole:NOT_A_REVEAL — blabla_rapi_004 L16~16: 레드 후드 말씀이시군요.
- Neon record_whole:NOT_A_REVEAL — blabla_rapi_004 L25~25: 저도 정확히 이것이 무엇인지 모릅니다.
- Neon record_whole:NOT_A_REVEAL — footstep_walk_run_20 L163~164: D.E.E.P.: 페어리 테일 모델과 양산형은 시도해 본 적이 없다. / D.E.E.P.: 이건 좋은 기회가 되겠군.
- Neon record_whole:NOT_A_REVEAL — footstep_walk_run_20 L167~168: D.E.E.P.: 공존의 가능성을 열어둬야 하지. / 레드 후드: 뭐라는 거야.

### DR1__021__015 (A3_0827)

- 원 rationale: 상태: 메어리에게 치료가 불가능하다는 답을 들은 솔린이 노라를 조금이라도 더 오래 살게 하고 진짜 꿈을 이뤄주고 싶다는 뜻을 밝힌다 / 선후·근거: 노라가 아까 객실에서 얘기하는 것을 다 들었다고 말한 직전 객실 대화 회상으로, 같은 이야기 진행상 앞 기록 DR1__021__014 뒤의 일이다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — terminus_ticket_21 L10~10: 노라: 아까 객실에서 얘기하는 거, 다 들었다.
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — terminus_ticket_21 L40~42: 솔린: 메어리, 의사잖아···. 대단한 의사잖아···! / 솔린: 어떻게 해도 안되는 거야?! / 메어리: 죄송해요.
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — terminus_ticket_21 L65~66: 솔린: 그게, 할매를 조금이라도 더 오래 살게 할 방법인 거지? / 솔린: ···할매의 진짜 꿈을 이뤄줄 수 있다면.

### D1__080__006 (A3_0831)

- 원 rationale: 상태: 마리안이 미러가 자신을 이렇게 만들어준 덕분에 여신상을 막아설 수 있다며 고맙다는 말을 하고 싶다고 밝힌다 / 선후·근거: 공식 연표 960인 chapter_49_04에서 마리안이 직접 말한 현재 감사 표현이다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — chapter_49_04 L14~15: 마리안: 고맙다는 말은 하고 싶어요. / 마리안: 저를 이렇게 만들어준 덕분에, 저걸 막아설 수 있으니까.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — chapter_49_04 L18~19: 마리안: 글쎄요. 말씀드려야 하나요? / 마리안: 사람도, 니케도, 랩쳐도, 그 어떤 것도 아닌 당신에게.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — chapter_49_04 L55~55: 마리안: 아주··· 불쾌해요.

### D1__082__035 (A3_0834)

- 원 rationale: 상태: 지문이 그레텔을 리틀 머메이드의 잃어버린 동료로 지목한다 / 선후·근거: mudfish_00 L28-L36의 회상 장면(flashback)으로 성립 시점을 특정하지 않아 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — mudfish_00 L29~29: 필사적으로 지상에 올라 동료들을 찾아다닌지 수년.
- Neon record_whole:SAME_STATE_SPLIT — mudfish_00 L34~34: 리틀 머메이드: [···그레텔.]
- Neon record_whole:SAME_STATE_SPLIT — mudfish_00 L36~36: 그녀는 아직 잃어버린 동료들을 전부 찾아내지 못했다.
- Neon bidirectional:BIDIRECTIONAL_WRONG — mudfish_00 L34~34: 리틀 머메이드: [···그레텔.]
- Neon bidirectional:BIDIRECTIONAL_WRONG — mudfish_00 L36~36: 그녀는 아직 잃어버린 동료들을 전부 찾아내지 못했다.

### D1__040__003 (A3_0835)

- 원 rationale: 상태: 잉그리드가 언더월드 퀸이 도반과의 트러블 때문에 근신 중이었다고 말한다 / 선후·근거: main_23_02 이전의 트러블을 언급한 제3자 진술이며 해당 트러블의 성립 시점이 원문에서 특정되지 않으므로 standalone으로 둔다
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_23_02 L111~111: 잉그리드: 언더월드 퀸을? 도반과의 트러블 때문에 근신 중 아니었나?

### D1__171__046 (A3_0837)

- 원 rationale: 상태: 수정에 잠식된 라플라스 등 맞은편에서 레비아탄 뒤의 검은 액체가 솟아오르며 강철의 번뜩임이 보이고 레비아탄은 코어를 끌어안고 검은 액체 속으로 사라진다 / 선후·근거: main_36_11 L97, L105, L108-L112 지문에서 적대적 이탈 행동이 이루어진다

### D1__022__018 (A3_0838)

- 원 rationale: 상태: 맥스웰이 드레이크도 없던 시절 슈엔·맥스웰·라플라스를 완전 메티스 초기 중의 초기 멤버라고 부른다 / 선후·근거: project_matis_00 발화 장면 이전의 초기 시절을 회고하며 다른 기록과 선후 사슬을 이루지 않아 독립 기록으로 둔다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — project_matis_00 L26~26: 슈엔: 이번에도 미실리스의 성과가 가장 낮으면···.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — project_matis_00 L32~33: 슈엔: 새로운 슈트를 줄 때 지상에서 급하게 준 감이 있었기도 했으니까. / 슈엔: 오랜만에 얼굴도 볼 겸 겸사겸사 온 거야.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — project_matis_00 L42~42: 맥스웰: 드레이크도 없던 시절의, 완전 메티스 초기 중의 초기 멤버잖아?
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — project_matis_00 L44~44: 라플라스: 그런 의미에서, 이번 테스트는 마치 프로토타입이었던 그 시절을 떠올리며!

### C1__234__009 (A3_0840)

- 원 rationale: 질문: 랩쳐가 인간을 발견하면 죽이지 않고 최대한 온전한 상태로 포획하려 하는 이유(인간이 쓸모가 있다는 의미)는 무엇인가 / 답: 랩쳐가 장기간 활동에 필요한 동력을 얻기 위해 인간을 포획해 재료로 썼기 때문이다(main_21_02 L3-L10) / 근거: hongryeon_01에서 홍련이 랩쳐가 인간을 온전히 포획하는 이유가 쓸모가 많기 때문이라 암시하고, main_21_02에서 세실이 초기 랩쳐가 동력 확보를 위해 인간을 포획해 재료로 썼음을 설명한다.

### D1__157__010 (A3_0847)

- 원 rationale: 상태: 신데렐라가 다시 와도 되는지 묻자 베르누이아가 망아지들을 데리고 돌아오라고 허락하고 신데렐라가 꼭 돌아오겠다고 답해 재방문 약속이 성립한다 / 선후·근거: 어제 저녁 연구실 회상 장면에서 D1__157__009의 요구 직후 상호 확인으로 약속이 성립한다
- Neon temporal_anchor:ANCHOR_INVALID — gingerbreadhouse_17 L101~101: 어제 저녁. 가출 계획을 듣기 전, 베르누이아의 연구실.
- Neon temporal_anchor:ANCHOR_INVALID — gingerbreadhouse_17 L164~168: 신데렐라: 우리가 여기에 다시··· 와도 돼? / 베르누이아: 그럼 얻을 것들만 다 얻고 도망칠 생각이었니? / 베르누이아: 이상한 생각 말고, 내 망아지들을 데리고 돌아올 생각이나 하렴. / 신데렐라: ··· ···. / 신데렐라: ···응. 꼭 돌아올게.

### D1__148__072 (A3_0850)

- 원 rationale: 상태: 한슨의 대답이 마음에 들지 않는다며 머스탱이 한슨에게 머스탱이라는 자리를 주기는 힘들겠다고 거절한다 / 선후·근거: 같은 회상 장면 앞 기록 D1__148__071의 신분 승계 제안을 일단 거절한다
- Neon temporal_anchor:ANCHOR_INVALID — star_anis_22 L29~30: 현재. T.T. STAR 공연까지 2시간 전. / 테트라 라인 임원진용 병원.
- Neon temporal_anchor:ANCHOR_INVALID — star_anis_23 L96~98: 머스탱: 흠···. / 머스탱: 이건 좀 마음에 안 드는 대답이군. / 머스탱: [머스탱]을 주긴 좀 힘들겠어.

### DI2__009__043 (A3_0861)

- 원 rationale: 상태: 율하에게 무슨 일이 있느냐는 질문에 애드미가 율하에게는 일방적으로 혼나기만 한다고 답한다 / 선후·근거: blabla_admi_005의 선택지 한 갈래에서만 나오는 진술이라 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_admi_005 L42~42: 율하에겐 일방적으로 혼나기만 해서

### D1__040__039 (A3_0864)

- 원 rationale: 상태: 요한이 세실의 말에 이어 방주도 에덴에 관여할 수 없으며 방주가 무너져도 그것뿐인 얘기라고 방주→에덴 방향의 불개입을 말한다(에덴→방주 불개입은 세실의 말로 D1__040__038) / 선후·근거: eden_spear_00(연표 800)에서 요한이 밝힌 입장이다

### D1__169__016 (A3_0868)

- 원 rationale: 상태: 도로시가 요한과 함께 있던 에덴 소속 니케 3기가 모두 에덴의 중앙 연구실에서 세실의 손에 의해 태어난 첨단 기술의 필그림이라고 설명한다 / 선후·근거: main_19_09 L87-L96에서 과거 세실이 해당 필그림 3기를 제작한 사실을 말하며 제작 시점은 특정되지 않아 독립 기록으로 둔다
- Neon target:WRONG_TARGET — main_19_09 L88~89: 도로시: 에덴으로 오시는 길에,  이곳 소속의 니케 3기를 만나셨겠죠? / 도로시: 요한과 함께 있던 그 아이들이요.
- Neon target:WRONG_TARGET — main_19_09 L95~96: 도로시: 그들 모두 아득한 첨단 기술로 제작된 필그림이랍니다. / 도로시: 모두 이곳에서,  세실의 손에 의해 태어났죠.

### D1__053__005 (A3_0878)

- 원 rationale: 상태: 잉그리드가 엠마 일행은 알아야 할 것 같다며 라피에게 무슨 일이 일어났고 어떤 비밀이 있었는지 미리 알려주어 신뢰·배려를 보였다고 엠마가 말한다 / 선후·근거: 연표 640의 main_31_05 이전 과거 일을 말하나 성립 장면을 특정할 수 없어 독립으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — main_31_05 L36~37: 엠마: 응. 잉그리드가 말해줬어. / 엠마: 우리는 알아야 할 것 같다면서.

### D1__201__037 (A3_0888)

- 원 rationale: 상태: 전보다 편해져 잡담도 많이 하고 조율할 부분도 많았다는 말에 K가 그런가라며 신경 쓰지 않아 잘 모르겠다고 답한다 / 선후·근거: 앞 기록 D1__201__036에 이어 바로 뒤 줄(L79)에서 K가 의문을 표한다
- Neon bidirectional:BIDIRECTIONAL_WRONG — church_07 L77~79: 아르카나: 네. 전보다는 좀 편해져서 잡담도 많이 해요. / D: 네가 추가로 출입 허가를 받으면서 조율해야 할 부분이 많더군. / K: 그런가? 신경 안 써서 잘 모르겠는데.

### D1__112__022 (A3_0889)

- 원 rationale: 상태: 홍련이 지휘관과 자신은 인사까지 차릴 필요 없는 우리 사이이자 오랜 시간을 함께 보낸 친한 사이라고 말한다 / 선후·근거: 두 이야기에서 홍련이 쌍방 친밀 관계를 거듭 말하며 연표 없는 메모가 함께 있어 독립으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — memories_teller_13 L121~121: 홍련: 뭘 인사까지. 우리 사이에.
- Neon record_whole:SAME_STATE_SPLIT — blabla_pioneer_002 L61~61: 이또한친한이들과오랜시간을보낸증거이니
- Neon record_whole:SAME_STATE_SPLIT — new_year_new_sword_14 L23~26: 이런 시대에 살고 있다는 게 믿기지 않을 정도로, / 참 좋은 도령이라고 할 수 있지. / 홍련: 음~ 도령 생각하니, 또 보고 싶구만. / 홍련: 조만간 또 좋은 술을 들고~ 놀러 가야겠군.

### C1__066__037 (A3_0890)

- 원 rationale: 질문: 의식을 잃은 그레이브가 왜 관 속의 아나키오르를 자신의 보물·우상·이상향이라 부르며 애타게 되찾으려 하는가 / 답: 관 속의 존재는 그레이브가 언체인드로 고쳐 더 이상 헬레틱이 아닌 신데렐라이기 때문이다(main_32_03 L3-L11) / 근거: 헬레틱 아나키오르를 향한 그레이브의 순수한 헌신에 당황했던 라피가 main_32_03에서 신데렐라가 이미 탈헬레틱화되었음을 확인한다.
- Neon record_whole:NOT_A_REVEAL — main_31_10 L284~284: 그레이브: 나의··· 보물···.
- Neon record_whole:NOT_A_REVEAL — main_31_10 L290~291: 그레이브: 나의··· 우상···. / 그레이브: 나의··· 이상··· 향···.
- Neon record_whole:NOT_A_REVEAL — main_32_03 L3~6: 라피: 아나키오르··· 아니. 신데렐라는 이제 헬레틱이 아니라고? / 그레이브: 아니다. / 라피: ···최초의 헬레틱으로 등록되었다고 하던데. / 그레이브: 고쳤다.
- Neon record_whole:NOT_A_REVEAL — main_32_03 L8~8: ···언체인드.
- Neon record_whole:NOT_A_REVEAL — main_32_03 L11~11: 그레이브: !! 맞다!

### D1__080__050 (A3_0891)

- 원 rationale: 상태: 도로시가 홍련 앞에서 스스로를 임시 리더라고 칭하며 직접 나서려 한다 / 선후·근거: 공식 연표 40인 red_ash_21에서 임시 리더 복종 거래가 성립한 뒤 연표 51인 ark_guardian_02에서 도로시가 임시 리더 지위를 자처한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — ark_guardian_02 L97~101: 도로시: 금방 왔네요. 아무 말도 못 하고 온 건 아니죠? / 홍련: ··· ···. / 도로시: ··· ···. / 도로시: 하아··· 안 되겠네요. 일단은 임시 리더인 제가···. / 홍련: 스노우 화이트를! 아이 취급하지 마시게!

### D1__076__023 (A3_0895)

- 원 rationale: 상태: 식스오가 에닉이 미끼로 둔 엔드리스의 하이 스펙 하드웨어에 자신을 모두 집어넣어 장악하고, 그 바디로 방주 공중을 날며 카운터스와 교전한다 / 선후·근거: main_45_04에서 엔드리스를 장악하고 이어지는 main_45_06에서 같은 장악 상태로 바디를 운용한다
- Neon relation_type:WRONG_RELATION_TYPE — main_45_04 L63~66: 식스오는 그렇게나 바랬던 하이 스펙의 하드웨어에 자신을 모두 집어넣는다. / 그리고 느껴지는 실체감에, 다시 한번 환호한다. / 에닉: 식스오가 미끼를 물었습니다. / 에닉: 엔드리스. 식스오에게 장악당한 것을 확인.
- Neon relation_type:WRONG_RELATION_TYPE — main_45_04 L107~108: 에닉: 반면, 엔드리스는 아직 자아가 싹트지 않았습니다. / 에닉: 미끼로 쓰기에 적합합니다.

### D1__178__016 (A3_0900)

- 원 rationale: 상태: 사장이 중앙 정부 니케 관리부의 고위 간부 몇과 연줄을 맺고 주기적으로 그들에게 막대한 양의 부를 안겨줬다 / 선후·근거: license_to_kill_10의 서류철 지문에서 과거 행적으로 서술되며 성립 시점을 특정할 수 없어 standalone으로 둔다
- Neon target:WRONG_TARGET — license_to_kill_10 L35~36: 사장은 중앙 정부 니케 관리부의 고위 간부 몇과 연줄이 있었으며, / 주기적으로 그들에게 막대한 양의 부를 안겨줬다.

### D1__156__034 (A3_0902)

- 원 rationale: 상태: 특무대원이 은퇴를 잠시 미루고 오스왈드의 데이터 조작 부탁을 수락해 평범한 니케로 둔갑시키기로 한다 / 선후·근거: 같은 01장면 통화에서 앞 기록 D1__156__032의 안부 확인 뒤 오스왈드의 요청을 받아들여 조력이 성립한다
- Neon progression:FALSE_CHANGE — pretty_star_01 L232~233: 특무대원: ···그, 특무실장님 딸이기도 해서 혹시나 특이 사항이 없을까 싶어 데이터를 좀 확인해 봤는데요. / 특무대원: 프리시아. 타고났습니다.
- Neon progression:FALSE_CHANGE — pretty_star_01 L258~260: 특무대원: 알겠습니다. 평범하기 짝이 없는 니케로 둔갑시켜 보겠습니다. / 오스왈드: 가능하겠습니까. / 특무대원: 저희가 늘 하던 일이지 않습니까. 간단합니다.

### D1__157__009 (A3_0904)

- 원 rationale: 상태: 베르누이아가 신데렐라에게 다시 돌아와서 침식 메커니즘을 알려줄 생각이나 하라고 요구한다 / 선후·근거: 어제 저녁 가출 계획을 듣기 전 연구실 회상 장면에서 귀환과 침식 메커니즘 공유를 요구한다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — gingerbreadhouse_17 L101~101: 어제 저녁. 가출 계획을 듣기 전, 베르누이아의 연구실.
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — gingerbreadhouse_17 L162~163: 베르누이아: 헛소리 말고, / 베르누이아: 다시 돌아와서 침식 메커니즘을 알려줄 생각이나 하거라.

### C1__047__029 (A3_0914)

- 원 rationale: 질문: 왜 앨리스는 북부의 현실을 '하트 여왕' 같은 동화 속 개념으로 인식하고 말하는가 / 답: 앨리스가 과거 동화책 '이상한 나라의 앨리스'를 읽기만 해도 행복해져서 매일 그것만 읽었기 때문이다(alice_01 L104-115) / 근거: 앨리스가 부르는 '하트 여왕'·'토끼 씨'가 동화 '이상한 나라의 앨리스'의 등장인물이며, 과거 매일 그 책만 읽으며 행복을 느꼈다는 회상이 간접적으로 그 배경을 설명한다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_05_04 L54~54: 앨리스: 이곳은 나쁜 하트 여왕 때문에 얼어버린 세계에요.
- Neon record_whole:CLUE_TO_CLUE_ONLY — alice_01 L104~104: 토끼 씨는 이상한 나라의 앨리스를 골라 주었습니다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — alice_01 L113~115: 앨리스: 예전에는 매일매일 이것만 읽었었는데···. / 앨리스: 너무 좋아해서. / 앨리스: 이 책을 읽기만 해도 행복해졌었어요.

### DR1__015__007 (A3_0922)

- 원 rationale: 상태: 위장 중인 D가 본명 D를 부른 지휘관에게 목소리를 낮추어 시그널 앞에서는 '디아나'라고 불러 달라고 요청한다 / 선후·근거: 같은 장면 앞 줄의 DR1__015__006에서 시그널에게 디아나로 불린 직후 시그널이 자리를 비운 사이 지휘관에게도 같은 가명 호칭 유지를 당부하므로 줄 순서에 따라 잇는다
- Neon prev_link_ids:ROLEPLAY_LINKED_TO_CANON — observation_post_07 L36~38: D: 네? D라뇨? 저, 말인가요? / D가 목소리 낮추어 말했다. / D: (시그널 앞에선 디아나라 불러줘.)
- Neon prev_link_ids:ROLEPLAY_LINKED_TO_CANON — observation_post_07 L26~26: 시그널: 디아나, 잠시 여기서 기다리고 계세요.
- Neon progression:ROLEPLAY_LINKED_TO_CANON — observation_post_07 L36~38: D: 네? D라뇨? 저, 말인가요? / D가 목소리 낮추어 말했다. / D: (시그널 앞에선 디아나라 불러줘.)
- Neon progression:ROLEPLAY_LINKED_TO_CANON — observation_post_07 L87~88: 시그널: 디아나는 어땠나요? / D: 음~
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — observation_post_07 L36~38: D: 네? D라뇨? 저, 말인가요? / D가 목소리 낮추어 말했다. / D: (시그널 앞에선 디아나라 불러줘.)
- Neon order_basis:ORDER_BASIS_UNSUPPORTED — observation_post_07 L87~88: 시그널: 디아나는 어땠나요? / D: 음~

### DR1__008__006 (A3_0929)

- 원 rationale: 상태: 길로틴이 메이든을 동료이자 벗·친구, 영혼으로 맺어진 전장의 불꽃으로 여기며 두 사람의 동료·우정 관계를 거듭 말한다 / 선후·근거: main_23_18에서 메이든이 쓰러질 때 동료로 생각하고 있었음을 깨닫고, 여러 이야기에서 일관되게 벗·마음이 맞는 동료·친구로 일컫는다
- Neon record_whole:SAME_STATE_SPLIT — d.ark_hero_04 L93~93: 길로틴: 벗이여. 굳이 나서서 고통을 짊어질 필요는···.
- Neon record_whole:SAME_STATE_SPLIT — d.ark_hero_04 L97~98: 길로틴: 다만, 무슨 일이 있을 땐 이 몸이 개입할 거다. / 길로틴: 그것만큼은 이 길로틴 드 메피스토도 양보할 수 없다.
- Neon record_whole:SAME_STATE_SPLIT — main_23_18 L59~60: 길로틴: 내가 분노하고 있었음을. / 길로틴: 내가 메이든을 동료로 생각하고 있었음을.
- Neon record_whole:SAME_STATE_SPLIT — ice_dragon_saga_08 L11~11: 길로틴: 메이든··· 벗으로서 진심 어린 충고 하나 하지.

### D1__148__009 (A3_0933)

- 원 rationale: 상태: 아니스가 한슨에게 중요한 일이 맞는지 거듭 따져 물은 뒤 지금처럼 늦지 말고 빨리 해결하고 돌아오라고 질책한다 / 선후·근거: 같은 이야기의 앞 기록 D1__148__008 뒤에 이어지는 star_anis_19에서 늦은 한슨을 다그치는 태도로 바뀐다

### C1__135__003 (A3_0936)

- 원 rationale: 질문: 단순 마비를 일으키던 침식이 왜 말이나 행동을 단조롭게 반복하게 하는 이상 침식 반응으로 발전했나 / 답: 레드 슈즈가 자신의 인격 데이터를 침식에 심어 개량했으나 인격 데이터가 우수하지 못해 다채로운 행동을 하지 못하고 랩쳐에게 유리한 행동만 반복하게 되었기 때문이다(old_tales_20 L45-L57) / 근거: 단순 마비에서 반복 행동으로 변한 초기 이상 침식의 양상과 레드 슈즈가 말한 개량형 침식의 증상·한계가 일치한다.

### D1__015__038 (A3_0939)

- 원 rationale: 상태: 수송기에서 지휘관이 은화에게 "덕분에 살았어. 고맙···."이라며 목숨을 구해 준 데 감사를 표하다 말이 끊긴다. 은화의 냉담한 응답(D1__015__001)과 방향이 다른 지휘관→은화의 감사다 / 선후·근거: main_04_11(연표 160) L46의 선택지 대사이며 같은 방향의 다른 기록과 잇지 않고 독립 기록으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — main_04_11 L46~46: 덕분에 살았어. 고맙···.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — main_04_11 L49~50: 은화: 말 걸지 마. / 은화: 명령이라서 응했을 뿐이니까.

### DR1__020__022 (A3_0943)

- 원 rationale: 상태: 시킬 일을 묻는 벨벳에게 지휘관이 밥부터 부탁하고 주인님을 위해 힘내보겠다는 벨벳을 따라 주방으로 향하며 일일 전속 메이드 체험이 시작된다 / 선후·근거: 앞 기록(DR1__020__021)의 제안 직후 지휘관의 요청과 이동으로 체험이 성립한다
- Neon temporal_anchor:ANCHOR_INVALID — velvet_01 L9~12: 순간 다시 머리가 아파오며, 뒤죽박죽이던 기억이··· 조금씩 맞춰지기 시작했다. / 그래, 그건 어제 있었던 일이다. / 지잉- / 벨벳: 안뇽♥

### DR1__003__055 (A3_0947)

- 원 rationale: 상태: 지휘관이 힘을 가지게 된 때에도 아니스는 자신의 동료일 것이라고 말하고, 제3자들에게 아니스를 신하가 아닌 내 동료라고 규정한다 / 선후·근거: 본편과 서브퀘스트·개인 에피소드에서 아니스를 동료로 지목하는 지휘관의 같은 진술이 되풀이된다
- Neon record_whole:SAME_STATE_SPLIT — main_28_02 L81~81: 이건 너희를 위한 것이기도 해.
- Neon record_whole:SAME_STATE_SPLIT — main_28_02 L93~93: 너희들의 편을 들어주고 싶어.
- Neon record_whole:SAME_STATE_SPLIT — main_28_02 L128~128: 그때도 너희는 내 동료일 테니까.

### D1__034__021 (A3_0952)

- 원 rationale: 상태: 요한이 과거 방주의 매스컴에서 자신이 지휘관 자격의 징표로 '샛별'이라는 이름으로 불렸다고 별칭의 유래를 밝힌다 / 선후·근거: main_20_13 이전 방주 시절 매스컴의 호칭 유래를 회고하나 최초 명명 시점은 특정되지 않아 독립 기록으로 둔다
- Neon target:WRONG_TARGET — main_20_13 L150~151: 요한: 방주의 매스컴에서는 [샛별]이라는 이름으로 불리기도 했다. / 요한: 지휘관으로서 네 위에 설 자격은 있다는 의미···.
- Neon relation_type:WRONG_RELATION_TYPE — main_20_13 L150~151: 요한: 방주의 매스컴에서는 [샛별]이라는 이름으로 불리기도 했다. / 요한: 지휘관으로서 네 위에 설 자격은 있다는 의미···.

### DR1__001__057 (A3_0968)

- 원 rationale: 상태: 뇌세척 뒤 지휘관 곁에 머무는 마리안이 지휘관이 다치는 것이 싫다며 자신들을 공격한 이들에게 총을 쏘고 자신이 지휘관을 지켜주겠다고 거듭 다짐한다 / 선후·근거: 처분·뇌세척 이후인 main_14_05, main_14_07과 외전 first_affection_05에서 다시 지휘관 보호 의지를 되풀이한다
- Neon record_whole:SAME_STATE_SPLIT — main_00_00 L47~49: 마리안: 걱정 마세요. / 마리안: 저는 당신을 지키니까요. / 마리안: 무슨 일이 있어도.
- Neon record_whole:SAME_STATE_SPLIT — main_01_03 L38~39: 마리안: 지휘관. 제 뒤에 있으세요. / 마리안: 제가 반드시 지켜드릴게요.
- Neon record_whole:SAME_STATE_SPLIT — main_14_07 L87~88: 마리안: 걱정 마세요. / 마리안: 제가 지켜드릴게요.
- Neon record_whole:SAME_STATE_SPLIT — first_affection_05 L15~15: 마리안: 어서 가요 지휘관! 제가 지켜줄게요!

### D1__016__029 (A3_0969)

- 원 rationale: 상태: 아니스가 엔더슨을 우리 부사령관 아저씨라 부르며 자신들의 뒤를 봐주고 있다고 말한다 / 선후·근거: 연표 310(main_14_10)에서 엔더슨의 비호·후원 관계 진술이 처음 확인된다
- Neon target:WRONG_TARGET — main_14_10 L13~13: 네온: 음··· 그럼 우린 어떡하나요?
- Neon target:WRONG_TARGET — main_14_10 L17~17: 아니스: 우리 부사령관 아저씨가 뒤를 봐주고 있는데도?

### DR1__021__012 (A3_0974)

- 원 rationale: 상태: 지상 선로 발견으로 AZX가 소수의 시민과 동행해 출격하게 되자 솔린이 달려와 자신이 준 티켓이 있으니 노라도 함께 지상에 올라갈 수 있다고 알린다 / 선후·근거: 회상 도입문이 길었던 기다림의 끝이자 여행 시작의 날이라 밝히고 솔린이 자신이 준 티켓을 언급하므로 앞 기록 DR1__021__010의 티켓 선물 뒤이자 지상 여정 이전이다
- Neon temporal_anchor:ANCHOR_INVALID — terminus_ticket_00 L20~21: 길었던 기다림의 끝. / 그 시작의 날로 되돌아 가보겠다.
- Neon temporal_anchor:ANCHOR_INVALID — terminus_ticket_00 L43~44: 솔린: 아니, 그게 아냐! / 솔린: 노라 할매도 같이 가는 거라고!
- Neon anchor:ANCHOR_INVALID — terminus_ticket_00 L54~55: 솔린: 그래서, 노라 할매도 올라갈 수 있어. / 솔린: 내가 준 티켓이 있으니까!

### D1__118__013 (A3_0985)

- 원 rationale: 상태: 라푼젤이 마리안은 현재 방주로 돌아갈 수 있을지 기약이 없어 방주가 머물 곳이 되지 못한다고 말한다 / 선후·근거: 연표 320인 second_affection_06 현재 시점의 거주 불가 상태 진술이다
- Neon relation_type:WRONG_RELATION_TYPE — second_affection_06 L48~51: 라푼젤: 마리안에겐 머물 곳이 필요해요. / 라푼젤: 아직 제대로 여물지 않은 정신인데, 중심을 잡아줄 물리적인 것이 필요해요. / 라푼젤: 장소만큼 확실한 것이 없겠죠. / 라푼젤: 방주는 마리안에게 그런 곳이 되지 않겠죠. 쫓겨난 곳이고, 돌아갈 수 있을지 기약이 없는 곳이니까요.

### D1__171__036 (A3_0986)

- 원 rationale: 상태: 인간을 대체하고 싶은 것이냐는 물음에 레비아탄이 자신들은 인간을 대체하려 하지 않고 인간과 함께 살아갈 생각도 하지 않는다고 밝힌다 / 선후·근거: main_36_05 L42-L49에서 확인되는 단일 기록이다

### D1__174__024 (A3_0990)

- 원 rationale: 상태: 네온의 바디 자체가 D.E.E.P.에게 옥새 같은 열쇠가 되어 밖에 있는 수리된 D.E.E.P.들을 네온이 입맛대로 부릴 수 있다고 에테르가 말한다 / 선후·근거: main_44_17 회상 구간에서 에테르가 설명한 권한이며 회상 기록에 별도 anchor를 두지 않아 standalone으로 둔다
- Neon temporal_anchor:ANCHOR_INVALID — main_44_17 L225~225: 1시간 전. M.M.R. P층.
- Neon temporal_anchor:ANCHOR_INVALID — main_44_17 L269~269: 에테르: 지금 저 밖에 있는, 수리된 D.E.E.P.들을 네 입맛대로 부릴 수 있어.

### D1__158__057 (A3_0992)

- 원 rationale: 상태: 기사 댓글 작성자가 보도와 반대로 마일즈 부사령관이 다 망친 일을 샛별(요한)이 수습해 준 것이라 들었다고 전언한다 / 선후·근거: 같은 장면에서 앞 기록 D1__158__056의 지난 20일 방어전 기사에 정면으로 반박하는 댓글이며, 별칭 샛별만 나와 가능성으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — 데일리아크기사스크랩_04 L12~12: ㄴ ?? 이거 반대 아님? 마일즈 부사령관이 다 말아먹은 거 샛별이 수습해준 거라던데

### D1__013__051 (A3_0996)

- 원 rationale: 상태: 에닉에게 잘 말해 달라는 부탁에 지휘관이 "약속할게."라고 하자 슈엔이 "그, 그래. 고마워."라고 답한다. 지휘 관계(D1__013__026)와 별개인 슈엔→지휘관의 감사다 / 선후·근거: 같은 장면 main_26_15 L31-34의 문답이며 같은 방향의 다른 기록과 잇지 않는다

### B1__event_lost_relics__fading_affection__part_003__007 (A3_1001)

- 원 rationale: '벌써 따라오다니···!', '점점··· 빠르게 따라오고 있어.'에는 직접 화자 지문이 없으나, 마리안과 지휘관이 블랙스미스의 진동을 함께 감지해 도망치는 상황이며 직후 마리안은 존댓말('지휘관 이쪽으로···!')로 외치는 반면 평서형 반말('~있어')을 쓰는 동행자는 지휘관(7호, char_지휘관)이므로 가능성으로 판정한다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fading_affection_2239 L4~6: 마리안은 패닉에 빠져, 지휘관을 이끌었다. / "지휘관 이쪽으로···!" / 그리고 지휘관을 이끌고, 호수에 반쯤 잠겨 있는 무너진 건물로 들어갔다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fading_affection_2117 L7~7: [REDACT]지휘관[/REDACT]이 [REDACT]7호[/REDACT]가 아니 [REDACT]지휘관[/REDACT]이 아니 [REDACT]7호[/REDACT]가 남자가 마리안을 불렀지만, 뒤돌아보지 않는다.

### DR1__001__095 (A3_1008)

- 원 rationale: 상태: 검은 달의 고농도 다크 매터 때문인지 인자가 예전만큼은 아니라는 지휘관의 답을 듣고 라피가 마리안과의 끈이 완전히 사라진 게 아니라 다행이라고 평한다 / 선후·근거: chapter_50_25에서 제3자인 라피가 두 사람의 이어진 끈을 평가한다

### D1__158__062 (A3_1015)

- 원 rationale: 상태: 녹음자가 상대(레드 후드)를 친구라 부르며 그동안 같이 놀아서 즐거웠다고 친구 관계를 확인한다 / 선후·근거: 00장면과 03장면에서 같은 쌍방 친구 호칭이 유지되어 한 기록에 묶으며, 끝점 특정에 다른 장면(main_26_10) 결합이 필요해 가능성으로 둔다
- Neon target:EVIDENCE_NOT_SUPPORT — 잘지내라친구_00 L2~7: 안녕 친구? 와 이거 생각보다 엄청 부끄럽네. / 그래도 이렇게라도 인사를 해야 할 것 같아서, / 부끄러움을 무릅쓰고 이 기계에다가 녹음하고 있는 거야. / 이거 잘 되고 있는 거 맞나? 뭐 잘 되겠지. / 네가 떠난 지 벌써··· 몇 년이지? 아무튼 오래됐네. / 보고 싶다 인마.
- Neon target:EVIDENCE_NOT_SUPPORT — 잘지내라친구_03 L8~9: 그동안 같이 놀아서 즐거웠어. / 잘 지내라, 친구.

### C1__039__021 (A3_1016)

- 원 rationale: 질문: 율하는 지휘관 앞에서 왜 초조하게 다리를 떨며, 전날 호텔에서 지휘관이 무엇을 기억할까 신경 쓰는가 / 답: 전날 밤 호텔 방에서 취한 율하가 지휘관을 침대로 밀치고 목을 비롯해 이곳저곳을 물었다(yulha_03 L137-L144) / 근거: 지휘관이 기억을 잊었다는 말에 멈췄던 다리 떨기가, yulha_03에서 지휘관이 그 일을 기억났다고 하자 다시 시작된다(L160-L162). 초조함의 원인이라고 직접 말하지는 않아 가능성이다.
- Neon record_whole:NOT_A_REVEAL — yulha_01 L7~8: 달달달달- / 율하가 한쪽 다리를 떨었다.
- Neon record_whole:NOT_A_REVEAL — yulha_03 L140~140: 목을 물렸다.
- Neon record_whole:NOT_A_REVEAL — yulha_03 L161~161: 율하가 한쪽 다리를 떨기 시작했다.

### D1__152__026 (A3_1017)

- 원 rationale: 상태: 마르차나가 최선을 다해 돕겠다는 티아와 나가 두 사람에게 고맙다고 말한다 / 선후·근거: 같은 장면 앞 기록 D1__152__023의 상의 제안 뒤 티아의 조력 다짐에 감사를 표한다

### D1__082__056 (A3_1022)

- 원 rationale: 상태: 우주에서 떨어진 리틀 머메이드가 그레텔의 이름을 부르고 그리워하며 찾기 위해 수년간 지상을 돌아다닌다 / 선후·근거: mudfish_00 L28-L37의 회상 장면(flashback)으로 성립 시점을 특정하지 않아 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — mudfish_00 L28~29: 우주에서 떨어져, / 필사적으로 지상에 올라 동료들을 찾아다닌지 수년.
- Neon record_whole:SAME_STATE_SPLIT — mudfish_00 L34~37: 리틀 머메이드: [···그레텔.] / 지상을 돌아다닌 지 수년, / 그녀는 아직 잃어버린 동료들을 전부 찾아내지 못했다. / 그러니 그리운 그들을 찾기 위해, 다시 물 위로 올라가야 했다.

### C1__045__005 (A3_1026)

- 원 rationale: 질문: 기존 지휘관은 왜 랩쳐에게 먹힐 리 없는 소구경 대인 화기를 들고 인류의 원수라고 외치며 무모하게 돌격했는가 / 답: 사관학교의 짧은 교육 기간 동안 실전 지식 대신 인류를 구원할 영웅이라는 정신 교육을 주로 주입받아 무모하게 행동하기 때문이다(rapi_01 L99-L108) / 근거: 특정 개인을 직접 지칭하지는 않으나 같은 화자 라피가 지휘관들의 높은 사망률과 사고 원인을 사관학교의 정신 교육 실태로 설명한다.
- Neon record_whole:NOT_A_REVEAL — main_00_04 L8~10: 아니스: 대인 화기를 들고는 랩쳐한테 막 쏴재끼더라고. / 아니스: [랩쳐-! 인류의 원수-!]라고 하면서. / 아니스: 그런 소구경 화기가 랩쳐한테 먹힐 리가 없을텐데도, 그랬어.
- Neon record_whole:NOT_A_REVEAL — rapi_01 L99~100: 라피: 그래서 그 1년 동안 지휘관 후보생들은 정신 교육을 주로 받습니다. / 라피: 인류를 구원할 이는 너희들이다, 니케는 지휘관과 인류를 위해서만 존재한다.
- Neon record_whole:NOT_A_REVEAL — rapi_01 L107~108: 라피: 그러다 보니 지휘관의 사망률은 매우 높습니다. / 라피: 제대로 된 지식 없이 작전에 투입되고, 니케를 막 다루는 행동 때문에 사고가 끊이지 않죠.

### D1__003__068 (A3_1030)

- 원 rationale: 상태: 비서 자리를 두고 농담하던 중 지휘관이 "그때도 너희는 내 동료일 테니까."라고 해 라피 일행을 자신의 동료로 지목한다. 동료 관계는 쌍방이고 화자는 지휘관이다 / 선후·근거: main_28_02(연표 610) L128의 진술이며 다른 기록과 사슬로 잇지 않는다
- Neon record_whole:SAME_STATE_SPLIT — main_11_04 L26~26: [OPTION TEXT="내 동료들이 지켜줄 테니까."]
- Neon record_whole:SAME_STATE_SPLIT — main_28_02 L128~128: [OPTION TEXT="그때도 너희는 내 동료일 테니까."]

### D1__057__002 (A3_1039)

- 원 rationale: 상태: 지휘관의 설명을 들은 은화가 헬레틱 중에서도 세력이 나뉘어 있고 포비스트는 일명 직계한테 열등감을 느끼고 있다고 정리한다 / 선후·근거: 공식 연표상 앞 기록(660) 뒤인 main_34_04(연표 670) L57-L59에서 포비스트의 대직계 반목 상태가 은화의 판단으로 이어진다

### DR1__001__055 (A3_1041)

- 원 rationale: 상태: 지휘관이 마리안이 입을 옷으로 자신의 잘 다려진 행사 셔츠를 샤워실에 넣어 주어 마리안이 이를 받아 입는다 / 선후·근거: first_affection_02에서 실제로 셔츠를 건네 입히고 first_affection_06에서 마리안이 지휘관이 준 옷이라고 되짚는다

### B1__event_lost_relics__fading_affection__part_002__003 (A3_1042)

- 원 rationale: 작성자 마리안과 동행해 랩쳐 무리를 처치한 뒤 반말로 말을 건네고 마리안이 존댓말로 답하는 동행자 지휘관의 목소리이며, fading_affection_2117과 maria-n_26을 통해 이 동행자 지휘관(7호)이 char_지휘관임이 확인된다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fading_affection_2120 L4~4: 마리안과 지휘관은 큰 피해 없이 랩쳐 무리를 잡는 데 성공한다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fading_affection_2120 L7~8: 마리안은 그들이 숨어있던 편의점을 바라보았다. / 자꾸 무언가 잊고 있다는 위화감이 느껴졌지만,
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fading_affection_2120 L11~11: 그들이 가야 할 길은 멀기에 지금은 그저 앞으로 나아가기로 했다.

### D1__197__019 (A3_1047)

- 원 rationale: 상태: 손님이 왔다는 말 직후 숲속요정의 계정이 블록·삭제되어 지휘관의 메시지가 전달되지 않고 두 사람의 연락이 두절된다 / 선후·근거: 앞 기록 D1__197__017 직후인 숲속요정_00 L228-239에서 블록·삭제된 계정 안내가 거듭 뜨며 연락이 끊긴다

### B1__event_lost_relics__fading_affection__part_004__020 (A3_1049)

- 원 rationale: '마리안. 괜찮은 것 맞지?'라고 물은 뒤 마리안이 따라나서는 동행자가 같은 장면 지문(L0004)과 직전 대화 분기(2311)에서 직접 '지휘관'으로 서술되며, 2117 및 maria-n_24·maria-n_26으로 주인공 지휘관(char_지휘관)임이 확인된다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fading_affection_2309 L4~4: 마리안은 아무런 기억을 떠올리지 못한 채, 미묘한 위화감을 안고 지휘관을 따라나선다.
- Neon reveals_identity:FALSE_IDENTITY_REVEAL — fading_affection_2309 L4~4: 마리안은 아무런 기억을 떠올리지 못한 채, 미묘한 위화감을 안고 지휘관을 따라나선다.

### D1__013__048 (A3_1056)

- 원 rationale: 상태: 말도 없이 가버려 얼마나 섭섭했는지 아느냐는 엠마의 말에 라피가 "···미안해."라고 사과한다. 엠마→라피의 섭섭함(D1__013__043)과 방향이 다른 라피→엠마의 사과다 / 선후·근거: 재회 장면 main_04_11(연표 160) L64-65의 문답이며 같은 방향의 다른 기록이 없어 독립 기록으로 둔다

### C1__180__012 (A3_1057)

- 원 rationale: 질문: 한슨이 판을 한 번에 뒤집기 위해 택한 극단적인 방법은 무엇인가 / 답: 한슨 자신이 차량에서 숨진 채 발견된 것으로 꾸며 공개된 테트라 라인 비리 사태의 주모자 책임을 뒤집어쓰고 퇴장하는 것이다(star_anis_23 L135-L140) / 근거: star_anis_16에서 극단적인 방법을 결심하고 떠난 한슨이 에닉과의 신분 변경 계획을 실행한 뒤, 테트라 비리 폭로 직후 한슨의 사망 속보로 모든 비리의 주모자가 되는 전개가 이어진다.
- Neon record_whole:NOT_A_REVEAL — star_anis_23 L136~137: 남자 아나운서: 테트라 라인에서 이사직을 맡고 있는 한슨이 오늘 오후 / 남자 아나운서: 평소 자신이 몰던 차량에서 숨진 채 발견되었다고 합니다.
- Neon record_whole:NOT_A_REVEAL — star_anis_23 L140~141: 여자 아나운서: 이 모든 일의 주모자가 되겠네요. / 남자 아나운서: [되겠네]라는 말은 좀 위험하지 않을까요?
- Neon record_whole:NOT_A_REVEAL — star_anis_23 L40~41: 한슨: 제가. / 한슨: 머스탱이 되겠습니다.
- Neon record_whole:NOT_A_REVEAL — star_anis_23 L71~72: 한슨: 한슨은 죽습니다. / 한슨: 이 세상에 없는 사람이 되겠죠.

### D1__077__032 (A3_1063)

- 원 rationale: 상태: 홍련이 과거 언니와 함께 검 한 자루를 들고 랩쳐들과 싸우기만 하던 나날을 보내다 언니가 화무십일홍만 남기고 죽었다고 회고한다 / 선후·근거: over_zone_11(연표 60)에서 과거 전우·자매로서 함께 싸운 시절을 돌아본 회고다
- Neon bidirectional:BIDIRECTIONAL_WRONG — over_zone_11 L64~65: 홍련: 언니와 함께 검 한 자루 들고 랩쳐들과 싸우기만 하던 나날의 연속이었네. / 홍련: 그러다 언니가 죽어버렸지. 이 검, 화무십일홍만 남겨놓고.
- Neon subject:DIRECTION_REVERSED — over_zone_11 L64~64: 홍련: 언니와 함께 검 한 자루 들고 랩쳐들과 싸우기만 하던 나날의 연속이었네.
- Neon target:DIRECTION_REVERSED — over_zone_11 L64~64: 홍련: 언니와 함께 검 한 자루 들고 랩쳐들과 싸우기만 하던 나날의 연속이었네.

### C1__052__004 (A3_1068)

- 원 rationale: 질문: 에바가 '고독'이라는 마음을 이해하고 있는 것 같다는 에블라의 생각이 단순한 망상이었나, 실제 감정이었나 / 답: 에바와 에블라 박사가 융합해 탄생한 퀸의 기원은 실제로 외로움이라는 감정이며 그 외로움을 채워 줄 반려를 찾는다(maria-n_17 L64-L65) / 근거: 일기장에서 에블라가 A.I 에바의 '고독' 이해 여부를 의심하고, 같은 장면 앞부분(maria-n_17 L35)에서 에바와 에블라의 융합체로 밝혀진 퀸의 기원이 외로움이라고 설명한다.

### D1__171__005 (A3_1077)

- 원 rationale: 상태: 그레이브가 라피는 갓데스와 이어져 있으니 직접 전해 주는 것이 맞다고 말한다 / 선후·근거: main_33_00 L146-L147 회상 구간에서 발화된 기록으로 별도 성립 장면을 특정할 수 없어 standalone으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_33_00 L144~144: 그레이브: 너 레드 후드 이어받았다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_33_00 L146~147: 그레이브: 갓데스와 이어져있다. / 그레이브: 그러니 네가 전해주는 게 맞다.

### B1__event_lost_relics__fading_affection__part_002__017 (A3_1083)

- 원 rationale: 뛰어가도 괜찮겠냐는 작성자 마리안의 질문에 잘 따라가겠다고 반말로 답하는 동행자 지휘관의 목소리로 L2~L4가 화자를 지휘관으로 연결하며, fading_affection_2117·maria-n_26에서 이 지휘관(7호)이 char_지휘관임이 확인된다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fading_affection_2227 L2~4: 지휘관이 묘하게 초조해 보인다고 느낀 마리안은 이상하게 자신도 함께 초조해진다고 느꼈다. / "지금부터 뛰어가게 될 텐데, 괜찮으시겠어요?" / "괜찮아. 잘 따라갈게."
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fading_affection_2117 L6~7: "마리안!!" / [REDACT]지휘관[/REDACT]이 [REDACT]7호[/REDACT]가 아니 [REDACT]지휘관[/REDACT]이 아니 [REDACT]7호[/REDACT]가 남자가 마리안을 불렀지만, 뒤돌아보지 않는다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — maria-n_26 L480~481: 에닉: 7호의 행방 확인 중. / 에닉: 니케 마리아 타입 처분 후 스쿼드 04-F의 지휘관으로 임명.

### C1__214__012 (A3_1086)

- 원 rationale: 질문: 쪽지 작성자는 누구에게 왜 '잘 잤냐고 물어보지 않기'를 하지 말아야 할 일 첫 번째로 적어 두었는가 / 답: 마리안이 자신과의 기억이 지워진 채 수송기에 잠들어 있던 7호(지휘관)가 잠에서 깨어났을 때, 오늘 임무를 함께하게 된 초면의 니케로 대해야 했기 때문이다(fading_affection_8301 L5-L15) / 근거: 같은 쪽지의 '가위바위보'·'파란 장미'·'사랑한다고 말하지 않…' 항목이 마리안과 7호의 추억과 일치하며, fading_affection_8301에서 수송기 안에서 눈을 뜬 7호에게 마리안이 처음 만난 임무 동행자로 인사하는 장면이 이어진다.
- Neon record_whole:NOT_A_REVEAL — 하지 말아야 할 일_00 L2~2: 1. 잘 잤냐고 물어보지 않기.
- Neon record_whole:NOT_A_REVEAL — fading_affection_8301 L5~13: 나는 눈을 뜬다. / "??" / 익숙한 듯 낯선 수송기 안이다. / "벌써··· 깨어나셨군요···." / 놀란 표정의 여성은 이내, 다정하게 웃는다. / "안녕하세요?" / "전··· 오늘 임무를 함께하게 된···." / 그녀가 말을 흐린다. / "니케예요."

### D1__059__004 (A3_1099)

- 원 rationale: 상태: 릴리바이스가 레드 후드와 스노우 화이트를 친구 관계로 언급하며 친구로서 잘 달래 주라고 권한다 / 선후·근거: red_ash_03에서 확인되는 제3자 릴리바이스의 진술이다
- Neon bidirectional:BIDIRECTIONAL_WRONG — red_ash_03 L88~90: 릴리바이스: 가서 좀 달래줘. / 레드 후드: 어··· 네가 직접 하는 게 낫지 않을까? / 릴리바이스: 친구로서 잘 달래주란 얘기야. 내가 가면 위로 말고는 해줄 게 없을걸?

### D1__030__023 (A3_1110)

- 원 rationale: 상태: 라푼젤이 자신이 알던 레드 후드는 어떤 적이나 어려운 임무 앞에서도 체념하지 않고 정면 돌파하는 사람이었다고 회고함 / 선후·근거: red_ash_09 L108-L111에서 이전부터 알아 온 레드 후드의 모습을 말하나 성립 시점은 특정되지 않아 독립 기록으로 둠
- Neon record_whole:EVIDENCE_NOT_SUPPORT — red_ash_09 L108~111: 라푼젤: 있잖아요, 레드 후드. / 라푼젤: 제가 아는 레드 후드라는 사람은 절대 포기하는 사람이 아니었어요. / 라푼젤: 어떤 적이 눈앞에 있든, 어떤 어려운 임무든. / 라푼젤: 욕과 고성을 내뱉으며 정면 돌파하는 사람이었지, [아 이건 안되겠구나]라고 체념하는 사람이 아니었어요.

### C1__078__055 (A3_1115)

- 원 rationale: 질문: 네온이 [P] 엘리베이터를 타고 내려가 도달한 장소의 정체는 무엇인가 / 답: 에닉에게 처벌받아 하반신 파츠를 잃고 유사 코어로 연명하는 V.T.C.의 기술 특화형 니케 집단 'D.E.E.P.'이 갇혀 있는 M.M.R. 지하 구역이다(main_43_14 L57-L82) / 근거: 엘리베이터와 P 문 너머 입구에서 마주친 존재들(main_41_11)에 대해 지엔이 그 장소와 D.E.E.P.의 정체를 설명한다.
- Neon record_whole:NOT_A_REVEAL — main_40_14 L120~120: 크게 쓰인 [P] 알파벳만이 보였다.
- Neon record_whole:NOT_A_REVEAL — main_43_14 L56~58: 네온: 그럼 제가 입구에서 봤던 분들은 V.T.C.의 생존자분들이신가요? / 지엔: 조금 달라요. 저것들은 D.E.E.P.이라고 하는데. / 지엔: V.T.C.가 만든 기술 특화형 니케들이에요.

### C1__208__003 (A3_1119)

- 원 rationale: 질문: 완전히 떠났다고 생각한 레드 후드와 관련해 라피를 특정 장소로 이끈 '무의식중의 무엇'의 실체는 무엇이며 레드 후드는 정말 완전히 사라진 상태였는가 / 답: 레드 후드가 완전히 사라진 것이 아니라 라피의 코어에 레드 후드의 미약한 에너지가 아직 남아 있었고 이후에야 완전히 융합되어 사라짐(main_35_00 L5-L6) / 근거: 피라_00 L90-L92에서 라피는 레드 후드가 완전히 떠났고 무의식중의 무엇일 뿐이라 추측했으나, 이후 main_34_12와 main_35_00 L5-L6에서 코어에 남아 있던 미약한 에너지가 라피와 완전히 융합되었음이 밝혀진다.
- Neon record_whole:NOT_A_REVEAL — 피라_00 L90~92: 라피: 그건 아닙니다. / 라피: 레드 후드는 떠났습니다. 완전히. / 라피: 아마 제가 레드 후드와 함께 있을 때 새겨진 무의식중의 무엇이겠죠.
- Neon record_whole:NOT_A_REVEAL — main_35_00 L5~6: 잉그리드: 일단···. / 잉그리드: 코어에 남아있던 미약한 에너지는 사라졌다. 정황상 너와 완전히 융합되었다고 보는 게 맞겠군.

### D1__188__022 (A3_1124)

- 원 rationale: 상태: 혼자 트롬베를 타고 가려는 크라운에게 T.A.L.O.S.가 자신도 차임·킬로와 마찬가지로 속도가 느려질 것을 염려해 말을 아끼고 있으나 마리안의 안부가 걱정되어 동행하고 싶다고 밝힌다 / 선후·근거: 에덴 인근 지상 시점으로부터 며칠 전 크라운 왕국 회상 장면에서 처음 제시되는 동행 희망 진술이다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — goddess_fall_05 L2~2: 며칠 전, 크라운 왕국.
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — goddess_fall_05 L62~63: T.A.L.O.S.: 차임과 킬로는 지금 마리안의 안부가 걱정되어 동행하고 싶지만 속도가 느려질 것을 염려해 말을 아끼고 있는 것이라 판단됩니다. / T.A.L.O.S.: 저도 마찬가지입니다.

### D1__074__004 (A3_1125)

- 원 rationale: 상태: 함께 나서자는 스노우 화이트의 말에 라피가 두 사람을 '세븐스 드워프 자매'라 부르며 출격을 외친다 / 선후·근거: 연표 950인 chapter_48_05 L52-L53에서 라피가 두 사람을 자매 호칭으로 묶어 부르는 발언이 처음 나타난다
- Neon claimants:WRONG_CLAIMANT — chapter_48_05 L52~54: 스노우 화이트: 우리도 간다! / 라피: 세븐스 드워프 자매! 출격이야! / 스노우 화이트: !! 좋다!

### D1__020__029 (A3_1128)

- 원 rationale: 상태: 잉그리드가 시뮬레이션 테스트에서 지휘관을 은화의 파트너로 선택해 시작을 지시한다 / 선후·근거: 연표가 없는 eunhwa_tactical_00 안의 회상 구간으로 다른 기록과 선후 근거가 없어 독립 기록으로 둔다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — eunhwa_tactical_00 L42~43: 조금 전. / 잉그리드: 두 명 모두 왔나.
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — eunhwa_tactical_00 L130~131: 잉그리드: 어쨌든 이상의 이유가 제군을 은화의 파트너로 선택한 이유다. / 잉그리드: 다른 질문 사항이라도 있나?
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — eunhwa_tactical_00 L136~136: 잉그리드: 좋군. 그렇다면 시작하도록 해라.

### C1__257__003 (A3_1132)

- 원 rationale: 질문: 지휘관의 프로필에서 소속·계급·임관일 이외의 인적 사항은 왜 감춰져 공란으로 비어 있는가 / 답: 지휘관이 탄생한 프로젝트를 세상에 알리지 않기 위해 부사령관들과 3대 CEO들에게도 비밀로 한 채 극비리에 진행했기 때문이다(wisdom_spring_14 L88-L91) / 근거: 지휘관이 해당 프로젝트의 7호라는 설정을 결합하면, 미실리스 연구원인 맥스웰이 열람한 프로필에 임관 전 이력이 일절 공개되지 않은 까닭이 설명된다.

### D1__051__055 (A3_1136)

- 원 rationale: 상태: 트로니가 앞으로 함께하게 되었다며 잘 부탁한다고 정식으로 인사하자 지휘관도 잘 부탁한다고 화답해 상호 인사가 성립한다 / 선후·근거: 연표 미상 메신저 대화 blabla_trony_001에서 인사와 화답으로 성립하며 다른 기록과 선후 근거가 없어 사슬 밖에 둔다

### DR1__023__006 (A3_1148)

- 원 rationale: 상태: 닥터 마리아가 마리아-n의 말을 끊으며 자신에게 말을 걸지도 아무 말도 하지도 말라고 냉담하게 물리친다 / 선후·근거: 같은 장면에서 앞 기록 DR1__023__005의 요청을 곧바로 끊고 거절한다
- Neon progression:FALSE_CHANGE — maria-n_10 L31~36: 닥터 마리아: 프로젝트는 끝이야. / 마리아-n: ···예? / 닥터 마리아: 응. 끝이야. / 닥터 마리아: 나는 실패했어. / 닥터 마리아: 너는 릴리바이스의 발끝에도 미치지 못했어. / 닥터 마리아: 앞으로도 그렇겠지. 가망이 없겠지.
- Neon progression:FALSE_CHANGE — maria-n_10 L71~75: 마리아-n: 박사님이 알려주면 좋겠어요. / 마리아-n: 그래서 저는 박사님이 포기하지 않았으면 좋겠- / 닥터 마리아: 아, 네가 할 일을 알려줄게. / 닥터 마리아: 나한테 말 걸지 말고, 아무 말도 하지 마. / 닥터 마리아: 알겠지?
- Neon prev_link_ids:FALSE_CHANGE — maria-n_10 L65~72: 마리아-n: 박사님. / 마리아-n: 저는 뭔가요. / 마리아-n: 뭘 위해 만들어졌나요. / 닥터 마리아: ···몰라. / 마리아-n: 저는 알고 싶어요. / 마리아-n: 하지만 저는 몰라요. 알 수 없어요. / 마리아-n: 박사님이 알려주면 좋겠어요. / 마리아-n: 그래서 저는 박사님이 포기하지 않았으면 좋겠-
- Neon prev_link_ids:FALSE_CHANGE — maria-n_10 L31~36: 닥터 마리아: 프로젝트는 끝이야. / 마리아-n: ···예? / 닥터 마리아: 응. 끝이야. / 닥터 마리아: 나는 실패했어. / 닥터 마리아: 너는 릴리바이스의 발끝에도 미치지 못했어. / 닥터 마리아: 앞으로도 그렇겠지. 가망이 없겠지.

### D1__030__012 (A3_1151)

- 원 rationale: 상태: 사고 전환을 겪은 스노우 화이트의 머릿속 정보가 재조립되며 향후 전투에서 매우 유의미한 라푼젤에 대한 정보는 남기되 함께한 추억은 버림 / 선후·근거: ark_guardian_24(연표 51) L9-L11, L24-L28 지문으로 확인됨

### D1__064__028 (A3_1173)

- 원 rationale: 상태: 글러트니가 나타나자 공황에 빠진 레비아탄이 세이렌의 이름을 부르며 미안하다고 거듭 사과한다 / 선후·근거: main_38_11(연표 780)에서 적대 없이 세이렌을 향한 미안함을 직접 밝히며, 앞뒤 배신 주장 기록(연표 90~850)과 성격이 달라 따로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_38_11 L182~182: 레비아탄: 그, 글러트니! 글러트니이이이···!!
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_38_11 L189~190: 레비아탄: 아··· 아아아···! / 레비아탄: 미안··· 미안해··· 세이렌···.

### D1__050__031 (A3_1179)

- 원 rationale: 상태: 프레자일이 동생이 일에 휘말려 죽었지만 리버린의 잘못으로 죽은 것은 아니고 잘못은 그 일이 한 것이라고 지금 평가한다(L43-L44) / 선후·근거: main_30_02(연표 630)에서 말한 현재의 책임 평가다. 동생 사망 당시의 태도가 아니다(당시 원망은 038). 같은 연표의 다른 기록과 상태 선후를 정할 원문이 없어 사슬 밖에 둔다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_30_02 L38~38: 아니스: ···그렇다고 해서 같이 죽다니, 너무 과격한 것 아냐?
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_30_02 L43~46: 프레자일: 리버린의 잘못으로 죽은 건 아니죠. 하지만 동생은 죽었어요. 일에 잘못 휘말려서요. / 프레자일: 잘못은 그 일이 한 거니까···. 만약 다시 한번 더 그 일을 하게 된다면. / 프레자일: 그건 리버린의 의지일 테고, 그럼 저는 리버린을 원망해야죠. / 프레자일: 혼자 보내기엔 외로울 테니··· 그땐 저도 같이···.

### DR1__023__010 (A3_1185)

- 원 rationale: 상태: 닥터 마리아가 눈을 뜨고 내려온 마리안을 언제나와 다름없이 물체를 바라보는 눈빛으로 대한다 / 선후·근거: 앞 기록 DR1__023__008 뒤 이어지는 maria-n_13 지문에서 물체를 대하는 냉담한 시선이 확인된다
- Neon relation_type:WRONG_RELATION_TYPE — maria-n_13 L398~399: 마리안은 닥터 마리아에게 이 기분을 털어놓고 싶었지만 / 언제나와 다름없는 물체를 바라보는 그 눈빛에 말과 감정을 삼킨다.

### DR1__012__005 (A3_1187)

- 원 rationale: 상태: 지휘관이 타겟인 K와 가까운 인물로 위장해 조사하겠다며 가명을 예전에 하던 대로 '스티브'로 할지 제안한다 / 선후·근거: 예전에 의뢰했을 때처럼 위장하겠다며 '하던대로 스티브로 할까'라고 말해 앞선 '스티브' 가명 소개(DR1__012__004) 뒤의 일임을 원문이 직접 밝힌다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — k_01 L113~113: K: 아예 가명도 정하지 왜.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — k_01 L115~115: [OPTION TEXT="그럼 하던대로 스티브로 할까?"]
- Neon record_whole:EVIDENCE_NOT_SUPPORT — k_01 L118~118: K: ···너 원래 이렇게 뻔뻔했냐?

### D1__067__057 (A3_1189)

- 원 rationale: 상태: 엘리시온 하퍼(E.H.)가 함께하던 계획에서 떠난다고 밝히며 손을 내밀고 잉그리드가 그 손을 맞잡아 각자의 자리에서 원하는 것을 이루며 건강하자고 우호적으로 길을 나눈다 / 선후·근거: enter_heaven_07 회상 장면의 악수 지문과 상호 인사로 성립이 확인되며, 회상 시점을 연표상 특정할 수 없어 독립 기록으로 둔다
- Neon anchor:ANCHOR_INVALID — enter_heaven_07 L41~41: E.H.: 그때 생각했어.
- Neon anchor:ANCHOR_INVALID — enter_heaven_07 L47~51: E.H.: 그리고··· 결론을 내렸어. / E.H.: 엘리시온의 후계자가 그래서는 안되는 거라면. / E.H.: 이 자리를 버리겠다고. / 잉그리드: 하퍼!! / 엘리시온 하퍼: ···잉그리드. 왔구나.
- Neon anchor:ANCHOR_INVALID — enter_heaven_07 L95~97: 엘리시온 하퍼: 그러니 멀리서, 언젠가 네가 만들 엘리시온의 새로운 정예들을···. / 엘리시온 하퍼: 최고의 택티컬로 싸울 [앱솔루트] 스쿼드와 / 엘리시온 하퍼: 폭주하는 니케들을 통제해 줄 [익스터너] 스쿼드를 기다리고 있을게.

### DR1__005__028 (A3_1195)

- 원 rationale: 상태: 시프티가 이제 계속 도와주는 것이냐는 물음에 정식으로 특수별동대 전속 오퍼레이터로 발령받았다며 현재 전속 소속을 밝힌다 / 선후·근거: main_27_02에서 처음 확인된 특수별동대 전속 소속 진술이다
- Neon target:WRONG_TARGET — main_27_02 L14~15: 시프티: 예. 정식으로 특수별동대 전속 오퍼레이터로 발령받았어요. / 시프티: 아무래도 특수별동대분들이랑 가장 호흡을 많이 맞춘 오퍼레이터이기도 하고.

### D1__033__033 (A3_1196)

- 원 rationale: 상태: 도로시가 크루즈에서 지휘관이 자신을 끌어안고 막아섰을 때 누군가 막아준다면 라피를 죽일 뻔한 잘못된 선택을 하지 않을 수도 있겠다고 느꼈다고 회고한다 / 선후·근거: 크루즈에서의 과거 제지 당시 느낀 바를 돌아보나 그 인식이 성립한 장면을 원문에서 특정할 수 없어 독립 기록으로 둔다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — boom_the_ghost_27 L36~39: 도로시: 방주에서 촉망받는 특수별동대의 일원을 제가 죽인다면, / 도로시: 지금까지 쌓아놨던 것이 무너질 수도 있을 테니까요. / 라피: ··· ···. / 도로시: 그렇기 때문에, 잘못된 선택이 될 뻔했다는 의미에요.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — boom_the_ghost_23 L121~122: 도로시: 놔요. 저는 다른 니케와 달리 인간을 공격할 수 있어요. / 도로시: 죽고 싶지 않으면 놓으라고요.

### D1__151__003 (A3_1203)

- 원 rationale: 상태: 드레이크가 좋다며 앞으로가 기대된다고 말한다 / 선후·근거: 앞 기록 D1__151__001과 D1__151__002 뒤 같은 장면 끝에서 기대감을 밝힌다
- Neon record_whole:SAME_STATE_SPLIT — blabla_drake_001 L13~13: 내가 인정한 녀석과 함께 일하지
- Neon record_whole:SAME_STATE_SPLIT — blabla_drake_001 L46~46: 인정
- Neon record_whole:SAME_STATE_SPLIT — blabla_drake_001 L103~103: 앞으로가 기대되는군

### D1__194__049 (A3_1204)

- 원 rationale: 상태: 에닉이 작전 투입 후 6호와 니케 마리아 모델(마리아-n)이 시작 지점 인근에서 농성했다고 보고한다. 두 사람이 함께 작전을 멈추고 한 자리에 머문 상태다 / 선후·근거: maria-n_12 L114 "작전 투입 후"로 시점을 말한다. 보고는 농성 위치와 시점만 전해 지휘 관계로 적지 않고, 6호의 지시 장면(D1__194__048)과도 잇지 않는다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — maria-n_12 L105~106: 6호: 다 무의미해. / 6호: 그래서 나는 여기에 있을거야. 가만히.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — maria-n_12 L112~114: 6호: 앉자. / 6호: 그냥 있자. 아무것도 하지 말고. / 에닉: 작전 투입 후 시작 지점 인근에서 농성.

### D1__062__047 (A3_1206)

- 원 rationale: 상태: 라피가 레비아탄의 원망에 대해 자신도 머리가 망가질 뻔하고 죽을 뻔했으니 피장파장이며 결론적으로 자신이 이긴 것뿐이라고 맞선다 / 선후·근거: main_36_01 L65-L67(연표 750)에서 드러난 라피의 현재 대립 태도다
- Neon temporal_anchor:PAST_AS_PRESENT — main_36_01 L65~67: 라피: 나는 너 때문에 머리가 망가질 뻔했어. / 라피: 베히모스에게는 죽을 뻔했고. / 라피: 피장파장이야. 결론적으로 내가 이긴 것뿐이지.

### D1__198__003 (A3_1210)

- 원 rationale: 상태: 블랑이 즐거움을 드리는 일을 가리켜 우리 코인 러시가, 테트라의 니케가 할 일이라고 함께 말하여 코인 러시가 테트라 측 업장임을 드러낸다 / 선후·근거: 두 구절을 나란히 말한 대사에서 관할 관계를 추론하므로 가능성으로 두며 단일 장면 초기 기록이다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — 코인_러시_00 L100~100: 아주 잠시라도 아픔을 잊을 수 있는 즐거움을 드리고 싶어요
- Neon record_whole:EVIDENCE_NOT_SUPPORT — 코인_러시_00 L103~103: 그게 우리 코인 러시가
- Neon record_whole:EVIDENCE_NOT_SUPPORT — 코인_러시_00 L106~106: 테트라의 니케가 할 일이니까요

### D1__034__058 (A3_1222)

- 원 rationale: 상태: 파피용이 자신이 방주 부사령관 직속 라인이라 방주 상층부와 커넥션을 터 주는 등 도로시의 보험이 될 수 있다며 자신에게 손대지 말라고 거래를 제안한다 / 선후·근거: main_20_14(연표 450)에서 방주 연결을 매개로 한 공조 제안이 처음 나온다
- Neon claimants:WRONG_CLAIMANT — main_20_14 L41~42: 도로시: 좋아요. 제게도 손해될 이야기는 아닌 것 같네요. / 도로시: 하지만 몇 가지 조건이 있어요.

### D1__146__008 (A3_1231)

- 원 rationale: 상태: 아르카나가 자신을 미미르 부속 고등학교 통합 P반 아르카나라고 밝힌다 / 선후·근거: 2부 학생-아르카나 갈래 47장면에서 밝힌 소속으로 별도 이야기의 갈래 기록이라 독립으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — 2x2_love_2ch_47 L215~216: 아르카나: 미미르 부속 고등학교, 통합 P반 아르카나. / 아르카나: 선배에게 할 말이 있습니다!
- Neon record_whole:SAME_STATE_SPLIT — 2x2_love_1ch_04 L135~135: 아르카나: 공식적으로 입학할 시기는 아니라서, 전학으로 처리된다고 들었어요.
- Neon record_whole:SAME_STATE_SPLIT — 2x2_love_1ch_04 L141~141: 아르카나: 미미르 부속고 같은 학교는 따로 없어서, 말이 전학이지 입학이나 다름 없대요.

### DR1__006__038 (A3_1233)

- 원 rationale: 상태: 어차피 한 팀으로 구르게 되었으니 잘 부탁한다는 크로우의 인사에 지휘관이 살살 부탁한다고 답해, 이미 한 팀이 된 관계를 서로 확인한다 / 선후·근거: 크로우는 이미 한 팀이 된 뒤에(L158 '한 팀으로 구르게 된 거') 인사하고 지휘관이 곧바로 응수한다(L173). 팀 관계가 이 대화에서 새로 성립한 것이 아니라 같은 대화 앞 기록 DR1__006__036의 인사에 이어 같은 관계를 확인한 것이다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_crow_001 L63~63: 옆에 가까이 두진 마
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_crow_001 L105~105: 불발탄을 다루듯이 해야 하는 법이야
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_crow_001 L167~167: 앞으로 골치는 제법 아파지겠지만
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_crow_001 L170~170: 적어도 심심하진 않게 해주지
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_crow_001 L176~176: ···크로우는 읽고도 답장이 없다.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_crow_001 L179~179: 뭐든 정도껏 할 의사는 없는 듯하다.

### D1__150__003 (A3_1235)

- 원 rationale: 상태: 민트의 거듭된 권유를 지휘관이 받아들여 두 사람이 함께 민트의 숙소로 간다 / 선후·근거: 앞 기록 D1__150__002의 초대에 바로 이어 지휘관이 알겠다고 수락하고 함께 숙소로 향한다

### D1__175__014 (A3_1240)

- 원 rationale: 상태: 베히모스가 하얀색 방주(유사 방주)는 포비스트의 집이니 다시 오면 된다고 말하고 레비아탄이 그렇다고 동의한다 / 선후·근거: 앞 기록 D1__175__013에 이어 main_46_07 L116, L120-L122에서 대사로 거처 인식을 재확인한다
- Neon record_whole:SAME_STATE_SPLIT — main_46_07 L116~118: 하얀색 방주. 퀸을 만들기 위해 지어진 의식용 공간. / 하지만 이제는 집이 되어버린 곳. / 리버렐리오에 의해 엉망이 되었지만, 수복하는 것조차도 즐거웠던 공간.
- Neon record_whole:SAME_STATE_SPLIT — main_46_07 L120~121: 베히모스: 다시 오면 돼. 우리 집이니까. / 레비아탄: 아, 응. 그렇지.

### DR1__004__022 (A3_1251)

- 원 rationale: 상태: 요즘도 슈엔과 사이좋게 지내느냐는 지엔의 물음에 네온이 여전히 사이가 좋다고 답한다 / 선후·근거: main_41_12(연표 830)에서 네온이 주장한 쌍방 우호 진술이다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_41_12 L8~9: 지엔: 요즘도 그렇게 [사이 좋게] 지내고 있어요? / 네온: 그럼요. 사이 좋죠. 여전히.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_41_12 L75~76: 네온: 미실리스랑 거래하는 건 안 내키는데요. / 지엔: 우리 착한 동생이 회사를 참 잘 일궈놨네.

### D1__203__043 (A3_1261)

- 원 rationale: 상태: 폴리와 미란다가 물러간 뒤 현장에 나타난 율하가 A.C.P.U.가 웬일로 머리를 숙이고 부탁한다 했더니 그럴 만했다고 말해, 앞서 A.C.P.U.가 율하 측에 협조를 부탁했음을 드러낸다 / 선후·근거: mihara_03 L66-L74에서 출동 직전의 부탁을 언급하며 대사에 부탁 대상이 생략되어 있어 가능성으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — mihara_03 L73~73: 율하: ···A.C.P.U가 웬일로 머리를 숙이고 부탁한다 했더니, 그럴 만 했네.
- Neon target:WRONG_TARGET — mihara_03 L68~69: 프리바티: 멈추세요! 트라이앵글입니다! / 미하라: 와. 트라이앵글이 왔네?

### D1__047__036 (A3_1267)

- 원 rationale: 상태: 레드 후드와 만났다는 말을 들은 잉그리드가 통화를 끊고 보안 이슈로 엘리시온 극비 회선을 써서 더미 ID 택티컬티택과 더미 방을 만들어 대화를 이어간다 / 선후·근거: main_26_01에서 잉그리드가 가명 계정 택티컬티택을 만든 유래와 사용이 성립한다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — main_26_01 L33~33: [MESSENGER_START TITLE="택티컬티택" PARTICIPANTS="지휘관,택티컬티택"]
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — main_26_01 L38~38: 보안 이슈로 더미 id와 더미 방을 팠다

### D1__164__085 (A3_1268)

- 원 rationale: 상태: 기다려 달라며 사쿠라가 추구한 그 길이 어떻게 끝나는지 꼭 봐야겠다는 겐조의 말(sakura_04 L74-L76)에 사쿠라가 주인을 무는 개는 필요 없다고 다시 말한다(L77) / 선후·근거: 앞 기록 D1__164__038의 총기 위협 뒤 다음 장면 sakura_04 L77에서 같은 배척을 말로 되풀이한다. 그 뒤에 나오는 복종 약속과 잔류 청원은 D1__164__039, 수용은 D1__164__041이다
- Neon record_whole:SAME_STATE_SPLIT — sakura_03 L163~163: 사쿠라: 이제 보니 제가 주인도 못 알아보는 개를 키우고 있었군요.
- Neon record_whole:SAME_STATE_SPLIT — sakura_04 L77~77: 사쿠라: ··· ···주인을 무는 개는 필요 없습니다만.

### D1__160__022 (A3_1280)

- 원 rationale: 상태: 브리드가 지휘관의 손을 잡아 소파에 앉히고 어깨에 머리를 기대며 부드럽게 뺨을 감싸고 손끝으로 볼을 쓴다 / 선후·근거: 방문을 허용했던 앞 기록 D1__160__004 뒤로 이어지는 brid_silenttrack_04 장면에서 다정한 스킨십으로 깊어진 애정을 드러낸다

### D1__156__072 (A3_1286)

- 원 rationale: 상태: 베르누이아가 나노머신 반딧불이 전언으로 멋대로 다치지 말고 멀쩡한 모습으로 돌아오라며 헨젤의 안전을 당부한다 / 선후·근거: 어제 저녁 회상의 앞 기록 D1__156__070에 이어 17장면 현재 출발길에서 안위를 챙기는 마음이 이어진다
- Neon record_whole:SAME_STATE_SPLIT — gingerbreadhouse_17 L156~157: 베르누이아: 내 망아지들이란다. / 베르누이아: 과거엔 어떨지 모르지만, 지금은 내 소유의 귀한 것들이야.
- Neon record_whole:SAME_STATE_SPLIT — gingerbreadhouse_17 L175~176: 베르누이아: [너희는 내 소유니까, 멋대로 다치지 말고.] / 베르누이아: [멀쩡한 모습으로 돌아오거라. 이 가출 망아지들아.]

### C1__290__013 (A3_1287)

- 원 rationale: 질문: 이벤트 시작 전인데 단체방 연락을 보지 않는 키리와 지휘관에게 무슨 일이 있었는가 / 답: 같은 시각 두 사람은 오픈 전 호러 존을 순찰하고 있었고, 키리가 뒤에서 들린 '저어···' 하는 목소리에 비명을 지르는 소동이 있었다(a.c.p.u._freeze_06 L138-L148) / 근거: 폴리 일행의 장면 뒤 '같은 시각'(a.c.p.u._freeze_06 L88)으로 이어지는 키리·지휘관의 호러 존 순찰 장면이다. 두 사람이 왜 메시지를 보지 않았는지는 직접 나오지 않으므로 가능성이며 남은 의문으로 둔다.
- Neon record_whole:NOT_A_REVEAL — blabla_freezeacpu_002 L121~121: 그나저나 키리랑 지휘관이 연락을 안 보네영
- Neon record_whole:NOT_A_REVEAL — blabla_freezeacpu_002 L130~130: 별일 없어야 할 텐데영
- Neon record_whole:NOT_A_REVEAL — a.c.p.u._freeze_06 L146~148: ???: 저어···. / 키리: 끄아아아아악!! / 그리고 키리의 자신감은 5초 만에 무너지고 말았다.

### D1__156__090 (A3_1290)

- 원 rationale: 상태: 베르누이아가 나노머신 반딧불이 전언으로 멋대로 다치지 말고 멀쩡한 모습으로 돌아오라며 그레텔의 안전을 당부한다 / 선후·근거: 어제 저녁 회상의 앞 기록 D1__156__088에 이어 17장면 현재 출발길에서 안위를 챙기는 마음이 이어진다
- Neon record_whole:SAME_STATE_SPLIT — gingerbreadhouse_17 L156~157: 베르누이아: 내 망아지들이란다. / 베르누이아: 과거엔 어떨지 모르지만, 지금은 내 소유의 귀한 것들이야.
- Neon record_whole:SAME_STATE_SPLIT — gingerbreadhouse_17 L175~176: 베르누이아: [너희는 내 소유니까, 멋대로 다치지 말고.] / 베르누이아: [멀쩡한 모습으로 돌아오거라. 이 가출 망아지들아.]

### D1__107__013 (A3_1292)

- 원 rationale: 상태: 지휘관이 노벨의 인사에 반갑다고 답하고 시스템 지문으로 흥미로운 동거인이 생겼음이 확인된다 / 선후·근거: 앞 기록 D1__107__012의 인사 뒤 같은 대화 말미의 시스템 서술로 확인된다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_novel_001 L7~7: 오늘부터,같은,건물에서,지내게된,
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_novel_001 L10~10: 노벨이라고,)@합니다,,,
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_novel_001 L13~13: 반가워
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_novel_001 L122~122: ···아무래도 아주 흥미로운 동거인이 생긴 것 같다.

### D1__192__039 (A3_1296)

- 원 rationale: 상태: 일단 '곰'이라고 불러 달라는 요청을 지휘관이 수락하고 본인도 '곰은 곰곰이다곰!'이라 자칭하며 화자 표기가 '곰'으로 정해진다 / 선후·근거: 앞 기록 D1__192__038 직후 persona_on_frontline_04 L71-L76에서 수락과 자칭으로 호칭 합의가 이루어진다
- Neon subject:WRONG_SUBJECT — persona_on_frontline_04 L68~68: [OPTION TEXT="···아니, 애초에 곰이 맞는 거야?"]
- Neon subject:WRONG_SUBJECT — persona_on_frontline_04 L71~71: 유키코: ···네, 네. 일단은··· 곰이라고 불러주세요.
- Neon subject:WRONG_SUBJECT — persona_on_frontline_04 L73~73: [OPTION TEXT="으, 응."]

### D1__081__036 (A3_1317)

- 원 rationale: 상태: 나유타가 미러의 의심을 피하기 위해 침식 대상으로 도로시를 선택하도록 사고를 조절해 놓았을 당시 도로시와 그 주위의 동료들을 믿고 있었다고 독백한다 / 선후·근거: chapter_50_04에서 나유타가 과거 사고를 조절해 두었던 시점의 신뢰를 회고하며 그 일이 일어난 장면이 따로 없어 독립 기록으로 둔다

### DR1__004__021 (A3_1321)

- 원 rationale: 상태: 슈엔의 언니 지엔이 동생 슈엔이 카운터스한테 신세를 참 많이 졌다고 들었다고 말한다 / 선후·근거: main_41_12(연표 830)에서 장면 이전 과거의 일로 전언하나 구체적 성립 시점을 특정하지 않아 사슬 밖에 둔다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_41_12 L7~9: 지엔: 우리 예쁜 동생이 카운터스한테 신세를 참 많이 졌다고 들었어요. / 지엔: 요즘도 그렇게 [사이 좋게] 지내고 있어요? / 네온: 그럼요. 사이 좋죠. 여전히.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_41_12 L75~76: 네온: 미실리스랑 거래하는 건 안 내키는데요. / 지엔: 우리 착한 동생이 회사를 참 잘 일궈놨네.

### D1__139__072 (A3_1323)

- 원 rationale: 상태: 에이드가 벨벳을 싫어하는 것이 아니며 코인 러시에서는 벨벳이 주인님을 노리던 상황 때문이었다고 반박한다 / 선후·근거: 같은 장면 바로 앞 줄의 앞 기록 D1__139__071을 즉시 부정하고 동기를 바로잡는다
- Neon relation_type:WRONG_RELATION_TYPE — fatal_maid_06 L50~52: 에이드: 시, 싫어하는게 아니라···! / 에이드: ···코인 러시에서는 상황이 상황이었으니까요. / 에이드: 벨벳이 주인님을 노리기도 했고요.

### D1__050__044 (A3_1329)

- 원 rationale: 상태: 시프티가 중앙 정부 입장을 전하며 필그림으로 분류된 지상 니케와 교전을 벌인 사례는 아주 소수이고 피해도 경미해 필그림만으로는 공식 병력 파견·타격 명분이 되기 어렵다고 설명한다 / 선후·근거: main_29_00(연표 620) 이전의 소수 교전 전례를 전한 진술로 성립 시점을 특정할 수 없어 독립 기록으로 둔다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — main_29_00 L12~16: 시프티: 그래야 병력을 공식적으로 해당 지역에 파견할 수 있으니까요. / 네온: 아하. 필그림 분들은 그래도 그나마 호의적이니까요? / 시프티: 예. 필그림으로 분류된 지상의 니케와 교전을 벌인 케이스는 아주 소수이며 피해도 경미했었으니까요. / 시프티: 현재 상황은 탐색보다는 타격에 중점을 두는 게 맞다고 판단했어요. / 시프티: 그래서, 지성체를 헬레틱으로 특정할 필요가 있었다 쪽에 가깝죠.

### DR1__006__036 (A3_1335)

- 원 rationale: 상태: 크로우가 지휘관과 어차피 한 팀으로 구르게 되었다며 잘 부탁한다고 인사한다 / 선후·근거: blabla_crow_001 합류 구간에서 크로우가 두 사람을 한 팀으로 묶어 말하며 건넨 제안성 인사다
- Neon bidirectional:BIDIRECTIONAL_WRONG — blabla_crow_001 L158~158: 어차피 한 팀으로 구르게 된 거
- Neon bidirectional:BIDIRECTIONAL_WRONG — blabla_crow_001 L164~164: 그런 고로 잘 부탁한다

### D1__166__044 (A3_1337)

- 원 rationale: 상태: 지휘관이 메카 시프티를 메시라고 부르지 않는 게 좋겠다며 약칭 제안을 거절한다 / 선후·근거: 앞 기록 D1__166__043의 제안 직후 같은 장면 L85-L88에서 바로 반대한다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — fool_burst_day_00 L84~84: 시프티: 메카 시프티. 줄여서 메시라고 불러주세요.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — fool_burst_day_00 L86~86: 그렇게는 부르지 않는 게 좋겠어.

### D1__067__031 (A3_1345)

- 원 rationale: 상태: 나유타는 퀸이 새롭게 만들어지는 것을 원천 봉쇄하기 위한 수단으로 지휘관과 마리안을 삼았음을 인정한다 / 선후·근거: 연표 970인 chapter_50_26에서 과거의 이용 사실을 고백하나 성립 시점 장면을 특정할 수 없어 독립 기록으로 둔다

### DR1__018__003 (A3_1348)

- 원 rationale: 상태: 칼리아가 라피의 이름을 듣고 같이 있으면 라피 빼고 다 죽는다며 라피라는 이름 자체가 죽음을 부르는 이름이라고 하고 사신이라 부른다 / 선후·근거: footstep_walk_run_13에서 사신 별칭과 그 유래 주장이 처음 확인된다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — footstep_walk_run_13 L75~78: 칼리아: 사, 사신···! / 라피: ···사신? / 칼리아: 너, 너, 너랑 같이 있으면 주, 죽는다고! 너, 너 빼고 다 죽는다고! / 칼리아: 라, 라피라는 이름 자체가 죽음을 부르는 이름이라고···!

### DR1__002__002 (A3_1361)

- 원 rationale: 상태: 바이저가 갈라진 모더니아(???)가 자신을 퀸을 모시는 모더니아라고 밝힌 뒤 '마리안'이 익숙한 울림이라며 되뇌다 검은 에너지가 일렁이는 가운데 이전 신분인 실버건 스쿼드의 마리안이라고 소개한다 / 선후·근거: main_07_06 현재 시점에는 퀸을 모시는 모더니아 상태이나 장면 이전 마리안으로서의 실버건 스쿼드 소속 자기소개가 드러난 발화이며, 소속 성립 시점은 원문에 특정되지 않아 standalone으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — main_00_03 L49~50: 라피: 마리안이라 했나? 소속과 병과는? / 마리안: 실버건 스쿼드 소속이에요. 병과는 기관총 사수입니다.
- Neon record_whole:SAME_STATE_SPLIT — main_07_06 L43~44: ???: 실버건··· 스쿼드의···. 마리안이라고··· 합니다. / ???: 잘··· 부탁··· 드립니다···.

### DR1__004__033 (A3_1363)

- 원 rationale: 상태: 지휘관이 루드밀라에게 앨리스는 하트의 여왕을 함께 쓰러뜨릴 동료라고 말하고, 메신저에서도 동료에 앨리스가 포함된다고 밝힌다 / 선후·근거: main_05_07(연표 190)과 연표 미지정 메신저(blabla_alice_003)에서 지휘관이 밝힌 쌍방 동료 진술을 한 기록으로 묶고 사슬 밖에 둔다
- Neon record_whole:SAME_STATE_SPLIT — main_05_06 L16~17: 앨리스: ···시종. 당신은 혹시 토끼 씨인가요? / 앨리스: 함께 하트의 여왕을 쓰러뜨리고, 저를 행복의 세계로 데려다줄 토끼 씨인가요?
- Neon record_whole:SAME_STATE_SPLIT — blabla_alice_003 L99~99: 동료에는 앨리스도 포함이야
- Neon record_whole:SAME_STATE_SPLIT — blabla_alice_003 L114~114: 저랑도 동료인 게 당연하겠네요!
- Neon record_whole:SAME_STATE_SPLIT — blabla_alice_003 L117~117: 맞아 정확해

### D1__049__020 (A3_1365)

- 원 rationale: 상태: 프레자일이 리버린이 죽는 게 나을 정도로 식스오를 심하게 무서워한다고 말한다 / 선후·근거: 연표 630(main_30_13 L74-L76)에서 리버린의 식스오에 대한 공포가 언급된다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_30_13 L56~56: 프레자일: 이걸 식스오한테 가져다주려고?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_30_13 L74~76: 프레자일: ···그렇게까지 식스오를 무서워하면서 살 바엔. / 프레자일: 죽는 게 낫겠다. 그치? / 프레자일: 그럼 다른 사람한테 상처도 안 줄테고, 무서운 것도 사라질 테니까.

### D1__145__076 (A3_1366)

- 원 rationale: 상태: AFX 테러 사건 이후 협상 자리에 나가기를 꺼리던 E.H.에게 어머니가 원하는 바를 들어는 보겠으니 사태를 수습하고 싶다면 오라는 메시지를 보내 설득했다고 E.H.가 말한다 / 선후·근거: AFX 테러 사건 이후 협상 제안이 왔을 때 메시지를 받았다고 원문이 시점을 직접 말한다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — enter_heaven_11 L16~19: E.H.: 그럼에도 꺼려 하던 날 설득한 건···. / E.H.: 어머니였어. / E.H.: [네가 뭘 원하는지 들어는 보겠다. 사태를 수습하고 싶다면 와라.] / E.H.: 라고 메시지를 보내오셨지.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — enter_heaven_11 L34~35: E.H.: 예상했듯 그 자리 자체가 함정이었지. / E.H.: 어머니가 만든··· 거대한 함정.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — enter_heaven_11 L85~86: E.H.: 그날 이후, 엔터 헤븐의 수장인 나를 죽이지 못했다는 이유로, / E.H.: 어머니는 모든 책임을 지고 엘리시온의 CEO 자리에서 물러나셨거든.

### D1__188__014 (A3_1369)

- 원 rationale: 상태: 홍련이 이사벨과의 관계를 잠시 동안의 동맹이라 규정하며 궁금한 게 있다면 물어보라고 말한다 / 선후·근거: 같은 장면에서 앞 기록 D1__188__013의 수락 뒤에 이어진 홍련의 대사다
- Neon record_whole:SAME_STATE_SPLIT — goddess_fall_02 L44~47: 홍련: 이사벨 낭자는 공중전이 특기인데, 괜히 나와 엮여 손해를 보는 것 아닌가? / 이사벨: 무장의 사거리가 짧아 반쯤은 접근전을 해야 해. 손해 볼 것까진 아니니 걱정 마. / 홍련: 뭐 몸으로 같이 구르는 처지에 함께 힘내 보세. / 이사벨: ···그래. 잘 부탁해.
- Neon record_whole:SAME_STATE_SPLIT — goddess_fall_02 L50~51: 홍련: 궁금한 게 많은 얼굴이군. / 홍련: 잠시 동안의 동맹이겠으나 궁금한 게 있다면 괘념치 말고 물어보시게.

### D1__175__002 (A3_1371)

- 원 rationale: 상태: 미러가 앨트루이아가 라푼젤과 노아를 흉내 내고 있었다는 말에 맞다고 답하며, 에덴전에서 퀸에게 강렬한 인상을 남긴 이들을 흉내 내 헬레틱으로 만들었다고 밝힌다 / 선후·근거: main_46_04 L65-L72에서 에덴전 이후 과거 창조 경위를 말하나 실제 창조 장면은 특정되지 않아 standalone으로 둔다

### D1__175__004 (A3_1379)

- 원 rationale: 상태: 미러가 앨트루이아가 라푼젤과 노아를 흉내 내고 있었다는 말에 맞다고 답하며, 에덴전에서 퀸에게 강렬한 인상을 남긴 이들을 흉내 내 헬레틱으로 만들었다고 밝힌다 / 선후·근거: main_46_04 L65-L72에서 에덴전 이후 과거 창조 경위를 말하나 실제 창조 장면은 특정되지 않아 standalone으로 둔다

### DR1__023__033 (A3_1384)

- 원 rationale: 상태: 마리아가 떠올린 기억 속에서 마리아 박사가 마리아-2라는 이름에 대해 묻는 마리아에게 자신을 베이스로 만든 것이라 그렇게 지었다고 명명 이유를 답하며, 마리아의 귓가에 계속 마리아 박사의 목소리가 들리는 듯해 발걸음이 느려진다 / 선후·근거: 이름을 직접 묻고 답하는 회상이라 명명 관계로 둔다. 마리아-2에게 한 기억이 마리아의 기억으로 이어진 간접 연결이며 성립 장면이 이 갈래 안에 없어 독립 기록으로 둔다
- Neon target:WRONG_TARGET — fading_affection_1212 L4~6: [다시 한번 잘 부탁해. 마리아-2.] / [···응? 네 이름?] / [어··· 나를 베이스로 만든 거니까 그렇게 지었지?]
- Neon target:WRONG_TARGET — maria-n_09 L189~190: 닥터 마리아: 어··· 나를 베이스로 만든 거니까 그렇게 지었지? / 닥터 마리아: 그런데 너무 똑같으면 헷갈릴 것 같아서, 마리아-2로 부르기로 한거야.
- Neon context_scope:WRONG_CONTEXT_SCOPE — maria-n_09 L189~190: 닥터 마리아: 어··· 나를 베이스로 만든 거니까 그렇게 지었지? / 닥터 마리아: 그런데 너무 똑같으면 헷갈릴 것 같아서, 마리아-2로 부르기로 한거야.

### D1__166__018 (A3_1386)

- 원 rationale: 상태: 통성명 직후 하란이 이사벨에게 앞으로 잘 지내보자고 우호의 말을 건넨다 / 선후·근거: 앞 기록 D1__166__016에 이어 같은 장면 L90-L91에서 하란이 호의를 표하며 이사벨의 추가 대답 없이 대화가 끝난다
- Neon record_whole:SAME_STATE_SPLIT — goddess_fall_mini_03 L75~78: 하란: 만약 그 긴 시간 동안 아무도 찾아낼 수 없어서 괴로워진다면, / 하란: 그래서 다시금 죽고 싶어진다면. / 하란: 그땐. / 하란: 내가 너를 고통 없이 끝내주마.
- Neon record_whole:SAME_STATE_SPLIT — goddess_fall_mini_03 L90~91: 하란: 하란이라고 한단다. / 하란: 앞으로 잘 지내보자꾸나.

### D1__064__051 (A3_1388)

- 원 rationale: 상태: 리틀 머메이드가 레비를 내가 진짜 좋아하는 친구라고 하고(L52), 레비아탄을 끌어안은 뒤 나의 소중한 친구라고 부른다(L108-L110) / 선후·근거: 연표 830(main_41_07)의 친구 재회(014) 뒤 연표 850(main_42_03)에서 리틀 머메이드가 레비를 친구로 지목한다. 친구 지칭은 3.3절대로 쌍방이며 화자는 리틀 머메이드다
- Neon record_whole:SAME_STATE_SPLIT — main_42_03 L48~52: 리틀 머메이드: [레비의 삶은 반짝이고 있어?] / 리틀 머메이드: [그 어두운 동굴을 벗어났어?] / 레비아탄: 나··· 는···. / 리틀 머메이드: [그랬으면 좋겠어.] / 리틀 머메이드: [레비는 내가 진짜 좋아하는 친구니까.]
- Neon record_whole:SAME_STATE_SPLIT — main_42_03 L108~110: 리틀 머메이드가 레비아탄을 끌어안았다. / 리틀 머메이드: [너를 다시 만날 수 있어서, 너무 기뻐.] / 리틀 머메이드: [나의 소중한 친구.]

### D1__198__014 (A3_1390)

- 원 rationale: 상태: A가 실험 결과는 자신들이 예측할 수 있는 부분이 아니라며 책임을 부인·해명한다 / 선후·근거: 앞 기록 D1__198__013 직후 이어진 통화 응답으로 반박한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — 통화기록028594_02 L6~6: A: 실험 결과는 저희가 예측할 수 있는 부분이 아닙···.

### D1__192__048 (A3_1403)

- 원 rationale: 상태: 정의 괴도단이 정의를 지키는 괴도 활동을 한다는 설명을 들은 유키코가 의적이라는 것도 있으니 알겠다고 답해 오늘 임무 성공 시 임시 일원으로 받아주기로 하는 팬텀의 제안이 수락된다 / 선후·근거: 앞 기록 D1__192__047의 제안 뒤 persona_on_frontline_08 L16-L19에서 유키코가 알겠다고 수락한다

### D1__210__031 (A3_1418)

- 원 rationale: 상태: 메카미 시프티가 메카 시프티가 탄생 직후 우주로 쏘아 보낸 지식 전파가 푸른 별에서 120광년 떨어진 행성에 닿아 생명체들이 빠르게 진화하며 시프티 행성이 탄생했다고 주장한다 / 선후·근거: 메카 시프티 탄생 직후라는 원문 시점 표현을 anchor로 두며, 뒤 장면 fool_metal_panic_12 L25에서 메카 시프티가 시프티 행성이 거짓말임을 밝힌다

### DR1__022__001 (A3_1422)

- 원 rationale: 상태: 에이미가 아르카나와 인사를 나눴고 기숙사 룸메이트 사이라고 말한다 / 선후·근거: 학생 경로 2x2_love_1ch_09의 아르카나 선택 갈래에서 처음 확인되는 에이미의 진술이다
- Neon bidirectional:BIDIRECTIONAL_WRONG — 2x2_love_1ch_09 L228~228: 에이미: 아아. 아르카나요?
- Neon bidirectional:BIDIRECTIONAL_WRONG — 2x2_love_1ch_09 L233~233: 에이미: 네. 인사하기도 했고, 기숙사 룸메이트여서요.

### D1__067__055 (A3_1428)

- 원 rationale: 상태: 엘리시온 하퍼(E.H.)는 이제 잉그리드의 인간·니케 강화 계획에 함께하지 못할 것 같다며 멀리서 잉그리드가 만들 앱솔루트와 익스터너 스쿼드를 기다리고 있겠다고 말한다 / 선후·근거: enter_heaven_07 과거 회상 장면 현재 시점에 하퍼가 밝힌 계획 불참 및 응원 의사로, 회상 시점을 연표상 특정할 수 없어 독립 기록으로 둔다
- Neon anchor:ANCHOR_INVALID — enter_heaven_07 L41~41: E.H.: 그때 생각했어.
- Neon anchor:ANCHOR_INVALID — enter_heaven_07 L47~51: E.H.: 그리고··· 결론을 내렸어. / E.H.: 엘리시온의 후계자가 그래서는 안되는 거라면. / E.H.: 이 자리를 버리겠다고. / 잉그리드: 하퍼!! / 엘리시온 하퍼: ···잉그리드. 왔구나.

### D1__157__034 (A3_1431)

- 원 rationale: 상태: 지휘관이 콜렉터를 실제로 도와주어 콜렉터가 오랜만에 배를 채우고 지휘관에게 보상을 건넨다. 콜렉터_01에서 콜렉터가 그때 지휘관이 신경 써 준 덕분이라고 이 도움을 되짚고, 그 덕에 무사히 치료를 끝내 일을 나갈 수 있게 됐다고 말한다(치료를 끝낸 것은 그 뒤의 일이다) / 선후·근거: D1__157__033에서 돕고 싶다고 말한 뒤 같은 장면에서 도움을 실행하고 보상을 주고받는다. 콜렉터_01의 회고는 같은 도움을 되짚는 말이라 이 기록에 함께 둔다
- Neon progression:FALSE_CHANGE — 콜렉터_00 L194~194: 그래도 도와주고 싶어.
- Neon progression:FALSE_CHANGE — 콜렉터_00 L204~204: 덕분에 오랜만에 배를 좀 채울 수 있었습죠
- Neon progression:FALSE_CHANGE — 콜렉터_00 L207~207: 무리해서 보상을 준 거 아냐?
- Neon progression:FALSE_CHANGE — 콜렉터_01 L54~54: 우리 지휘관님이 그때 신경 써주시는 바람에

### DR1__012__021 (A3_1434)

- 원 rationale: 상태: 프리 랫이 과거 프린세스가 아무것도 없으면서 스톨 3세를 몸종이랍시고 부리며 말과 행동을 거칠게 했다고 비난한다 / 선후·근거: 과거 행태에 대한 제3자 평가이며 시작 시점을 특정할 수 없어 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_43_04 L18~20: 프리 랫: 솔직히 얼마나 꼴 보기 싫었는 줄 알아? / 프리 랫: 아무것도 없는 놈이 너를 몸종이랍시고 부리면서 말이나 행동을 그따위로 하던 게. / 스톨 3세: 돈 받고 하던 일이라서 나는 괜찮았어.

### D1__064__020 (A3_1437)

- 원 rationale: 상태: 헨젤이 신데렐라가 건방지다고 생각하여 코를 납작하게 만들어주겠다고 다짐한다 / 선후·근거: old_tales_05(연표 30)에서 처음 드러나는 견제 태도다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — old_tales_05 L76~82: 신데렐라: 세이렌. 헨젤. 그레텔. / 신데렐라: 먼저 갈게. / 신데렐라: 따라와. 더 늦기 전에. / 리틀 머메이드: 아으. 아우으. / 헨젤: 헨젤과 그레텔은 신데렐라가 건방지다고 생각해. / 헨젤: 그러니 코를 납작하게 만들어줘야겠다고 다짐했어. / 신데렐라: 후후. 기대할게.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — old_tales_05 L118~118: 웃고 떠드는 동료들.

### D1__036__006 (A3_1441)

- 원 rationale: 상태: 세실이 니케 제작 기술 교환을 제안하면서도 방주를 싫어하는 것은 말할 것도 없다고 직접 밝힌다 / 선후·근거: ark_guardian_00에서 지휘관이 에덴으로 오고 있다고 한 뒤 main_44_05에서 에덴에 온 지휘관이 바로 돌아가는 시점이므로 원문 사건 진행에 따라 이어진다
- Neon record_whole:SAME_STATE_SPLIT — ark_guardian_00 L45~47: 세실: 그 사람을 통해서 방주에게 니케 제작 기술을 양도해달라고 요구해 볼 생각이예요. / 스노우 화이트: 너는 그래도 괜찮은 건가? / 세실: 당연히 안 괜찮죠. 자존심도 상하고 기분도 나빠요.
- Neon record_whole:SAME_STATE_SPLIT — main_44_05 L18~18: [OPTION TEXT="방주를 싫어하는 것 아니었어?"]
- Neon record_whole:SAME_STATE_SPLIT — main_44_05 L21~21: 세실: 싫어해요. 말할 것도 없죠.

### D1__034__039 (A3_1447)

- 원 rationale: 상태: 노아가 지휘관 일행을 전우라고 부른 하란의 말을 부정하며 자신들보다 약한 단순 서포트 취급으로 깎아내린다 / 선후·근거: main_21_03(연표 460)에서 지휘관 일행을 향한 깔봄과 전우 부정이 나타난다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_21_03 L85~88: 하란: 같은 적을 두고 함께 싸운 전우이기도 하고. / 노아: 켁. 쟤들이 전우? 그냥 우리 서포트 아니었어? / 아니스: 꼬맹이가 버릇이 없네. / 노아: 난 없어도 되거든~ 너희보다 쎄니까~ 꼬우면 쎄지시던가~
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_21_03 L97~98: 네온: 귀엽네요. / 아니스: 애다 애야.

### D1__158__052 (A3_1451)

- 원 rationale: 상태: 임시 대피소에 온 여자친구가 라디오에서 J의 부대 전멸 소식을 듣고도 휴대폰을 고쳐 연락하지 않는 J를 원망하며 자신을 보고 싶어 하긴 하는지, 사랑하긴 했는지 의심한다 / 선후·근거: 휴대폰을 고치라고 몇 번을 말했잖아라는 언급으로 앞 기록 D1__158__050 이후 원망과 사랑 의심이 생겼음이 확인된다
- Neon relation_type:WRONG_RELATION_TYPE — 여자친구의편지_03 L2~12: 자기야 나는 지금 임시 대피소에 와있어. / 이 편지도 써봤자 보낼 수도 없겠지. / 근데 지금 편지라도 안쓰면 미쳐버릴 것 같아. / 라디오에서 자기가 있는 부대가 전멸했다는 내용이 나오더라? / 제발 부탁이니까 살아있으면 연락 좀 해줘. / 내가 휴대폰 고치라고 몇 번을 말했잖아. / 이러면 우리가 서로 살았는지 죽었는지 어떻게 알아? / 나 보고 싶긴 한 거야? 날 사랑하긴 했니? / 나였으면 진작 휴대폰 고치고 연락했을 거야. / 나 정말 너무 힘들어. / 제발 연락 줘.

### D1__043__052 (A3_1454)

- 원 rationale: 상태: 올드 테일즈를 지휘관 직속으로 등록하도록 밀어주는 버닝엄에게 지휘관이 감사를 표한다 / 선후·근거: chapter_50_28(연표 970) L49에서 드러난 지휘관의 감사 진술이다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — chapter_50_28 L44~45: 버닝엄: 물론 그만한 힘을 가진 니케들을 개인의 직속으로만 두는 것이 괜찮은가에 대한 많은 얘기가 있었지만···. / 버닝엄: 그 개인이 자네야.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — chapter_50_28 L49~49: [OPTION TEXT="···감사합니다."]

### D1__156__071 (A3_1456)

- 원 rationale: 상태: 베르누이아가 떠나는 가출 망아지들에게 나노머신 반딧불이로 자신의 소유이니 멋대로 다치지 말고 멀쩡한 모습으로 돌아오라고 전한다 / 선후·근거: 출정을 불허하고 붙잡던 앞 기록 D1__156__067·D1__156__069 이후 17장면 현재에서는 소유권을 내세운 채 가출 출정을 보내주며 무사 귀환을 명한다
- Neon progression:FALSE_CHANGE — gingerbreadhouse_17 L156~157: 베르누이아: 내 망아지들이란다. / 베르누이아: 과거엔 어떨지 모르지만, 지금은 내 소유의 귀한 것들이야.
- Neon progression:FALSE_CHANGE — gingerbreadhouse_17 L175~176: 베르누이아: [너희는 내 소유니까, 멋대로 다치지 말고.] / 베르누이아: [멀쩡한 모습으로 돌아오거라. 이 가출 망아지들아.]

### D1__119__025 (A3_1460)

- 원 rationale: 상태: 아크레인저 블랙이 방주의 영웅인 트로니가 도와준다니 고맙고 영광이라고 말한다 / 선후·근거: 회상 구간(20분 전) 메모로 별도의 앞선 성립 장면이 없고 연표 없는 장면이 섞인 다른 기록과의 선후도 정할 수 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — d.ark_hero_06 L33~34: 아크레인저 블랙: 그들의 희망을 지켜낸 네가 히어로가 아니면, 누가 히어로겠나. / 아크레인저 블랙: 감사를 표하지.
- Neon record_whole:SAME_STATE_SPLIT — ark_ranger_21 L85~85: 아크레인저 블랙: ···고맙다. 트로니.
- Neon record_whole:SAME_STATE_SPLIT — ark_ranger_21 L87~87: 아크레인저 블랙: 그래. 나야말로 방주의 영웅이 도와준다니 영광이다.

### D1__163__022 (A3_1464)

- 원 rationale: 상태: 전초기지가 니케 프리바티의 집이 되면 된다는 지휘관의 제안을 프리바티가 싫지 않다며 그걸로 충분하다고 받아들인다 / 선후·근거: 앞 기록 P21의 제안을 privaty_04 이어지는 대화에서 프리바티가 수락해 합의가 성립한다
- Neon relation_type:WRONG_RELATION_TYPE — privaty_04 L145~146: 프리바티: 전초기지는 니케를 위한 곳이라는 거···. / 프리바티: 여전히 제게도 유효한 건가요?
- Neon relation_type:WRONG_RELATION_TYPE — privaty_04 L153~153: [OPTION TEXT="이곳은 니케 프리바티의 집이 되면 되지."]
- Neon relation_type:WRONG_RELATION_TYPE — privaty_04 L162~163: 프리바티: 아뇨. / 프리바티: 그걸로 충분해요.

### D1__086__038 (A3_1473)

- 원 rationale: 상태: 에닉이 과거 필그림 나유타가 자신에게 퀸 인자 파장 정보를 제공했다고 언급한다 / 선후·근거: maria-n_10 이전의 정보 제공 사실을 되짚는 에닉의 진술로 사슬 밖에 standalone으로 둔다

### D1__078__001 (A3_1479)

- 원 rationale: 상태: 스노우 화이트가 지상을 인류에게 돌려주기 위해 랩쳐의 여왕(퀸)을 죽이려 하며, 언니 릴리바이스의 몸을 빼앗아 모독한 비겁한 도둑놈이라 규탄하고 반드시 죽이겠다는 적대와 살의를 거듭 밝힌다 / 선후·근거: 연표 미상인 snowwhite_02(L171)에서 랩쳐의 여왕을 죽이려 한다고 말하고, goddess_fall_27(연표 840, L151-162), 퀸 공략전 이후 과거의 꿈을 꾸기 전 시점인 ark_guardian_00(연표 51 표기이나 원문 L49·L77-82상 퀸 공략전 직후), main_46_09(연표 920, L15), chapter_48_06(연표 950, L36-38), chapter_48_07(연표 950, L250-252)에서 같은 적대 의지를 되풀이한다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — ark_guardian_00 L49~49: 세실: 하지만 이번 퀸 공략전을 통해 깨달은 게 있어요.

### D1__081__042 (A3_1481)

- 원 rationale: 상태: 항상 무리한다며 무슨 일이 있으면 꼭 이야기해 달라는 스노우 화이트의 요청에 릴리바이스가 물론이라며 수락해 이야기해 주겠다는 약속이 성립한다 / 선후·근거: ark_guardian_09에서 스노우 화이트의 요청과 릴리바이스의 수락 대사로 성립하며, 앞 기록(D1__081__005)에 연표 없는 red_ash_lost_08이 함께 묶여 있어 순서 근거는 미상으로 둔다
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — ark_guardian_09 L35~35: 릴리바이스: 아니. 너한테만 이야기하려고.
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — ark_guardian_09 L113~114: 스노우 화이트. / 나는 죽어.
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — ark_guardian_09 L124~126: 스노우 화이트: 호, 혹시나 무슨 일 있으면 꼭 얘기해줘야 해요. 알겠죠? / 스노우 화이트: 언니는 항상 무리하니까. / 릴리바이스: 응. 물론이지.

### D1__181__011 (A3_1486)

- 원 rationale: 상태: 카밀라가 맡고 있으면 안정되고 기도에 도움이 되는 디퓨저 향을 매일 나눠준다고 중년 남자가 말한다 / 선후·근거: kill_the_lord_10에서 중년 남자가 방에 있는 디퓨저를 가리키며 말한다
- Neon subject:DIRECTION_REVERSED — kill_the_lord_10 L59~61: 중년 남자: 카밀라님이 매일 나눠주시는 이 향. 이걸 맡고 있으면 그렇게 안정돼요. / 남자는 방에 있는 디퓨저를 가리켰다. / 중년 남자: 기도에 도움이 되는 향인데, 아주 효과 만점이더라구요.
- Neon target:DIRECTION_REVERSED — kill_the_lord_10 L59~61: 중년 남자: 카밀라님이 매일 나눠주시는 이 향. 이걸 맡고 있으면 그렇게 안정돼요. / 남자는 방에 있는 디퓨저를 가리켰다. / 중년 남자: 기도에 도움이 되는 향인데, 아주 효과 만점이더라구요.

### D1__003__018 (A3_1489)

- 원 rationale: 상태: 지휘관이 라피에게 살아 있어 줘서 고맙다고 하고 서로를 희생시키지 않는다고 밝히며, 라피가 그 무엇보다 소중하고 어쩔 수 없는 선택을 했을 때 편을 들어 줄 동료라고 말하고 자신을 믿어 달라고 한다. main_28_02의 "그때도 너희는 내 동료일 테니까."는 쌍방 동료 지목이라 따로 기록한다(D1__003__068) / 선후·근거: 앞 기록(연표 280) 뒤인 main_24_11(연표 490)부터 main_31_09(연표 640)까지 공식 연표 순서대로 유대와 신뢰 표현이 깊어진다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — main_31_09 L126~130: 라피: ··· ···. / [CHOICE_START] /   [OPTION TEXT="날 믿어줘. 최악의 상황은 일어나지 않을 거야."] /   [OPTION_END] / [CHOICE_END]

### D1__020__054 (A3_1498)

- 원 rationale: 상태: 은화가 던진 USB를 라피가 받는다는 지문이 있고, 은화는 그것이 "잉그리드가 준비한 택티컬 업 OS"라며 맘에 들면 정식으로 요청하라고 한다. 잉그리드 쪽에서 준비한 장비가 라피에게 실제로 건네졌다 / 선후·근거: main_34_04(연표 670) L26-29에서 전달이 이뤄지며 다른 기록과 사슬로 잇지 않는다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — main_34_04 L27~29: 은화가 던진 USB를 라피가 받았다. / 은화: 잉그리드가 준비한 택티컬 업 OS다. / 은화: 확인해 보고 맘에 들면 정식으로 요청해. 네 취향에 맞게 변경을 요구해도 좋아.

### D1__047__031 (A3_1506)

- 원 rationale: 상태: 라푼젤과 라피의 대화를 통해 레드 후드가 과거 1차 침공 당시 실존했던 갓데스 스쿼드의 니케였음이 지문으로 확인된다 / 선후·근거: 과거 1차 침공 시절 소속 사실을 뒤 장면에서 확인하는 기록이라 성립 뒤 사슬로 잇지 않고 독립 기록으로 둔다
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — main_26_01 L418~420: 레드 후드는 갓데스 스쿼드의 니케다. / 즉, 실존했던 니케라는 얘기다. / 잉그리드가 말한 [방주가 뒤집어질 수도 있다]는 의미가 뭔지 알 것 같다.
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — main_26_01 L426~426: 어떤 일이 일어날지 나는 짐작조차 할 수 없을 것 같다.

### D1__163__021 (A3_1510)

- 원 rationale: 상태: 전초기지가 니케를 위한 곳이라는 점이 집이 중앙 정부인 자신에게도 유효한지 묻는 프리바티에게 지휘관이 이곳은 니케 프리바티의 집이 되면 된다고 제안한다 / 선후·근거: privaty_04에서 지휘관이 먼저 전초기지를 니케 프리바티의 집으로 삼자고 제안한다
- Neon relation_type:WRONG_RELATION_TYPE — privaty_04 L145~146: 프리바티: 전초기지는 니케를 위한 곳이라는 거···. / 프리바티: 여전히 제게도 유효한 건가요?
- Neon relation_type:WRONG_RELATION_TYPE — privaty_04 L151~151: 프리바티: 제 집은 여전히 중앙 정부인데도?
- Neon relation_type:WRONG_RELATION_TYPE — privaty_04 L153~153: 이곳은 니케 프리바티의 집이 되면 되지.

### DR1__001__013 (A3_1513)

- 원 rationale: 상태: 에닉이 7호와 니케 마리아 모델의 친밀도가 높아질수록 작전 달성률과 이후 퀸 인자 발생 확률이 높아진다고 추론한다 / 선후·근거: maria-n_15 말미에서 두 대상의 상호 친밀도에 대한 에닉의 평가가 처음 제시된다

### D1__158__064 (A3_1516)

- 원 rationale: 상태: 녹음자가 과거 생일 선물로 사 준 태양열 충전 카세트 플레이어를 친구(레드 후드)가 항상 짱박아 두던 곳에 놓아두었다고 밝힌다 / 선후·근거: 녹음 시점 이전에 선물을 사 주고 숨겨 두던 곳에 놓아둔 과거 행위이며 성립 시점을 특정할 수 없어 독립으로 두고, 끝점 특정에 다른 장면 결합이 필요해 가능성으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — 잘지내라친구_00 L6~7: 네가 떠난 지 벌써··· 몇 년이지? 아무튼 오래됐네. / 보고 싶다 인마.
- Neon record_whole:SAME_STATE_SPLIT — 잘지내라친구_03 L2~5: 네가 이걸 볼 날이 올진 모르겠지만, / 네 생일 선물로 사 준 그 뭐냐. / 태양열로 충전되는 카세트 플레이어. / 항상 네가 짱박아두던 곳에 놔뒀어. 고맙지?
- Neon record_whole:SAME_STATE_SPLIT — 잘지내라친구_03 L8~9: 그동안 같이 놀아서 즐거웠어. / 잘 지내라, 친구.

### DR1__023__034 (A3_1522)

- 원 rationale: 상태: 마리아가 떠올린 과거 기억 속에서 창조주인 닥터 마리아가 우리는 이제 운명공동체라고 말한다 / 선후·근거: 기억 속 발화자가 닥터 마리아임은 같은 대사가 나오는 maria-n_09와 결합해 확인되며 성립 장면이 이 갈래 밖에 있어 독립 기록으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — maria-n_09 L194~195: 닥터 마리아: 그럼, 다시 한번 잘 부탁해. 마리아-2. / 닥터 마리아: 우리는 이제 운명공동체야.
- Neon context_scope:WRONG_CONTEXT_SCOPE — fading_affection_1213 L10~12: 그날, 쑥스러움을 숨기던 웃음을 기억한다. / 그날의 따뜻함을, 목소리를 기억한다. / [우리는 이제 운명공동체야.]

### C1__123__003 (A3_1525)

- 원 rationale: 질문: 라푼젤이 말한 '방주 쪽에 난 큰일'과 지휘관에게 통신이 닿지 않은 사정은 무엇인가 / 답: 방주 내부에 랩쳐가 침공하고 통신이 단절된 사태(main_22_00 L3-L22) / 근거: 지상의 순례자가 방주 쪽에 큰일이 나 지휘관이 바쁘고 통신이 닿지 않는다고 간접 언급한 내용이 방주 랩쳐 침공 및 통신 두절 사태와 부합한다.

### D1__020__005 (A3_1527)

- 원 rationale: 상태: 목단은 이그조틱이 아우터 림과 연이 있다고 말한다 / 선후·근거: main_23_05(연표 480)에서 목단이 추적을 위해 연고 관계를 언급하는 제3자 진술로 사슬 밖에 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — main_23_05 L22~23: 목단: 그럼 얘기가 빠르겠어. 나 여기 그 녀석들 잡으러 왔거든. / 목단: 이그조틱은 아우터 림과 연이 있으니까, 여기부터 털어보려고.

### D1__040__027 (A3_1531)

- 원 rationale: 상태: 도로시가 자신을 초대한 분이 버닝엄 부사령관이라고 말한다 / 선후·근거: main_23_01(연표 480) 이전의 초대를 말하나 성립 시점이 원문에서 특정되지 않으므로 standalone으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — main_23_01 L45~47: 도로시: 버닝엄 부사령관님은 어디에 계신가요? / 아니스: ···그 인간은 왜 찾는데? / 도로시: 아. 저를 초대한 분이 버닝엄 부사령관님이거든요.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — main_23_01 L62~65: 버닝엄: 지, 진짜 왔다고? / 도로시: 어머. 그냥 한 번 해본 말이었나요? / 버닝엄: 아, 아니. 그건 아냐. / 버닝엄: 벼, 병력을 그쪽으로 보내겠다. 거, 거기서 대기, 대기해 줘.

### C1__050__011 (A3_1534)

- 원 rationale: 질문: 길로틴은 왜 눈에 잠든 힘을 쓰지 않으려 했으며 이 힘이 가져올 파멸을 두려워했는가 / 답: 허가 없이 안구를 사용한 뒤 36시간 이내에 중앙 정부의 사후승인을 받지 못하면 길로틴 자신의 뇌가 파괴되기 때문이다(ice_dragon_saga_04 L102-L103) / 근거: main_12_08 L123, L130에서 길로틴이 '쓰지 않으려 했지만', '두렵다. 이 힘이 가져올 파멸이'라며 안구 사용을 꺼렸고, ice_dragon_saga_04에서 길로틴이 허가 없이 안구를 사용하면 사후승인이 없을 때 뇌가 파괴된다는 제약이 밝혀진다.
- Neon record_whole:NOT_A_REVEAL — main_12_08 L123~124: 길로틴: 어쩔 수 없군. 쓰지 않으려 했지만. / 길로틴: 나의 눈에 잠든 마왕의 봉인을 지금 풀겠다.
- Neon record_whole:NOT_A_REVEAL — main_12_08 L128~130: 라플라스의 총구에 모여든 에너지가 산산이 흩어졌다. / 길로틴: 크크큭···. 또 저질러버렸군. / 길로틴: 두렵다. 이 힘이 가져올 파멸이.
- Neon record_whole:NOT_A_REVEAL — ice_dragon_saga_04 L102~103: 잉그리드: 잉크가 새로이 제작한 시뮬레이션 테스트 도중 길로틴이 허가 없이 안구를 사용했다. / 잉그리드: 앞으로 36시간 이내에 중앙 정부로부터 사후승인을 받지 않으면 길로틴의 뇌가 파괴되는 상황이지.

### D1__079__063 (A3_1536)

- 원 rationale: 상태: 마리안은 퀸이 되기 싫다는 온리 원에게 자신이 대신 퀸을 맡아 온리 원의 소중한 사람은 물론 누구도 죽지 않는 세계를 만들겠다고 다짐하고, 코어를 건네받자 고마움을 표하며 반드시 해내겠다고 말한다 / 선후·근거: chapter_48_06에서 온리 원을 향한 마리안의 보호 다짐과 감사 진술이 직접 드러난다

### D1__066__033 (A3_1544)

- 원 rationale: 상태: 민트가 아니스와 같은 팀이라고 묶어 부르며 우리라면 방주의 별이 될 수 있다고 동료 신뢰를 밝힌다 / 선후·근거: star_anis_21(연표 92)에서 민트가 두 사람을 같은 팀·우리로 묶어 지목한 쌍방 동료 관계 주장이다
- Neon record_whole:SAME_STATE_SPLIT — star_anis_02 L92~93: 민트: 응. / 민트: 쟤가 반짝반짝 빛나는 걸 보고 싶어.
- Neon record_whole:SAME_STATE_SPLIT — star_anis_17 L26~27: 민트: 그런데 저 둘은 아니야. 저 둘은 노력했고, 열심히 했어. 존중받아야 해. / 민트: 둘 건드리지 마. 죽여버릴 거야. 내 아이돌들한테 오물을 뿌리지 마.
- Neon record_whole:SAME_STATE_SPLIT — star_anis_21 L65~68: 민트: 같은 팀이니까 좀 돌려쓰자. 뭐 어때. / 아니스: ··· ···. / 아니스: 될 수 있을까. 방주의 별이. / 민트: 너라면··· 아니, 우리라면 할 수 있어.

### D1__162__029 (A3_1558)

- 원 rationale: 상태: 드라마 속 올란도가 자신이 좋아하는 사람은 실리아라며 처음엔 로잘린을 좋아하는 것 같았지만 아니었고 오퍼레이팅이 점점 집착처럼 느껴져 더는 좋아할 수 없다고 거절한다 / 선후·근거: 같은 장면에서 앞 기록 D1__162__028의 요청 직후 이어지는 거절이다
- Neon progression:FALSE_CHANGE — signal_04 L15~17: 로잘린: [선배. 좋아해요.] / 로잘린: [선배 주위에 아무리 많은 니케가 있어도 괜찮아요. 그래도 선배가 좋아요!] / 로잘린: [전장에서뿐만 아니라 선배의 일상도 오퍼레이팅 할 수 있게 해주시면 안 될까요?]
- Neon progression:FALSE_CHANGE — signal_04 L18~18: 올란도: [···미안. 나 사실 좋아하는 사람이 있어.]
- Neon progression:FALSE_CHANGE — signal_04 L22~23: 올란도: [미안. 처음엔 분명히 널 좋아하는 것 같았지만 아니었어.] / 올란도: [난 네 오퍼레이팅이 점점 집착처럼 느껴져서··· 더는 좋아할 수 없을 거 같다.]
- Neon prev_link_ids:FALSE_CHANGE — signal_04 L15~17: 로잘린: [선배. 좋아해요.] / 로잘린: [선배 주위에 아무리 많은 니케가 있어도 괜찮아요. 그래도 선배가 좋아요!] / 로잘린: [전장에서뿐만 아니라 선배의 일상도 오퍼레이팅 할 수 있게 해주시면 안 될까요?]
- Neon prev_link_ids:FALSE_CHANGE — signal_04 L18~18: 올란도: [···미안. 나 사실 좋아하는 사람이 있어.]
- Neon prev_link_ids:FALSE_CHANGE — signal_04 L22~23: 올란도: [미안. 처음엔 분명히 널 좋아하는 것 같았지만 아니었어.] / 올란도: [난 네 오퍼레이팅이 점점 집착처럼 느껴져서··· 더는 좋아할 수 없을 거 같다.]

### DR1__016__002 (A3_1561)

- 원 rationale: 상태: 지휘관이 임시 선생직이 끝나는 날까지 결정할 시간을 달라고 요청하자 티아가 화살은 선생님 것이라며 수락해 결정 유예에 합의한다 / 선후·근거: dazzling_cupid_04 L30~L43에서 지휘관의 요청과 티아의 수락으로 약속 성립이 확인된다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — dazzling_cupid_04 L31~31: 지금 당장은 결정 못 하겠어. 그러니까, 시간을 좀 줘.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — dazzling_cupid_04 L38~38: 임시 선생직이 끝나는 날까지.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — dazzling_cupid_04 L42~43: 티아: 으웅~ 당장 가지고 싶지만~ / 티아: 그 화살은 선생님 거니까, 알았어!

### D1__049__026 (A3_1563)

- 원 rationale: 상태: 프레자일이 리버린이 식스오와 오랜 시간 일했으며 아마 가장 오래 같이 일한 사이일 것이라고 회고한다 / 선후·근거: main_44_14 L36-L37에서 발화 이전 과거 이력으로 진술되며 성립 장면을 특정할 수 없어 독립 기록으로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — main_44_14 L36~37: 프레자일: ···리버린은 식스오와 오랜 시간 일 했어요. / 프레자일: 아마 가장 오래 같이 일 한 사이일걸요.
- Neon bidirectional:BIDIRECTIONAL_WRONG — main_44_14 L36~37: 프레자일: ···리버린은 식스오와 오랜 시간 일 했어요. / 프레자일: 아마 가장 오래 같이 일 한 사이일걸요.

### D1__030__041 (A3_1566)

- 원 rationale: 상태: 지휘관이 라플라스에게 같은 목적으로 움직이면 동료라며 자신들은 동료라고 말함 / 선후·근거: blabla_laplace_001 L60-L68에서 지휘관이 동료 관계를 제안·규정함
- Neon bidirectional:BIDIRECTIONAL_WRONG — blabla_laplace_001 L58~58: 그러니 너와 같이 할 수 있는 일은 없다!
- Neon bidirectional:BIDIRECTIONAL_WRONG — blabla_laplace_001 L61~61: 우리는 동료야
- Neon bidirectional:BIDIRECTIONAL_WRONG — blabla_laplace_001 L64~64: 동료!
- Neon bidirectional:BIDIRECTIONAL_WRONG — blabla_laplace_001 L67~67: 같은 목적으로 움직이면 동료야
- Neon subject:DIRECTION_REVERSED — blabla_laplace_001 L58~58: 그러니 너와 같이 할 수 있는 일은 없다!
- Neon subject:DIRECTION_REVERSED — blabla_laplace_001 L61~61: 우리는 동료야
- Neon subject:DIRECTION_REVERSED — blabla_laplace_001 L64~64: 동료!
- Neon subject:DIRECTION_REVERSED — blabla_laplace_001 L67~67: 같은 목적으로 움직이면 동료야
- Neon target:DIRECTION_REVERSED — blabla_laplace_001 L58~58: 그러니 너와 같이 할 수 있는 일은 없다!
- Neon target:DIRECTION_REVERSED — blabla_laplace_001 L61~61: 우리는 동료야
- Neon target:DIRECTION_REVERSED — blabla_laplace_001 L64~64: 동료!
- Neon target:DIRECTION_REVERSED — blabla_laplace_001 L67~67: 같은 목적으로 움직이면 동료야

### D1__040__069 (A3_1571)

- 원 rationale: 상태: 진짜 왔느냐는 자신의 반응에 그냥 한 번 해본 말이었냐고 도로시가 묻자 버닝엄이 그것은 아니라며 초대가 빈말이 아니었음을 인정한다 / 선후·근거: main_23_01(연표 480) 이전의 초대를 버닝엄 본인이 확인한 진술이며 성립 시점이 특정되지 않으므로 standalone으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — main_23_01 L47~47: 도로시: 아. 저를 초대한 분이 버닝엄 부사령관님이거든요.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — main_23_01 L62~65: 버닝엄: 지, 진짜 왔다고? / 도로시: 어머. 그냥 한 번 해본 말이었나요? / 버닝엄: 아, 아니. 그건 아냐. / 버닝엄: 벼, 병력을 그쪽으로 보내겠다. 거, 거기서 대기, 대기해 줘.

### D1__040__028 (A3_1593)

- 원 rationale: 상태: 도반 부대 니케가 도로시와 버닝엄 부사령관이 부사령관실에서 주기적으로 만나고 있다고 보고한다 / 선후·근거: boom_the_ghost_27(연표 700) 시점의 정기 회동 상태를 전한 제3자 보고이므로 standalone으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — boom_the_ghost_27 L69~72: 도반 부대 니케: 하, 하지만 그것 이외에는 특별한 움직임은 없습니다. / 도반 부대 니케: 버닝엄 부사령관님과 부사령관실에서 주기적으로 만나는 것 이외에는···. / 도반: 버닝엄과는 무슨 얘길 했지? / 도반 부대 니케: 아, 알아낼 방법이 없습니다.

### D1__156__089 (A3_1595)

- 원 rationale: 상태: 베르누이아가 떠나는 가출 망아지들에게 나노머신 반딧불이로 자신의 소유이니 멋대로 다치지 말고 멀쩡한 모습으로 돌아오라고 전한다 / 선후·근거: 출정을 불허하고 붙잡던 앞 기록 D1__156__085·D1__156__087 이후 17장면 현재에서는 소유권을 유지한 채 가출 출정을 보내주며 무사 귀환을 명한다
- Neon progression:FALSE_CHANGE — gingerbreadhouse_17 L156~157: 베르누이아: 내 망아지들이란다. / 베르누이아: 과거엔 어떨지 모르지만, 지금은 내 소유의 귀한 것들이야.
- Neon progression:FALSE_CHANGE — gingerbreadhouse_17 L175~176: 베르누이아: [너희는 내 소유니까, 멋대로 다치지 말고.] / 베르누이아: [멀쩡한 모습으로 돌아오거라. 이 가출 망아지들아.]

### D1__007__017 (A3_1597)

- 원 rationale: 상태: 지휘관이 목표 지점에 도착해 작전을 완료하면 이후 지휘관으로서 방주에서 일하게 될 것이라고 들었다고 말한다 / 선후·근거: maria-n_14(연표 95)에서 방주 근무 예정을 전해 들은 상태로 처음 밝힌다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — maria-n_14 L143~143: 아, 한가지 들은 건 목표 지점에 도착하면 작전 완료라고 했어.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — maria-n_14 L147~147: 이후에는 지휘관으로서 방주에서 일하게 될 거라고.

### DR1__001__074 (A3_1600)

- 원 rationale: 상태: 마리안이 지휘관과 동료들의 이름을 부르며 자신을 지켜달라고 바란다 / 선후·근거: second_affection_15에서 지휘관이 없는 자리에서 지휘관의 보호를 기원한다
- Neon record_whole:SAME_STATE_SPLIT — second_affection_15 L65~71: 마리안: 지휘관. 라피. 아니스. 네온. / 마리안: 스노우 화이트. 홍련. 라푼젤. / 마리안: 그리고··· 크라운. 차임. / 마리안: 저를 지켜주세요. / 마리안: 저도 그렇게 할게요. / 마리안: 제가 반드시 지켜줄게요. / 마리안: 모두.
- Neon record_whole:SAME_STATE_SPLIT — main_14_14 L53~53: 마리안: 저는 지휘관 좋아요. 지휘관도 좋고 다 좋아해요.

### C1__211__020 (A3_1604)

- 원 rationale: 질문: 수정을 들고 있던 니케가 왜 느릿느릿 걷다가 쨍그랑 소리와 함께 죽었으며 왜 몸 내부가 수정으로 가득 차 있었는가 / 답: 수정(E2 크리스탈)이 니케의 체내를 잠식해 내부를 수정으로 가득 채우며 몸을 무겁고 삐걱거리게 만들기 때문이다(main_30_11 L15-L16, L94-L98) / 근거: 수정 접촉 후 니케의 몸 내부가 수정으로 가득 차고 움직임이 둔해지는 증상이 해머링의 수정 잠식 상태와 일치한다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — 저주받은보석.txt_03 L9~9: 그녀의 몸 내부는 수정으로 가득 차 있었다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_30_11 L15~16: 드릴리: 수정한테 거의 다 잡아먹혔어. / 드릴리: 내부는 수정으로 거의 꽉 찬 상태라고 보면 돼.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_30_11 L97~98: 카각. 카가각. / 해머링: ···음. 걸을 때 소리가 좀 이상하고, 옛날 게임처럼 동작이 뚝뚝 끊기긴 하지만 걸을 수 있슴다.

### C1__251__022 (A3_1611)

- 원 rationale: 질문: 주둔지 01에서 강해지기 위해 복도 끝 연구실로 향하며 '지금은 내가 할 수 있는 일을 하자. ···다녀올게.'라고 한 미하라는 무엇을 하러 가는 것인가 / 답: 글러트니를 잡을 힘을 얻기 위해 지엔과 거래하여 살아 있는 니케 바디 안에 랩쳐 코어를 넣는 실험을 받으러 가는 것(unbreakable_sphere_18 L138-L151) / 근거: 글러트니 탈출 직후 주둔지 01에 머무는 같은 시점(mihara_bondingchain_00 L6, L23)에 미하라가 강해지기 위해 지엔의 실험대 위에 오르기로 하는 장면과 이어진다.
- Neon record_whole:NOT_A_REVEAL — mihara_bondingchain_04 L68~69: 미하라: 후후, 그렇게··· 세이렌이 이 돌에 그 사람의 얼굴을 새겨주었지. / 미하라가 돌멩이에 새겨진 얼굴을 바라보았다.
- Neon record_whole:NOT_A_REVEAL — unbreakable_sphere_18 L138~139: 지엔: 알겠지만, 살아있는 니케의 바디 안에 랩쳐의 코어를 넣는 건, / 지엔: 사실상 죽겠다고 말하는 거랑 다름없는 거라서요.

### B1__event_lost_relics__white_memory__part_001__020 (A3_1621)

- 원 rationale: 강물 앞에서 검을 휘둘러 물고기를 반 토막 낸 뒤 이번엔 제대로 휘둘러 보겠다고 말한 목소리는 지문에서 강물 앞에 선 홍련의 발화로 직접 서술된다.
- Neon record_whole:FALSE_IDENTITY_REVEAL — white_memory_page_1001220 L2~2: 검은 든 채, 강물 앞에 선 홍련은 물속에서 유유히 헤엄치는 물고기를 향해 검을 살짝 휘둘렀다.
- Neon record_whole:FALSE_IDENTITY_REVEAL — white_memory_page_1001220 L12~12: 홍련은 강물 앞에서 제대로 자세를 잡고, 스노우 화이트는 물고기를 잔뜩 잡아갈 수 있다는 희망에 차 눈을 빛냈다.

### C1__043__014 (A3_1627)

- 원 rationale: 질문: 지금 모인 것들 중 자신과 같은 것이 하나도 없다며 랩칠리언에게 자신이 무엇인지 묻는 피노키오는 무엇인가 / 답: 피노키오를 직접 검사한 나유타는 몸을 이루는 물질과 코어·구조가 니케와 같아 니케로 추정된다고 한다(main_40_03 L113-L119). 일반 니케와 달리 성장하는 까닭은 나유타도 의문이라 하여 정체는 확정되지 않는다 / 근거: 같은 인물 피노키오의 종족에 대한 질문에 검사 결과로 일부 답한다. 추정에 그치므로 가능성이다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — chapter_50_03 L186~186: 피노키오: 아저씨. 나는 무엇이니?
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_40_03 L113~113: 나유타: 일단 피노키오 소저는 니케로 추정되오.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_40_03 L120~121: 맥스웰: 그런데 성장했다고? 말이 돼? / 나유타: 소인도 그것이 의문이외다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_40_03 L126~127: 맥스웰: 니케가··· 맞긴 한 거지? / 나유타: 아마도 그럴 것이외다.

### B1__event_lost_relics__fading_affection__part_005__005 (A3_1642)

- 원 rationale: fading_affection_2315 L13의 '"마리안?"'은 직전(2313)부터 침묵하며 회상에 잠긴 마리안을 눈앞에서 부르는 동행자의 목소리로, 같은 연속 대화 장면인 2313 지문과 2316 마리안의 호칭을 통해 '지휘관'(char_지휘관)임이 직접 드러난다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fading_affection_2315 L2~4: 지휘관이 두려워할 만한 마리안, 자신의 변화. / 기억의 공백. / 순간, 마리안은 마리아 박사와의 기억을 떠올린다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fading_affection_2315 L12~14: 마리안이 침식에 걸린 동안···. / "마리안?" / 지휘관은 어떻게 됐을까?
- Neon reveals_identity:FALSE_IDENTITY_REVEAL — fading_affection_2313 L2~3: "마리안?" / 지휘관은 마리안이 계속 말이 없자, 걱정 가득한 눈으로 바라본다.
- Neon reveals_identity:FALSE_IDENTITY_REVEAL — fading_affection_2316 L5~8: "아니요. 정리하고 가요." / "···마리안?" / "다녀올게요, 지휘관." / "마리안?!"

### C1__038__013 (A3_1647)

- 원 rationale: 질문: 마리안이 창가에서 몸을 맡길 때 떨어져 내린 '꽃'은 무슨 꽃이며 어디서 난 것인가 / 답: 지휘관이 호수 산책로에서 마리안에게 건네준 파란 장미(fading_affection_2121 L9-L13) / 근거: 신도시 분기(2301→6211)에서는 꽃의 정체가 설명되지 않은 채 떨어지나, 같은 날의 다른 탐색 분기인 fading_affection_2121에서 지휘관이 마리안에게 길가에 핀 파란 장미를 선물한다.
- Neon record_whole:NOT_A_REVEAL — fading_affection_6211 L11~12: 마리안이 붉은 하늘 위로 몸을 맡긴다. / 꽃이 떨어져내렸다.
- Neon record_whole:NOT_A_REVEAL — fading_affection_2121 L9~9: 마리안의 눈앞에 파란 장미가 내밀어졌다.

### C1__208__001 (A3_1648)

- 원 rationale: 질문: 아니스가 과거형을 쓰며 떠올린, 보는 동안의 잠깐의 즐거움을 위해 목숨을 걸었던 사람들은 누구인가 / 답: 과거 방주의 아이돌로서 사람들을 위해 춤추고 노래하며 목숨을 걸었던 아니스 자신과 동료 아이돌들(main_42_12 L48-L55) / 근거: 코인_러시_00 L139-L142에서 아니스가 잠깐의 즐거움을 위해 목숨을 거는 사람들이 있었다고 회상하고, main_42_12 L32·L48-L55에서 과거 자신이 사람들을 위해 춤추고 노래하며 목숨을 걸었음을 직접 밝힌다.
- Neon record_whole:NOT_A_REVEAL — 코인_러시_00 L139~142: 아니스: 보고 있는 동안 즐겁다. 아주 잠깐이지만 즐겁다. / 아니스: 그 잠깐을 위해 목숨을 거는 사람들도 있는 거야. / 아니스: ··· ···. / 아니스: 그렇지. 있지. 있었지.
- Neon record_whole:NOT_A_REVEAL — main_42_12 L32~32: 아니스: ···저런 것들 때문에 목숨을 걸었단 말이지. 내가.
- Neon record_whole:NOT_A_REVEAL — main_42_12 L54~55: 아니스: 그런 걸 위해 춤추고 노래하고, 목숨을 걸. / 아니스: 그럴 가치가 있다고 생각해?

### C1__119__028 (A3_1672)

- 원 rationale: 질문: 트로니가 일레그에게 보여주겠다고 한 방주의 동력원 공간에는 무엇이 있는가 / 답: 동력원의 빛에 붉게 물든 공간과 그곳에 널브러진 수많은 시신들(d.ark_hero_13 L5-L6) / 근거: d.ark_hero_13 L2-L13은 복도를 달리던 트로니가 본 환영이고 L13에서 머리를 흔들자 원래 복도가 나타나므로, 그 환영을 실제 동력원 공간의 광경으로 보려면 추론이 필요해 가능성이다.
- Neon record_whole:NOT_A_REVEAL — booms_day_12 L55~56: 트로니: 방주의 동력원. / 트로니: 일레그한테도 보여주고 싶어.
- Neon record_whole:NOT_A_REVEAL — d.ark_hero_13 L5~6: 동력원에서 뿜어져 나오는 빛에 의해 붉게 물든 공간. / 그곳에 널브러진 수많은 시신들이 트로니 앞을 막아섰다.
- Neon record_whole:NOT_A_REVEAL — d.ark_hero_13 L13~13: 트로니가 머리를 흔들자, 다시 원래의 복도가 나타났다.
- Neon record_whole:NOT_A_REVEAL — d.ark_hero_13 L35~35: 일레그: 동력원의 정체를 숨기려는 세력에게 쫓기는 신세가 되는 계.

### C1__240__008 (A3_1694)

- 원 rationale: 질문: 로산나가 침묵의 계율이 걸린 정보라 알면 위험하다며 지휘관에게 사실대로 말해 주지 않은, 지휘관을 노리는 자들의 정체는 무엇인가 / 답: 추락 사고 때 대역을 내세워 살아남은 안토니와 그 패거리였고, 콘실리에리가 그들을 정리했다(rosanna_02 L12-L17) / 근거: rosanna_01에서 로산나가 감춘 사실이 며칠 뒤 rosanna_02의 통화로 드러나지만, 감춘 정보가 바로 이것이라고 말하지는 않아 가능성이다.
- Neon record_whole:NOT_A_REVEAL — rosanna_01 L208~210: 로산나: 어차피 이쪽 세계의 사실 따위 알아서 좋을 게 없고. / 로산나: 특히 침묵의 계율이 걸려 있는 정보 따위를 알게 되면. / 로산나: 그 자체만으로 꽤 위험해질 수 있거든.
- Neon record_whole:NOT_A_REVEAL — rosanna_02 L12~17: 로산나: 안토니는? / 콘실리에리: 살아 있더군요. / 콘실리에리: 추락 사고가 있었을 때, 실제로 떨어진 게 대역이었다는 것 같습니다. / 로산나: 명줄 하나 질기군. / 로산나: 뭐, 됐어. / 로산나: 이젠 정말로 가야할 곳에 갔으니, 미스터를 노릴 일도 없겠지.

### B1__event_lost_relics__fading_affection__part_004__006 (A3_1701)

- 원 rationale: 감전으로 멈춘 블랙스미스의 코어를 마리안과 함께 집중 사격하며 반말('지금이야!!', '부서져라!!')로 외치는 인물이 지문에서 '지휘관'으로 직접 제시되고, 7호의 기록(3129)에서도 같은 장면이 회상되며 maria-n_24·maria-n_26으로 주인공 지휘관(char_지휘관)임이 확인된다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fading_affection_2266 L6~8: 마리안과 지휘관이 블랙스미스의 코어를 향해 집중 사격했다. / "제발···!" / "부서져라!!"
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fading_affection_3129 L4~7: 귓가에 그날의 소리가 들려오는 듯했다. / 투두두두두- / ["제발···!"] / ["부서져라!!"]

### C1__211__026 (A3_1703)

- 원 rationale: 질문: 하모니 큐브 아래에 쓰러진 니케는 어쩌다 그곳까지 흘러들어와 랩쳐와 전투를 벌이게 되었는가 / 답: 고래(마더 웨일)에 의해 지상의 드문 하모니 큐브가 있는 방주 후보군으로 옮겨져 하모니 큐브를 사수하며 주위 랩쳐와 교전했다(반드시사수하라_01 L2-L8) / 근거: 지상에 드물게 남은 하모니 큐브 아래에서 랩쳐와 전투를 치른 뒤 기동 불능이 된 정황이 반드시사수하라 부대의 조우·교전 기록과 맞물린다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — 하모니큐브관찰일지_00 L5~8: 어쩌다 이곳까지 흘러들어왔는지는 기억나지 않는다. / 랩쳐와 전투를 했던 것 같은데, 정신을 차리고 보니 이 꼴이다. / 머리 위엔 하모니 큐브가 떠 있고, 나는 움직일 수 없다. / 하모니 큐브는 열심히 활동하는 듯하다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — 반드시사수하라_01 L2~7: 하, 하모니 큐브 발견! 하모니 큐브 발견! / 젠장···! 여기 방주 후보군이었잖아···! / 망할 놈의 고래는 왜 우리를 이런 곳으로···! / 지휘관은! / 노, 녹았다고? 하여간 이래서 인간은···! / 일단 주위의 랩쳐를 정리해!

### C1__179__014 (A3_1706)

- 원 rationale: 질문: 경쟁자인 요요는 왜 갑자기 찾아와 정가 2억 정도의 테트라 라인 전용 프로그램과 매뉴얼을 건네며 도와주는가(한슨의 '왜 갑자기···'에 요요는 답하지 않는다) / 답: 선물을 '내 작은 성의'라고 한 자신의 말을 녹음해 아니스의 폭언 앞에 붙이고, 리스크 관리 팀이 편집한 녹음본으로 아니스를 폭로할 수 있게 하려는 것이었다(star_anis_07 L52-L69) / 근거: star_anis_06 L138에서 요요가 아니스에게 한 '프로그램과 매뉴얼은 내 작은 성의야'가 star_anis_07 녹음본의 첫머리에 그대로 나오고, 요요가 편집 경위와 폭로에 쓸 방법을 직접 말한다. 선물을 건넨 동기를 요요가 말로 밝히지는 않고 녹음본의 쓰임에서 방문의 숨은 용도를 읽어야 하므로 가능성이다.
- Neon record_whole:NOT_A_REVEAL — star_anis_06 L65~67: 아니스와 눈을 한번 마주친 후, PC 앞에 앉아 있는 프리카에게 USB를 건낸다. / 프리카: ···? / 요요: 프로그램이랑 매뉴얼이에요.
- Neon record_whole:NOT_A_REVEAL — star_anis_06 L72~72: 요요: 회사에 남는 계정 받아온 거니까 마음 놓고 써요.
- Neon record_whole:NOT_A_REVEAL — star_anis_07 L52~55: 요요가 품에서 작은 기계를 꺼내 든다. / 요요: 녹음 해놨어요. / 삣- / 요요: 프로그램과 매뉴얼은 내 작은 성의야.
- Neon record_whole:NOT_A_REVEAL — star_anis_07 L68~69: 요요: 리스크 관리 팀에서 편집해 줬어요. / 요요: 폭로하면 [1위 아이돌에게 열등감을 느껴 저지른 일]이라고 할 수 있겠죠.

