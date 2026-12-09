# Pass 3 회차군 4 감사 비교 (2026-12-09)

- 감사 카드 1198장, 갈림 195건
- fix_A: 605장 중 갈림 97
- confirmed_low: 70장 중 갈림 8
- retract: 90장 중 갈림 18
- confirmed_high: 28장 중 갈림 3
- rejudge: 405장 중 갈림 69
- 같은 수정(A)·같은 철회 표본 불일치율 16.5% (층마다 문턱 20%)
- 확신도: 같음 772, 한 단계 차이 177(최종 값 유지), 두 단계 1 | evidence_tier 다름 370

| 카드 | 기록 | 층 | 갈림 | 최종 | Neon | GPT 1 / 2 | 재판정 |
|---|---|---|---|---|---|---|---|
| A4_0005 | DR1__019__013 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A4_0017 | D1__061__025 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:WRONG_TARGET / RETRACT record_whole:WRONG_TARGET | - |
| A4_0020 | C1__233__012 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A4_0029 | D1__103__042 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | - |
| A4_0041 | D1__114__008 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH | - |
| A4_0054 | C1__071__002 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0068 | DR1__006__042 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A4_0070 | C1__046__024 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A4_0073 | C1__031__013 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0084 | D1__138__056 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A4_0097 | D1__122__046 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE | - |
| A4_0103 | D1__114__051 | fix_A | neon_undecided | NEEDS_FIX(가능성, gpt) | UNDECIDED supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX claimants:WRONG_CLAIMANT rationale:QUOTE_CONTEXT_DISTORTED confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX claimants:WRONG_CLAIMANT rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0105 | DR1__007__029 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0126 | D1__026__044 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A4_0137 | C1__279__003 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A4_0140 | D1__192__026 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | CONFIRMED / CONFIRMED | - |
| A4_0146 | DI2__001__036 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0147 | D1__085__011 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE rationale:RATIONALE_OVERREACH | - |
| A4_0149 | D1__084__043 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED / CONFIRMED | - |
| A4_0157 | D1__191__033 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A4_0160 | D1__006__004 | confirmed_low | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A4_0161 | DI2__009__045 | confirmed_high | neon_fix | CONFIRMED(유력한 해석, gpt) | NEEDS_FIX(가능성) bidirectional:BIDIRECTIONAL_WRONG epistemic_status:CLAIM_AS_ESTABLISHED | CONFIRMED / CONFIRMED | - |
| A4_0162 | D1__124__063 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | - |
| A4_0173 | D1__122__039 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A4_0179 | D1__150__059 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0185 | D1__185__015 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A4_0197 | C1__060__010 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | CONFIRMED / CONFIRMED | - |
| A4_0198 | D1__114__028 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A4_0205 | D1__205__005 | confirmed_high | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A4_0217 | D1__199__042 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A4_0223 | D1__203__040 | confirmed_high | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A4_0225 | C1__028__008 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A4_0234 | D1__133__002 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A4_0255 | D1__113__072 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0260 | D1__148__033 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0310 | D1__122__045 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE | - |
| A4_0317 | C1__288__017 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0318 | DR1__003__032 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A4_0343 | D1__038__023 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) target:WRONG_TARGET | RETRACT target:WRONG_TARGET / RETRACT record_whole:WRONG_TARGET | - |
| A4_0354 | D1__145__078 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH | - |
| A4_0357 | D1__029__031 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A4_0359 | C1__064__006 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0364 | D1__185__029 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A4_0368 | C1__069__001 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0374 | D1__197__025 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) epistemic_status:CLAIM_AS_ESTABLISHED | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED | - |
| A4_0381 | D1__113__003 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A4_0382 | C1__027__014 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0383 | D1__100__079 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | - |
| A4_0390 | D1__127__048 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A4_0400 | D1__031__036 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A4_0401 | DR1__017__005 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A4_0402 | C1__204__003 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0406 | D1__116__005 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A4_0409 | D1__196__006 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A4_0421 | C1__025__004 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED | - |
| A4_0424 | D1__151__005 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A4_0425 | D1__108__005 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0429 | DI2__008__039 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0432 | D1__033__041 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A4_0453 | DI2__003__029 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A4_0455 | D1__107__036 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT target:WRONG_TARGET / RETRACT record_whole:WRONG_TARGET | - |
| A4_0458 | C1__122__016 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A4_0462 | D1__087__038 | fix_A | neon_retract | NEEDS_FIX(판단 보류, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0463 | D1__122__014 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A4_0464 | D1__110__069 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A4_0465 | D1__094__009 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A4_0473 | D1__034__011 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A4_0474 | D1__135__049 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID anchor:ANCHOR_INVALID | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A4_0476 | DR1__002__022 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) target:WRONG_TARGET | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0479 | C1__207__016 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0481 | D1__031__023 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0484 | D1__186__024 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:WRONG_SUBJECT / RETRACT record_whole:WRONG_SUBJECT | - |
| A4_0485 | DR1__017__033 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A4_0487 | DR1__006__028 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A4_0502 | D1__089__032 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0510 | D1__069__036 | fix_A | neon_undecided | NEEDS_FIX(유력한 해석, gpt) | UNDECIDED subject:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A4_0512 | D1__152__067 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0513 | D1__148__048 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) target:WRONG_TARGET | RETRACT record_whole:WRONG_TARGET / RETRACT record_whole:WRONG_TARGET | - |
| A4_0515 | D1__070__026 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0517 | D1__149__046 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:EVIDENCE_NOT_SUPPORT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | - |
| A4_0524 | DI2__005__052 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A4_0546 | D1__087__043 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX supporting_evidence:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX supporting_evidence:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH | - |
| A4_0547 | D1__107__075 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0553 | DR1__017__015 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A4_0555 | D1__129__023 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A4_0561 | C1__048__023 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0563 | D1__100__083 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | - |
| A4_0564 | D1__154__060 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(가능성) bidirectional:BIDIRECTIONAL_WRONG epistemic_status:CLAIM_AS_ESTABLISHED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0581 | D1__116__038 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A4_0587 | D1__107__035 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT target:WRONG_TARGET / RETRACT record_whole:WRONG_TARGET | - |
| A4_0589 | D1__110__021 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A4_0592 | D1__186__016 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH / RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH | - |
| A4_0593 | D1__131__011 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(가능성) epistemic_status:DECLARATION_AS_ESTABLISHED | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0597 | C1__084__003 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED / RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED | - |
| A4_0598 | C1__053__040 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH rationale:QUOTE_CONTEXT_DISTORTED | - |
| A4_0599 | C1__078__036 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A4_0601 | D1__177__025 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | - |
| A4_0617 | C1__035__016 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) roles:ROLES_REVERSED | NEEDS_FIX rationale:RATIONALE_OVERREACH rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A4_0624 | C1__067__019 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A4_0626 | C1__043__004 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0631 | D1__138__063 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A4_0634 | D1__090__018 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | - |
| A4_0635 | C1__060__029 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A4_0651 | D1__109__027 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH | - |
| A4_0654 | D1__112__061 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A4_0676 | D1__108__018 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH | - |
| A4_0680 | C1__046__020 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0689 | C1__294__003 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0697 | C1__028__019 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A4_0704 | C1__071__027 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A4_0707 | C1__293__014 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0710 | D1__134__009 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A4_0713 | DR1__014__037 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A4_0720 | DR1__012__034 | fix_A | neon_undecided | NEEDS_FIX(가능성, gpt) | UNDECIDED subject:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0722 | D1__138__025 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH | - |
| A4_0729 | DI2__002__029 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) claimants:WRONG_CLAIMANT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A4_0730 | D1__198__004 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:WRONG_RELATION_TYPE / RETRACT record_whole:WRONG_RELATION_TYPE | - |
| A4_0733 | C1__212__017 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0740 | D1__122__006 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:QUOTE_CONTEXT_DISTORTED confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0746 | D1__083__027 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A4_0747 | D1__185__010 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A4_0750 | D1__038__022 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE | - |
| A4_0777 | DI2__004__030 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | - |
| A4_0778 | C1__162__001 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:NOT_A_REVEAL / RETRACT record_whole:NOT_A_REVEAL | - |
| A4_0786 | D1__069__038 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A4_0787 | DI2__002__037 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A4_0794 | D1__015__047 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / CONFIRMED | CONFIRMED |
| A4_0800 | D1__134__027 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / CONFIRMED | CONFIRMED |
| A4_0807 | D1__153__016 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH / CONFIRMED | CONFIRMED |
| A4_0816 | D1__192__006 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX subject:WRONG_SUBJECT / CONFIRMED | CONFIRMED |
| A4_0821 | DI2__006__041 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH |
| A4_0822 | D1__139__023 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX progression:SAME_STATE_SPLIT prev_link_ids:SAME_STATE_SPLIT order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG |
| A4_0837 | D1__092__017 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:WRONG_SUBJECT target:WRONG_TARGET | CONFIRMED |
| A4_0838 | DR1__010__001 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT target:WRONG_TARGET | CONFIRMED / NEEDS_FIX rationale:RATIONALE_OVERREACH | CONFIRMED |
| A4_0842 | D1__099__059 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX rationale:RATIONALE_OVERREACH / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED |
| A4_0849 | DR1__008__017 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID anchor:ANCHOR_INVALID | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / CONFIRMED | CONFIRMED |
| A4_0862 | D1__137__057 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | CONFIRMED |
| A4_0880 | C1__162__003 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:RATIONALE_OVERREACH / CONFIRMED | CONFIRMED |
| A4_0884 | D1__141__052 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED / NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED |
| A4_0891 | DR1__008__033 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / CONFIRMED | CONFIRMED |
| A4_0898 | D1__116__042 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED |
| A4_0903 | C1__028__018 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:NOT_A_REVEAL | CONFIRMED / RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH |
| A4_0904 | DR1__011__012 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(가능성) | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT |
| A4_0909 | D1__134__026 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG |
| A4_0910 | D1__133__045 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT / RETRACT bidirectional:BIDIRECTIONAL_WRONG record_whole:SAME_STATE_SPLIT | RETRACT record_whole:SAME_STATE_SPLIT |
| A4_0912 | D1__100__045 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | CONFIRMED |
| A4_0913 | D1__104__042 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:ORDER_BASIS_UNSUPPORTED / CONFIRMED | CONFIRMED |
| A4_0916 | D1__037__022 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG supporting_evidence:EVIDENCE_NOT_SUPPORT / NEEDS_FIX supporting_evidence:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH | NEEDS_FIX supporting_evidence:EVIDENCE_NOT_SUPPORT |
| A4_0917 | D1__123__028 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) epistemic_status:CLAIM_AS_ESTABLISHED | CONFIRMED / NEEDS_FIX epistemic_status:CLAIM_AS_ESTABLISHED claimants:WRONG_CLAIMANT rationale:RATIONALE_OVERREACH | CONFIRMED |
| A4_0920 | D1__141__059 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED / NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED |
| A4_0931 | D1__148__028 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE |
| A4_0946 | D1__209__017 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX subject:WRONG_SUBJECT anchor:ANCHOR_INVALID / NEEDS_FIX subject:WRONG_SUBJECT anchor:ANCHOR_INVALID | NEEDS_FIX subject:WRONG_SUBJECT anchor:ANCHOR_INVALID |
| A4_0948 | D1__125__023 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | CONFIRMED |
| A4_0967 | D1__205__027 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED |
| A4_0968 | D1__013__033 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH |
| A4_0969 | D1__141__038 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID |
| A4_0977 | D1__062__025 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH / NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH |
| A4_0978 | D1__054__013 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX subject:WRONG_SUBJECT / NEEDS_FIX subject:WRONG_SUBJECT | NEEDS_FIX subject:WRONG_SUBJECT |
| A4_0986 | DR1__022__050 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED rationale:RATIONALE_OVERREACH / NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED rationale:RATIONALE_OVERREACH | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED rationale:RATIONALE_OVERREACH |
| A4_0987 | D1__117__030 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:WRONG_SUBJECT target:WRONG_TARGET / NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED |
| A4_0988 | D1__135__053 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) epistemic_status:DECLARATION_AS_ESTABLISHED | NEEDS_FIX subject:WRONG_SUBJECT target:WRONG_TARGET / NEEDS_FIX subject:WRONG_SUBJECT target:WRONG_TARGET | NEEDS_FIX subject:WRONG_SUBJECT target:WRONG_TARGET |
| A4_0989 | D1__123__038 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH |
| A4_0991 | D1__205__028 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH / NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED |
| A4_0994 | D1__136__007 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | RETRACT record_whole:SAME_STATE_SPLIT / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | RETRACT record_whole:SAME_STATE_SPLIT |
| A4_1025 | D1__062__005 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH / NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH |
| A4_1026 | C1__198__007 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | RETRACT record_whole:NOT_A_REVEAL |
| A4_1028 | D1__100__031 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED rationale:RATIONALE_OVERREACH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED rationale:RATIONALE_OVERREACH | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED rationale:RATIONALE_OVERREACH |
| A4_1031 | D1__148__051 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX relation_type:WRONG_RELATION_TYPE |
| A4_1038 | C1__073__008 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:NOT_A_REVEAL | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH |
| A4_1045 | DR1__001__109 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX anchor:ANCHOR_INVALID progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED |
| A4_1055 | DR1__023__023 | rejudge | confidence_gap | NEEDS_FIX(판단 보류, carbon) | CONFIRMED(유력한 해석) | NEEDS_FIX target:WRONG_TARGET / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH |
| A4_1058 | D1__090__001 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) claimants:WRONG_CLAIMANT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / CONFIRMED | CONFIRMED |
| A4_1078 | D1__137__055 | rejudge | neon_fix | NEEDS_FIX(가능성, carbon) | NEEDS_FIX(가능성) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT confidence:CONFIDENCE_TOO_HIGH anchor:ANCHOR_INVALID |
| A4_1080 | DR1__023__045 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX rationale:RATIONALE_OVERREACH | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A4_1089 | C1__263__008 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / CONFIRMED | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A4_1095 | D1__177__026 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH / CONFIRMED | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A4_1101 | DI2__006__042 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED | CONFIRMED |
| A4_1102 | D1__117__027 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:WRONG_SUBJECT target:WRONG_TARGET / NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED |
| A4_1110 | C1__088__029 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX subject:WRONG_SUBJECT / NEEDS_FIX subject:WRONG_SUBJECT | CONFIRMED |
| A4_1115 | DR1__007__054 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH | NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH |
| A4_1120 | D1__114__031 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / NEEDS_FIX supporting_evidence:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH | CONFIRMED |
| A4_1121 | D1__150__065 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH / CONFIRMED | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A4_1122 | D1__083__005 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | RETRACT record_whole:WRONG_SUBJECT / CONFIRMED | RETRACT record_whole:WRONG_SUBJECT |
| A4_1126 | DI2__005__033 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / NEEDS_FIX supporting_evidence:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH | CONFIRMED |
| A4_1127 | DI2__005__042 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH |
| A4_1130 | D1__153__018 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED |
| A4_1141 | D1__089__025 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG confidence:CONFIDENCE_TOO_HIGH rationale:QUOTE_CONTEXT_DISTORTED |
| A4_1154 | D1__136__002 | rejudge | neon_holds | RETRACT(유력한 해석, carbon) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / CONFIRMED | RETRACT record_whole:SAME_STATE_SPLIT |
| A4_1158 | D1__060__020 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED rationale:RATIONALE_OVERREACH / NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH |
| A4_1159 | D1__187__021 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE bidirectional:BIDIRECTIONAL_WRONG confidence:CONFIDENCE_TOO_HIGH | CONFIRMED |
| A4_1166 | C1__068__003 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:NOT_A_REVEAL | CONFIRMED / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH |
| A4_1185 | D1__203__045 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX subject:WRONG_SUBJECT / NEEDS_FIX subject:WRONG_SUBJECT | NEEDS_FIX subject:WRONG_SUBJECT |
| A4_1188 | D1__143__029 | rejudge | neon_undecided | NEEDS_FIX(유력한 해석, carbon) | UNDECIDED supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED / CONFIRMED | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED |
| A4_1191 | D1__137__062 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG |
| A4_1196 | D1__089__021 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:QUOTE_CONTEXT_DISTORTED supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG supporting_evidence:SAME_STATE_SPLIT rationale:QUOTE_CONTEXT_DISTORTED confidence:CONFIDENCE_TOO_HIGH |

## 갈린 기록의 원문 근거

### DR1__019__013 (A4_0005)

- 원 rationale: 상태: 과거 회상에서 잉그리드가 길로틴에게 돌아가서 당장 시말서를 제출하라고 명령한다 / 선후·근거: ice_dragon_saga_22 회상 장면에서 회의까지 무르고 불려 온 뒤 시말서 제출을 지시하며 시점 특정 문장이 없어 독립으로 둔다
- Neon anchor:ANCHOR_INVALID — ice_dragon_saga_21 L86~86: 메이든의 눈앞에 길로틴의 기억이 펼쳐졌다.
- Neon anchor:ANCHOR_INVALID — ice_dragon_saga_23 L141~141: 눈앞에 펼쳐졌던 기억이 점차 흐려지고.

### D1__061__025 (A4_0017)

- 원 rationale: 상태: 아니스가 T.T.스타 신상을 구매하며 예전에 활동했다가 해체된 아이돌 그룹 트윙클 트라이 스타 멤버가 운영하는 액세서리 사업의 팬 중 한 명이라고 호감을 밝힌다 / 선후·근거: 연표 번호가 없는 개인 에피소드 anis_02의 진술로 다른 기록과의 작중 선후를 특정할 근거가 없어 사슬 밖에 둔다

### C1__233__012 (A4_0020)

- 원 rationale: 질문: 스노우 화이트가 여러 번의 사고 전환을 겪어 사라졌을 것이라 말한 과거의 소원은 무엇이었는가 / 답: 타임캡슐 쪽지에 적어 두었던 '[언니가 무사했으면 좋겠어요.]'라는 소원이었다(snowwhite_heavyarms_02 L146-L154) / 근거: 잃어버렸던 기억을 되찾은 스노우 화이트가 과거 타임캡슐을 파내 자신이 적었던 소원 쪽지를 확인한다.
- Neon record_whole:NOT_A_REVEAL — snowwhite_02 L181~184: 스노우 화이트: 소원이라. / 스노우 화이트: 그런 건 이미 오래전에 없어졌다. / 스노우 화이트: 아니, 없어졌을 거다. / 스노우 화이트: 난 이미 몇 번의 사고 전환을 겪었으니까.
- Neon record_whole:NOT_A_REVEAL — snowwhite_heavyarms_02 L146~146: 스노우 화이트: ···내가 썼다.
- Neon record_whole:NOT_A_REVEAL — snowwhite_heavyarms_02 L154~154: [언니가 무사했으면 좋겠어요.]

### D1__103__042 (A4_0029)

- 원 rationale: 상태: 아인이 츠바이를 자신의 소중한 친구라고 부른다 / 선후·근거: colorless_12에서 쌍방 친구 지칭이 드러나며 다른 이야기와의 작중 선후가 원문에 직접 언급되지 않아 사슬 밖에 둔다
- Neon record_whole:SAME_STATE_SPLIT — colorless_12 L91~95: 아인: 라이 선배···. / 아인: 저 돌아가야 할 것 같아요···. / 아인: 거기에 츠바이 선배 혼자 두고 오면 안 됐는데···. / 아인: 선배가 힘들어하는 모습을 봤으면서···. / 아인: 씨, 바보같이 울기나 하고···.
- Neon record_whole:SAME_STATE_SPLIT — colorless_12 L136~138: 아인: 츠바이 선배···. / 아인: 저는 선배가···. / 아인: 제 소중한 친구가 멀리 떠날 것만 같아서···.

### D1__114__008 (A4_0041)

- 원 rationale: 상태: 프리바티가 에이드가 자신과 드레이크를 가르쳐 주었다고 말한다 / 선후·근거: 발화 장면 이전의 교육을 회고한 제3자 진술로 드레이크가 수업을 받은 실제 장면이 따로 없어 사슬 밖에 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — perfect_maid_09 L46~48: 프리바티: 저와 드레이크를 가르쳐줄 때 느꼈어요. / 프리바티: 에이드가 메이드로서 얼마나 많은 노력과 정성을 다하고, / 프리바티: 자긍심을 가지고 있었는지.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — perfect_maid_05 L166~168: 에이드: 그래도 모두를 서포트하는 건 가능할 것 같으니까. / 에이드: 메이드의 자세부터 멘트까지 모두 알려드릴게요. / 에이드: 잘 부탁드립니다. 두 분.

### C1__071__002 (A4_0054)

- 원 rationale: 질문: 4인으로 추정되는 포비스트가 수정과 다크 매터 외에 준비·창조한 것과 구성원의 역할은 무엇인가 / 답: 수정의 전기로 하모니 큐브를 가동해 유사 방주를 제작하고 다크 매터와 은색 액체를 섞은 용해액으로 알 군집·검은 뱀 등 새로운 랩쳐를 창조하며, 세 번째 구성원 지즈는 별도 물질 대신 다크 매터를 창고처럼 써서 재료를 운반하는 역할을 맡는다(main_38_04 L37-L54) / 근거: 라피와 지휘관이 앞서 추론했던 수정·하모니 큐브·방주·다크 매터 공정을 직접 이어받아 정리하며 지즈의 분담 역할을 밝힌다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_35_02 L62~64: 라피: 그렇다면 수정과 다크 매터와 유사한 무엇인가가 둘은 더 있다고 보는 것이 타당하겠죠. / 엔더슨: 동의하네. / 엔더슨: 포비스트가 만들어낸 것들이 무엇인지 알아낸다면, 그들의 목적 역시 알아낼 수 있겠지.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_38_04 L37~39: 라피: 수정을 이용해 전기를 모으고, 그것으로 하모니 큐브를 가동. / 라피: 유사 방주를 제작. / 라피: 다크 매터와 은색 액체를 섞은 용해액으로 새로운 랩쳐를 창조.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_38_04 L48~48: 그 재료를 담당하는 게 지즈가 아닐까 싶어.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_38_04 L51~51: 라피: 일리 있습니다. 운반에 최적화된 능력 같아 보이긴 했습니다.

### DR1__006__042 (A4_0068)

- 원 rationale: 상태: 크로우가 자신들과 지휘관은 어차피 자주 부대낄 사이라고 말한다 / 선후·근거: 다른 이야기와의 선후 근거가 없는 단체 메신저 blabla_exotic_002 합류 뒤 구간에서 확인되는 진술이다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_exotic_002 L156~156: 다음에 또 자칼이 멍청한 짓을 하면
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_exotic_002 L159~159: 적당히 못 본 척하도록 해
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_exotic_002 L162~162: 어차피 자주 부대낄 사이 아닌가?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_exotic_002 L165~165: 매번 이렇게 호들갑 떠는 것도 피차 귀찮지
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_exotic_002 L168~168: 그럴 수는 없ㅇ

### C1__046__024 (A4_0070)

- 원 rationale: 질문: 지휘관이 계획하거나 작성한 적도 없는데 전초기지 방에서 나왔다는 '방주 테러 계획서'의 정체는 무엇인가 / 답: 지휘관을 갱생관에 보낼 약점으로 삼기 위해 조작된 가짜 문서이며 슈엔이 처분하지 않고 계속 보관하고 있었다(main_15_12 L71-L91) / 근거: 슈엔이 다시 방주 테러 계획서를 꺼내 협박하자 지휘관이 조작된 문서라고 지적하고 슈엔이 진위 여부는 알 게 아니라며 협박 수단임을 드러낸다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_03_06 L66~66: 거기서 방주 테러 계획서가 나왔더라?
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_03_06 L87~87: 그런 걸 계획한 적도, 적은 적도 없다
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_15_12 L72~72: 네 방주 테러 계획서
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_15_12 L75~75: 아직 내 손에 있다?
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_15_12 L78~78: 조작된 문서지
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_15_12 L81~81: 알 게 뭐야
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_15_12 L90~90: 이걸로 널 갱생관에 처박아줄 수 있다는 거지

### C1__031__013 (A4_0073)

- 원 rationale: 질문: 갱생관에 수감된 퀀시는 어떻게 방주 쇼핑몰의 마일드 크로켓을 먹어보았는가 / 답: 갱생관에서 몰래 빠져나와 직접 방주 쇼핑몰 마일드 크로켓 가게에 찾아가 사 먹은 것이다(shopping_mall_04 L16-L28) / 근거: 아직 갱생되지 않은 상태의 퀀시가 방주 쇼핑몰 마일드 크로켓 가게에서 교관과 마주치며 마일드 크로켓을 먹고 싶어서 왔다고 직접 말한다.
- Neon record_whole:NOT_A_REVEAL — quency_00 L189~189: 퀀시: 와~ 정말? 교관님은 어디서 먹은 거야? 난 쇼핑몰에 있는 게 제일 맛있긴 하더라. 다른 곳은 별로였어.
- Neon record_whole:NOT_A_REVEAL — quency_00 L197~197: [OPTION TEXT="방주에 대해서 잘 아는 것 같아. 그리고 어떻게 마일드 크로켓을 먹은 거야?"]
- Neon record_whole:NOT_A_REVEAL — shopping_mall_04 L17~17: 퀀시: 여기서 이렇게 마주치다니~ 교관님도 크로켓 먹으러 왔어~?
- Neon record_whole:NOT_A_REVEAL — shopping_mall_04 L27~27: 퀀시: 왜? 나도 마일드 크로켓 먹고 싶어서 온 건데···.

### D1__138__056 (A4_0084)

- 원 rationale: 상태: 소라가 자신도 과거 콜렉터 출신이었다고 밝힌다 / 선후·근거: 발화 시점 이전의 출신 소속을 말하나 구체적인 시점을 특정할 수 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — over_the_horizon_13 L54~55: 소라: 네. 저희···. / 소라: 콜렉터들이요.
- Neon record_whole:SAME_STATE_SPLIT — over_the_horizon_13 L250~252: 소라: 저도 콜렉터 출신이어서 그런지, 잘 알거든요☆ / 소라: 지금 방주에서 누가 가장 반짝이는 지☆ / 소라: 누가 우리를 인간으로서 대해줄지.

### D1__122__046 (A4_0097)

- 원 rationale: 상태: 메이든이 자신의 판단을 믿어 준 지휘관의 믿음에 보답하겠다고 답한다 / 선후·근거: ice_dragon_saga_17에서 지휘관의 신뢰에 화답한다
- Neon context_scope:WRONG_CONTEXT_SCOPE — ice_dragon_saga_17 L152~152: 메이든: 지휘관···?
- Neon context_scope:WRONG_CONTEXT_SCOPE — ice_dragon_saga_17 L158~158: 길로틴은 이레귤러가 되지 않았다고.
- Neon context_scope:WRONG_CONTEXT_SCOPE — ice_dragon_saga_17 L167~167: 난 그런 메이든의 판단을 믿어.
- Neon context_scope:WRONG_CONTEXT_SCOPE — ice_dragon_saga_17 L179~179: 메이든: ··· ···예, 믿음에 보답할게요.

### D1__114__051 (A4_0103)

- 원 rationale: 상태: 프리바티가 자신을 요리면 요리 청소면 청소 다 하는 메이드 포 유의 호출 메이드라고 소개한다 / 선후·근거: train_station_06에서 프리바티가 말한 자기소개 대사로 실제 청소 실행 기록과 나누어 standalone으로 둔다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — train_station_06 L41~42: 멀리서 다가오는 익숙한 실루엣. / ···그건 바로 메이드 포 유의-
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — train_station_06 L47~47: 프리바티: 호, 호출 메이드 프리바티입니다···!!

### DR1__007__029 (A4_0105)

- 원 rationale: 상태: 하란이 이사벨에게 줄 것이 있어 찾아왔다며 이사벨은 종자(지휘관) 근처에 있을 것이 뻔하다고 말한다 / 선후·근거: wings_of_victory_03에서 하란이 지휘관에게 직접 밝힌 관찰이며 다른 기록과 작중 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — wings_of_victory_03 L88~89: 하란: 이사벨에게 줄 것이 있어서 들렀단다. / 하란: 종자 네 근처에 있을 것이 뻔하잖니?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — wings_of_victory_03 L94~94: 하란: 후후, 지금은 없는 것 같으니 안심하렴.

### D1__026__044 (A4_0126)

- 원 rationale: 상태: 지휘관이 달란트와 안면이 있는 사이라 가능하면 달란트의 행사일에 가야겠다고 독백한다 / 선후·근거: blabla_aegis_001 현재 시점의 친분 상태를 말하며 공식 연표 번호가 없어 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_aegis_001 L251~251: ···가능하면 안면이 있는 달란트의 행사일에 가야겠다.

### C1__279__003 (A4_0137)

- 원 rationale: 질문: 문자 연습 중인 마리안이 '기억나는 거'라며 지휘관에게 물은 '소속을 마래쥬세요' 등의 질문은 어떤 기억에서 비롯한 말인가 / 답: 수송기 추락 직후 지휘관을 심폐소생하고 의식을 확인하며 나눈 첫 만남의 대화(main_00_00 L19-L29) / 근거: 마리안이 지휘관에게 웃어 달라고 한 뒤 소속을 묻고('중앙 정부 니케 관리부') 팔을 들어 달라고 하는 절차와 대사가 그대로 일치한다.
- Neon record_whole:NOT_A_REVEAL — blabla_marian_003 L27~27: 소속을 마래쥬세요
- Neon record_whole:NOT_A_REVEAL — blabla_marian_003 L33~33: 문자 어려버요
- Neon record_whole:NOT_A_REVEAL — main_00_00 L24~24: 마리안: ···됐어···! 소속을 말해주세요!
- Neon record_whole:NOT_A_REVEAL — main_00_00 L29~29: 마리안: 누운 채로 팔을 머리 위로 올려주세요!

### D1__192__026 (A4_0140)

- 원 rationale: 상태: 지엔이 맥스웰을 니케 무장의 권위자라 높이 치켜세우며 M.M.R. 스카웃을 거절한 것에 섭섭함과 아쉬움을 표한다 / 선후·근거: project_matis_11 L91-L92와 L101-L102에서 지엔이 현재의 평가와 아쉬움을 직접 말한다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — project_matis_11 L91~92: 지엔: 스카웃 제의는 왜 거절했어요? / 지엔: 섭섭하게~
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — project_matis_11 L101~102: 지엔: 당신 같은 니케 무장의 권위자가 들어오면, M.M.R.도 좀 더 성과를 낼 수 있을 것 같았는데. / 지엔: 아쉽네요~
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — project_matis_11 L114~117: 지엔: 이걸 쓸만해보였던 부하가 생각보다 쓸모 없었던 거라고 판단해야 할까요~ / 지엔: 아니면 쓸만한 부하를 제대로 못 굴리는 상사의 문제라고 판단해야 할까요? / 지엔: 그것도 아니믄, / 지엔: 우리 유능한 맥스웰 씨도 내심 내가 CEO가 되길 바라고 있었다던가?
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — project_matis_11 L127~127: 지엔: 그럼 무능한 부하께서 잘 좀 해보세요. 내가 탐이 안 날 수 있게.

### DI2__001__036 (A4_0146)

- 원 rationale: 상태: 사쿠라가 아우터 림 내부에 로산나가 당했다는 듯한 소문과 함께 헤도니아가 복수를 위해 대대적인 숙청을 벌일 거라는 소문이 돌고 있다고 전한다 / 선후·근거: 공식 연표 번호가 없는 queen's_order_05에서 사쿠라가 전한 소문 진술로 다른 기록과의 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — queen's_order_05 L59~64: 사쿠라: 지금 아우터 림 내부에서는 / 사쿠라: 헤도니아가 복수를 위해 대대적인 숙청을 벌일 거라는 소문이 돌고 있습니다. / 로산나: ··· ···. / 사쿠라: 로산나가 당했다는 듯 소문을 내고, / 사쿠라: 아우터 림에 전란의 조짐이 느껴지도록 조장하고 있죠. / 사쿠라: 마치 기다렸다는 듯이요.

### D1__085__011 (A4_0147)

- 원 rationale: 상태: 프리바티가 자신이 입은 옷은 주인님인 지휘관을 모시기 위해 입는 옷이라며 지휘관을 주인님으로 모시는 관계를 밝힌다 / 선후·근거: 연표 번호 없는 단편 장면(police_station_09)의 진술로 다른 에피소드와의 선후 근거가 없다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — police_station_09 L12~12: 프리바티: 이 옷은 어디까지나 주인님을 모시기 위해 입는 옷으로 전혀 부끄럽지 않은···.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — police_station_09 L17~17: 프리바티: 주, 주인님···!
- Neon record_whole:EVIDENCE_NOT_SUPPORT — police_station_09 L53~53: 프리바티: 저는 메이드 카페로 출근하는 길에 잠시 이곳에 들른 거예요.

### D1__084__043 (A4_0149)

- 원 rationale: 상태: 수상한 냄새가 나지 않으니 자신의 말을 믿어 주겠다는 폴리에게 지휘관이 믿어 줘서 고맙다고 감사를 표한다 / 선후·근거: 폴리 개인 에피소드 poli_00에서 처음 확인된 지휘관의 감사 표현이다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — poli_00 L71~72: 폴리: 지휘관이 그렇다면 그런 거겠죵! / 폴리: 수상한 냄새도 안 나니까 믿어줄게여!
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — poli_00 L75~75:   [OPTION TEXT="믿어줘서 고마워."]

### D1__191__033 (A4_0157)

- 원 rationale: 상태: 걸어가는 루크를 호위해 달라는 아크레인저 블랙의 부탁을 아크레인저 블루가 싫다며 거절한다 / 선후·근거: ark_ranger_20에서 처음 확인된다
- Neon relation_type:WRONG_RELATION_TYPE — ark_ranger_20 L138~141: 아크레인저 레드: 싫어. 우리 싫다는 녀석 호위를 왜 해줘? / 아크레인저 블랙: 아이잖아. 부탁한다. / 아크레인저 레드: 그래도 싫다고. / 아크레인저 블루: 저도 싫어요.

### D1__006__004 (A4_0160)

- 원 rationale: 상태: 네온이 스승님(지휘관)이 자신에게 일행의 멋진 모습을 담으라며 카메라 촬영 임무를 맡겼다고 밝힌다 / 선후·근거: 연표가 없는 김작가_00에서 장면 이전에 맡겨진 임무를 말하나 실제 지시 시점 장면을 특정할 수 없어 독립 기록으로 둔다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — 김작가_00 L65~66:   [MSG SENDER="김작가"] /     그러니 혹시 하루 일과를 기록해서 보내줄 수 있겠나?
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — 김작가_00 L90~92: 아니스: 제발 그 카메라 좀 치우면 안 될까? / 네온: 스승님이 저에게 맡기신 임무인데요! / 네온: 저희들의 멋진 모습을 담으라고 하셨다고요.
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — 김작가_00 L96~96:   [OPTION TEXT="뜨겁고 위험하고 아찔한 기록을 담아야 해."]

### DI2__009__045 (A4_0161)

- 원 rationale: 상태: 애드미가 율하도 같이 가는 거라며 같이 가자고 하자 율하가 그래 가자며 받아들여 함께 나가기로 합의한다 / 선후·근거: blabla_triangle_002에서 두 사람이 동행에 합의한 것으로 다른 기록들과 선후 근거가 없어 독립 기록으로 둔다
- Neon bidirectional:BIDIRECTIONAL_WRONG — blabla_triangle_002 L120~122:   [MSG SENDER="율하"] /     그래 가자 가 /   [MSG_END]
- Neon bidirectional:BIDIRECTIONAL_WRONG — blabla_triangle_002 L132~134:   [MSG SENDER="율하"] /     쟤가 단합하고 싶다잖아 /   [MSG_END]
- Neon bidirectional:BIDIRECTIONAL_WRONG — blabla_triangle_002 L138~140:   [MSG SENDER="율하"] /     너 혼자 안 귀찮아지게 놔둘 거 같아? /   [MSG_END]
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — blabla_triangle_002 L114~119:   [MSG SENDER="애드미"] /     사람 많은 건 싫지만 /   [MSG_END] /   [MSG SENDER="애드미"] /     그래도 율하랑 지휘관도 같이 가는 거니까 /   [MSG_END]
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — blabla_triangle_002 L120~122:   [MSG SENDER="율하"] /     그래 가자 가 /   [MSG_END]

### D1__124__063 (A4_0162)

- 원 rationale: 상태: 블랑의 연습 조력 제안을 루주가 고마워하며 받아들여 함께 연습 게임을 하기로 합의한다 / 선후·근거: 같은 이야기의 앞 기록 D1__124__055에 이어 jinx_player_10에서 상호 협력이 이어진다
- Neon record_whole:SAME_STATE_SPLIT — jinx_player_05 L39~42: 루주: 다음부터는 꼭 너희에게 먼저 이야기할게. / 블랑: 좋아~ 약속이다? / 누아르: 야, 약속이야···! / 루주: 응, 약속할게.
- Neon record_whole:SAME_STATE_SPLIT — jinx_player_10 L149~152: 블랑: 말만 해~ / 블랑: 뭐든 다 해줄 테니까! / 루주: ···고마워. / 루주: 그럼, 이 게임으로 하자.
- Neon record_whole:SAME_STATE_SPLIT — jinx_player_14 L11~17: 블랑: 응? 뒷면이면 불운한 거 아니야? / 누아르: 해, 행운 충전 해줄까? / 루주: 부탁해. / 루주는 블랑과 누아르의 손을 한 쪽씩 잡았다. / 블랑: 충저어언~! / 누아르: 추, 충저어어언~! / 루주: 고마워.

### D1__122__039 (A4_0173)

- 원 rationale: 상태: 숨이 막힐 정도로 아름답다는 평가는 자신과 차이가 있다는 메이든에게 지휘관이 그것까지 포함해서 닮았다고 생각했다고 칭찬한다 / 선후·근거: blabla_maiden_005에서 호감 어린 외모 칭찬을 건네며 다른 기록과 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — blabla_maiden_002 L69~77:   [MSG SENDER="지휘관" IS_SENDER="true"] /     당분간 좀 쉬도록 해 /   [MSG_END] /   [MSG SENDER="메이든"] /     그러고 싶은데 사장님이 쉬게 해주실까요 /   [MSG_END] /   [MSG SENDER="지휘관" IS_SENDER="true"] /     내가 말해볼게 /   [MSG_END]
- Neon record_whole:SAME_STATE_SPLIT — blabla_maiden_005 L128~130:   [MSG SENDER="지휘관" IS_SENDER="true"] /     나는 그것까지 포함해서 닮았다고 생각했어 /   [MSG_END]
- Neon record_whole:SAME_STATE_SPLIT — blabla_maiden_005 L149~151:   [MSG SENDER="지휘관" IS_SENDER="true"] /     그런 의도는 아니었는데 /   [MSG_END]

### D1__150__059 (A4_0179)

- 원 rationale: 상태: 아크레인저 블루가 아크레인저 블랙을 끝의 끝까지 경험해 보지 않으면 포기하지 않을 벽창호라고 평하며 포기하게 만들기 위해 노력하라고 하는 것이 잔인하다고 안쓰러워한다 / 선후·근거: ark_ranger_04에서 블루가 블랙의 성정을 평한 진술로 다른 기록과 방향·화자가 달라 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — ark_ranger_04 L99~102: 아크레인저 블루: 그러니 레드가 블랙의 기분을 더 잘 아는 걸 테죠. / 아크레인저 블루: 정말 끝의 끝까지 경험해 보지 않으면, 포기하지 않을 거라는 걸. / 아크레인저 블루: 아아. 잔인하네요. 포기하게 만들기 위해 노력하라고 하는 모습이라니. / 아크레인저 블루: 하긴, 그렇게까지 하지 않으면 포기하지 않을 테니까요. 저 벽창호는.

### D1__185__015 (A4_0185)

- 원 rationale: 상태: 여성 연구원이 미실리스에서 나온 모리를 다른 회사 스쿼드에 밀어넣기 부끄럽다며 미실리스 일반 스쿼드 빈자리를 살펴 모리가 미실리스 소속임을 드러낸다 / 선후·근거: 회상 장면 unbreakable_sphere_08 시점에 확인되는 소속 상태다
- Neon anchor:ANCHOR_INVALID — unbreakable_sphere_08 L2~2: 태어나는 순간을 기억하는 존재가 몇이나 있을까?
- Neon anchor:ANCHOR_INVALID — unbreakable_sphere_08 L4~7: 난 기억한다. / 처음으로 본 세상의 빛을, / 처음으로 [나]라는 존재를 자각하고, / 나를 만들어낸 [창조자]와 처음 만나는 순간을.

### C1__060__010 (A4_0197)

- 원 rationale: 질문: 일레그가 방주의 에너지 문제를 해결할 실마리를 찾으려고 탐색에 자원했다고 말한 이면의 진짜 사정은 무엇인가 / 답: 단순한 자원 부족 때문이 아니라, 발전소가 하나도 없는 방주의 문명 에너지가 어디서 오는지 그 충격적인 진실을 알고 있어 그 스트레스를 해소할 대체 수단을 찾으러 온 것이다(main_28_15 L48-61) / 근거: main_27_07에서 일레그의 자원 이유를 들었던 리버린이 main_28_15에서 다시 진짜 자원 이유를 묻자 일레그가 감춰두었던 방주 에너지원의 문제를 고백한다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_27_07 L55~55: 일레그: 저는 방주의 에너지 문제를 해결할 실마리를 찾으려고 자원했어여.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_28_15 L51~58: 일레그: 방주에는 발전소가 없거든여. 화력, 풍력, 수력, 원자력. 아무것도 없어여. / 일레그: 그럼 여기서 문제에여. / 일레그: 그렇게 높은 수준의 문명을 아무렇지도 않게 다들 누리고 사는뎨. / 일레그: 그 에너지는. / 일레그: 과연 어디서 오는 걸까여? / 리버린: 어···. / 일레그: 히히. 저는 그 정답을 알아여. / 일레그: 그래서 여기 왔져.

### D1__114__028 (A4_0198)

- 원 rationale: 상태: 루피가 소다와 코코아를 같은 스쿼드의 동료로 지목한다 / 선후·근거: 제3자인 루피의 쌍방 동료 지칭으로 다른 기록과 합치지 않고 standalone으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — golden_coin_rush_19 L83~85: 루피: 소다랑 같은 스쿼드인 에이드랑 코코아를 한 번 불러보는 건 어때? / 루피: 관객들이랑 얘기를 하는 건 불가능 하지만. / 루피: 그래도 응원해 주는 사람이 있으면 기운이 좀 나지 않을까?

### D1__205__005 (A4_0205)

- 원 rationale: 상태: 양산형 니케들이 기침하며 침대에 구속되어 있고 에테르가 탁상 위에서 주사기를 들어 그쪽으로 걸어간다 / 선후·근거: 앞 기록 D1__205__004의 독백과 맞물려 ether_01 지문에서 주사기를 들고 침대에 구속된 양산형 니케들 쪽으로 이동하는 모습이 확인된다
- Neon record_whole:SAME_STATE_SPLIT — ether_01 L174~177: 에테르: 흠. 이 정도면 충분할 거라고 생각했는데··· 아니었네. / 에테르: 니케용으로 개량할 때, 바이러스가 약해진 건가. / 에테르: 아··· 얼마나 병이 악화되어야 치사율에 이르는지 보고 싶은데···. / 에테르: 조금 더 넣어보면 확인할 수 있으려나?
- Neon record_whole:SAME_STATE_SPLIT — ether_01 L178~184: 에테르가 탁상 위에서 주사기를 들어 올렸다. / 에테르: 혹시 한 몸 희생해서 바이러스를 더 주입받고 싶다 하는 사람 있어? / 에테르: 아··· 맞다. 다들 대답 못하는 상태지. / 에테르: 그냥 내가 알아서 선택해서 넣을게. / 에테르가 주사기를 든 채 어디론가 걸어갔다. / ???: 읍··· 콜록··· 으읍! / 그곳에는 침대에 구속되어 있는 양산형 니케들이···!

### D1__199__042 (A4_0217)

- 원 rationale: 상태: 엠마가 혼자 하려고 하면 보통 일이 아닌데 파트너가 생기니 더 편하다며 트리나를 파트너라고 부른다 / 선후·근거: 앞 기록 D1__199__041의 마사지 협력 직후 이어진 대사이므로 script 근거로 continues로 잇는다
- Neon record_whole:SAME_STATE_SPLIT — hotel_09 L102~104: 엠마: 후후, 잘하네~ / 엠마: 잠깐 배운 거 치고는 훌륭한데? / 트리나: 후후, 그렇게 말해주시니까 부끄럽네요~
- Neon record_whole:SAME_STATE_SPLIT — hotel_09 L105~106: 엠마: 혼자 하려고 하면 보통 일이 아닌데, / 엠마: 이렇게 파트너가 생기니까 더 편하네~

### D1__203__040 (A4_0223)

- 원 rationale: 상태: 카페 스위티 스쿼드는 머스탱이 손수 지은 달콤해 보이는 본래 이름보다 '해결사'라는 별칭으로 더 자주 불린다 / 선후·근거: frima_00 L2-L4의 지문에서 본래 이름의 작명 경위와 별칭을 직접 밝힌다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — frima_00 L3~4: 머스탱이 손 수 지은 달콤해 보이는 이름보다 [해결사]라는 이름으로 더 자주 불리는 이들. / 바로 그 카페 스위티 스쿼드의 리더는 프림이다.

### C1__028__008 (A4_0225)

- 원 rationale: 질문: 토커티브는 니힐리스타가 원하는 것이 무엇인 줄 어떻게 알고 위험을 감수하며 지휘관을 데려오려 했는가 / 답: 니힐리스타가 토커티브에게 언체인드를 찾으라고 직접 시켰기 때문이다(goddess_fall_23 L27) / 근거: main_20_07에서 니힐리스타가 토커티브가 자신이 원하는 걸 뭔 줄 알고 가져오려 했는지 의아해한 대목을 goddess_fall_23에서 미러가 두 인물의 이름과 함께 직접 설명한다.
- Neon record_whole:NOT_A_REVEAL — main_20_07 L93~95: 니힐리스타: 대체 이 몸 안에 뭐가 들어있을까? / 니힐리스타: 내가 원하는 게 대체 뭔 줄 알고 토커티브 그놈이, / 니힐리스타: 그 리스크까지 져가면서 이걸 내 앞에 가져오려 했을까?
- Neon record_whole:NOT_A_REVEAL — goddess_fall_23 L26~28: 미러: 아, 딱 한 번 골치 아팠던 적이 있었는데. / 미러: 니힐리스타가 토커티브한테 언체인드를 찾으라고 시켰었거든요. / 미러: 그거 수습한다고 머리를 좀 굴렸죠.

### D1__133__002 (A4_0234)

- 원 rationale: 상태: 크러스트가 요리사로서 브래디가 행복하게 맛볼 수 있는 음식을 만드는 것이 자신의 첫 번째 목표였다고 회고한다 / 선후·근거: new_flavor_14와 true_flavor_02에서 과거부터 품어 온 첫 번째 목표를 거듭 밝히며, 목표를 처음 세운 시점은 특정되지 않아 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — new_flavor_14 L103~104: 크러스트: 브래디가 행복해하는 맛을 만들어 낼 수 있을 거야. / 크러스트: 그게 나의 첫 번째 목표였으니까.
- Neon record_whole:SAME_STATE_SPLIT — true_flavor_02 L123~124: 크러스트: 저는 요리사로서. / 크러스트: 브래디가 행복하게 맛을 볼 수 있는 음식을 만드는 게 첫 번째 목표였어요.

### D1__113__072 (A4_0255)

- 원 rationale: 상태: 진이 모란회의 남은 자금으로 투자해 대박을 내어 향후 몇 년간 모란회가 돈 걱정할 필요가 없게 되었다며 크레디트 카드를 보여준다 / 선후·근거: 앞 기록 D1__113__071 뒤 같은 이야기 마지막 장면에서 모란회 일원으로서 조직 자금을 불려 재정을 뒷받침한다
- Neon record_whole:SAME_STATE_SPLIT — moran_00 L17~18: 진: 그게 말입니다, 누님. / 진: 모란회 운영 자금이 다 털렸지 뭡니까~
- Neon record_whole:SAME_STATE_SPLIT — moran_04 L84~86: 진: 엣헴. 제가 말이죠. / 진: 모란회 자금 남은 걸로 한 번 투자를 해봤는데 대박이 나버렸지 뭡니까~ / 진: 이걸로 향후 몇 년간 모란회는 돈 걱정할 필요가 없다. 이 말씀입니다.

### D1__148__033 (A4_0260)

- 원 rationale: 상태: 요요가 머스탱을 사장님이라 부르며 사장님 말을 듣기를 잘했다고 만족감을 밝힌다 / 선후·근거: star_anis_07에서 요요가 머스탱의 판단에 호응한다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — star_anis_07 L25~26: 요요: 아드님이 차근차근 해나가고 있는 걸 보고 기뻐하실 줄 알았는데요. / 머스탱: 또 선을 넘으려고 하는군. 한 번만 더 아드님이니 어쩌니 해봐. 어떻게 될지 나도 궁금하니까.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — star_anis_07 L29~31: 요요: ···솔직히 굳이 인사를 하러 갈 필요까지 있나 싶었는데. / 요요: 사장님 말을 듣길 잘했어요. / 요요: 여전히 시궁창을 기는 모습을 보니 기분이··· 좋더군요. 상상 이상으로.

### D1__122__045 (A4_0310)

- 원 rationale: 상태: 지휘관이 길로틴은 이레귤러가 되지 않았다는 메이든의 판단을 믿는다며, 여기는 자신이 맡을 테니 백빙룡을 쓰러뜨리고 다 같이 돌아가자고 말한다 / 선후·근거: ice_dragon_saga_17에서 메이든의 판단에 대한 신뢰를 밝힌다
- Neon context_scope:WRONG_CONTEXT_SCOPE — ice_dragon_saga_17 L152~152: 메이든: 지휘관···?
- Neon context_scope:WRONG_CONTEXT_SCOPE — ice_dragon_saga_17 L158~158: 길로틴은 이레귤러가 되지 않았다고.
- Neon context_scope:WRONG_CONTEXT_SCOPE — ice_dragon_saga_17 L167~167: 난 그런 메이든의 판단을 믿어.
- Neon context_scope:WRONG_CONTEXT_SCOPE — ice_dragon_saga_17 L176~176: 그리고 다 같이 돌아가는 거야.

### C1__288__017 (A4_0317)

- 원 rationale: 질문: 지휘관이 로산나에게 숨긴 채 변장하고 부부 행세를 하며 수행하던 비밀 일은 무엇인가 / 답: 통칭 레이디(카밀라)가 주최하는 로열 사교 모임 참석자들의 연쇄 실종 사건 진상을 조사하는 잠입 임무다(kill_the_lord_01 L47-L57) / 근거: blabla_rose_002에서 같은 사교 모임 주최자 카밀라가 언급되며, kill_the_lord_01에서 해당 잠입 임무의 목적이 직접 제시된다.
- Neon record_whole:NOT_A_REVEAL — blabla_rose_001 L67~67: 무슨 일이길래 변장까지 하고
- Neon record_whole:NOT_A_REVEAL — blabla_rose_001 L70~70: 저 도끼녀랑 부부 행세를 하는 거야?
- Neon record_whole:NOT_A_REVEAL — kill_the_lord_01 L47~47: D: 타켓. 통칭 [레이디]는 일주일에 한 번씩 사교 모임을 주최하고 있어.
- Neon record_whole:NOT_A_REVEAL — kill_the_lord_01 L54~54: K: 하지만 그 모임에 참석한 사람들이 차례대로 실종되고 있는 건 큰 문제지.

### DR1__003__032 (A4_0318)

- 원 rationale: 상태: 아니스가 남은 하루 동안 욕심내서 즐기고 행복해진 만큼 지휘관과 방주 모두 점점 더 사랑하게 될 것이라고 말한다 / 선후·근거: anis_star_04에서 DR1__003__031에 이어 장면 끝에서 사랑이 더욱 깊어질 것임을 밝힌다
- Neon record_whole:SAME_STATE_SPLIT — anis_star_04 L74~75: 아니스: 그러니까 지휘관님은 내가 진흙 속에서 찾은 별이야. / 아니스: ···내가 가장 사랑하는 별.
- Neon record_whole:SAME_STATE_SPLIT — anis_star_04 L158~158: 아니스: 내가 욕심내서 즐기고 행복해진 만큼, 점점 더 사랑하게 될 테니까.
- Neon record_whole:SAME_STATE_SPLIT — anis_star_04 L163~163: 아니스: 아니, 방주도!

### D1__038__023 (A4_0343)

- 원 rationale: 상태: 키츠네가 세이메이카이 당주 사쿠라와 조직 내 반대파 사이의 갈등으로 최악의 경우 당주가 바뀔지도 모른다고 주장하며 중재를 요청한다 / 선후·근거: sakura_00의 합류 뒤 메신저 진술이며 연표 번호가 없고 앞선 선택지 갈래 기록과 잇지 않으므로 독립 기록으로 둔다
- Neon target:WRONG_TARGET — sakura_00 L10~10: 넌 세이메이카이 당주의 친구지?
- Neon target:WRONG_TARGET — sakura_00 L109~109: 당주와 반대파 사이를 중재해줬으면 좋겠어
- Neon target:WRONG_TARGET — sakura_00 L143~143: 사쿠라: 제아무리 제 통제 하에 있다 해도 세이메이카이는 뒷세계의 조직.

### D1__145__078 (A4_0354)

- 원 rationale: 상태: 엔터 헤븐이 아우터 림에서 평화적인 방식으로 인권만을 주장하며 자리 잡는 과정에서 언더월드 퀸과 서로 보호하기로 우호 협약을 맺었다고 E.H.가 말한다 / 선후·근거: 09장면과 10장면에서 같은 과거 우호 협약 체결 사실을 말하나 성립 시점이 특정되지 않아 독립 과거 기록으로 둔다
- Neon bidirectional:BIDIRECTIONAL_WRONG — enter_heaven_09 L27~28: E.H.: 그 과정에서 언더월드 퀸과도 알게 되었지. / E.H.: 그 녀석들과 서로 보호하기로 협약한 것이 당시 우리에겐 가장 큰 힘이 되었던 것 같아.
- Neon bidirectional:BIDIRECTIONAL_WRONG — enter_heaven_09 L61~61: 엔터 헤븐 남성: 리더! 괜찮으심까?
- Neon bidirectional:BIDIRECTIONAL_WRONG — enter_heaven_10 L136~136: 엘리시온 하퍼: 언더월드 퀸과 우리가 우호 협약을 맺을 수 있었던 건,

### D1__029__031 (A4_0357)

- 원 rationale: 상태: 크로우가 자신과 자칼·바이퍼가 스쿼드 동료로서 아우터 림 내에서도 특수한 입지에 있어 기적을 바라는 이들이 찾아오곤 한다고 밝힌다 / 선후·근거: 연표 번호가 없는 crow_02(L59-L61, L93)에서 진술되며 다른 기록과 선후 근거가 없어 독립으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — crow_02 L59~61: 크로우: 아무래도 나와 자칼, 바이퍼는 아우터 림 내에서도 특수한 입지에 있다 보니. / 크로우: 종종 곤경에 처했거나. 큰일을 앞두고 있거나. / 크로우: 어떤 이유에서건 기적을 바라는 놈들이 찾아오곤 하는데.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — crow_02 L93~93: 크로우: 또 몇 달 후에는, 스쿼드 애들이랑 마시고 있는데 찾아 와서는.

### C1__064__006 (A4_0359)

- 원 rationale: 질문: 수정 덩어리 내부의 브레이크가 왜 아주 원시적인 수동 형태로 만들어졌는가 / 답: 수정만 상식을 벗어나 있을 뿐 이곳을 운용하는 주체의 과학 수준이 그리 높지 않기 때문이다(main_30_05 L63-65) / 근거: main_29_04의 '아주 원시적인 수동 브레이크'를 main_30_05 L64에서 트로니가 '원시적인 형태의 브레이크'로 직접 받아 이유를 설명한다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_29_04 L30~30: 트로니: 아주 원시적인 수동 브레이크인데···.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_30_05 L63~65: 일레그: 역시, 하는 짓이 끔찍한 거랑은 별개로 여기 과학 수준은 그리 높지 않아여. / 트로니: 응. 원시적인 형태의 브레이크도 그렇고, 유리라는 기초적인 절연체를 쓴 것도 그래. / 트로니: 수정이 이상하게 상식을 벗어나 있는 것뿐이야.

### D1__185__029 (A4_0364)

- 원 rationale: 상태: 지휘관이 어째서 저지스가 특급 기밀 보관소와 관련되어 있는지 물으며 두 대상이 관련되어 있음을 전제해 말한다 / 선후·근거: arcane_archive_13 현재 시점에 지휘관이 언급하는 관련성 진술이다

### C1__069__001 (A4_0368)

- 원 rationale: 질문: 수정 지역에 여분이 없어 충전하지 못하는 다크 매터를 어디서 충전하는가 / 답: 다크 매터가 가득 모여 있는 포비스트의 본거지 지역(main_35_08 L18-L20) / 근거: 그레이브가 레비아탄은 다크 매터를 충전해야 하므로 다크 매터가 가득한 이곳에 있을 것이라고 직접 말한다.
- Neon record_whole:NOT_A_REVEAL — main_34_00 L14~15: 베히모스: 슬슬 충전이 필요할 것 같은데. / 레비아탄: 여기서는 충전 못 해. 여분도 없고.
- Neon record_whole:NOT_A_REVEAL — main_35_08 L18~20: 그레이브: 레비아탄. 다크 매터 충전해야 한다. / 그레이브: 이곳에는 다크 매터 가득. / 그레이브: 이곳에 있는 게 거의 확실.

### D1__197__025 (A4_0374)

- 원 rationale: 상태: 문구점이 손녀에게 도움을 요청해 메신저를 넘기자 손녀가 대신 이모티콘으로 로봇 표정을 설명한 뒤 다시 할아버지에게 넘기며 두 사람의 조손 관계가 확인된다 / 선후·근거: 문구점_00 L36-56에서 두 당사자가 서로 손녀와 할아버지로 부르며 대화를 주고받아 성립이 확인된다
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — 문구점_00 L37~37: 잠시만요 손녀한테도움요청중
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — 문구점_00 L52~52: 다시 할아버지한테 넘겨드릴게요 ㅎㅎ
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — 문구점_00 L55~55: 할아버지입니다

### D1__113__003 (A4_0381)

- 원 rationale: 상태: 비스킷이 레오나를 좋은 친구라고 부른다 / 선후·근거: 연표 번호가 없는 개인 에피소드 장면으로 다른 이야기와의 작중 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — biscuit_04 L24~24: 비스킷: 레오나는 좋은 친군데··· 조금 무서워요!! 항상 큰 친구들을 데리고 다니거든요···.

### C1__027__014 (A4_0382)

- 원 rationale: 질문: N102가 길로틴의 중2병 설정을 믿을 만큼 실제로 기억을 잃은 상태였던 진짜 이유는 무엇인가 / 답: 실험을 위해 매일 기억 소거를 당하고 아침에 깨어나면 수첩을 확인하도록 세뇌되어 있기 때문(n102_02 L174-L183) / 근거: 전파탑 에피소드에서는 N102가 기억을 잃은 상태라는 사실만 말하고 실제 원인이 감춰져 있는데, N102 개인 에피소드에서 담당 연구원이 매일 반복되는 기억 소거 사실을 직접 밝힌다.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — radio_tower_01 L26~26: N102: 선생님은 모르셨겠지만 저는 기억을 잃은 상태였어요···.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — radio_tower_01 L31~33: N102: 그런데 오늘 우연히 길로틴 드 메피스토님을 마주친 덕분에 모든 걸 들을 수 있었어요. / N102: 저는 다른 차원에서 온 존재고. / N102: 이쪽 차원으로 넘어올 때 세계선이 비틀려서 기억을 잃은 것이란걸요!

### D1__100__079 (A4_0383)

- 원 rationale: 상태: 마스트가 지상을 함께 모험한 앵커 등을 자신의 동료라고 부른다 / 선후·근거: golden_ship_12에서 마스트가 밝힌 쌍방 동료 지칭이며 다른 이야기와 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — golden_ship_12 L34~35: 마스트: 나를 믿고 지상을 모험해 준 내 동료들을 위해서라도. / 마스트: 반드시 내 손으로 보물을 찾아내고 말 거요.
- Neon record_whole:SAME_STATE_SPLIT — golden_ship_12 L58~60: 앵커: 그거 보물일 거야. / 앵커: 그렇게 믿어. / 마스트: 앵커 양반까지···!

### D1__127__048 (A4_0390)

- 원 rationale: 상태: 레드 슈즈가 자신들을 살려 준 에이브(그레이브)에게 미안하다며 고맙다고 인사한다 / 선후·근거: old_tales_09에서 에이브의 말에 레드 슈즈가 사과와 감사를 표한다

### D1__031__036 (A4_0400)

- 원 rationale: 상태: 맥스웰이 라플라스를 같은 스쿼드 동료로 묶어 부르며 지식을 갈구하는 표정을 절대 볼 수 없는 바보라고 평한다 / 선후·근거: generator_05 L36-41에서 확인되며 다른 기록과의 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — generator_05 L37~37: 맥스웰: 우리 스쿼드 바보들한테서는 절대 볼 수 없는 표정이니까.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — generator_05 L41~41: 맥스웰: 바보들도 제 말 하면 온다더니···.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — generator_05 L44~44: 맥스웰: 훠~이. 훠~이. 둘 다 저리 가자.

### DR1__017__005 (A4_0401)

- 원 rationale: 상태: 나가가 모든 게 다 끝나버렸다고 생각했을 때 티아가 직접 전해준 온기가 무엇과도 바꿀 수 없는 세상에서 가장 따뜻한 온기였다고 회고한다 / 선후·근거: naga_04 회상 독백에서 티아에게 받은 위로를 되짚으며 다른 기록과의 순서는 잇지 않는다
- Neon anchor:ANCHOR_INVALID — naga_04 L48~50: 모든 게 다 끝나버렸다고 생각했을 때. / 티아가 나에게 직접 전해준 온기는. / 그 무엇과도 바꿀 수 없는, 세상에서 가장 따뜻한 온기였다.
- Neon anchor:ANCHOR_INVALID — naga_04 L62~63: 나가: 아, 미안해~ 선생님. / 나가: 잠깐 옛 추억에 잠겨버렸었네, 후훗.

### C1__204__003 (A4_0402)

- 원 rationale: 질문: 방주에 랩쳐가 침입했을 때 아우터 림의 격벽을 누가 왜 갑자기 열었는가 / 답: 도반 부사령관이 랩쳐 침입을 핑계로 대인용 화기로 무장한 양산형 니케들을 보내 아우터 림을 쓸어버리려고 격벽 문을 열었다(main_23_06 L64-L77) / 근거: 두 장면 모두 방주 랩쳐 침입 당시 아우터 림 격벽이 무단 개방되어 랩쳐가 들어온 동일 사건을 다룬다.
- Neon record_whole:NOT_A_REVEAL — 콜렉터_02 L51~51: 그런데 그 격벽이 갑자기 열렸습니다요
- Neon record_whole:NOT_A_REVEAL — 콜렉터_02 L54~54: 누가 열었는지는 모르겠는데
- Neon record_whole:NOT_A_REVEAL — main_23_06 L76~77: 목단: 격벽 문을 연 것도 도반이겠네!! 아니냐!? / 양산형 니케: 아니··· 그게···!!

### D1__116__005 (A4_0406)

- 원 rationale: 상태: 베이가 최종 오디션 심사위원으로만 참가해 지원자가 없거나 운이 좋아서가 아니라 쇼맨십과 어빌리티를 보고 클레이를 뽑았으며, 서류는 예전에 있던 팀원들이 봐서 클레이가 매번 지원한 줄 몰랐다고 밝힌다 / 선후·근거: 04장면에서 과거 오디션 심사·선발 경위를 회고한 진술로 성립 장면을 지정하지 않고 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — one_more_time_04 L41~42: 베이: ···서류는 예전에 있던 팀원들이 보는 바람에 클레이가 매번 지원한 줄 몰랐어. / 베이: 나는 최종 오디션 심사위원으로만 참가했었거든.

### D1__196__006 (A4_0409)

- 원 rationale: 상태: 아서가 아버지의 바람을 들어드리기 위해 방주에서 힘을 키웠다며 아버지의 의지에 의해 잊혀져선 안 되는 기록을 후대까지 이을 베스트셀러 스쿼드가 만들어질 것이라고 말하고, 이제부터 고생이라는 말에 자신이 안 되면 제 아들이 해낼 것이라며 그 일을 맡겠다고 밝힌다 / 선후·근거: pretty_star_14 L86-L93·L101-L102에서 창설 전인 베스트셀러 스쿼드의 창설 추진 의지를 현재 시점에 말한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — pretty_star_14 L90~90: 아서: 베스트셀러 스쿼드는 만들어질 겁니다. 아버지의 의지에 의해.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — pretty_star_14 L101~102: 오스왈드: 고생은. 이제부터 네가 고생이지. / 아서: 괜찮습니다. 제가 안 되면 제 아들이 해낼 테니까요.

### C1__025__004 (A4_0421)

- 원 rationale: 질문: E.H.의 굴착용 폭탄에 [JohnD]를 출력하며 기폭시켜 방주와 지상을 잇는 구멍을 낸 진범은 누구인가 / 답: 크로우다(main_24_09 L2-L3) / 근거: main_22_14의 폭발 현장에 있던 E.H.가 main_24_09에서 크로우에게 방주에 구멍을 뚫은 이유를 추궁하고 크로우가 그 폭발에서 용케 살아남았다며 자신의 소행임을 인정한다.
- Neon record_whole:NOT_A_REVEAL — main_22_14 L19~19: [JohnD]
- Neon record_whole:NOT_A_REVEAL — main_24_09 L2~3: E.H.: 방주에 구멍을 뚫다니 무슨 생각이지? / 크로우: 그 폭발에서 용케도 살아남았군.

### D1__151__005 (A4_0424)

- 원 rationale: 상태: 드레이크가 지휘관을 최고의 동료이자 같은 연합 동료로 부르고 최고의 빌런 연합원으로 함께 이름을 날릴 것이라고 말한다 / 선후·근거: 여러 이야기에서 드레이크가 지휘관을 동료·빌런 연합원으로 지목하는 같은 진술이 되풀이되어 한 기록으로 묶고, 연표 미상 장면이 포함되어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — great_villain_union_13 L128~131: 드레이크: 걱정 마라! / 드레이크: 네놈의 안전은 리더인 나, 드레이크 님이 보장할 테니까! / 드레이크: 네놈들이 알려주지 않았나! / 드레이크: 함께 있을 때 의미가 있는 거라고!
- Neon record_whole:SAME_STATE_SPLIT — great_villain_union_14 L76~77: 드레이크: 그레그레, 지즈, 네놈까지. / 드레이크: 크흑··· 역시 너희들은 최고의 동료다!

### D1__108__005 (A4_0425)

- 원 rationale: 상태: 다른 이름으로 연락한 토브가 실전을 겪으며 언리미티드가 가진 이름의 무게와 자신들이 하는 구조 활동의 중요함을 아무것도 모르고 있었다는 걸 알게 되었다고 털어놓는다 / 선후·근거: blabla_survivor_001 발화 이전 실전에서 깨달은 바를 전하나 성립 시점을 특정할 수 없어 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_survivor_001 L94~94: 언리미티드가 가진 이름의 무게와
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_survivor_001 L97~97: 우리가 하는 이 일의 중요함을
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_survivor_001 L100~100: 제가 아무것도 모르고 있었다는 걸 알게 되었어요

### DI2__008__039 (A4_0429)

- 원 rationale: 상태: 아르카나와 함께 사진을 찍으며 태어나 처음 느껴보는 따뜻한 체온에 레이블의 마음이 빠르게 기울어 간다 / 선후·근거: sin_editor_10 과거 회상 장면에서 지문으로 확인되는 첫 호감 상태다
- Neon anchor:ANCHOR_INVALID — sin_editor_10 L41~42: 어디서 본 듯한 익숙한 장면에, 소녀는 망설여졌어요. / 아르카나: 어머, 당신이 레이블이군요?
- Neon anchor:ANCHOR_INVALID — sin_editor_10 L129~130: 레이블: 아아··· 맞아. / 레이블: 그분들은 원망하지 않았어.

### D1__033__041 (A4_0432)

- 원 rationale: 상태: 세실이 요한이 갱생관을 탈출해서 방주의 온 병력을 끌고 가 준 덕분에 자신이 연구실을 빠져나와 아우터 림 엘리베이터로 지상에 올라올 수 있었으므로 요한에게 빚이 있다고 밝힌다 / 선후·근거: 방주 탈출 당시의 과거 경위를 회고하나 성립 장면을 특정할 수 없어 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — goddess_fall_mini_09 L76~79: 세실: 저 역시 당신의 도움을 받고 방주 밖으로 나온 셈이니까. / 요한: 내가? / 세실: 예. 당신이 갱생관을 탈출해서 방주의 온 병력을 다 끌고 가 준 덕분에, / 세실: 제가 무사히 연구실을 빠져나와 아우터 림에 있는 엘리베이터를 타고 지상으로 올라갈 수 있었거든요.

### DI2__003__029 (A4_0453)

- 원 rationale: 상태: 엔더슨이 아우터 림은 방주가 낳은 최악의 부조리라고 평가한다 / 선후·근거: 연표 번호가 없는 d-outsiders_11의 엔더슨 진술로 단독으로 둔다

### D1__107__036 (A4_0455)

- 원 rationale: 상태: 라푼젤이 V.T.C.가 속한 거대 교단에서 차기 여교황으로 유력했던 직책을 모두 버려두고 왔다고 밝힌다 / 선후·근거: 발화 이전 직책을 내려놓은 사실을 말하며 성립 시점 장면이 따로 없어 독립 기록으로 둔다

### C1__122__016 (A4_0458)

- 원 rationale: 질문: 방주에서 폐기된 T.A.V:A.가 어떻게 크라운의 말 트롬베로 남아 활동하고 있는가 / 답: 크라운이 타고 다니는 T.A.V:A.는 방주의 폐기 기체가 아니라 방주 양식과 완전히 별도로 만들어진 기체다(chapter_50_24 L319-L320) / 근거: 슈엔이 크라운이 타고 다녔던 T.A.V:A.를 조사해 방주 양식이 아닌 별도의 제작물임을 직접 밝힌다.
- Neon record_whole:NOT_A_REVEAL — last_kingdom_17 L21~21: 킬로: T··· T.A.V:A. T.A.V:A.가 아직 남아있는 게 있다니!
- Neon record_whole:NOT_A_REVEAL — chapter_50_24 L303~303: 슈엔: ···그래. 어디에 뿌리를 두는지 전혀 알 수가 없어.
- Neon record_whole:NOT_A_REVEAL — chapter_50_24 L319~320: 슈엔: 그리고 이게 타고 다녔던 T.A.V:A. / 슈엔: 그것도 방주 양식이 아니야. 완전 별도의 뭔가라고.

### D1__087__038 (A4_0462)

- 원 rationale: 상태: 루피가 앤이 자신에게 너무 좋다고 말했다고 전한다 / 선후·근거: 루피가 장면 이전의 앤 발언을 전하는 회고 진술이며 정확한 발화 시점이 특정되지 않아 독립 기록으로 둔다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — rupee_wintershopper_03 L3~5: 루피: 그래서 있지, 앤이 루피한테 너~무 좋다고 하는데. / 루피: 그 작은 찹쌀떡 같은 뺨을 조물조물 해버리고 싶은 거 있지! / 루피: 역시 여자애들은 귀엽게 꾸며두고 볼 일이야. 헤헷☆

### D1__122__014 (A4_0463)

- 원 rationale: 상태: 점원이 남친을 위한 이벤트냐고 묻자 밀크가 맞다며 자신의 남친이 바니걸을 좋아한다고 답해 지휘관을 남친이라 칭한다 / 선후·근거: milk_bloomingbunny_02에서 연인 관계를 밝히며 다른 이야기의 쌍방 기록과는 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — milk_bloomingbunny_00 L20~21: 밀크: ···의뢰 장소가 코인 러시이기도 했고. / 밀크: 혀, 형씨가 좋아하기도 하, 하고···.
- Neon record_whole:SAME_STATE_SPLIT — milk_bloomingbunny_02 L97~99: 점원: 남친분을 위한 이벤트? 그런 거죠! / 밀크: 아, 어···. / 밀크: 마, 맞아. 우리 남친이 바니걸 좋아한대서.

### D1__110__069 (A4_0464)

- 원 rationale: 상태: 어제 벨로타가 요새 유행하는 음식이라며 본 적도 없는 음식을 미카에게 선물로 주었다고 미카가 전한다 / 선후·근거: 메시지 전날의 선물 일을 전한 진술로 실제 장면은 따로 없어 독립 기록으로 둔다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_mica_006 L51~51: 어제도 요새 유행하는 음식이라면서
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_mica_006 L54~54: 본 적도 없는 음식을 선물로 준 걸요!
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_mica_006 L69~69: 잘은 모르겠는데 일단 물컹하구요
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_mica_006 L75~75: 작은 다리 같은 게 촘촘히 달려있고
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_mica_006 L81~81: 등에는 눈이 엄청 많이 달렸어요!
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_mica_006 L90~90: 안 돼!!

### D1__094__009 (A4_0465)

- 원 rationale: 상태: 반듯하게 앉아 쉬는 K가 원래 이랬는지 묻자 D가 적어도 시지 패러리스 소속이 됐을 때부터는 그랬다고 회고한다 / 선후·근거: k_02 이전의 소속 성립 시점을 언급하나 구체적 시점을 특정할 수 없어 독립으로 둔다
- Neon anchor:ANCHOR_INVALID — k_02 L44~44: [OPTION TEXT="K는 원래부터 이랬어?"]
- Neon anchor:ANCHOR_INVALID — k_02 L47~48: D: 원래부터 그랬어요. / D: 적어도 시지 패러리스 소속이 됐을 때부터는 그랬죠.

### D1__034__011 (A4_0473)

- 원 rationale: 상태: 도로시가 수많은 니케들을 시험한 끝에 하란이 처음으로 자신의 시험을 통과해 에덴에 들어왔다고 말한다 / 선후·근거: goddess_fall_mini_02 이전의 시험 통과 사실을 회고하나 시험 당일 장면이 따로 없어 독립 기록으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — goddess_fall_mini_02 L20~24: 하란: 그날, 너의 시험을 받으면서 꼼짝없이 죽었다고 생각했는데···. / 하란: 이렇게 살아 있다니. / 도로시: 좀 더 자랑스럽게 여기셔도 돼요. / 도로시: 그동안 수많은 니케들을 시험해 봤지만, / 도로시: 시험을 통과해 이곳에 들어온 당신이 처음이니까.

### D1__135__049 (A4_0474)

- 원 rationale: 상태: K가 VII을 저지스의 윗줄이라 지칭하며 저지스의 윗줄이 스스로를 타겟으로 지목하느냐고 반문한다 / 선후·근거: 조금 전 일을 떠올린 회상 속 제3자 K의 진술로 사슬 밖에 둔다
- Neon temporal_anchor:ANCHOR_INVALID — lord_for_justice_07 L21~21: 말없이 입술을 깨무는 K를 보며, 조금 전 있었던 일을 떠올렸다.
- Neon temporal_anchor:ANCHOR_INVALID — lord_for_justice_07 L35~36: K: [저지스]가, 그것도 윗줄이 타겟이라고? / K: 게다가 스스로를 지목해?
- Neon anchor:ANCHOR_INVALID — lord_for_justice_07 L21~21: 말없이 입술을 깨무는 K를 보며, 조금 전 있었던 일을 떠올렸다.

### DR1__002__022 (A4_0476)

- 원 rationale: 상태: 시프티가 지휘관을 포함한 특수별동대도 복귀 후 정밀 스캔을 받아야 한다며 지휘관이 특수별동대에 포함되어 있음을 말한다 / 선후·근거: 연표 번호가 없는 서브 퀘스트(핸섬_커맨더_00)라 standalone으로 둔다
- Neon target:WRONG_TARGET — 핸섬_커맨더_00 L176~176: 시프티: 지휘관을 포함한 특수별동대도 복귀 후 바로 정밀 스캔을 받아야 해요.

### C1__207__016 (A4_0479)

- 원 rationale: 질문: 데이파라가 지휘관에게 어떻게 되었냐고 물었으나 아직 나오지 않았다던 모친 및 [구원의 성화] 관련 중앙 정부 조사 기록의 내용은 무엇인가 / 답: 중앙 정부 측 기록에 데이파라의 엄마가 심리 상담가 엘세리아 나인이며 [구원의 성화]라는 사이비 종교에 빠져 있다는 내용이 남겨졌고, 중앙 정부가 쉬쉬하는 사이 그녀의 상담 센터와 연관된 연쇄 실종 사건이 벌어졌다(reborn_evil_02 L132-L145) / 근거: 데이파라와 그 모친, [구원의 성화]에 관한 중앙 정부 측 기록을 K가 직접 언급하며 사건의 후속 정황을 밝힌다.
- Neon record_whole:NOT_A_REVEAL — 2호_쉘터_관리계정_00 L202~202: 조사는 어떻게 되었냐고 물어보던데
- Neon record_whole:NOT_A_REVEAL — 2호_쉘터_관리계정_00 L220~220: 조사 결과는 아직 나오지 않았다고 전해줘
- Neon record_whole:NOT_A_REVEAL — reborn_evil_02 L141~145: 데이파라란 딸이 있음. / K: 중앙 정부 측 기록에 데이파라의 엄마, / K: 엘세리아 나인이 [구원의 성화]란 사이비 종교에 빠져 있단 내용이 있더라고. / K: 그래서 이 여자가 운영한다는 상담 센터를 들쑤셔보니, / K: 실종자 전원이 어떻게든 연관되어 있다는 걸 알게 됐어.

### D1__031__023 (A4_0481)

- 원 rationale: 상태: 맥스웰이 루드밀라보다 더 관심 있는 실험 대상 인간으로 지휘관을 지목한다 / 선후·근거: generator_00 L59-63에서 확인되며 다른 개인 에피소드들과의 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — generator_00 L53~54: 맥스웰: 언젠가 꼭. / 맥스웰: 실험대에 올려보고 싶네.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — generator_00 L59~63: 루드밀라: 그래도 실험대에 올리는 건 참아주거라. / 루드밀라: 아직은 이 손으로 해야 할 일이 있다. / 맥스웰: 걱정 마. 당신보다 더 관심 있는 인간이 있어서. / 맥스웰: 그쪽 차례가 오는 날은 멀었으니까. / 맥스웰: 그치 베이비?

### D1__186__024 (A4_0484)

- 원 rationale: 상태: 예전에 2번 창고 자리가 12번 정비소였기 때문에 이곳에서 일한 지 오래된 사람들이 아직도 2번 창고를 'g12'라고 부른다고 소라가 별칭의 유래를 설명한다 / 선후·근거: over_the_horizon_07 현재 시점에서도 쓰이는 별칭과 그 유래를 소라가 설명한다

### DR1__017__033 (A4_0485)

- 원 rationale: 상태: 나가가 자신과 티아가 미미르 부속 고등학교의 같은 졸업반 학생이라고 소개한다 / 선후·근거: blabla_naga_001에서 현재 같은 졸업반 급우임을 밝힌다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_naga_001 L13~13: 미미르 부속 고등학교 학생이야
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_naga_001 L16~16: 티아랑 같은 졸업반

### DR1__006__028 (A4_0487)

- 원 rationale: 상태: 크로우가 지휘관에게 괜히 서운해하지 말라며 이번 같은 일이 한번으로 끝날 것 같지 않으니 다음에도 미리 잘 부탁한다고 말한다 / 선후·근거: crow_04에서 갱생관을 떠나며 현재 시점에 건넨 당부다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — crow_04 L87~88: 크로우: 그러던 차에 아주 우연찮게 니케가 갱생관에 들어가면, / 크로우: 반드시 그 관리자가 호출되게 되어 있다는 걸 알았지.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — crow_04 L93~95: 크로우: 뭐, 그렇게 된 거니까. 괜히 서운해하지 말고. / 크로우: 이번 같은 일이 한번으로 끝날 것 같진 않으니, / 크로우: 다음에도 미리 잘 부탁해 두자고.

### D1__089__032 (A4_0502)

- 원 rationale: 상태: 헬름이 버닝엄 부사령관이 마스트와 앵커, 어드마이어 호를 유지하기 위해 힘써 주고 있다고 말한다 / 선후·근거: helm_aquamarine_02에서 헬름이 말한 지원 관계 진술로 앞선 지휘 기록과 다른 이야기라 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — helm_aquamarine_02 L82~84: 헬름: 초조하다며 내려놓기엔 지금의 내가 짊어진 게 너무 많아. / 헬름: 마스트와 앵커, 그리고 어드마이어 호···. / 헬름: 그걸 유지하기 위해 힘써주고 계신 버닝엄 부사령관과,

### D1__069__036 (A4_0510)

- 원 rationale: 상태: 프리카가 본인 곡 가사는 절대 남에게 맡기지 않는다는 말에 민트가 예전에 그 문제로 엄청 싸웠었다고 회고한다 / 선후·근거: prika_03 이전의 과거 다툼을 가리키나 원문만으로 특정 성립 장면을 단정할 수 없어 단독으로 둔다
- Neon subject:EVIDENCE_NOT_SUPPORT — prika_03 L86~88: 아비스타: 프리카는 본인 곡 가사, 절대 남한테 안 맡기거든요. / 아비스타: 가사야말로 곡의 정체성이라면서···. / 민트: 예전에 그걸로 엄청 싸웠었는데.

### D1__152__067 (A4_0512)

- 원 rationale: 상태: 슈엔이 아버님(엔메)이 수습을 맡기며 자신에게 기대하고 계신다고 말해주었다고 전한다 / 선후·근거: project_matis_04 직전에 들은 말을 전하는 회고이나 실제 대화 장면이 원문에 따로 없어 사슬 밖에 둔다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — project_matis_04 L4~7: 슈엔: 아, 아버님이···! 나한테 수습을 맡겨주신대! / 맥스웰: ···뭐? / 슈엔: 자세한 건 맥스웰한테 가서 물어보면 된다고···. / 슈엔: 기, 기대하고 계신다고··· 말하셨어!

### D1__148__048 (A4_0513)

- 원 rationale: 상태: 머스탱이 한 번만 더 아드님이니 어쩌니 해보라며 선을 넘지 말라고 불쾌감을 드러낸다 / 선후·근거: star_anis_07에서 한슨을 아드님이라 일컫는 데 대한 머스탱의 반감이 드러난다
- Neon target:WRONG_TARGET — star_anis_07 L25~26: 요요: 아드님이 차근차근 해나가고 있는 걸 보고 기뻐하실 줄 알았는데요. / 머스탱: 또 선을 넘으려고 하는군. 한 번만 더 아드님이니 어쩌니 해봐. 어떻게 될지 나도 궁금하니까.

### D1__070__026 (A4_0515)

- 원 rationale: 상태: 민트가 아는 사람이 별로 없다며 업무용과 구분된 자신의 개인 연락처를 아비스타가 알고 있으며 평소 아비스타와는 스케줄 얘기 위주로 연락한다고 밝힌다 / 선후·근거: 연표 번호가 없는 개인 메신저 blabla_mint_001의 진술로 main_41_15와 작중 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_mint_001 L28~28: 기껏해야 아니스, 프리카, 아비스타 정도?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_mint_001 L37~37: 아 몇몇 좀 중요한 PD나 작가분들도 있기는 해요
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_mint_001 L40~40: 생각해 보니까 좀 많네요ㅎㅎ
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_mint_001 L103~103: 아비스타랑은 스케줄 얘기 위주로 하죠

### D1__149__046 (A4_0517)

- 원 rationale: 상태: ELYSION Line. 0이 머스탱은 중앙 정부 및 V.T.C.에 막대한 연줄이 있다고 언급한다 / 선후·근거: 회상 대화 메모로 정확한 성립 시점 장면이 원문에 특정되지 않아 독립 기록으로 둔다
- Neon temporal_anchor:EVIDENCE_NOT_SUPPORT — star_anis_12 L198~199: ELYSION Line. 0: 3대 회사의 CEO고, 중앙 정부 및 V.T.C.에 막대한 연줄이 있다고는 하지만. / ELYSION Line. 0: 그렇게까지 광견 마냥 날뛰는데도 테트라 라인이 망하지 않은 이유가 항상 궁금했다.

### DI2__005__052 (A4_0524)

- 원 rationale: 상태: 율하가 불만사항이나 애로 사항이 있으면 말하라고 했더니 프리바티가 그런 말투로 물어보면 잘도 불편한 점을 말하겠다며 투덜거리고 친절하게 말해 달라고 요구했다고 전한다 / 선후·근거: 메신저 대화 이전에 있었던 프리바티의 불만 제기를 율하가 전한 것으로 성립 시점을 특정할 수 없어 anchor 없이 standalone으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_yulha_002 L84~84: 프리바티가 그런 말투로 물어보면
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_yulha_002 L87~87: 잘도 불편한 점을 말하겠다며
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_yulha_002 L90~90: 투덜 거리더라고?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_yulha_002 L99~99: 친절하게 말해 달래

### D1__087__043 (A4_0546)

- 원 rationale: 상태: 지휘관이 자신을 사랑하는 친구라 말해 준 루피와 시간을 내어 기다려 준 루피에게 고마움을 표한다 / 선후·근거: 연표 번호와 연인 성립 전후 시점을 확정할 수 없는 장면들에서 되풀이된 지휘관의 감사 표현을 묶어 사슬 밖에 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — juvenile_days_04 L24~24: 루피: 그런 의미로 오빠도 내가 너~무 사랑하는 친구고 말이야.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — juvenile_days_04 L26~26: [OPTION TEXT="오··· 고마워."]

### D1__107__075 (A4_0547)

- 원 rationale: 상태: 토브가 이미 지휘관(생존가님)은 자신의 온갖 모습들을 다 보았다며 자신이 운 사실이 알려져도 괜찮다고 친밀감을 드러낸다 / 선후·근거: 다른 이야기들과 작중 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_alonesurviver_004 L88~88: 토끼 씨에게는 비밀이 아닌 줄 알았어요 ㅠㅅㅠ
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_alonesurviver_004 L94~94: 아니에요 ㅠㅜㅠ 괜찮아요 ㅠㅜㅠㅜㅠ
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_alonesurviver_004 L97~97: 이미 생존가님은 제 온갖 모습들을 다 보신걸요

### DR1__017__015 (A4_0553)

- 원 rationale: 상태: 티아가 나가와 서로 경쟁하는 라이벌 사이가 되었으므로 단체 채팅방에서 정보를 공유하지 않고 당분간 쓰지 않겠다고 말한다 / 선후·근거: blabla_cupidtia_001에서 현재 서로 경쟁하는 라이벌 상태임을 밝힌다
- Neon relation_type:WRONG_RELATION_TYPE — blabla_cupidtia_001 L16~16: 거기는 당분간 쓰지 않을 생각이야
- Neon relation_type:WRONG_RELATION_TYPE — blabla_cupidtia_001 L19~19: 나가랑 나랑 라이벌이 됐잖아
- Neon relation_type:WRONG_RELATION_TYPE — blabla_cupidtia_001 L22~22: 서로 경쟁하는 사이인데
- Neon relation_type:WRONG_RELATION_TYPE — blabla_cupidtia_001 L25~25: 그 방에서 정보를 공유하는 건
- Neon relation_type:WRONG_RELATION_TYPE — blabla_cupidtia_001 L28~28: 이상하지 않을까아?ㅎㅎ

### D1__129__023 (A4_0555)

- 원 rationale: 상태: 테스트에서 역대 최고 성적을 내고 괴물이라 불린다는 은화의 말에 베스티가 진짜 괴물은 아니고 별명이 괴물이라고 밝힌다 / 선후·근거: 회상 시점보다 앞서 테스트 최고 성적으로 붙은 별명의 유래를 말한 것으로 성립 시점은 특정되지 않는다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — absolute_07 L38~39: 은화: 너 괴물이라며. / 베스티: 지, 진짜··· 괴, 괴물은 아니고··· 벼, 별명이 그거라서···.

### C1__048__023 (A4_0561)

- 원 rationale: 질문: 필그림이 준 탄환 내부의 미지의 물질은 어떤 성질을 지닌 물질인가 / 답: 니케의 뇌에 있는 나노머신을 파괴해 불멸이라는 굴레에서 벗어나게 하는 물질(언체인드)이다(main_09_12 L23-L28) / 근거: 엑시아가 중앙 정부 데이터베이스를 해킹해 알아낸 탄환 내부 물질(언체인드)의 정체를 노벨이 해독해 전달한다.
- Neon record_whole:NOT_A_REVEAL — main_07_10 L20~21: 네온: 필그림이 준 탄환은 내부 물질이 뭔지 알 수가 없어요. / 네온: 데이터베이스에 등록 자체가 안 된 미지의 물질이라고 해요.
- Neon record_whole:NOT_A_REVEAL — main_09_12 L23~23: 노벨: [언체인드는 니케의 불멸을 파괴한다.]
- Neon record_whole:NOT_A_REVEAL — main_09_12 L28~30: 노벨: [니케의 뇌에 있는 나노머신을 파괴시켜 불멸이라는 굴레에서 벗어나게 한다.] / 노벨: 이상인 것입니다. / 노벨: ?? 무슨 말인지 전혀 모르겠는 것입니다.

### D1__100__083 (A4_0563)

- 원 rationale: 상태: 마스트가 지상을 함께 모험한 선장 양반(지휘관) 등을 자신의 동료라고 부른다 / 선후·근거: golden_ship_12에서 마스트가 밝힌 쌍방 동료 지칭이며 다른 이야기와 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — golden_ship_12 L34~37: 마스트: 나를 믿고 지상을 모험해 준 내 동료들을 위해서라도. / 마스트: 반드시 내 손으로 보물을 찾아내고 말 거요. / 마스트: 그러니 같이 믿어주쇼. / 마스트: 이 망루 위에 반드시 보물이 있을 거라고.
- Neon record_whole:SAME_STATE_SPLIT — golden_ship_12 L48~48: 마스트: ···선장 양반.

### D1__154__060 (A4_0564)

- 원 rationale: 상태: 신이 도움을 청하러 부른 자리에 앵커가 신이 사기를 당했다는 말을 듣고 합류해 함께 사정을 나눈다 / 선후·근거: sin_swiftbunny_02에서 확인되는 동석·조력 상태이며 다른 이야기 기록과 선후 근거가 없다
- Neon bidirectional:BIDIRECTIONAL_WRONG — sin_swiftbunny_02 L16~16: 신: 이왕 도움을 청하기로 했는데, 친구들한테도 말해야지~
- Neon bidirectional:BIDIRECTIONAL_WRONG — sin_swiftbunny_02 L23~23: 앵커: 신이 사기를 당했다던데.
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — sin_swiftbunny_02 L16~16: 신: 이왕 도움을 청하기로 했는데, 친구들한테도 말해야지~
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — sin_swiftbunny_02 L23~23: 앵커: 신이 사기를 당했다던데.

### D1__116__038 (A4_0581)

- 원 rationale: 상태: 베이가 클레이를 같은 팀의 팀원으로 지목한다 / 선후·근거: 클레이 개인 에피소드 00장면에서 동료 지칭이 드러나며 다른 이야기 기록과의 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — clay_00 L33~34: 베이: 어려운 시기에 들어와 준 소중한 팀원이야. / 베이: ···난 너랑 같이 오랫동안 뛰고 싶어.

### D1__107__035 (A4_0587)

- 원 rationale: 상태: 도로시가 거대 교단 의료 센터 V.T.C.에서 온 라푼젤이 차기 여교황으로 유력했던 인물이라고 말한다 / 선후·근거: 제3자인 도로시의 과거 지위 언급이며 성립 시점 장면이 없어 독립 기록으로 둔다

### D1__110__021 (A4_0589)

- 원 rationale: 상태: 눈밭에서는 함께 조심하기로 서로 약속했다고 미카가 말한다 / 선후·근거: neverland_04 이전의 약속을 가리키나 실제로 약속이 성립한 장면은 원문에 나오지 않아 독립 기록으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — neverland_04 L199~200: 미카: 벨로타-! 넘어져! / 미카: 나랑 눈밭에서는 조심하기로 했잖아-!

### D1__186__016 (A4_0592)

- 원 rationale: 상태: 레이븐이 과거 신을 따르던 처지를 '신의 멍청한 노예'라 깎아내리며 현재는 그 상태에서 벗어나 신에 대해 반감을 품고 있음을 드러낸다 / 선후·근거: memories_teller_29 현재 시점 발화에서 신에 대한 반감과 이탈 상태를 밝힌다

### D1__131__011 (A4_0593)

- 원 rationale: 상태: 앵커가 지휘관을 끌어내 함께 전초기지를 걸어간다 / 선후·근거: anchor_innocentmaid_03에서 앵커의 애정(D1__131__006)이 지휘관을 데리고 나오는 행동으로 처음 확인된다
- Neon epistemic_status:DECLARATION_AS_ESTABLISHED — anchor_innocentmaid_03 L155~155: 나는 앵커에게 끌려 나와서 전초기지를 걷고 있다.
- Neon epistemic_status:DECLARATION_AS_ESTABLISHED — anchor_innocentmaid_03 L157~157: [OPTION TEXT="···그냥 얘기하고 나가면 되는 거 아니었어?"]
- Neon epistemic_status:DECLARATION_AS_ESTABLISHED — anchor_innocentmaid_03 L160~162: 앵커: 으으응. 안 돼. / 앵커: 우리는 우리 사이를 방해하는 나쁜 여자애들을 피해서···. / 앵커: 사랑의 도피를 한 거니까.

### C1__084__003 (A4_0597)

- 원 rationale: 질문: 궤도에 있어야 할 스페이스 스테이션 양식의 거대 건조물이 왜 에덴 인근 지상에 추락해 있는가 / 답: 에덴 공방전에서 공격 수단을 잃은 퀸의 스테이션에 마리안의 거신이 화력을 퍼부어 폭발과 함께 지면으로 격추·낙하했기 때문이다(goddess_fall_20 L24-L26) / 근거: main_44_02에서 에덴 인근 전장에 추락한 스페이스 스테이션 양식의 건조물을 보고 외계인이 쳐들어온 것이냐며 경위를 모르는데, goddess_fall_20에서 퀸의 스테이션이 마리안의 거신의 공격을 받고 폭발하며 지면으로 낙하하는 장면이 직접 묘사된다.

### C1__053__040 (A4_0598)

- 원 rationale: 질문: 크로우가 유니에게 잡고 싶은 대상을 도망가지 못하게 가두고 복수하라고 한 대상과 실행은 무엇인가 / 답: 유니가 슈엔의 눈이 보이지 않고 움직이지도 못하게 포박해 가둔 뒤 죽이려 한 복수다(main_24_05 L11-L14). / 근거: 유니가 슈엔을 도망가지 못하게 묶어 두고 복수를 실행하려 한다.
- Neon record_whole:NOT_A_REVEAL — main_18_19 L103~105: 크로우: 이 방주에. / 크로우: 아주 거대한 감옥을 짜는 거야. / 크로우: 네가 잡고 싶은 어떤 것도 도망가지 못하도록.
- Neon record_whole:NOT_A_REVEAL — main_24_05 L11~14: 유니: 같이 슈엔 죽이러 왔구나? 헤헤헤. / 유니: 지휘관도 슈엔한테 엄청 당했으니까. / 유니: 자, 슈엔은 여기 있어. 유니가 눈도 안 보이게 해놨고 못 움직이게 해놨어. / 유니: 같이 하자.

### C1__078__036 (A4_0599)

- 원 rationale: 질문: 웨일리가 추락하며 향한 '온통 하얀색으로 칠해져 있는 듯한 도시'는 누구의 어떤 거점인가 / 답: 포비스트의 본거지인 '하얀 방주'(유사 방주)다(main_41_02 L20-L25) / 근거: 웨일리가 착지한 곳에서 라피가 그 도시를 '하얀 방주'이자 포비스트의 본거지로 지목한다.
- Neon record_whole:NOT_A_REVEAL — main_40_10 L144~144: 온통 하얀색으로 칠해져 있는 듯한 도시.
- Neon record_whole:NOT_A_REVEAL — main_41_02 L20~20: 라피: 우린 저 하얀 방주로 가야 해.
- Neon record_whole:NOT_A_REVEAL — main_41_02 L25~25: 라피: 포비스트의 본거지로 보이는 곳이니, 찾지 못하면 그 녀석들한테 물어보면 되겠지.

### D1__177__025 (A4_0601)

- 원 rationale: 상태: 안젤리나가 니케가 된 앤의 뇌 이상이 재발했을 때 미실리스의 제안으로 매일 기억을 리셋해 살 수 있도록 그 돈을 매달 내기로 해 지금까지 내고 있다고 말한다 / 선후·근거: 과거 제안·합의로 시작되어 miracle_snow_21 현재까지 유지 중인 비용 납부 합의다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — miracle_snow_21 L37~39: 안젤리나: 그때 미실리스에서 제안을 했어요. / 안젤리나: 니케의 뇌를 제어할 수 있는 수단이 있는데, 이걸 사용해 매일매일 기억을 리셋한다면. / 안젤리나: 모든 걸 잊어버리겠지만 살 수는 있다고.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — miracle_snow_21 L45~49: 안젤리나: 그들 입장에서는 앤은 일개 니케일 뿐. / 안젤리나: 많은 돈을 들여가면서 살려둘 필요는 없었죠. / 안젤리나: 폐기하면 그만이니까. / 안젤리나: 그래서 그 돈을 제가 매달 내기로 했어요. / 안젤리나: 지금까지 내고 있죠.

### C1__035__016 (A4_0617)

- 원 rationale: 질문: 지휘관과 목단은 왜 달리는 도중 열쇠를 확인한다며 아르카나에게 시지 패러리스 기록 보관 방 번호를 묻고, S-1452라는 답을 보자 목단이 혀를 찼는가 / 답: 함께 달리던 K의 품속에서 [특급 기밀 보관소 S-1452] 이름표가 붙은 열쇠가 나와 K가 그 방을 연 당사자임이 확인되었기 때문이다(lord_for_justice_07 L58-L71) / 근거: 두 장면 모두 지휘관과 목단이 이동하며 달리는 상황에서 S-1452 열쇠와 시지 패러리스 기록 보관 방 번호 S-1452를 대조한다.
- Neon roles:ROLES_REVERSED — lord_for_justice_07 L58~58: K는 멍하니 품속에서 낡은 열쇠 하나를 꺼냈다.
- Neon roles:ROLES_REVERSED — lord_for_justice_07 L69~70: K는 손에 쥔 낡은 열쇠를. / [특급 기밀 보관소 S-1452] 라고 적힌 이름표가 붙어 있는 열쇠를.
- Neon roles:ROLES_REVERSED — blabla_lordforjustice_001 L82~82: 이참에 그거 확인해봐
- Neon roles:ROLES_REVERSED — blabla_lordforjustice_001 L97~97: 시지 패러리스 기록 있던 방
- Neon roles:ROLES_REVERSED — blabla_lordforjustice_001 L103~103: S-1452요?
- Neon roles:ROLES_REVERSED — blabla_lordforjustice_001 L106~106: 아르카나의 채팅을 보고, 옆에서 달리고 있는 목단이 혀를 찼다.

### C1__067__019 (A4_0624)

- 원 rationale: 질문: 베히모스의 검은 액체가 폭주하듯 커지며 본인을 괴롭게 한 현상은 지휘관의 추측대로 언체인드 때문인가 / 답: 지휘관의 피에 든 터무니없이 강한 농도의 언체인드가 검은 액체(다크 매터)의 나노머신을 죽여 무력화시켰기 때문이다(main_33_08 L72-L79) / 근거: 지휘관이 검은 액체 폭주를 언체인드의 부작용으로 추측한 뒤, 레비아탄이 지휘관의 피가 고농도 언체인드로서 다크 매터의 나노머신을 죽였다고 확인한다.
- Neon record_whole:NOT_A_REVEAL — main_32_13 L66~67: 네온: 그런데 그때, 베히모스의 검은 액체가 엄청 커졌어요. / 네온: 일대를 다 덮어버릴 정도로 커져서, 신데렐라의 공격이 아무런 소용이 없을 정도였죠.
- Neon record_whole:NOT_A_REVEAL — main_32_13 L73~76: 네온: 약간··· 폭주 같은 느낌이었어요. / 네온: 베히모스 본인도 엄청 괴로워했거든요. / 아니스: 그래서 그 틈을 타 다 같이 도망 왔어. / ···언체인드의 부작용 같은 건가.
- Neon record_whole:NOT_A_REVEAL — main_33_08 L76~79: 레비아탄: 언체인드야. / 레비아탄: ···그것도 터무니없이 강한 농도의. / 레비아탄: 이러면 다크 매터를 무력화시킨 게 말이 되지. / 레비아탄: [검은 바다]에서 생존할 수 있었던 것도.

### C1__043__004 (A4_0626)

- 원 rationale: 질문: 크리스마스 파티 준비 중 베스티가 언급한 '작년에 엠마가 쿠키를 만들었던 일'은 어떤 사건인가 / 답: 앞선 크리스마스 때 엠마가 직접 수제 쿠키를 구워 유원지에서 사람들에게 무료로 나눠주었던 사건이다(miracle_snow_08 L66-68) / 근거: 크리스마스 배경의 neverland_09에서 베스티가 작년에 엠마가 쿠키를 만들었던 일을 언급하고, 앞선 크리스마스 이야기인 miracle_snow_08에서 엠마가 직접 구운 쿠키를 나눠주는 사건이 그려진다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — neverland_09 L72~73: 베스티: 요, 요리보다 디저트 만들어주면 안 돼···? / 베스티: 자, 작년에 쿠키 만들었었잖아!
- Neon record_whole:CLUE_TO_CLUE_ONLY — miracle_snow_08 L66~68: 엠마: 직접 만든 쿠키 드셔보세요~ / 엠마: 무료로 드리는 거니까, 부담가지지 마시구요~ / 엠마: 좋은 재료로 정성스럽게 구운 쿠키랍니다~

### D1__138__063 (A4_0631)

- 원 rationale: 상태: 엠마가 베스티를 앱솔루트의 같은 팀 동료로 부르며 최근 들어 스쿼드 사이가 더 돈독해져 베스티와 사이좋게 잘 지내고 있다고 말한다 / 선후·근거: 여러 장면에서 엠마가 두 사람의 동료·팀 유대를 거듭 밝힌다
- Neon record_whole:SAME_STATE_SPLIT — absolute_00 L127~127: 엠마: 어머나~ 우리 베스티, 많이 듬직해졌네~
- Neon record_whole:SAME_STATE_SPLIT — absolute_15 L68~70: 엠마: 은화 쪽에 합류해서, / 엠마: 베스티랑 델타를 데려올게. / 엠마: 그런 다음에 다 같이 방주로 돌아갈 거니까~
- Neon record_whole:SAME_STATE_SPLIT — absolute_15 L93~95: 엠마: 그래도 가야 해. / 엠마: 내 동료들은 분명히~ 살아 있을 거거든. / 엠마: [우린] 앱솔루트니까.

### D1__090__018 (A4_0634)

- 원 rationale: 상태: 소다가 지휘관에게 에이드를 코코아와 더불어 자신의 유일한 친구라고 말한다 / 선후·근거: golden_coin_rush_22에서 두 사람의 대칭적 친구 관계에 대한 소다의 진술로 확인되며 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — golden_coin_rush_22 L138~140: 소다: 아, 아뇨···! / 소다: 그럴 리가 없잖아요···! / 소다: 그 두 분은 저의 유일한 친구예요···!
- Neon record_whole:SAME_STATE_SPLIT — golden_coin_rush_22 L142~142: 소다: 그 어떤 것과도 비교할 수 없어요.

### C1__060__029 (A4_0635)

- 원 rationale: 질문: 메신저에서 #000000이라는 이름으로 리버린에게 지시를 내리는 인물은 어떤 존재인가 / 답: 정보 및 해킹에 능하며 #000000이라는 코드네임을 사용하던 인물로, 저지스의 X가 추천해 방주 핵심 시스템 견제 계획(임무 코드 VII-1)을 위해 비밀리에 접촉·기용한 대상이다(lord_for_justice_08 L89-96) / 근거: 두 장면 모두 동일한 코드네임 #000000을 직접 가리키며 저지스 기밀 문서가 그 코드네임 사용자의 특기와 배후 연계를 밝힌다.
- Neon record_whole:NOT_A_REVEAL — main_27_12 L239~239: 이번엔 중요한 일인 만큼
- Neon record_whole:NOT_A_REVEAL — main_27_12 L242~242: 보상도 클 테니 기대하셔도 좋아요
- Neon record_whole:NOT_A_REVEAL — lord_for_justice_08 L89~90: [0722 추가. X께서 해당 계획의 적임자를 추천.] / [정보 및 해킹에 능한 인물로, [#000000]라는 코드네임을 사용 중.]
- Neon record_whole:NOT_A_REVEAL — lord_for_justice_08 L95~96: [적합성 논의 결과, 발의자를 제외하고 찬성 6표, 반대 3표로 가결.] / [비밀리에 접촉 진행 중.]

### D1__109__027 (A4_0651)

- 원 rationale: 상태: 베스티가 혼자 공포영화를 볼 때 옆에 지휘관이 함께 보고 있다고 상상하니 덜 무서웠다고 의지하는 마음을 전한다 / 선후·근거: 메신저 당일 앞선 시각에 겪은 일을 전하나 성립 시점을 특정할 수 없어 사슬 밖에 둔다
- Neon record_whole:SAME_STATE_SPLIT — blabla_vesti_002 L140~140: 빨리 끝내고 와서 지휘관님 보고 싶어서
- Neon record_whole:SAME_STATE_SPLIT — blabla_vesti_002 L143~143: 평소보다 훨씬훨씬더 열심히 싸웠거든!!
- Neon record_whole:SAME_STATE_SPLIT — blabla_vesti_003 L25~25: 오늘 처음으로 혼자서 공포영화를 봣어
- Neon record_whole:SAME_STATE_SPLIT — blabla_vesti_003 L28~28: 무서웟지만 옆에 지휘관님이 같이 보고 잇다고
- Neon record_whole:SAME_STATE_SPLIT — blabla_vesti_003 L31~31: 상상하니까 조금 덜 무서운 거 잇지?

### D1__112__061 (A4_0654)

- 원 rationale: 상태: 머스탱이 테스트로 복구 가능한 자격 박탈로 일을 마무리하고 맹수들을 노린 자들을 깔끔하게 정리해 주겠다고 하자 레오나가 사장님께 감사하다고 인사한다 / 선후·근거: 레오나→머스탱 방향의 감사 진술로 독립으로 둔다

### D1__108__018 (A4_0676)

- 원 rationale: 상태: 루드밀라가 설온장을 청소하다 토브의 연락을 받고 무슨 일이라도 있는 줄 알고 걱정해 급히 왔다고 말한다 / 선후·근거: radio_tower_06 도착 직전의 걱정을 말하나 다른 이야기 기록과 선후 근거가 없고 성립 시점을 특정할 수 없어 독립 기록으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — radio_tower_06 L93~94: 루드밀라: 허무하다? 무엇이 말이지? / 루드밀라: 설온장 청소하다 토브 연락받고 급히 왔건만···.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — radio_tower_06 L112~114: 루드밀라: 토브, 이래서 부른 거였나. / 루드밀라: 무슨 일이라도 있는 줄 알고 걱정했는데···. / 루드밀라: ···차라리 다행인가.

### C1__046__020 (A4_0680)

- 원 rationale: 질문: 유니는 왜 상으로 상대의 몸을 강하게 꼬집으며 집착하는가 / 답: 평소 감각을 느끼지 못하는 무감각증이지만 타인과 접촉했을 때만 감각을 느껴 계속 타인과의 접촉을 원하기 때문이다(main_04_01 L23-L26) / 근거: 이어지는 추적 작전 중 유니가 지휘관의 손을 꽉 쥐고 놓지 않자 미하라가 유니의 무감각증과 접촉 집착 이유를 설명한다.
- Neon record_whole:NOT_A_REVEAL — main_03_03 L27~30: 유니: 미하라. 많이 아파? 응? / 미하라: 응···! 많이···! 아파···! / 아니스: 아, 잠깐. 나 지금 머리가 좀 혼란스러운데. / 네온: 스승님. 이게 무슨 일일까요?
- Neon record_whole:NOT_A_REVEAL — main_04_01 L23~26: 미하라: ···무감각증이거든. / 미하라: 하지만 어째서인지 타인과 접촉했을 때만 감각을 느껴. / 미하라: 원래 그런 거였는지, 능력을 받아서 그런 건지는 모르는데. / 미하라: 그러다 보니 계속 타인과의 접촉을 원해.

### C1__294__003 (A4_0689)

- 원 rationale: 질문: 츠바이가 시험 볼 때 아인이 '그놈의 오른쪽'이라고 할 만큼 오른쪽에 필기도구 두기를 강조하는 이유가 무엇인가 / 답: 시험 기간에는 오른쪽을 지켜야 행운이 찾아온다는 징크스를 믿기 때문(school_of_lock_04 L94-L95) / 근거: 두 장면 모두 시험 기간의 츠바이가 '오른쪽'을 고집하는 같은 행동을 다루며 school_of_lock_04에서 그 이유를 직접 밝힌다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — blabla_schooloflock_001 L154~154: 시험 볼 때 오른쪽에 필기도구 두는 거 잊지 말고
- Neon record_whole:CLUE_TO_CLUE_ONLY — blabla_schooloflock_001 L160~160: 그놈의 오른쪽ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ
- Neon record_whole:CLUE_TO_CLUE_ONLY — school_of_lock_04 L94~95: 츠바이: 시험 기간에는 오른쪽으로만 움직이셔야 해요. / 츠바이: 그래야 행운이 찾아온대요.

### C1__028__019 (A4_0697)

- 원 rationale: 질문: 도로시의 압박 속에 선택의 순간을 맞은 방주는 무엇을 버리고 어떤 선택을 하게 되는가 / 답: 동력원 한계와 도로시의 폭로 이후 방주 자체를 버릴 수밖에 없다고 판단하여 도로시를 선봉으로 둔 3차 지상 탈환전을 발표하기로 한다(main_46_18 L49-L63) / 근거: boom_the_ghost_27에서 도로시가 방주가 선택의 순간 무엇을 버릴지 본다고 한 결과가 main_46_18에서 도로시의 폭로를 사실로 만들어 방주를 버리고 지상 탈환전에 나서는 결정으로 이어진다.
- Neon record_whole:NOT_A_REVEAL — boom_the_ghost_27 L45~47: 도로시: 방주가 선택해야 할 순간이 올 것이고. / 도로시: 많은 것을 버릴 수밖에 없을 텐데. / 도로시: 그때, 과연 무엇을 가장 먼저 버리게 될까요?
- Neon record_whole:NOT_A_REVEAL — main_46_18 L49~49: 방주의 동력원은 사실상 방법이 없는 상태다. 그렇다면 방주를 버릴 수밖에 없다.
- Neon record_whole:NOT_A_REVEAL — main_46_18 L58~63: 도로시가 이야기한 것을 사실로 만든다. / 이 모든 일은 지상에 퀸이 내려왔기 때문이라고 발표한다. / 잇따라 발생한 방주에서의 사고를 모두 퀸 탓으로 돌려버린다. / 중앙 정부는 3차 지상 탈환전 준비를 위해 지금까지 이 일을 비밀로 했던 것이며 / 도로시의 폭로 이후 더 큰 사고 방지를 위해 발표하기로 했다고 한다. / 도로시의 말이 거짓말이 되면 안 되기에, 도로시를 선봉으로 둔다.

### C1__071__027 (A4_0704)

- 원 rationale: 질문: 신데렐라 모습으로 변형 설정된 이 물방울은 누가 왜 만든 것인가 / 답: 글러트니 내부에 머물던 리틀 머메이드(세이렌)가 외로워질 때마다 친구들을 닮은 물방울들을 제작한 것이다(unbreakable_sphere_05 L32-L34) / 근거: 신데렐라가 세이렌의 것으로 추정한 친구 형상 물방울의 제작 경위를 리틀 머메이드 본인이 직접 밝힌다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_35_12 L9~9: 다리가 사라지며 물방울은 다시 신데렐라의 모습으로 돌아왔다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_35_12 L11~12: 맥스웰: 생체 인식형인 것 같네. / 맥스웰: 조건 만족 시 변형하게끔 설정해 둔 것 같고.
- Neon record_whole:CLUE_TO_CLUE_ONLY — unbreakable_sphere_05 L32~34: 리틀 머메이드: [그래서 여기에 오랫동안 있자고 결심했을 때부터,] / 리틀 머메이드: [외로워질 때마다 여기서 물방울들을 만들기 시작했어.] / 리틀 머메이드: [귀엽고 사랑스러운, 친구들을 닮은 물방울들을.]

### C1__293__014 (A4_0707)

- 원 rationale: 질문: 기존에 알려진 방주 인근 헬레틱들 외에 누가 수정 구역에 수정을 풀어놓았는가 / 답: 방주 바깥에서 활동하던 포 비스트 소속 헬레틱 레비아탄과 베히모스가 땅굴과 가장 가까운 지역에 수정을 심어 두었다(main_32_08 L52-60) / 근거: 수정 구역에 수정을 심어 둔 주체가 미확인 헬레틱이었던 레비아탄·베히모스로 직접 드러난다.
- Neon record_whole:NOT_A_REVEAL — blabla_counters_021 L7~7: 일레그가 말한 누군가가 명확한 목적을 가지고 이곳에 풀어놨다고 한 거
- Neon record_whole:NOT_A_REVEAL — blabla_counters_021 L43~43: 바깥에서 활동하는 분들이 따로 있을지도 모르잖아요
- Neon record_whole:NOT_A_REVEAL — main_32_08 L52~54: 레비아탄: 내가 거기 잘 지키라고 했잖아! / 레비아탄: 땅굴이랑 가장 가까운 지역이 거기라고, 뭔 일이 나도 거기서 제일 먼저 일어날 거라고! / 레비아탄: 기껏 수정까지 심어뒀더니, 너 그거 얼마나 귀한 건지 모르지!?

### D1__134__009 (A4_0710)

- 원 rationale: 상태: 리틀 머메이드가 긴 외로움을 잊게 해준 미하라 일행을 소중한 친구라고 생각한다고 밝힌다 / 선후·근거: unbreakable_sphere_10에서 리틀 머메이드가 미하라를 친구로 지칭한 첫 진술이다
- Neon record_whole:SAME_STATE_SPLIT — unbreakable_sphere_10 L149~154: 리틀 머메이드: [언령을 써서라도 밖으로 보내줄 거야.] / 미하라: 그 힘을 쓰면서까지··· 내보내겠다고? / 리틀 머메이드: [응.] / 리틀 머메이드: [이 긴 외로움을 잊게 해준 너희를··· 친구라고 생각하니까.] / 리틀 머메이드: [난 내 소중한 친구들을 반드시 구하고 싶어.] / 리틀 머메이드: [그러니 이해해 줘.]

### DR1__014__037 (A4_0713)

- 원 rationale: 상태: 목단이 지휘관에게 사람 챙기는 일과 싸움을 잘한다며 시간당 싸게 해 줄 테니 일주일만 자신을 비서로 고용해 보라고 제안한다 / 선후·근거: moran_03에서 지휘관의 수락 없이 그친 고용 제안으로 다른 기록과 선후 근거가 없어 독립 기록으로 둔다

### DR1__012__034 (A4_0720)

- 원 rationale: 상태: 네온이 과거 공주님은 틱틱거리면서도 누구보다 자신이 건강해지고 행복하게 살길 바랐던 좋은 사람이었고 자신에게 건강한 눈을 주었다고 회고한다 / 선후·근거: 개인 에피소드에서 과거 일을 회고하며 연표 비교 없이 독립 기록으로 둔다
- Neon subject:EVIDENCE_NOT_SUPPORT — neon_visioneye_03 L22~23: 네온: 공주님은 저한테 그랬어요. / 네온: 틱틱거리면서도 누구보다 제가 건강해지고 행복하게 살길 바랬던 사람.
- Neon subject:EVIDENCE_NOT_SUPPORT — neon_visioneye_04 L96~96: 네온: 전 공주님께 건강한 눈을 받았으니,

### D1__138__025 (A4_0722)

- 원 rationale: 상태: 소라가 밀수를 하기 위해서가 아니라 아주 어렸을 때부터 하늘이 너무 좋아서 오버 더 호라이즌 스쿼드에 들어왔으며 스쿼드에 들어온 뒤 1~2년쯤 지나 밀수를 시작했다고 밝힌다 / 선후·근거: 과거 스쿼드 입대 동기와 경위를 회고하나 입대 시점을 특정할 수 없어 독립 기록으로 둔다
- Neon anchor:ANCHOR_INVALID — over_the_horizon_12 L104~107: 소라: 밀수를 말씀하시는 거죠? / 고개를 끄덕였다. / 소라: 꽤 오래됐어요★ / 소라: 음~★ 스쿼드에 들어오고 나서, 한 1~2년 정도 지났을 때쯤?

### DI2__002__029 (A4_0729)

- 원 rationale: 상태: 사쿠라가 자리를 비운 동안 목단이 통합 보스의 역할을 맡아 세 조직을 관리해 주었다고 말하자 로산나도 자신 역시 목단에게 진 빚이 있었음을 인정한다 / 선후·근거: 연표 번호가 없는 blabla_underworldqueen_006에서 그 이전 기간의 도움으로 진 빚을 언급하므로 독립 기록으로 둔다
- Neon claimants:WRONG_CLAIMANT — blabla_underworldqueen_006 L164~171:   [MSG SENDER="사쿠라"] /     그녀는 저희가 자리를 비운 동안 /   [MSG_END] /   [MSG SENDER="사쿠라"] /     통합 보스의 역할을 맡아주었습니다 /   [MSG_END] /   [MSG SENDER="사쿠라"] /     세 조직을 관리하며 고생이 많았겠지요
- Neon claimants:WRONG_CLAIMANT — blabla_underworldqueen_006 L179~180:   [MSG SENDER="로산나"] /     그럼 나도 이걸로 빚은 없는 거네^^

### D1__198__004 (A4_0730)

- 원 rationale: 상태: 그네가 높이 날아오르자 노을 져 붉게 물든 레드 후드의 고향인 탈환지 01이 한눈에 들어왔다고 서술되어 탈환지 01이 레드 후드의 고향임이 확인된다 / 선후·근거: 지문이 현재 눈앞의 탈환지 01을 레드 후드의 고향으로 서술하므로 현재 성립 상태로 둔 단일 장면 초기 기록이다

### C1__212__017 (A4_0733)

- 원 rationale: 질문: 동료들은 작성자가 글로 남겨 둔 설명서를 실제로 읽었는가 / 답: 동료들이 글로 써놓은 것을 읽지 않아 작성자가 음성 녹음으로 전달 방식을 바꾸었다(알관련전달사항_00 L3-L5) / 근거: '글로 써놓으니까 너희가 하도 안 읽어서'와 '나중에 진짜 물어볼 테니까'가 앞 문서의 열람 여부 질문과 불시 확인 예고를 직접 받아 답한다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — 충격다크매터란무엇인가_03 L6~8: 아니 근데 너희들 이거 읽기는 해? / 1111 <- 내가 불시에 숫자 물어보면 이거로 대답해. / 읽었는지 안 읽었는지 내가 확인해 볼 거야.
- Neon record_whole:CLUE_TO_CLUE_ONLY — 알관련전달사항_00 L3~4: 글로 써놓으니까 너희가 하도 안 읽어서 음성으로 남겨놓고 있어. / 그러니 꼭 들어. 나중에 진짜 물어볼 테니까, 알겠지?

### D1__122__006 (A4_0740)

- 원 rationale: 상태: 합이 잘 맞는다는 벨벳의 말에 밀크가 합동 전투 훈련 없이도 서로를 믿기 때문에 어디를 노릴지와 어떻게 서포트해야 할지가 전부 보인다고 말한다 / 선후·근거: 연표 592 coins_in_rush_25에서 두 사람의 상호 신뢰를 밝힌다
- Neon record_whole:SAME_STATE_SPLIT — coins_in_rush_12 L250~250: 밀크: 그래도 간만에 재밌었어. 형씨랑 의뢰하는 거.
- Neon record_whole:SAME_STATE_SPLIT — coins_in_rush_19 L50~50: 밀크: 안 그래? 우리 형씨, 착해빠졌잖아.
- Neon record_whole:SAME_STATE_SPLIT — coins_in_rush_25 L79~80: 밀크: 그럴 리가 있겠냐? 그냥 서로를 믿는 거지. / 밀크: 그러다 보면 전부 보여. 어디를 노릴지, 어떻게 서포트 해야할지.

### D1__083__027 (A4_0746)

- 원 rationale: 상태: 레드 후드가 페어리 테일 모델이 아닌 홍련을 릴리바이스가 갑자기 새 멤버로 데려왔다고 회고한다 / 선후·근거: 연표 없는 개인 에피소드 redhood_01(L48-L55)의 제3자 레드 후드 회고로 독립으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — redhood_01 L54~55: 레드 후드: 응. 릴리스가 데려왔는데, 오자마자 정말 장난 아니었어. / 레드 후드: 페어리 테일 모델도 아닌 데다가, 갑자기 뉴 멤버라고 데려와버렸으니···.

### D1__185__010 (A4_0747)

- 원 rationale: 상태: 오늘 그런 요리를 하려 나온 것이라는 크러스트의 말에 티아가 그런 일이라면 도와줄 수 있을 것 같다고 조력 의사를 밝힌다 / 선후·근거: true_flavor_06 현재 시점에 티아가 직접 밝히는 조력 의사다

### D1__038__022 (A4_0750)

- 원 rationale: 상태: 키츠네가 세이메이카이 당주가 사쿠라라고 확인해 준다 / 선후·근거: sakura_00의 선택지 갈래 안 대화이므로 합류 뒤 기록과 잇지 않고 독립 기록으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — sakura_00 L10~10: 넌 세이메이카이 당주의 친구지?
- Neon context_scope:WRONG_CONTEXT_SCOPE — sakura_00 L118~118: 사쿠라를 위한 일이니까 일단 해볼게
- Neon context_scope:WRONG_CONTEXT_SCOPE — sakura_00 L143~143: 사쿠라: 제아무리 제 통제 하에 있다 해도 세이메이카이는 뒷세계의 조직.

### DI2__004__030 (A4_0777)

- 원 rationale: 상태: 로산나가 지휘관과 자신은 이미 서로 볼 건 다 본 사이이며 함께 찍은 은밀한 사진도 여러 장 있는 사이라고 거듭 주장한다 / 선후·근거: rosanna_chicocean_00·blabla_rosanna_004·blabla_underworldqueen_007에서 현재의 내밀한 쌍방 관계를 되풀이하며 다른 이야기 사슬과의 직접 선후 근거가 없어 독립 기록으로 묶는다
- Neon record_whole:SAME_STATE_SPLIT — rosanna_chicocean_00 L61~61: 로산나: 볼 거 다 본 우리 사이에 부끄러워할 게 뭐가 있다고.
- Neon record_whole:SAME_STATE_SPLIT — rosanna_chicocean_00 L110~110: 로산나: 짧은 시간이지만, 미스터를 온전히 독점할 수 있을 테니까.
- Neon record_whole:SAME_STATE_SPLIT — blabla_rosanna_002 L176~176: 미스터가 마음에 들어 할 만한 모습으로
- Neon record_whole:SAME_STATE_SPLIT — blabla_rosanna_004 L37~37: 이미 서로 볼 건 다 봤지만

### C1__162__001 (A4_0778)

- 원 rationale: 질문: 나유타가 언급한 방주에 구멍이 난 사건은 무엇이며 도로시는 어떤 역할을 했는가 / 답: 방주에 구멍이 나고 헬레틱(니힐리스타)까지 침입했을 때 도로시가 개입해 헬레틱을 제압하는 등 사태 수습을 도왔다(main_24_14 L19-L20) / 근거: 도로시가 직접 방주에 구멍이 난 일과 침입한 헬레틱 처리에 관여했음을 밝힌다.

### D1__069__038 (A4_0786)

- 원 rationale: 상태: 민트가 아는 사람이 별로 없는 자신의 개인 연락처를 알고 있는 사람으로 프리카를 꼽는다 / 선후·근거: 연표 번호와 다른 이야기 대비 시점 단서가 없는 메신저 장면이라 단독으로 둔다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_mint_001 L28~28: 기껏해야 아니스, 프리카, 아비스타 정도?
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_mint_001 L31~31: 아 사장님도 알고 있긴 해요
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_mint_001 L40~40: 생각해 보니까 좀 많네요ㅎㅎ
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_mint_001 L109~109: 일방적으로 잔소리하고
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_mint_001 L112~112: 적당히 무시하고

### DI2__002__037 (A4_0787)

- 원 rationale: 상태: 마나가 예전에 슈엔에게 휘둘리는 것과 비밀, 연구에 인류의 미래가 달려 있다는 사명감에 짓눌려 전부 다 때려치우고 싶다는 생각에 슈엔을 무시하고 무작정 M.M.R.을 뛰쳐나온 적이 있다고 회고한다 / 선후·근거: mana_03에서 과거 일화를 돌아본 진술이며 시점 특정 근거가 없어 독립 기록으로 둔다

### D1__015__047 (A4_0794)

- 원 rationale: 상태: 은화가 기대에 부응해 보이겠다고 하며 "네가 내 기대에 부응해 준 것처럼."이라고 덧붙여, 지휘관이 이미 자신의 기대에 부응해 주었다고 평가한다. 지휘관→은화 방향에 대한 은화의 평가다 / 선후·근거: 연표가 없는 eunhwa_tactical_04 L251-252의 진술로, 지휘관이 기대에 부응한 일은 이미 지난 일이다. 그때를 원문이 특정하지 않아 anchor 없이 발화 이전까지만 두고 다른 기록과 사슬로 잇지 않는다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — eunhwa_tactical_04 L250~252: 은화: 마음껏 기대해라. / 은화: 그 기대에 부응해 보일 테니까. / 은화: 네가 내 기대에 부응해 준 것처럼.

### D1__134__027 (A4_0800)

- 원 rationale: 상태: 리틀 머메이드가 언령을 써서라도 유니를 포함한 일행을 밖으로 보내 반드시 구하고 싶다고 말한다 / 선후·근거: unbreakable_sphere_10에서 리틀 머메이드가 밝힌 구출 의지다
- Neon record_whole:SAME_STATE_SPLIT — unbreakable_sphere_10 L25~27: 리틀 머메이드: [···거짓말해서 미안해.] / 리틀 머메이드: [이곳이 랩쳐의 목구멍이라는 걸 알지 못하게 하는 게,] / 리틀 머메이드: [너희를 위한 일이라고 생각했어.]
- Neon record_whole:SAME_STATE_SPLIT — unbreakable_sphere_10 L151~153: 리틀 머메이드: [응.] / 리틀 머메이드: [이 긴 외로움을 잊게 해준 너희를··· 친구라고 생각하니까.] / 리틀 머메이드: [난 내 소중한 친구들을 반드시 구하고 싶어.]

### D1__153__016 (A4_0807)

- 원 rationale: 상태: 지엔이 이사회에게 아버지(엔메)는 악마이자 신 같은 존재라서 엔메가 별것 아니라 한 말을 믿고 방심했을 것이라고 말한다 / 선후·근거: 18장면에서 엔메의 평가를 맹신하는 이사회의 태도가 처음 언급된다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — project_matis_18 L45~47: 지엔: 아버지가 CEO였던 시절엔 꼼짝도 몬 하던 것들이, / 지엔: 니가 부임하고 나서 한창 설치고 다녔었잖아요? / 지엔: 니가 아버지처럼 강하게 그것들을 휘어잡지 못했으니까.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — project_matis_18 L56~59: 지엔: 그 엔메가 별 거 아니라 캤던 건데? / 지엔: 가들도 처음엔 방심했을 거예요. / 지엔: 네가 프로젝트를 성공할 거 같다고는 아무도 생각 안 했을 테니까. / 지엔: 가들한테 있어서, 아버지는 악마이자 신이거든.

### D1__192__006 (A4_0816)

- 원 rationale: 상태: 스카이·시엘로·소라가 수리한 승리의 날개 호를 부르는 별칭 '붕붕이'가 비행기는 붕붕하고 날기 때문에 붙은 것이라고 시엘로가 설명한다 / 선후·근거: ark_ranger_25 L32-L35와 L45-L50에서 승리의 날개 호를 붕붕이라 부르고 L56-L60에서 왜 붕붕이냐는 물음에 시엘로가 유래를 답한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — ark_ranger_25 L33~33: 소라: 승리의 날개 호, 완전 부활인거죠♥
- Neon record_whole:EVIDENCE_NOT_SUPPORT — ark_ranger_25 L45~45: 스카이: 붕붕이한테 나이 들었다고 하지 마세요!
- Neon record_whole:EVIDENCE_NOT_SUPPORT — ark_ranger_25 L60~60: 시엘로: 비행기는 붕붕하고 나니까요.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — ark_ranger_25 L109~109: 시엘로: 승객 여러분. 잠시 후 저희 승리의 날개 호는 헬레틱 애니힐리오와의 결전에 돌입합니다.

### DI2__006__041 (A4_0821)

- 원 rationale: 상태: 괴도 팬텀이 나서겠다고 하고 델타가 동참하자 미란다도 괴도 경찰 미란다도 간다며 정의 괴도단 일원으로서 동행을 자처한다 / 선후·근거: acpuhohoholdit_11에서 미란다가 스스로 괴도단 활동을 밝히며 연표 없는 다른 이야기 기록과 순서를 정할 수 없어 독립으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — phantom_thief_vs_detective_13 L135~135: 미란다: 저는 괴도 경찰 미란다입니다!
- Neon record_whole:SAME_STATE_SPLIT — phantom_thief_vs_detective_13 L146~147: 정의 괴도단: 이렇게 넷이 합쳐, 방주의 정의를 지키는 우리가 바로! / 정의 괴도단: 정의 괴도단이오!
- Neon record_whole:SAME_STATE_SPLIT — go_ninja_thief_00 L58~58: 팬텀: 그럼, 다섯이 된 정의 괴도단.
- Neon record_whole:SAME_STATE_SPLIT — acpuhohoholdit_11 L38~40: 델타: 그렇다면, 저도 함께하겠습니다! 닌닌! / 미란다: 괴도 경찰 미란다도 갑니다! / 팬텀: ···역시, 정의 괴도단. 의리를 잊지 않는군.

### D1__139__023 (A4_0822)

- 원 rationale: 상태: 솔져 E.G.가 솔져 F.A. 타입 니케인 팔콘을 '제 동료'라고 부른다 / 선후·근거: 앞 기록 D1__139__021에 이어 같은 이야기의 26장면에서 솔져 E.G.가 동료로 지칭한다
- Neon record_whole:SAME_STATE_SPLIT — absolute_26 L121~122: 솔져 E.G.: 저, 정말 죄송한데, 호, 혹시··· 지, 진짜 가, 가능하시다면···! / 솔져 E.G.: 제, 제 동료를 찾아주실 수 있으십니까?
- Neon record_whole:SAME_STATE_SPLIT — absolute_26 L131~133: 토브: 솔져 F.A. 타입의 니케 분 맞죠? / 토브: 혹시 곰돌이 모양의 키링을 갖고 계셨던 분 맞나요? / 솔져 E.G.: 마, 맞습니다!
- Neon record_whole:SAME_STATE_SPLIT — absolute_26 L139~139: 솔져 E.G.: 흑··· 팔콘···!

### D1__092__017 (A4_0837)

- 원 rationale: 상태: 센티가 단독으로 큰 의뢰를 맡기 전까지 항상 선배인 리타와 함께 일해 왔다고 협력 관계를 밝힌다 / 선후·근거: for_rest_02 발화 시점 이전까지 이어져 온 공동 작업 이력을 회고하며 시작 시점을 특정할 수 없어 standalone으로 둔다
- Neon bidirectional:BIDIRECTIONAL_WRONG — for_rest_02 L84~87: 리타: 이 정도로 큰 건을 센티, 네가 혼자 맡는 건 처음이었나. / 센티: 그렇슴다! / 센티: 지금까진 항상 선배와 함께 일을 해왔으니, / 센티: 솔직히 걱정 반 기대 반임다.
- Neon bidirectional:BIDIRECTIONAL_WRONG — for_rest_02 L92~92: 리타: 정말 나 없이도 괜찮겠느냐.

### DR1__010__001 (A4_0838)

- 원 rationale: 상태: 리틀 머메이드가 처음 소개에서 자신을 세이렌이라고 편하게 불러 달라고 청하고(wave_to_you_06 L107), 다음 장면에서 티아가 다시 소개하기 전에 이미 세이렌이라고 부르며(wave_to_you_09 L14) 앞선 요청을 받아들인 이름을 쓴다. 리틀 머메이드가 다시 세이렌이라 불러 달라고 하자(L19) 나가가 곧바로 그 이름으로 답한다(L20) / 선후·근거: wave_to_you(연표 853)에서 본인이 고른 호칭을 청하고 티아·나가가 각자 그 이름으로 불러 이 자리의 새 호칭이 받아들여진다. 첫 소개 때 티아·나가는 물거품에 반응했을 뿐이라 응답 시점은 각자 다르다. 두 표기의 대응만 말한 다른 메모와 달리 본인의 호칭 선택과 상대의 수락이 있어 보충 규칙 7절대로 기록한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — wave_to_you_06 L107~107: 리틀 머메이드: [나는 리틀 머메이드야, 편하게 세이렌이라고 불러줘.]
- Neon record_whole:EVIDENCE_NOT_SUPPORT — wave_to_you_09 L14~14: 티아: 저기, 세이렌?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — wave_to_you_09 L19~20: 리틀 머메이드: [나는 리틀 머메이드야. 세이렌이라고 불러줘.] / 나가: 정말 고마워, 세이렌.
- Neon target:WRONG_TARGET — wave_to_you_06 L107~107: 리틀 머메이드: [나는 리틀 머메이드야, 편하게 세이렌이라고 불러줘.]
- Neon target:WRONG_TARGET — wave_to_you_09 L19~20: 리틀 머메이드: [나는 리틀 머메이드야. 세이렌이라고 불러줘.] / 나가: 정말 고마워, 세이렌.

### D1__099__059 (A4_0842)

- 원 rationale: 상태: 늘 건강하길 바란다고 말해 주고 비타민과 근육 진통제를 챙겨 응원해 주는 메어리에게 지휘관이 거듭 고마움을 표한다 / 선후·근거: 두 이야기에서 메어리의 배려에 대한 지휘관의 감사 표현이 되풀이되며 다른 사슬과의 선후 근거가 없어 한 기록으로 묶는다
- Neon record_whole:SAME_STATE_SPLIT — bluewater_wisland_11 L85~88: 네온: 그리고 추가로, 생명의 은인이잖아요. / 네온: 그렇죠, 스승님? / [CHOICE_START] /   [OPTION TEXT="그건 분명하지. 앞으로도 신세질 거고."]
- Neon record_whole:SAME_STATE_SPLIT — bluewater_wisland_23 L117~117:   [OPTION TEXT="그렇게 말해줘서 고마워, 메어리."]
- Neon record_whole:SAME_STATE_SPLIT — golden_coin_rush_30 L52~52:   [OPTION TEXT="고마워, 안전하게 최선을 다 할게."]

### DR1__008__017 (A4_0849)

- 원 rationale: 상태: 길로틴이 자신의 말투에 메이든이 질색하며 도망갔다고 잉그리드에게 말한다 / 선후·근거: 회상 속 과거 일을 길로틴이 전한 진술이며 다른 기록과 선후로 잇지 않아 standalone으로 둔다
- Neon temporal_anchor:ANCHOR_INVALID — ice_dragon_saga_21 L86~86: 메이든의 눈앞에 길로틴의 기억이 펼쳐졌다.
- Neon temporal_anchor:ANCHOR_INVALID — ice_dragon_saga_23 L50~53: 잉그리드: 그래. 메이든은 좀 어떤가? / 길로틴: 그··· 잉그리드여, 궁금한 게 있는데 말이다. / 길로틴: 내 말투가 이상한가? / 길로틴: 메이든이 질색하며 도망가던데···.
- Neon temporal_anchor:ANCHOR_INVALID — ice_dragon_saga_23 L141~141: 눈앞에 펼쳐졌던 기억이 점차 흐려지고.
- Neon anchor:ANCHOR_INVALID — ice_dragon_saga_21 L86~86: 메이든의 눈앞에 길로틴의 기억이 펼쳐졌다.
- Neon anchor:ANCHOR_INVALID — ice_dragon_saga_23 L141~141: 눈앞에 펼쳐졌던 기억이 점차 흐려지고.

### D1__137__057 (A4_0862)

- 원 rationale: 상태: 콤이 아트에게 과거 헤르민과 함께 벙커에서 지냈다고 말해 준다 / 선후·근거: 제3자인 콤이 전하는 과거 동거 관계이며 성립 시점을 특정할 수 없어 독립 과거 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — memories_teller_29 L19~21: 콤: 나는 콤이다. 우린 벙커에서 함께 지냈다. / 콤: 헤르민과 함께 벙커에서 지냈다. / 콤: 아트. 나를 기억하나?

### C1__162__003 (A4_0880)

- 원 rationale: 질문: 상공의 퀸 관측을 가로막고 있는 120km 규모의 액체 금속 추정 물질은 무엇이며 어떤 역할을 하고 있었는가 / 답: 퀸을 따라다니며 시야를 가려 지상으로 내려오지 못하게 막고 있던 액체 금속 장막이었으며, 인자 살해자가 에덴의 창으로 이를 걷어냈다(goddess_fall_01 L81-L85) / 근거: 나유타가 에덴에서 요한과 나누었던 상공의 액체 금속 관측 차단 현상을 직접 받아 장막의 역할과 소멸 경위를 설명한다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — eden_spear_06 L59~61: 나유타: 대체 무엇이란 말이오. 그건. / 요한: 알 수 없다. / 요한: 액체 금속의 일종이라고만 짐작할 뿐이다. 120km에 걸쳐 퍼져있는 액체 금속.
- Neon record_whole:CLUE_TO_CLUE_ONLY — goddess_fall_01 L81~82: 나유타: 퀸의 앞을 가리고 있던 액체 금속으로 추정되는 장막 때문이었소. / 나유타: 이 액체 금속은 어떠한 이유에서인지 퀸을 따라다니며 그 시야를 가리고 있었고

### D1__141__052 (A4_0884)

- 원 rationale: 상태: 마리안이 라푼젤을 포함한 이들의 이름을 부르며 자신을 지켜달라고 요청한다 / 선후·근거: 공식 연표 320인 second_affection_15에서 보호를 바라는 마음을 밝힌다
- Neon record_whole:SAME_STATE_SPLIT — second_affection_15 L65~71: 마리안: 지휘관. 라피. 아니스. 네온. / 마리안: 스노우 화이트. 홍련. 라푼젤. / 마리안: 그리고··· 크라운. 차임. / 마리안: 저를 지켜주세요. / 마리안: 저도 그렇게 할게요. / 마리안: 제가 반드시 지켜줄게요. / 마리안: 모두.

### DR1__008__033 (A4_0891)

- 원 rationale: 상태: 메이든이 한정판 코스튬을 사는 데 길로틴이 익스터너의 공금 사용을 허락해 주었다고 전한다 / 선후·근거: 메신저 대화 이전에 있었던 허락을 회고하며 성립 시점 특정 근거가 없어 standalone으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_external_004 L81~81: 이번에 한정판으로 나온 코스튭을 사는데
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_external_004 L84~84: 익스터너의 공금 사용을 허락해 줘서요

### D1__116__042 (A4_0898)

- 원 rationale: 상태: 공연 영상을 보던 클레이가 과거 무대에서 자신이 실수하자 베이가 순간적으로 커버해 주었다고 설명한다 / 선후·근거: 04장면에서 영상 속 과거 공연 당시 일을 말한 진술로 성립 장면을 특정할 수 없어 독립 기록으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — clay_04 L103~105: 클레이: 이 부분에서는 제가 실수를 하는데엣, / 클레이: 베이가 순간적으로 커버해주는 장면이에요옷~! / 클레이: 헷헷! 베이 진짜 멋있지 않나요옷?

### C1__028__018 (A4_0903)

- 원 rationale: 질문: 도로시와 방주가 충돌하는 순간에 라피는 도로시의 앞을 막아설지 함께할지 어떤 선택을 하게 되는가 / 답: 처음에는 도로시의 양손을 잡아 막아섰으나 결국 손을 놓고 친구로서 같이 죽이고 같이 짊어지겠다며 도로시와 함께하기를 선택한다(main_46_14 L153-L158) / 근거: boom_the_ghost_27에서 도로시가 라피에게 예고한 양자택일 구도가 main_46_14에서 도반의 병력과 대치한 두 사람 사이에 직접 재현된다.
- Neon record_whole:NOT_A_REVEAL — boom_the_ghost_27 L45~47: 도로시: 방주가 선택해야 할 순간이 올 것이고. / 도로시: 많은 것을 버릴 수밖에 없을 텐데. / 도로시: 그때, 과연 무엇을 가장 먼저 버리게 될까요?
- Neon record_whole:NOT_A_REVEAL — main_46_14 L36~41: 라피: 관둬. 너 방주 빼앗는다며. / 라피: 그렇게 되면 아무것도 안 돼. / 라피: 지금까지 네가 준비해 오던 모든 게 무의미해질 거야. / 도로시: 제가 준비해 오던 거요? / 도로시: ···다 망가졌어요. / 도로시: 아무것도 안 남았거든요.
- Neon record_whole:NOT_A_REVEAL — main_46_14 L143~147: 도로시: 저딴 게 감히 피나를···! 내 가장 소중한 날개를···! / 도로시: 모독하고 있다고요! / 도로시: 잘 알지도 못하는 주제에···! 나를 자극하려고! 제 추억을! / 도로시: 가장 소중한 기억을! / 라피: 알고 있잖아! 자극하려고 저런다는 거! 말려들지 마!

### DR1__011__012 (A4_0904)

- 원 rationale: 상태: 리틀 머메이드가 아주 예전에 에이브(그레이브)가 물거품을 제어하는 방법도 배울 겸 물거품으로 만든 보드게임을 갖고 놀아보라고 알려줬다고 회상한다 / 선후·근거: 아주 예전의 일을 말한 회고 진술로 성립 시점을 특정할 수 없어 독립 기록으로 둔다

### D1__134__026 (A4_0909)

- 원 rationale: 상태: 리틀 머메이드가 긴 외로움을 잊게 해준 유니와 미하라 일행을 소중한 친구라고 생각한다고 밝힌다 / 선후·근거: unbreakable_sphere_10에서 리틀 머메이드가 일행을 친구로 지칭한 첫 진술이다
- Neon record_whole:SAME_STATE_SPLIT — unbreakable_sphere_10 L25~27: 리틀 머메이드: [···거짓말해서 미안해.] / 리틀 머메이드: [이곳이 랩쳐의 목구멍이라는 걸 알지 못하게 하는 게,] / 리틀 머메이드: [너희를 위한 일이라고 생각했어.]
- Neon record_whole:SAME_STATE_SPLIT — unbreakable_sphere_10 L151~153: 리틀 머메이드: [응.] / 리틀 머메이드: [이 긴 외로움을 잊게 해준 너희를··· 친구라고 생각하니까.] / 리틀 머메이드: [난 내 소중한 친구들을 반드시 구하고 싶어.]

### D1__133__045 (A4_0910)

- 원 rationale: 상태: 언제부터 그렇게 친해졌느냐는 물음에 크러스트가 진심으로 요리하는 사람들은 잘 맞을 수밖에 없다며 에이드와 친해졌음을 밝힌다 / 선후·근거: 연표 번호가 없는 blabla_trueflavor_004의 진술로 true_flavor_09와의 선후를 이 장면 원문만으로 단정하지 않고 이 대화의 첫 진술로 둔다

### D1__100__045 (A4_0912)

- 원 rationale: 상태: 해적이 아니라며 오디션에 빠지려는 지휘관에게 마스트가 선장 양반도 해적이라며 같은 해적 동료라고 주장한다 / 선후·근거: mast_00에서 지휘관을 해적 동료로 지목하는 주장이 처음 나온다
- Neon bidirectional:BIDIRECTIONAL_WRONG — mast_00 L146~152: 마스트: 선장 양반도 이참에 나랑 같이 좀 갑시다. / [CHOICE_START] /   [OPTION TEXT="난 해적이 아니니까 참여하지 않아도 괜찮지 않을까."] /   [OPTION_END] / [CHOICE_END] / 마스트: 무슨 그런 섭한 말을! / 마스트: 선장 양반도 해적 아니요!

### D1__104__042 (A4_0913)

- 원 rationale: 상태: 지휘관이 루셰의 전속 디자이너가 되겠다는 아인을 응원하겠다고 말하고 최고의 칭찬을 건넨 아인에게 고마워한다 / 선후·근거: 두 장면에서 지휘관이 아인에게 일관된 호의와 응원을 표하여 한 기록으로 묶는다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_juveniledays_002 L84~92:   [MSG SENDER="아인"] /     이거 ㄹㅇ 제 기준 최고의 칭찬이니까 /   [MSG_END] /   [MSG SENDER="아인"] /     영광인 줄 아시고요 /   [MSG_END] /   [MSG SENDER="지휘관" IS_SENDER="true"] /     ㅋㅋㅋㅋㅋㅋ고마워 /   [MSG_END]

### D1__037__022 (A4_0916)

- 원 rationale: 상태: 블랑이 코인 러시 등에서 언니 누아르와 함께 폴댄스 공연과 연습을 진행하고 동작을 성공하지 못하면 누아르에게 부탁하려 했으며 두 사람의 이름이 함께 들어간 새 공연을 준비한다고 말한다 / 선후·근거: 여러 이야기와 메신저에서 블랑이 두 사람의 공연 파트너·협력 관계를 변화 없이 진술하므로 한 기록으로 묶고 독립 기록으로 둔다
- Neon bidirectional:BIDIRECTIONAL_WRONG — neverland_04 L150~150: 블랑: 이번 크리스마스 공연에서 사용할 중요한 부품이 망가지는 바람에 저와 언니의 공연이 취소됐어요!
- Neon bidirectional:BIDIRECTIONAL_WRONG — trendy_bar_04 L150~151: 블랑: ···만약 방금 성공 못 했으면. / 블랑: 동작을 수정하거나 누아르 언니에게 부탁하려했어요.
- Neon subject:DIRECTION_REVERSED — trendy_bar_04 L150~151: 블랑: ···만약 방금 성공 못 했으면. / 블랑: 동작을 수정하거나 누아르 언니에게 부탁하려했어요.
- Neon target:DIRECTION_REVERSED — trendy_bar_04 L150~151: 블랑: ···만약 방금 성공 못 했으면. / 블랑: 동작을 수정하거나 누아르 언니에게 부탁하려했어요.

### D1__123__028 (A4_0917)

- 원 rationale: 상태: 티아는 아인이 티아 선배라 부르며 대하는 선배다 / 선후·근거: juvenile_days_09와 out_of_uniform_01에서 아인이 티아 선배라 부르고 티아가 응대하는 선후배 관계가 거듭 확인된다
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — juvenile_days_09 L66~69: 아인: 티아 선배. / 아인: 단것만 먹는 해맑고 바보 같은 선배라고 생각했는데. / 아인: 아니었군요!! / 티아: 으응···?
- Neon epistemic_status:CLAIM_AS_ESTABLISHED — out_of_uniform_01 L67~70: 티아: 누가 내 이름을 불렀던 것 같은 데에? / 아인: 어?! / 아인: 이 목소리는, 티아 선배?! / 아인: 대박 진짜 오신 거예요?

### D1__141__059 (A4_0920)

- 원 rationale: 상태: 마리안이 홍련을 포함한 이들의 이름을 부르며 자신을 지켜달라고 요청한다 / 선후·근거: 공식 연표 320인 second_affection_15에서 보호를 바라는 마음을 밝힌다
- Neon record_whole:SAME_STATE_SPLIT — second_affection_15 L65~71: 마리안: 지휘관. 라피. 아니스. 네온. / 마리안: 스노우 화이트. 홍련. 라푼젤. / 마리안: 그리고··· 크라운. 차임. / 마리안: 저를 지켜주세요. / 마리안: 저도 그렇게 할게요. / 마리안: 제가 반드시 지켜줄게요. / 마리안: 모두.

### D1__148__028 (A4_0931)

- 원 rationale: 상태: T.T. STAR가 신장개업한 미트 미트를 찾아온 손님들에게 인사하고 사장이 준 기회에 따라 노래와 춤 공연을 한다. star_anis_16에서 한 팬이 미트 미트에서부터 지켜봐 왔다고 자신을 소개하며 이 공연 활동을 되짚는다 / 선후·근거: star_anis_03에서 미트 미트 공연 활동이 시작되며, star_anis_16의 팬 소개는 같은 활동을 되짚는 말이라 이 기록에 함께 둔다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — star_anis_16 L20~21: 가장 앞에 서 있던 사람이 다가온다. / 미트 미트에서부터 지켜봐 왔던 팬이라고 자기를 소개한다.

### D1__209__017 (A4_0946)

- 원 rationale: 상태: 레드 후드가 스노우 화이트의 소총 개조를 돕겠다며 부품을 반대 방향으로 끼워 튕겨 나가게 하는 등 끼어든 일로 지휘관·릴리스·스노우 화이트에게 '참견쟁이'라는 별명으로 불린다 / 선후·근거: red_ash_lost_11에서 별명 사용과 그 유래가 지문과 대화로 확인된다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — red_ash_lost_11 L10~10: 지휘관: 참견쟁이. 또 술 마시고 깜빡했구만, 이거.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — red_ash_lost_11 L13~15: 레드 후드: 그나저나 그 참견쟁이는 뭐야, 대체. / 레드 후드: 릴리스도 종종 날 그렇게 부르던데. / 레드 후드: 나도 모르게 붙여진 내 새로운 별명이야? 엉?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — red_ash_lost_11 L64~64: 스노우 화이트: 저리 가요, 이 참견쟁이!

### D1__125__023 (A4_0948)

- 원 rationale: 상태: 마나가 퀀시는 처음엔 단순한 죄목이었으나 반복된 탈옥으로 형량이 늘어나 갱생관에 들어온 흉악범이며 어디에 있든 매번 새로운 루트로 탈출을 시도한다고 설명한다 / 선후·근거: quency_00에서 마나가 처음 설명한 퀀시의 갱생관 수감 상태다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — quency_00 L5~5: 어쩌다 갱생관에 들어오게 된 거야?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — quency_00 L8~9: 마나: 처음엔 단순한 죄목이었습니다. / 마나: 하지만 반복된 탈옥으로 인해 형량이 늘어났죠.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — quency_00 L14~15: 마나: 네. 어디에 있든 매번 탈출을 시도하기 때문입니다. / 마나: 항상 새로운 루트로. 아무도 모르게.

### D1__205__027 (A4_0967)

- 원 rationale: 상태: 신이 어색해지는 것이 싫다며 이것을 주겠다고 말하고, 꾸준히 말만 나누면 다 같이 사이 좋아지는 데 오래 걸리지 않을 것이라 호의를 밝힌다 / 선후·근거: sin_04에서 신이 라피를 포함한 일행에게 말한다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — sin_04 L176~178: 신은 깔끔하게 포장된 퍼펙트 바를 내밀었다. / 신: ※※자▣, 이※거 줄게. / 신: □▣※나, 새 친구드□□랑 어색□▣※지□는 건 싫으니까···.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — sin_04 L187~190: 신: □▣□※※결국 말이 통한다는 게 ▣□중요▣한 거 아니겠어? / 신: ▣▣□※꾸□□준히 말만 나누면, 다 같이 사이 좋아지는□데 그렇게 오래 안 걸리※※□▣걸. / 신: ※▣▣□정말이야. 내기해도 좋▣※아. / 신: ▣※※※여기 있는 교관이 산□□증인□이□라니까~~!!

### D1__013__033 (A4_0968)

- 원 rationale: 상태: 과거 슈엔이 에테르에게 지휘관이 좀 귀찮은 인물이라는 취지로 이야기한 바 있다고 에테르가 전한다 / 선후·근거: 슈엔이 말한 성립 시점을 특정할 수 없고 연표도 없는 에피소드 회고이므로 anchor 없이 standalone으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — ether_02 L231~232: 에테르: 슈엔이 얘기한 대로였네. / 에테르: 좀 귀찮구나? 너.

### D1__141__038 (A4_0969)

- 원 rationale: 상태: T.A.L.O.S.가 마리안의 직설적인 애정 표현을 처음 들어봤으며 좋았다고 밝힌다 / 선후·근거: goddess_fall_05 회상 장면 이전에 애정 표현을 들었을 때의 감상을 말하며 해당 장면은 원문에 따로 없다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — goddess_fall_05 L43~46: 차임: 그러고 보니 저랑 탈로스한테도 어제 사랑한다고···. / T.A.L.O.S.: 그와 같은 직설적인 애정 표현은 처음 들어봤습니다. 좋았습니다. / 차임: 좋았냐? 응? / T.A.L.O.S.: 사랑합니다, 킬로.

### D1__062__025 (A4_0977)

- 원 rationale: 상태: 라플라스가 드레이크에게 질 수 없으며 부끄러운 동료가 되고 싶지 않다며 동료 관계를 밝히고 특훈에 나선다 / 선후·근거: 연표 번호와 선후 단서가 없는 drake_04 L59-L60에서 라플라스가 쌍방 동료 관계를 진술하므로 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — drake_04 L46~47: 라플라스: 드레이크! 비겁한 테러리스트의 공격을 단신으로 막아냈다고 들었다! / 라플라스: 대단해! 역시 넌 내가 인정한 히어로다!
- Neon record_whole:SAME_STATE_SPLIT — drake_04 L59~60: 라플라스: 나도 질 수 없다! / 라플라스: 너에게 부끄러운 동료가 되고 싶지 않으니, 지금부터 당장 특훈이다!

### D1__054__013 (A4_0978)

- 원 rationale: 상태: 관짝이가 과거 베히모스가 아나키오르라고 불렀을 때 신데렐라를 깨우는 것을 포기하지 않아 다행이라고 회상한다 / 선후·근거: 연표 번호가 없는 서브퀘스트에서 과거 시점을 회고하므로 사슬 밖 독립 기록으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — 관짝이_00 L341~341: 그때 베히모스가 아나키오르라고 불렀을 때
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — 관짝이_00 L344~344: 신데렐라를 깨우는 걸 포기했다면

### DR1__022__050 (A4_0986)

- 원 rationale: 상태: 리스가 과거 특별할 것 없어도 계속 열심히 해 해내는 아니스의 모습에서 엄청난 위로를 받았다고 고백한다 / 선후·근거: star_anis_10에서 리스가 과거 아니스로부터 위로를 받은 일(아니스→리스)을 회고한 부분으로 자신의 팬심·준비 진술과 방향이 달라 나누어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — star_anis_09 L11~11: 리스: 이, 이날만 기다렸거든요.
- Neon record_whole:SAME_STATE_SPLIT — star_anis_10 L169~172: 리스: 그런데 아니스는 계속 열심히 했어. / 리스: 뭐 하나 특별할 것도 없었는데, 계속 열심히 하더라. / 리스: 그러다가 갑자기 쨘~ 하고 되게 그럴듯하게 해냈어. / 리스: 그게 나한테 엄청 위로가 됐어.
- Neon record_whole:SAME_STATE_SPLIT — star_anis_10 L179~180: 리스: 그때부터 아니스를 계속 봤고, 닮으려고 노력했어. / 리스: 팬이 됐어.

### D1__117__030 (A4_0987)

- 원 rationale: 상태: 클레이가 지휘관과 자신이 함께 준비한 것들이 있다고 회고한다 / 선후·근거: 메신저 대화 이전에 함께 준비한 일을 말하며 성립 시점을 특정할 수 없어 독립으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — blabla_claymore_001 L49~49: 저랑 코치님이 밀크가 일하고 있는 카페로
- Neon record_whole:SAME_STATE_SPLIT — blabla_claymore_001 L52~52: 찾아가기로 했죠옷
- Neon record_whole:SAME_STATE_SPLIT — blabla_claymore_001 L64~64: 코치님이랑 저랑 준비한 것들 있잖아요옷~ㅎㅎ
- Neon record_whole:SAME_STATE_SPLIT — blabla_claymore_001 L73~73: 그럼 서로 체크하기가 쉽잖아요옷?

### D1__135__053 (A4_0988)

- 원 rationale: 상태: X가 패배자가 바치는 공물 같은 선물이라며 K의 처분 권한을 죽이든 기억을 지우든 노예로 삼든 모른 척하든 전부 지휘관의 선택에 맡긴다 / 선후·근거: 12장면 끝에서 권한자인 X가 K의 처분권을 지휘관에게 위임하고 통화를 마친다
- Neon epistemic_status:DECLARATION_AS_ESTABLISHED — lord_for_justice_12 L203~206: X: K의 처분을 자네에게 맡기겠네. / X: 죽이든, 기억을 지우든, 노예로 삼든, 모른 척하든. / X: 전부, 자네의 [선택]일세. / 뚜- 뚜- 뚜-

### D1__123__038 (A4_0989)

- 원 rationale: 상태: 프리바티가 자신과 율하·애드미를 저희 스쿼드로 함께 묶어 같은 스쿼드 동료임을 밝힌다 / 선후·근거: colorless_03에서 프리바티가 직접 말한 동료 관계다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — colorless_03 L78~78: 프리바티: 율하한텐··· 중앙 정부 측에서 저희 스쿼드에게 임시 교사직을 부탁했다는 것만 전해 들었는데···.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — colorless_03 L83~84: 프리바티: 네. 그래서 율하랑 애드미가 절 추천했거든요. / 프리바티: 임시 교사 역할엔 제가 제일 잘 어울릴 거라고 말이죠!

### D1__205__028 (A4_0991)

- 원 rationale: 상태: 신이 라피를 포함한 일행에게 깔끔하게 포장된 퍼펙트 바를 내밀며 친근하게 다가간다 / 선후·근거: 앞 기록 D1__205__027의 호의 발언과 함께 sin_04 지문에서 퍼펙트 바를 내민 행동이 확인된다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — sin_04 L159~162: 네온: ··· ···. / 라피: ··· ···. / 아니스: ··· ···. / 신: ··· ···.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — sin_04 L176~176: 신은 깔끔하게 포장된 퍼펙트 바를 내밀었다.

### D1__136__007 (A4_0994)

- 원 rationale: 상태: 아르카나가 금서고 안에서는 전부 기억하고 있을 테니 작전 이야기를 장본인에게 직접 들어 기록하도록 한 번씩 협업하자고 제안한다 / 선후·근거: 정사 맥락에서 아르카나가 쌍방 협업을 처음 제안하는 대사다
- Neon bidirectional:BIDIRECTIONAL_WRONG — arcane_archive_13 L89~90: 아르카나가 새끼손가락을 내밀었다. / 아르카나: 한 번씩, 저랑 협업해요.
- Neon bidirectional:BIDIRECTIONAL_WRONG — arcane_archive_13 L92~92:   [OPTION TEXT="협업?"]

### D1__062__005 (A4_1025)

- 원 rationale: 상태: 맥스웰이 드레이크와 라플라스를 "우리 스쿼드 바보들"이라 부르며 같은 스쿼드 동료로 지칭하고, 곧 나타난 두 사람을 두고 "바보들도 제 말 하면 온다더니"라고 말한다 / 선후·근거: 연표 번호와 선후 단서가 없는 generator_05 L36-L41에서 확인되므로 독립 기록으로 둔다. 동료 지칭은 3.3절대로 쌍방이며 맥스웰의 주장이다. 두 사람을 바보라 부르는 평가는 맥스웰 한 사람의 것이며 이 기록은 동료 지칭만 담는다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — generator_05 L37~37: 맥스웰: 우리 스쿼드 바보들한테서는 절대 볼 수 없는 표정이니까.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — generator_05 L41~41: 맥스웰: 바보들도 제 말 하면 온다더니···.

### C1__198__007 (A4_1026)

- 원 rationale: 질문: 왕국을 향해 랩쳐가 다가오는 것이 정말 성벽의 차폐력이 약해지고 있기 때문인가 / 답: 성벽의 신호 차폐력은 낮아지지 않았으며 이전의 소수 접근도 차폐력 저하 때문이 아니다(last_kingdom_09 L56-L59) / 근거: 같은 크라운 왕국 성벽의 차폐력이 낮아졌는지 킬로의 요청으로 탈로스가 직접 점검하여 신호 차폐력이 낮아지지 않았다고 밝힌다.

### D1__100__031 (A4_1028)

- 원 rationale: 상태: 헬름이 앵커를 자신의 동료이자 이지스 스쿼드 멤버로서 그 누가 와도 대체할 수 없는 동료라고 부른다 / 선후·근거: anchor_00과 blabla_aegis_002에서 헬름이 같은 쌍방 동료 인식을 일관되게 밝히며 다른 기록과 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — blabla_aegis_002 L46~46: 그렇게 되기 전에 내가 반대할 거야
- Neon record_whole:SAME_STATE_SPLIT — blabla_aegis_002 L55~55: 그 누가 와도 대체할 수 없는 동료니까
- Neon record_whole:SAME_STATE_SPLIT — anchor_00 L122~122: 헬름: 그럼··· 내 동료를 잘 부탁해.

### D1__148__051 (A4_1031)

- 원 rationale: 상태: 한슨이 힘과 권력에 깔아뭉개지는 역할을 해내던 자신과 미세스 미스가 머스탱의 곁을 떠나버렸다고 말한다 / 선후·근거: star_anis_10에서 한슨이 과거 결별을 언급하며 이탈 시점은 특정되지 않아 독립으로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — star_anis_10 L70~72: 한슨: 당신의 감정을 받아줄 쓰레기통이 필요하고, 당신의 심심함을 달래주기 위한 장난감이 필요합니다. / 한슨: 그 엿같은 성격을 다 받아주면서, 적당히 반항도 하는 사람이 필요하단 얘깁니다. / 한슨: 그리고 그걸, 힘과 권력으로 깔아뭉개는 게 인생 사는 낙이지 않습니까.
- Neon relation_type:WRONG_RELATION_TYPE — star_anis_10 L73~74: 한슨: 미세스 미스와 제가 그 역할을 아주 잘 해냈죠. / 한슨: 그런데 다들 떠나버려서, 어쩔 줄 모르는 거 아닙니까.

### C1__073__008 (A4_1038)

- 원 rationale: 질문: 아니스가 과거 아이돌 그룹 T.T.STAR에서 나올 때 있었다는 트러블은 무엇인가 / 답: 아니스가 안 좋은 사건에 휘말렸을 때 한 팬이 음성 합성으로 가짜 해명 영상을 올렸고, 이를 몰랐던 아니스가 다른 내용의 해명을 하면서 거짓말쟁이로 몰려 여론의 집중 공격을 받고 무대를 떠나게 되었다(main_39_18 L86-L103) / 근거: 아비스타가 아니스의 과거 T.T.STAR 활동 중단 경위를 설명하고 아니스가 그 사건의 당사자로 직접 반응한다.
- Neon record_whole:NOT_A_REVEAL — main_36_04 L55~59: 아니스: 그··· 그룹에서 나올 때··· 음···. / 네온: ··· ···. / 네온: 개판치고 나왔군요. / 아니스: 개판이라니 야! 개판까지는 아니야! / 아니스: 그 좀··· 작은 트러블이 있었어. 응. 아주 작은.
- Neon record_whole:NOT_A_REVEAL — main_39_18 L94~96: 아비스타: 직접 하지도 않은 말을 지어내, 친구가 자신 있었던 음성 합성으로 해명 영상을 만들었죠. / 아비스타: 결과는. / 아니스: ···그 영상을 본 적 없던 아이돌이, 영상이랑은 다른 내용의 해명을 했지.
- Neon record_whole:NOT_A_REVEAL — star_anis_20 L21~23: 그 이후, 아이돌 카페는 또다시 불타기 시작했다. / 이전에 올린 해명 영상과 너무 다른 내용의 해명문이라는 것이 그 이유였다. / 말이 바뀌었다, 가만히 생각해 보니 생각이 바뀐 거냐, 거짓말쟁이다 등등의 비난 글이 쇄도했다.
- Neon record_whole:NOT_A_REVEAL — star_anis_23 L27~29: 여자 아나운서: 복귀는 힘들 거예요. 아니스의 폭력 사태는 정상 참작되어 실형은 받지 않겠지만. / 여자 아나운서: 아이돌로서의 생명은 끝났죠. / 여자 아나운서: T.T. STAR도 자연스럽게 해체될 테고요.

### DR1__001__109 (A4_1045)

- 원 rationale: 상태: 마리안이 지휘관이 아니었다면 별이 얼마나 밝고 달이 얼마나 예쁜지 평생 몰랐을 것이라며, 하고 싶다고 생각만 했던 일을 하나씩 이뤄준 지휘관 덕분에 지금 행복하고 자신도 지휘관이 원하는 일을 이뤄드리고 싶다고 말한다 / 선후·근거: 연표 번호 없는 marian_queen_03 안에서 이어지는 감사와 보답 의지라 독립으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — marian_queen_00 L170~174: 마리안: 지금 이 순간이 너무 행복해서요. / 마리안: 해보고 싶은 걸 서로 이야기해 주고, / 마리안: 서로 투닥거리기도 하고···. / 마리안: 이렇게 한 번 행복을 느껴보고 나니까, / 마리안: 점점 이 행복을 잃게 되지 않을까 불안한 마음이 커져요···.
- Neon record_whole:SAME_STATE_SPLIT — marian_queen_03 L114~116: 마리안: ···지휘관. / 마리안: 하고 싶다고 생각만 했던 걸 이렇게 하나씩 이뤄주셔서, / 마리안: 저 지금 행복해요.

### DR1__023__023 (A4_1055)

- 원 rationale: 상태: 표적판이 나오는 곳에 서서 죽기 위해 태어났다며 말을 더듬고 잘했냐고 반복해 묻는 마리아-n에게 닥터 마리아가 나오라고 지시한 뒤 안 되겠다며 처분 결정을 내린다 / 선후·근거: 수집형 필드 대화 marian_dialog_02의 장면으로 다른 기록과 선후 근거가 없어 독립 기록으로 둔다

### D1__090__001 (A4_1058)

- 원 rationale: 상태: 시그널이 지휘관에게 이번에 함께 하기로 했다며 협력 관계를 밝히고 인사한다 / 선후·근거: blabla_signal_001 원문 대사로 확인되며 다른 기록과의 작중 선후 근거가 없어 독립 기록으로 둔다
- Neon claimants:WRONG_CLAIMANT — blabla_signal_001 L143~144:   [MSG SENDER="지휘관" IS_SENDER="true"] /     잘 부탁해
- Neon claimants:WRONG_CLAIMANT — blabla_signal_001 L146~147:   [MSG SENDER="시그널"] /     저도 잘 부탁드릴게요!

### D1__137__055 (A4_1078)

- 원 rationale: 상태: 중년 헤르민과 벙커의 아이(아트)가 서로를 아빠와 딸로 부르며 책을 읽어 주려 하거나 자장가를 불러 주는 등 부녀로 함께 생활한다 / 선후·근거: 회상 장면의 상호 호칭과 양육 행동으로 성립이 확인되나 성립 시점이 특정되지 않아 독립 기록으로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — memories_teller_21 L24~24: 벙커의 아이: 진짜요? 우와. 아빠들이랑 엄마들은 머리 위에 올라타면 안 된다고 했는데.
- Neon relation_type:WRONG_RELATION_TYPE — memories_teller_27 L66~67: 젊은 헤르민: ···뭐···? / 젊은 헤르민: ···임신··· 이요?
- Neon relation_type:WRONG_RELATION_TYPE — memories_teller_27 L95~95: 중년 헤르민: 하지만··· 너는 우리 모두의 딸이란다.
- Neon relation_type:WRONG_RELATION_TYPE — memories_teller_29 L24~24: 콤: 벙커에서 태어났고 벙커의 사람들에게 사랑받으며 큰 모두의 아이다.

### DR1__023__045 (A4_1080)

- 원 rationale: 상태: 로열 로드 오페라 하우스 내 대기실 복도에서 아리아가 직원의 제지를 멈추게 하고 자신의 손님이라며 지휘관 일행을 오페라 하우스 안으로 맞아들인다 / 선후·근거: aria_00에서 시설을 이용하며 손님 출입을 허락하는 행위가 직접 확인된다
- Neon relation_type:WRONG_RELATION_TYPE — aria_00 L2~2: ···로열 로드 오페라 하우스 내 대기실 복도.
- Neon relation_type:WRONG_RELATION_TYPE — aria_00 L4~4: 직원: 아리아 씨는 저희 극장의, 아니 방주 전체의 프리마돈나세요.
- Neon relation_type:WRONG_RELATION_TYPE — aria_00 L19~23: 직원: ···계속 비협조적으로 나오시면, 저희도 경비를 부를 수밖에 없습니다. / ???: 잠깐. / ???: 막을 필요 없어. 이 사람들은 내 손님이니까. / 직원: ···저, 정말입니까? 아리아 씨? / 아리아: 오페라 하우스에 온 걸 환영해, 세뇨르 지휘관.

### C1__263__008 (A4_1089)

- 원 rationale: 질문: 유창하게 말하던 에이브가 왜 문장 속 단어를 어눌하게 끊어서 발음하게 되었는가 / 답: 지상에서 마주친 인간 연구원들에게 외피와 내부 조사를 당한 뒤 얼굴과 발화 기능이 망가져 말을 제대로 못 하게 되었기 때문이다(old_tales_27 L118, L134-L138) / 근거: old_tales_dialog_13에서 에이브가 단어를 끊어 발음하는 이상 어투를 보이며, old_tales_27에서 연구원들의 해부 조사 직후 에이브가 '말, 제대로, 못 하겠, 다'라며 똑같이 끊어지는 어투로 말하기 시작한다.
- Neon record_whole:NOT_A_REVEAL — old_tales_dialog_13 L2~4: 에이브: 신데렐라. 몸, 많이 망가, 졌다. / 에이브: 높은 곳, 떨어졌으니, 당연. / 에이브: 그냥 두면, 큰일.
- Neon record_whole:NOT_A_REVEAL — old_tales_27 L134~138: 에이브: 내, 얼굴. / 에이브: 망가··· 졌다. / 에이브: 내 얼굴, 아니, 다. / 에이브: ···!! / 에이브: 말, 제대로, 못 하겠, 다.
- Neon record_whole:NOT_A_REVEAL — old_tales_27 L141~143: 에이브: 헬멧, 써야, 한다. / 에이브: 신데렐라에게, 이 얼굴, 보여줄 수, 없다. / 에이브: 신데렐라, 아름다운 것만, 봐야, 한다.

### D1__177__026 (A4_1095)

- 원 rationale: 상태: 안젤리나가 미실리스에서 가족에 대한 기억은 리셋해도 지워지지 않아 리셋 시스템에 문제가 생길 수 있다며 절대 앤을 만나지 말라고 얘기했다고 말한다 / 선후·근거: miracle_snow_21 발화 이전에 미실리스가 만남 금지를 통보한 일이나 구체적인 시점이 없어 standalone으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — miracle_snow_21 L57~62: 안젤리나: 그것도 있지만, 미실리스에서 얘기했어요. / 안젤리나: 절대 앤을 만나지 말라고. / 루피: ···어? / 안젤리나: 가족에 대한 기억은 너무 강해서. / 안젤리나: 기억을 리셋해도 안 지워지는 경우가 있다고 했어요. / 안젤리나: 리셋 시스템에 문제가 생기는 거라, 잘못되면 큰일이 날 수도 있다고···.

### DI2__006__042 (A4_1101)

- 원 rationale: 상태: 괴도 경찰 미란다도 간다며 동행을 자처한 미란다를 팬텀이 델타와 함께 정의 괴도단으로 묶어 의리를 잊지 않는다고 말한다 / 선후·근거: acpuhohoholdit_11에서 팬텀이 미란다의 정의 괴도단 소속을 확인하며 다른 기록과 직접 선후 근거가 없어 독립으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — acpuhohoholdit_11 L36~41: 팬텀: 어둠은 곧 괴도들의 시간. / 팬텀: 그러니 이 괴도 팬텀이 나서야 할 때 아니겠소? / 델타: 그렇다면, 저도 함께하겠습니다! 닌닌! / 미란다: 괴도 경찰 미란다도 갑니다! / 팬텀: ···역시, 정의 괴도단. 의리를 잊지 않는군. / 팬텀: 좋소! 함께 가는 거요!

### D1__117__027 (A4_1102)

- 원 rationale: 상태: 클레이가 앞으로 지휘관과 함께하게 된다고 들었다며 인사 메시지를 보낸다 / 선후·근거: 개인 메신저 장면으로 다른 이야기 기록과 선후 근거가 없다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_clay_001 L16~16: ㅎㅎ 앞으로 코치님이랑 함께 하게 된다고 해서
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_clay_001 L19~19: 인사 드리려고 블라 드렸어요옷~~

### C1__088__029 (A4_1110)

- 원 rationale: 질문: 온리 원의 공격에 '이 바디를 가진 이후 처음으로 방어 자세를 취한' [그것]과 그 바디의 정체는 무엇인가 / 답: 릴리바이스의 몸을 강탈한 퀸(chapter_47_02 L187) / 근거: 온리 원과의 교전을 지켜본 레비아탄이 온리 원이 '릴리바이스의 몸을 강탈한 퀸'을 압도했다고 직접 회고한다.
- Neon record_whole:NOT_A_REVEAL — main_46_08 L54~55: [그것]은 이 바디를 가진 이후 처음으로 / 방어 자세를 취했다.
- Neon record_whole:NOT_A_REVEAL — chapter_47_02 L184~188: 레비아탄: 저 아이를 쓰면 이길 수도 있어. / 라피: 누구. 나랑 지휘관의 아이? / 아니스: ···자꾸 강조하는 거 왜 이리 듣기 싫지 나. / 레비아탄: 그래. 릴리바이스의 몸을 강탈한 퀸을 압도했었으니까. / 레비아탄: [쓴다면], 이길 수 있어.

### DR1__007__054 (A4_1115)

- 원 rationale: 상태: 라피가 지휘관이 도로시와 지상에 나갔다가 이사벨에게 구조됐다고 들었다고 전한다 / 선후·근거: dorothy_03 시점 이전의 구조 전언이며 실제 구조 장면이 원문에 따로 없어 성립 시점 anchor 없이 독립 과거 기록으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — dorothy_03 L4~4: 라피: 도로시와 지상에 나갔다가 이사벨에게 구조되셨다고 들었습니다.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — dorothy_02 L232~232: 도로시: 아까 이사벨을 불러놨으니, 데리러 올 거예요.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — dorothy_02 L241~241: 도로시의 연락을 받은 이사벨이 찾아올 때까지,

### D1__114__031 (A4_1120)

- 원 rationale: 상태: 소다가 코코아를 그 어떤 것과도 비교할 수 없을 만큼 소중히 여기며 코코아의 기대를 저버리고 싶지 않다고 하고, 대회 중 코코아를 보고 싶어 하며, 열심히 일하는 코코아가 기특해 에이드와 함께 깜짝 선물을 주려 한다 / 선후·근거: golden_coin_rush(22·24·29)와 blabla_soda_003에서 사이에 변화 없이 코코아를 향한 소다의 일관된 애정과 배려가 되풀이되며 이야기 간 선후 근거가 없어 한 기록으로 묶고 사슬 밖에 둔다
- Neon record_whole:SAME_STATE_SPLIT — golden_coin_rush_22 L138~140: 소다: 아, 아뇨···! / 소다: 그럴 리가 없잖아요···! / 소다: 그 두 분은 저의 유일한 친구예요···!
- Neon record_whole:SAME_STATE_SPLIT — golden_coin_rush_22 L142~142: 소다: 그 어떤 것과도 비교할 수 없어요.

### D1__150__065 (A4_1121)

- 원 rationale: 상태: TV 밖 실전 작전에서 아크레인저 블랙이 아크레인저 레드를 '리더'라 부르며 승리의 구호를 청하자 레드가 방주는 우리 아크레인저가 지킨다며 구호를 선창한다 / 선후·근거: 정사 실전(ark_ranger_26)에서 처음 성립·행사된 리더 관계다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — ark_ranger_26 L98~100: 아크레인저 블랙은, 자신의 뒤에서 서 있는 둘의 동료를 바라본다. / 아크레인저 블랙: ···가자. 히어로들. / 아크레인저 블랙: TV 밖으로 나갈 시간이다.

### D1__083__005 (A4_1122)

- 원 rationale: 상태: 중앙 정부 소대장이 '메카 고릴라'는 릴리바이스 소령의 별명이며 중앙 정부 인트라넷에 익명의 누군가가 적극적으로 전파하고 이모티콘도 만들어 배포하고 있다고 밝힌다 / 선후·근거: ark_guardian_04(L58-L66)에서 별명의 전파 경위와 현재 사용 상태가 처음 진술된다

### DI2__005__033 (A4_1126)

- 원 rationale: 상태: 슈가가 파트너인 지휘관이라면 믿을 수 있다고 말하고, 파트너가 하는 말이니 판단을 보류해 두겠다고 하며, 믿어도 되는 사람이라 소개하고, 등 뒤를 맡겨놓으면 안전해 사람이라는 걸 잊어버릴 만큼 신뢰한다고 거듭 밝힌다 / 선후·근거: 연표 번호가 없는 전초기지·개인 에피소드 장면들에서 변화 없이 같은 신뢰가 되풀이되어 한 기록으로 묶고 standalone으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — sugar_00 L134~134: 슈가: 내 파트너다. 믿어도 되는 사람이니 안심해도 좋아.
- Neon record_whole:SAME_STATE_SPLIT — sugar_02 L136~137: 슈가: 한 번씩 나도 잊어버려. 파트너가 사람이라는걸. / 슈가: 그만큼, 등 뒤를 맡겨놓으면 안전하다는 거겠지.

### DI2__005__042 (A4_1127)

- 원 rationale: 상태: 프리바티가 율하와 애드미를 자신과 같은 저희 스쿼드 동료로 묶어 부른다 / 선후·근거: colorless_03에서 밝힌 현재의 쌍방 동료 지칭으로 과거 추천 진술과 나누어 standalone으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — colorless_03 L78~78: 프리바티: 율하한텐··· 중앙 정부 측에서 저희 스쿼드에게 임시 교사직을 부탁했다는 것만 전해 들었는데···.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — colorless_03 L83~84: 프리바티: 네. 그래서 율하랑 애드미가 절 추천했거든요. / 프리바티: 임시 교사 역할엔 제가 제일 잘 어울릴 거라고 말이죠!

### D1__153__018 (A4_1130)

- 원 rationale: 상태: 지엔이 이사회에서 슈엔의 프로젝트가 끝날 때까지 자신에게 계속 여기 있어 달라고 요청했다고 말한다 / 선후·근거: 18장면 이전 시점에 받은 요청을 전하나 성립 시점을 특정할 수 없어 독립 과거 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — project_matis_18 L66~67: 지엔: 이사회에서 내한테 계속 여기 있어 달라 카더라고요. / 지엔: 당신의 프로젝트가 끝날 때까지.

### D1__089__025 (A4_1141)

- 원 rationale: 상태: 슈가가 프림과 함께 카페에서 일하며 자신이 바쁘면 프림에게도 자연스럽게 의뢰가 간다고 말한다 / 선후·근거: brand_new_year_03에서 슈가가 말한 동료·협력 진술이다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — brand_new_year_03 L53~54: 슈가: 파티 초대권을 한 장밖에 못 구했거든. / 슈가: 둘이서 실랑이 벌이고 있을 때, 몰래 가지고 나왔어.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — brand_new_year_03 L64~65: 슈가: 어쩌면 기회일지도 몰라. / 슈가: 고급 의뢰를 나한테만 집중적으로···.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — brand_new_year_03 L70~70: 슈가: 괜찮아.  내가 바쁘면 자연스럽게 밀크랑 프림한테도 의뢰가 갈 테니까.

### D1__136__002 (A4_1154)

- 원 rationale: 상태: 아르카나가 이 내용들을 아는 열 명 정도에 이제 지휘관도 포함되었다며 책임감을 갖고 같이 기억해 주고 지켜 달라고 청한다 / 선후·근거: 앞 기록 D1__136__001에 이어 같은 장면의 바로 다음 대사에서 함께 기억하고 지켜 달라고 요청한다

### D1__060__020 (A4_1158)

- 원 rationale: 상태: 신데렐라가 세이렌(리틀 머메이드)과 일행의 사이를 말을 다 알아듣는 가족이자 동료, 친구 관계라고 규정한다 / 선후·근거: 연표 번호 없는 개인 에피소드 littlemermaid_04에서 신데렐라가 쌍방 관계를 정의하며 다른 기록과 순서를 잇지 않아 standalone으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — littlemermaid_04 L66~68: 신데렐라: 세이렌의 아름다운 마음, 잘 알았어. / 신데렐라: 하지만, 다음엔 이렇게 무리하면 안 돼. / 신데렐라: 알겠지?
- Neon record_whole:SAME_STATE_SPLIT — littlemermaid_04 L90~93: 신데렐라: 그러니까. / 신데렐라: 가족, 동료, 친구. / 신데렐라: 그런 거지. / 신데렐라: 아름답네, 후후.

### D1__187__021 (A4_1159)

- 원 rationale: 상태: 밀크 앞에 검은 양복 입은 경호원들이 나타나자 사장님의 안내 방송이 이제 래빗(벨벳)에게도 아주 큐트한 동료들이 생겼다고 선언한다 / 선후·근거: coins_in_rush_21 L104-L106에서 안내 방송으로 공표한 쌍방 동료 선언이다
- Neon record_whole:SAME_STATE_SPLIT — coins_in_rush_21 L104~106: 안내 방송: Oh. Me의 Mistake입니Da. / 안내 방송: Villain에게는 아주 충직한 동료들이 있었Jyo. / 안내 방송: 이제 Rabbit에게도, 아주 Cute한 동료들이 생겼습니Da!
- Neon record_whole:SAME_STATE_SPLIT — coins_in_rush_21 L121~121: 베이: 지, 지금 경호원들이 힘을 합쳐서 밀크를···!

### C1__068__003 (A4_1166)

- 원 rationale: 질문: 왜 에덴은 도로시 건에 대해 아무런 움직임을 취하지 않고 있는가 / 답: 인헤르트는 각자의 판단하에 움직인다는 에덴의 법칙에 따라 요한이 추적하지 않고 나흘간 연락을 기다린 뒤 무응답 시 제명하기로 정했기 때문이다(eden_spear_01 L9-L28) / 근거: 하란이 도로시를 어떻게 처리할지 묻자 요한이 인헤르트의 자율 법칙을 들며 당장 움직이지 않고 기다리겠다고 밝힌다.
- Neon record_whole:NOT_A_REVEAL — main_33_01 L135~135: 응. 그렇지 않아도 세실한테 계속 연락을 하고 있는데, 연락이 안 되네.
- Neon record_whole:NOT_A_REVEAL — main_33_01 L138~138: 라피: 도로시 건에 아무런 움직임을 취하지 않는 것도 그렇고, 에덴에서도 뭔가 일이 있는 모양입니다.
- Neon record_whole:NOT_A_REVEAL — eden_spear_01 L27~28: 요한: 나흘. 나흘 동안 도로시에게서 그 어떤 연락도 반응도 없다면. / 요한: 도로시를 인헤르트에서 제명한다.
- Neon record_whole:NOT_A_REVEAL — eden_spear_01 L134~134: 하란: ···도로시에게서 온 연락인 것 같구나.

### D1__203__045 (A4_1185)

- 원 rationale: 상태: 크로우가 이 대화에서 그 아웃로를 편의상 잭이라고 부르기로 정하고(L57) 곧바로 잭이라 부르며 이야기를 잇는다(L58) / 선후·근거: crow_02 L57-L58에서 임시 호칭이 그 자리에서 정해지고 쓰인다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — crow_02 L56~57: 크로우: 그 아웃로, 이름이 아마··· 잭인가, 재키인가. 그 비슷했던 것 같은데. / 크로우: 편의상 잭이라고 부르지.

### D1__143__029 (A4_1188)

- 원 rationale: 상태: 브리드가 오늘 할 일은 다 끝내 놓고 노는 것이냐고 점검하며 10분 뒤 업무 일지를 받으러 가겠다고 하자 디젤이 일이 생겨서 먼저 가 보겠다고 답한다 / 선후·근거: blabla_infinityrail_001 메신저 대화에서 업무 일지 관리 행사와 디젤의 호응이 확인되며 다른 이야기와의 선후 근거가 없어 독립 기록으로 둔다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_infinityrail_001 L114~114: 오늘 할 일은 다 끝내 놓고
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_infinityrail_001 L117~117: 이렇게 놀고 계시는 겁니까?
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_infinityrail_001 L129~129: 업무 일지 받으러 가겠습니다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_infinityrail_001 L132~132: 어머~ 지휘관~ 저 일이 생겨서 먼저 가볼게요~

### D1__137__062 (A4_1191)

- 원 rationale: 상태: 콤이 과거 헤르민과 함께 벙커에서 지냈다고 말한다 / 선후·근거: 회상 장면보다 앞선 벙커 동거 사실이며 성립 시점을 특정할 수 없어 독립 과거 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — memories_teller_29 L19~20: 콤: 나는 콤이다. 우린 벙커에서 함께 지냈다. / 콤: 헤르민과 함께 벙커에서 지냈다.

### D1__089__021 (A4_1196)

- 원 rationale: 상태: 슈가가 밀크와 함께 카페에 있으면서 의뢰를 나누는 사이이자 친구라고 말한다 / 선후·근거: brand_new_year_03과 golden_coin_rush_16에서 슈가가 같은 동료·친구 관계를 거듭 말한다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — brand_new_year_03 L53~54: 슈가: 파티 초대권을 한 장밖에 못 구했거든. / 슈가: 둘이서 실랑이 벌이고 있을 때, 몰래 가지고 나왔어.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — brand_new_year_03 L64~65: 슈가: 어쩌면 기회일지도 몰라. / 슈가: 고급 의뢰를 나한테만 집중적으로···.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — brand_new_year_03 L67~67: 욕심이 과하면 안 좋아.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — brand_new_year_03 L70~70: 슈가: 괜찮아.  내가 바쁘면 자연스럽게 밀크랑 프림한테도 의뢰가 갈 테니까.

