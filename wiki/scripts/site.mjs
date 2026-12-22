import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { build, createServer, preview } from 'vite';
import { escapeHtml } from '../../lib/seo.mjs';
import { renderPageDocument, renderSitemap } from '../../scripts/staticPages.mjs';
import { MISSING, ORIGIN, dataPath, metadataFor, pagePath } from '../src/pages.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const configFile = path.join(root, 'vite.config.ts');
const outputDir = (fixtures, db = false) => db ? '.generated/db-dist' : fixtures ? '.generated/fixtures-dist' : 'dist';

async function publicAssets() {
  const dir = path.join(root, '.generated/public');
  await fs.mkdir(dir, { recursive: true });
  for (const name of ['theme-init.js', 'favicon.png']) {
    await fs.copyFile(path.join(root, '../public', name), path.join(dir, name));
  }
}

// 처음 여는 HTML과 JSON의 내용이 서로 다른 배포에 걸쳤다면 이어받지 않는다.
export function serialize(data) {
  data.revision = createHash('sha256').update(JSON.stringify(data)).digest('hex').slice(0, 16);
  return JSON.stringify(data);
}

async function prepare(fixtures, db = false, explore = false) {
  const { pages, recent, index, excerpts } = db
    ? await (await import('./db-pages.mjs')).loadDbPages(explore ? (await import('./explore.mjs')).exploreArticles : undefined)
    : await (await import('./pages.mjs')).loadPages(fixtures);
  const json = new Map();
  recent.fixtures = fixtures || db;
  if (explore) recent.explore = true;
  json.set('/search-index.json', serialize(index));
  json.set('/recent.json', serialize(recent));
  for (const page of pages.values()) json.set(dataPath(page.path), serialize(page));
  return { pages, recent, json, excerpts };
}

function documentFor(template, render, page, recent) {
  const { html, footer } = render(page, recent);
  const preload = `<link rel="preload" as="fetch" crossorigin href="${escapeHtml(dataPath(page.path))}" id="wiki-data" data-path="${escapeHtml(page.path)}" data-revision="${page.revision}">
    <link rel="preload" as="fetch" crossorigin href="/recent.json" id="wiki-recent" data-revision="${recent.revision}">`;
  const shell = template.replace('</head>', () => preload + '\n  </head>')
    .replace('<div id="bottom"></div>', () => `${footer}<div id="bottom"></div>`);
  return renderPageDocument(shell, { html, metadata: metadataFor(page) });
}

export async function buildSite(fixtures, outDir = outputDir(fixtures), ssr = '.generated/ssr', db = false) {
  const { pages, recent, json } = await prepare(fixtures, db);
  const dist = path.join(root, outDir);
  await publicAssets();
  await build({ configFile, build: { outDir, emptyOutDir: true } });
  await build({ configFile, logLevel: 'warn',
    build: { ssr: 'src/server.tsx', outDir: ssr, copyPublicDir: false, emptyOutDir: true } });
  const { render } = await import(pathToFileURL(path.join(root, ssr, 'server.js')));
  const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
  const version = createHash('sha256');
  async function write(pathname, value) {
    const file = path.join(dist, decodeURIComponent(pathname));
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, value);
    version.update(value);
  }
  for (const [pathname, value] of json) await write(pathname, value);
  const paths = [];
  for (const page of pages.values()) {
    const missing = page.kind === 'missing';
    if (!missing) paths.push(page.path);
    await write(missing ? MISSING : page.path + 'index.html', documentFor(template, render, page, recent));
  }
  await write('/sitemap.xml', renderSitemap(paths, ORIGIN));
  await write('/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
  await fs.writeFile(path.join(dist, 'app-version.json'), JSON.stringify({ version: version.digest('hex') }));
  console.log(`위키 ${fixtures ? '(시험용) ' : ''}${pages.size}개 페이지 → wiki/${outDir}/`);
}

async function devSite(fixtures, options, db = false, explore = false) {
  await publicAssets();
  const server = await createServer({ configFile, appType: 'custom', server: options });
  let data;
  server.watcher.on('all', (_, file) => {
    if (!db && file.startsWith(path.join(root, fixtures ? 'fixtures' : 'content') + path.sep)) {
      data = undefined;
      server.ws.send({ type: 'full-reload' });
    }
  });
  server.middlewares.use(async (req, res, next) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      const pathname = pagePath(url.pathname);
      // 첫 화면을 여러 탭에서 동시에 열어도 그래프는 한 번만 읽는다.
      data ??= prepare(fixtures, db, explore).catch(error => { data = undefined; throw error; });
      const { pages, recent, json, excerpts } = await data;
      if (explore && pathname === '/scene.json') {
        const lines = (await import('./explore.mjs')).readExcerpt(excerpts.get(url.searchParams.get('excerpt')));
        res.writeHead(lines.length ? 200 : 404, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end(JSON.stringify(lines));
        return;
      }
      res.setHeader('Cache-Control', 'no-store');
      if (json.has(pathname)) {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(json.get(pathname));
        return;
      }
      const page = pages.get(pathname) ?? pages.get(MISSING);
      const { render } = await server.ssrLoadModule('/src/server.tsx');
      const template = await server.transformIndexHtml(pathname, await fs.readFile(path.join(root, 'index.html'), 'utf8'));
      res.statusCode = page.kind === 'missing' ? 404 : 200;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end(documentFor(template, render, page, recent));
    } catch (error) {
      server.ssrFixStacktrace(error);
      next(error);
    }
  });
  await server.listen();
  server.printUrls();
}

async function previewSite(fixtures, options, db = false) {
  const outDir = outputDir(fixtures, db);
  const missing = path.join(root, outDir, '404.html');
  try {
    await fs.access(missing);
  } catch {
    throw new Error(`먼저 npm run wiki:build${db ? ' -- --db' : fixtures ? ' -- --fixtures' : ''}를 실행하세요.`);
  }
  const server = await preview({
    configFile, appType: 'custom', build: { outDir }, preview: options,
    plugins: [{
      name: 'wiki-404',
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          const url = new URL(req.url, 'http://localhost');
          const pathname = pagePath(url.pathname);
          if (pathname.endsWith('/')) req.url = pathname + 'index.html' + url.search;
          next();
        });
        return () => server.middlewares.use(async (req, res, next) => {
          try {
            const html = await fs.readFile(missing);
            res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(html);
          } catch (error) {
            next(error);
          }
        });
      },
    }],
  });
  server.printUrls();
}

if (import.meta.main) {
  const { positionals: [command], values } = parseArgs({ allowPositionals: true, options: {
    fixtures: { type: 'boolean', default: false }, db: { type: 'boolean', default: false }, explore: { type: 'boolean', default: false },
    port: { type: 'string' }, host: { type: 'string' }, strictPort: { type: 'boolean' },
  } });
  const { fixtures, db, explore, ...options } = values;
  if (explore && (command !== 'dev' || fixtures)) throw new Error('--explore는 실제 DB를 사용하는 개발 서버 전용입니다.');
  if (explore) {
    options.port ??= '3101';
    options.strictPort = true;
  }
  if (options.port) options.port = Number(options.port);
  if (command === 'build') await buildSite(fixtures, outputDir(fixtures, db), '.generated/ssr', db);
  else if (command === 'dev') await devSite(fixtures, options, db || explore, explore);
  else if (command === 'preview') await previewSite(fixtures, options, db);
  else throw new Error('wiki:dev / wiki:build / wiki:preview [--fixtures | --db]');
}
