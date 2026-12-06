# 새 대본 추가 절차

대본 txt를 `public/scripts/` 아래에 넣거나 고친 뒤 할 일을 순서대로 적는다. 2026-11-25(스카이)·12-06(A.C.P.U.! HO HO HOLD IT!) 작업에서 정리했다.

## 1. 대본 파일 점검

- 바뀐 파일마다 장면(`@@@SCRIPT_ID`) 단위로 옛 판(`git show HEAD:<파일>`)과 비교한다. 새 장면, 본문이 바뀐 장면, 공백·줄바꿈만 바뀐 장면을 나눈다.
- 대사 안에 **새로 생긴** 공백 두 칸은 한 칸으로 줄인다(11-25 사용자 지시). 옛 판에 원래 있던 두 칸은 그대로 둔다.
- 장면 끝의 `[NEXT_SUBCHAPTER_BUTTON TEXT="다음으로 이동"]` 줄은 파일의 마지막 장면을 뺀 모든 장면에 있어야 한다. 빠졌으면 되살린다.
- `[CHOICE_START]/[CHOICE_END]`, `[OPTION TEXT=]/[OPTION_END]`, `[MESSENGER_START]/[MESSENGER_END]`, `[MSG]/[MSG_END]`, `[SCENE START]/[SCENE END]` 짝이 장면마다 맞는지 확인한다.
- 줄바꿈 CRLF는 받은 그대로 둔다(파서가 정규화한다).

## 2. 웹 등록부 (`data/new_scripts/*.ts`)

- 분류별 파일: `blabla.ts`, `characterEpisode.ts`, `eventStory.ts`, `outpostStory.ts` 등.
- 항목 형식: `{ id, categoryKey, title, subTitle, mainChapterFile }`(블라블라는 `section` 추가). `id`·`subTitle`은 대본의 `@@@SCRIPT_ID`·`@@@SUB_TITLE`을 그대로 쓴다.
- 이벤트 제목은 사용자에게 받는다. 코스튬 인연 에피소드는 `캐릭터 : 코스튬` 형식으로 파일 끝에 덧붙인다.
- 전초기지·블라블라처럼 기존 이야기에 장면이 늘면 그 이야기 묶음의 마지막 항목 뒤에 넣는다.

## 3. 빌드·테스트

```
npm run build:search-assets   # 등록부 컴파일 캐시(.generated-search-assets)도 새로 만든다
npm run typecheck
npm test                      # graph-foundation 2.4.1은 5단계 매니페스트 재생성 전까지 실패하는 게 정상
```

`graph-foundation`의 `???` 줄 합계 테스트는 새 대본에 `???` 줄이 늘면 숫자를 고친다.

## 4. 화자 색

- 게임 설치본에서 색 설정을 다시 뽑고(ColorProbe → 변환 스크립트 → 통합 목록), 저장소에서 `scripts/buildSpeakerColors.mjs`·`scripts/buildSpeakerSceneColors.mjs`를 돌린 뒤 `npm run build:search-assets`.
- 경로와 명령은 로컬 전용 `tools/speaker-color-analysis/README.md`(gitignore)에 있다.
- 새 NPC가 게임에서도 흰색(`#FFFFFF`)이면 `lib/speakerColors.ts`는 바뀌지 않는다(흰색은 일부러 뺀다). 코스튬 색은 장면별 색(`data/speakerSceneColors.json`)에 들어간다.
- 대본 txt만 고친 경우에도 `buildSpeakerSceneColors`는 다시 돌린다(문장으로 맞추기 때문).

커밋: 대본+등록부 하나, 화자 색 하나.

## 4-1. 공개 시점 표·공식 연표

C·D가 읽는다. 증분 C 회차 전에 맞춘다.

- `data/graph/release_dates.csv`: 메인·이벤트·니케 에피소드·유실물·이벤트 유실물만 담는다(블라블라·전초기지·서브퀘스트는 넣지 않음). 새 타이틀을 분류 끝에 `order`를 이어 붙인다.
  - 공개일은 정적 데이터 `EventManagerTable.csv`의 배너 리소스 이름 `event_YYMMDD`로 확인할 수 있다(이벤트는 `EVENT_BANNER_<이름>`, 니케·코스튬은 `GACHA_C<resource_id>`를 `CharacterTable`·`Locale_Character`로 이름에 맞춘다).
- `data/graph/world_history_order.csv`: 정적 데이터의 `HistoryManagerTable` 등이 바뀌었으면 `node scripts/graph/build-world-history.mjs --source <정적 csv 폴더> --snapshot-date <추출일>`로 다시 만든다. 기존 행의 `history_order`가 바뀌지 않았는지 확인한다.

## 5. GraphRAG 증분 준비 (C·D 본 실행이 끝난 뒤)

```
node scripts/graph/build-manifest.mjs                                     # 바뀐 해시만 pending, 새 batch_NNNN 생성
node scripts/graph/increment-scope.mjs build --id=inc_NNN --base=<직전 커밋>  # data/graph/increments/inc_NNN.json
npm test
```

- 직전 커밋 = 매니페스트 재생성 전의 커밋(그 커밋의 `progress.json`과 비교한다).
- A-2·C·D 전 회차 `audit-check`를 돌려 무엇이 깨졌는지 적는다(바뀐 장면의 옛 줄 번호를 인용한 판정이 깨진다. 철회 처리로 해결한다).
- `progress.json`과 `inc_NNN.json`을 커밋한다.

## 6. GraphRAG 증분 실행

자세한 설계는 `docs/graphrag/GRAPH_RAG_INCREMENT_DESIGN.md`(로컬 전용)에 있다.

1. **Pass 1 (Gemini 감독관, 새 대화):**
   > `docs/graphrag/GRAPH_RAG_PASS1_WAVES.md` 지시서대로 Pass 1 본 실행 회차를 실행해 줘. 이번 회차는 배치 **N개**다(`node scripts/graph/batch-parts.mjs next N`).
2. Claude: Pass 1 보고서 검토 → `increment-scope.mjs refresh --id=inc_NNN`.
3. A-2 증분: `pass2-a2.mjs build --increment=inc_NNN` → Gemini 판정 → GPT 감사(rate=1, 새 세션) → curation(사용자 확인) → `promote` → `b-update`.
4. B 증분: 새·바뀐 장면의 `???`·작성자 단위와 옛 판단 보류 거꾸로 찾기. 대상이 0이면 건너뛴다.
5. C 증분: `pass2-c.mjs build --increment=inc_NNN` → Gemini → GPT 감사(rate=1) → 전 회차 `audit-check`.
6. D 증분: `DI<k>__` 묶음(설계 `GRAPH_RAG_PASS2_D_DESIGN.md` 2.11절) → Gemini → GPT 감사(rate=1).
7. 각 단계 커밋.
