# 글과 근거 검사

저장소 루트에서 실행한다. 증분을 반영해 그래프를 다시 구울 때마다 `npm run wiki:check`를 한 번 실행한다. 로컬 `data/graph/kg/nikke_graph.db`를 읽기 전용으로 연다.

| 명령 | 동작 |
| --- | --- |
| `npm run wiki:check` | 모든 글과 저장된 근거를 대조한다. 오류나 재검토가 있으면 종료 코드 1을 돌려준다. 파일을 쓰지 않는다. |
| `npm run wiki:update -- <주소이름> --reviewed` | 검토가 끝난 글 한 개의 근거를 처음 저장하거나 갱신한다. 오류가 있거나 후보를 골라야 하는 경우에는 저장하지 않는다. |
| `npm run wiki:test` | 위키 시험을 실행한다. 증분 2→3 비교에는 로컬 `data/graph/pass3/base/inc_002/merged/`와 증분 3 DB가 필요하다. |

## 글 파일

[글 스키마](content/schemas/article.schema.json)에 맞춰 `content/articles/{slug}.json`에 둔다. `id`는 문서 ID, `slug`는 주소 이름, `target`은 그래프 대상 ID다. `sections`의 각 절에 제목과 함께 문단 목록(`paragraphs`), 하위 절 목록(`subsections`) 또는 둘 다 둔다. 하위 절은 한 단계까지이며 제목과 문단 목록을 갖는다.

- 문단마다 문서 안에서 고유한 양의 정수 `number`, `kind`(`fact` 또는 `interpretation`), `text`, 한 개 이상의 `evidence`가 필요하다. 해석은 제목이 ‘성격’이나 ‘관계’로 끝나는 절과 그 하위 절에서 서로 다른 장면이 둘 이상일 때 쓴다. 문장과 근거가 실제로 맞는지는 [글쓰기 지시서](../docs/graphrag/WIKI_WRITING_GUIDE.md)에 따라 사람이 확인한다.
- 기록은 `kind`(`relation`, `identity`, `hook`, `open_hook`)와 `id`를 쓴다. 미해결 단서의 ID는 `item_id`다. `infobox`에도 이 형식을 쓴다. 정보표 행에 확신도(`confidence`, 없으면 `null`)를 담는다. 정사·성립 관계 중 확신도가 ‘가능성’인 기록은 사실에서 제외한다. 사실로 분류하지 않은 기록에는 맥락이나 판정과 함께 주장자를 제공하고, 주장자 정보가 없으면 ‘주장자 없음’으로 둔다.
- 장면은 `kind`를 `scene`으로 두고 `scene_id`를 적는다. `ranges`는 1부터 시작하고 양 끝을 포함한다. `[[2, 4], [7, 7]]`은 2~4줄과 7줄이다. `branch_option`은 `choice_line`과 `option_text`로 지정한다. 범위 없이 선택지만 쓰면 그 선택지에 해당하는 줄만, 둘 다 생략하면 장면 전체를 쓴다. 범위와 선택지를 같이 쓰면 범위 안에 그 선택지가 있어야 하며 다른 선택지의 줄은 넣지 않는다.
- 링크는 `[[대상 ID|보이는 글자]]`다. `#`은 그대로 두고 링크 안의 `[`, `]`, `|`, `\` 앞에는 `\`를 붙인다. JSON 문자열에서는 `\` 하나를 `\\`로 적는다. 문서가 없는 대상은 글자만 남긴다. 그래프에 없는 ID는 오류다.

## 근거 파일과 결과

[근거 스키마](content/schemas/references.schema.json)에 맞춰 검사 도구가 `content/references/{slug}.json`을 쓴다. `p3.2`는 3번 문단의 두 번째 근거, `infobox.1`은 정보표의 첫 기록이다. `source_id`는 글에 적힌 번호, `id`는 검토 시점에 이어진 번호다. 원문 해시는 사용한 `scene_lines`의 글·화자·선택지로 만든다.

- `auto`는 사라진 번호에서 `inherited_by`를 따라 처음 만난 살아 있는 기록이 핵심 칸과 근거까지 일치한 경우다. 검증 여부는 `semantic_validated`로 비교한다. 처리 이력인 `pass3_status`와 `pass3_source`는 비교하지 않는다.
- `review`에는 새 근거, 변경된 핵심 칸·위치·원문, 장면별 대상 변경과 연결 후보가 나온다. 후보를 검토한 뒤 글 파일에서 번호를 직접 고친다. 후보가 하나여도 자동으로 고르지 않는다.
- `errors`에는 잘못된 글이나 근거, 상속·후보 탐색 중 발견한 순환이 주소 이름과 함께 나온다. 오류가 있어도 나머지 글을 끝까지 검사한다. `notes`는 설명만 달라진 기록이다. 설명 속 기록 번호만 바뀌면 무시한다.
