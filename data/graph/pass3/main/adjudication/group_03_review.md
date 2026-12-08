# Pass 3 회차군 3 감사 비교 (2026-12-08)

- 감사 카드 478장, 갈림 97건
- confirmed_low: 65장 중 갈림 8
- confirmed_high: 168장 중 갈림 23
- fix_A: 196장 중 갈림 46
- retract: 49장 중 갈림 20
- 같은 수정(A)·같은 철회 표본 불일치율 26.9% (층마다 문턱 20%) → **fix_A·retract 나머지 전부 감사로 확대**(audit-input --expand-fixes=fix_A,retract)
- 확신도: 같음 300, 한 단계 차이 82(최종 값 유지), 두 단계 1 | evidence_tier 다름 97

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

