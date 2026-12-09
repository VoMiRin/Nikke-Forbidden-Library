# Pass 3 회차군 5 감사 비교 (2026-12-09)

- 감사 카드 1312장, 갈림 161건
- fix_A: 772장 중 갈림 81
- confirmed_low: 73장 중 갈림 3
- retract: 93장 중 갈림 21
- rejudge: 374장 중 갈림 56
- 같은 수정(A)·같은 철회 표본 불일치율 11.8% (층마다 문턱 20%)
- 확신도: 같음 820, 한 단계 차이 282(최종 값 유지), 두 단계 1 | evidence_tier 다름 419

| 카드 | 기록 | 층 | 갈림 | 최종 | Neon | GPT 1 / 2 | 재판정 |
|---|---|---|---|---|---|---|---|
| A5_0003 | C1__157__028 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A5_0005 | D1__195__011 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT subject:WRONG_SUBJECT / RETRACT record_whole:WRONG_SUBJECT | - |
| A5_0011 | C1__153__014 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A5_0022 | C1__019__008 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT rationale:QUOTE_CONTEXT_DISTORTED record_whole:NOT_A_REVEAL / RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED | - |
| A5_0027 | C1__184__023 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED | - |
| A5_0032 | D1__161__062 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A5_0047 | D1__126__072 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A5_0052 | D1__140__038 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / CONFIRMED | - |
| A5_0069 | D1__129__062 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(가능성) context_scope:WRONG_CONTEXT_SCOPE | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE | - |
| A5_0080 | DR1__019__052 | fix_A | neon_undecided | NEEDS_FIX(가능성, gpt) | UNDECIDED supporting_evidence:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0089 | D1__125__010 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0093 | C1__156__002 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0105 | C1__027__017 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(판단 보류) link_verdict:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:QUOTE_CONTEXT_DISTORTED | - |
| A5_0113 | D1__201__034 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A5_0139 | D1__140__039 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(가능성) subject:WRONG_SUBJECT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A5_0144 | D1__198__019 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A5_0160 | D1__154__055 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) target:WRONG_TARGET | RETRACT record_whole:WRONG_TARGET / RETRACT target:WRONG_TARGET | - |
| A5_0166 | D1__124__046 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A5_0169 | D1__201__050 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A5_0170 | DI2__007__012 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A5_0195 | D1__182__033 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0206 | B1__event_lost_relics__white_memory__part_001__008 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:FALSE_IDENTITY_REVEAL | CONFIRMED / CONFIRMED | - |
| A5_0208 | D1__129__069 | confirmed_low | neon_retract | CONFIRMED(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED / CONFIRMED | - |
| A5_0217 | D1__209__042 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0240 | D1__132__017 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH | - |
| A5_0241 | C1__069__031 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A5_0244 | C1__188__029 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A5_0259 | D1__212__011 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A5_0271 | D1__199__023 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) claimants:WRONG_CLAIMANT | NEEDS_FIX claimants:WRONG_CLAIMANT rationale:QUOTE_CONTEXT_DISTORTED anchor:ANCHOR_INVALID / NEEDS_FIX claimants:WRONG_CLAIMANT rationale:QUOTE_CONTEXT_DISTORTED anchor:ANCHOR_INVALID | - |
| A5_0284 | C1__157__016 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A5_0289 | D1__189__034 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A5_0312 | D1__159__009 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A5_0327 | D1__202__042 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0343 | D1__161__059 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0348 | DI2__007__034 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A5_0353 | C1__269__027 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0359 | D1__163__027 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE | - |
| A5_0373 | D1__161__026 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0374 | C1__235__012 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A5_0392 | C1__188__023 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A5_0395 | C1__084__020 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH / RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED | - |
| A5_0397 | C1__155__035 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH / RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH | - |
| A5_0411 | C1__163__017 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH rationale:QUOTE_CONTEXT_DISTORTED / NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A5_0434 | D1__205__012 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A5_0439 | D1__202__005 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A5_0451 | D1__131__012 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT anchor:ANCHOR_INVALID | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG anchor:ANCHOR_INVALID / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG anchor:ANCHOR_INVALID | - |
| A5_0457 | D1__199__014 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH | - |
| A5_0461 | C1__200__008 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0469 | C1__119__012 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0477 | C1__155__010 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0490 | C1__148__017 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0494 | C1__034__013 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH / RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED | - |
| A5_0496 | D1__162__014 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A5_0517 | CI2__003__010 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A5_0518 | C1__140__012 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A5_0520 | D1__201__048 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0523 | C1__155__005 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED / RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED | - |
| A5_0535 | C1__189__004 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0543 | D1__167__011 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A5_0544 | D1__209__046 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX anchor:ANCHOR_INVALID | - |
| A5_0552 | C1__119__011 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A5_0555 | C1__076__034 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0569 | C1__178__022 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A5_0571 | D1__140__007 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0579 | C1__067__008 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0589 | D1__206__019 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A5_0619 | C1__052__009 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(가능성) roles:ROLES_REVERSED | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A5_0624 | D1__200__031 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A5_0647 | C1__133__004 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A5_0649 | D1__162__035 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A5_0657 | D1__166__049 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0666 | C1__155__040 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0670 | D1__091__049 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A5_0680 | D1__212__003 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A5_0681 | C1__186__004 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A5_0689 | C1__178__017 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NOT_A_REVEAL / RETRACT record_whole:NOT_A_REVEAL | - |
| A5_0693 | C1__167__012 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH / RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH | - |
| A5_0704 | C1__065__020 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0726 | D1__140__077 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) context_scope:WRONG_CONTEXT_SCOPE | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE | - |
| A5_0730 | D1__124__065 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX supporting_evidence:ORDER_BASIS_UNSUPPORTED rationale:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX supporting_evidence:ORDER_BASIS_UNSUPPORTED rationale:RATIONALE_OVERREACH | - |
| A5_0739 | D1__212__010 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG rationale:RATIONALE_OVERREACH | - |
| A5_0742 | C1__184__014 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED | - |
| A5_0744 | D1__198__022 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A5_0745 | C1__028__024 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0751 | D1__131__014 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A5_0777 | C1__082__021 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A5_0787 | C1__062__029 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A5_0789 | D1__143__007 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A5_0807 | C1__228__008 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED / RETRACT record_whole:NOT_A_REVEAL rationale:QUOTE_CONTEXT_DISTORTED | - |
| A5_0809 | C1__047__028 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0819 | C1__078__032 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0822 | C1__248__009 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A5_0850 | C1__152__025 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | - |
| A5_0854 | D1__206__020 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG | - |
| A5_0860 | C1__272__015 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:CLUE_TO_CLUE_ONLY rationale:RATIONALE_OVERREACH / RETRACT record_whole:CLUE_TO_CLUE_ONLY rationale:RATIONALE_OVERREACH | - |
| A5_0863 | D1__162__027 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) prev_link_ids:ROLEPLAY_LINKED_TO_CANON | NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG context_scope:WRONG_CONTEXT_SCOPE / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG context_scope:WRONG_CONTEXT_SCOPE | - |
| A5_0876 | D1__196__026 | fix_A | neon_fix | NEEDS_FIX(가능성, gpt) | NEEDS_FIX(유력한 해석) subject:WRONG_SUBJECT | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH anchor:ANCHOR_INVALID / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH anchor:ANCHOR_INVALID | - |
| A5_0879 | C1__107__009 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A5_0885 | C1__212__003 | fix_A | neon_retract | NEEDS_FIX(유력한 해석, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | - |
| A5_0891 | D1__204__018 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE temporal_anchor:ANCHOR_INVALID anchor:ANCHOR_INVALID | RETRACT record_whole:EVIDENCE_NOT_SUPPORT temporal_anchor:PAST_AS_PRESENT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT temporal_anchor:PAST_AS_PRESENT | - |
| A5_0905 | D1__184__034 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(유력한 해석) | RETRACT record_whole:SAME_STATE_SPLIT / RETRACT record_whole:SAME_STATE_SPLIT | - |
| A5_0912 | D1__208__001 | retract | neon_holds | RETRACT(유력한 해석, gpt) | NEEDS_FIX(가능성) relation_type:WRONG_RELATION_TYPE | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | - |
| A5_0913 | D1__145__072 | retract | neon_holds | RETRACT(유력한 해석, gpt) | CONFIRMED(가능성) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT / RETRACT record_whole:EVIDENCE_NOT_SUPPORT | - |
| A5_0924 | C1__269__004 | fix_A | neon_retract | NEEDS_FIX(가능성, gpt) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | - |
| A5_0938 | D1__166__094 | fix_A | neon_fix | NEEDS_FIX(유력한 해석, gpt) | NEEDS_FIX(유력한 해석) temporal_anchor:ANCHOR_INVALID anchor:ANCHOR_INVALID | NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH / NEEDS_FIX anchor:ANCHOR_INVALID rationale:RATIONALE_OVERREACH | - |
| A5_0939 | C1__231__012 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:NOT_A_REVEAL supporting_evidence:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / RETRACT record_whole:NOT_A_REVEAL rationale:RATIONALE_OVERREACH | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A5_0950 | D1__164__084 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | NEEDS_FIX anchor:ANCHOR_INVALID confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX anchor:ANCHOR_INVALID confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX anchor:ANCHOR_INVALID confidence:CONFIDENCE_TOO_HIGH |
| A5_0963 | C1__088__030 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX subject:WRONG_SUBJECT / NEEDS_FIX subject:WRONG_SUBJECT | NEEDS_FIX subject:WRONG_SUBJECT |
| A5_0964 | D1__212__026 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | CONFIRMED |
| A5_0966 | D1__129__027 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | RETRACT record_whole:WRONG_SUBJECT / CONFIRMED | CONFIRMED |
| A5_0977 | D1__158__017 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX relation_type:WRONG_RELATION_TYPE confidence:CONFIDENCE_TOO_HIGH | CONFIRMED |
| A5_0979 | C1__108__007 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH / NEEDS_FIX rationale:RATIONALE_OVERREACH | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH |
| A5_0982 | C1__157__022 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:NOT_A_REVEAL | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH rationale:RATIONALE_OVERREACH | CONFIRMED |
| A5_0986 | D1__158__016 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(가능성) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX relation_type:WRONG_RELATION_TYPE confidence:CONFIDENCE_TOO_HIGH | CONFIRMED |
| A5_0989 | D1__184__036 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT target:WRONG_TARGET | CONFIRMED / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | CONFIRMED |
| A5_0993 | D1__197__006 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | CONFIRMED |
| A5_0999 | C1__270__002 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:NOT_A_REVEAL | NEEDS_FIX rationale:RATIONALE_OVERREACH / CONFIRMED | CONFIRMED |
| A5_1002 | C1__237__003 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH / CONFIRMED | CONFIRMED |
| A5_1006 | DI2__006__059 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX bidirectional:BIDIRECTIONAL_WRONG subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG confidence:CONFIDENCE_TOO_HIGH |
| A5_1014 | D1__161__060 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | CONFIRMED |
| A5_1016 | D1__187__033 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE confidence:CONFIDENCE_TOO_HIGH / NEEDS_FIX relation_type:WRONG_RELATION_TYPE confidence:CONFIDENCE_TOO_HIGH | CONFIRMED |
| A5_1020 | D1__195__010 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT progression:FALSE_CHANGE | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED / CONFIRMED | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED |
| A5_1025 | D1__167__002 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | CONFIRMED |
| A5_1027 | D1__124__048 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX progression:EVIDENCE_NOT_SUPPORT prev_link_ids:EVIDENCE_NOT_SUPPORT order_basis:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX progression:EVIDENCE_NOT_SUPPORT prev_link_ids:EVIDENCE_NOT_SUPPORT order_basis:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:EVIDENCE_NOT_SUPPORT prev_link_ids:EVIDENCE_NOT_SUPPORT order_basis:ORDER_BASIS_UNSUPPORTED |
| A5_1037 | D1__125__024 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | CONFIRMED / NEEDS_FIX relation_type:WRONG_RELATION_TYPE subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | CONFIRMED |
| A5_1041 | D1__196__015 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | CONFIRMED |
| A5_1066 | D1__203__036 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:RATIONALE_OVERREACH | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A5_1067 | D1__210__015 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(가능성) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX subject:WRONG_SUBJECT / RETRACT subject:WRONG_SUBJECT record_whole:SAME_STATE_SPLIT | NEEDS_FIX subject:WRONG_SUBJECT |
| A5_1077 | D1__143__024 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE |
| A5_1084 | DR1__020__058 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX temporal_anchor:PAST_AS_PRESENT anchor:ANCHOR_INVALID / NEEDS_FIX temporal_anchor:PAST_AS_PRESENT | CONFIRMED |
| A5_1088 | D1__166__061 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH / RETRACT record_whole:EVIDENCE_NOT_SUPPORT rationale:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH |
| A5_1090 | D1__202__024 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | CONFIRMED |
| A5_1103 | C1__046__014 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:RATIONALE_OVERREACH / CONFIRMED | CONFIRMED |
| A5_1104 | D1__166__053 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) subject:DIRECTION_REVERSED target:DIRECTION_REVERSED claimants:WRONG_CLAIMANT | CONFIRMED / RETRACT record_whole:SAME_STATE_SPLIT | CONFIRMED |
| A5_1130 | D1__209__002 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) target:WRONG_TARGET | CONFIRMED / NEEDS_FIX target:WRONG_TARGET | CONFIRMED |
| A5_1138 | D1__160__045 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX anchor:ANCHOR_INVALID / CONFIRMED | CONFIRMED |
| A5_1141 | D1__209__018 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX subject:WRONG_SUBJECT / NEEDS_FIX subject:WRONG_SUBJECT | NEEDS_FIX subject:WRONG_SUBJECT |
| A5_1144 | C1__272__001 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:NOT_A_REVEAL | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | CONFIRMED |
| A5_1162 | D1__193__016 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | CONFIRMED |
| A5_1165 | D1__165__001 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / RETRACT record_whole:WRONG_RELATION_TYPE | CONFIRMED |
| A5_1172 | D1__166__051 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | CONFIRMED / NEEDS_FIX supporting_evidence:SAME_STATE_SPLIT | CONFIRMED |
| A5_1175 | D1__164__004 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:NON_RELATION_ONE_OFF_EVENT | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | CONFIRMED |
| A5_1177 | D1__203__013 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | CONFIRMED |
| A5_1187 | C1__211__024 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:RATIONALE_OVERREACH / CONFIRMED | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A5_1190 | C1__204__006 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(판단 보류) link_verdict:NOT_A_REVEAL | CONFIRMED / NEEDS_FIX rationale:RATIONALE_OVERREACH confidence:CONFIDENCE_TOO_HIGH | CONFIRMED |
| A5_1193 | D1__124__047 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX anchor:ANCHOR_INVALID progression:EVIDENCE_NOT_SUPPORT / NEEDS_FIX anchor:ANCHOR_INVALID progression:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX anchor:ANCHOR_INVALID progression:EVIDENCE_NOT_SUPPORT |
| A5_1202 | D1__199__034 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | CONFIRMED |
| A5_1203 | D1__161__061 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE subject:DIRECTION_REVERSED | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | CONFIRMED |
| A5_1218 | D1__166__054 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / NEEDS_FIX rationale:RATIONALE_OVERREACH | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A5_1221 | D1__161__028 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | CONFIRMED / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH |
| A5_1233 | D1__160__047 | rejudge | neon_retract | NEEDS_FIX(가능성, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX anchor:ANCHOR_INVALID / NEEDS_FIX confidence:CONFIDENCE_TOO_HIGH | NEEDS_FIX anchor:ANCHOR_INVALID confidence:CONFIDENCE_TOO_HIGH |
| A5_1235 | D1__156__021 | rejudge | neon_fix | NEEDS_FIX(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) claimants:WRONG_CLAIMANT | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED / NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED | NEEDS_FIX progression:ORDER_BASIS_UNSUPPORTED |
| A5_1243 | D1__187__040 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:SAME_STATE_SPLIT | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG / NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG | NEEDS_FIX subject:DIRECTION_REVERSED target:DIRECTION_REVERSED bidirectional:BIDIRECTIONAL_WRONG progression:ORDER_BASIS_UNSUPPORTED prev_link_ids:ORDER_BASIS_UNSUPPORTED order_basis:ORDER_BASIS_UNSUPPORTED |
| A5_1250 | D1__165__003 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | CONFIRMED |
| A5_1254 | D1__200__037 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | CONFIRMED / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | CONFIRMED |
| A5_1256 | D1__203__012 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE | CONFIRMED |
| A5_1260 | C1__134__022 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:NOT_A_REVEAL | CONFIRMED / NEEDS_FIX rationale:RATIONALE_OVERREACH | NEEDS_FIX rationale:RATIONALE_OVERREACH |
| A5_1267 | D1__167__001 | rejudge | neon_fix | CONFIRMED(유력한 해석, carbon) | NEEDS_FIX(유력한 해석) relation_type:WRONG_RELATION_TYPE | NEEDS_FIX relation_type:WRONG_RELATION_TYPE / NEEDS_FIX relation_type:WRONG_RELATION_TYPE subject:DIRECTION_REVERSED target:DIRECTION_REVERSED | CONFIRMED |
| A5_1270 | D1__207__015 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:EVIDENCE_NOT_SUPPORT | NEEDS_FIX anchor:ANCHOR_INVALID / RETRACT record_whole:WRONG_RELATION_TYPE | NEEDS_FIX anchor:ANCHOR_INVALID |
| A5_1295 | D1__165__037 | rejudge | neon_retract | CONFIRMED(유력한 해석, carbon) | RETRACT record_whole:QUOTE_CONTEXT_DISTORTED | NEEDS_FIX context_scope:WRONG_CONTEXT_SCOPE / CONFIRMED | CONFIRMED |
| A5_1298 | C1__107__001 | rejudge | neon_retract | NEEDS_FIX(유력한 해석, carbon) | RETRACT record_whole:CLUE_TO_CLUE_ONLY | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED / CONFIRMED | NEEDS_FIX rationale:QUOTE_CONTEXT_DISTORTED |

## 갈린 기록의 원문 근거

### C1__157__028 (A5_0003)

- 원 rationale: 질문: 로드 급도 없는 프레데터 무리가 어떻게 '포메이션 FF' 같은 전술 진형을 갖추어 공격할 수 있었는가 / 답: 프레데터는 기존 랩쳐와 달리 전술이 무엇인지 이해하고 사냥에 필요한 전술을 갖춘 개체이기 때문이다(absolute_18 L37-42) / 근거: 포메이션 FF 진형으로 공격해 온 프레데터 3기를 처치한 직후 은화와 엠마가 이들이 전술을 이해하고 있다고 분석한다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — absolute_16 L51~52: 은화: ···포메이션 FF? / 은화: 로드 급도 없는데, 랩쳐 놈들이 저런 진형을 갖췄다고?
- Neon record_whole:CLUE_TO_CLUE_ONLY — absolute_18 L40~42: 은화: 이놈들은 전술이 뭔지 이해하고 있어. / 은화: 복잡한 전술까진 구사하지 못해도, / 은화: 사냥에 필요한 전술들은 갖춘 모양이야.
- Neon record_whole:CLUE_TO_CLUE_ONLY — absolute_18 L45~47: 엠마: 지금까지 어디 숨어 있다가 나온 걸까? / 엠마: 전술을 구사하거나, / 엠마: 코어를 먹고 성장하는 랩쳐의 기록은 방주에 없지 않아?

### D1__195__011 (A5_0005)

- 원 rationale: 상태: 세피가 열기구를 타러 갈 때 스카이가 배식 카트 따위로 앞길을 막을 수는 없다고 보여 준 일 때문에 병원 사람들이 스카이에게 '병원을 가르는 와일드 드라이버'라는 별명을 붙여 줬다고 말한다 / 선후·근거: 병원 사람들이 별명을 붙인 시점이 원문에 장면으로 나오지 않아 독립 기록으로 둔다

### C1__153__014 (A5_0011)

- 원 rationale: 질문: 랩쳐를 전멸시킨 프로비던스가 아군 일행에게 총구를 내밀고 무기를 가동한 것은 승리 퍼포먼스인가, 아니면 실제 공격인가 / 답: 승리 퍼포먼스가 아니라 전투 설정에 문제가 생겨 아군 일행을 실제로 공격한 것이며, 릴리가 깨어나 전원을 강제 종료해 멈추었다(memories_teller_32 L2-L16) / 근거: 직후 이어지는 장면에서 프로비던스가 멈추지 않고 일행을 공격하고 있었음을 아담과 릴리가 직접 확인한다.
- Neon record_whole:NOT_A_REVEAL — memories_teller_32 L4~4: 아담: 전투 설정에 문제가 생긴 모양이야! 탑승자가 강제로 끌 수밖에 없어!
- Neon record_whole:NOT_A_REVEAL — memories_teller_32 L14~14: 릴리: 으, 으아아 얘가 왜 갑자기···!
- Neon record_whole:NOT_A_REVEAL — memories_teller_32 L20~21: 릴리: 그런데 이상하네. 랩쳐를 대상으로 지정해 놨는데 왜···. / 릴리: 다른 세팅도 안 해놨고···. 동력원 고유 파장만 체크하게끔···.

### C1__019__008 (A5_0022)

- 원 rationale: 질문: 아니스가 해체된 아이돌 그룹 '트윙클 트라이 스타'(T.T.스타)를 설명하며 말줄임표와 함께 '···나도 그중 한 명이고'라고 말할 때 감춘 본인과의 관계는 무엇인가 / 답: 아니스 자신이 과거 아이돌 그룹 트윙클 트라이 스타(T.T.STAR)의 멤버였다(main_35_10 L31-32) / 근거: anis_02에서 아니스가 트윙클 트라이 스타에 대해 말줄임표로 얼버무리며 감춘 과거 이력을 main_35_10에서 같은 그룹명 '트윙클 트라이 스타(T.T.STAR)'를 직접 들어 고백한다.

### C1__184__023 (A5_0027)

- 원 rationale: 질문: 등대 외벽에 왜 거북이 벽화가 그려져 있는가 / 답: 옛날 이 섬에 살며 아일랜드 이터를 묶어두려 했던 거주자들이 등대와 벽화를 남겼기 때문임(wave_to_you_24 L20-L24) / 근거: 라피가 등대와 섬 군데군데의 벽화를 직접 언급하며 옛 거주자들이 아일랜드 이터를 구속하려 한 흔적으로 설명한다.
- Neon record_whole:NOT_A_REVEAL — wave_to_you_24 L19~24: 라피: 이유는 알 수 없어. 하지만···. / 라피: 이 섬엔 등대가 있잖아. / 라피: 군데군데 벽화같은 것도 그려져 있었고. / 라피: 분명 옛날에는 누가 이 섬에 살았다는 이야기겠지. / 라피: 지금 이 정보로 추측할 수 있는 건. / 라피: 그들이 모종의 이유로 인해 아일랜드 이터를 여기에 묶어두려 했다, 정도겠네.

### D1__161__062 (A5_0032)

- 원 rationale: 상태: 백학이 지휘관에게 엑시아를 엑시아 친구라고 부른다 / 선후·근거: 전파탑 장면에서 백학이 엑시아를 친구로 지칭한다
- Neon record_whole:SAME_STATE_SPLIT — radio_tower_09 L122~125: 백학: 물론이죠~ / 백학: 엑시아 친구가 이렇게 즐거워하는걸요~ / 백학: 덕분에 저도 새로운 것들을 배우고요. / 백학: 아주 유익한 시간이에요~

### D1__126__072 (A5_0047)

- 원 rationale: 상태: 루마니가 과거 지휘관을 만났을 때 자신이 두근거렸다고 회고한다 / 선후·근거: 전초기지 일화에서 과거 만남을 돌아보는 진술이며 성립 장면을 특정할 수 없어 독립 기록으로 둔다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — fitness_club_13 L93~96: 루마니: 이건 원석이에요, 원석! / 프리카의 허리를 잡은 손이 위아래로 움직인다. / 루마니: 꿈틀거리면서 확실하게 느껴지는 이 근육의 움직임···. / 루마니: 어떻게 프리카의 몸을 빚어나갈지 벌써부터 기대되지 않으세요?
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — fitness_club_13 L102~102: 루마니: 날 이렇게 두근거리게 만든 건, 회원님을 만난 이후로 프리카가 처음인데···.

### D1__140__038 (A5_0052)

- 원 rationale: 상태: 2호 쉘터 관리계정(관리자 소피아)이 실종자의 딸이 지휘관 이름을 듣자마자 놀랐다며 혹시 아는 사이냐고 묻고, 딸이 데이파라라고 하면 지휘관이 알 거라 했다고 전한 뒤, 조사 결과는 아직이라고 전해 달라는 지휘관의 답을 듣고 역시 서로 아는 사이였다고 확인한다 / 선후·근거: 메시지 장면 현재에 관리자가 두 사람이 지금 아는 사이임을 확인한 진술(L226)이며 다른 이야기 기록과 선후 근거가 없으므로 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — 2호_쉘터_관리계정_00 L181~181: 화들짝 놀라면서 별스럽게 굴던데
- Neon record_whole:EVIDENCE_NOT_SUPPORT — 2호_쉘터_관리계정_00 L184~184: 혹시 아는 사이인가요?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — 2호_쉘터_관리계정_00 L220~220: 조사 결과는 아직 나오지 않았다고 전해줘
- Neon record_whole:EVIDENCE_NOT_SUPPORT — 2호_쉘터_관리계정_00 L226~226: 역시 서로 아는 사이셨군요

### D1__129__062 (A5_0069)

- 원 rationale: 상태: 촌장이 길로틴에게 이 이야기를 클로이가 납득하고 만족할 만한 최고의 결말로 끝내야만 한다고 말한다 / 선후·근거: ice_dragon_saga_16에서 촌장이 클로이에 대한 길로틴의 책무를 언급한 제3자 진술이다
- Neon context_scope:WRONG_CONTEXT_SCOPE — ice_dragon_saga_16 L143~146: 촌장: 무엇보다, 길로틴. / 촌장: 자네는 이 이야기를 최고의 결말로 끝내야만 하지 않는가. / 촌장: 클로이가 납득할 만한, / 촌장: 클로이가 만족할 만한 최고의 결말로 말이다.
- Neon context_scope:WRONG_CONTEXT_SCOPE — ice_dragon_saga_23 L15~15: 길로틴: 하나뿐인 벗, 클로이를··· 내 손으로 다치게 만들었다···.

### DR1__019__052 (A5_0080)

- 원 rationale: 상태: K가 이번 일은 너무 예외적이라 확답은 못 하겠지만 저지스가 자신을 그렇게 쉽게 놓아주지는 않을 것이라고 말한다 / 선후·근거: blabla_k_001 메신저 대화에서 저지스의 통제력을 언급하며 연표 없는 장면이라 독립으로 둔다
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_k_001 L124~124: 저지스가 그렇게 쉽게 놓아주진 않겠지만
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_k_001 L130~130: 솔직히 나도 확답은 못하겠네
- Neon supporting_evidence:EVIDENCE_NOT_SUPPORT — blabla_k_001 L136~136: 예외적이었으니까

### D1__125__010 (A5_0089)

- 원 rationale: 상태: 퀀시가 경찰인 미란다를 처음에는 좀 바보 같다고 생각했으나 지금은 꽤 달리 보게 되었다는 듯 호의적으로 말을 꺼낸다 / 선후·근거: 01장면에서 퀀시가 미란다에 대해 처음 밝힌 평가다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — phantom_thief_vs_detective_01 L173~179: 퀀시: 올~ / 퀀시: 교관님, 미란다라는 경찰 말이야~ 처음에는 좀 바보 같다고 생각했는데. / 퀀시: 지금은 꽤나- / 미란다: 그리고, 거기 있는 탈옥범! / 퀀시: 어? 나···? / 미란다: 체포하겠습니다! / 퀀시: 뭐어어어?! 자, 잠깐만~!

### C1__156__002 (A5_0093)

- 원 rationale: 질문: 왜 중앙 제어 A.I.인 알프레드가 상위 홀로그램들을 원격으로 제어하지 못하고 접근이 차단되어 있는가 / 답: 알프레드가 과거 어떤 이유로 상위 홀로그램들에게 자신의 권한 일부를 나눠주었기 때문이다(boom_the_ghost_16 L144) / 근거: 지글이를 복구한 뒤 알프레드가 상위 홀로그램들에게 권한을 분할해 주었다는 정보를 밝힌다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — boom_the_ghost_15 L17~18: 일레그: 알프레드 씨가 상위 홀로그램을 제어할 순 없나여? / 알프레드: 그게 지금 막혀있습니다유토. 원격 접근이 차단되어 있는 상태입니다유토.
- Neon record_whole:CLUE_TO_CLUE_ONLY — boom_the_ghost_16 L144~145: 알프레드: 저는 어떤 이유로 상위 홀로그램들에게 권한 일부를 나눠줬습니다유토. / 알프레드: 그 이유가 뭔지는 기억나지 않습니다만유토.

### C1__027__017 (A5_0105)

- 원 rationale: 질문: 연구소를 배회하던 7호가 어제 일과 그전의 일들을 기억하지 못하는 이상 증상의 원인은 무엇인가 / 답: 연결되어 있던 NIMPH가 끊어진 충격으로 인해 발생한 증상(fading_affection_3143 L11-L12) / 근거: 같은 '7호의 기록' 연작 뒤 장면에서 '왜··· 이러··· 지?'라며 앞 장면의 '왜 이러지···?'를 반복하는 7호에게 NIMPH가 끊어진 충격 때문이라는 답이 주어진다.
- Neon link_verdict:NOT_A_REVEAL — fading_affection_3004 L4~6: 정말 이상하게도···. / 어제 일도, 그전의 일들도 잘 기억나지 않는다. / "왜 이러지···?"
- Neon link_verdict:NOT_A_REVEAL — fading_affection_3143 L6~12: 몸에 힘이 서서히 빠진다. / 고개를 들 힘 조차 없다. / "왜··· 이러··· 지?" / 지직- / 귓가에도 이명이 들리는 것 같다. / "NIMPH가 끊어진 충격··· 지직- 일시적으로 발생하는··· / 지직- 부작용일··· 지직- ···예요."

### D1__201__034 (A5_0113)

- 원 rationale: 상태: 요새 셋이 얘기를 많이 하냐는 지휘관의 물음에 아르카나가 D·K와 전보다 좀 편해져서 잡담도 많이 한다고 답한다 / 선후·근거: 현 장면에서 세 관계자가 모인 가운데(L8-L10) 아르카나가 현재 관계를 직접 말한다(L74-L77)
- Neon record_whole:SAME_STATE_SPLIT — church_07 L77~78: 아르카나: 네. 전보다는 좀 편해져서 잡담도 많이 해요. / D: 네가 추가로 출입 허가를 받으면서 조율해야 할 부분이 많더군.

### D1__140__039 (A5_0139)

- 원 rationale: 상태: 델타가 과거 지휘관이 자신도 괴도가 될 수 있다며 정의로운 일에 대한 가능성을 봐주었다고 말한다 / 선후·근거: 델타가 과거 대화를 그렇게 기억해 말한 진술로 독립 기록으로 둔다
- Neon subject:WRONG_SUBJECT — go_ninja_thief_01 L54~57: 퀀시: 같이 정의 괴도단 할래? / 델타: ··· ···. / 델타: ···저도 괴도가 될 수 있습니까? / 팬텀: 정의로운 이라면 누구나 환영이오.
- Neon subject:WRONG_SUBJECT — go_ninja_thief_01 L60~60: [OPTION TEXT="··· ···제발."]
- Neon subject:WRONG_SUBJECT — go_ninja_thief_01 L92~92: 일단 내가 결정할 일은 아닌 것 같아서.
- Neon subject:WRONG_SUBJECT — go_ninja_thief_01 L96~96: 내일 괴도단 애들한테 물어보고 연락 줄게.

### D1__198__019 (A5_0144)

- 원 rationale: 상태: 소녀가 놀이동산 꽃밭에 외계인이 나왔을 때 니케라고 밝힌 어떤 언니가 나타나 외계인을 물리쳐 주었다고 적는다 / 선후·근거: 지금 셀터에 있는 시점에서 앞선 구출을 회고한 것이며 실제 구출 장면이 따로 없으므로 과거 독립 기록으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — 어느소녀의수기_04 L6~6: 그때 어떤 언니가 나타나서 외계인을 물리쳐 줬다!
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — 어느소녀의수기_04 L7~7: 이름을 물어밨더니 니케라고 했다. 지금 우리는 셀터에 있다.

### D1__154__055 (A5_0160)

- 원 rationale: 상태: 길티가 나쁜 건 자신을 이렇게 만든 미실리스의 연구원들인데 정작 연구원들은 여기 없고 자신만 여기 있어 억울하다고 원망한다 / 선후·근거: guilty_00 상담 시점의 현재 원망이며 다른 이야기 기록과 선후 근거가 없다
- Neon target:WRONG_TARGET — guilty_00 L70~70: 길티: 나쁜 건 날 이렇게 만든 미실리스의 연구원들이란 말야···.
- Neon target:WRONG_TARGET — guilty_00 L73~73: 길티: 난 여기 있는데··· 정작 날 만든 연구원들은··· 여기 없고···.

### D1__124__046 (A5_0166)

- 원 rationale: 상태: 누아르가 루주가 게임을 하면 할수록 힘들어하는 것 같아서 걱정했다고 말한다 / 선후·근거: 메신저(blabla_jinxplayer_002)에서 메시지 이전 게임 당시의 걱정을 회고하며 같은 이야기에 성립 장면이 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — blabla_jinxplayer_001 L121~121: 맞아 어려운 것도 아니니까 얘기해줘
- Neon record_whole:SAME_STATE_SPLIT — blabla_jinxplayer_002 L22~22: 우리가 도움이 됐을까? ㅠ
- Neon record_whole:SAME_STATE_SPLIT — blabla_jinxplayer_002 L25~25: 루주가 게임을 하면 할수록 힘들어하는 것 같아서 ㅠ
- Neon record_whole:SAME_STATE_SPLIT — blabla_jinxplayer_002 L28~28: 걱정했어 ㅠㅠㅠㅠㅠㅠ

### D1__201__050 (A5_0169)

- 원 rationale: 상태: 노이즈가 아리아의 말에 동의하며 서로 음악을 위해 얼마나 노력하는지도 알고 있어 존중해 주게 된다고 말한다 / 선후·근거: 현 장면(L24-L26, L87-L90)에서 노이즈가 상호 존중을 직접 밝힌다
- Neon record_whole:SAME_STATE_SPLIT — clothing_store_03 L87~88: 아리아: 어떤 음악을 좋아하든, 결국 음악을 좋아하는 건 같으니까 괜찮지 않을까? / 아리아: 본질적으로 따지자면 같은 걸 좋아하는 셈이니까.
- Neon record_whole:SAME_STATE_SPLIT — clothing_store_03 L89~90: 노이즈: 맞아. 서로가 얼마나 그걸 위해 노력하는지도 알고 있으니까. / 노이즈: 존중해 주게 된달까.

### DI2__007__012 (A5_0170)

- 원 rationale: 상태: 키리가 폴리를 동료로 긍정하고, 지금까지 자신은 행정 업무만 주로 맡아왔고 특별한 상황이 아닌 이상 현장은 폴리와 미란다가 담당해 왔다며 역할을 나누어 일하는 동료 관계를 밝힌다 / 선후·근거: 같은 이야기 안에서 키리가 말하는 동료·업무 분담 상태가 변화 없이 이어져 한 기록으로 묶고 다른 이야기 기록과는 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — reborn_evil_07 L35~35: 키리: 네··· 사건을 조사하다가 이 근방에서 실종됐거든요···.
- Neon record_whole:SAME_STATE_SPLIT — reborn_evil_07 L44~44: 키리: 동료를 찾아야죠.
- Neon record_whole:SAME_STATE_SPLIT — reborn_evil_24 L57~58: 키리: 지금까지 전 행정 업무만 주로 맡아왔고··· / 키리: 특별한 상황이 아닌 이상, 현장은 폴리랑 미란다가 담당해 왔거든요···.

### D1__182__033 (A5_0195)

- 원 rationale: 상태: 중년 남자가 앞서 팬텀에게 반지와 주소를 말해 반지를 찾아 달라고 부탁했음을 팬텀이 언급한다 / 선후·근거: 03장면 만남 이전에 있었던 의뢰이며 성립 시점 장면은 따로 없다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — phantom_thief_vs_detective_03 L67~68: 팬텀: 자, 여기 당신이 말했던 반지를 찾아왔소. / 팬텀: 확인해 보시오.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — phantom_thief_vs_detective_03 L82~85: 팬텀: 혹시 말했던 주소가 여기 아니었소···? / 중년 남자: 음···? / 중년 남자: 여기는 옆집 주소입니다. / 중년 남자: 601호가 아닌 602호가 맞는 주소입니다.

### B1__event_lost_relics__white_memory__part_001__008 (A5_0206)

- 원 rationale: 낚싯대를 스노우 화이트가 만들기로 했으니 나무는 자신이 구해오겠다고 말한 목소리는 이어지는 지문에서 홍련의 발화로 직접 서술된다.
- Neon record_whole:FALSE_IDENTITY_REVEAL — white_memory_page_1001204 L2~2: "낚싯대를 자네가 만들기로 했으니 나무는 내가 구해오겠네."
- Neon record_whole:FALSE_IDENTITY_REVEAL — white_memory_page_1001204 L4~5: 라며 주변을 둘러보던 홍련은 근처에 있는 나무를 보고는, 나뭇가지를 어떤 크기로 잘라줄지 물었다. / 스노우 화이트는···.

### D1__129__069 (A5_0208)

- 원 rationale: 상태: 길로틴이 자신이 편익의 마왕을 봉인하게 된 과정이 자세히 담겨 있다고 주장한다 / 선후·근거: 과거에 편익의 마왕을 봉인했다는 과정을 언급한 것으로 봉인 성립 시점은 특정되지 않는다
- Neon record_whole:SAME_STATE_SPLIT — blabla_guillotine_001 L81~81: 내 오른쪽 눈에 봉인된 편익의 마왕이 그대와 함께할지니
- Neon record_whole:SAME_STATE_SPLIT — blabla_guillotine_002 L58~58: 편익의 마왕(one-winged dark lord)을
- Neon record_whole:SAME_STATE_SPLIT — blabla_guillotine_002 L61~61: 봉인하게 된 과정이 아주 자세히 담겨 있지

### D1__209__042 (A5_0217)

- 원 rationale: 상태: 헬레틱 아나키오르(신데렐라) 연구 지시를 받은 연구 일지 작성자가 침식이 치료된 상태라면 살아있는 니케에게 실험하게 되는 것 아닌지 우려하며 침식을 당해서 그런 것인데 인륜적으로 옳은 행동인지 찝찝해한다 / 선후·근거: old_tales_mini_memory_20에서 작성자가 직접 적는다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — old_tales_mini_memory_20 L5~6: 만약 붉은 눈이어도 침식이 치료가 된 상태라면…. / 난 살아있는 니케에게 실험을 하게 되는 거 아닐까?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — old_tales_mini_memory_20 L11~12: 그래도 침식을 당해서 그런 건데, 아무리 우리는 연구원이라지만 / 인륜적으로 옳은 행동을 하고 있는 건지 잘 모르겠다.

### D1__132__017 (A5_0240)

- 원 rationale: 상태: 여기에 데려와 줘서 고맙다는 트리나의 말에 리타가 고맙긴 무슨이라며, 애당초 자신을 여기에 데려온 건 트리나라고 돌아본다. 데려온 방향은 트리나→리타이고 시점은 이 문답보다 앞이다 / 선후·근거: for_rest_13에서 리타가 앞선 일을 회고한 진술이며 그 일이 원문에 장면으로 나오지 않아 성립 시점을 특정할 수 없어 사슬 밖에 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — for_rest_13 L48~49: 리타: 의뢰를 마치고, [화목제]가 열린 날. / 리타: 난 오랜만에 언덕을 올랐다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — for_rest_13 L126~129: 트리나: ···고마워요. / 트리나: 절 여기에 데려와 줘서. / 리타: 고맙긴, 무슨. / 리타: 애당초 날 여기에 데려온 건 네 녀석 아니더냐.

### C1__069__031 (A5_0241)

- 원 rationale: 질문: 엠마가 성분만 파악되면 지울 수 있는데 지금은 안 된다고 한 레비아탄의 검은 액체의 성분은 무엇인가 / 답: 정식 명칭 다크 매터로, 나노 머신으로 만들어진 액체 금속 물질이다(main_37_02 L47-L48) / 근거: 앱솔루트가 다크 매터 대응 장비를 배치하며 헬름이 검은 물의 정식 명칭과 성분을 직접 밝힌다.
- Neon record_whole:NOT_A_REVEAL — main_34_04 L13~13: 엠마: 성분만 파악되면 내가 지워버릴 수 있을 텐데, 지금은 그게 안되니 조금 답답하네.
- Neon record_whole:NOT_A_REVEAL — main_37_02 L47~48: 헬름: 검은 물. 정식 명칭 다크 매터는 나노 머신으로 만들어진 물질이니까 유용할 것이라고 판단한 거지. / 헬름: 실제로 성공했어. 물론 결집력을 흩어놓는다고 해도 기본은 액체 금속이야.

### C1__188__029 (A5_0244)

- 원 rationale: 질문: 고양이 같은 괴도를 바라보며 '이번에는 능력 안 썼는데'라고 말한 철가면 같은 마스크의 괴도와 고양이 같은 괴도는 누구인가 / 답: 코드네임 [퀸]으로 불리는 소녀(퀸(마코토))와 [모나]다(persona_on_frontline_09 L56-L62) / 근거: 정체불명의 괴도들과 휴전하고 따라간 아지트에서 '퀸이라 불린 소녀'와 모나가 직접 자신을 소개한다(persona_on_frontline_09 L2, L56, L62). 08장 L53에서 한 괴도가 다른 괴도를 '모나'라고 부르는 것과도 맞는다.
- Neon record_whole:NOT_A_REVEAL — persona_on_frontline_08 L51~52: 철가면 같은 마스크를 쓴 괴도가, 고양이 같은 괴도를 바라본다. / ???: ···이번에는 능력 안 썼는데.
- Neon record_whole:NOT_A_REVEAL — persona_on_frontline_09 L56~56: 퀸(마코토): 반가워. [퀸]이라고 부르면 돼.
- Neon record_whole:NOT_A_REVEAL — persona_on_frontline_09 L61~62: ???: 코드네임이다. 기밀 유지는 중요하니까. / 모나: 나는 [모나]다.

### D1__212__011 (A5_0259)

- 원 rationale: 상태: 시그널이 관측소에서 에피넬의 보드 선수권 결승전을 보며 응원하고 있다고 말하고 다 같이 응원하러 가자는 지휘관의 제안에도 호응한다 / 선후·근거: blabla_scouting_006 L119-L127·L143-L154에서 시그널의 한 방향 응원 태도가 드러나며 쌍방 동료 지칭과 구분해 별도 initial로 둔다
- Neon record_whole:SAME_STATE_SPLIT — blabla_scouting_006 L120~120: 지금 에피넬의 보드 선수권 결승전을 보고 있었어요
- Neon record_whole:SAME_STATE_SPLIT — blabla_scouting_006 L126~126: 같은 동료를 응원하는 거니까요!
- Neon record_whole:SAME_STATE_SPLIT — blabla_scouting_006 L144~144: 다 같이 에피넬을 응원하러 가자!
- Neon record_whole:SAME_STATE_SPLIT — blabla_scouting_006 L153~153: 오ㅓㅓ 네네!!

### D1__199__023 (A5_0271)

- 원 rationale: 상태: 라피가 70년 전 모델 ZX라 불리는 양산형 니케를 필두로 수많은 니케들이 연합해 방주를 버리고 지상을 택했다고 말한 데 이어, 네온이 중앙정부에서 이 행위를 대량 탈주로 판단해 지상으로 올라가는 엘리베이터를 추락시켰다고 말한다 / 선후·근거: 70년 전 과거 사건에 대한 전언이며 이 단위의 다른 기록이 없어 standalone으로 둔다
- Neon claimants:WRONG_CLAIMANT — elevator_00 L34~34: 라피: 이에 모델 ZX라 불리는 양산형 니케를 필두로 수많은 니케들이 연합하여.
- Neon claimants:WRONG_CLAIMANT — elevator_00 L39~39: 네온: 중앙정부에서 이 행위를 대량 탈주로 판단해, 지상으로 올라가는 엘리베이터를 추락시켰어요.

### C1__157__016 (A5_0284)

- 원 rationale: 질문: 남성이 '죽기 싫어, 이글'이라 말했다는 소식을 듣고 은화가 글리터 산맥 대신 먼저 향한 좌표는 어디이며 무엇을 확인하려 했는가 / 답: 앞서 앱솔루트가 격파하고 이글 일행에게 뒷수습을 맡겼던 블랙스미스의 사체 현장이며, 그곳에서 코어만 물어뜯긴 사체들과 숨어 있던 적 객체를 확인했다(absolute_11 L13-29) / 근거: 은화가 수색에 앞서 확인할 게 있다며 향한 좌표에 곧바로 도착한 다음 장면이 블랙스미스의 사체 앞이다.
- Neon record_whole:NOT_A_REVEAL — absolute_10 L53~53: 루드밀라: [죽기 싫어, 이글], 이라고.
- Neon record_whole:NOT_A_REVEAL — absolute_10 L58~59: 은화: ···루드밀라, 우린 저기에 먼저 가보겠다. / 은화: 수색에 앞서 확인할 게 있어 보이는군.
- Neon record_whole:NOT_A_REVEAL — absolute_11 L16~17: 은화: 하나 같이 코어가 없군. / 은화: 아니, 정확하게는 코어만 물어뜯은 건가.
- Neon record_whole:NOT_A_REVEAL — absolute_11 L28~29: 은화: 미상의 적 객체 발견! / 은화: 광학미채를 탑재한 것으로 확인된다!

### D1__189__034 (A5_0289)

- 원 rationale: 상태: 밀크가 카페 스위티의 주기적인 아동 관련 시설 방문이 정확히는 봉사 겸 감시였고 방주 아동 보호 센터도 그중 한 군데였다고 밝혀 감시 관계를 말한다 / 선후·근거: LIE CAUSE RECOL_13 L36-L45에서 과거 감시 활동을 말하며 시작 시점을 특정할 수 없어 standalone으로 둔다

### D1__159__009 (A5_0312)

- 원 rationale: 상태: 답사 일지 작성자가 갓데스 스쿼드가 작전 중이라는 지역을 향하던 중 랩쳐 앞에서 공포에 압도당했을 때 흰 날개의 천사인 갓데스가 자신을 구해 주었다고 회고한다 / 선후·근거: 02장면 작성 이전에 겪은 구조 사건을 전하는 반대 방향 단독 기록이라 사슬 밖에 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — 갓데스 다큐멘터리 제작기_02 L7~8: 흰 날개의 천사가 날 구해줬다. / 제대로 보진 못했지만 분명 갓데스였다.

### D1__202__042 (A5_0327)

- 원 rationale: 상태: 브리드가 과거 아크 익스프레스에 엔터 헤븐의 테러와 관련해 기록에 남을 만큼 큰 사고가 있었다고 말한다 / 선후·근거: brid_02 L205-L208에서 과거 사고를 언급하나 정확한 발생 시점은 특정되지 않는다
- Neon record_whole:SAME_STATE_SPLIT — brid_02 L206~207: 브리드: 저희는 워낙 엔터 헤븐의 테러 위협을 많이 받고. / 브리드: 기록에 남을 만큼 큰 사고도 있었던 지라.

### D1__161__059 (A5_0343)

- 원 rationale: 상태: 노벨이 갱생관을 쥐락펴락한다는 3대 흉악범 중 전초기지에 들어온 길티의 영상을 보여 준 뒤 갱생관 일당이라 부른다 / 선후·근거: 다른 이야기 기록들과 작중 선후 근거가 없어 독립 기록으로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — radio_tower_03 L5~6: 노벨: 갱생관을 쥐락펴락한다는 3대 흉악범 중, / 노벨: 무려 66.6%나 되는 인원이 전초기지에 흘러든 것입니다.
- Neon relation_type:WRONG_RELATION_TYPE — radio_tower_03 L53~53: 노벨: 하지만 갱생관 일당의 수상한 언동은 이게 다가 아닌 것입니다.

### DI2__007__034 (A5_0348)

- 원 rationale: 상태: 브래디가 지휘관(미미)과 자신이 같이 일하게 됐다는 소식을 전한다 / 선후·근거: 연표 번호가 없는 blabla_bready_001 대화의 첫 진술로 이 대화 사슬의 출발 기록으로 둔다
- Neon bidirectional:BIDIRECTIONAL_WRONG — blabla_bready_001 L9~14:   [MSG SENDER="브래디"] /     우리 같이 일하게 됐대 /   [MSG_END] /   [MSG SENDER="지휘관" IS_SENDER="true"] /     ㅇㅇ들었어 /   [MSG_END]

### C1__269__027 (A5_0353)

- 원 rationale: 질문: 침식된 마리안이 지휘관에게 '도망쳐요'라고 말하려는 본심이 왜 검열되고 '가야해요'로 바뀌나 / 답: 침식이 니케의 사고방식을 인간을 적대하는 랩쳐 기준으로 변화시켜 본인의 의사를 억누르기 때문(fading_affection_2316 L12-L13) / 근거: 같은 이야기 뒤 장면에서 침식에 의한 사고방식 변화가 직접 설명된다.
- Neon record_whole:NOT_A_REVEAL — fading_affection_2221 L25~25:   [OPTION TEXT="[REDACT]도망쳐요[/REDACT]가야해요." VALUE="option_222101"]
- Neon record_whole:NOT_A_REVEAL — fading_affection_2316 L12~16: 랩쳐는 인간을 죽이려 한다. / 침식은 니케를 랩쳐 기준의 사고방식으로 변화시킨다. / 마리안은 특정할 수 없는 시간이 지나면 침식에 걸린다. / 이 모든 것이 합쳐져, 마리안의 머릿속에서 단 하나의 결과를 만들어낸다. / [마리안이 침식에 걸려 지휘관을 죽였다.]

### D1__163__027 (A5_0359)

- 원 rationale: 상태: 길로틴이 협회에서도 아직 조직과의 마찰은 피하고 싶어 해 몇 년이 가도 조직과 결판을 못 내고 있다고 말한다 / 선후·근거: guillotine_01에서 길로틴이 두 집단의 대립과 협회의 신중한 태도를 주장한다
- Neon bidirectional:BIDIRECTIONAL_WRONG — guillotine_01 L189~190: 길로틴: [협회]에서도 아직 [조직]과의 마찰은 피하고 싶은 모양이야. / 길로틴: 쓸데없이 신중한 것들 같으니라고. 이러니 몇 년이 가도 [조직]과 결판을 못 내지. 쯧.

### D1__161__026 (A5_0373)

- 원 rationale: 상태: 볼륨·아리아와 함께 다니는 모습을 보고 싸우지 않는 게 신기하다는 말에 노이즈가 자신들도 당연히 싸우며 크게 싸운 적도 많다고 말한다 / 선후·근거: 다른 이야기 기록과 작중 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — clothing_store_03 L84~90: 노이즈: 우리도 당연히··· 싸우지. / 노이즈: 음, 근데 크게 싸운 적은··· 어··· 음···. / 노이즈: 많네···? 우리 정말 괜찮은 걸까···? / 아리아: 어떤 음악을 좋아하든, 결국 음악을 좋아하는 건 같으니까 괜찮지 않을까? / 아리아: 본질적으로 따지자면 같은 걸 좋아하는 셈이니까. / 노이즈: 맞아. 서로가 얼마나 그걸 위해 노력하는지도 알고 있으니까. / 노이즈: 존중해 주게 된달까.

### C1__235__012 (A5_0374)

- 원 rationale: 질문: 평소 구속 끈에는 실금조차 없는데 길티는 정말 힘을 조절할 수 없어 수감자들을 해치는 사고들이 일어난 것인가 / 답: 본인이 마음먹으면 수감자들이 앞에서 믿겠다고 떠들어도 부서뜨리지 않고 아무도 해치지 않은 채 힘을 억제할 수 있다(guilty_04 L88-L92) / 근거: 힘 조절이 안 돼 사고가 났다고 하던 길티가 갱생 증명을 위해 구속 끈 없이도 수감자들을 부서뜨리지 않고 참아냈다고 직접 말한다.
- Neon record_whole:NOT_A_REVEAL — guilty_02 L118~118: 길티는 정말 힘을 조절할 수 없는 게 맞아?
- Neon record_whole:NOT_A_REVEAL — guilty_02 L122~122: 길티: 당연히··· 못하지···. 그러니까··· 그런 사고들이 일어난 거고···.
- Neon record_whole:NOT_A_REVEAL — guilty_04 L90~91: 길티: 애들이 앞에서 믿겠다고 떠들 때··· 부서뜨리지 않고오··· 교도관들도 엄청 거슬렸는데··· 하라는 거 해주고오···. / 길티: 이렇게 아무도 해치지 않고··· 착하게 있었는데에···.
- Neon record_whole:NOT_A_REVEAL — guilty_04 L189~189: 길티: 했다면 어떤 거짓말을 했을까아··· 아무도 해치지 않았다아···?

### C1__188__023 (A5_0392)

- 원 rationale: 질문: 3일 전 골목으로 소환된 직후 퀸과 모나를 습격한 '섀도 같은 것'은 어떤 존재인가 / 답: D-WAVE의 영향으로 기존에 알던 섀도와 성질이 달라진 존재로, 'D-섀도'라 명명된 괴물이다(persona_on_frontline_10 L80-L86) / 근거: 소환 직후부터 퀸·모나를 습격한 존재가 기존 섀도와 조금 다르다는 설명을 받아, 퀀시와 모나가 D-WAVE로 달라진 존재로 보고 'D-섀도'라 구분해 부른다.
- Neon record_whole:NOT_A_REVEAL — persona_on_frontline_09 L158~158: 퀸(마코토): 우리가 소환된 건 3일 전이었어.
- Neon record_whole:NOT_A_REVEAL — persona_on_frontline_09 L161~161: 퀸(마코토): 그리고 바로··· [섀도] 같은 것에게 습격당했어. 아까 우리를 공격했던 것과 비슷했지.
- Neon record_whole:NOT_A_REVEAL — persona_on_frontline_10 L80~80: 퀀시: 그, D-WAVE 때문에 알던 거랑 달라진 걸수도 있지 않아?
- Neon record_whole:NOT_A_REVEAL — persona_on_frontline_10 L85~86: 퀀시: 그럼 일단 차별화해서 [D-섀도]는 어때? / 모나: 그렇군. 우리가 알고 있는 섀도와 다르다면, 구분해서 부르는 편이 좋겠어.

### C1__084__020 (A5_0395)

- 원 rationale: 질문: 라피 일행이 위치를 추적해 찾아낸 하드웨어가 실제로 식스오의 메인 하드웨어인가 / 답: 파괴한 낡은 컴퓨터 하드웨어가 식스오의 메인 하드웨어가 맞았다(main_44_17 L48) / 근거: main_44_14에서 식스오의 메인 하드웨어 위치를 알고 싶다며 추적에 나선 결과 파괴된 하드웨어에 대해 main_44_17에서 에닉이 식스오의 메인 하드웨어가 맞았다고 판정한다.

### C1__155__035 (A5_0397)

- 원 rationale: 질문: BFG로 113마리를 잡았는데도 왜 유령 수가 줄지 않고 갑판 아래에서 461마리 이상으로 계속 늘어나는가 / 답: 그 정체가 유령이 아니라 유토피아 호 내부 전원으로 출력되는 홀로그램들이기 때문이다(boom_the_ghost_13 L36-37) / 근거: 12화에서 유령이 계속 솟아올라 함교로 대피한 직후 13화에서 유령이라 여겼던 존재들이 모두 홀로그램임이 밝혀진다.

### C1__163__017 (A5_0411)

- 원 rationale: 질문: 미러가 토커티브에게 언체인드를 찾게 하며 릴리스의 뇌에 남은 NIMPH를 없애야 진정한 퀸이 될 수 있다고 말한 배경은 무엇인가 / 답: 니힐리스타가 토커티브에게 언체인드를 찾으라고 시킨 일을 수습하기 위해 미러가 꾸며 낸 말이다(goddess_fall_23 L26-L28) / 근거: goddess_fall_22의 회상에서 미러가 토커티브에게 언체인드 확보 상황을 물으며 퀸을 위한 일처럼 설명하고, 직후 goddess_fall_23에서 니힐리스타의 언체인드 탐색 지시를 수습하느라 머리를 굴렸다고 밝힌다.
- Neon record_whole:NOT_A_REVEAL — goddess_fall_22 L81~84: 미러: 퀸께서는 릴리스의 뇌에 자신의 정보를 덮어썼지만. / 미러: 릴리스의 뇌에 남은 NIMPH가 계속 퀸을 공격하고 있거든요. / 미러: 물론 퀸께서 패배할 리는 없겠지만··· 불안 요소는 없애놓는 게 좋죠. / 미러: 아무튼 그걸 없애야, 퀸께서는 진정한 퀸이 될 수 있어요.
- Neon record_whole:NOT_A_REVEAL — goddess_fall_23 L26~28: 미러: 아, 딱 한 번 골치 아팠던 적이 있었는데. / 미러: 니힐리스타가 토커티브한테 언체인드를 찾으라고 시켰었거든요. / 미러: 그거 수습한다고 머리를 좀 굴렸죠.

### D1__205__012 (A5_0434)

- 원 rationale: 상태: 스태프가 볼륨이 투덜거림이 많고 예의가 없으며 만날 때마다 난리를 피우고 스태프를 봉으로 대한다고 주장한다 / 선후·근거: volume_01의 회상 구간에서 스태프가 볼륨의 평소 태도를 말하며 성립 시점이 특정되지 않아 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — volume_01 L13~15: 스태프: 난 볼륨 너무 싫어. / 스태프: 투덜거리는것도 많고. 랩만 잘하면 뭐하냐? 예의가 없는데. / 스태프: 만날 때마다 난리야 난리. 스탭이 아주 봉이지. 진짜 한대 치고 싶더라니까.

### D1__202__005 (A5_0439)

- 원 rationale: 상태: 레오나가 오늘 불가사리를 산책시키는 모습을 보고 먼저 말을 걸기 전까지 앵커와는 몇 번 이야기해 본 정도의 사이였다고 말한다 / 선후·근거: wings_of_victory_08 L56-L62에서 이전 친분을 회고하나 처음 이야기를 나눈 시점은 특정되지 않는다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — wings_of_victory_08 L57~57: 근데 둘이 원래 친했어?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — wings_of_victory_08 L60~62: 레오나: 몇 번 이야기해 본 정도였는데. / 레오나: 오늘 날씨가 좋아서 산책하러 나왔다가 내가 말을 걸었어. / 레오나: 불가사리를 산책시키는 건 처음 봤거든.

### D1__131__012 (A5_0451)

- 원 rationale: 상태: 왜 그냥 얘기하고 나가면 안 됐냐는 질문에 앵커가 두 사람 사이를 방해하는 나쁜 여자애들을 피해 사랑의 도피를 한 것이라고 규정한다 / 선후·근거: anchor_innocentmaid_03에서 직전에 자리를 빠져나온 행동을 앵커가 쌍방의 사랑의 도피로 일방 규정한 진술이다
- Neon record_whole:SAME_STATE_SPLIT — anchor_innocentmaid_03 L160~162: 앵커: 으으응. 안 돼. / 앵커: 우리는 우리 사이를 방해하는 나쁜 여자애들을 피해서···. / 앵커: 사랑의 도피를 한 거니까.
- Neon record_whole:SAME_STATE_SPLIT — anchor_innocentmaid_00 L85~86: 앵커: 으응. 괜찮아. / 앵커: 나는 주인님만 있으면 되니까.
- Neon record_whole:SAME_STATE_SPLIT — anchor_innocentmaid_01 L105~106: 앵커: 생각 안 해놨는데. / 앵커: 나는 주인님이 오래 해줄 수록 좋아.
- Neon anchor:ANCHOR_INVALID — anchor_innocentmaid_03 L155~155: 나는 앵커에게 끌려 나와서 전초기지를 걷고 있다.

### D1__199__014 (A5_0457)

- 원 rationale: 상태: 수기 작성자가 전쟁터에서 죽음을 눈앞에 두었을 때 함선에서 내려온 갓데스 스쿼드가 순식간에 전장을 압도해 자신에게서 죽음의 그림자를 걷어내 주었다고 회고한다 / 선후·근거: 그날 이후라며 앞선 전투에서의 구원을 되짚으나 성립 시점을 특정할 수 없어 past_before_scene·standalone으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — 승리를 부르는 그림자_01 L7~7: 그리고 이번에는 함선 누군가 들이 떨어져내렸다.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — 승리를 부르는 그림자_01 L10~11: 그들은 순식간에 전장을 압도해나가, 마침내. / 내게서 죽음의 그림자를 걷어내갔다.

### C1__200__008 (A5_0461)

- 원 rationale: 질문: 레비의 몸에서 왜 검은 액체가 계속 흘러내리고 있는가 / 답: 물거품(액체 금속)을 다루지 못해 통제되지 않았기 때문이며, 물거품을 다루게 된 이후로는 머리에서 검은 물이 흐르지 않게 되었다(mudfish_10 L4-L7) / 근거: 레비가 물거품을 다루게 된 뒤 흐르던 검은 물이 멈췄다고 직접 확인한다.
- Neon record_whole:NOT_A_REVEAL — mudfish_04 L90~90: 레비: 내, 내 몸 말야··· 이상하잖아. 검은 액체 같은 거나 질질 흘려대고 있고···.
- Neon record_whole:NOT_A_REVEAL — mudfish_10 L4~4: 레비: ···확실히, 물거품을 알게 된 이후부터 흐르지 않게 됐어.
- Neon record_whole:NOT_A_REVEAL — mudfish_10 L6~7: 레비: 내 머리에서 흐르던 검은 물 말이야. / 레비: 물거품을 다루게 된 이후로 안 흘러.

### C1__119__012 (A5_0469)

- 원 rationale: 질문: 컨버터가 왜 방주의 전력 문제를 완전히 해결한 것이 아닌가 / 답: 정전의 원인이 동력원의 전력 과잉 공급에 의한 과부하이며 컨버터는 동력원에서 만들어내는 전력을 손실시키는 장치일 뿐이기 때문(booms_day_08 L97-L101) / 근거: 컨버터의 실제 작동 원리가 동력원 제어 자체가 아니라 과잉 전력 손실임이 연구 일지로 밝혀진다.
- Neon record_whole:NOT_A_REVEAL — booms_day_06 L23~23: T.Rony: [그날 트로니가 본 건, 아직 그 자리에 그대로 있는걸.]
- Neon record_whole:NOT_A_REVEAL — booms_day_08 L100~101: 일레그: 따라서, 컨버터는 전력량을 키우는 게 아니라. / 일레그: 방주 동력원에서 만들어내는 전력을 손실시키는 쪽으로 개발했다.
- Neon record_whole:NOT_A_REVEAL — booms_day_08 L105~107: 일레그: 그래서 트로니 씨, 방주의 동력원은 뭐였어여? / 트로니: ··· ···. / 트로니: ···별 거 없었어. 그냥 평범한 발전기였어.

### C1__155__010 (A5_0477)

- 원 rationale: 질문: 도로시가 방주의 방에서 비밀리에 하고 있는 일은 무엇인가 / 답: 방주가 많은 것을 버려야 할 순간에 무엇을 먼저 버릴지 선택을 강요하는 일을 하고 있다(boom_the_ghost_27 L41-47) / 근거: 02화에서 도로시의 방에서 라피가 '뭐 하는데?'라고 묻자 비밀이라 했던 것을, 27화에서 다시 도로시의 방에서 라피가 '너는 방주에서 뭘 하고 있지?'라고 묻고 도로시가 목적을 밝힌다.
- Neon record_whole:NOT_A_REVEAL — boom_the_ghost_27 L41~42: 라피: 너는 방주에서 뭘 하고 있지? / 도로시: 선택을 강요하고 있죠.
- Neon record_whole:NOT_A_REVEAL — boom_the_ghost_27 L48~48: 라피: 흑막 같은 소리하지 말고 제대로 좀 말해주지 그래.
- Neon record_whole:NOT_A_REVEAL — boom_the_ghost_27 L56~57: 라피: 뭔지 좀 알려줘. / 도로시: 싫어요.
- Neon record_whole:NOT_A_REVEAL — boom_the_ghost_27 L62~62: 도로시: 싫다니까요.

### C1__148__017 (A5_0490)

- 원 rationale: 질문: D가 왕관의 무게를 이겨내는 데 참고하면 도움이 될 것이라며 가리킨 '여기에 있는 것들'은 무엇인가 / 답: 구 열람실인 특급 기밀 보관소(금서고) 안에 보관된 최고 등급 기밀 기록들이다(arcane_archive_09 L140-L144) / 근거: 같은 시설에서 D가 말한 '여기에 있는 것들'을 이어지는 장면에서 아르카나가 금서고 안의 최고 등급 기밀 기록들로 설명한다.
- Neon record_whole:NOT_A_REVEAL — arcane_archive_08 L90~91: D: ···왕관의 무게. / D: 여기에 있는 것들을 참고하면, 이겨내는 데에 도움이 될 거예요.
- Neon record_whole:NOT_A_REVEAL — arcane_archive_09 L140~140: 아르카나: 구 열람실인 여기는 금서고로 사용 중이죠.
- Neon record_whole:NOT_A_REVEAL — arcane_archive_09 L143~144: 아르카나: 어쨌든. 제가 하는 일은 이 금서고를 관리하는 일. / 아르카나: 그리고 물론. 이 안에 있는 기록들은 전부 절대 밖에 새어나가서는 안 되는 최고 등급 기밀들이기 때문에.

### C1__034__013 (A5_0494)

- 원 rationale: 질문: 왜 이주 전 첫 실종자가 나온 날과 같은 시점에 [구원의 성화] 집회 저택에서 D-WAVE가 관측되었는가 / 답: D-WAVE에 휘말려 다른 세계에서 넘어온 엄브렐라 사의 T 바이러스 연구 보고서들이 집회 제단 위에 나타났고, [구원의 성화]가 이를 신의 계시로 여겨 바이러스 개발을 시작했기 때문(reborn_evil_25 L84-L93) / 근거: 2장에서 K가 짚은 저택 D-WAVE 관측과 실종 시작 시점의 일치가 25장에서 제단 위 T 바이러스 연구 보고서 유입 경위로 직접 해명된다.

### D1__162__014 (A5_0496)

- 원 rationale: 상태: 아리아가 앞으로 지휘관과 함께 해나갈 일들을 함께 큰 공연을 치러내는 것에 비유하며 두 사람의 협력 관계를 말한다 / 선후·근거: blabla_aria_001에서 아리아가 우리로 묶어 말한 쌍방 협력 진술이며 다른 이야기와 선후 근거가 없다
- Neon record_whole:SAME_STATE_SPLIT — blabla_aria_001 L6~8:   [MSG SENDER="아리아"] /     함께 하게 되어 영광이야 /   [MSG_END]
- Neon record_whole:SAME_STATE_SPLIT — blabla_aria_001 L35~43:   [MSG SENDER="아리아"] /     앞으로 우리가 함께 해나갈 일들이 /   [MSG_END] /   [MSG SENDER="아리아"] /     그다지 예술적이거나 낭만적이진 않겠지만 /   [MSG_END] /   [MSG SENDER="아리아"] /     함께 큰 공연을 치러내는 것과 궤가 다르진 않다고 봐 /   [MSG_END]

### CI2__003__010 (A5_0517)

- 원 rationale: 질문: 왜 아이들 전용 선물 배달지에서 니케인 엑시아가 산타와 루돌프를 맞이하고 있나 / 답: 그곳이 엑시아의 작업실이며 엑시아가 해킹으로 사이트에 접속해 루돌프 복장의 미소녀를 신청하고 중요한 일을 알리려 일행을 불렀기 때문(acpuhohoholdit_07 L6-L33) / 근거: 다음 장면에서 엑시아가 작업실에 있던 이유와 니케로서 사이트에 소원을 쓴 방법, 호출 목적을 직접 밝힌다.
- Neon record_whole:NOT_A_REVEAL — acpuhohoholdit_06 L89~91: 엑시아: 와아아아- / 엑시아: 어서 오세요- 산타- / 엑시아: 그리고 루돌프-
- Neon record_whole:NOT_A_REVEAL — acpuhohoholdit_07 L8~10: 브래디: 아이들만 접속할 수 있게 했다고 들었는데. / 브래디: 어떻게 니케가 들어와서 소원을 쓴 거야? / 엑시아: 저에게- 그 정도는- 초급 던전에서- 슬라임 잡기랍니다-

### C1__140__012 (A5_0518)

- 원 rationale: 질문: 왜 심층부 안에서도 마나에게 블라블라 연락이 닿지 않았고 마나는 지휘관이 심층부에 온 이유를 몰라 당황했는가 / 답: 어제부터 심층부에 있던 마나는 블라블라 메시지를 보낸 적이 없으며, 누군가가 마나의 아이디를 도용해 거짓 신식 무기 지급 메시지로 지휘관을 불렀기 때문이다(wisdom_spring_06 L61-L63) / 근거: 심층부 복도에서 마주친 직후 이어지는 대화에서 마나가 사칭 메시지의 진상을 직접 설명한다.
- Neon record_whole:NOT_A_REVEAL — wisdom_spring_05 L25~25: 알 수 없는 어지러움이 느껴졌다.
- Neon record_whole:NOT_A_REVEAL — wisdom_spring_05 L62~62: ···여기도 통신이 안 되나 보네.
- Neon record_whole:NOT_A_REVEAL — wisdom_spring_05 L80~80: 마나: 지휘관이 왜 여기에···.
- Neon record_whole:NOT_A_REVEAL — wisdom_spring_06 L61~63: 마나: 확실히 제 아이디로 보낸 메시지가 맞군요. / 마나: 하지만 전 정말 보내지 않았습니다. / 마나: 애초에 M.M.R.에서 만드는,  지휘관용 신식 무기 같은 건 존재하지 않습니다.

### D1__201__048 (A5_0520)

- 원 rationale: 상태: 싸우지 않는 게 신기하다는 말에 노이즈가 볼륨·아리아와 함께인 자신들도 당연히 싸우며 크게 싸운 적도 많다며 정말 괜찮은 걸까 하고 말한다 / 선후·근거: 세 사람이 함께 온 장면(L24-L26)에서 노이즈가 직접 말한다(L81, L84-L86)
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — clothing_store_03 L84~86: 노이즈: 우리도 당연히··· 싸우지. / 노이즈: 음, 근데 크게 싸운 적은··· 어··· 음···. / 노이즈: 많네···? 우리 정말 괜찮은 걸까···?
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — clothing_store_03 L87~90: 아리아: 어떤 음악을 좋아하든, 결국 음악을 좋아하는 건 같으니까 괜찮지 않을까? / 아리아: 본질적으로 따지자면 같은 걸 좋아하는 셈이니까. / 노이즈: 맞아. 서로가 얼마나 그걸 위해 노력하는지도 알고 있으니까. / 노이즈: 존중해 주게 된달까.

### C1__155__005 (A5_0523)

- 원 rationale: 질문: 100년 넘게 버려진 크루즈의 동력원에 무엇이 있기에 아직 불이 켜져 있는가 / 답: 초거대 랩쳐(크라켄)가 유토피아 호의 동력원을 점거하고 있다(boom_the_ghost_25 L136-137, L142) / 근거: 크루즈의 동력원이 보통 동력원이 아니거나 무언가 있을 것이라던 의문에 대해 알프레드가 동력원을 초거대 랩쳐가 점거하고 있다고 직접 확인한다.

### C1__189__004 (A5_0535)

- 원 rationale: 질문: 모나와 곰이 방주 외곽 아우터 림 격벽 방향에서 동시에 감지한 불쾌한 느낌의 원인은 무엇인가 / 답: 아우터 림의 격벽을 뒤덮은 비정상적으로 크고 굵은 재생 거미줄에서 나는 기운이다(persona_on_frontline_13 L6-L9) / 근거: 아우터 림 격벽에 도착해 거미줄을 본 곰이 '아까 말했던 느낌이 여기서도 난다곰'이라고 직접 받아 말한다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — persona_on_frontline_12 L85~85: 모나: 지금 뭔가 불쾌한 느낌이 들었어. 이몸이랑 곰 말고도 알아차린 사람 있어?
- Neon record_whole:CLUE_TO_CLUE_ONLY — persona_on_frontline_13 L4~9: 유키코: 이게··· 뭐야···? / 퀸(마코토): 거미줄···? 그런 것 치고는···. / ···아우터림의 격벽은, 거미줄 같은 무언가로 뒤덮여 있다. / 모나: 평범한 거미줄은 아냐. 크기도 크고, 실도 눈에 보일 정도로 굵어···. / 곰: 킁킁. / 곰: 아까 말했던 느낌이 여기서도 난다곰.

### D1__167__011 (A5_0543)

- 원 rationale: 상태: 에피넬이 루마니를 포함해 '우리 스쿼드'라고 묶어 부르며 서로 같은 스쿼드의 동료임을 말한다 / 선후·근거: lifetonic 002장면의 동료 지칭으로, 다른 이야기 기록과의 선후 근거가 없어 사슬 밖에 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_lifetonic_002 L33~33: 우리 스쿼드는 왜 이렇게
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_lifetonic_002 L36~36: 권유하는 사람이 많은 걸까?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_lifetonic_002 L45~45: 루마니 양심 없어

### D1__209__046 (A5_0544)

- 원 rationale: 상태: 하란이 과거 노아를 에덴의 시험에 들게 해 통과시켜 지금의 자리에 있게 만들었다고 밝힌다 / 선후·근거: goddess_fall_mini_05 이전의 일을 말하나 성립 시점을 특정할 수 없어 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — goddess_fall_mini_05 L21~21: 노아: 그 남자가 내 지휘관이라니··· 너무 무서워···.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — goddess_fall_mini_05 L42~44: 하란: 널 시험에 들게 해, 통과시킨 건 나란다. / 하란: 너를 믿지 못하겠다면, 내 눈을 믿으렴. / 하란: 내가 널 이 자리에 있게 만들었으니.

### C1__119__011 (A5_0552)

- 원 rationale: 질문: 빈방에 혼자 있는 트로니에게 말을 건네는 T.Rony는 무엇인가 / 답: 모니터 속 슈팅 게임 전투기 아래에 적힌 트로니의 닉네임이자 모니터에 비친 트로니 자신(booms_day_10 L40-L48) / 근거: T.Rony라는 같은 이름이 트로니의 전투기 닉네임으로 밝혀지고, T.Rony가 했던 '도망쳐서 해결되는 건 아무것도 없어'라는 말을 모니터가 꺼진 뒤 트로니 자신이 그대로 말한다.
- Neon record_whole:NOT_A_REVEAL — booms_day_06 L23~23: T.Rony: [그날 트로니가 본 건, 아직 그 자리에 그대로 있는걸.]
- Neon record_whole:NOT_A_REVEAL — booms_day_10 L43~46: 전투기 아래에는 닉네임이 적혀 있었다. / [T.Rony] / 곧 모니터는 예비 전력이 다 했는지 빛을 잃었다. / 그 대신, 트로니의 눈엔 모니터에 비친 자신의 모습이 보였다.

### C1__076__034 (A5_0555)

- 원 rationale: 질문: 프리티의 바디로 만들어진 확장 무장 [STAR]를 머스탱이 어째서 '우리 죄(Sin)의 상징'이라고 부르는가 / 답: 프리티 사망 직후 초대 머스탱이 거래 상대의 요구에 응해 죽어서도 도움이 된다며 프리티의 바디를 넘겨주었기 때문이다(pretty_star_13 L245-L257) / 근거: 프리티의 바디가 테트라 측의 손으로 직접 양도된 과거 사건이 드러나며 머스탱이 말한 죄의 경위를 밝힌다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_39_17 L18~19: 머스탱: 확장 무장 [STAR]. / 머스탱: 프리티의 Body로 만들어진, 우리 Sin의 상징.
- Neon record_whole:CLUE_TO_CLUE_ONLY — pretty_star_13 L245~245: 머스탱: 프리티의 바디요?
- Neon record_whole:CLUE_TO_CLUE_ONLY — pretty_star_13 L248~248: 머스탱: 그게 왜 필요하신 겁니까.
- Neon record_whole:CLUE_TO_CLUE_ONLY — pretty_star_13 L252~252: 머스탱: 넘기겠습니다. 그걸로도 충분하다면 거절할 이유가 없군요.

### C1__178__022 (A5_0569)

- 원 rationale: 질문: 백학이 재단 일 외에 알고 관리한다는 '쉽게 말할 수 없는 다른 계약들'에는 무엇이 있는가 / 답: 기밀 중의 기밀인 프로젝트 A.D.의 내용을 발설하지 못하게 묶어 둔 기밀 계약이 포함된다(good_world_11 L239-L241) / 근거: 백학이 자신이 맺고 있는 계약 조건을 떠올린 뒤 프로젝트 A.D.의 내용을 설명하는 것은 명백한 계약 위반이라고 밝힌다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — good_world_08 L131~131: 백학: 쉽게 말할 수 없는 수많은 계약들을 알고 있었으니까요.
- Neon record_whole:CLUE_TO_CLUE_ONLY — good_world_08 L140~140: 백학: 네. 맞아요. 다른 계약들도 있···.
- Neon record_whole:CLUE_TO_CLUE_ONLY — good_world_11 L239~241: 백학: 프로젝트의 내용을 설명하는 건,  명백한 계약 위반이라 말씀드릴 수 없어요. / 백학: 이 프로젝트는 방주 내에서도 소수의 몇 명만 아는, / 백학: 기밀 중의 기밀이거든요.

### D1__140__007 (A5_0571)

- 원 rationale: 상태: 벨벳이 과거 자신과 스쿼드원들을 없앨 권한과 능력이 있던 머스탱이 그 척 덕분에 그러지 않아 자신이 살아 있다고 말한다 / 선후·근거: 과거 시점을 특정할 수 없으므로 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fatal_maid_04 L80~80: 벨벳: 이제 와서 선한 척, 고결한 척하는 거니까.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fatal_maid_04 L87~91: 벨벳: 그래도 뭐, 사장님의 그 [척] 덕분에 내가 살아있는 거기는 해. / 벨벳: 예전 같았으면, 나랑 내 스쿼드 원들은 이미 죽었을걸. / 벨벳: 그때 사장님한테 그럴 권한이나 능력이 없었던 것도 아니잖아? / 벨벳: ···손가락 하나만 까딱하면. / 벨벳: 우릴 이 세상에 존재하지도 않고, 존재한 적도 없는 걸로 만들 수 있었어.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fatal_maid_04 L96~97: 벨벳: 응. 맞아. / 벨벳: 대체 무슨 바람이 들었던 걸까, 우리 사장님~

### C1__067__008 (A5_0579)

- 원 rationale: 질문: 레비아탄과 베히모스는 왜 그 구역에 수정을 심어 두고 지키고 있었는가 / 답: 방주의 껍데기를 의식처럼 만들어 비장의 무기를 만들기 위해서다(main_33_09 L29-L40) / 근거: 수정으로 모은 전기로 하모니 큐브를 가동해 방주를 만든다는 지휘관의 추론(main_33_08)을 베히모스가 '네 말대로'라며 직접 인정한다.
- Neon record_whole:NOT_A_REVEAL — main_32_08 L52~54: 레비아탄: 내가 거기 잘 지키라고 했잖아! / 레비아탄: 땅굴이랑 가장 가까운 지역이 거기라고, 뭔 일이 나도 거기서 제일 먼저 일어날 거라고! / 레비아탄: 기껏 수정까지 심어뒀더니, 너 그거 얼마나 귀한 건지 모르지!?
- Neon record_whole:NOT_A_REVEAL — main_33_09 L29~33: 베히모스: 인간. 네 말대로 우리 목적은 방주를 만드는 거야. / 베히모스: 물론 진짜 방주와는 다르겠지. / 베히모스: 잘 모르겠지만 방주에는 뭐 이런저런 인프라가 있을 거잖아? / 베히모스: 우린 그런 건 못 만들고, 껍데기만 만들 거야. / 베히모스: 일종의 의식 같은 거지.
- Neon record_whole:NOT_A_REVEAL — main_33_09 L39~40: 베히모스: 비장의 무기를 만들 거야. / 베히모스: 이 비장의 무기로, 그 녀석들에게 크게 한방 먹여주는 거지.

### D1__206__019 (A5_0589)

- 원 rationale: 상태: 수상한 개발자가 지휘관이 아이디어를 제공해 준 덕분에 마약 칩(마약 바나나칩)을 새로 개발했다고 말한다 / 선후·근거: d_02 이전에 지휘관이 아이디어를 준 도움을 회고하나 성립 시점은 특정되지 않는다

### C1__052__009 (A5_0619)

- 원 rationale: 질문: 크로우와 바이퍼는 위선자(지휘관)를 응징하기 위해 테이블 위 지도를 어떻게 조작해 어디로 유인했는가 / 답: 테이블 위 지도의 등대 기호에 체크 표시를 남겨 일행의 목적지를 등대로 유도했다(main_16_10 L22-L28) / 근거: main_16_09에서 이그조틱이 먼저 발견한 테이블 위 지도로 함정을 꾸밀 것을 모의한 직후, main_16_10에서 같은 지도에 등대 기호가 체크되어 있고 내부 소행으로 지목된다.
- Neon roles:ROLES_REVERSED — main_16_09 L23~27: 크로우: 그보다 이 지도다. 이걸로 뭔가 재밌는 일을 벌일 수 있을 것 같은데. / 바이퍼: 예를 들어··· 어떤 거? / 크로우: 글쎄. 거슬리는 위선자 하나를 응징해 준다거나? / 바이퍼: ···하려면 할 수는 있어~ 마침 믿을 만한 출처에서 입수한 정보가 있거든. / 바이퍼: 북부의 어느 좌표 아래에···  엄청난 괴물이 잠들어 있다고.
- Neon roles:ROLES_REVERSED — main_16_10 L22~23: 네온: ···등대 기호가 체크되어 있네요. / 네온: 무슨 의미일까요?
- Neon roles:ROLES_REVERSED — main_16_10 L27~28: 아니스: 랩쳐가 이런 좁은 공간에 비집고 들어와서, 이 등대 기호만 쏙 체크하고 갔을 리 없으니까. / 아니스: ··· ···내부 소행이라면 또 모르겠지만?

### D1__200__031 (A5_0624)

- 원 rationale: 상태: 언리미티드는 잠시라도 한눈을 팔았다간 머리가 날아가는 지상에서 활동하는 스쿼드라고 은화가 말한다 / 선후·근거: L0098-L0099에서 은화가 직접 말한다

### C1__133__004 (A5_0647)

- 원 rationale: 질문: 키리는 왜 폴리가 아닌 수건을 폴리로 착각하고 말을 거는가 / 답: 키리의 시력이 좋지 않기 때문이다(phantom_thief_vs_detective_07 L51) / 근거: 뒤 장면에서 키리가 대상을 또 잘못 보자 노벨이 키리는 시력이 안 좋으니 팔로 뻗어 직접 확인하라고 그 원인을 직접 말한다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — phantom_thief_vs_detective_04 L125~127: 폴리: 거기는 제가 아니라 수건이에영. / 키리: 어···? / 키리: 이, 이렇게 푹신한데··· 폴리가 아니라 수건이요···?
- Neon record_whole:CLUE_TO_CLUE_ONLY — phantom_thief_vs_detective_07 L51~51: 노벨: 키리는 시력이 안 좋으니, 웬만하면 팔로 뻗어서 직접 확인해달라는 것입니다!

### D1__162__035 (A5_0649)

- 원 rationale: 상태: 과거 잉그리드 사장의 강아지 수색 의뢰를 맡았던 담당 형사가 폴리였다고 미란다가 밝힌다 / 선후·근거: poli_03 이전의 과거 수색 의뢰 담당 사실이며 성립 장면이 없어 독립 기록으로 둔다

### D1__166__049 (A5_0657)

- 원 rationale: 상태: 메카 시프티가 몰래 후속 기체 메카 시프티 MK.II를 개발하던 것이 중앙 정부에게 발각되어 해당 프로젝트가 무산되었다고 메카 시프티가 말한다 / 선후·근거: fool_metal_panic_12 L2-L5에서 장면 이전의 적발 및 프로젝트 무산 경위를 회고하나 성립 시점 특정이 불가해 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fool_metal_panic_12 L5~5: 메카 시프티: 하지만 몰래 개발 중인 것이 중앙 정부에게 발각되어, 해당 프로젝트는 무산되었습니다.

### C1__155__040 (A5_0666)

- 원 rationale: 질문: 중앙 제어 A.I.인 알프레드가 왜 다른 홀로그램들에 대한 제어 권한을 잃어 액세스가 거부되었는가 / 답: 탑승객들의 최후를 지켜본 슬픈 기억을 감당하기 힘들어 그 기억과 권한을 쪼개 상위 홀로그램들로 스스로를 나누었기 때문이다(boom_the_ghost_20 L60-62) / 근거: 16화에서 알프레드가 상위 홀로그램들에게 권한 일부를 나눠줬다고 한 뒤 20화에서 기억 회복을 통해 스스로를 분열시킨 이유가 밝혀진다.
- Neon record_whole:NOT_A_REVEAL — boom_the_ghost_14 L53~53: 알프레드: 엑세스가 거부되고 있습니다유토.
- Neon record_whole:NOT_A_REVEAL — boom_the_ghost_20 L60~62: 일레그: ···그래서 그 [기억]을 쪼개 상위 홀로그램들로 만든 거군여. / 알프레드: ···그렇습니다유토. 그 [기억]을 계속 가지고 있다는 건 너무 힘든 일이었으니까요유토. / 알프레드: 그래서··· 편해지기 위해 저를 나눴습니다유토.

### D1__091__049 (A5_0670)

- 원 rationale: 상태: 지휘관이 리타가 볼트를 데리고 있다고 언급한다 / 선후·근거: 미실리스_연구팀_00에서 리타가 볼트를 동반·보호하는 관계가 언급된다
- Neon relation_type:WRONG_RELATION_TYPE — 미실리스_연구팀_00 L31~31: 리타가 데리고 있는 볼트와 같은 거야?
- Neon relation_type:WRONG_RELATION_TYPE — 미실리스_연구팀_00 L40~40: 해당 니케가 지닌 VOLT-N00는 이제는 몇 남지 않은

### D1__212__003 (A5_0680)

- 원 rationale: 상태: 에피넬이 영양제를 먹으라고 권유한 폴크방의 말을 받아 자신들을 '우리 스쿼드'로 함께 묶어 같은 스쿼드 동료임을 나타낸다 / 선후·근거: blabla_lifetonic_002 L6-L11의 폴크방 발언에 이어 L29-L37에서 현재 스쿼드 동료 관계를 말하며 앞선 기록이 없어 initial로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_lifetonic_002 L10~10: 매일 아침 하루 한 알 영양제를 드시고 시작하세요~
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_lifetonic_002 L30~30: 그런 의미는 무슨 그런 의미야
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_lifetonic_002 L33~33: 우리 스쿼드는 왜 이렇게
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_lifetonic_002 L36~36: 권유하는 사람이 많은 걸까?

### C1__186__004 (A5_0681)

- 원 rationale: 질문: 엔메가 바라보던 거대한 지도 위의 깜박이는 붉은색 영역과 타이밍을 놓칠 수 없다며 이미 시작됐다고 한 일은 무엇을 위한 것인가 / 답: 엔메가 찾던 대상의 위치를 특정해 미실리스 CEO 자리를 넘기고 직접 찾아가기 위한 위치 추적이었으며, 지도의 붉은 점으로 위치가 특정되자 엔메는 이틀 뒤 그곳으로 떠난다(project_matis_08 L60-L66) / 근거: project_matis_02 L159-L162의 거대한 지도 위 붉은색 영역과 타이밍 언급이 project_matis_08 L60-L66에서 같은 거대한 지도의 붉은 점 위치 특정과 엔메의 출발 선언으로 이어진다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — project_matis_02 L160~161: 거대한 지도 위에 붉은색 영역이 깜박이고 있었다. / 엔메: 이미 일은 시작됐어. 되돌리는 건 불가능하지.
- Neon record_whole:CLUE_TO_CLUE_ONLY — project_matis_08 L61~64: 에닉: 위치가 특정된 모양이군요. / 엔메: ···그래. / 엔메는 화면을 켜, 거대한 지도에 띄워져 있는 붉은 점을 바라보았다. / 엔메: 드디어··· 찾았지.

### C1__178__017 (A5_0689)

- 원 rationale: 질문: 백학이 편지를 전달하며 수행 중이라는 '아주 오래전에 맺은 계약'의 내용은 무엇인가 / 답: 방주 이주 당시 부모 없이 들어온 아이들에게 재단 이름으로 성인이 될 때까지 후원하는 대신 매년 방주의 변화를 기록한 편지를 보내도록 한 계약이다(good_world_06 L28, L34-L37) / 근거: 다음 장면에서 편지 수령인 사라가 재단과 맺은 계약의 내용을 직접 설명한다.

### C1__167__012 (A5_0693)

- 원 rationale: 질문: 방주 입구를 습격한 검은색 갑주의 '검은 헬레틱'은 어떤 존재인가 / 답: 함께 싸워왔던 동료 니케들과 같은 얼굴을 한, 한때 아군이었던 존재(ark_guardian_14 L48-51) / 근거: 이어지는 전투에서 스노우 화이트가 검은 헬레틱의 가려진 얼굴 너머로 동료 니케들과 같은 얼굴과 붉은 눈을 직접 확인한다(제시 쌍 P33).

### C1__065__020 (A5_0704)

- 원 rationale: 질문: 그레이브가 사명과 함께 '네가 보기에 너는 무엇으로 보이는가'라고 묻자 라피는 왜 크게 동요했나 / 답: 자신이 레드 후드의 껍데기만 흉내 내고 있었을 뿐 스스로 무엇을 위해 살아왔으며 자신이 무엇이고 무엇으로 보이는지 해답을 찾지 못하고 있었기 때문이다(main_32_14 L39-L43) / 근거: 라피가 그레이브의 질문 문구인 '나는 무엇으로 보이는가'를 그대로 되뇌며 해답을 찾지 못했다고 고백한다.
- Neon record_whole:NOT_A_REVEAL — main_30_09 L47~50: 그레이브: 거울, 봐라. / 그레이브: 거울에, 무엇이, 비치는가. / 그레이브: 네가 보기에, 너는. / 그레이브: 무엇으로, 보이는가.
- Neon record_whole:NOT_A_REVEAL — main_32_14 L42~43: 라피: 나는 무엇으로 보이는가. / 라피: ···그 해답을 찾지 못했어.

### D1__140__077 (A5_0726)

- 원 rationale: 상태: 델타가 붙잡힌 미란다를 금방 구해드리겠다고 말하고, 문서에 수리검을 던져 날리며 그것이 1억 크레디트였어도 미란다를 구했을 것이라 밝힌다 / 선후·근거: delta_ninjathief_02와 delta_ninjathief_03에서 미란다 구출 의지가 이어지며 다른 이야기 기록과는 순서 근거 없이 독립 기록으로 둔다
- Neon context_scope:WRONG_CONTEXT_SCOPE — delta_ninjathief_02 L86~86: ···다행히 델타는 나를 알아보지 못하는 것 같다.
- Neon context_scope:WRONG_CONTEXT_SCOPE — delta_ninjathief_03 L99~104: 델타: 말이 되는 소리를 하시지 말입니다. / 델타: 동료를 두고 물건을 선택하라니···. / 델타: 그것이 1억 크레디트였어도 미란다를 구했을 겁니다. / 미란다: 델타···! / 퀀시: 이야~ 우리 신입 열정이 대단한데? / 팬텀: 크흡··· 눈물 나는 동료애요.
- Neon context_scope:WRONG_CONTEXT_SCOPE — delta_ninjathief_04 L103~105: 팬텀: 자네가 수리검으로 날려버렸을 땐 조금 놀라긴 했지만···. / 팬텀: 그것 또한 동료를 위함이었으니, / 팬텀: 이 종이가 더 가치 있어지는 것 아니겠소?

### D1__124__065 (A5_0730)

- 원 rationale: 상태: 루주가 블랑을 누아르와 함께 행운의 상징이자 행운 그 자체로 여긴다고 거듭 말한다 / 선후·근거: jinx_player_14와 blabla_bunnyx777_005에서 같은 평가 진술을 되풀이해 한 기록에 묶는다
- Neon record_whole:SAME_STATE_SPLIT — jinx_player_05 L37~39: 루주: ···미안해. / 루주: 그리고 고마워. / 루주: 다음부터는 꼭 너희에게 먼저 이야기할게.
- Neon record_whole:SAME_STATE_SPLIT — jinx_player_10 L127~132: 블랑: 그날 운이 걱정되는 거라면, 우리가 있잖아. / 누아르: 마, 맞아. / 누아르: 그, 그날은 행운을 가득 충전해 줄게. / 루주: ···고마워, 하지만. / 루주: 얼마 전에, 동전이 바뀐 그날 깨달았어. / 루주: 늘 너희의 도움을 받을 수는 없다는 걸 말이야.
- Neon record_whole:SAME_STATE_SPLIT — jinx_player_14 L29~32: 루주: 물론··· 너희는 예외야. / 블랑: 응? / 누아르: 우, 우리는 왜? / 루주: 너희는 행운의 상징 그 자체니까.

### D1__212__010 (A5_0739)

- 원 rationale: 상태: 시그널이 에피넬을 같은 동료라고 지칭한다 / 선후·근거: blabla_scouting_006 L119-L127에서 현재 시점의 쌍방 동료 관계를 말하며 앞선 기록이 없어 initial로 둔다
- Neon record_whole:SAME_STATE_SPLIT — blabla_scouting_006 L120~120: 지금 에피넬의 보드 선수권 결승전을 보고 있었어요
- Neon record_whole:SAME_STATE_SPLIT — blabla_scouting_006 L126~126: 같은 동료를 응원하는 거니까요!
- Neon record_whole:SAME_STATE_SPLIT — blabla_scouting_006 L144~144: 다 같이 에피넬을 응원하러 가자!
- Neon record_whole:SAME_STATE_SPLIT — blabla_scouting_006 L153~153: 오ㅓㅓ 네네!!

### C1__184__014 (A5_0742)

- 원 rationale: 질문: 섬의 돌기둥 등에 왜 이런 벽화가 남아 있는가 / 답: 옛날 이 섬에 살며 아일랜드 이터를 묶어두려 했던 거주자들이 남긴 흔적임(wave_to_you_24 L21-L24) / 근거: 라피가 섬 군데군데 그려져 있던 벽화를 직접 언급하며 옛 거주자들이 아일랜드 이터를 구속하려 한 흔적으로 정리한다.
- Neon record_whole:NOT_A_REVEAL — wave_to_you_08 L96~96: 신데렐라: 이런 그림이 여기에 왜 그려져 있을까?
- Neon record_whole:NOT_A_REVEAL — wave_to_you_24 L19~24: 라피: 이유는 알 수 없어. 하지만···. / 라피: 이 섬엔 등대가 있잖아. / 라피: 군데군데 벽화같은 것도 그려져 있었고. / 라피: 분명 옛날에는 누가 이 섬에 살았다는 이야기겠지. / 라피: 지금 이 정보로 추측할 수 있는 건. / 라피: 그들이 모종의 이유로 인해 아일랜드 이터를 여기에 묶어두려 했다, 정도겠네.

### D1__198__022 (A5_0744)

- 원 rationale: 상태: 국가안보메일이 기업 연합이 뉴스에서 개당 천만 명의 인원을 수용할 수 있고 단기간에는 만들어낼 수 없는 초거대 쉘터 방주의 존재를 밝혔다고 전한다 / 선후·근거: 메일 작성 이전에 뉴스에서 밝힌 일을 전하며 실제 발표 장면이 없으므로 과거 독립 기록으로 둔다

### C1__028__024 (A5_0745)

- 원 rationale: 질문: 작성자가 올린 실탄도 통하지 않는 초대형 외계인 목격담은 댓글의 의심처럼 주작인가 실제 사태인가 / 답: 주작이 아닌 실제 사태로 확인되어 게시글이 성지가 되었으며 실탄은커녕 대함 미사일도 통하지 않는 상황에 이르렀다(UFO챈.zip_02 L2-L8) / 근거: UFO챈.zip_01의 작성자가 UFO챈.zip_02에서 앞선 외계인 글이 성지가 되었다고 밝히고 댓글도 실탄과 대함 미사일이 안 통한다며 사실임을 뒷받침한다.
- Neon record_whole:NOT_A_REVEAL — UFO챈.zip_01 L2~4: 전에 외계인 봤다고 올린 챈러임. / 그때 본건 소형차만한 사이즈였는데 이번건 급이 다름. / 소형 빌라만한 사이즈인데 실탄으론 기스도 안남.
- Neon record_whole:NOT_A_REVEAL — UFO챈.zip_02 L2~2: 지금은 성지가 된 외계인 글 올린 챈러임.
- Neon record_whole:NOT_A_REVEAL — UFO챈.zip_02 L8~8: ㄴ ㅇㅇ 이말이 맞음 실탄은커녕 대함 미사일도 안통하니

### D1__131__014 (A5_0751)

- 원 rationale: 상태: 앵커가 전부터 지금까지 전초기지 사람들 중 주인님인 지휘관만 감지된다며, 마스트에게 물어보니 훌륭한 메이드의 상징인 메이드 파워로 연결돼서 그런 것이라고 들었다고 말한다 / 선후·근거: 연표 번호가 없는 radio_tower_07의 독립 장면이라 다른 이야기와의 선후 근거가 없다

### C1__082__021 (A5_0777)

- 원 rationale: 질문: 스톨 3세는 왜 눈이 침침하고, 깜빡이는 전등을 보며 눈을 끔뻑여 조금이라도 많은 빛을 눈에 담으려 하는가 / 답: 시력이 많이 나빠져 있었고, 최근 괜찮다며 그 사실을 숨기고 있었다(main_43_10 L38-L40) / 근거: 같은 인물 스톨 3세가 프리 랫에게 손을 잡아 달라며 "나 눈이 많이 나빠졌어"라고 직접 털어놓고, 프리 랫이 "최근 괜찮다더니"라고 받는다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_43_06 L21~21: 격하게 움직였더니 기침이 심해진다. 눈도 침침하다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_43_06 L41~42: 스톨 3세는 멍하니 깜빡이는 전등을 바라본다. / 눈을 끔뻑이며 조금이라도 많은 빛을 눈에 담으려 한다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_43_10 L38~40: 스톨 3세: 나 눈이 많이 나빠졌어. / 프리 랫: ··· ···. / 프리 랫: 최근 괜찮다더니.

### C1__062__029 (A5_0787)

- 원 rationale: 질문: 라피가 '넌 누구지? 정체가 뭐냐'고 물은 관을 멘 인물(???)은 누구인가 / 답: 자신을 '그레이브'라 부르라고 밝힌 인물이다(main_30_08 L20-L21) / 근거: 관을 메고 단어를 끊어 말하던 같은 인물이 라피에게 자신의 이름을 그레이브라고 직접 밝힌다.
- Neon record_whole:NOT_A_REVEAL — main_30_08 L3~3: ???: 이름, 잊었, 다.
- Neon record_whole:NOT_A_REVEAL — main_30_08 L20~21: 그레이브: ···그레이브. / 그레이브: 그렇게, 불러, 라.
- Neon record_whole:NOT_A_REVEAL — main_30_08 L29~29: 그레이브: 모두, 대답, 못 한다.

### D1__143__007 (A5_0789)

- 원 rationale: 상태: 노라는 결국 결혼은 하지 못해 미혼이 맞다고 밝힌다 / 선후·근거: terminus_ticket_18에서 과거 결혼 불발을 말하나 시점을 특정할 수 없어 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — terminus_ticket_18 L94~96: 솔린: 유부녀였어?! / 솔린: 분명 미혼이라고 했었잖아! / 노라: 그래, 미혼이 맞아. 나는 결혼은 못 했으니까.

### C1__228__008 (A5_0807)

- 원 rationale: 질문: 직찍 영상 속에서 크로우는 왜 시민들이 죽어가는 테러 현장에서 이레귤러처럼 아무 행동도 하지 않고 방관했는가 / 답: 이레귤러여서가 아니라 과거 니케들의 불행을 막을 힘이 있었음에도 방관한 시민들과 같은 '방관'의 죄를 행하고 스스로 단죄받기 위해서였다(crow_03 L130-L141) / 근거: crow_03 L136-L137에서 직찍 영상 속 젊은 여자의 대사를 그대로 회상하며 크로우의 무행동이 의도적 방관이었음을 밝힌다.

### C1__047__028 (A5_0809)

- 원 rationale: 질문: 지휘관이 여기가 어디냐고 물었을 때 앨리스가 말한 '나쁜 하트 여왕 때문에 얼어버린 세계'는 실제로 어디이며 무엇을 가리키는가 / 답: 언리미티드 스쿼드가 활동하는 지상의 북부 설원 지대이며, 앨리스가 하트 여왕 측이라 부르는 대상은 북부 연구 시설까지 차지한 랩쳐다(main_05_07 L15-24) / 근거: 앨리스를 잠시 물린 뒤 루드밀라가 동화풍 비유를 걷고 이곳의 실제 위치(북부)와 랩쳐에게 시설을 빼앗긴 현실을 다시 설명한다.
- Neon record_whole:NOT_A_REVEAL — main_05_04 L54~54: 앨리스: 이곳은 나쁜 하트 여왕 때문에 얼어버린 세계에요.
- Neon record_whole:NOT_A_REVEAL — main_05_07 L18~19: 루드밀라: [지상에서 길을 잃었다면 북부로 가라.] 는 말을 들어본 적 있을 거다. / 루드밀라: 우리 언리미티드가 있기 때문이지.
- Neon record_whole:NOT_A_REVEAL — main_05_07 L23~24: 루드밀라: 연구 시설은 랩쳐의 것이 되었다. 외부는 물론 내부까지 모두. / 루드밀라: 덕분에 우린 집을 잃고 떠도는 신세지.

### C1__078__032 (A5_0819)

- 원 rationale: 질문: 레비아탄조차 몰랐던 거대화 능력을 지즈는 왜 지금까지 쓰지 않고 숨겨왔는가 / 답: 거대화하지 못하는 레비아탄을 배려해 숨겨왔던 것이다(main_40_10 L18-L20) / 근거: 직후 장면에서 레비아탄이 '지즈, 거대화할 수 있었네. 그런데도 지금까지 하지 않은 건··· 아마··· 나를 위해서···'라고 직접 짚는다.
- Neon record_whole:NOT_A_REVEAL — main_40_09 L91~92: 레비아탄: 너··· 할 수 있었구나. / 레비아탄: 거대화.
- Neon record_whole:NOT_A_REVEAL — main_40_10 L18~20: 레비아탄: 지즈, 거대화할 수 있었네. / 레비아탄: 그런데도 지금까지 하지 않은 건···. / 레비아탄: 아마··· 나를 위해서···.
- Neon record_whole:NOT_A_REVEAL — main_40_10 L24~26: 레비아탄: 그러니까, 나랑 사과 먹고 일어나줘. / 레비아탄: 나는 어떻게 되어도 좋으니까···. / 레비아탄: 지즈를··· 구해줘.

### C1__248__009 (A5_0822)

- 원 rationale: 질문: 침식에 당했다는 생존자 니케가 왜 마비되지 않고 허공을 향해 같은 말만 반복하는가 / 답: 단순 마비를 일으키던 침식이 변화해 침식 직전에 했던 말이나 행동을 반복하게 되는 이상 침식 반응이 나타났기 때문이다(rapunzel_puregrace_02 L6-L11) / 근거: 라푼젤이 최초로 발견된 허공에 같은 말을 반복한 니케를 직접 지칭하며 추가 사례 15명과 함께 증상을 정리한다.
- Neon record_whole:NOT_A_REVEAL — rapunzel_puregrace_02 L7~11: 라푼젤: 이후에 저희 쪽에서 발견된 이상 침식 반응을 일으킨 자매님들은 총 15명. / 라푼젤: 말뿐만 아니라, 행동을 반복하는 분들도 계셨죠. / 라푼젤: 그 말과 행동에 딱히 규칙은 없는 것 같아요. / 라푼젤: 지금 예상하고 있는 건, / 라푼젤: 침식 직전에 했던 말이나 행동을 반복적으로 하게 되는 것 같다- 예요.

### C1__152__025 (A5_0850)

- 원 rationale: 질문: 콤은 왜 이 도시에서 재가동한 직후 '아, 여기는. 돌아온 건가'라고 말했는가 / 답: 과거 탈주한 콤과 동료들을 중년 헤르민 일행이 이 도시의 벙커에 받아주어 함께 지냈던 곳이기 때문이다(memories_teller_22 L27-L30) / 근거: 콤의 과거 기억에서 중년 헤르민의 벙커에 머물렀던 경위가 드러난다.
- Neon record_whole:NOT_A_REVEAL — memories_teller_05 L72~73: 콤: ···아, 여기는. / 콤: 돌아온 건가.
- Neon record_whole:NOT_A_REVEAL — memories_teller_05 L82~85: 콤: ···너희는, 방주에서 온 건가? / 라피: ···방주에 대해 알아? / 콤: 그래. 나는 안다. 잘 안다. / 콤: 다시 묻겠다. 너희는 방주에서 온 건가?
- Neon record_whole:NOT_A_REVEAL — memories_teller_22 L28~30: 콤: 탈주한 우리를 받아줬다. / 콤: 머물 곳 제공하고, 음식 제공했다. / 중년 헤르민: 뭐··· 니케 분들이랑 로봇이라 음식은 크게 안 드니까요.

### D1__206__020 (A5_0854)

- 원 rationale: 상태: 수상한 개발자가 지휘관을 친구라고 부르며 반갑게 안부를 묻는다 / 선후·근거: d_02 현재 대화에서 친구 지칭으로 드러난다
- Neon record_whole:SAME_STATE_SPLIT — d_02 L96~97: ???: 와! 친구! 여기서 다 만나네. / ???: 잘 지냈어?
- Neon record_whole:SAME_STATE_SPLIT — d_02 L105~107: ???: 요즘 통 안 보여서 걱정했잖아. / 수상한 개발자: 아, 이번에 마약 칩을 새로 개발했어. / 수상한 개발자: 네가 아이디어를 제공해준 덕분이야!
- Neon record_whole:SAME_STATE_SPLIT — d_02 L155~156: 수상한 개발자: 아! 맞다 친구! 내가 마약 칩 이름을 안 알려 줬네! / 수상한 개발자: 이번 마약 칩 이름은 마약 바나나칩이야!

### C1__272__015 (A5_0860)

- 원 rationale: 질문: 호수로 가는 길을 잊은 7호 앞 상점 구역 근처에 나타난 검은 고양이는 어떤 존재인가 / 답: 과거 호수로 가는 길을 알려주었다고 마리안이 말했던 구도심의 고양이다(fading_affection_3110 L3-L6) / 근거: fading_affection_3109에서 고양이를 본 직후 이어지는 3110에서 7호가 마리안의 말을 떠올리며 그 고양이임을 알아보고 따라간다.

### D1__162__027 (A5_0863)

- 원 rationale: 상태: 드라마 속 로잘린이 올란도 앞에서 실리아를 자신의 친구라고 부른다 / 선후·근거: 같은 이야기에서 이어 시청하는 드라마 다음 전개(signal_04)에서 앞 기록 D1__162__026에 이어 로잘린도 친구 관계를 확인한다
- Neon prev_link_ids:ROLEPLAY_LINKED_TO_CANON — signal_04 L21~21: 로잘린: [시, 실리아? 제 친구 실리아요?]
- Neon prev_link_ids:ROLEPLAY_LINKED_TO_CANON — signal_04 L29~29: 시그널: 흐에에··· 드라마 보면서 대리만족하려고 했는데. 전개가 망했어!

### D1__196__026 (A5_0876)

- 원 rationale: 상태: 라피가 최근 자원 채집 부대에서 소속된 니케들이 규율을 어기고 지상의 자원을 숨겨 즉결 처분 당했으며 처분 당시 니케들의 저항으로 담당 지휘관이 다리를 다쳤다고 전한다 / 선후·근거: 트레저_헌터_03 L56-L57·L61-L62에서 최근 일어난 처분 사건을 전언으로 말하며 성립 장면을 특정할 수 없어 standalone으로 둔다
- Neon subject:WRONG_SUBJECT — 트레저_헌터_03 L56~56: 라피: 최근 자원 채집 부대에서 사고가 있었더군요.
- Neon subject:WRONG_SUBJECT — 트레저_헌터_03 L57~57: 라피: 소속된 니케들이 규율을 어기고 지상의 자원을 숨겨 즉결 처분 당했다고 합니다.
- Neon subject:WRONG_SUBJECT — 트레저_헌터_03 L61~62: 라피: 처분 당시 니케들의 저항으로 / 라피: 담당 지휘관은 다리를 다쳤다고 하더군요.
- Neon subject:WRONG_SUBJECT — 트레저_헌터_03 L194~194: 내가 다 죽였는데?

### C1__107__009 (A5_0879)

- 원 rationale: 질문: 첫 장만 확인한 해적 맥의 '해적 일지'에는 무엇이 기록되어 있으며 왜 오션 하이웨이 호가 일행의 지도가 가리킨 곳에 있었는가 / 답: 해적 맥 역시 일행이 가진 것과 같은 지도('바다의 신이 남겨놓았다는 보물의 지도')를 찾아 그 보물을 찾으러 항해에 나섰다는 기록이 적혀 있다(golden_ship_11 L5-L13) / 근거: 이어지는 장면에서 해적 일지 본문을 읽으며 해적 맥이 찾은 지도가 일행의 지도와 같음을 확인한다.
- Neon record_whole:NOT_A_REVEAL — golden_ship_10 L44~44: 노트의 첫 장에 [해적 일지]라고 적혀 있었다.
- Neon record_whole:NOT_A_REVEAL — golden_ship_10 L63~63: 마스트: 해적 맥의 오션 하이웨이 호요!
- Neon record_whole:NOT_A_REVEAL — golden_ship_11 L5~5: [실은 얼마 전에 바다의 신이 남겨놓았다는 보물의 지도를 찾았다.]
- Neon record_whole:NOT_A_REVEAL — golden_ship_11 L11~11: 앵커: 우리가 갖고 있는 지도 아니야?
- Neon record_whole:NOT_A_REVEAL — golden_ship_11 L20~20: 그렇다는 건 이 일지에 황금 배의 힌트도 있을 수 있다는 거네?

### C1__212__003 (A5_0885)

- 원 rationale: 질문: 단순 유기물만으로는 재료가 부족해 구축이 중단되었다면 어떤 환경에서 구축 재료가 충족되는가 / 답: 무너진 도시(NJK 2.00)처럼 인공 구조물이 있는 환경에서 재료가 풍부해 구축에 성공한다(말뚝프로젝트보고서_03 L4) / 근거: 같은 말뚝 프로젝트 no.30 테스트를 이어 간 후속 보고(no.30-1)로서 앞선 재료 부족 중단에 대한 구축 성공 조건을 직접 밝힌다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — 말뚝프로젝트보고서_02 L7~7: SBV 85.1 / 재료 수급을 위하여 양분이 풍부한 숲으로 이동 - 구축 진행 중 강제 중단.
- Neon record_whole:CLUE_TO_CLUE_ONLY — 말뚝프로젝트보고서_02 L10~10: 비고 : 단순 유기물만으로는 재료 부족 확인.
- Neon record_whole:CLUE_TO_CLUE_ONLY — 말뚝프로젝트보고서_03 L4~4: NJK 2.00 / 무너진 도시 - 구축 성공 / 재료 풍부

### D1__204__018 (A5_0891)

- 원 rationale: 상태: 엔더슨이 루드밀라가 방주에 오는 것을 꺼려 한다고 말한다 / 선후·근거: ludmilla_00 L60~L62, L80~L83의 며칠 전 회상에서 엔더슨이 편지 전달을 지시하며 루드밀라가 방주 방문을 꺼린다고 설명하나 성립 시점은 특정되지 않는다
- Neon relation_type:WRONG_RELATION_TYPE — ludmilla_00 L83~83: 엔더슨: 그녀는 방주에 오는 걸 꺼려 해서 말이지.
- Neon temporal_anchor:ANCHOR_INVALID — ludmilla_00 L60~62: 며칠 전 / 엔더슨: 자, 이걸 받게. / 엔더슨에게 편지를 받았다.
- Neon temporal_anchor:ANCHOR_INVALID — ludmilla_00 L83~83: 엔더슨: 그녀는 방주에 오는 걸 꺼려 해서 말이지.
- Neon anchor:ANCHOR_INVALID — ludmilla_00 L60~60: 며칠 전

### D1__184__034 (A5_0905)

- 원 rationale: 상태: 관리자 스윗 조니가 프리바티에게 자신이 업그레이드되어 지금의 자신은 스윗 조니 Ver.2.14이며 편하게 조니라고 불러도 된다고 말한다 / 선후·근거: romantic_valentine_14에서 확인된다

### D1__208__001 (A5_0912)

- 원 rationale: 상태: 츠바이는 에테르가 직접 감독하는 강당 자습을 기피한다 / 선후·근거: 00장면에서 불참자는 학교 강당에서 자습하며 에테르가 직접 감독한다는 말을 듣자 불참 의사를 거두고, 에테르 연구원이 직접 감독한다고만 안 했어도 강당 자습을 택했을 것이라고 밝힌다
- Neon relation_type:WRONG_RELATION_TYPE — zwei_00 L61~61: 츠바이: ···하지 않을게요.
- Neon relation_type:WRONG_RELATION_TYPE — zwei_00 L100~101: 츠바이: 아무튼 에테르 연구원님이 직접 감독한다고만 안 했어도, / 츠바이: 강당에서 자습하는 걸 택했을 테니까.

### D1__145__072 (A5_0913)

- 원 rationale: 상태: 엘리시온 사가 기술력 과시로 최강의 전함 어드마이어 호를 만들자 중앙 정부가 한 회사가 그런 큰 힘을 독점하게 둘 수 없어 어드마이어 호를 헐값에 사들였다고 헬름이 말한다 / 선후·근거: 성립 시점과 다른 이야기 기록과의 선후가 특정되지 않아 독립 과거 기록으로 둔다

### C1__269__004 (A5_0924)

- 원 rationale: 질문: 임무 지역 밖으로 도망친 마리안과 지휘관 앞에 나타나 두 사람을 쏘고 '자유로운 나비'로 남은 마리아는 어째서 그곳에 있었나 / 답: 이전에 마리아가 죽음의 굴레를 넘어 산을 향해 달려 창살(임무 지역) 밖으로 탈출했기 때문(fading_affection_9101 L4-L8) / 근거: 두 히든 엔딩 모두 산 너머 임무 지역 밖 탈출을 다루며 '자유를 갈망한 나비'와 '자유로운 나비'로 같은 탈출 개체 마리아를 직접 받아 지칭한다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — fading_affection_9101 L7~8: 두 눈 한가득 눈물을 매단 채, 자유를 갈망한 나비가, 마침내 창살 밖으로 날아올랐다. / 더 이상 마리아 박사의 목소리가 들려오지 않았다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — fading_affection_9201 L16~17: "전 자유로워질 거예요." / 이윽고 자유로운 나비는 하나만 남아,

### D1__166__094 (A5_0938)

- 원 rationale: 상태: 메카 시프티가 메카미 시프티를 압도한 뒤 자기 말을 잘 듣도록 적절히 교육과 개조를 병행했다고 밝힌다(fool_metal_panic_13 L69·L77) / 선후·근거: 말한 장면 이전에 있었던 제압과 개조라는 것만 알 수 있고 그 시점은 원문이 특정하지 않아 독립 기록으로 둔다
- Neon temporal_anchor:ANCHOR_INVALID — fool_metal_panic_13 L74~74: ···뭔가 좀 고분고분해진 느낌이네.
- Neon temporal_anchor:ANCHOR_INVALID — fool_metal_panic_13 L77~77: 메카 시프티: 제 말을 잘 듣도록 적절히 [교육]과 [개조]를 병행했기 때문입니다.
- Neon temporal_anchor:ANCHOR_INVALID — fool_metal_panic_13 L89~90: 메카 시프티: 자. 엎드리세요. / 메카미 시프티: 으으··· 예···.
- Neon anchor:ANCHOR_INVALID — fool_metal_panic_13 L2~2: 메카 시프티와 메카미 시프티의 결전은 어찌 되든 상관없기에 방으로 돌아왔다.
- Neon anchor:ANCHOR_INVALID — fool_metal_panic_13 L69~70: 메카 시프티: 당연히 제가 압도했습니다. / 메카 시프티: 열등종인 당신에게도 폐를 끼친 것 같아 사죄를 하라고 데려왔습니다.
- Neon anchor:ANCHOR_INVALID — fool_metal_panic_13 L77~77: 메카 시프티: 제 말을 잘 듣도록 적절히 [교육]과 [개조]를 병행했기 때문입니다.

### C1__231__012 (A5_0939)

- 원 rationale: 질문: 기억을 잃기 전 인간 시절의 루드밀라는 뇌를 돌려주고 싶을 만큼 로열에서의 삶을 소중하게 여겼는가 / 답: 그렇지 않았다. 과거의 루드밀라는 최초의 니케 갓데스를 알게 되자 자신의 로열로서의 삶이 기생충처럼 느껴져 그들을 찾기 위해 로열과 인간이기를 스스로 포기했다(ludmilla_03 L4-L9) / 근거: ludmilla_02 L186-L188에서 루드밀라가 기억나지 않는다고 한 인간 시절 로열에 대한 태도가 ludmilla_03 L4-L7의 과거 서술로 직접 밝혀진다.
- Neon record_whole:NOT_A_REVEAL — ludmilla_02 L194~195: 루드밀라: 이 몸은 마지막 남은 이 과거의 끈을. / 루드밀라: 포기하고 싶지 않다.
- Neon record_whole:NOT_A_REVEAL — ludmilla_03 L5~6: 갓데스라는 최초의 니케를 알게 되자. / 자신의 삶이 기생충처럼 느껴져 그들을 찾기 위해 인간이기를 포기할 만큼.
- Neon record_whole:NOT_A_REVEAL — ludmilla_03 L11~13: 스스로 버렸던 로열이. 가문만이. / 이 몸을 멍청하다 비난했던 그들의 분노만이. / 과거의 자신을 이어주는 끈이 될 줄은.
- Neon supporting_evidence:QUOTE_CONTEXT_DISTORTED — ludmilla_02 L186~187: 루드밀라: 루드밀라가 뇌를 돌려주고 싶을 만큼. / 루드밀라: 그들을 소중하게 생각했었는지.
- Neon supporting_evidence:QUOTE_CONTEXT_DISTORTED — ludmilla_03 L5~6: 갓데스라는 최초의 니케를 알게 되자. / 자신의 삶이 기생충처럼 느껴져 그들을 찾기 위해 인간이기를 포기할 만큼.

### D1__164__084 (A5_0950)

- 원 rationale: 상태: 마르차나가 지휘관에게 오늘 수업이 끝난 뒤 라이가 직접 골랐다는 하트 모양을 강조하며 자신에게 초콜릿을 주었다고 전한다 / 선후·근거: blabla_marciana_001 L77-L88 메신저 대화 이전에 있었던 일로 marciana 에피소드들과 작중 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_marciana_001 L78~78: 오늘 수업 끝나고 라이가 저에게 초콜릿을 줬습니다.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_marciana_001 L87~87: 직접 골랐다는 하트 모양을 강조하더라고요.
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — blabla_marciana_001 L93~93: 하지만 여러 개를 받아서 다 먹지는 못했습니다.

### C1__088__030 (A5_0963)

- 원 rationale: 질문: 온리 원과 격돌한 [그것]의 정체는 누구인가 / 답: 퀸(main_46_11 L151-L153) / 근거: 전투 현장에 있던 레비아탄이 에덴에 도착해 상대가 퀸이었음을 직접 확인한다.
- Neon record_whole:NOT_A_REVEAL — main_46_08 L54~55: [그것]은 이 바디를 가진 이후 처음으로 / 방어 자세를 취했다.
- Neon record_whole:NOT_A_REVEAL — main_46_11 L151~153: 레비아탄: 그럴 필요 없어. 만났으니까. / 레비아탄: ··· ···. / 레비아탄: 그래. 그게 퀸이었구나. 어쩐지···.

### D1__212__026 (A5_0964)

- 원 rationale: 상태: 머스탱이 그때 데려갔던 음침한 남자의 처벌을 일단 Coin Rush에서 근무하며 봉사하는 것으로 합의했고 현재 인턴십을 진행 중이라고 밝힌다 / 선후·근거: blabla_bunnyx777_004 L30-L35·L45-L47·L123-L125에서 현재 근무·인턴십 진행 중임이 확인되며 앞선 기록이 없어 initial로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — blabla_bunnyx777_004 L34~34: 처벌은 일단 Coin Rush에서 근무하면서 봉사를 하는 것으로 합의했답니Da
- Neon relation_type:WRONG_RELATION_TYPE — blabla_bunnyx777_004 L124~124: And 현재 internship을 진행중인데 매우 성과가 좋은 상태입니Da

### D1__129__027 (A5_0966)

- 원 rationale: 상태: 남자 기자가 평소 선한 이미지를 쌓아오고 한층 업그레이드된 무장으로 돌아온 드레이크가 왜 그레이트 히어로라고 불리게 되었는지 알 수 있었던 모금 행사였다고 전한다 / 선후·근거: 이전부터 드레이크가 그레이트 히어로라 불리게 된 배경을 말한 것으로 별칭 성립 시점은 특정되지 않는다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — drake_greatvillain_04 L24~24: 남자 기자: 한층 업그레이드된 무장을 입고 돌아온 드레이크가, 왜 그레이트 히어로라고 불리게 되었는지 알 수 있었던 행사였습니다.

### D1__158__017 (A5_0977)

- 원 rationale: 상태: 블랑이 코인 러시에서 쌍둥이 언니 누아르와 폴댄스 공연을 한다고 말한다 / 선후·근거: 제3자인 블랑의 진술이며 다른 이야기 기록과 선후 근거가 없어 독립으로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — blabla_blanc_001 L68~68: 저는 코인 러시에서
- Neon relation_type:WRONG_RELATION_TYPE — blabla_blanc_001 L71~71: 누아르 언니랑 폴댄스 공연을 해요!

### C1__108__007 (A5_0979)

- 원 rationale: 질문: 소규모 조력 발전소에서 끌어온 전기만으로는 거대한 크라켄을 살릴 만큼 양이 되지 않았을 텐데 크라켄은 어떻게 가동되고 있는가 / 답: 실제로 동력이 별로 없어 눈만 떴을 뿐 최상의 상태가 아니며, 일행을 먹이로서 가둬둔 상태다(sea_you_again_16 L54-L59) / 근거: 같은 인물 리타가 '작은 소규모 발전소에서 전기를 끌어올려 놓은 상태'라는 앞선 사실을 직접 받아 동력이 부족해 최상의 상태가 아니라고 설명한다.
- Neon record_whole:NOT_A_REVEAL — sea_you_again_10 L131~132: 리타: 근처에 있는 소규모 조력 발전소에서 전기를 끌어온 거라, 저 큰 덩치를 살릴 만큼의 양이 되지는 않았을 텐데. / 리타: 이상하구나.
- Neon record_whole:NOT_A_REVEAL — sea_you_again_16 L54~59: 리타: 아니, 별로 없을 게다. / 리타: 이 섬은 작은 소규모 발전소에서 전기를 끌어올려 놓은 상태니까. / 리타: 눈은 떴지만 최상의 상태일 수는 없겠지. / 리타: ···이것 때문에 우리를 가둬둔 건가 싶기도 하구나. / 페퍼: 그 말씀은···. / 리타: 저 녀석은 우리를 [먹이]로서 가둬둔 것 같다.

### C1__157__022 (A5_0982)

- 원 rationale: 질문: 다른 랩쳐의 코어를 먹고 변형하며 무리로 포위 공격하는 이 특수 랩쳐들은 무엇인가 / 답: 스카우팅 스쿼드가 조사 대상 특수 개체로서 임시 명칭 '프레데터(포식자)'를 붙인 개체다(absolute_15 L25-31) / 근거: 은화가 '대체 이것들은'이라며 의문을 품었던 지하 시설의 특수 개체를 시그널이 '프레데터'라고 명명해 알려 준다.
- Neon record_whole:NOT_A_REVEAL — absolute_13 L33~36: 은화: 랩쳐가··· 랩쳐의 코어를 먹는다고···? / 우득. 우드득. / 코어를 먹은 랩쳐의 몸 이곳저곳이 뒤틀리며 변형되기 시작했다. / 은화: 대체 이것들은···.
- Neon record_whole:NOT_A_REVEAL — absolute_15 L28~31: 엠마: [프레데터]? / 시그널: 이번 임무의 조사 대상인, / 시그널: 특수 개체에게 임시로 붙인 명칭이에요···. / 엠마: 포식자라···.

### D1__158__016 (A5_0986)

- 원 rationale: 상태: 루주가 코인 러시에서 블랑과 누아르의 무대는 그날의 하이라이트라고 평가한다 / 선후·근거: 제3자인 루주의 평가 진술이며 다른 이야기 기록과 선후 근거가 없어 독립으로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — rouge_00 L14~15: 루주: 물론이죠. / 루주: 코인 러시에서 블랑과 누아르의 무대는, 그날의 하이라이트라고 말할 수 있으니까요.

### D1__184__036 (A5_0989)

- 원 rationale: 상태: 리타가 봄에 열리는 [화목제]의 명칭이 오래전에 바뀌어 이제는 [스프링 페스타]라 부른다고 말한다 / 선후·근거: for_rest_00에서 확인된다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — for_rest_00 L56~59: 리타: 슬슬 [화목제]가 열리겠구나. / 리타: 아니지, 아니야. / 리타: 이젠 [스프링 페스타]라 부르던가. / 리타: 명칭이 바뀐 지 오래되었는데도, 여전히 입에 안 붙는단 말이지.
- Neon target:WRONG_TARGET — for_rest_00 L56~59: 리타: 슬슬 [화목제]가 열리겠구나. / 리타: 아니지, 아니야. / 리타: 이젠 [스프링 페스타]라 부르던가. / 리타: 명칭이 바뀐 지 오래되었는데도, 여전히 입에 안 붙는단 말이지.

### D1__197__006 (A5_0993)

- 원 rationale: 상태: 저스틴이 리페어 센터가 중앙 정부의 시선을 항상 받고 있어 그들의 눈을 피해 활동한다고 말하며 중앙 정부의 상시 감시를 진술한다 / 선후·근거: 저스틴_00 L186-191에서 아우터 림 의료지원 사정을 설명하며 말한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — 저스틴_00 L187~187: 그리고 리페어 센터는 중앙 정부의 시선을 항상 받고 있습니다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — 저스틴_00 L190~190: 저는 그들의 눈을 피해 아우터 림 사람들에게 의료지원을 하고 있습니다.

### C1__270__002 (A5_0999)

- 원 rationale: 질문: 침식된 마리안이 지휘관을 뿌리치고 '가야 해요'라며 앞으로 나아가려 한 대상은 무엇인가 / 답: 멀리서 뻗어온 블랙스미스의 촉수를 향해 손을 뻗어 끌려가려 한 것이다(fading_affection_7202 L9-L10) / 근거: fading_affection_2222에서 곧장 이어지는 엔딩 장면(fading_affection_7202)에서 같은 대사를 반복하며 촉수를 향해 손을 뻗는다.
- Neon record_whole:NOT_A_REVEAL — fading_affection_2222 L3~3: 마리안이 [REDACT]지휘관을[/REDACT]남자를 뿌리치고 앞으로 나아간다.
- Neon record_whole:NOT_A_REVEAL — fading_affection_7202 L9~10: "가가가가야야야야야해해해해요요요···." / 마리안이 촉수를 향해 손을 뻗는다.
- Neon record_whole:NOT_A_REVEAL — fading_affection_7202 L23~23: 마리안은 블랙스미스의 촉수에 끌려가며, 그 모습을 무감각하게 바라보았다.

### C1__237__003 (A5_1002)

- 원 rationale: 질문: 지휘관 외에 오늘 산타(엠마)를 찾은 사람들은 왜 산타를 찾았나 / 답: 앤과 라피·아니스·네온이 여는 크리스마스 파티와 관련해 엠마에게 미리 연락한 것이었다(anne_miraclefairy_01 L16-L19) / 근거: 앞 장면에서 오늘따라 산타를 찾는 사람들이 많다며 얼버무렸던 엠마가 앤에게서 크리스마스 파티 이야기를 듣고 그래서 그런 연락을 한 거였구나라고 직접 받아 말한다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — anne_miraclefairy_00 L140~140: 어머 오늘따라 산타를 찾는 사람들이 많네^^~
- Neon record_whole:CLUE_TO_CLUE_ONLY — anne_miraclefairy_00 L152~152: 아무것도 아니야~
- Neon record_whole:CLUE_TO_CLUE_ONLY — anne_miraclefairy_01 L19~21: 엠마: 아하~ 그래서 그런 연락을 한 거였구나~ / 엑시아: 대충- 예상은 했습니다만- / 엑시아: 일이 어떻게 된 건지 알겠군요-
- Neon record_whole:CLUE_TO_CLUE_ONLY — anne_miraclefairy_01 L26~27: 엠마: 후후, 아무것도 아니야. / 엑시아: 뉴비-는 아무것도 몰라도 됩니다-

### DI2__006__059 (A5_1006)

- 원 rationale: 상태: 키리가 지금까지 자신은 행정 업무만 주로 맡아 왔고 특별한 상황이 아닌 이상 현장은 폴리와 미란다가 담당해 왔다며 역할 분담을 설명한다 / 선후·근거: 발화 시점 이전부터 이어진 업무 분담을 말하나 성립 시점을 특정할 수 없어 독립으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — reborn_evil_24 L57~60: 키리: 지금까지 전 행정 업무만 주로 맡아왔고··· / 키리: 특별한 상황이 아닌 이상, 현장은 폴리랑 미란다가 담당해 왔거든요···. / 키리: 인류를 구한다는··· / 키리: 이런 거창한 일은 제가 아니라 다른 분이 맡는 편이···.

### D1__161__060 (A5_1014)

- 원 rationale: 상태: 신이 자신과 길티가 갱생관 출신이라 보통 사람들이 무서워하고 편견과 낙인이 있다고 말한다 / 선후·근거: 메신저 대화 이전의 갱생관 수감 출신 이력을 말하며 구체 시점이 없어 독립 기록으로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — blabla_sin_002 L51~51: 갱생관 출신이라고 하면 엄청 무서워하잖아 -▣-
- Neon relation_type:WRONG_RELATION_TYPE — blabla_sin_002 L57~57: 나나 길티에 대한 편견과 낙인도 다 녹아 없어질 것 같아서~~!

### D1__187__033 (A5_1016)

- 원 rationale: 상태: D가 [블레이즈 아웃] 스쿼드를 방주의 전염병 대응책 정도라고 설명한다 / 선후·근거: reborn_evil_10에서 처음 확인되는 D의 설명이다
- Neon relation_type:WRONG_RELATION_TYPE — reborn_evil_10 L57~59: D: [블레이즈 아웃] 스쿼드를 움직여달라고. / 에이다: [블레이즈 아웃]? / D: ···방주의 전염병 대응책 정도로 알아줘.

### D1__195__010 (A5_1020)

- 원 rationale: 상태: 열기구를 타고 구름 사이를 날며 세피가 스카이 덕분에 아빠와 했던 약속도 지킬 수 있었다고 말한다 / 선후·근거: 장면 현재 열기구 비행 중에 처음 확인된 약속 이행 진술이다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — skyontherock_12 L113~114: 세피: 언니 덕분에 아빠랑 했던 약속도 지킬 수 있었어! 고마워! / 세피: 열기구로 진짜 하늘을 날아보겠다고, 아빠랑 약속했거든!
- Neon progression:FALSE_CHANGE — skyontherock_12 L113~114: 세피: 언니 덕분에 아빠랑 했던 약속도 지킬 수 있었어! 고마워! / 세피: 열기구로 진짜 하늘을 날아보겠다고, 아빠랑 약속했거든!

### D1__167__002 (A5_1025)

- 원 rationale: 상태: 퀀시는 과거 갱생관에 있을 때 신과 길티와 자신을 어떻게든 서로 따로 놓으려 했다며 신의 갱생관 수감·격리 이력을 말한다 / 선후·근거: 001장면 이전의 과거 수감 시절을 회고하며 성립 시점과 다른 이야기와의 선후가 특정되지 않는다
- Neon relation_type:WRONG_RELATION_TYPE — blabla_realkindness_001 L25~25: 갱생관에서는 우리를 어떻게든 따로 놓지 못해서 안달이었는데

### D1__124__048 (A5_1027)

- 원 rationale: 상태: 누아르가 루주에 대한 걱정이 괜한 걱정이었던 것 같다며 안도하고 축하한다 / 선후·근거: 연표 번호 없는 메신저 장면(blabla_jinxplayer_003)에서 현재 시점으로 건넨 축하 진술이라 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — blabla_jinxplayer_003 L16~16: 어쩌나 걱정했었는데 ㅠㅠㅠㅠㅠ
- Neon record_whole:SAME_STATE_SPLIT — blabla_jinxplayer_003 L19~19: 괜한 걱정이었던 것 같아···!
- Neon record_whole:SAME_STATE_SPLIT — blabla_jinxplayer_003 L22~22: 축하해 루주~!

### D1__125__024 (A5_1037)

- 원 rationale: 상태: 퀀시가 아직 갱생하지 못한 채 갱생관에 수감되어 지내면서 갱생관 생활이 꽤 편하고 입지·대우가 좋아 이곳이 좋다고 말하기도 하고, 답답할 때는 간수들이 루트를 막아도 매번 새 루트를 뚫고 탈옥해 외출했다가 돌아오며, 억울한 상황에 놓이자 갱생관에 갇혀 있는 것도 서럽다고도 말한다 / 선후·근거: 여러 이야기에서 퀀시가 자신의 현재 갱생관 수감·체류 상태를 거듭 밝히며 이야기 간 순서는 특정할 수 없다
- Neon relation_type:WRONG_RELATION_TYPE — phantom_thief_vs_detective_01 L125~125: 퀀시: 엄밀히 따지자면 탈옥을 너무 많이 해서 갱생관까지 오게 된 거야.
- Neon relation_type:WRONG_RELATION_TYPE — theater_04 L68~68: 퀀시: 그럴 리가~  간수들이 매일 눈에 불을 켜고 내 루트들을 막고 있는걸?
- Neon relation_type:WRONG_RELATION_TYPE — quency_escapequeen_03 L58~58: 퀀시: 갱생관에 갇혀 있는 것도 서러워 죽겠는데.

### D1__196__015 (A5_1041)

- 원 rationale: 상태: 화자 콜렉터가 자신이 아우터 림에서 하루 벌어 하루 먹고사는 사람이라며 거주 사실을 밝힌다 / 선후·근거: 콜렉터_00 L12-L17에서 현재 거주지를 직접 말한다
- Neon relation_type:WRONG_RELATION_TYPE — 콜렉터_00 L16~16: 아우터 림에서 하루 벌어 하루 먹고사는 사람입니다요

### D1__203__036 (A5_1066)

- 원 rationale: 상태: 얀이 정보를 줬으면 정보료를 줘야 한다며 슈가가 지금 그런 식으로 달아 놓은 외상이 얼마인지 아느냐고 말하면서도 정작 자신도 액수를 모른다고 해, 거듭 외상으로 정보를 거래해 온 상태임을 밝힌다 / 선후·근거: sugar_01 L42-L46에서 현재 누적된 외상 거래 관계를 얀이 직접 언급한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — sugar_01 L42~46: 얀: 가긴 어딜 가? 정보를 줬으면 정보료를 줘야지. / 슈가: 달아둬. / 얀: 니 지금 그런 식으로 달아놓은 게 얼만지 아나? / 슈가: 몰라. / 얀: 어··· 나도 모르는데. 니들은 아나?

### D1__210__015 (A5_1067)

- 원 rationale: 상태: 메카 시프티가 초 거대 로봇 메가 메카 시프티를 줄여서 메메시라고 부른다며 약칭의 유래를 밝힌다 / 선후·근거: 이 단위에서 처음 확인되는 별칭 유래 진술이다
- Neon relation_type:WRONG_RELATION_TYPE — fool_burst_day_06 L29~31: 메카 시프티: 저를 기반으로 제작한 초 거대 로봇. / 메카 시프티: 메가 메카 시프티입니다. / 메카 시프티: 줄여서 메메시라고 부르죠.
- Neon relation_type:WRONG_RELATION_TYPE — fool_burst_day_06 L33~33: [OPTION TEXT="그렇게 부르지 말자니까."]

### D1__143__024 (A5_1077)

- 원 rationale: 상태: 브리드는 기관사가 열차 운행 전 긴급 대처를 확인하는 컨디션 체크에서 같은 니케인 디젤이 자신의 테스트를 해 준다고 말한다 / 선후·근거: brid_02 현재 대사이며 다른 이야기 기록과의 작중 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — brid_02 L205~205: 브리드: 아크 익스프레스에서 모든 기관사는 열차를 운행하기 전, 컨디션 체크를 받아야 합니다.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — brid_02 L209~211: 브리드: 그런데··· 그 체크에서 탈락했습니다. / 브리드: 저 같은 경우엔, 같은 니케인 디젤이 테스트를 해주는데. / 브리드: 디젤의 공격에 따라가지 못했습니다.

### DR1__020__058 (A5_1084)

- 원 rationale: 상태: 델타가 아직 정의 괴도단에 정식으로 입단하지 못해 정의 괴도단의 이름 대신 수습 괴도 닌자라고 예고장을 작성했다고 밝힌다 / 선후·근거: go_ninja_thief_07에서 정식 입단 전이라는 이유로 수습 괴도 닌자라는 별칭을 지어 쓴 작명 경위가 드러난다
- Neon record_whole:SAME_STATE_SPLIT — go_ninja_thief_04 L85~86: 델타: 저는 괴도 닌자입니다. / 델타: 엄연히 다른 존재라 생각합니다.
- Neon record_whole:SAME_STATE_SPLIT — go_ninja_thief_07 L73~77: 델타: 저는 아직 정의 괴도단에 정식으로 입단하지 못했습니다. / 팬텀: 뭐··· 아직 수습이니, 그렇소. / 델타: 그래서 정의 괴도단의 이름으로 예고장을 작성하지 않았습니다. / 퀀시: 엥? 그럼 뭐라고 썼는데? / 델타: 수습 괴도 닌자라고 작성했습니다.

### D1__166__061 (A5_1088)

- 원 rationale: 상태: 메카 시프티가 메가 메카 시프티를 실패작이자 자신의 노예였던 기체로 언급한다 / 선후·근거: fool_metal_panic_12 L2-L4에서 후속 기체가 메가 메카 시프티의 뒤를 이어 충실한 노예가 될 예정이었다며 과거 지위를 회고한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fool_metal_panic_12 L2~4: 메카 시프티: ···메카미 시프티는 제 후속 기체였습니다. / 메카 시프티: 제가 만들었습니다. 정식 명칭은 메카 시프티 MK.II. / 메카 시프티: 실패작인 메가 메카 시프티의 뒤를 이어 제 충실한 노예가 될 예정이었습니다.

### D1__202__024 (A5_1090)

- 원 rationale: 상태: 아니스가 대기업의 횡포가 있을 수도 있어 중앙 정부가 3대 회사를 밀착마크하며 감시하고 있다고 말한다 / 선후·근거: anis_01 L124-L125에서 아니스가 직접 말한다
- Neon relation_type:WRONG_RELATION_TYPE — anis_01 L124~125: 아니스: 물론 대기업의 횡포라는 게 있을 수도 있기에. / 아니스: 우리 위대하신 중앙 정부께서 3대 회사를 밀착마크하고 계시지.

### C1__046__014 (A5_1103)

- 원 rationale: 질문: 규격 외 특수 개체 코드네임 토커티브는 어떤 특징을 가지고 있는가 / 답: 손상된 신체를 순식간에 재생하는 자가 수복 기능을 가지고 있다(main_04_05 L26-L28) / 근거: 아무 특징도 알려지지 않았던 토커티브와의 첫 교전에서 스스로 뜯어낸 몸을 즉시 수복하는 기능이 확인된다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_03_02 L12~13: 미하라: 그래. 코드 네임 토커티브. / 미하라: 그 어떤 랩쳐의 규격에도 부합되지 않는 특수 객체.
- Neon record_whole:CLUE_TO_CLUE_ONLY — main_04_05 L27~28: 토커티브는 순식간에 몸을 수복했다. / 아니스: 자, 자가 수복이라고!? 랩쳐한테 그런 기능이···!

### D1__166__053 (A5_1104)

- 원 rationale: 상태: 보호를 수락한 메카 시프티에게 지휘관이 고마움을 표한다 / 선후·근거: 앞 기록 D1__166__051의 보호 요청과 수락 직후 같은 장면 L64-L67에서 감사를 전한다
- Neon subject:DIRECTION_REVERSED — fool_burst_day_05 L61~63: 메카 시프티: 알겠습니다. / 메카 시프티: 우수종으로서 열등종을 보호하겠습니다. / 메카 시프티: 그것이 우수종으로서의 사명이니까요.
- Neon subject:DIRECTION_REVERSED — fool_burst_day_05 L68~70: ···다시 한번 확신한다. / 메카 시프티는 인간의 마음을 가지고 있다. / 우월 의식에 찌들어 있고 인성이 파탄난, 인간의 마음을.
- Neon target:DIRECTION_REVERSED — fool_burst_day_05 L61~63: 메카 시프티: 알겠습니다. / 메카 시프티: 우수종으로서 열등종을 보호하겠습니다. / 메카 시프티: 그것이 우수종으로서의 사명이니까요.
- Neon claimants:WRONG_CLAIMANT — fool_burst_day_05 L61~63: 메카 시프티: 알겠습니다. / 메카 시프티: 우수종으로서 열등종을 보호하겠습니다. / 메카 시프티: 그것이 우수종으로서의 사명이니까요.

### D1__209__002 (A5_1130)

- 원 rationale: 상태: 비스킷이 라플라스의 수업 때 배운 것을 잘 실천하고 있다고 답한다 / 선후·근거: laplace_ultimatehero_04에서 라플라스의 물음에 답하며 확인된다
- Neon target:WRONG_TARGET — laplace_ultimatehero_04 L105~106: 비스킷: 잘 실천하고 있죠! / 비스킷: 얼마나 잘 뛰던지, 이제 원반 던지기 정도는 가볍게 할 수 있어요. 헤헤.
- Neon target:WRONG_TARGET — laplace_ultimatehero_04 L112~112: 그리고 브루스가 멋지게 뛰어올라 원반을 물어왔다.
- Neon target:WRONG_TARGET — laplace_ultimatehero_04 L116~116: 비스킷: 브루스는 똑똑한 강아지니까요. 헤헤.

### D1__160__045 (A5_1138)

- 원 rationale: 상태: 마나가 지난번 슈엔이 마감일이 한참 남은 연구 보고서를 지금 바로 보내달라며 다른 연구원들이 다 있는 연구실에 직접 찾아와 누구 때문에 연구실이 유지되는지 아느냐고 고집을 부려 결국 작성해 보냈다고 말한다 / 선후·근거: mana_02에서 지난번 일화를 되짚는 과거 회고 진술로 그 사건 장면이 따로 없어 단독으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — mana_01 L149~150: 마나: 요새 부쩍 더 그런 것 같습니다. / 마나: 성과가 필요하다며 슈엔이 시도 때도 없이 찾아오고 있어서···.
- Neon record_whole:SAME_STATE_SPLIT — mana_02 L23~24: 마나: 슈엔이 자기 말대로 하라고 고집부리는 바람에···. / 마나: 결국 작성해서 보내드렸습니다···.
- Neon record_whole:SAME_STATE_SPLIT — mana_02 L30~31: 마나: 아무리 그래도 연구실에 직접 찾아오는 건 아니지 않아요? / 마나: 누구 때문에 이 연구실이 유지되는지 아냐니···.

### D1__209__018 (A5_1141)

- 원 rationale: 상태: 지휘관이 프로토타입 릴리바이스를 베이스로 마이너 그레이드 없이 제작되어 신체의 힘을 감당하지 못해 죽고 결번이 된 페어리 테일 모델 1번을 '로스트 넘버'라 부른다 / 선후·근거: red_ash_lost_16에서 지휘관이 별칭과 그 이유를 직접 말한다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — red_ash_lost_16 L27~30: 지휘관: 여기 와서 말이라도 걸면, 로스트 넘버가 대답이라도 해 준대? / 릴리바이스: 로스트 넘버라고 말하지 마요. / 지휘관: 죽었잖아. 결번이라고. 그럼 로스트 넘버지 뭐야. / 릴리바이스: 말 함부로 하시네요.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — red_ash_lost_16 L35~36: 지휘관: 프로토타입인 너를 베이스로 페어리 테일 모델 1번을 만들었다. / 지휘관: 마이너 그레이드를 하지 않고 그대로 제작하는 바람에, 신체의 힘을 감당할 수 없어서 죽었다.

### C1__272__001 (A5_1144)

- 원 rationale: 질문: 마리안은 왜 자신을 끌어안은 지휘관을 내리치며 '놓아줘요'라는 말을 기계적으로 반복하는가 / 답: 침식도가 상승해 마리안에게 침식이 발현된 상태다(fading_affection_2249 L15-L17) / 근거: fading_affection_2249에서 마리안이 자신을 쏴달라며 건넨 총을 지휘관이 쏜 직후 침식 엔딩으로 이어지는 장면이 fading_affection_7203이다.
- Neon record_whole:NOT_A_REVEAL — fading_affection_2249 L16~17:     침식도 +50% /     침식 엔딩으로 이어집니다.
- Neon record_whole:NOT_A_REVEAL — fading_affection_2249 L22~22: [NEXT_ROUTE IF_CHOICE="fading_affection_2249_choice" OPTION="option_224901" TARGET="fading_affection_7203"]
- Neon record_whole:NOT_A_REVEAL — fading_affection_7203 L17~17: 마리안이 지휘관을 내리친다.
- Neon record_whole:NOT_A_REVEAL — fading_affection_7203 L24~24: "놓아줘요. 놓아줘요. 놓아줘요. 놓아줘요."

### D1__193__016 (A5_1162)

- 원 rationale: 상태: 퀸이 자료를 훑어보며 앨든이 아우터 림 출신이고 복잡한 세력들 속에서 빠르게 힘을 길렀다고 말한다 / 선후·근거: 20장면 L10-13에서 과거 이력으로 언급되며 성립 시점을 특정할 수 없어 standalone으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — persona_on_frontline_20 L11~13: 퀸(마코토): 이름은 앨든. / 퀸(마코토): 아우터 림 출신···. ···그렇네. [기어 올라왔다]는 표현이 맞을지도 몰라. / 퀸(마코토): 복잡한 세력들 속에서 빠르게 힘을 길렀네.

### D1__165__001 (A5_1165)

- 원 rationale: 상태: 티아가 자신이 메이드 카페의 단골이라고 말한다 / 선후·근거: tia_01에서 메이드 카페에 방문한 티아가 이 가게 단골이라고 밝힌다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — tia_01 L9~10: 티아: 어라? 그런데 여긴 메이드 카페잖아. 선생님. / 티아: 나, 이 가게 단골 이긴 한데에. 여긴 갑자기 왜 온 거야?

### D1__166__051 (A5_1172)

- 원 rationale: 상태: 지휘관이 메카 시프티에게 화를 식히고 자신들을 지켜 달라고 요청한다 / 선후·근거: fool_burst_day_05 L56-L59에서 설득 끝에 보호를 청한다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — fool_burst_day_05 L26~27: 음··· 솔직히 말해서 메카 시프티는 니케들에게 5초 정도만에 패배하겠지. / 하지만 그래선 서로서로 좋을 게 없으니 설득을 해봐야겠다.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — fool_burst_day_05 L57~57: 그러니 화를 식히고 우리를 지켜줘.
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — fool_burst_day_05 L68~70: ···다시 한번 확신한다. / 메카 시프티는 인간의 마음을 가지고 있다. / 우월 의식에 찌들어 있고 인성이 파탄난, 인간의 마음을.

### D1__164__004 (A5_1175)

- 원 rationale: 상태: 폴크방이 지휘관을 감독님이라 부르며 며칠 전부터 땀이 더 나기 시작했다고 도움을 구한다 / 선후·근거: folkwang_01 L2-L3에서 폴크방이 지휘관에게 의지해 도움을 청하는 태도가 처음 드러난다
- Neon record_whole:NON_RELATION_ONE_OFF_EVENT — folkwang_01 L2~3: 폴크방: 흐어어엉. 감독니임~ 어떻게 하면 좋죠? / 폴크방: 저 며칠 전부터 땀이 더 나기 시작했어요. 아··· 말하니까 땀이 또 나네···.

### D1__203__013 (A5_1177)

- 원 rationale: 상태: 회색 올빼미가 출신이 어디냐는 은화의 질문에 아우터 림 출신이라고 밝힌다 / 선후·근거: eunhwa_00 L35-L36에서 과거 출신지를 직접 답하며 성립 시점은 특정되지 않는다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — eunhwa_00 L35~36: 은화: 그 옆의 너는 출신이 어디야. / 회색 올빼미: 아우터 림 출신입니다, 교관님.

### C1__211__024 (A5_1187)

- 원 rationale: 질문: 방주 외곽 조난지에서 발견되어 '특이 사항 없음'으로 기록된 수정은 실제로 어떤 성질을 지녔는가 / 답: 스쿼드 멤버와 일대를 뒤덮고 구조 신호기에까지 침투하는 급속 침식성 물질이다(조난일지_02 L2-L5) / 근거: 같은 조난 일지의 후속 기록이 앞 조각에서 특이 사항이 없어 보였던 수정의 실제 위험성과 침투 현상을 직접 밝힌다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — 조난일지_01 L2~4: 수정 발견. / 특이 사항 없음. / 구조 신호 계속 발신 중.
- Neon record_whole:CLUE_TO_CLUE_ONLY — 조난일지_02 L2~5: 수정 발견. / 스쿼드 멤버 및 일대가 수정으로 뒤덮임. / 지휘관 도주. / 구조 신호기에 수정 침투.

### C1__204__006 (A5_1190)

- 원 rationale: 질문: 파직된 지휘관 대부분은 중앙 정부에서 새 보직을 받는데 파직 예정이던 제인 밀러는 왜 지상으로 탈주했는가 / 답: 방주로 잡혀 돌아가면 자신을 니케로 만들 것이라고 여겼기 때문에 탈주했다(중앙_정부_공식_02 L150-L151) / 근거: 앞 장면에서 탈주 원인을 알 수 없다고 했던 제인 밀러 본인을 뒤 장면에서 붙잡자 복귀를 거부하며 직접 이유를 외친다.
- Neon link_verdict:NOT_A_REVEAL — 중앙_정부_공식_00 L101~101: 중앙 정부에서 적성에 맞는 보직을 다시 받아요.
- Neon link_verdict:NOT_A_REVEAL — 중앙_정부_공식_02 L150~151: 제인 밀러: 니, 니케로 만들 거잖아! / 제인 밀러: 날 니케로 만들 거잖아!
- Neon link_verdict:NOT_A_REVEAL — 중앙_정부_공식_02 L197~197: 지휘관을 니케로 만든다는 얘긴 들어본 적 없지만
- Neon link_verdict:NOT_A_REVEAL — 중앙_정부_공식_02 L215~215: 제인 밀러가 한 말이 어떤 건지 알게 되면 연락드릴게요

### D1__124__047 (A5_1193)

- 원 rationale: 상태: 누아르가 오늘 루주가 행운 충전도 받지 않았어서 어쩌나 걱정했었다고 말한다 / 선후·근거: 메신저(blabla_jinxplayer_003)에서 당일 앞선 시각의 걱정을 회고하며 성립 장면이 따로 없어 독립 기록으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — blabla_jinxplayer_003 L13~13: 오늘 루주가 행운 충전도 받지 않았어서 ㅠ
- Neon record_whole:SAME_STATE_SPLIT — blabla_jinxplayer_003 L16~16: 어쩌나 걱정했었는데 ㅠㅠㅠㅠㅠ
- Neon record_whole:SAME_STATE_SPLIT — blabla_jinxplayer_003 L25~25: 어제 너희랑 게임을 했던 게
- Neon record_whole:SAME_STATE_SPLIT — jinx_player_01 L53~54: 누아르: 어, 어디 아픈 건 아닌지, 무슨 큰일이라도 생긴 건 아닌지···. / 누아르: ···너무 걱정돼요.
- Neon record_whole:SAME_STATE_SPLIT — blabla_jinxplayer_001 L121~121: 맞아 어려운 것도 아니니까 얘기해줘

### D1__199__034 (A5_1202)

- 원 rationale: 상태: 미란다가 A.C.P.U.는 방주 시민을 지키는 사람들이라고 말한다 / 선후·근거: 스쿼드의 본래 치안 수호 역할을 직접 언급하며, 앞선 기록이 없어 initial로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — police_station_00 L25~25: 미란다: 우리 A.C.P.U.는 방주 시민을 지키는 사람이지 않습니까?

### D1__161__061 (A5_1203)

- 원 rationale: 상태: 퀀시가 길티·신과 함께 모인 단체방에서 과거 갱생관에서는 자신들을 어떻게든 따로 놓지 못해 안달이었다고 말한다 / 선후·근거: 메신저 대화 이전 갱생관에 머물던 당시의 일을 회고하며 구체 시점이 없어 독립 기록으로 둔다
- Neon relation_type:WRONG_RELATION_TYPE — blabla_realkindness_001 L10~10: 여기에 길티랑 신이랑 다 같이 있는 거지?
- Neon relation_type:WRONG_RELATION_TYPE — blabla_realkindness_001 L25~25: 갱생관에서는 우리를 어떻게든 따로 놓지 못해서 안달이었는데
- Neon subject:DIRECTION_REVERSED — blabla_realkindness_001 L10~10: 여기에 길티랑 신이랑 다 같이 있는 거지?
- Neon subject:DIRECTION_REVERSED — blabla_realkindness_001 L25~25: 갱생관에서는 우리를 어떻게든 따로 놓지 못해서 안달이었는데

### D1__166__054 (A5_1218)

- 원 rationale: 상태: 살아 있었으면 말을 했어야 한다는 지휘관에게 메카 시프티가 자신이 지휘관의 부하가 아니라고 선을 긋는다 / 선후·근거: fool_metal_panic_11 L29-L33에서 지휘관의 상관 행세를 부정하며 상하 관계가 아님을 밝힌다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fool_metal_panic_11 L30~30: 아니. 살아있었으면 말을 했어야지.
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fool_metal_panic_11 L33~33: 메카 시프티: 내가 네 부하입니까? 오랜만에 데스 암에 낀 녹이나 좀 청소해 볼까요?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — fool_metal_panic_11 L35~35: 아니야. 그러지 마, 응. 미안해.

### D1__161__028 (A5_1221)

- 원 rationale: 상태: 차트에서 밀린 상대를 묻는 말에 노이즈가 볼륨이라 답하며 노래는 좋더라고 인정하면서도 이기고 싶다고 말한다 / 선후·근거: 다른 이야기 기록과 작중 선후 근거가 없어 독립 기록으로 둔다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_noise_003 L19~19: 신곡 두 개를 갑자기 내다니 반칙 아냐?
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_noise_003 L28~28: 볼륨이지
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_noise_003 L31~31: 노래는 좋더라
- Neon record_whole:EVIDENCE_NOT_SUPPORT — blabla_noise_003 L34~34: 아 이기고 싶다

### D1__160__047 (A5_1233)

- 원 rationale: 상태: 마나가 예전에 슈엔이 얼토당토않은 일로 트집을 잡고 매일매일 자신을 휘두르며 뭐라 했다고 말한다 / 선후·근거: mana_03에서 과거를 돌아보는 회고 진술로 성립 장면을 특정하지 않고 단독으로 둔다
- Neon record_whole:SAME_STATE_SPLIT — mana_03 L30~33: 마나: 생각해 보면 여느 때와 다를 바 없는 날이었습니다. / 마나: 얼토당토않은 걸로 트집 잡는 슈엔의 말을 한 귀로 듣고 한 귀로 흘리던 날이었죠. / 마나: 왜인진 모르겠는데, 갑자기 그런 생각이 들었습니다. / 마나: 매일매일 슈엔에게 휘둘리는 것도,
- Neon record_whole:SAME_STATE_SPLIT — mana_01 L149~150: 마나: 요새 부쩍 더 그런 것 같습니다. / 마나: 성과가 필요하다며 슈엔이 시도 때도 없이 찾아오고 있어서···.
- Neon record_whole:SAME_STATE_SPLIT — mana_02 L23~24: 마나: 슈엔이 자기 말대로 하라고 고집부리는 바람에···. / 마나: 결국 작성해서 보내드렸습니다···.

### D1__156__021 (A5_1235)

- 원 rationale: 상태: 무모한 요구를 한 자신을 왜 두둔해 주었는지 묻는 도로시에게 이사벨이 자신들은 같은 스쿼드 동료이기 때문이라고 답한다 / 선후·근거: 연표 번호가 없는 유실물 기록 장면으로 다른 이야기와의 작중 선후 근거가 없어 독립 기록으로 둔다
- Neon claimants:WRONG_CLAIMANT — goddess_fall_mini_04 L74~75: 이사벨: 그야···. / 이사벨: 우린 같은 스쿼드 동료니까.
- Neon claimants:WRONG_CLAIMANT — goddess_fall_mini_04 L86~86: 도로시: ···그렇죠.
- Neon claimants:WRONG_CLAIMANT — goddess_fall_mini_04 L98~99: 도로시: ···새로운 스쿼드. / 도로시: 그렇네···.

### D1__187__040 (A5_1243)

- 원 rationale: 상태: 질이 슈퍼 캅이 누굴 말하는지 궁금해하던 미란다에게 더는 궁금해할 필요가 없다며 슈퍼 캅끼리 어떻게든 상대해보자고 동료 의식을 담아 제안한다 / 선후·근거: reborn_evil_22 L60-L68에서 미란다의 대답 전에 장면이 끝나 질의 쌍방 주장으로 기록한다
- Neon record_whole:SAME_STATE_SPLIT — reborn_evil_22 L58~59: 질: ···다행이네요. / 질: 여기에도 시민을 배려해주는 좋은 경찰들이 있어서.
- Neon record_whole:SAME_STATE_SPLIT — reborn_evil_22 L67~68: 질: 그럼 어떻게든 상대해보죠. / 질: 슈퍼 캅끼리 말이에요.

### D1__165__003 (A5_1250)

- 원 rationale: 상태: 키리가 오늘부로 전초기지에서 함께 생활하게 되었다고 자신을 소개한다 / 선후·근거: quiry_02에서 처음 밝히고 이어지는 quiry_03에서 같은 소개를 되풀이한다
- Neon relation_type:WRONG_RELATION_TYPE — quiry_02 L39~40: 키리: 저는 A.C.P.U. 소속 키리라고 합니다. / 키리: 오늘부로 전초기지에서 함께 생활하게 되었습니다.
- Neon relation_type:WRONG_RELATION_TYPE — quiry_03 L20~21: 키리: 저는 A.C.P.U. 소속 키리라고 합니다! / 키리: 오늘부로 전초기지에서 함께 생활하게 되었어요. 잘 부탁드립니다!

### D1__200__037 (A5_1254)

- 원 rationale: 상태: 토브가 자신의 실력이 많이 늘어난 것이 탈출 왕님인 퀀시의 가르침 덕분이라고 말한다 / 선후·근거: L0015-L0016에서 탈출 왕이라 소개한 퀀시가 L0114에서 칭찬하자 L0115에서 토브가 직접 공을 돌린다
- Neon subject:DIRECTION_REVERSED — generator_07 L15~16: 퀀시: 사람들이 나를 탈옥··· / 퀀시: 아니, 탈출 왕이라고 부르거든~
- Neon subject:DIRECTION_REVERSED — generator_07 L114~115: 퀀시: 오~ 진짜 많이 늘었다, 너~ / 토브: 헤헤, 이게 다 탈출 왕님 덕이죠!
- Neon target:DIRECTION_REVERSED — generator_07 L15~16: 퀀시: 사람들이 나를 탈옥··· / 퀀시: 아니, 탈출 왕이라고 부르거든~
- Neon target:DIRECTION_REVERSED — generator_07 L114~115: 퀀시: 오~ 진짜 많이 늘었다, 너~ / 토브: 헤헤, 이게 다 탈출 왕님 덕이죠!

### D1__203__012 (A5_1256)

- 원 rationale: 상태: 노란 올빼미가 출신지가 어디냐는 은화의 질문에 로열 로드 출신이라고 밝힌다 / 선후·근거: eunhwa_00 L29-L30에서 과거 출신지를 직접 답하며 성립 시점은 특정되지 않는다
- Neon relation_type:WRONG_RELATION_TYPE — eunhwa_00 L29~30: 은화: 출신이 어디지? / 노란 올빼미: ··· ···로열 로드입니다, 교관님.

### C1__134__022 (A5_1260)

- 원 rationale: 질문: 침식에 걸린 니케의 눈을 그대로 하고 있어 간부가 침식은 치료되지 않았다고 단정한 신데렐라는 실제로 헬레틱·침식에서 돌아온 것인가 / 답: 언체인드 주입으로 침식이 치료되어 본래 의식으로 돌아온 것이 맞다(old_tales_17 L26-32) / 근거: 연구소에서 신데렐라가 의식을 되찾았을 때 언체인드가 침식 치료제로 작용해 원래대로 돌아왔음을 에이브와 신데렐라가 확인한다.
- Neon record_whole:NOT_A_REVEAL — old_tales_14 L34~35: 중앙 정부 간부: 저 눈을 봐라. / 중앙 정부 간부: 침식에 걸린 니케의 눈을 그대로 하고 있지 않나.
- Neon record_whole:NOT_A_REVEAL — old_tales_17 L32~32: 에이브: 그럼 언체인드는 헬레틱을 죽이는 물질이 아니라, 침식 치료제네.
- Neon record_whole:NOT_A_REVEAL — old_tales_17 L65~65: 신데렐라: 침식이 치료되었는지도 불확실해.

### D1__167__001 (A5_1267)

- 원 rationale: 상태: 신은 과거 갱생관에 죄수로 있을 때 폰을 쓰지 못했으며 자신이 갱생관 출신이라 보통 사람들이 무서워하고 편견과 낙인이 있다고 말한다 / 선후·근거: 001·002장면에서 모두 장면 이전의 갱생관 수감·출신 이력을 회고하며 성립 시점은 원문에 특정되지 않는다
- Neon relation_type:WRONG_RELATION_TYPE — blabla_sin_001 L10~10: 갱생관 있을 땐 꿈도 못 꿨는데 >▣<
- Neon relation_type:WRONG_RELATION_TYPE — blabla_sin_001 L22~22: 왜 죄수들은 폰을 못하게 하는지 모르겠다니까 -▣-
- Neon relation_type:WRONG_RELATION_TYPE — blabla_sin_002 L51~51: 갱생관 출신이라고 하면 엄청 무서워하잖아 -▣-

### D1__207__015 (A5_1270)

- 원 rationale: 상태: 레오나가 티미가 어릴 때부터 보호소에 있었다고 말한다 / 선후·근거: leona_02에서 티미가 보호소에서 지내온 과거를 언급하며 성립 시점 장면은 특정되지 않는다
- Neon record_whole:EVIDENCE_NOT_SUPPORT — leona_02 L83~83: 레오나: 어릴 때부터 보호소에 있었던 터라, 다른 사자들에게 다가가는 것 자체가 힘들 거야.

### D1__165__037 (A5_1295)

- 원 rationale: 상태: 길로틴이 조직에서 몰래 자신의 방에 잠입해 [묵시록]을 훔쳐간 듯하다고 추측한다 / 선후·근거: blabla_guillotine_002에서 메시지 이전의 잠입·절도를 짐작해 전하며 성립 시점은 특정되지 않는다
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_guillotine_002 L16~16: 아마도 조직에서 몰래 내 방에
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_guillotine_002 L19~19: 잠입해서 훔쳐간 듯한데
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_guillotine_002 L238~238: 하지만 지금 막 분실물이 접수됐어
- Neon record_whole:QUOTE_CONTEXT_DISTORTED — blabla_guillotine_002 L244~244: 엠마가 네 새로 산 가방에서 찾았다고 해

### C1__107__001 (A5_1298)

- 원 rationale: 질문: 경매에 출품된 '캡틴 앨리게이터의 지도 조각'에 적혀 있다는 황금 배에 대한 정보는 무엇인가 / 답: 삼각형으로 배치된 나무 그림과 오른편의 X 표시, 그리고 캡틴 앨리게이터가 남긴 보물 '황금 배'가 정박된 곳이 표시되어 있다는 메모다(golden_ship_01 L109-L118) / 근거: 마스트가 경매에서 산 캡틴 앨리게이터의 지도 조각을 펼쳐 그림과 문구를 직접 들여다본다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — golden_ship_00 L17~17: 얀: [캡틴 앨리게이터의 지도 조각]입니다.
- Neon record_whole:CLUE_TO_CLUE_ONLY — golden_ship_00 L24~24: 얀: 그 아저씨의 보물이 가득 담긴 황금 배에 대한 정보가 적혀 있습니다!
- Neon record_whole:CLUE_TO_CLUE_ONLY — golden_ship_01 L118~118: [이 지도는 그 [황금 배]가 정박되어 있는 곳이 표시되어 있으므로···.]
- Neon record_whole:CLUE_TO_CLUE_ONLY — golden_ship_01 L175~175: 지금의 조각만으로는 위치를 가늠하기가 어려우니까.

