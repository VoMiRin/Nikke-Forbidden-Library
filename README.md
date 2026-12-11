
# 니케 금서고
니케 스토리들을 모아놓은 프로젝트입니다.

## 구조
- 앱 시작 시 `public/script-manifest.json`만 로드합니다.
- 검색은 `/api/search`를 우선 호출합니다.
- 검색 API가 없으면 `public/search-index.json`으로 자동 폴백합니다.
- 본문은 사용자가 실제로 스크립트를 열 때만 `public/scripts/*`에서 로드합니다.
- 정적 JSON은 재검증하고, 스크립트 본문 파일은 파일별 버전 쿼리로 바뀐 챕터만 다시 받도록 처리합니다.
- `public/app-version.json`으로 새 배포를 감지해 새로고침 알림을 표시합니다.
- 프로덕션 빌드는 홈·분류·장면의 HTML을 미리 생성합니다. 장면 주소는 `/stories/<분류>/<장면 ID>/`이며 기존 쿼리 주소도 계속 열립니다.

## 로컬 실행
Node.js는 `.nvmrc`에 지정한 **22.23.4**를 사용합니다. 이 버전은
[2026-10-21 보안 업데이트](https://nodejs.org/en/blog/vulnerability/october-2026-security-releases)를 포함합니다.
`npm install`이나 `npm audit fix`만으로 Node.js 런타임이 업데이트되지는 않습니다.

nvm을 사용한다면 프로젝트 디렉터리에서 아래 명령으로 설치·전환합니다.

```bash
nvm install
nvm use
```

`.env.development.local`에 개발 전용 Gemini API 키를 입력합니다. 이 파일은 Git에 포함되지 않습니다.

```dotenv
DEV_GEMINI_API_KEY=개발용_AI_Studio_API_키
```

개발용 키에는 `.env.local`의 `GEMINI_FILE_SEARCH_STORE` 저장소 접근 권한이 필요합니다.
다른 저장소를 테스트할 때만 `.env.development.local`에 `DEV_GEMINI_FILE_SEARCH_STORE`를 추가합니다.

```bash
npm install
npm run dev
```

`http://127.0.0.1:3000`에 접속합니다. `npm run dev`는 화면과 개발용 API 서버를 함께 실행하므로
별도로 `npm run search-api`를 실행할 필요가 없습니다. 포트가 사용 중이면 Vite가 표시하는 주소를 사용하세요.
개발용 API는 빈 로컬 포트를 자동으로 선택하고 해당 개발 화면에서만 연결합니다.

AI Chat은 **`gemini-4-hydrogen` + Flex**로 고정됩니다. 개발용 키가 없으면 실행을 중단하고,
할당량 초과나 Flex 오류가 나도 운영 키·다른 모델·Standard 요금으로 전환하지 않습니다.
개발 모드에서는 SDK·Node 통신·프록시의 응답 대기 제한과 화면의 전체 결과 조회 시간 제한을 해제합니다.
Google에는 `X-Server-Timeout: 3600`으로 1시간의 처리 시간을 요청하지만, 이는 보장되는 제한이 아닙니다.
Google이 먼저 504 등의 오류를 반환하거나 연결이 끊어지면 실패로 표시됩니다.
연결 수립과 개별 상태 조회의 제한은 유지하며, 생성 중인 질문은 시간이 오래 지나도 복구 대상으로 유지합니다.
개발용 질문/답변은 서버 메모리에서만 보관하므로 개발 서버를 종료하면 복구할 수 없습니다.
키를 바꾼 뒤에는 `npm run dev`를 다시 시작하세요.

`npm run search-api`와 배포는 기존 `.env.local`/운영 환경변수의 키·모델 설정을 사용합니다.
개발 전용 파일의 `DEV_*` 값은 배포 설정이나 브라우저 코드에 포함되지 않습니다.

공식 문서: [Gemini 4 Hydrogen](https://ai.google.dev/gemini-api/docs/models/gemini-4-hydrogen),
[Flex 요청 설정](https://ai.google.dev/gemini-api/docs/generate-content/flex-inference).

`npm run dev`는 실행 전에 아래 생성 자산을 자동으로 만듭니다.
- `public/script-manifest.json`
- `public/search-index.json`

### 지식 그래프 조회 (로컬)

`npm run kg:mcp`는 지식 그래프 파일(`data/graph/kg/nikke_graph.db`)을 읽기 전용으로 여는 로컬 MCP 서버(표준 입출력)를 실행합니다.
MCP를 지원하는 클라이언트에 명령 `node scripts/graph/kg-mcp.mjs`를 등록하면 조회 도구 일곱 개를 쓸 수 있습니다.
모델을 부르지 않으므로 여는 데 드는 요금은 없습니다. 그래프 파일은 저장소에 들어 있지 않으며 `node scripts/graph/kg-build.mjs build`로 만듭니다.
명령줄에서 바로 볼 때는 `node scripts/graph/kg-query.mjs ask "<질문>"`을 씁니다.

## 깃허브에 푸시할때
```bash
git add .
git commit -m "Update scripts"
git push
```

## GitHub에 보관하는 파일

웹 앱 소스, 스토리 원문과 메타데이터, 빌드·배포·검증 도구 및 설정을 보관합니다.
운영용 `.gemini-file-search-manifest.json`도 증분 동기화에 필요하므로 함께 커밋합니다.

GraphRAG는 향후 서버에서 사용할 인덱스·타이틀별 데이터와 이를 다시 만드는 데 필요한
현재 샤드, 레지스트리, 진행 상태, 연표 원본 및 도구를 보관합니다.
GraphRAG 문서는 `docs/graphrag/`에 모았습니다. 그중 `GRAPH_RAG_SPEC.md`, `GRAPH_RAG_PASS1_RULES.md`,
`GRAPH_RAG_PASS2_B_RULES.md`는 도구와 테스트가 읽으므로 보관하고, 나머지 지시서·보고서는 제외합니다.

작업 보고서, 디자인 시안, 개인 도구 설정, GraphRAG 보수 중간 파일·예전 샤드·파일럿 결과는
`.gitignore`로 제외합니다. 분할 결과는 합쳐진 샤드에 보관하므로 따로 커밋하지 않습니다.
제외한 파일은 로컬에 남으며, 이후 `git add .`를 실행해도 올라가지 않습니다.
이미 추적하던 파일은 `git rm --cached`로 최신 파일 목록에서 제외하며, 과거 커밋에는 남습니다.

## 검색 API 실행
```bash
npm run search-api
```

기본 포트는 `8080`이며 `GET /api/search?q=...` 형식으로 내용 검색을 합니다.
화자까지 함께 좁히려면 `GET /api/search?q=...&speaker=...`를 사용합니다. 이 경우 해당 화자가 직접 말한 텍스트 안에서만 내용이 검색됩니다.
기존 화자 전용 검색용 `GET /api/search?q=...&mode=speaker` 형식도 계속 지원합니다.

분류를 좁히려면 `category=event_stories` 같은 분류 키를 추가합니다. 서버와 정적 fallback은 같은 검색 모듈을 사용하며, 일치 위치 주변의 스니펫과 제목/본문 일치 구분을 반환합니다. 분류는 결과 개수 제한 전에 적용됩니다.

빌드 시 `public/speakers.json`(화자 요약)과 `public/speaker-index.json`(화자별 장면)도 생성됩니다. 검색 화면에서 화자 자동완성과 “화자별 기록 보기”를 사용할 수 있습니다.

코드 검사:

```bash
npm run typecheck
npm test
npm run build
```

보안 관련 환경 변수:
- `ACCESS_CONTROL_ALLOW_ORIGIN`: 허용할 Origin 목록. 쉼표로 여러 개 지정 가능
- `RATE_LIMIT_WINDOW_MS`: 검색 API rate limit 윈도우 시간
- `RATE_LIMIT_MAX_REQUESTS`: 윈도우당 최대 검색 요청 수

AI 질문 관련 환경 변수:
- `ASK_RATE_LIMIT_WINDOW_MS`: IP별 AI 질문 rate limit 윈도우 시간. 기본값은 `600000`
- `ASK_RATE_LIMIT_MAX_REQUESTS`: IP별 윈도우당 최대 AI 질문 수. 기본값은 `10`
- `ASK_GLOBAL_RATE_LIMIT_WINDOW_MS`: 서버 인스턴스별 전체 AI 질문 rate limit 윈도우 시간. 기본값은 `60000`
- `ASK_GLOBAL_RATE_LIMIT_MAX_REQUESTS`: 서버 인스턴스별 윈도우당 전체 AI 질문 수. 기본값은 `6`
- `ASK_DAILY_LIMIT_WINDOW_MS`: 서버 인스턴스별 AI 질문 일일 상한 윈도우 시간. 기본값은 `86400000`
- `ASK_DAILY_LIMIT_MAX_REQUESTS`: 서버 인스턴스별 일일 최대 AI 질문 수. 기본값은 `100`
- `GEMINI_MODEL`: 기본 답변 모델. 기본값은 `gemini-3.7-flash`
- `GEMINI_FALLBACK_MODEL`: 기본 모델의 모델별 일일 요청 할당량이 소진되면 사용할 모델. 기본값은 `gemini-3.5-flash-lite`
- `GEMINI_RETRY_COUNT`: Gemini 429/503 재시도 횟수
- `GEMINI_RETRY_INITIAL_DELAY_MS`: Gemini 재시도 시작 대기 시간
- `GEMINI_RETRY_MAX_DELAY_MS`: Gemini 재시도 최대 대기 시간
- `GEMINI_PROVIDER_COOLDOWN_MS`: Gemini 429 후 서버가 새 AI 질문을 잠시 막는 시간
- `GEMINI_COUNT_TOKENS_BEFORE_REQUEST`: `1`이면 Gemini 호출 전에 `countTokens`로 입력 토큰을 선계산

유료 API 보호용 기본값은 IP별 `10회/10분`, 서비스 전체 `6회/분`, 서버 인스턴스별 `100회/일`입니다. `npm run deploy`는 기본적으로 Cloud Run `RUN_MAX_INSTANCES=1`로 배포해 in-memory 제한이 예측 가능하게 동작하도록 합니다.
Gemini 429가 자주 나면 `ASK_GLOBAL_RATE_LIMIT_MAX_REQUESTS`를 낮추거나, `GEMINI_MODEL`을 preview 모델보다 quota가 여유로운 모델로 바꾸는 것이 우선입니다. API 키를 여러 개 넣어도 Gemini rate limit은 프로젝트 단위로 적용되므로 같은 프로젝트 키를 돌려 쓰는 방식은 효과가 없습니다.

`GEMINI_MODEL`에서 `GenerateRequestsPerDayPerProjectPerModel` 일일 할당량 오류가 확인되면 서버는 같은 요청을 `GEMINI_FALLBACK_MODEL`로 즉시 다시 실행합니다. 분당 제한이나 일시적인 503에는 모델을 바꾸지 않고 기존 재시도 정책을 적용합니다. 일일 할당량이 소진된 기본 모델은 태평양 날짜가 바뀔 때까지 건너뜁니다.
AI 답변이 성공하면 응답 하단과 서버 로그에서 입력/검색 도구/출력/총 토큰 수를 확인할 수 있습니다. 단, `GEMINI_COUNT_TOKENS_BEFORE_REQUEST=1`은 Gemini 요청을 하나 더 보내므로 429가 심할 때는 기본값 `0`을 유지하세요.

AI 질문 기록 관련 환경 변수:
- `ASK_LOG_STORAGE`: AI 질문/답변 저장소. `firestore`이면 Firestore에 저장하고, `off`이면 저장하지 않습니다.
- `ASK_LOG_PROJECT_ID`: Firestore 프로젝트 ID. 배포 시 비어 있으면 `PROJECT_ID`를 사용합니다.
- `ASK_LOG_DATABASE_ID`: Firestore database ID. 기본값은 `(default)`
- `ASK_LOG_COLLECTION`: 저장 컬렉션명. 기본값은 `aiAskLogs`
- `ASK_LOG_DEFAULT_STATUS`: 저장 문서의 초기 검수 상태. 기본값은 `pending_review`
- `ASK_LOG_INCLUDE_PROMPT`: `1`이면 사용자 질문을 저장합니다.
- `ASK_LOG_INCLUDE_ANSWER`: `1`이면 AI 답변을 저장합니다.
- `ASK_LOG_WRITE_TIMEOUT_MS`: Firestore 저장 타임아웃
- `SYNC_FIRESTORE_IAM`: `1`이면 배포 중 Cloud Run 서비스 계정에 `roles/datastore.user` 권한을 부여하려고 시도합니다.

AI 질문 기록은 LLM 위키 초안 검수용입니다. 공개 서비스에서는 사용자가 입력한 질문과 AI 답변이 저장될 수 있음을 안내하고, Firestore의 `aiAskLogs` 컬렉션에서 `status=pending_review` 문서만 골라 검수하는 흐름을 권장합니다.

Firebase Hosting의 Cloud Run rewrite는 장시간 요청을 60초 뒤 종료할 수 있습니다. AI 질문은 Firestore에 `generationStatus=processing`으로 먼저 등록되고, 생성 결과에 따라 `completed` 또는 `failed`로 갱신됩니다. 프런트는 최초 요청과 병행해 임의 요청 ID로 `GET /api/ask/result`를 조회하므로, Hosting 연결이 끝나기 전에도 저장된 답변을 즉시 표시하고 생성 실패와 미접수 요청도 구분합니다. 이 복구 기능을 사용하려면 `ASK_LOG_STORAGE=firestore`와 `ASK_LOG_INCLUDE_ANSWER=1`을 유지해야 합니다.

## Gemini File Search 갱신

AI Chat은 Firebase Hosting의 스크립트 파일이나 검색 API의 `search-index.json`을 직접 읽지 않고, `GEMINI_FILE_SEARCH_STORE`로 지정한 원격 자료만 사용합니다. 따라서 이 store 동기화가 성공해야 새 스크립트가 AI 답변에 반영됩니다.

처음 File Search store를 만들 때는 전체 업로드를 한 번 실행합니다. 이 uploader는 각 문서에 원본 경로와 SHA-256 metadata를 함께 기록합니다.

```bash
npm run gemini:file-search:test -- --all --keep-store --concurrency 2
```

출력의 `Store name: fileSearchStores/...` 값을 `.env.local`의 `GEMINI_FILE_SEARCH_STORE`에 저장한 뒤, sync를 한 번 실행해 `.gemini-file-search-manifest.json`을 생성합니다.

```bash
npm run gemini:file-search:sync -- --dry-run
npm run gemini:file-search:sync
```

기존 store에 manifest가 아직 없다면 dry-run 결과를 먼저 확인하세요. 원격 `sha256`이 로컬 파일과 같은 문서만 안전하게 채택하고, metadata가 없거나 해시가 다른 기존 문서는 재업로드합니다. 모든 로컬 소스를 강제로 재업로드해야 하는 복구 상황에서만 `--force`를 사용합니다. 이 옵션은 store 자체를 새로 만들거나 경로가 매칭되지 않는 원격 문서를 정리하지는 않습니다.

긴 강제 재업로드가 중단됐다면 체크포인트를 확인한 뒤 `--force --start-at <상대경로>`로 해당 경로부터 재개하거나, `--force --only <상대경로>`로 한 파일만 다시 처리할 수 있습니다.

선택적 강제 복구 예시:

```bash
npm run gemini:file-search:sync -- --dry-run --force
npm run gemini:file-search:sync -- --force
```

`gemini:file-search:sync`는 `public/scripts/**/*.txt`와 `data/new_scripts/**/*.ts`의 해시를 manifest에 기록합니다. 수정 파일은 새 문서가 실제 `STATE_ACTIVE`가 된 것을 확인하고 manifest를 원자적으로 체크포인트한 뒤 기존 문서를 삭제합니다. 중간에 실패해도 성공한 문서는 다음 실행에서 이어서 사용합니다. manifest의 store 이름과 현재 설정이 다르면 다른 store의 document ID를 잘못 사용하는 일을 막기 위해 중단합니다.

이 manifest는 이후 증분 비교의 기준이므로 첫 동기화 성공 후 Git에 함께 커밋하세요. 변경이 없는 sync는 manifest의 `updatedAt`도 바꾸지 않습니다.

평상시에는 `npm run deploy`가 빌드 직후 증분 sync를 자동 실행합니다. sync가 실패하면 Cloud Build, Cloud Run, Firebase Hosting 배포를 진행하지 않습니다. 긴급하게 AI 자료 동기화만 건너뛰어야 할 때는 명시적으로 opt-out할 수 있습니다.

```bash
SYNC_GEMINI_FILE_SEARCH=0 npm run deploy
```

자동 배포는 삭제된 로컬 파일을 원격에서 지우지 않습니다. 삭제까지 반영하려면 manifest를 확인한 뒤 별도로 `--prune`을 실행합니다.

```bash
npm run gemini:file-search:sync -- --dry-run --prune
npm run gemini:file-search:sync -- --prune
```

File Search sync는 Cloud Run 배포와 원자적인 한 작업이 아닙니다. sync 성공 후 Cloud Build가 실패하면 새 자료는 기존 AI 서버에 먼저 보일 수 있습니다. 이 경우 원인을 해결한 뒤 같은 `npm run deploy`를 다시 실행하면 증분 상태에서 이어집니다.

## 비공개 Custom GPT 지식 파일

개인용 Custom GPT에 올릴 Markdown 본문 번들은 다음 명령으로 생성합니다.

```bash
npm run gpt:knowledge:build
```

결과는 Git에서 제외되는 `custom_gpt_knowledge/`에 생성됩니다. `manifest.json`의 `uploadFiles`에 나열된 파일만 GPT Knowledge에 업로드하세요. 생성기는 메타데이터에 등록되지 않은 비어 있지 않은 원문도 직접 탐지해 포함하고, 누락된 본문이나 설정된 최대 업로드 파일 수 초과가 있으면 실패합니다.

GPT 설정과 지시문 등 개인용 작업 안내는 로컬에서 관리합니다. 지식 파일은 위 생성 명령과 `manifest.json`의 업로드 목록을 기준으로 사용하세요.

## 빌드
```bash
npm run build
```

빌드 시 아래 순서로 동작합니다.
1. 스크립트 메타데이터와 검색 인덱스를 생성
2. Vite 프로덕션 빌드 생성
3. 기존 React 화면으로 홈·분류·장면 HTML, `sitemap.xml`, `robots.txt`, `404.html` 생성

SSG는 별도 서버 없이 Firebase Hosting에서 제공됩니다. 원문 누락·빈 장면·중복 ID·본문 렌더링 실패는 빌드를 실패시켜 잘못된 페이지가 배포되지 않게 합니다. 대표 도메인은 `VITE_SITE_URL`로 설정하며 기본값은 `https://nikkeforbiddenlibrary.com`입니다. 도메인을 바꾸면 전체 빌드를 다시 실행하세요.

AI 출처는 제공자의 인용 문맥이 로컬 원문의 한 장면에만 정확하게 일치할 때 장면 주소로 연결합니다. 문맥이 없거나 불명확하면 타이틀/분류 링크를 유지합니다. 이 검증에 필요한 원문 파일도 Cloud Run 이미지에 포함됩니다.

SEO 목표는 **“니케 금서고”로 홈페이지 찾기**입니다. 홈에 사이트명·소개·WebSite 구조화 데이터를 제공하고 사이트맵에는 홈만 포함합니다. 장면·분류 HTML은 `noindex,follow`, 원문 TXT와 검색용 JSON은 HTTP `X-Robots-Tag: noindex`로 검색 노출을 제외합니다. 크롤러가 제외 설정을 읽을 수 있도록 해당 경로를 robots.txt로 차단하지 않습니다. 스토리 추가 시 SSG 자동 생성과 사이트 내부 검색·공유는 유지됩니다.

페이지 제목·공유 제목·상단과 하단의 사이트명은 “니케 금서고”로 통일하고, WebSite 별칭에는 한국어 약칭 “금서고”만 제공합니다. Google 검색은 검색어별 노출 허용·차단을 지원하지 않으므로 영문 이름을 제거해도 도메인·외부 링크 등의 신호로 영문 검색에 노출될 수 있습니다. 배포 후 Search Console의 URL 검사에서 홈페이지 재색인을 요청할 수 있으며, 반영은 즉시 이루어지지 않습니다. 자세한 안내는 [Google 사이트 이름](https://developers.google.com/search/docs/appearance/site-names)과 [재크롤링 요청](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)을 참고하세요.

## Cloud Run 검색 API 배포
검색 API 이미지는 [`server/Dockerfile`](server/Dockerfile)을 사용합니다.

Node.js 보안 업데이트는 이미지 재빌드와 Cloud Run 재배포가 필요합니다.
Cloud Build는 `--pull`로 `node:22-slim` 기반 이미지를 새로 확인합니다. 공식 Docker 태그의 보안 패치 반영을
기다리지 않도록, Dockerfile은 공식 Node.js 22.23.4 Linux x64 배포 파일을 SHA-256으로 검증한 뒤
런타임에 설치합니다. 대상은 Cloud Run의 `linux/amd64`입니다.
`npm ci --engine-strict`는 `package.json`의 Node.js 요구 버전(22.23.4 이상인 22.x)을 강제합니다.
다음 런타임 업데이트 때는 Dockerfile의 배포 파일 URL·체크섬, `.nvmrc`, `engines`를 함께 갱신하세요.
또한 `firebase.json`의 `/api/**` rewrite가 `pinTag: true`이므로 Firebase Hosting도 배포해야
사이트가 새 Cloud Run revision을 사용합니다. `npm run deploy`는 기본 설정으로 이 두 배포를 모두 수행합니다.
보안 업데이트 배포에서는 `DEPLOY_HOSTING=0`으로 Hosting 배포를 생략하지 마세요.

예시:
```bash
npm run build:search-assets
gcloud builds submit \
  --region=asia-northeast3 \
  --config cloudbuild.search-api.yaml \
  --substitutions=_IMAGE=asia-northeast3-docker.pkg.dev/YOUR_PROJECT_ID/YOUR_REPOSITORY/nikke-search-api \
  .

gcloud run deploy nikke-search-api \
  --image asia-northeast3-docker.pkg.dev/YOUR_PROJECT_ID/YOUR_REPOSITORY/nikke-search-api \
  --region asia-northeast3 \
  --allow-unauthenticated
```

이 방식은 Docker build context를 저장소 루트로 잡기 때문에 `public/search-index.json`도 같이 이미지에 포함됩니다.

## Firebase Hosting
정적 프런트는 Firebase Hosting에 배포하고, 검색은 Cloud Run으로 보내는 구성이 권장됩니다.

추가 설정 예시:
```json
{
  "hosting": {
    "public": "dist",
    "rewrites": [
      {
        "source": "/api/**",
        "run": {
          "serviceId": "nikke-search-api",
          "region": "asia-northeast3"
        }
      },
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

## 운영 플로우

스크립트를 2주마다 추가하는 흐름은 아래처럼 가져가면 됩니다.

1. `data/new_scripts/*`와 `public/scripts/*`에 새 스크립트 추가
2. 변경사항을 Git에 백업
3. `npm run deploy`
4. 배포 중 build → Gemini File Search 증분 sync → Cloud Build → Cloud Run → Firebase Hosting 순서로 처리되는지 확인

## 배포 직전 체크
1. `npm audit --omit=dev` 결과가 `0 vulnerabilities`인지 확인
2. Cloud Run 환경변수 `ACCESS_CONTROL_ALLOW_ORIGIN` 이 실제 배포 도메인으로 설정되어 있는지 확인
3. 배포 후 `curl -I https://YOUR_DOMAIN` 와 `curl -I https://YOUR_DOMAIN/api/search?q=test` 로 보안 헤더가 붙는지 확인

## 운영 매뉴얼
평소 운영은 아래 순서로 진행하면 됩니다.

1. WSL에서 프로젝트 루트로 이동
```bash
cd ~/nikke-script-archive
```

2. 스크립트나 프런트 코드를 수정
- `data/new_scripts/*`
- `public/scripts/*`
- 필요한 경우 `components/*`, `hooks/*`

3. GitHub에 백업
```bash
git add .
git commit -m "Update scripts"
git push
```

4. 전체 배포
```bash
npm run deploy
```

5. Hosting 설정만 바뀐 경우에만 예외적으로 아래 명령 사용
```bash
firebase deploy --only hosting
```

한 줄 요약:
```bash
수정 -> git push -> npm run deploy
```

## 원클릭 배포
WSL에서 아래 한 줄로 전체 배포를 실행할 수 있습니다.

```bash
npm run deploy
```

이 스크립트는 아래 순서를 자동으로 수행합니다.

1. `npm run build`
2. Gemini File Search 증분 동기화
3. Cloud Build로 검색 API 이미지 빌드
4. Cloud Run `nikke-search-api` 배포
5. Firebase Hosting 배포

현재 GraphRAG는 웹 앱·검색 API에 연결되어 있지 않으므로 `npm run deploy`로 기존 기능만 배포합니다.
GraphRAG 데이터·도구·테스트·문서는 `.gcloudignore`로 Cloud Build 업로드에서도 제외합니다.
Gemini File Search 증분 동기화는 기존 AI 검색용이며, GraphRAG 제외를 위해 끌 필요가 없습니다.

기본값:
- `PROJECT_ID`: 현재 `gcloud config get-value project`
- `REGION`: `asia-northeast3`
- `ARTIFACT_REPOSITORY`: `nikke-containers`
- `IMAGE_NAME`: `nikke-search-api`
- `SERVICE_NAME`: `nikke-search-api`
- `RUN_MAX_INSTANCES`: `1`
- `SYNC_GEMINI_FILE_SEARCH`: `1`

예시:
```bash
PROJECT_ID=nikkeforbiddenlibrary npm run deploy
```

Hosting 배포를 건너뛰려면:
```bash
DEPLOY_HOSTING=0 npm run deploy
```

AI 자료 sync를 긴급히 건너뛰어야 하면:

```bash
SYNC_GEMINI_FILE_SEARCH=0 npm run deploy
```
