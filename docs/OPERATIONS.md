# 니케 금서고 운영 문서

[사이트 소개와 AI 연결 방법](../README.md) · [새 대본 추가 절차](NEW_SCRIPTS_PROCEDURE.md) · [GitHub에 푸시하기](#github에-푸시하기) · [배포 순서](#배포-순서) · [문제 해결](#문제-해결)

저장소 루트에서 명령을 실행합니다. Firebase Hosting은 `dist/`의 정적 페이지를 제공하고, `/api/**` 요청은 Cloud Run의 `nikke-search-api`로 보냅니다. 서버는 본문 검색용 색인과 AI 채팅·MCP가 함께 쓰는 SQLite 지식 그래프를 엽니다.

## 로컬 실행

[.nvmrc](../.nvmrc)에 지정한 Node.js 22.23.4를 사용합니다. nvm을 쓴다면 아래 명령으로 설치하고 전환합니다.

```bash
nvm install
nvm use
npm ci
```

| 목적 | 실행 방법 | 필요한 것 |
| --- | --- | --- |
| 대본 열람과 검색 | `npm run build` 후 `npm run preview` | API 키 없이 정적 색인으로 검색 가능 |
| 화면과 개발 API를 함께 실행 | `npm run dev` | 개발 전용 키. AI 채팅과 MCP에는 그래프도 필요 |
| 운영 설정으로 API만 실행 | `npm run build:search-assets` 후 `npm run search-api` | 기본 포트 8080. 질문을 보내면 운영 설정을 사용하므로 주의 |
| 로컬 MCP 연결 | `node scripts/graph/kg-mcp.mjs` | 그래프 DB. 표준 입출력으로 연결하며 서버 자체는 모델을 호출하지 않음 |

### 개발용 AI 채팅

`.env.development.local`에 `DEV_GEMINI_API_KEY`를 설정한 뒤 `npm run dev`를 실행합니다. 기본 화면은 <http://127.0.0.1:3000>입니다. 포트가 이미 사용 중이면 Vite가 표시한 주소를 엽니다. 개발 API는 자동으로 빈 포트를 배정받고 Vite가 `/api` 요청을 전달합니다.

- 개발 키가 없으면 시작을 중단합니다. 키를 바꾼 뒤에는 서버를 재시작합니다. 키는 Git에 올리거나 `VITE_*` 변수에 넣지 않습니다.
- 개발과 운영 모두 `gemini-4-hydrogen`의 Flex를 사용합니다. **개발 질문도 비용이 발생할 수 있습니다.** 개발 서버는 하루 질문 수와 월 예산으로 요청을 막지 않습니다.
- 개발 중에는 질문과 답변을 메모리에 저장합니다. 서버를 종료하면 답변을 복구할 수 없습니다. 개발 화면의 전체 대기 시간에는 제한이 없지만 제공자가 요청을 종료할 수 있습니다.
- 다른 DB를 시험하려면 개발 전용 파일의 `DEV_GRAPH_DB`에 경로를 지정합니다. DB를 열지 못해도 대본 검색은 동작하며 AI 채팅과 MCP는 503을 반환합니다.

운영 키는 [.env.example](../.env.example)을 참고해 `.env.local`의 `GEMINI_API_KEY`에 따로 설정합니다. [배포 스크립트](../scripts/deploy.sh)는 셸에서 지정한 값, `.env.local`, `.env` 순으로 비어 있는 값을 채웁니다. 운영 키와 비밀 값은 로그나 화면에 출력하지 않습니다.

## 대본과 검색 색인

대본 본문은 `public/scripts/`, 장면 등록 정보는 `data/new_scripts/`에 있습니다. 대본을 추가하거나 고칠 때는 [새 대본 추가 절차](NEW_SCRIPTS_PROCEDURE.md)에 따라 장면 ID, 제목, 화자, 그래프 반영 범위를 확인합니다.

`npm run build:search-assets`는 장면 목록(`script-manifest.json`), 본문 색인(`search-index.json`), 화자 목록과 색인(`speakers.json`, `speaker-index.json`)을 `public/`에 생성합니다. `npm run dev`와 `npm run build`도 이 작업을 먼저 실행합니다.

화면은 장면을 열 때 해당 대본을 불러옵니다. 검색 API를 사용할 수 없으면 브라우저가 정적 색인을 내려받아 [같은 검색 모듈](../lib/search.mjs)로 검색합니다. 따라서 **화면에서 검색이 된다는 사실만으로 서버 상태를 판단할 수 없습니다.** API를 직접 호출해 응답의 `source`가 `api`인지 확인합니다.

| 검색 예시 | 의미 |
| --- | --- |
| `GET /api/search?q=카운터스` | 제목·소제목·본문에서 검색 |
| `GET /api/search?speaker=라피` | 화자로 장면 찾기 |
| `GET /api/search?q=카운터스&speaker=라피` | 라피의 대사 안에서만 ‘카운터스’ 찾기 |
| `GET /api/search?q=카운터스&category=main_story&limit=5` | 메인 스토리에서 검색한 뒤 최대 다섯 건 반환 |

`npm run build`는 색인 생성과 Vite 빌드 후 홈·분류·장면 HTML, `sitemap.xml`, `robots.txt`, `404.html`을 만듭니다. 장면 주소는 `/stories/<분류>/<장면 ID>/`입니다. 대표 주소의 기본값은 `https://nikkeforbiddenlibrary.com`이며 `VITE_SITE_URL`을 바꾸면 다시 빌드합니다. 사이트맵에는 홈만 싣고 분류와 장면은 검색 엔진의 색인 대상에서 제외합니다.

## GitHub에 푸시하기

Git에는 앱 코드, 대본과 등록 정보, 검증한 그래프 기록, 빌드·배포 도구를 보관합니다. 검색 색인, `public/app-version.json`, `dist/`와 로컬 DB 등 다시 만드는 파일은 [.gitignore](../.gitignore)에서 제외합니다.

저장소 루트에서 현재 브랜치가 `main`인지 확인하고 변경 목록을 살펴봅니다.

```bash
git fetch origin
git status --short --branch
```

변경한 파일을 모두 커밋할 때는 아래 명령을 사용합니다. 일부만 담으려면 `git add .` 대신 `git add README.md docs/OPERATIONS.md docs/images/`처럼 경로를 지정합니다.

```bash
git add .
git diff --cached --stat
```

파일 목록을 확인한 뒤 작업 내용에 맞게 커밋 메시지를 적습니다.

```bash
git commit -m "Update scripts"
git log --oneline origin/main..HEAD
```

**위 목록의 커밋이 모두 GitHub에 올라갑니다.** 아직 공개하지 않을 위키 작업 등이 섞여 있으면 푸시를 보류합니다. 모두 올려도 되면 실행합니다.

```bash
git push origin main
git status --short --branch
```

GitHub에 푸시해도 운영 사이트는 그대로입니다. 사이트에 반영하려면 [배포 순서](#배포-순서)를 따릅니다.

## 지식 그래프 갱신

그래프에는 인물 관계, 정체와 단서에 관한 기록, 그 근거가 된 대본 줄이 들어 있습니다. [원문 검증 규칙](graphrag/GRAPH_RAG_PASS3_RULES.md)에 따라 검토한 기록을 DB에 합칩니다. 웹 빌드나 서버 배포가 새 관계를 추출하거나 DB를 자동으로 갱신하지는 않습니다.

**처음 복제한 저장소에는 DB가 없습니다.** 로컬 AI와 MCP를 쓰려면 해당 버전의 `data/graph/kg/nikke_graph.db`와 짝이 맞는 `data/graph/kg/manifest.json`을 준비합니다. 직접 재구축할 때는 `data/graph/manifest.json`과 각 장면이 가리키는 `data/graph/pass1/batches/`의 원문 배치도 필요합니다. 이 두 입력은 Git에서 제외됩니다. 기존에 처리한 장면의 배치가 빠졌다면 해당 작업본에서 복원합니다. 증분용 매니페스트 생성은 이미 처리한 장면을 재사용하므로 과거 배치를 모두 복원하지 않습니다.

### 운영용 DB를 교체할 때

1. 대본과 검증 기록을 갱신한 작업본에서 후보 DB를 만듭니다.

   ```bash
   npm run build:search-assets
   node scripts/graph/kg-build.mjs build
   ```

2. `data/graph/kg/build/report.md`에서 오류, 제외한 기록과 원문 차이를 확인합니다. 조회 도구는 기존 DB를 우선하므로 후보 파일을 명시합니다.

   ```bash
   node scripts/graph/kg-query.mjs ask "라피와 아니스는 어떤 사이야?" --db data/graph/kg/build/nikke_graph.db
   ```

3. 교체할 때는 이전 DB와 매니페스트를 한 쌍으로 백업합니다. `write`가 후보 DB를 운영 경로로 옮기고 매니페스트를 다시 씁니다. 열린 서버는 교체 후 재시작합니다.

   ```bash
   node scripts/graph/kg-build.mjs write
   node scripts/graph/kg-build.mjs check
   node scripts/checkDeployGraph.mjs
   ```

`check`는 그래프 내용과 입력 변경을 검사합니다. [배포 전 검사](../scripts/checkDeployGraph.mjs)는 DB 내용 해시를 매니페스트와 대조하고 웹 장면 ID가 모두 DB에 있는지 확인합니다. 같은 ID의 대사가 바뀐 경우에는 빌드 보고서의 원문 비교도 확인합니다. DB를 `public/`이나 `dist/`에 넣지 않습니다.

### 로컬 MCP와 명령줄 조회

`npm run kg:mcp`로 표준 입출력 서버를 띄울 수 있습니다. MCP 클라이언트에 등록할 때는 실행 파일에 `node`, 인자에 `scripts/graph/kg-mcp.mjs`의 절대 경로를 넣습니다. 로컬 MCP와 조회 명령은 운영 경로에 DB가 없으면 `data/graph/kg/build/nikke_graph.db`를 살펴봅니다.

```bash
node scripts/graph/kg-query.mjs ask "라피가 카운터스를 언급한 장면은?"
node scripts/graph/kg-query.mjs tool get_scene_lines '{"scene_id":"main_04_19","from":1,"to":5}'
```

개인용 Custom GPT 지식 파일이 필요하면 `npm run gpt:knowledge:build`를 실행합니다. `custom_gpt_knowledge/manifest.json`의 `uploadFiles` 목록만 사용합니다. 이 작업은 사이트 배포와 독립적입니다.

## 배포 순서

**서버를 먼저 올리고 검증한 뒤 사이트를 올립니다.** [firebase.json](../firebase.json)의 `pinTag: true` 설정으로 기존 Hosting 배포는 이전 Cloud Run 리비전에 연결돼 있습니다. 서버만 배포하면 `run.app` 주소에서 새 버전을 확인할 수 있습니다. `npm run deploy`의 기본값은 Hosting까지 함께 배포하므로 단계별 배포에서는 첫 명령에 `DEPLOY_HOSTING=0`을 지정합니다.

### 1. 배포 대상과 비용 확인

- `gcloud config get-value project`와 `firebase use`로 두 대상이 같은 프로젝트인지 확인합니다. [기본 Firebase 프로젝트](../.firebaserc)는 `nikkeforbiddenlibrary`입니다. 셸과 `.env.local`의 `PROJECT_ID`가 다른 프로젝트를 가리키지 않는지도 확인합니다.
- 기본 리전은 `asia-northeast3`, Artifact Registry 저장소는 `nikke-containers`, 이미지와 서비스 이름은 `nikke-search-api`입니다. Cloud Build, Cloud Run, Artifact Registry, Secret Manager와 Firestore를 사용할 수 있어야 합니다.
- 되돌릴 수 있도록 현재 Hosting 릴리스와 연결된 리비전·태그를 기록합니다. 첫 그래프 배포에서는 `00060`을 보존합니다. 이전 태그 주소로는 옛 챗에 직접 접근할 수 있어 새 월 한도가 적용되지 않습니다.
- 배포 당일 Cloud Billing에서 이 프로젝트의 **Cloud Run 월 비용 5달러**를 기준으로 실제 지출 100% 도달 시 메일을 받도록 예산 알림을 설정하고 수신자를 확인합니다. 이 알림은 서버를 중지하지 않습니다. AI 월 예산과 별도로 검색·MCP의 서버 비용을 감시합니다.

```bash
npm audit --omit=dev
npm test
npm run typecheck
npm run build
node scripts/checkDeployGraph.mjs
gcloud meta list-files-for-upload
```

운영 의존성 감사와 시험 결과, 누락 장면 수를 확인합니다. [.gcloudignore](../.gcloudignore)가 서버 코드·검색 자산·그래프 DB와 매니페스트 등 [이미지에 필요한 파일](../server/Dockerfile)만 허용하는지 확인합니다. 환경 파일, 다른 그래프 자료, 위키와 문서는 업로드 목록에서 제외합니다.

### 2. 서버 배포와 검증

서버 배포 승인 후 실행합니다.

```bash
DEPLOY_HOSTING=0 npm run deploy
```

스크립트가 웹 빌드와 그래프 검사를 다시 실행한 다음 [Cloud Build](../cloudbuild.search-api.yaml)로 이미지를 만듭니다. 비밀 값과 전용 계정 권한을 설정하고 Cloud Run을 CPU 1개, 메모리 1Gi, 요청 제한 600초, 최대 인스턴스 1개로 배포합니다. Cloud Build에는 명령을 실행한 작업 폴더의 파일이 올라가므로 배포 직전에도 변경 목록을 확인합니다.

- `SYNC_GEMINI_SECRET=1`이 기본값입니다. 동기화 단계에 도달할 때마다 `nikke-gemini-api-key`에 새 버전이 추가됩니다. 기존 최신 버전을 그대로 쓸 때는 `SYNC_GEMINI_SECRET=0`을 지정할 수 있습니다.
- `RUN_SERVICE_ACCOUNT_NAME`의 기본값은 `nikke-search-api-runtime`입니다. 이 계정에 Firestore 프로젝트의 `roles/datastore.user`와 해당 비밀 하나의 `roles/secretmanager.secretAccessor`만 부여합니다.
- 첫 생성 직후 권한 전파가 늦으면 몇 분 기다린 뒤 서버 배포를 재시도합니다. 편집자·소유자 권한을 추가하거나 기본 계정의 권한을 바꾸지 않습니다. 예상 밖의 역할 때문에 중단됐다면 기존 권한부터 검토합니다.

배포된 리비전과 실행 계정을 확인하고 아래 명령으로 서버 주소를 얻습니다. 서비스 이름이나 리전을 바꿨다면 명령도 맞춰 수정합니다.

```bash
gcloud run services describe nikke-search-api --region=asia-northeast3 \
  --format='value(status.latestReadyRevisionName,spec.template.spec.serviceAccountName)'
BASE=$(gcloud run services describe nikke-search-api --region=asia-northeast3 --format='value(status.url)')
curl -fsS "$BASE/healthz"
curl -fsSG "$BASE/api/search" --data-urlencode 'q=카운터스' --data-urlencode 'speaker=라피' --data 'limit=2'
```

1. 상태 응답의 `ok`가 참이고 검색 결과에 라피의 대사가 있는지 확인합니다.
2. 아래 [MCP 확인](#mcp-확인)을 실행합니다. 검색과 MCP는 Gemini를 호출하지 않습니다.
3. 유료 질문 테스트 승인 후 `POST /api/ask`에 질문을 한 번에 하나씩 **2~3개** 보냅니다. 이 질문도 하루 20개에 포함됩니다. 본문은 `prompt`와 매번 새로 만든 `requestId`를 담은 JSON입니다. ID는 `ask_` 뒤에 무작위 16진수 32자를 붙입니다.
4. 모델이 `gemini-4-hydrogen`이고 [요청 설정](../server/aiConfig.mjs)이 Flex인지 확인합니다. 실제 답변과 출처, 저장된 `aiAskLogs`의 완료 상태, `aiUsage`의 일·월 변화를 [정산 기준](#질문-기록과-정산)과 대조합니다. 토큰 수 계산만 성공한 상태에서는 사이트로 넘어가지 않습니다.

### 3. Hosting 배포와 검증

서버 검증이 끝나고 사이트 배포 승인을 받으면 **서버 배포 때 빌드한 `dist/`**와 대상 리비전을 다시 확인합니다. 그 사이에 다른 빌드나 서버 배포가 있었다면 조합을 재확인합니다.

```bash
firebase deploy --only hosting
BASE=https://nikkeforbiddenlibrary.com
```

- 홈, 장면 링크, 본문·화자 검색을 엽니다. `BASE`를 사이트 주소로 둔 채 아래 MCP 확인을 반복하고 실제 AI 클라이언트에서도 연결해 봅니다. 공개 주소를 확인한 뒤 README의 공개 준비 안내를 제거합니다.
- 사이트에서 60초 넘게 걸리는 질문을 보내고 같은 탭에서 답변 끝과 출처가 보이는지 확인합니다. 최초 요청이 끊겨도 `/api/ask/result`가 202에서 200으로 바뀌는지, 저장된 답변과 화면이 일치하는지 확인합니다. 새 질문을 보낼 때마다 비용과 한도가 소모됩니다.
- [접속자별 한도 확인](#접속자별-한도-확인) 절차로 Hosting을 거쳐도 같은 사용자에게 한도가 유지되는지 확인합니다.

### 접속자별 한도 확인

검색, 질문, 답변 조회, MCP와 차단은 [같은 접속자 키](../server/usageBudget.mjs)를 사용합니다. 2026-12-17 미리보기에서 Cloud Run 직접 접속은 `X-Forwarded-For`의 마지막 주소가 접속자였습니다. Hosting을 거치면 마지막 주소는 매번 바뀔 수 있는 Google 중계 주소였고, 끝에서 두 번째 주소가 접속자였습니다.

서버는 Cloud Run이 마지막에 붙인 주소를 기본으로 사용합니다. 아래 조건을 모두 만족할 때만 끝에서 두 번째 주소를 사용합니다.

1. Cloud Run 호스트가 Firebase의 `fh-` 태그 주소이고 `X-Forwarded-Host`가 금서고 도메인 또는 이 프로젝트의 미리보기 주소입니다.
2. 마지막 주소가 [Google 소유 프록시 대역](../server/googleProxyRanges.json)에 포함됩니다.
3. 끝에서 두 번째 주소와 `Fastly-Client-IP`가 같은 유효한 IP입니다.

호스트나 헤더 하나만으로는 경로를 판단할 수 없습니다. 로컬 서버는 소켓 주소만 사용합니다. 원본 IP와 전달 헤더를 앱 로그나 Firestore에 남기지 않습니다.

- 로컬에서 `node --test scripts/usageBudget.test.mjs`로 중계 주소 변경, 사용자 분리, 개인 한도와 차단을 확인합니다.
- 운영에서는 한도가 초기화되도록 해당 접속에서 MCP 사용을 1분 이상 멈춥니다. 같은 네트워크에서 1분 안에 공개 MCP로 가벼운 `ping` 요청을 순차적으로 보내고 첫 429 또는 61번째 요청에서 중단합니다. 같은 인스턴스에서 60번 성공 후 61번째에 429가 와야 합니다. 이 확인에는 모델 호출이 없습니다.
- 도메인, Hosting 연결 방식 또는 중계 대역이 바뀌면 미리보기에서 직접 접속과 Hosting의 키가 같은지 다시 확인합니다. 새 대역이 목록에서 빠지면 한 사용자의 요청이 다시 나뉠 수 있습니다.

대역 목록은 [Google의 프록시 목록 설명](https://developers.google.com/crawling/docs/crawlers-fetchers/google-user-triggered-fetchers) 중 Google 소유 목록만 사용합니다. 현재 파일은 2026-12-16 공개본에서 주소 범위를 넓히지 않고 인접한 CIDR을 합친 것입니다. 갱신할 때는 아래 명령으로 후보를 만들어 차이를 검토하고, 검토한 파일만 `server/googleProxyRanges.json`에 반영합니다.

```bash
python3 - <<'PY'
import ipaddress, json, urllib.request
url = 'https://developers.google.com/static/crawling/ipranges/user-triggered-fetchers-google.json'
with urllib.request.urlopen(url, timeout=15) as response:
    entries = json.load(response)['prefixes']
nets = [ipaddress.ip_network(item.get('ipv4Prefix') or item['ipv6Prefix']) for item in entries]
ranges = [str(net) for v in (4, 6) for net in ipaddress.collapse_addresses(n for n in nets if n.version == v)]
print(json.dumps(ranges, indent=2))
PY
```

### MCP 확인

앞 단계에서 지정한 `BASE`를 사용합니다. 배포 후에는 `POST /api/mcp`로 연결합니다. 브라우저 주소창에서 열면 GET 요청이므로 405가 정상입니다. SDK로 연결해 도구 일곱 개와 실제 호출 결과를 확인합니다.

```bash
BASE="$BASE" node --input-type=module <<'NODE'
import assert from 'node:assert/strict'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'

const client = new Client({ name: 'archive-check', version: '1' })
try {
  await client.connect(new StreamableHTTPClientTransport(new URL('/api/mcp', process.env.BASE)))
  assert.equal(client.getServerVersion().name, 'nikke-forbidden-library')
  const { tools } = await client.listTools()
  assert.equal(tools.length, 7)
  assert.ok(tools.every(tool => tool.annotations?.readOnlyHint))
  for (const [name, args] of [
    ['first_pack', { question: '라피와 아니스는 어떤 사이야?' }],
    ['get_scene_lines', { scene_id: 'main_04_19', from: 1, to: 5 }],
  ]) {
    const result = await client.callTool({ name, arguments: args })
    assert.ok(!result.isError && result.content[0]?.text?.length > 0)
    console.log(name, result.content[0].text.length)
  }
} finally {
  await client.close()
}
NODE
```

## 한도와 운영 설정

아래 값은 [배포 스크립트](../scripts/deploy.sh)와 [한도 계산 코드](../server/usageBudget.mjs)의 기본값입니다. 날짜와 월은 한국 시간으로 구분합니다.

| 대상 | 기본 한도 | 설정과 저장 위치 |
| --- | --- | --- |
| 사이트 AI 질문 전체 | 하루 20개 | `ASK_DAILY_QUESTIONS` · Firestore |
| 사이트 AI 요금 전체 | 월 45달러 | `ASK_MONTHLY_BUDGET_USD` · Firestore |
| 한 사람의 AI 질문 | 하루 5개 | `ASK_PERSON_DAILY_QUESTIONS` · 인스턴스 메모리 |
| AI 요청 전체 | 1분에 6회 | `ASK_GLOBAL_RATE_LIMIT_WINDOW_MS`, `ASK_GLOBAL_RATE_LIMIT_MAX_REQUESTS` · 인스턴스 메모리 |
| 검색과 저장 답변 조회 | 한 IP당 1분에 합계 120회 | `RATE_LIMIT_WINDOW_MS`, `RATE_LIMIT_MAX_REQUESTS` · 인스턴스 메모리 |
| 원격 MCP | 한 IP당 1분에 60회, 전체 300회 | 인스턴스 메모리 · 요청 본문 최대 64 KiB |

일·월 한도와 개인 한도는 양수여야 합니다. 개인 한도는 IP 기반의 근삿값이라 같은 네트워크의 사용자가 공유할 수 있습니다. 메모리 한도와 차단 기록은 인스턴스가 교체되면 초기화됩니다. `RUN_MAX_INSTANCES`의 기본값은 1입니다.

검색 또는 MCP에서 같은 IP가 10분 동안 개인별 속도 제한으로 429를 30회 넘게 받으면 1시간 동안 검색·질문·저장 답변 조회·MCP 요청을 403으로 차단합니다. 전체 속도 제한, 질문 수·요금 한도, 저장 답변 조회에서 발생한 429는 차단 횟수에 더하지 않습니다.

MCP는 Gemini를 호출하지 않으며 사이트 AI 예산이 소진돼도 동작합니다. [MCP 서버](../scripts/graph/kg-mcp.mjs)는 문자열 인자당 1,200자, 배열당 20개까지 허용합니다. 도구 호출 로그에는 도구 이름, 소요 시간, 결과 글자 수를 남깁니다.

### 질문 기록과 정산

운영에서는 `ASK_LOG_STORAGE=firestore`를 사용합니다. `ASK_LOG_PROJECT_ID`는 배포 프로젝트, `ASK_LOG_DATABASE_ID`는 `(default)`, `ASK_LOG_COLLECTION`은 `aiAskLogs`가 기본입니다. 질문과 답변은 서비스 품질 개선을 위해 저장될 수 있음을 화면에서 안내합니다.

1. 질문을 검증한 뒤 Firestore 트랜잭션에서 `aiUsage/day_YYYY-MM-DD`의 `count`와 `aiUsage/month_YYYY-MM`의 `micros`를 확인합니다. 한도가 허용하면 질문 1개와 130,000마이크로달러(0.13달러)를 예약합니다. 월 잔액이 예약액보다 작아도 새 질문을 거절합니다.
2. `aiAskLogs/{requestId}`의 `generationStatus`를 `processing`으로 등록합니다. 운영은 `graph_tools` 방식으로 근거를 찾고, 각 모델 호출 전에 입력 토큰 수를 계산해 남은 예산에 맞춰 출력을 제한합니다.
3. 모든 호출의 토큰을 합산해 실제 사용액으로 예약액을 대체합니다. 실패해도 사용한 토큰은 청구액에 포함하고, 사용량 0이 확인된 실패는 개수와 예약액을 돌려줍니다. 사용량이 불확실하거나 정산 쓰기가 실패하면 예약액이 남을 수 있습니다.
4. 생성 상태를 성공 시 `completed`, 실패 시 `failed`로 갱신합니다. 성공한 문서의 검수 상태 `status`는 기본 `pending_review`입니다. `mode`, `model`, `tokenUsage`, 원문 출처를 확인합니다.

다른 질문이 동시에 들어오지 않은 경우 아래 식을 올림한 정수와 월 문서의 증가분을 비교합니다. 단위는 마이크로달러이며 1달러는 1,000,000마이크로달러입니다.

```text
(입력 − 캐시 입력 + 도구 입력) × 0.75
+ 캐시 입력 × 0.0375
+ (답변 + 생각) × 3.75
```

`ASK_LOG_INCLUDE_PROMPT`와 `ASK_LOG_INCLUDE_ANSWER`의 기본값은 1입니다. 저장 답변 복구에는 `ASK_LOG_INCLUDE_ANSWER=1`이 필요합니다. 로그 쓰기 제한은 `ASK_LOG_WRITE_TIMEOUT_MS=3000`입니다. 요청 ID로 답변을 조회할 수 있으므로 실제 질문, 답변, 요청 ID나 키를 공개 보고서에 싣지 않습니다.

### 긴 답변 복구

운영에서 모델 호출 한 번은 최대 240초, 질문 전체는 최대 8분입니다. [질문 화면](../components/AiAskPanel.tsx)은 최초 요청을 보낸 뒤 8초부터 같은 요청 ID로 `GET /api/ask/result`를 병행합니다. 기본 간격은 2초이며 `Retry-After`가 있으면 반영합니다. 복구 대기 시간은 최대 9분입니다.

일시적인 생성 오류에는 기본 3회까지 재시도합니다(`GEMINI_RETRY_COUNT`). 첫 지연은 `GEMINI_RETRY_INITIAL_DELAY_MS=5000`, 최대 지연은 `GEMINI_RETRY_MAX_DELAY_MS=60000`입니다. 제공자 한도에 닿아 새 질문을 잠시 막을 때는 제공자가 지정한 대기 시간이나 `GEMINI_PROVIDER_COOLDOWN_MS=60000`을 사용합니다.

Hosting에서 약 60초 뒤 최초 연결이 종료되더라도 서버가 저장한 답변을 같은 탭에서 받을 수 있습니다. 상태 조회가 202이면 아직 처리 중입니다. 중복 제출을 피하고 200 응답과 최종 화면을 확인합니다. 등록 기록을 한 번도 찾지 못한 채 404가 30초간 이어지면 화면에 미접수 안내가 표시됩니다.

## 문제 해결

| 증상 | 확인할 곳과 조치 |
| --- | --- |
| 그래프 검사 실패 | 누락된 장면 수와 내용 해시를 확인합니다. 원문과 검증 기록을 맞춘 뒤 DB를 다시 만듭니다. `ALLOW_STALE_GRAPH=1`은 긴급 배포 때 검사 실패를 경고로 바꿀 뿐이며 이미지에 필요한 파일을 대신 만들지 않습니다. |
| 검색은 되지만 AI와 MCP가 모두 503 | 그래프 DB와 매니페스트가 이미지에 들어갔는지, 시작 로그에 그래프 열기 오류가 있는지 봅니다. |
| AI만 503 | Firestore 프로젝트·데이터베이스, 런타임 계정 권한과 로그 설정을 확인합니다. `ASK_REGISTRATION_FAILED`는 질문 등록 실패, `ANSWER_PERSISTENCE_UNCERTAIN`은 완료 결과 저장 여부를 확인 중인 상태입니다. |
| AI가 429 | `DAILY_LIMIT`과 `PERSON_LIMIT`은 한국 시간 다음 자정, `MONTHLY_BUDGET`은 다음 달 1일에 열립니다. 다른 429는 `Retry-After`와 모델 제공자의 제한을 확인합니다. |
| MCP만 중단해야 함 | `MCP_ENABLED=0`으로 서버를 배포하고 검색과 AI를 확인합니다. 사이트에도 적용하려면 해당 리비전에 Hosting을 연결합니다. 복구 시에는 1로 되돌립니다. |
| 서버 주소는 정상인데 사이트는 옛 응답 또는 404 | Hosting이 가리키는 태그와 리비전, `/api/**` 연결을 확인합니다. MCP는 GET 대신 SDK로 검사합니다. |

### 되돌리기와 정리

사이트 배포 전 서버 검증에 실패하면 Hosting 배포를 보류합니다. 사이트 배포 후 되돌릴 때는 이전 Hosting 릴리스와 연결된 리비전·태그가 남아 있는지 확인한 뒤 해당 릴리스로 롤백합니다. `run.app` 기본 주소의 트래픽과 사이트 주소를 각각 확인합니다. 이전 챗으로 돌아가면 새 월 예산이 적용되지 않으므로 비용을 별도로 감시합니다.

태그가 있는 과거 리비전, 활성 비밀 버전과 이전 원격 검색 저장소는 의존 관계를 확인하고 별도 삭제 승인을 받은 뒤 정리합니다. 운영과 롤백에 쓰는 리비전, 해당 리비전이 참조하는 비밀 버전은 보존합니다.

Node.js 보안 업데이트 때는 [.nvmrc](../.nvmrc), [package.json](../package.json)의 `engines`, [Dockerfile](../server/Dockerfile)의 Linux x64 배포 파일과 SHA-256을 함께 확인합니다. 런타임을 교체한 뒤에는 이미지를 다시 빌드하고 서버와 Hosting 양쪽을 검증합니다.
