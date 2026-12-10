# GraphRAG Pass 3 뒤처리 판정 (P3F)

이 문서는 Pass 3 뒤처리 판정자가 읽는다. 판정 기준은 `GRAPH_RAG_PASS3_RULES.md`이다. 이 문서는 세 가지를 정한다.
- 뒤처리 묶음의 입력·출력과 일하는 순서
- Pass 3 도중 사용자가 내린 결정(3절)

## 1. 할 일

Pass 3 판정(GPT 두 번 → 재판정 → 블라인드 감사 → 최종 판정)이 끝났다. 판정은 기록에 반영됐다. 사용자 결정 덮어쓰기와 기계 정리도 했다. 그래도 기계로 정할 수 없는 것이 남았다. 아래 세 가지다.
- 판정 노트에 적힌 뒤처리
- 사용자 결정에 어긋날 수 있는 후보(도구가 훑어 뽑음)
- 기계 정리가 넘긴 것

이 묶음에는 그런 **과제**들이 들어 있다. 과제마다 메모(`tasks[].items[].note`)가 무엇을 확인할지 말한다.

- **판정 대상은 지금 상태(`items[].current.record`)다.** Pass 2 원 기록에 대한 판정이 아니다. 이 점이 최종 판정(ADJUDICATE)과 다르다.
- 판정의 근거는 대본 원문뿐이다(규칙 3.1절). 메모는 의심 거리일 뿐이다. 먼저 원문을 읽고 스스로 판단한다. 메모와 반대 결론도 된다. 원문을 보니 지금 상태가 맞으면 `CONFIRMED`다.
- 메모가 가리키는 결정은 3절에 있다. 결정이 규칙 문서와 부딪히면 결정을 따른다.
- 이 판정은 그대로 반영되고 뒤에 다른 감사가 없다. 한 가지만 예외다. 결정 22로 철회 기록을 되살리면 감사를 한 번 더 받는다.
- **2~5회차**(`P3F2__NNN`~`P3F5__NNN`)에는 두 가지가 더 있다.
  - 메모 출처(`source`)가 '12-10 사용자 결정'이면 메모대로 고친다. 사용자가 원문을 보고 정한 것이다. 원문이 메모의 전제(줄·인용)와 다르면 고치지 말고 보고의 안건에 적는다.
  - (4·5회차) 메모 출처가 'check'인 과제는 마지막 기계 검사가 잡은 의심이다. 의심이 맞는지 원문으로 정하고, 정상이면 `CONFIRMED`로 두고 보고에 까닭을 적는다. '결정 30 맞추기'는 쌍방 claimed 기록의 주장자를 결정 30대로 맞추는 일이다(확인 줄이 같은 근거에 있으면 확인자를 `claimants_refs`에 넣고, 없으면 `bidirectional: false`).
  - 나눈 새 기록(`queue_split_pending`, ID가 `<원 ID>__s<n>`)은 rationale이 없다. 칸·사슬을 1:1로 판정하고 `rationale_new`를 반드시 쓴다. 같은 쌍의 살아 있는 기록과 같은 상태면 `SAME_STATE_SPLIT`으로 철회하고 줄은 그 기록으로 옮긴다(`context_additions`).

## 2. 판정 값의 뜻 (지금 상태 기준)

| `verdict` | 지금 살아 있는 기록 | 지금 철회된 기록(`current.verdict: RETRACT`) |
|---|---|---|
| `CONFIRMED` | 지금 상태가 맞다. 그대로 둔다 | 지금 칸 값 그대로 되살린다 |
| `NEEDS_FIX` | `proposed`대로 고친다 | `proposed`대로 고쳐 되살린다 |
| `RETRACT` | 철회한다 | 철회를 유지한다 |
| `UNDECIDED` | 원문으로 정할 수 없다. 사용자가 정한다(규칙 3.2절) | 같음 |

- `RETRACT`·`UNDECIDED`도 `issues`에 근거 줄을 적는다(규칙 4.1절 그대로).
- `proposed`의 칸·순번은 **지금 기록** 기준이다. `drop_supporting_indices`는 `current.record.supporting_evidence[].i`다. `rationale_quote`는 `current.record.rationale`에서 복사한다.
- **올리기**
  - Pass 3가 낮춘 값을 Pass 2 원 값(`items[].pass2`)까지 되돌리는 것은 `proposed`로 한다. 대상은 확신도, `established`, C·B의 `link_verdict`다.
  - 되돌리는 칸에는 `issues`를 붙이지 않고, 까닭을 `upgrade_flags`에 적는다(확신도는 `CONFIDENCE_TOO_LOW`, `established`는 `ESTABLISHED_DOWNGRADED`, 근거 줄 포함). 다른 칸을 함께 고치면 그 칸에는 `issues`를 붙인다. 되돌리기만 하면 `NEEDS_FIX`에 `issues`가 비어도 된다.
  - Pass 2 원 값보다 높이 올려야 하면 `upgrade_flags`에 적는다. 사용자가 정한다.
- 끝점·관계 종류·사슬을 바꾸는 제안도 그대로 반영된다. 규칙 4.2절 첫 줄(다른 판정자가 다시 판정)은 이 일에 맞지 않는다. 그래서 더 조심해서 원문으로 확인한다.
- 한 과제의 `link_ids`는 함께 본다. 그중 메모가 참고로만 든 기록도 판정한다. 고칠 것이 없으면 `CONFIRMED`다.

## 3. 사용자 결정 (2026-12-08~10)

메모의 "결정 N"은 아래 번호다.

**관계 종류·성립**
- 1: 제안(claimed)과 수락(established)을 따로 적은 기록은 나눔을 유지한다. `SAME_STATE_SPLIT`이 아니다. 이 까닭으로 철회된 제안 기록은 되살린다.
- 2: 장소 노드가 target인 기록
  - 출신·고향·거주·체류·"내 집"은 `lore_or_management`다.
  - 원문에 일원이라는 말이 있을 때만 `affiliation`이다. 가입, "우리 ○○", 소속, 다른 세력과 맞서 편을 가르는 말이 그렇다.
  - 관계 종류만 틀린 철회라면 종류를 고쳐 되살린다.
- 3: 감사 한마디
  - 상대가 나에게 해 준 일(도움·응원·보호·희생)에 대해 그 사람을 향한 감사는 `affinity_or_trust` + `claimed`다.
  - 거래·의례·인사치레·반사적 한마디로 관계 상태가 드러나지 않으면 단발이라 철회한다.
- 4: 감시(경찰이 조직을 눈여겨봄)는 `conflict_or_hostility`다.
- 5: 관계 종류의 경계
  - 두려움은 `conflict`다.
  - 애원하며 원망하는 것은 affinity가 줄어든 것이다.
  - 초대 1회, 결정 유예를 요청하고 수락하는 것은 관계다.
  - 우호 없이 거리를 두는 것, "날 귀찮아해"는 affinity다.
- 6: 개조, 흉내·모방은 `origin_or_transformation`이다.
- 22: GPT가 관계 종류만 틀렸다며 통째로 철회한 기록(`current.issues`가 `WRONG_RELATION_TYPE`뿐)은 관계 자체가 원문에 있으면 되살린다.
  - 더 맞는 종류가 있으면 고쳐 되살린다(`NEEDS_FIX`, `relation_type` + `rationale_new`).
  - 원문을 보니 지금 종류가 맞으면 그대로 되살린다(`CONFIRMED`).
  - 9종 어디에도 맞지 않거나 관계가 아니면 철회를 유지한다(`RETRACT`).
  - 사건·개념 끝점처럼 규칙이 종류를 정하지 않은 모양은 고른 종류와 함께 보고의 안건에 적는다.
- (12-10) 사건·작품 끝점과의 관계(가해·피해·관련·시청)는 `lore_or_management`다.
- (12-10) 방주에서 직무로 일함, 방주에서 추방(배속 처분), 시민권은 `affiliation`이다. 거주·체류·거주 거부는 `lore_or_management`다(결정 2).
- (12-10) 요구·주장만 있고 관계 상태가 드러나지 않으면(집단이 자치권·출입을 요구함) 기록하지 않는다.
- 28: 업소 직원
  - 장소 노드(코인 러시 등)라도 상시 직원·고용·인턴이면 `affiliation`이다.
  - 일회성 일, 손님, 단골, 스쿼드가 업소를 운영하는 것은 `lore_or_management`다.
  - 777 스쿼드(루주·누아르·블랑·쥰)는 코인 러시 직원이다.
  - (12-10) 여러 날 이어 일한 임시 근무도 `affiliation`이다. 이벤트 기간 임시 메이드, '당분간' 바텐더, 휴가 내고 분점에서 일함, '가끔씩' 되풀이해 일하러 감이 모두 그렇다. 하루 한 번 돕기는 일회성(`lore_or_management`)이다.
  - (12-10) 업소를 맡아 운영하는 임시 점장은 운영이라 `lore_or_management`다.
  - (12-10) 상시 사서처럼 기관에 늘 일하는 사람은 `affiliation`이다. 예: 아르카나·레이블 → 방주 도서관.
- 31: 같은 대상의 별칭 유래는 자기 고리 `identity_or_naming`을 허용한다. 붙인 쪽이 등록된 대상으로 원문에 나오면 그쪽을 subject로 둔다.

**사실 지위·방향**
- 7: 한 사람만 말한 혈연은 `bidirectional: false`다.
- 8: 한쪽만 쓴 협력 끝남은 `false`다.
- 9: 제3자가 "친구로서 ~해라"고 하면 `true`다.
- 10: 1인칭 지휘관 독백 지문은 `established`다.
- 11: 겉으로 수락하고 속을 숨기면 `claimed`다.
- 30: 확인자
  - 상대가 확인하는 줄이 **같은 기록 근거에** 있어 `bidirectional: true`면, 확인한 사람도 `claimants`에 넣는다. `claimants_refs`에는 전체 목록을 적는다.
  - 확인이 별도 기록에만 있으면 claimed 쪽은 `false`다(규칙 3.4).
  - 근거에서 말만 했을 뿐 확인하지 않은 사람은 넣지 않는다.
  - (12-10) 두 인물 끝점의 관계를 **제3자**(끝점이 아닌 사람)가 말한 것은 `bidirectional: true`에 그 제3자 claimed 그대로다(규칙 3.4). 결정 30은 끝점 쪽이 말한 경우다.
  - (12-10) 끝점이 단체(세력·부대·조직)면, 그 **일원**이 자기 단체와 상대 사이의 관계를 말한 것은 그 단체의 한쪽 주장이다. 상대 단체 쪽 확인이 같은 근거에 없으면 `bidirectional: false`, 방향은 말한 쪽 단체 → 상대다. 양쪽이 각자 다른 장면에서 말했으면 기록 둘이 각 방향을 맡는다.
  - (12-10) 위 단체 일원 줄은 '서로 ~하는 사이'(협력·동맹·친구 등)를 한쪽만 말한 경우다. 한쪽이 한 일(위협·명령·공격 등)은 원래대로 한 쪽 → 당한 쪽 방향이고, 말한 일원은 주장자로만 넣는다.
  - (12-10) 회고의 시점이 정해지지 않아도, 같은 장면의 지금 기록이 그 회고를 받아 말하면(예: '키우고 보호했던 이들이니 → 편을 든다') 회고 기록을 지금 기록의 앞 기록에 더한다. 이미 있는 앞 기록은 그대로 둔다(앞 기록 여럿).
  - (12-10) 같은 문답의 반대 방향 기록이 따로 살아 있으면 확인자를 넣어 쌍방으로 만들지 않고, 두 기록 모두 방향 기록(`bidirectional: false`)으로 둔다(규칙 3.4 방향 기록 둘).

**맥락·시점**
- 16: 갈래 안의 정사 과거 회상은 `canon`이다. 모든 갈래가 같으면 `canon`이다.
- 32: 망상 설정(길로틴 [협회]·[조직])은 `canon` + `claimed`다. 실제 상황극 대사만 `roleplay`다. canon은 정사 맥락이라는 뜻이고, 사실인지는 `epistemic_status`가 맡는다.
- 35: 인물이 이야기를 들려주는 틀이라도 과거가 화면 장면으로 그대로 나오면 보여 주는 회상이다. `scene_present`로 두고, 표지 줄을 `script` anchor로 잡는다.
- 36: 회상 표지 줄 없이 장면이 끊겨 과거로 넘어가면 과거가 시작되는 첫 줄을 anchor로 잡는다.
- 43: 화면이 과거로 넘어가지 않는 회고는 `past_before_scene`이다.
  - 회고하는 사람의 말 속 과거 대사가 화자명으로 나와도 그렇다.
  - 소리만 나오는 녹음 재생도 그렇다.
- 같은 회상 줄을 쓰는 기록끼리는 시점(`temporal_anchor`·`anchor`)을 맞춘다.
- (12-10) 회고하는 사람이 "그랬더니···"~"그렇게 말하는 거 있지?"처럼 앞뒤를 자기 말로 감싸면, 안쪽에 화자명 대사가 길게 나와도 화면이 넘어간 것이 아니라 `past_before_scene`이다(결정 43).
- (12-10) 보여 주는 회상 안에서 인물이 그보다 더 앞선 계기를 말해도, 관계가 그 회상 장면 안에서 드러나면 `scene_present` + 회상 표지 anchor다.
- (12-10) 회상 표지가 겹겹이면(전체 시작 표지 + 구간 표지) 관계가 나오는 구간에 가장 가까운 표지를 anchor로 둔다.
- (12-10) 꿈속에서 갈래 사건을 다시 보면 맥락은 꿈(`dream_or_hypothetical`)이다. 원래 갈래 사건은 그 갈래 장면의 기록이 맡는다.
- (12-10) 인물들이 공유하는 설정 속 칭호·지위(길로틴·클로이의 [균형의 수호자] 등)는 실제 과거에 주고받았어도 `canon` + 설정을 공유하는 사람들의 `claimed`다(결정 32와 같은 모양).
- (12-10) 작중 작품(드라마·소설·게임) 속 인물끼리의 관계는 `roleplay_or_sim`이다.
- (12-10) 그 일이 원문 장면으로 나오면 연표 번호가 없어도 anchor는 `timeline`(그 장면)이다. `script`는 상대 시점을 말로만 가리킬 때다.
  - 같은 과거를 다루는 기록이 여럿이면(보여 주는 회상에서 드러난 것, 나중 장면에서 '그때'라고 돌아보는 것) anchor를 모두 그 과거가 나오는 장면으로 맞춘다. 나중 장면의 '그때' 말을 표지로 쓰지 않는다. 시점 칸(`scene_present`/`past_before_scene`)은 그 기록이 어디서 드러나는가로 그대로 둔다.
- (12-10) 감싼 회고 속 화자명 대사는 시점만 회고(`past_before_scene`)다. 사실 여부(`epistemic_status`·`claimants`)는 그 안에서 실제로 말한 사람 기준으로 둔다. 전하는 사람(회고하는 사람)의 주장으로 낮추지 않는다. 전하는 말이 틀렸을 낌새가 원문에 있을 때만 예외다.

**사슬·순서**
- 14: 말 → 실행은 `changes_from`, 이어 하기는 `continues`다.
- 15: `contradicts`는 주장끼리만 쓴다.
- (12-10) 같은 장면 앞에 같은 쌍·같은 방향·같은 종류의 살아 있는 기록이 있으면 `initial`이 아니라 그 기록에서 잇는다(새 계기로 따로 둔 경우에도).
- (12-10) 같은 이야기의 **앞 장면**에 같은 쌍·방향·종류의 살아 있는 기록이 있어도 거기서 잇는다(`order_basis` `script`, 한 이야기 안 장면 순서는 정해져 있음). 서로 다른 이야기(연표 번호 없음)끼리는 결정 26대로 잇지 않는다.
- (12-10) 과거 회고(`past_before_scene`) 기록의 사슬은 **시간 순서**로 둔다. 줄 순서로 잇지 않는다.
  - 회고끼리는 원문이 과거의 앞뒤를 보여 줄 때만 그 순서로 잇고, 모르면 잇지 않는다.
  - 회고 기록을 같은 장면의 지금 상태 기록 뒤에 잇지 않는다. 회고가 말하는 과거가 지금 상태보다 앞이면 회고 기록을 앞에 두고 지금 상태 기록이 그 뒤를 잇는다.
- (12-10) 같은 화자의 같은 말이라도 다른 사건(연표가 크게 떨어진 다른 장면)에서 나오면 새 계기라 따로 두고 사슬(`continues`, `official_timeline`)로 잇는다. 한 기록에 합치지 않는다(결정 27).
- (12-10) 사슬 칸(`progression`·`prev_link_ids`·`order_basis`)을 고칠 때 맞는 코드가 따로 없으면 `CHAIN_MISLINKED`를 쓴다. 바뀜인데 `continues`로 둔 것, 이어야 할 앞 기록을 안 이은 것(`initial`·`standalone`), 더 맞는 앞 기록이 있는 것이 모두 여기다. `field`는 고친 칸이다. 다른 코드를 빌려 쓰지 않는다.
- 17: 원문이 상태를 언급해 잇는 것은 `script`다. 배속·부임이 시작되는 장면도 포함한다.
- 26: 연표 번호가 없는 이야기의 `order_basis`
  - 기본은 `unknown`이다.
  - 원문만으로 앞뒤가 정해질 때만 `script`다. 예: 앞 기록이 원문상 '처음 만난 순간'이거나 결성 장면일 때.
- 27: 같은 쌍이 같은 감정을 다시 말하는 경우
  - 새 계기(다른 사건·다른 상황)가 있을 때만 따로 둔다.
  - 같은 사건을 두고 말만 바꿔 다시 말하면 합치고, 새 표현은 근거 줄로 붙인다.
  - 되풀이는 같은 화자만 본다. 경계 사례는 지금 판정을 존중한다.
- 42: 연표 없는 여러 이야기를 한 기록에 묶었다가 `ORDER_BASIS_UNSUPPORTED`로 근거를 뺀 경우
  - 뺀 근거(`items[].pass2.dropped_evidence`)를 이야기별 새 기록으로 나눠 살린다(`split_parts`, 5절).
  - 같은 이야기의 줄은 한 부분에 넣는다.
  - 남는 기록이 이미 다루는 이야기의 줄은 남는 기록의 근거로 되돌린다(`evidence_additions` 또는 `add_supporting_evidence`).

**C 단서↔공개**
- (12-10) 끝점과 질문·답이 같은 C 기록이 둘이면 하나만 남기고 나머지를 `SAME_STATE_SPLIT`으로 철회한다. 근거가 더 온전한 쪽을 남기고, 같으면 원래 맞던(지금 `CONFIRMED`) 쪽을 남긴다. 철회하는 쪽에만 있는 근거 줄·덧붙은 답은 남는 쪽에 옮긴다(`context_additions`, rationale은 보고 안건).
- 18·19: 조직까지만 답하거나 행동으로만 답하면 `가능성`이다.
- (12-10) 공개 줄이 인물의 추정('~것 같군요')뿐이고 확정 답이 뒤 장면에 있으면 결정 25대로 `가능성`이다.
- 20: 유물 현상이 다시 나온 것은 `CLUE_TO_CLUE_ONLY`다.
- 25: 공개 장면이 답을 일부만 주고 완전한 답은 다음 장면에 있으면 연결을 살린다. 확신도는 `가능성`으로 두고 근거를 보강한다. 끝점은 옮기지 않는다.
- 44·47: 선택 갈래(`[CHOICE_START]~[CHOICE_END]`) 안에서만 성립하는 공개는 다음처럼 적는다.
  - 확신도 `가능성`
  - rationale에 갈래를 적는다
  - `branch_only_reveal: true`
  - 갈래 밖에서도 공개되면 해당하지 않는다.
  - (12-10) 답의 일부만 갈래에 있으면 핵심 답으로 판단한다. 질문의 주된 물음(누구·무엇)에 대한 답이 모든 갈래에 나오면 `false`이고 확신도를 낮추지 않는다. 한 갈래에만 나오는 덧붙임(예: 소속, 뒷일)은 rationale에 '갈래 ○에서만'으로 적는다. 예: C1__189__012 이름 브라이언은 두 갈래 모두, 재정부 소속은 갈래 1에서만 → `false`.
- 34: 장면 제목(예: 'To. O : 1')은 근거 줄로 인용하지 않는다. rationale에 '제목으로 보아 ~일 가능성'처럼 추론으로 적는 것만 허용한다.

**대상(등록부)**
- 37: FADING AFFECTION의 지휘관(7호)은 회차를 넘어 기억이 이어진다. 이는 `유력한 해석`이다.
  - 그 전제로 Pass 3가 `가능성`으로 낮춘 기록은 Pass 2 값까지 되돌린다.
  - Pass 2 값보다 위로 올려야 하면 `upgrade_flags`에 적는다.
  - 모든 이야기의 7호는 지휘관이다.
- 41: marian_dialog_00~11 필드 대화의 이름 없는 개별 몸체(처분되는 몸체 등)는 부류 `manual#마리아-n_복제_몸체`다. MARIA-n 본편 주인공(→ 마리안)만 `char_마리안`이다.
  - 한 기록에 둘이 섞였으면 `split_parts`로 나눈다.
  - 마리아-2·3…처럼 번호 붙은 몸체는 마리안과 별개다.
- 39: `org_V.T.C.`는 교단 조직이다.
- 40: 액세서리 브랜드 'T.T.스타'는 그룹 `org_T.T._STAR`와 따로 등록돼 있다.
- 그 밖의 등록부 결정
  - 인간에서 니케가 된 같은 개인은 같은 대상이다.
  - 이름 없는 부류 개체('양산형 니케 1기')는 부류로 둔다. 화자명으로 이어 쓰일 때만 개인이다.
  - 시뮬레이션 속 인물은 실제 대상에 잇는다.
  - 방주는 끝점 하나다.

## 4. 입력

- 묶음 JSON: `data/graph/pass3/main/reflect/followup/bundles/P3F<n>__NNN.json`
- 원문 발췌: 같은 이름의 `.excerpts.txt`
- `tasks[]`: 과제
  - `task_id`
  - `link_ids`: 함께 볼 기록
  - `items[]`: 메모. `kind`(종류), `note`(확인할 것), `source`(출처 노트·결정), `link_ids`
- `items[]`: 판정할 기록
  - `link_id`, `kind`(`D`·`C`·`B`), `task_id`, `base_sha`(손대지 않는다)
  - `current`
    - `verdict`: 지금 판정. `CONFIRMED`(Pass 2 그대로) · `NEEDS_FIX`(고쳐진 상태) · `RETRACT`
    - `status`: 어느 단계에서 정해졌는지
    - `evidence_tier`
    - `upgrade_flags`: 앞 판정자들이 낸 상향 신호
    - `issues`: 지금 판정(철회·수정)을 낸 층의 지적(`field`·`code`·줄 범위). 같은 지적이 두 판정에서 나오면 두 번 있다. 그 판정이 맞았는지도 원문으로 본다
    - `record`: 지금 칸 값과 rationale. 철회된 기록은 철회 직전의 칸 값이다
  - `pass2`
    - Pass 2 원 값(올리기 기준선): `confidence`, D는 `epistemic_status`·`bidirectional`, C·B는 `link_verdict`
    - `dropped_evidence`: Pass 2에 있었는데 지금 지지 근거에 없는 줄
- `context_records[]`: 판정하지 않는다. 사슬·같은 상태 판단에만 본다.
  - D: 같은 쌍의 다른 기록. 사슬 이웃, 근거 장면 겹침, 같은 종류·맥락
  - C·B: 끝점이 같은 기록
  - `verdict`는 지금 판정이다.
- `retracted_outside`: 이 묶음 밖에서 지금 철회된 같은 쌍 기록이다. 맡은 기록이 이 기록을 prev로 가리키면 규칙 4.2절대로 사슬을 정리한다.
- `allowed_refs`, `timeline`: 규칙 2.1절과 같다.
  - 끝점·화자를 바꿀 때 `allowed_refs`에 없는 대상이 필요하면 `node scripts/graph/pass3.mjs entity <이름>`으로 공식 키를 찾아 쓴다.
  - 등록된 키면 검사를 통과한다.
- 원문은 `node scripts/graph/pass3.mjs show <scene_id> [시작 끝]`으로 본다. 발췌에 없는 앞뒤 문맥은 꼭 읽는다.

## 5. 출력

`data/graph/pass3/main/reflect/followup/shards/P3F<n>__NNN.json` 하나만 쓴다. 모양은 아래와 같다.

```json
{"schema_version": "pass3-followup-shard-0.1.0", "bundle_id": "P3F1__001", "items": [
 {"link_id": "…", "task": "followup", "verdict": "NEEDS_FIX", "evidence_tier": "EXTRACTED",
  "issues": [{"field": "…", "code": "…", "rationale_action": "REWRITE_REQUIRED", "rationale_quote": null, "line_refs": [{"scene_id": "…", "line_start": 1, "line_end": 1, "quote": "…"}]}],
  "proposed": { /* 규칙 4.2절: 모든 칸, 고치지 않는 칸은 null·[]·false */ },
  "evidence_additions": [], "added_contradicting_evidence": [], "alternative_candidates": [], "upgrade_flags": [],
  "rationale_new": "상태: … / 선후·근거: …",
  "split_parts": [],
  "branch_only_reveal": false}
]}
```

- 판정 칸(`verdict`~`upgrade_flags`)은 규칙 4.1·4.2절과 같다. 원 기록 자리에 지금 기록을 넣고 같은 기계 검사를 한다.
  - `proposed`에서 `claimants_refs`·`prev_link_ids`는 고치지 않으면 `null`이다. `[]`는 "비운다"로 읽힌다. `drop_supporting_indices`·`add_supporting_evidence`·`drop_reveal_indices`는 고치지 않으면 `[]`다.
- **`rationale_new`**
  - 언제 쓰는가
    - `NEEDS_FIX`이고 `REWRITE_REQUIRED` 지적이 있을 때만 쓴다. 그 밖에는 `null`이다.
    - 끝점·관계 종류·`roles`를 고치면 반드시 다시 쓴다.
    - 지금 rationale이 고친 칸이나 원문과 맞지 않으면 `field: "rationale"` 지적과 함께 다시 쓴다. 예: 철회된 기록 ID를 말하는 경우, 확신도와 어긋나게 단정하는 경우.
  - 작성 기준은 `GRAPH_RAG_PASS3_REVIEW.md` 7절과 같다.
    - `상태: … / 선후·근거: …` 형식(D)
    - 사실 주장마다 근거 줄을 붙인다
    - 원문에 없는 동기·감정·설정을 넣지 않는다
    - 칸 값보다 강하게 단정하지 않는다
    - 핵심 근거는 `<scene_id> L<줄>`로 적는다
- **`split_parts`** (D만, 결정 42·41)
  - 나눠 새 기록으로 살릴 근거 줄 묶음의 배열이다. 나눌 것이 없으면 `[]`다.
  - 부분 하나는 `{"line_refs": [원문 인용…], "subject_ref": null, "target_ref": null}` 모양이다.
  - 새 기록은 이 기록의 판정 뒤 칸 값을 복사한다. 근거는 `line_refs`만 들어가고 사슬은 끊긴다(`standalone`). 다음 회차에서 새 기록 하나씩 칸·사슬·rationale을 판정받는다.
  - 끝점이 다르면(결정 41 부류 몸체 등) `subject_ref`·`target_ref`에 키를 적는다.
  - `line_refs`는 남는 기록의 지지 근거와 겹치면 안 된다. 남는 기록에 있는 줄을 옮기려면 먼저 `drop_supporting_indices`로 뺀다. 부분끼리도 겹치면 안 된다.
- **`context_additions`** (없어도 됨, 없으면 `[]`)
  - 맡은 기록에서 뺀 줄이나 나누려던 줄이 같은 쌍의 다른 기록(`context_records`)이 이미 다루는 이야기·장면·상태에 속할 때 쓴다. 그 기록의 지지 근거로 더한다.
  - 모양은 `[{"link_id": "<context 기록>", "line_refs": [원문 인용…]}]`이다. 살아 있는 주변 기록에만 쓰고, 그 기록에 이미 있는 줄은 적지 않는다.
  - 새 기록으로 나누면 같은 상태가 겹치는 경우에 이렇게 한다(규칙 3.4 같은 상태 되풀이).
  - 뺀 줄이 이 쌍의 관계와 상관없으면(대상이 다른 줄 등) 어디에도 더하지 않는다. 다른 쌍의 관계로 보이면 보고의 안건에 적는다.
- **`branch_only_reveal`**: C 기록의 공개가 선택 갈래 안에서만 성립하면 `true`다(결정 44·47). 그 밖에는 `false`다.
- 다 쓰면 `node scripts/graph/pass3-reflect.mjs followup-validate <bundle_id>`를 실행한다.
  - 오류가 있으면 고쳐서 다시 실행한다(최대 3회).
  - 경고는 원문으로 확인한다. 맞으면 그대로 둬도 된다.
  - 통과하려고 근거를 지어내거나 판정을 바꾸지 않는다.

## 6. 보고 (마지막 답 한 번)

```text
[P3F1__001] 12건(CONFIRMED 5, NEEDS_FIX 5, RETRACT 1, UNDECIDED 0, 되살림 1, 나눔 2), followup-validate PASS(경고 0)
- <link_id>: 지금 RETRACT → NEEDS_FIX 되살림(relation_type lore) | 결정 22 | 핵심 줄 <scene_id> L<줄>
- …(바꾼 기록만 한 줄씩. CONFIRMED는 묶어서 "그대로 n건: id, id…")
- 메모와 반대 결론: <link_id> — 까닭 한 줄(있으면)
- 규칙·결정 안건: <정하지 않은 모양, link_id>(있으면)
- 경고를 남긴 이유(있으면)
```

## 7. 하지 않는 것

- 다음은 읽지 않는다.
  - Pass 3 설계·노트 문서와 `scripts/` 소스
  - `data/graph/pass3/main/` 아래에서 맡은 묶음 JSON·발췌 밖의 모든 것. `reflect/followup/basis/`, 다른 묶음 출력, `state.json`, `overrides.json`도 포함한다
  - Pass 2 산출물(`data/graph/pass2/`)
- 출력 파일 하나 말고는 아무 파일도 만들거나 고치지 않는다.
- `context_records`의 기록은 판정하지 않는다. 고쳐야 한다고 보이면 보고의 안건에 적는다.
