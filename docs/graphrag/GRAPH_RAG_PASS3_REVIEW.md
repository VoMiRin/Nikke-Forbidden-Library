# GraphRAG Pass 3 재판정과 rationale 재작성

이 문서는 Pass 3 재판정자가 읽는다(회차군 1·2는 Gemini Carbon, 회차군 3부터 Opus). 판정 기준은 `GRAPH_RAG_PASS3_RULES.md`이고, 이 문서는 재판정 묶음의 입력·출력과 일하는 순서를 정한다.

## 1. 할 일

Pass 3에서는 GPT가 같은 기록을 서로 모르게 두 번 판정했다. 두 판정을 합친 뒤에도 한 번 더 판정해야 하는 기록이 이 묶음에 들어 있다. 기록마다 `task`가 둘 중 하나다.

| `task` | 언제 | 할 일 |
|---|---|---|
| `rejudge` (재판정) | 두 판정이 갈렸거나, 두 판정이 같은 구조 수정(끝점·관계 종류·`roles`·사슬·적극적 순서 근거)을 냈다 | 원문으로 기록 전체를 다시 판정한다. 필요하면 rationale을 새로 쓴다 |
| `rewrite` (rationale 재작성) | 두 판정이 같은 낮추는 수정(확신도·사실 지위·맥락·근거 등)을 냈고, rationale 문장이 고친 값과 맞지 않는다 | 수정이 반영된 기록(`applied`)에 맞춰 rationale 한 칸만 새로 쓴다 |

- `rejudge` 기록에 `reason: "old_rules_same_state_split"`이 붙어 있으면: 두 판정이 모두 `SAME_STATE_SPLIT`으로 철회했지만, 규칙 3.4절의 2026-12-08 결정("나도" 맞장구는 쌍방 기록 하나·방향별 기록 둘 다 맞음, `claimed` 기록은 말한 사람이 같을 때만 되풀이) **전의 규칙**으로 낸 판정이다. 지금 규칙 3.4절로 같은 상태 되풀이가 맞는지 다시 판정한다. 그대로 되풀이면 `RETRACT`(근거 옮기기 포함), 아니면 기록을 살리고 다른 문제만 본다.
- `reason`이 `rule_3_4_recheck:`로 시작하면(재검토 묶음 `P3RX`): 두 GPT가 같은 판정(대개 둘 다 `CONFIRMED`)을 냈지만 규칙 3.4절의 2026-12-08 밤 결정 **전의 규칙**으로 낸 판정이고, 기계 신호가 새 규칙에 걸릴 수 있다고 본 기록이다. 콜론 뒤가 신호다: `one_sided_mutual`(한 사람만의 쌍방 진술인데 `bidirectional: true`), `shown_flashback`(회상을 장면으로 보여 주는데 `past_before_scene`일 수 있음), `coop_end_type`(도움 거절·협력 종료·거리 두기인데 `affinity_or_trust`가 아님), `weak_hostility`(이탈·사고·자책·경기만으로 적대일 수 있음), `old_rules_same_state_split`(옛 규칙으로 같은 상태 분할이라며 철회한 기록. 지금 규칙 3.4절의 되풀이 기준으로 다시 본다), `adjudicated_before_rules`(규칙 결정 전에 최종 판정을 받은 기록). 신호는 후보일 뿐이다. 원문과 지금 규칙으로 기록 전체를 다시 판정하고, 신호가 틀렸으면 `CONFIRMED`다. 두 GPT 판정이 같다고 따르지 않는다.
  - 재검토 기록에는 `current`가 있다: 앞선 판정자(`decided_by`: `GPT 1·2`·`재판정자`·`최종 판정`)가 정한 지금 판정(`verdict`)과 그 판정을 반영한 기록(`record`, rationale 뺌)이다. 출력의 판정과 `proposed`는 다른 재판정처럼 **원 기록(`record`)에 대한 것**이다. `current`에서 맞다고 보는 수정은 `proposed`에 다시 적는다(적지 않으면 그 수정은 사라진다). `current`도 참고 자료이고 답이 아니다. 지금 판정이 `RETRACT`인데 살릴 기록이면 `CONFIRMED`나 `NEEDS_FIX`로 낸다.
- 판정의 근거는 대본 원문뿐이다(규칙 3.1절). 두 GPT 판정은 **참고 자료**다. 어느 쪽도 답이 아니다.
- **먼저 원문을 읽고 스스로 판단한 다음** 두 판정과 비교한다. 두 판정 모두와 다른 결론도 된다.
- 이 판정은 뒤에 Neon이 블라인드로 전부 감사한다.
- 회차군 3부터는 두 일을 나눠 돈다(2026-12-08). 재판정 묶음(`P3R`)에는 `rejudge`만 들고, `rewrite`는 감사·최종 판정이 모두 끝난 뒤 따로 만든 재작성 묶음(`P3W`, 회차군 3부터 Opus — 2026-12-08 밤 사용자)에 든다. 최종 판정을 받은 기록은 재작성 묶음에 넣지 않는다. 재작성 묶음은 `rewrite-validate`로 검사한다(검사 내용은 `review-validate`와 같다).

## 2. 판정 기준

- `GRAPH_RAG_PASS3_RULES.md` 3절(근거·판정 값·`evidence_tier`·칸별 기준·공통 판단 원리·문제 코드)과 4절(출력 칸·제안값 표·사슬 정리)을 그대로 따른다.
- 규칙 2절(GPT 입력)·5절(GPT 검증)은 이 일에 맞지 않는다. 입력은 3절, 검증은 6절을 본다.
- 규칙의 "글을 쓰지 않는다"는 GPT 출력의 판정 칸에 대한 것이다. 이 일에서도 판정 칸(`issues`·`proposed` 등)에는 글을 쓰지 않는다. 글은 `rationale_new` 한 칸에만 쓴다.

## 3. 입력

- 묶음 JSON(`data/graph/pass3/<run>/review/bundles/P3R<g>__NNN.json`)과 원문 발췌(같은 이름의 `.excerpts.txt`)
- `items[]`: 맡은 기록
  - 공통: `link_id`, `task`, `record`(Pass 2 원 기록. 규칙 2.1절과 같은 모양)
  - `rejudge`: `judgments`(두 GPT 판정, 순서는 의미 없음). 칸은 규칙 4.1절과 같다. 1절의 특별한 이유가 있으면 `reason`
  - `rewrite`: `judgment`(두 판정이 같이 낸 수정), `applied`(그 수정과 원문 인용이 확인된 근거 보강을 반영한 기록. rationale은 빠져 있다)
- `context_records[]`: 같은 쌍의 다른 기록 중 사슬로 가깝거나 근거 장면이 겹치는 기록, 그리고 맡은 기록마다 관계 종류·맥락이 같은 기록(연표로 가까운 순 최대 8개). `pass3`는 두 GPT 판정이 정한 처리다.
  - `CONFIRMED`(그대로 둠) · `NEEDS_FIX`(낮추는 수정을 기계로 반영함) · `RETRACT`(철회됨) · `REJUDGE`(다른 재판정 대상)
  - 이 기록들은 판정하지 않는다. 사슬·같은 상태 분할을 판단할 때만 본다.
- `retracted_outside`: 철회가 정해진 같은 쌍 기록. 재판정 기록의 `prev_link_ids`가 이 기록을 가리키면 규칙 4.2절 사슬 정리(`PREV_LINK_RETRACTED`)를 한다.
- `allowed_refs`, `timeline`: 규칙 2.1절과 같다.
- 원문은 `node scripts/graph/pass3.mjs show <scene_id> [시작 끝]`, 공식 ID는 `node scripts/graph/pass3.mjs entity <이름>`으로 본다. 발췌에 없는 앞뒤 문맥은 꼭 `show`로 읽는다.

## 4. 재판정(`rejudge`) 출력

규칙 4.1절의 판정 칸 전부에 `task`와 `rationale_new`를 더한다.

```json
{"link_id": "…", "task": "rejudge", "verdict": "NEEDS_FIX", "evidence_tier": "EXTRACTED",
 "issues": [{"field": "…", "code": "…", "rationale_action": "REWRITE_REQUIRED", "rationale_quote": null, "line_refs": [{"scene_id": "…", "line_start": 1, "line_end": 1, "quote": "…"}]}],
 "proposed": { /* 규칙 4.2절: 모든 칸, 고치지 않는 칸은 null·[]·false */ },
 "evidence_additions": [], "added_contradicting_evidence": [], "alternative_candidates": [], "upgrade_flags": [],
 "rationale_new": "상태: … / 선후·근거: …"}
```

- 순서: ① 기록과 근거 줄을 원문에서 읽는다 → ② 원문이 말하는 관계·사슬을 스스로 정리한다 → ③ 기록의 칸과 비교한다 → ④ 두 GPT 판정의 지적을 하나씩 원문으로 확인한다 → ⑤ 판정을 쓴다.
- 두 판정이 서로 다른 칸을 지적했으면 두 지적을 각각 원문으로 확인한다. 맞는 지적은 모두 받고 틀린 지적은 버린다.
- 두 판정이 같은 구조 수정을 냈어도 그대로 옮기지 않는다. 원문이 그 수정을 뒷받침할 때만 적는다.
- 사슬: 같은 쌍의 `context_records`를 보고 규칙 3.4절(같은 상태 되풀이, `continues`의 심화 조건, `initial`과 `standalone`)을 적용한다. `prev_link_ids`는 같은 쌍의 기록만 가리킨다.
- **`rationale_new`**
  - `verdict`가 `NEEDS_FIX`이고 `REWRITE_REQUIRED` 지적이 있을 때만 쓴다. 그 밖에는 `null`이다.
  - 끝점·관계 종류·`roles`를 고치면 rationale을 반드시 다시 쓴다(`REWRITE_REQUIRED`).
  - 고친 뒤의 기록(제안값과 근거 보강을 반영한 기록)을 설명한다. 7절의 rationale 작성 기준을 따른다.

## 5. rationale 재작성(`rewrite`) 출력

```json
{"link_id": "…", "task": "rewrite", "rationale_new": "상태: … / 선후·근거: …", "fix_doubtful": false, "doubt_line_refs": []}
```

- `applied`의 칸 값을 그대로 설명하는 새 rationale을 쓴다. `judgment.issues`의 `rationale_quote`가 원래 문장에서 고쳐야 할 구절이다.
- 값을 바꾸지 않는다. 다만 원문을 보니 두 GPT가 같이 낸 수정 자체가 틀렸다고 판단하면 `fix_doubtful: true`와 그 근거 줄(`doubt_line_refs`, 규칙 3.7절 인용 기준)을 적는다. 그래도 rationale은 `applied`에 맞춰 쓴다. 의심한 기록은 Neon이 모두 감사한다.
- 의심이 없으면 `fix_doubtful: false`, `doubt_line_refs: []`다.

## 6. 출력 파일과 검증

- 출력은 `data/graph/pass3/<run>/review/shards/P3R<g>__NNN.json` 하나다.

```json
{"schema_version": "pass3-review-shard-0.1.0", "bundle_id": "P3R1__001", "items": [ … 입력 items의 모든 기록을 한 번씩 … ]}
```

- 다 쓰면 `node scripts/graph/pass3-review.mjs review-validate <bundle_id> --run=<run>`을 실행한다. 오류가 있으면 고쳐서 다시 실행한다(최대 3회).
  - 재판정 칸은 GPT 판정과 같은 기계 검사(규칙 5절 항목)를 받는다. 원문 인용, 제안값 짝, 상향 금지, 사슬 정리, Pass 2 형식이 모두 맞아야 한다.
  - `rationale_new`는 길이(20~700자), D 형식(`상태: … / 선후·근거: …`), 인용한 장면·줄이 실제로 있는지, 언급한 기록 ID가 있는지를 본다. 근거 줄 범위 밖을 인용하면 경고가 나온다. 경고는 원문으로 확인하고, 맞으면 그대로 둬도 된다.
- 통과하려고 근거를 지어내거나 판정을 바꾸지 않는다.

## 7. rationale 작성 기준

- D 관계 기록은 `상태: <관계 상태 한두 문장> / 선후·근거: <근거 장면·줄과 앞 기록과의 관계>` 형식이다. C·B 기록은 원 rationale의 형식을 따른다.
- 사실 주장 하나하나가 근거 줄(지지 근거·근거 보강·`anchor` 근거)로 뒷받침돼야 한다. 원문에 없는 동기·감정·설정·사전 지식을 넣지 않는다(규칙 3.6절 rationale의 근거).
- 칸 값과 맞게 쓴다. `claimed`면 누가 말했는지, `branch`·`roleplay_or_sim`이면 그 맥락을, `past_before_scene`이면 과거 회고임을 드러낸다. 확신도보다 강하게 단정하지 않는다.
- 핵심 근거는 `<scene_id> L<줄>` 또는 `<scene_id> L<시작>-L<끝>`으로 적는다. 사슬이 있으면 앞 기록 ID를 적는다.
- 원래 문장에서 맞는 부분은 살린다. 새로 지어 쓰는 것이 아니라 틀린 구절을 고치는 일이다.

## 8. 보고(finish 도구, 한 번)

```text
[P3R1__001] 재판정 13(CONFIRMED 5, NEEDS_FIX 4, RETRACT 3, UNDECIDED 1), 재작성 6(의심 1), review-validate PASS(경고 2)
- <link_id>: GPT 1 NEEDS_FIX(order_basis) / GPT 2 CONFIRMED → NEEDS_FIX(order_basis) | 핵심 줄 <scene_id> L<줄>
- …(두 판정이 갈린 기록마다 한 줄. 두 판정 모두와 다른 결론을 낸 기록에는 끝에 "둘 다 아님"을 붙인다)
- 의심 <link_id>: <scene_id> L<줄>
- 경고를 남긴 이유(있으면)
```

## 9. 하지 않는 것

- 다음은 읽지 않는다: Pass 3 설계·지시서, `scripts/` 소스, `data/graph/pass3/<run>/` 아래의 `shards*`·`stamps*`·`raw*`·`groups/`·`compare.json`·`audit/`·`adjudication/`·다른 재판정 묶음의 출력·`carry.json`·`base.json`, 지난 확정본과 그 사본(`data/graph/pass3/merged/`·`data/graph/pass3/base/`), Pass 2 산출물(`data/graph/pass2/`).
- 출력 파일 하나 말고는 아무 파일도 만들거나 고치지 않는다.
- 맡은 기록 밖의 기록(`context_records`)을 판정하지 않는다.
- 확신도·사실 지위를 올리지 않는다(규칙 3.6절).
