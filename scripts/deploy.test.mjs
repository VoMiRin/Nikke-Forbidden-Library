import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { makeTestGraph } from './fixtures/graphChatFixture.mjs';
import { contentHashOf } from './graph/kg-lib.mjs';

const mock = `#!/usr/bin/env bash
set -eu
name="$(basename "$0")"
printf '%s %s\\n' "$name" "$*" >> commands.log
case "$name $*" in
  "npm run build")
    printf '[]' > public/search-index.json
    printf '%s' "$MOCK_SCENES" > public/script-manifest.json ;;
  "gcloud iam service-accounts describe"*) exit "\${ACCOUNT_MISSING:-0}" ;;
  "gcloud projects get-iam-policy"*)
    printf '%s\\n' "\${PROJECT_ROLES:-}"
    exit "\${POLICY_FAILURE:-0}" ;;
  "gcloud secrets get-iam-policy"*) printf '%s\\n' "\${SECRET_ROLES:-}" ;;
  "gcloud projects add-iam-policy-binding"*) exit "\${IAM_FAILURE:-0}" ;;
  "gcloud secrets versions add"*)
    secret=""
    IFS= read -r secret || true
    [[ "$secret" == "$EXPECTED_SECRET_VALUE" ]] || exit 97 ;;
esac
`;

function runFixture(t, overrides = {}, graph = 'ok') {
  const source = makeTestGraph(t);
  const root = path.dirname(source);
  const bin = path.join(root, 'mock-bin');
  const dir = path.join(root, 'data/graph/kg');
  for (const folder of [bin, dir, path.join(root, 'scripts'), path.join(root, 'public')]) fs.mkdirSync(folder, { recursive: true });
  for (const command of ['npm', 'gcloud', 'firebase']) fs.writeFileSync(path.join(bin, command), mock, { mode: 0o755 });
  for (const file of ['deploy.sh', 'checkDeployGraph.mjs']) {
    fs.copyFileSync(new URL(file, import.meta.url), path.join(root, 'scripts', file));
  }
  fs.symlinkSync(path.resolve('scripts/graph'), path.join(root, 'scripts/graph'));
  if (graph !== 'missing') fs.copyFileSync(source, path.join(dir, 'nikke_graph.db'));
  if (graph !== 'no-manifest') fs.writeFileSync(path.join(dir, 'manifest.json'),
    JSON.stringify({ content_hash: graph === 'stale' ? 'stale' : contentHashOf(source) }));
  fs.writeFileSync(path.join(root, '.env.local'), [
    'GEMINI_MODEL=old', 'GEMINI_FALLBACK_MODEL=old', 'ASK_RATE_LIMIT_MAX_REQUESTS=99',
    'ASK_DAILY_LIMIT_MAX_REQUESTS=100', 'RUN_SERVICE_ACCOUNT=old-default',
  ].join('\n'));
  const result = spawnSync('bash', ['scripts/deploy.sh'], {
    cwd: root, encoding: 'utf8',
    env: {
      PATH: bin + ':' + process.env.PATH, PROJECT_ID: 'test-project', SYNC_GEMINI_SECRET: '0',
      MOCK_SCENES: '[{"id":"a_00"},{"id":"a_01"}]', ...overrides,
    },
  });
  const log = path.join(root, 'commands.log');
  const commands = fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n') : [];
  return { ...result, commands, find: prefix => commands.find(line => line.startsWith(prefix)) };
}

test('운영 이미지에 DB·코드만 복사하고 정적 폴더에 DB를 넣지 않는다', () => {
  const file = fs.readFileSync(new URL('../server/Dockerfile', import.meta.url), 'utf8');
  assert.match(file, /COPY data\/graph\/kg\/nikke_graph.db data\/graph\/kg\/manifest.json .\/data\/graph\/kg\//);
  assert.ok(file.indexOf('nikke_graph.db') < file.indexOf('server/index.mjs'));
  assert.doesNotMatch(file, /COPY .*\.db .*public|groundingSources|devTransport|public\/scripts/);
  assert.ok(file.includes('COPY server/googleProxyRanges.json ./server/'));
  assert.match(fs.readFileSync(new URL('../.gcloudignore', import.meta.url), 'utf8'), /^!server\/googleProxyRanges\.json$/m);
  for (const name of ['kg-core', 'kg-mcp', 'kg-query', 'usageBudget', 'contentFilter', 'graphChat', 'geminiFallback']) {
    assert.ok(file.includes('/' + name + '.mjs'));
  }
});

test('빌드 뒤 그래프 검사, 전용 계정 생성, 필요한 권한 두 개, 서버와 Hosting 순서', t => {
  const result = runFixture(t, { ACCOUNT_MISSING: '1' });
  assert.equal(result.status, 0, result.stderr);
  const account = 'nikke-search-api-runtime@test-project.iam.gserviceaccount.com';
  const run = result.find('gcloud run deploy');
  assert.match(result.stdout, /Graph OK: 2 scenes/);
  assert.equal(result.commands[0], 'npm run build');
  assert.match(result.commands[1], /^gcloud builds submit --project=test-project /);
  assert.ok(result.find('gcloud iam service-accounts create nikke-search-api-runtime'));
  assert.equal(result.commands.at(-2), run);
  assert.equal(result.commands.at(-1), 'firebase deploy --only hosting:main');
  assert.deepEqual(result.commands.filter(line => line.includes('iam-policy-binding')), [
    'gcloud projects add-iam-policy-binding test-project --member=serviceAccount:' + account + ' --role=roles/datastore.user',
    'gcloud secrets add-iam-policy-binding nikke-gemini-api-key --project=test-project --member=serviceAccount:' + account + ' --role=roles/secretmanager.secretAccessor',
  ]);
  assert.ok(run.includes('--service-account ' + account));
  assert.match(run, /--memory 1Gi --timeout 600 .*--max-instances 1/);
  assert.match(run, /ASK_DAILY_QUESTIONS=20,ASK_MONTHLY_BUDGET_USD=45,ASK_PERSON_DAILY_QUESTIONS=5/);
  assert.match(run, /MCP_ENABLED=1/);
  assert.doesNotMatch(result.commands.join('\n'), /GEMINI_.*MODEL|GEMINI_COUNT_TOKENS_BEFORE_REQUEST|ASK_DAILY_LIMIT_|ASK_RATE_LIMIT_|old-default|roles\/(editor|owner)|compute@/);
});

test('Firebase에서 본 사이트와 위키의 대상과 배포 폴더를 분리하고 API는 본 사이트에만 연결한다', () => {
  const read = file => JSON.parse(fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8'));
  const { projects, targets } = read('.firebaserc');
  const sites = targets[projects.default].hosting;
  assert.deepEqual(sites.main, ['nikkeforbiddenlibrary']);
  assert.equal(sites.wiki.length, 1);
  assert.ok(!sites.main.includes(sites.wiki[0]));
  const { hosting } = read('firebase.json');
  const main = hosting.find(site => site.target === 'main');
  const wiki = hosting.find(site => site.target === 'wiki');
  assert.equal(main.public, 'dist');
  assert.equal(wiki.public, 'wiki/dist');
  assert.ok(wiki.trailingSlash);
  assert.equal(main.rewrites.find(rule => rule.source === '/api/**').run.serviceId, 'nikke-search-api');
  assert.equal(wiki.rewrites, undefined);
  assert.deepEqual(wiki.headers.find(rule => rule.source === '**'), main.headers.find(rule => rule.source === '**'));
  const { scripts } = read('package.json');
  assert.equal(scripts['wiki:deploy'], 'npm run wiki:prepare && firebase deploy --only hosting:wiki');
  assert.ok(scripts['wiki:prepare'].endsWith('npm run wiki:build'));
});

test('기존 서버 계정과 서버만 배포하는 설정, 실제 값 대신 가짜 보조 키 사용', t => {
  const result = runFixture(t, { RUN_SERVICE_ACCOUNT_NAME: 'separate', DEPLOY_HOSTING: '0', MCP_ENABLED: '0',
    PROJECT_ROLES: 'roles/datastore.user', SECRET_ROLES: 'roles/secretmanager.secretAccessor',
    GEMINI_API_KEY: 'YOUR_GEMINI_API_KEY', GOOGLE_API_KEY: 'test-google-key', SYNC_GEMINI_SECRET: '1', EXPECTED_SECRET_VALUE: 'test-google-key' });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.find('firebase'), undefined);
  assert.equal(result.find('gcloud iam service-accounts create'), undefined);
  assert.ok(result.find('gcloud secrets versions add'));
  assert.match(result.find('gcloud run deploy'), /--service-account separate@test-project.*MCP_ENABLED=0/);
  assert.doesNotMatch(result.stdout + result.commands.join(' '), /test-google-key/);
});

test('전용 계정에 넓은 직접 권한이 있거나 권한을 확인하지 못하면 연결하지 않는다', t => {
  for (const env of [{ PROJECT_ROLES: 'roles/datastore.user\nroles/editor' }, { PROJECT_ROLES: 'roles/owner' },
    { PROJECT_ROLES: 'roles/secretmanager.secretAccessor' }, { SECRET_ROLES: 'roles/secretmanager.admin' },
    { POLICY_FAILURE: '1' }]) {
    const result = runFixture(t, env);
    assert.notEqual(result.status, 0);
    assert.ok(result.find('gcloud projects get-iam-policy test-project').includes(
      '--filter=bindings.members=serviceAccount:nikke-search-api-runtime@test-project.iam.gserviceaccount.com'));
    assert.equal(result.find('gcloud run deploy'), undefined);
    assert.doesNotMatch(result.commands.join('\n'), /(?:add|remove)-iam-policy-binding/);
  }
  const other = runFixture(t, { ASK_LOG_PROJECT_ID: 'log-project' });
  assert.equal(other.status, 0);
  for (const project of ['test-project', 'log-project']) assert.ok(other.find('gcloud projects get-iam-policy ' + project));
  assert.ok(other.find('gcloud projects add-iam-policy-binding log-project'));
});

test('해시·장면·파일 누락이면 Cloud Build 전에 중단, 명시적으로 허용하면 경고 후 진행', t => {
  for (const [graph, count] of [['stale', 0], ['no-manifest', 0], ['missing', 2], ['ok', 1]]) {
    const result = runFixture(t, graph === 'ok' ? { MOCK_SCENES: '[{"id":"a_00"},{"id":"new"}]' } : {}, graph);
    assert.equal(result.status, 1);
    assert.deepEqual(result.commands, ['npm run build']);
    assert.match(result.stderr, /그래프를 다시 만든 뒤 배포하세요/);
    assert.ok(result.stderr.includes('빠진 장면 ' + count + '개'));
  }
  const allowed = runFixture(t, { ALLOW_STALE_GRAPH: '1' }, 'stale');
  assert.equal(allowed.status, 0);
  assert.match(allowed.stderr, /그래프를 다시 만든 뒤 배포하세요/);
  assert.ok(allowed.find('gcloud builds submit'));
});

test('빈 키로 비밀값 갱신, IAM 오류 시 배포 중단', t => {
  const invalid = runFixture(t, { GEMINI_API_KEY: 'PLACEHOLDER_API_KEY', SYNC_GEMINI_SECRET: '1' });
  assert.equal(invalid.status, 1);
  assert.deepEqual(invalid.commands, []);
  const denied = runFixture(t, { IAM_FAILURE: '42' });
  assert.equal(denied.status, 42);
  assert.equal(denied.find('gcloud run deploy'), undefined);
});
