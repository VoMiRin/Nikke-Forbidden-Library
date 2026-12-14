# GraphRAG Pass 3 최종 판정 (감사에서 갈린 기록)

이 문서는 Pass 3 최종 판정자가 읽는다. 판정 기준은 `GRAPH_RAG_PASS3_RULES.md`이고, 이 문서는 최종 판정 묶음의 입력·출력과 일하는 순서를 정한다.

## 1. 할 일

Pass 3에서 기록 하나는 이렇게 판정됐다.

1. GPT가 서로 모르게 두 번 판정했다(GPT 1·GPT 2).
2. 두 판정이 갈렸거나 같은 구조 수정을 냈으면 재판정자가 다시 판정했다(회차군 1·2는 입력 `opinions[].by`와 `current.decided_by`에 모델 이름 `Carbon`이 있다. 회차군 3부터는 모델 이름을 적지 않고 `재판정자`로만 적는다). 두 판정이 같은 낮추는 수정을 냈으면 그 수정을 기계로 반영했다.
3. Gemini Neon이 블라인드로 감사했다. Neon은 기록의 칸 값과 원문만 보고 스스로 판정했다.

이 묶음에는 3의 감사 결과가 지금 상태와 갈린 기록만 들어 있다. 기록마다 원문으로 **최종 판정**을 내린다. 이 판정이 마지막이다. 뒤에 다른 감사가 없다.

- 판정의 근거는 대본 원문뿐이다(규칙 3.1절). 네 의견(GPT 1·2, 재판정자, Neon)과 증분 실행의 `지난 검증`은 **참고 자료**다. 다수결로 정하지 않는다.
- **먼저 원문을 읽고 스스로 판단한 다음** 의견들과 비교한다. 모든 의견과 다른 결론도 된다.
- 의견이 갈린 칸마다 원문으로 확인해 맞는 지적은 받고 틀린 지적은 버린다.

## 2. 판정 기준

- `GRAPH_RAG_PASS3_RULES.md` 3절(근거·판정 값·`evidence_tier`·칸별 기준·공통 판단 원리·문제 코드)과 4절(출력 칸·제안값 표·사슬 정리)을 그대로 따른다. 규칙 2절(GPT 입력)·5절(GPT 검증)은 이 일에 맞지 않는다.
- 기록은 Pass 2 D 규칙(`GRAPH_RAG_PASS2_D_RULES.md`)으로 만들어졌다. Pass 3 규칙이 정하지 않은 칸의 뜻(예: 제안과 수락을 어떻게 나눠 적는지)은 D 규칙을 찾아봐도 된다. 두 규칙이 부딪히면 Pass 3 규칙을 따른다.
- 판정 칸(`issues`·`proposed` 등)에는 글을 쓰지 않는다. 글은 `rationale_new` 한 칸에만 쓴다.

## 3. 의견을 읽을 때 알아 둘 것

- **GPT 1·2**는 같은 모델이다. 둘이 같은 판정을 냈어도 독립된 두 사람의 합의만큼 무겁지 않다. 같은 쪽으로 같이 틀릴 수 있다.
- **재판정자**는 두 GPT 판정을 보고 다시 판정했다. GPT 둘이 같이 낸 지적을 재판정자가 버린 기록은 특히 원문으로 확인한다.
- 재판정자가 어떤 모델인지는 따지지 않는다. 재판정자의 판정에 더 무게를 두지 않는다. Neon이 반대한 까닭을 원문에서 먼저 확인한다.
- **Neon**은 블라인드로 판정했다.
  - Neon이 본 것은 `saw`(rationale·확신도·기록 ID를 뺀 칸 값), 앞 기록들의 상태, 근거 줄 주변 원문뿐이다. 같은 쌍의 다른 기록(`context_records`)은 보지 못했다. 그래서 같은 상태 되풀이(`SAME_STATE_SPLIT`)나 사슬 판단은 놓칠 수 있다.
  - Neon의 `independent_confidence`는 Neon이 스스로 본 확신도다. 기록의 확신도와 한 단계 차이는 문제가 아니다.
  - Neon의 `evidence_tier`는 참고만 한다.
- **`지난 검증`**은 증분 실행에서만 나온다. 이 기록과 메모가 같은 옛 기록을 지난 Pass 3 검증이 어떻게 처리했는지다.
  - `reverted_fix`: 지난 검증이 고친 칸이다(`field`, `before` 고치기 전 값, `after` 고친 값). 지금 상태는 그 칸이 `after`와 다르다.
  - `revived_retract`: 지난 검증이 철회한 기록이다(`codes`는 그때의 문제 코드). 지금 상태는 철회가 아니다.
  - 지난 검증도 의견 하나일 뿐이다. 그때 없던 근거(새 장면)가 지금 기록에 있을 수 있다. 그 칸을 원문으로 다시 확인해 정한다.
- **`current`**는 지금 Pass 3가 정한 상태다(`decided_by`가 정한 판정, 그 판정을 반영한 기록). 바꿀 이유가 원문에 없으면 그 판정을 그대로 다시 낸다.

## 4. 입력

- 묶음 JSON(`data/graph/pass3/<run>/adjudication/bundles/P3J<g>__NNN.json`)과 원문 발췌(같은 이름의 `.excerpts.txt`)
- `items[]`: 맡은 기록
  - `link_id`, `task`(늘 `adjudicate`), `disagreement`(갈린 모양. `neon_fix`·`neon_retract`·`neon_holds`·`neon_undecided`·`confidence_gap`. 증분 실행에서는 `base_conflict`도 있다: 감사에서는 갈리지 않았지만 지금 상태가 지난 검증과 다른 기록)
  - `record`: Pass 2 원 기록(규칙 2.1절과 같은 모양)
  - `current`: `verdict`, `decided_by`, `record`(지금 판정을 반영한 기록. rationale은 빠져 있다)
  - `opinions[]`: `by`가 `GPT 1`·`GPT 2`·재판정자(회차군 1·2는 `Carbon`, 3부터 `재판정자`)·`Neon`인 의견. GPT·재판정자 판정 칸은 규칙 4.1절과 같다. 재판정자가 rationale만 다시 쓴 기록은 `rationale_new`·`fix_doubtful`만 있다. 증분 실행에서는 `by`가 `지난 검증`인 의견이 더 있을 수 있다(3절). `base_conflict` 기록에는 Neon 의견이 없을 수 있다.
- `context_records[]`: 같은 쌍의 다른 기록 중 사슬로 가깝거나 근거 장면이 겹치는 기록, 그리고 맡은 기록마다 관계 종류·맥락이 같은 기록(연표로 가까운 순 최대 8개). `pass3`는 지금 정해진 처리(`CONFIRMED`·`NEEDS_FIX`·`RETRACT`·`UNDECIDED`)다. 판정하지 않는다. 사슬·같은 상태 분할을 판단할 때만 본다.
- `retracted_outside`: 철회가 정해진 같은 쌍 기록. 맡은 기록의 `prev_link_ids`가 이 기록을 가리키면 규칙 4.2절 사슬 정리(`PREV_LINK_RETRACTED`)를 한다.
- `allowed_refs`, `timeline`: 규칙 2.1절과 같다.
- 원문은 `node scripts/graph/pass3.mjs show <scene_id> [시작 끝]`, 공식 ID는 `node scripts/graph/pass3.mjs entity <이름>`으로 본다. 발췌에 없는 앞뒤 문맥은 꼭 `show`로 읽는다.

## 5. 출력

판정은 늘 **Pass 2 원 기록(`record`)에 대한** 판정이다. `current`에 대한 판정이 아니다. 지금 상태를 그대로 두려면 그 상태를 만든 지적과 제안값을 다시 적는다.

```json
{"link_id": "…", "task": "adjudicate", "verdict": "NEEDS_FIX", "evidence_tier": "EXTRACTED",
 "issues": [{"field": "…", "code": "…", "rationale_action": "REWRITE_REQUIRED", "rationale_quote": null, "line_refs": [{"scene_id": "…", "line_start": 1, "line_end": 1, "quote": "…"}]}],
 "proposed": { /* 규칙 4.2절: 모든 칸, 고치지 않는 칸은 null·[]·false */ },
 "evidence_additions": [], "added_contradicting_evidence": [], "alternative_candidates": [], "upgrade_flags": [],
 "rationale_new": "상태: … / 선후·근거: …"}
```

- 순서: ① 기록과 근거 줄을 원문에서 읽는다 → ② 원문이 말하는 관계·사슬을 스스로 정리한다 → ③ 기록의 칸과 비교한다 → ④ 의견마다 지적을 원문으로 확인한다 → ⑤ 판정을 쓴다.
- 사슬: `context_records`를 보고 규칙 3.4절(같은 상태 되풀이, `continues`의 심화 조건, `initial`과 `standalone`)을 적용한다. `prev_link_ids`는 같은 쌍의 기록만 가리킨다.
- 원문으로도 정할 수 없으면 `UNDECIDED`다(규칙 3.2절). 이 기록은 사용자가 정한다. 규칙이 정하지 않아 갈린 것이면 보고에 적는다(7절).
- **`rationale_new`**
  - `verdict`가 `NEEDS_FIX`이고 `REWRITE_REQUIRED` 지적이 있을 때만 쓴다. 그 밖에는 `null`이다. 끝점·관계 종류·`roles`를 고치면 반드시 다시 쓴다.
  - 고친 뒤의 기록을 설명한다. 재판정자가 쓴 `rationale_new`가 그 기록과 원문에 맞으면 그대로 써도 된다.
  - 작성 기준은 `GRAPH_RAG_PASS3_REVIEW.md` 7절과 같다: `상태: … / 선후·근거: …` 형식, 사실 주장마다 근거 줄, 원문에 없는 동기·감정·설정을 넣지 않음, 칸 값보다 강하게 단정하지 않음, 핵심 근거는 `<scene_id> L<줄>`로 적음.

## 6. 출력 파일과 검증

- 출력은 `data/graph/pass3/<run>/adjudication/shards/P3J<g>__NNN.json` 하나다.

```json
{"schema_version": "pass3-review-shard-0.1.0", "bundle_id": "P3J1__001", "items": [ … 입력 items의 모든 기록을 한 번씩 … ]}
```

- 다 쓰면 `node scripts/graph/pass3-review.mjs adjudicate-validate <bundle_id> --run=<run>`을 실행한다. 오류가 있으면 고쳐서 다시 실행한다(최대 3회).
  - 판정 칸은 GPT 판정과 같은 기계 검사를 받는다. 원문 인용, 제안값 짝, 상향 금지, 사슬 정리, Pass 2 형식이 모두 맞아야 한다.
  - `rationale_new`는 길이(20~700자), D 형식, 인용한 장면·줄이 있는지, 언급한 기록 ID가 있는지를 본다. 근거 줄 범위 밖을 인용하면 경고다. 원문으로 확인하고 맞으면 그대로 둬도 된다.
- 통과하려고 근거를 지어내거나 판정을 바꾸지 않는다.

## 7. 보고(finish 도구, 한 번)

```text
[P3J1__001] 최종 판정 12(CONFIRMED 3, NEEDS_FIX 6, RETRACT 2, UNDECIDED 1), adjudicate-validate PASS(경고 0)
- <link_id>: 지금 NEEDS_FIX(재판정자) / Neon RETRACT → RETRACT | 따른 쪽 Neon | 핵심 줄 <scene_id> L<줄>
- …(기록마다 한 줄. 모든 의견과 다른 결론이면 "따른 쪽 없음")
- 규칙 안건: <규칙이 정하지 않아 의견이 갈린 모양, 해당 link_id>(있으면)
- 경고를 남긴 이유(있으면)
```

## 8. 하지 않는 것

- 다음은 읽지 않는다: Pass 3 설계·지시서, `scripts/` 소스, `data/graph/pass3/<run>/` 아래의 `shards*`·`stamps*`·`raw*`·`groups/`·`compare.json`·`review/`·`audit/`, `adjudication/` 아래의 다른 묶음 출력과 감사 대조 파일, `carry.json`·`base.json`, 지난 확정본과 그 사본(`data/graph/pass3/merged/`·`data/graph/pass3/base/`), Pass 2 산출물(`data/graph/pass2/`).
- 출력 파일 하나 말고는 아무 파일도 만들거나 고치지 않는다.
- 맡은 기록 밖의 기록(`context_records`)을 판정하지 않는다.
- 확신도·사실 지위를 올리지 않는다(규칙 3.6절). 올려야 한다고 보이면 `upgrade_flags`에 적는다.
