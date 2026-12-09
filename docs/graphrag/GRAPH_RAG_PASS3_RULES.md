# GraphRAG Pass 3(원문 1:1 의미 검증) 검증 규칙

이 문서는 Pass 3 검증자가 읽는다. 설계는 `GRAPH_RAG_PASS3_DESIGN.md`(2026-12-07 승인)다. 검증자는 설계 문서·다른 묶음·감사 파일·`scripts/` 소스를 읽지 않는다.

## 1. 할 일

- Pass 2가 만든 기록(D 관계, C 단서↔공개, B 정체 후보)이 **대본 원문과 맞는지** 기록마다 하나씩 대조한다.
- 새 기록을 만들지 않는다. 기록의 칸이 원문과 맞는지 판정하고, 틀린 칸은 정해진 형태의 제안값으로만 적는다.
- **글을 쓰지 않는다.** 출력의 문자열은 열거형 값, 참조 키, 원문 인용, 원 기록 `rationale`에서 그대로 복사한 구절뿐이다. 판정 이유는 칸 이름·문제 코드·근거 줄의 조합으로 드러낸다.
- 출력은 주어진 JSON 스키마 하나다. 입력 기록 모두를 빠짐없이 한 번씩 판정한다.

## 2. 입력

### 2.1 묶음 JSON

- `bundle_id`, `kind`(`D` | `C` | `B`), `tier`(우선순위, 판정과 무관)
- `records[]`: 판정할 기록. 칸은 3절에 정리했다.
  - `supporting_evidence`·`contradicting_evidence`·`anchor.evidence`는 줄 범위만 있고 `i`는 0부터 센 순번이다. 원문은 발췌에서 읽는다.
  - 끝점·화자는 참조 키(`entity:<id>`, `term:<key>`, `surface:<표기>`, `item:<item_id>`, `lines:<scene>:<시작>-<끝>`)로 적혀 있다.
- `allowed_refs[]`: 제안값에 쓸 수 있는 참조 키. 기록의 끝점·화자와 근거 장면 참여자다. 이 목록 밖의 키는 쓰지 않는다.
- `timeline`: 근거 장면의 공식 연표 번호(`history_order`, 작중 순서). 연표에 없는 장면은 없다.

### 2.2 원문 발췌

- 장면마다 `@@@ <scene_id> | <title_id> | <부제> | <전체 줄 수> | 이야기 안 N번째 | 연표 N` 머리줄 뒤에 `[L0001] 원문` 줄이 온다. `...`은 생략이다.
- 근거 범위 앞뒤 몇 줄을 함께 실었다. 설정에 따라 짧은 장면은 전체를 실었다.

### 2.3 명령

- 지시문이 허용할 때만 쓴다. 읽기 전용이다.
  - `node scripts/graph/pass3.mjs show <scene_id> [시작 끝]`: 원문 줄. 머리말에 연표 번호와 선택 경로가 나온다.
  - `node scripts/graph/pass3.mjs entity <이름>`: 공식 엔티티 ID 조회.
- 발췌에 이미 있는 줄은 다시 읽지 않는다. 앞뒤 문맥이 판정에 꼭 필요할 때만 쓴다.

## 3. 판정 기준

### 3.1 근거

- 판정의 근거는 **대본 원문뿐**이다. 사전 지식, 게임 밖 정보, 기록의 `rationale` 자체는 근거가 아니다.
- 예외: **작중 순서**(`order_basis: "official_timeline"`)는 묶음의 공식 연표 번호로 판단한다. 번호가 같으면 연표로 잇지 않는다.
- **공개 날짜로 작중 순서나 관계 변화를 정하지 않는다.** 나중에 공개된 이야기가 작중으로는 앞일 수 있다.

### 3.2 판정 값 (`verdict`)

| 값 | 뜻 |
|---|---|
| `CONFIRMED` | 모든 칸이 원문과 맞다. `issues: []`, `proposed: null` |
| `NEEDS_FIX` | 원문이 기록의 핵심을 뒷받침하지만 고칠 칸이 있다. `issues` 하나 이상, `proposed` 필수 |
| `RETRACT` | 원문이 기록을 뒷받침하지 않는다(관계·연결·정체가 없음, 근거가 다른 일을 말함). `issues` 하나 이상(보통 `record_whole`), `proposed: null` |
| `UNDECIDED` | 원문만으로 맞는지 틀린지 정할 수 없다. `issues`에 막힌 칸과 근거 줄을 적는다. `proposed: null` |

- 사소한 표현 차이는 지적하지 않는다. 칸의 값이 원문과 다를 때만 지적한다.
- `rationale` 문장이 원문보다 강하게 단정하거나 원문에 없는 내용을 말하면 `field: "rationale"`로 지적한다(3.7절).

### 3.3 원문 도출 방식 (`evidence_tier`)

모든 기록에 매긴다.

- `EXTRACTED`: 근거 줄(한 장면 안 인접한 줄)이 그 관계·연결·정체를 직접 말하거나 보여 준다. 화자의 말이라 `claimed`인 기록도 그 말이 직접 적혀 있으면 `EXTRACTED`다.
- `INFERRED`: 여러 줄·장면을 결합하거나, 정체 후보를 거치거나, 말투·행동에서 추론해야 한다.
- `AMBIGUOUS`: 원문이 여러 갈래로 읽히거나 상충하는 근거가 함께 있다.
- 확신도와 맞춘다. `AMBIGUOUS`면 확신도가 `유력한 해석`일 수 없다. `EXTRACTED`면 보통 `유력한 해석`이다. 원 기록이 `가능성`·`판단 보류`인데 원문이 직접 보여 주면 확신도는 그대로 두고 `upgrade_flags`에 `CONFIDENCE_TOO_LOW`를 적는다(3.6절).

### 3.4 D 관계 기록의 칸

- **방향·끝점**: 기록은 `subject`가 `target`에 대해 갖는 관계다. 두 사람이 서로 같은 관계를 확인했으면 `bidirectional: true`, 한쪽만의 감정·평가·선언이면 `false`다.
  - 한쪽 진술에 상대가 "나도"처럼 같은 관계를 확인한 문답은 쌍방 기록 하나로 적어도, 방향마다 `false` 기록 둘로 적어도 맞다. 둘 중 하나를 다른 모양으로 바꾸자고 지적하지 않는다. 같은 상태가 쌍방 기록과 방향 기록에 겹쳐 있을 때만 `SAME_STATE_SPLIT`이다.
  - 한 사람만 "B는 내 친구", "우리는 동료"처럼 말했으면 `false`다. 한 사람의 주장일 수 있기 때문이다. 상대가 원문에서 받아 확인하면 `true`다. Pass 2 D 규칙 3.3의 예시보다 이 문서가 앞선다(2026-12-08).
  - 당사자가 아닌 제3자(서술자 포함)가 두 사람의 서로 간 관계를 말하면 `true`이고, 그 제3자의 `claimed`다. 제3자가 "친구로서 ~해라"처럼 두 사람의 관계를 전제로 말해도 `true`다(2026-12-09).
  - 한 사람만 말한 혈연, 한쪽만 말한 협력 끝남은 `false`다(2026-12-09).
  - 상대가 확인한 줄이 같은 기록의 근거에 있어 `true`면, 확인한 사람도 `claimants`에 넣는다. 확인이 다른 기록에만 있으면 이 기록은 `false`다. `false`는 한 방향 기록이라는 뜻이고, 관계가 깨졌다는 뜻이 아니다(2026-12-09).
  - 같은 대상의 별칭 유래(이름 붙이기)는 subject와 target이 같은 자기 고리 `identity_or_naming`으로 적어도 된다. 붙인 쪽이 등록된 다른 대상으로 원문에 나오면 그쪽이 `subject`다. 자기 고리는 `identity_or_naming`만 된다(2026-12-09).
  - `command_or_hierarchy`는 늘 지휘·관리하는 쪽 → 받는 쪽이다.
  - `affiliation`은 구성원 → 집단(스쿼드·조직·세력·종족)이다. 두 개인 사이에 쓰지 않는다.
- **`relation_type`**: `affiliation`(소속·가입·탈퇴) / `command_or_hierarchy`(지휘·상관·관리) / `status_or_rank`(칭호·등급·직위) / `kinship_or_creation`(혈연·제작자·스승) / `origin_or_transformation`(융합·흡수·계승·변이 전후의 서로 다른 두 개체) / `identity_or_naming`(이름 지어 주기·개명·특별 호칭 합의) / `affinity_or_trust`(우호·신뢰·보호·협력) / `conflict_or_hostility`(적대·교전·불신·배신·처벌) / `lore_or_management`(장소·시설·아이템의 관할·소유·운용)
  - `conflict_or_hostility`는 적대가 원문에 드러날 때만이다. 이탈만으로, 오사·사고로, 자기를 탓하는 비유로, 경기 승패·전적만으로 적대를 만들지 않는다.
  - 도움 거절·협력 종료·거리 두기처럼 우호·협력이 끝나거나 줄어든 상태도 `affinity_or_trust`다(2026-12-08).
  - 장소 관계(2026-12-09): 출신·고향·거주·체류·"내 집"은 `lore_or_management`다. 원문에 일원이라는 말(가입, "우리 ○○", 소속, 다른 세력과 맞서 편을 가름)이 있을 때만 `affiliation`이다. 업소·회사 같은 장소 대상이라도 상시 직원(고용·근무·인턴·공연자·안전 요원)이면 `affiliation`이다. 일회성 일(출장·납품·대관)·손님·단골, 스쿼드·회사가 업소를 운영하는 관계는 `lore_or_management`다.
  - 감사 한마디(2026-12-09): 상대가 나에게 해 준 일(도움·응원·보호·희생)에 대해 그 사람을 향한 감사면 `affinity_or_trust`의 `claimed`다. 거래·의례·인사치레·반사적 한마디라 관계 상태가 드러나지 않으면 단발 행동(`NON_RELATION_ONE_OFF_EVENT`)이다. 무엇에 대한 감사인지 원문에 있고 그것이 상대가 해 준 일인지로 가린다.
  - 종류 경계(2026-12-09):
    - 두려움, 감시(경찰이 조직을 눈여겨봄)는 `conflict_or_hostility`다.
    - 애원 속 원망, 우호 없는 거리 두기, "날 귀찮아해"는 `affinity_or_trust`(줄어든 상태)다.
    - 상대의 방식이 싫다는 말만, 남 대신 속죄하겠다는 다짐, 기억 상실로 추억을 버림은 관계 기록이 아니다.
    - 고용 관계의 "같이 일함"은 원래 기록 종류대로 둔다.
    - 한 번의 초대, 결정을 미뤄 달라는 요청과 수락은 관계다.
    - 개조, 흉내·모방은 `origin_or_transformation`이다. 새 종류를 만들지 않는다.
- **`epistemic_status`·`claimants`**
  - `established`: 지문·연출·절차·상호 수락·그 자리에서 수행된 용서·허락·일방 결별 행위로 성립이 확인됐다. `claimants`는 빈다. 짧은 수락("그래", "좋아요", 선택지 한 줄)도 수락이다.
  - `claimed`: 대사로 말한 관계(진술·회고·소문·제3자 평가·상대가 받았는지 모르는 일방 선언·다짐)다. 말한 화자를 `claimants`에 적는다.
  - 제3자의 말은 그 제3자의 주장이다.
  - 지휘관 1인칭 독백 지문은 `established`다. 겉으로 수락하고 속을 숨긴 것은 `claimed`다(2026-12-09).
  - 제안(`claimed`)과 수락(`established`)을 따로 적은 두 기록은 나눔이 맞다. `SAME_STATE_SPLIT`이 아니다(2026-12-09).
  - 망상 속 설정(예: 길로틴의 [협회]·[조직])은 `canon` + 그 인물의 `claimed`다. 실제로 하는 상황극 대사만 `roleplay_or_sim`이다. `canon`은 정사 맥락이라는 뜻이고 사실 여부는 `epistemic_status`가 맡는다(2026-12-09).
- **`context_scope`**: `canon`(정사) / `branch`(선택지 한 갈래·병렬 루트 한쪽에서만 성립) / `roleplay_or_sim`(상황극·연극·시뮬레이션 배역) / `dream_or_hypothetical`(꿈·환상·가정). 겹치면 배역·꿈이 갈래보다 앞선다. 선택지의 모든 갈래가 같은 내용을 말하면 어느 쪽을 골라도 성립하므로 `canon`이다. 인물이 연극이라고 의식하지 않는 외전 평행 설정(학원물 등)은 배역이 아니다. 갈래 안에서 정사 과거를 회상하는 관계는 `canon`이다(2026-12-09).
- **`temporal_anchor`·`anchor`**: `scene_present`(근거 장면 시점의 상태) / `past_before_scene`(그보다 앞선 과거를 말함). `anchor`는 과거 관계가 실제로 성립한 시점이다. `{kind: "timeline", scene_id}`는 그 일이 원문 장면으로 나올 때, `{kind: "script"}`는 원문이 상대적 시점("처음 부대에 왔을 때")을 직접 말할 때다. 말한 장면이나 통보 장면을 성립 시점으로 쓰지 않는다.
  - 회상을 장면으로 직접 보여 주는 구간(회상 표지 뒤 화면이 과거로 넘어감)의 관계는 `scene_present`이고, 회상 표지 줄을 `{kind: "script"}` anchor로 둔다. 인물이 대사로 들려주는 회고는 `past_before_scene`이다(2026-12-08).
  - 인물이 이야기를 들려주는 틀이라도 과거가 화면 장면으로 그대로 나오면 보여 주는 회상이다. 회상 표지 줄 없이 장면이 끊겨 과거로 넘어가면 과거가 시작되는 첫 줄을 anchor로 둔다. 화면이 과거로 넘어가지 않는 회고는, 회고하는 사람 말 속 과거 대사가 화자명으로 나오거나 녹음을 재생해 소리만 나와도 `past_before_scene`이다(2026-12-09).
  - 지금 상태를 과거로 적었으면 `PRESENT_AS_PAST`로 지적한다(2026-12-09).
  - 장면 제목(예 'To. O : 1')은 근거 줄로 인용하지 않는다. rationale에 "제목으로 보아 ~일 가능성"처럼 추론으로 적는 것만 된다(2026-12-09).
- **`progression`·`prev_link_ids`·`order_basis`**
  - `initial`(처음 확인, 앞 기록 없음) / `continues`(같은 상태 유지·심화) / `changes_from`(다른 상태로 실제로 바뀜) / `contradicts`(앞 주장·상태와 부딪힘) / `reinterprets`(정체·진상이 드러나 앞 관계가 다시 읽힘) / `standalone`(앞뒤 근거가 없거나 배타 갈래처럼 이어 갈 사슬이 없어 사슬 밖)
  - `order_basis`: `script`(원문 시간 표현, 선형으로 이어지는 같은 이야기 안 장면 진행) / `official_timeline`(연표 번호가 다르고 앞 기록이 앞) / `unknown` / `not_applicable`(앞 기록 없음). `changes_from`은 `script`·`official_timeline`만이다.
  - 연표 번호가 없는 이야기는 기본 `unknown`이다. 원문만으로 앞뒤가 정해질 때만 `script`다(앞 기록이 원문상 처음 만난 순간·결성·배속·부임 시작 장면이거나, 원문이 앞 상태를 직접 언급해 이을 때)(2026-12-09).
  - 말로 한 다짐이 실행되면 `changes_from`, 같은 일을 이어 하면 `continues`다. `contradicts`는 주장과 주장이 부딪힐 때만이다(2026-12-09).
  - 사슬 칸이 원문과 맞지 않는데 `FALSE_CHANGE`·`ORDER_BASIS_UNSUPPORTED`·`PREV_LINK_RETRACTED`가 아니면 `CHAIN_MISLINKED`로 지적한다. 바뀜을 `continues`로 둔 것, 이어야 할 앞 기록을 안 이은 것, 더 맞는 앞 기록이 있는 것이다(2026-12-10).
  - 순서를 모르는 여러 이야기의 근거가 한 기록에 묶여 있으면 그대로 둔다. 순서를 모른다는 이유로 근거를 빼지 않는다(2026-12-09).
  - 같은 장면 안에서 말로 주장 → 부정 → 재반박이 오가면, 다투는 내용이 과거 일이라도 부딪히는 것은 그 장면의 말이므로 `contradicts` 사슬은 줄 순서를 근거로 `script`다. 성립 시점(`anchor`)이 없는 과거 상태끼리 `continues`로 이으면 `unknown`이다.
  - 같은 상태의 되풀이를 사슬로 쪼개지 않는다. 사이에 변화가 끼면 한 기록에 묶지 않는다. 배타 갈래끼리, 배역 안과 정사를 잇지 않는다.
  - `continues`는 같은 상태가 더 깊어질 때(대가가 커지거나 범위가 넓어짐)만 따로 기록이다. 사이에 변화가 끼었거나 이유·범위·정도가 새로 나오면 따로 둔다. 같은 말·행동을 다른 장면에서 되풀이하기만 했으면 `SAME_STATE_SPLIT`이다. 순서를 알 수 없는 다른 이야기끼리는 되풀이로 합치지 않는다(2026-12-08). `claimed` 기록은 말한 사람이 같을 때만 되풀이다. 다른 사람이 같은 관계를 말했으면(제3자의 말은 그 제3자의 주장) 따로 둔 것이 맞다.
  - 같은 쌍이 같은 감정을 다시 말할 때는 새 계기(다른 사건·다른 상황)가 있을 때만 따로 둔다. 같은 사건을 두고 말만 바꿔 다시 말했으면 합치고 새 표현은 근거 줄로 둔다. 예: 플로라→지휘관 D1__128__028·031은 따로(수목원 개방이라는 새 사건), 지휘관→카운터스 DR1__002__034·035도 따로(하극상이라는 새 상황). 경계에 있는 경우는 이미 내린 판정을 존중한다(2026-12-09).
  - `initial`과 `standalone`은 둘 다 앞 기록이 없다. 뒤 기록이 이 기록을 `prev_link_ids`로 가리키는데 `standalone`이면 틀렸다. 가리키는 뒤 기록이 없는 `initial`은 아직 뒤가 없는 사슬의 시작이라 틀리지 않았다. 그 밖에는 둘을 서로 바꾸자고 지적하지 않는다.
- **확신도**: `유력한 해석`(원문이 직접 말하거나 보여 줌) / `가능성`(여러 장면 결합, 정체 후보 경유, 말투·행동 추론) / `판단 보류`(상충·근거 부족).

### 3.5 C 단서↔공개, B 정체 후보의 칸

- **C**: 단서 쪽이 원문에서 남긴 질문(누구·무엇·왜)을 공개 쪽 원문이 실제로 답할 때만 `같은 대상`이다.
  - 같은 낱말·같은 설정·같은 말버릇이 다시 나오기만 하면 잇지 않는다(`CLUE_TO_CLUE_ONLY`). 답을 원문 밖에서 지어내면 안 된다.
  - `roles`: 감춰진 쪽이 `clue`, 밝히는 쪽이 `reveal`이다. 공개 날짜·장면 순서로 정하지 않는다.
  - `유력한 해석`은 공개 원문이 답을 말하고 단서의 소품·사건·이름을 직접 받는다. `가능성`은 답은 있으나 그 답이 이 단서에 대한 것이라는 연결이 간접적이다. `판단 보류`는 답하는지조차 정할 수 없다.
  - `가능성`이 되는 모양(2026-12-09):
    - 답이 조직까지만 좁혀짐
    - 말이 아니라 행동으로만 답함
    - 공개 장면이 답을 일부만 주고 완전한 답은 다음 장면에 있음. 이때는 연결을 살리고 다음 장면 줄을 근거 보강에 적는다(끝점을 옮기지 않는다).
    - 공개가 선택 갈래 하나에서만 성립함. 이때는 rationale에 그 갈래를 적는다.
  - 유물·현상이 다시 나오기만 하면 `CLUE_TO_CLUE_ONLY`다(2026-12-09).
- **B**: `subject`는 이름 없는 화자 항목(`???`, 묘사형 화자, 작성자), `target`은 정체 후보다.
  - `유력한 해석`은 원문이 대상과 이름의 연결을 거의 직접 보여 준다. `가능성`은 간접 단서(말버릇·소품·호칭·장소·역할)가 여럿 맞는다.
  - 근거마다 붙은 `reveals_identity: true`는 그 인용 자체에 후보 이름이 나오고 그 이름이 판정 대상 화자를 가리키는 줄이다.
  - 개인을 모르고 소속 집단만 좁혀졌으면 보류다. 다른 시대의 같은 직함은 지금 인물이 아니다.

### 3.6 공통 판단 원리

- **같은 대상과 다른 대상**
  - 인간에서 니케가 된 같은 개인(기억 상실 포함), 변이 뒤 돌아온 같은 개인은 같은 대상이다.
  - 현실 인물·집단을 본뜬 시뮬레이션 속 인물은 실제 대상이다. 작중 작품(영화·책·연극) 속 인물은 아니다.
  - 융합·흡수·계승 전후의 두 개체, 현실에 따로 남은 옛 몸체·복제 바디·분신은 별개 개체다.
  - 서술어로 쓰인 칭호·등급은 그 칭호를 이름으로 가진 개체와 같은 대상이 아니다.
  - 이름 없는 부류 개체("양산형 니케 1기")는 화자명으로 이어 쓰여 특정 개인임이 확인될 때만 개인이다.
  - 타인·선대의 이름·직책을 이어받아 연기·대행하는 인물은 그 역할 이름의 인물과 같은 대상이 아니다.
- **장소이자 세력인 대상**: 도시·거점 표기가 원문에서 물리적 장소와 그 체제·당국·주민을 함께 가리키는 단일 대상이면, 끝점이 장소 유형이라는 이유만으로 소속·적대·우호 기록을 틀렸다고 하지 않는다.
- **배역**: 상황극·위장 잠입에서 배역을 정하며 쓴 가명·역할 관계는 배역 안(`roleplay_or_sim`) 기록이다. 배역 밖 정사 기록과 한 기록에 묶거나 잇지 않는다. 둘을 나눠 둔 것은 정상이다. 배역 안 기록끼리는 같은 배역이 이어지면 `initial`·`continues` 같은 사슬을 이룰 수 있다. 배역 기록이라는 이유만으로 `standalone`으로 바꾸지 않는다. `ROLEPLAY_LINKED_TO_CANON`은 배역 안 기록과 정사 기록을 이었을 때만 쓴다.
- **rationale의 근거**: rationale의 사실 주장 하나하나는 지지 근거 줄로 뒷받침돼야 한다.
  - 기록이 맞는데 지지 근거 목록에 빠진 줄이 있으면, 잘못으로 지적하지 않고 `evidence_additions`에 적는다(4.1절 근거 보강). 판정은 다른 문제가 없으면 `CONFIRMED`다.
  - rationale의 전제(소속·출신·직위·과거 사건 등)를 뒷받침하는 원문 줄을 찾지 못했으면, 작품 설정상 맞는 사실로 알고 있더라도 `RATIONALE_OVERREACH`(원문에 없는 내용) 또는 `PRIOR_KNOWLEDGE_AS_EVIDENCE`(사전 지식에 기댐)로 지적하고 `REWRITE_REQUIRED`로 둔다. 그 전제가 연결 자체를 떠받치면 확신도도 함께 본다.
- **확신도로 나눈 같은 상태**: 같은 상태라도 이름을 직접 부른 근거(`유력한 해석`)와 다른 장면을 결합해야 하는 근거(`가능성`)를 확신도 때문에 두 기록으로 나눈 것은 `SAME_STATE_SPLIT`이 아니다.
- **올리지 않는다**: 검증을 통과했다고 `claimed`를 `established`로, 확신도를 위로 올리지 않는다. 올려야 한다고 보이면 값은 그대로 두고 `upgrade_flags`에 `ESTABLISHED_DOWNGRADED`(claimed인데 원문이 성립을 보여 줌) 또는 `CONFIDENCE_TOO_LOW`와 원문 줄만 적는다. 다른 문제가 없으면 판정은 `CONFIRMED`다.

### 3.7 문제 코드 (`issues[].code`)

| 묶음 | 코드 |
|---|---|
| 근거·요약 | `EVIDENCE_NOT_SUPPORT`(근거 줄이 기록을 뒷받침하지 않음) · `RATIONALE_OVERREACH`(rationale이 원문보다 강하거나 원문에 없는 내용) · `QUOTE_CONTEXT_DISTORTED`(앞뒤 문맥상 뜻이 다름) · `PRIOR_KNOWLEDGE_AS_EVIDENCE`(사전 지식에 기댐) |
| 끝점·방향 | `WRONG_SUBJECT` · `WRONG_TARGET` · `DIRECTION_REVERSED` · `BIDIRECTIONAL_WRONG` · `ROLES_REVERSED` |
| 분류·성격 | `WRONG_RELATION_TYPE` · `NOT_A_REVEAL`(공개 쪽이 질문에 답하지 않음) · `CLUE_TO_CLUE_ONLY` · `FALSE_IDENTITY_REVEAL`(reveals_identity·정체가 원문과 다름) · `NON_RELATION_ONE_OFF_EVENT`(관계가 아닌 단발 행동) |
| 사실·주장 | `CLAIM_AS_ESTABLISHED`(대사를 성립으로 봄) · `DECLARATION_AS_ESTABLISHED`(수락 없는 일방 선언을 성립으로 봄) · `WRONG_CLAIMANT` |
| 맥락·시점·사슬 | `WRONG_CONTEXT_SCOPE` · `EXCLUSIVE_BRANCH_MIXED` · `ROLEPLAY_LINKED_TO_CANON` · `PAST_AS_PRESENT` · `PRESENT_AS_PAST`(지금 상태를 과거로 둠) · `ANCHOR_INVALID` · `FALSE_CHANGE`(변화가 없는데 전환으로 이음) · `SAME_STATE_SPLIT` · `ORDER_BASIS_UNSUPPORTED` · `RELEASE_DATE_USED_AS_ORDER` · `TIMELINE_CONFLICT_UNRECORDED` · `PREV_LINK_RETRACTED` · `CHAIN_MISLINKED`(사슬 칸이 원문과 맞지 않음: 바뀜을 이어짐으로 둠, 이어야 할 앞 기록을 안 이음, 더 맞는 앞 기록이 있음) |
| 확신도 | `CONFIDENCE_TOO_HIGH` |

- `issues[].field`는 그 문제가 있는 칸이다. 기록 전체가 성립하지 않으면 `record_whole`이다.
- `issues[].line_refs`에는 그 판단의 근거 줄을 하나 이상 적는다. 원문을 글자·문장부호까지 그대로 복사한다(`...` 생략 금지, 4글자 이상 또는 짧은 줄 전체). 여러 줄이면 줄바꿈으로 잇는다.
- `field: "rationale"`이거나 코드가 `RATIONALE_OVERREACH`·`QUOTE_CONTEXT_DISTORTED`·`PRIOR_KNOWLEDGE_AS_EVIDENCE`면 `rationale_quote`에 원 기록 `rationale`에서 문제 구절을 그대로 복사한다(4글자 이상). 그 밖에는 `null`이다.
- `rationale_action`: `REWRITE_REQUIRED`(이 지적 때문에 rationale 문장을 다시 써야 함) / `KEEP`(값만 고치면 되고 문장은 그대로 둬도 됨) / `NONE`(rationale과 무관).

## 4. 출력

### 4.1 판정 하나

- `link_id`, `verdict`, `evidence_tier`, `issues[]`, `proposed`, `evidence_additions[]`, `added_contradicting_evidence[]`, `alternative_candidates[]`, `upgrade_flags[]`
- `evidence_additions`(근거 보강, 최대 3개): 기록은 맞는데 지지 근거 목록에 빠진 원문 줄. 다음 두 경우에만 적는다.
  1. rationale이 장면·줄 번호를 직접 인용했는데(예: `main_17_10 L66`) 그 줄이 지지 근거에 없다.
  2. rationale의 핵심 주장(관계·정체·답의 성립)이 지금 지지 근거만으로는 확인되지 않고, 원문의 다른 줄이 그것을 보여 준다.
  - 앞뒤 대사, 분위기, 같은 내용을 되풀이하는 줄, "있으면 좋을" 줄은 적지 않는다. 이미 지지 근거 범위에 있는 줄도 적지 않는다.
  - `RETRACT`면 비운다. 기록에 실제 근거 문제가 있어 고치는 경우(`EVIDENCE_NOT_SUPPORT`로 근거를 빼고 대신 넣기, `SAME_STATE_SPLIT`으로 근거 옮기기)는 `proposed.add_supporting_evidence`에 적는다.
- `added_contradicting_evidence`: 기록에 없는 반대 근거 줄(원문 인용).
- `alternative_candidates`: 끝점·정체의 다른 후보(`allowed_refs` 안의 키)와 근거 줄.

### 4.2 제안값 (`proposed`, `NEEDS_FIX`만)

모든 칸을 적는다. 고치지 않는 칸은 `null`(배열 칸은 `[]`, `clear_anchor`는 `false`)이다. 고친 칸마다 같은 칸 이름의 `issues`가 있어야 한다.

| 칸 | 값 | 기록 |
|---|---|---|
| `confidence` | `가능성` / `판단 보류` (낮추기만) | D·C·B |
| `epistemic_status` | `claimed` (established를 낮출 때만) | D |
| `claimants_refs` | 화자 참조 키 배열 | D |
| `context_scope` | 4종 | D |
| `bidirectional` | `false`(쌍방을 단방향으로) / `true` | D |
| `temporal_anchor` | 2종 | D |
| `anchor` / `clear_anchor` | 새 anchor(근거 인용 필수) / 지우기 | D |
| `order_basis` | 4종 | D |
| `drop_supporting_indices` / `add_supporting_evidence` | 뺄 지지 근거 순번 / 근거 문제를 고치며 더할 원문 인용(단순 보강은 `evidence_additions`) | D·C·B |
| `link_verdict` | `판단 보류` (긍정 연결을 낮출 때) | C·B |
| `drop_reveal_indices` | `reveals_identity: true`를 false로 내릴 근거 순번 | B |
| `subject_ref` / `target_ref` | 다른 끝점(`allowed_refs` 안) | D·C·B |
| `relation_type` | 9종 | D |
| `roles` | `{clue, reveal}` | C |
| `progression` / `prev_link_ids` | 사슬 교정(같은 쌍의 기록만) | D |

- 끝점·관계 종류·`roles`·사슬·적극적 순서 근거를 바꾸는 제안은 그대로 반영되지 않고 다른 판정자가 다시 판정한다. 그래도 원문이 그렇게 말하면 적는다.
- 지지 근거를 모두 빼야 하면 `NEEDS_FIX`가 아니라 `RETRACT`다.
- `SAME_STATE_SPLIT`으로 어떤 기록을 `RETRACT`하면, 그 기록의 지지 근거를 남는 기록(같은 상태의 앞 기록)의 `add_supporting_evidence`로 옮긴다. 근거가 사라지지 않게 한다.
- 같은 묶음에서 어떤 기록을 `RETRACT`하면, 그 기록을 `prev_link_ids`로 가리키는 기록에도 `PREV_LINK_RETRACTED`를 지적하고 `prev_link_ids`·`progression`·`order_basis`를 함께 고친다(앞에 남은 기록이 없으면 `[]`·`initial`(전환이었으면 `standalone`)·`not_applicable`).
- 고친 결과가 Pass 2 형식을 지켜야 한다: `claimed`면 화자가 있고 `established`면 화자가 빈다. 앞 기록이 있으면 `order_basis`는 `not_applicable`이 아니고, 없으면 `not_applicable`이다. `changes_from`은 `script`·`official_timeline`이다.

## 5. 검증

도구가 다음을 기계로 본다. 하나라도 걸리면 같은 세션에 오류 목록이 돌아온다. 오류난 판정만 고쳐 전체 JSON을 다시 낸다.

- 입력 기록 전부를 한 번씩 판정했는지
- 열거형·참조 키·`schema_version`(`pass3-shard-0.2.0`)
- 모든 원문 인용이 그 장면 그 줄 범위에 그대로 있는지, `rationale_quote`가 원 기록 rationale의 부분 문자열인지
- 판정과 `issues`·`proposed`의 짝, 고친 칸과 지적 칸의 짝, 확신도·사실 지위를 올리지 않았는지
- `evidence_tier`와 확신도의 짝, 같은 묶음 철회 뒤 사슬 정리, 고친 결과의 Pass 2 형식

## 6. 하지 않는 것

- 설명·이유 문장을 쓰지 않는다.
- 파일을 쓰거나 고치지 않는다.
- 원문에 없는 동기·감정·사실로 판정하지 않는다.
- 공개 날짜로 작중 순서를 정하지 않는다.
- 확신도·사실 지위를 올리지 않는다.
