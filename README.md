# 니케 금서고

《승리의 여신: 니케》의 한국어 대본을 장면별로 읽고, 기억나는 대사 한마디로 그 장면을 다시 찾을 수 있는 아카이브입니다.

**[nikkeforbiddenlibrary.com](https://nikkeforbiddenlibrary.com/)** · [대사 검색](https://nikkeforbiddenlibrary.com/?view=search) · [AI 채팅](https://nikkeforbiddenlibrary.com/?view=ai_chat) · [내 AI에 연결하기](#내-ai에-연결하기)

<a href="https://nikkeforbiddenlibrary.com/?view=search&amp;q=카운터스&amp;speaker=라피">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/search-dark.png">
    <img src="docs/images/search-light.png" alt="니케 금서고에서 내용에 카운터스, 화자에 라피를 입력해 메인 스토리 4장의 대사를 찾은 화면">
  </picture>
</a>

## 무엇을 할 수 있나요?

- **대본 읽기** · [메인 스토리](https://nikkeforbiddenlibrary.com/stories/main_story/)부터 [이벤트 스토리](https://nikkeforbiddenlibrary.com/stories/event_stories/), 니케 에피소드, 블라블라까지 11개 분류를 둘러보고 장면 주소를 공유할 수 있습니다.
- **본문·화자 검색** · [라피가 ‘카운터스’라고 말한 장면](https://nikkeforbiddenlibrary.com/?view=search&q=카운터스&speaker=라피)을 찾아보세요. 검색 결과를 누르면 해당 대사 앞뒤로 어떤 이야기가 오갔는지 읽을 수 있습니다.
- **AI 질의** · [AI 채팅](https://nikkeforbiddenlibrary.com/?view=ai_chat)에서 인물 관계나 사건을 물어보고, 답변에 달린 출처를 열어 원문과 대조해 보세요.

## 내 AI에 연결하기

> 원격 MCP 연결은 공개 준비 중입니다. 아래 주소는 사이트 배포 후 사용할 수 있습니다.

원격 MCP 서버를 지원하는 AI에 아래 주소를 등록하면, 그 AI가 니케 금서고에서 대본과 인물 관계, 떡밥 기록을 직접 찾아 읽습니다.

```text
https://nikkeforbiddenlibrary.com/api/mcp
```

1. AI의 설정에서 **커넥터** 또는 **연결된 앱**을 열고 **커스텀 커넥터**나 **MCP 서버 추가**를 선택합니다.
2. 이름에 `니케 금서고`, 서버 주소에 위 주소를 넣습니다. 인증은 **없음**, 전송 방식을 묻는다면 **Streamable HTTP**를 선택합니다.
3. 새 대화에서 **니케 금서고**를 켜고 이렇게 물어보세요.

> 니케 금서고에서 메인 스토리 4장 ‘엔-터테인먼트!’를 찾아 줘. 라피가 “이번엔 카운터스 단독 임무입니까”라고 물었을 때 어떤 대답을 들었어? 앞뒤 대사와 함께 설명해 줘.

금서고는 읽기 전용 도구 7개를 제공합니다. 답변은 연결한 AI가 만듭니다. 사이트의 하루 질문 수는 줄지 않으며, 연결한 AI의 사용량과 요금제가 적용됩니다. 위 예시의 답변은 [장면 원문](https://nikkeforbiddenlibrary.com/stories/main_story/main_04_19/?focus=카운터스&speaker=라피)에서 확인할 수 있습니다.

## 대본을 어떻게 연결했나요?

대본 5,749장면에서 인물 관계와 정체에 관한 단서를 뽑고, 떡밥이 처음 나온 장면과 나중에 풀린 장면을 연결했습니다. 각 기록에 근거가 된 장면과 줄 번호를 붙이고 원문과 대조했습니다. 인물의 주장은 확인된 사실과 구분하고, 결론을 내리기 어려운 단서는 미해결로 남겼습니다.

이렇게 연결한 기록이 **지식 그래프**입니다. AI는 그래프에서 관련 장면을 찾고, 필요하면 대사를 더 읽어 답변의 근거로 삼습니다.

## 로컬에서 읽고 검색하기

[Node.js 22.23.4](.nvmrc)로 저장소 루트에서 실행합니다. 대본 열람과 검색에는 API 키가 필요 없습니다.

```bash
npm ci
npm run build
npm run preview
```

터미널에 표시된 주소를 엽니다. 개발용 AI 채팅, 로컬 MCP, 대본 갱신과 배포 방법은 [운영 문서](docs/OPERATIONS.md)에 정리했습니다.

## 비공식 팬 프로젝트

니케 금서고는 팬이 만든 비공식 아카이브입니다. 《승리의 여신: 니케》의 대본과 캐릭터 등 원작에 대한 권리는 원작자와 각 권리자에게 있습니다.
