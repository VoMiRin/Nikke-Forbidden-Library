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
export const outputDir = mode => mode === 'explore' ? 'dist' : `.generated/${mode}-dist`;

export function siteMode(flags) {
  const modes = ['explore', 'articles', 'fixtures', 'db'].filter(name => flags[name]);
  if (modes.length > 1) throw new Error('위키 모드는 하나만 선택하세요.');
  return modes[0] ?? 'explore';
}

async function publicAssets(dir = path.join(root, '.generated/public')) {
  await fs.mkdir(dir, { recursive: true });
  for (const name of ['theme-init.js', 'favicon.png', 'og-image.png']) {
    await fs.copyFile(path.join(root, '../public', name), path.join(dir, name));
  }
}

// 처음 여는 HTML과 JSON의 내용이 서로 다른 배포에 걸쳤다면 이어받지 않는다.
export function serialize(data) {
  data.revision = createHash('sha256').update(JSON.stringify(data)).digest('hex').slice(0, 16);
  return JSON.stringify(data);
}

async function prepare(mode) {
  const explore = mode === 'explore' ? await import('./explore.mjs') : undefined;
  const { pages, recent, index, excerpts } = explore || mode === 'db'
    ? await (await import('./db-pages.mjs')).loadDbPages(explore?.exploreArticles)
    : await (await import('./pages.mjs')).loadPages(mode === 'fixtures');
  const json = new Map();
  recent.fixtures = mode === 'fixtures' || mode === 'db';
  if (explore) recent.explore = true;
  json.set('/search-index.json', serialize(index));
  json.set('/recent.json', serialize(recent));
  for (const page of pages.values()) json.set(dataPath(page.path), serialize(page));
  if (explore) {
    for (const [file, value] of explore.excerptFiles(excerpts)) json.set(file, value);
  }
  return { pages, recent, json };
}

function documentFor(template, render, page, recent) {
  const { html, footer } = render(page, recent);
  const preload = `<link rel="preload" as="fetch" crossorigin href="${escapeHtml(dataPath(page.path))}" id="wiki-data" data-path="${escapeHtml(page.path)}" data-revision="${page.revision}">
    <link rel="preload" as="fetch" crossorigin href="/recent.json" id="wiki-recent" data-revision="${recent.revision}">`;
  const shell = template.replace('</head>', () => preload + '\n  </head>')
    .replace('<div id="bottom"></div>', () => `${footer}<div id="bottom"></div>`);
  return renderPageDocument(shell, { html, metadata: metadataFor(page) });
}

export async function buildSite(mode = 'explore', outDir = outputDir(mode), ssr = '.generated/ssr') {
  const { pages, recent, json } = await prepare(mode);
  const dist = path.join(root, outDir);
  await build({ configFile, build: { outDir, emptyOutDir: true, copyPublicDir: false } });
  await publicAssets(dist);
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
  console.log(`위키 (${mode}) ${pages.size}개 페이지 → wiki/${outDir}/`);
}

async function devSite(mode, options) {
  await publicAssets();
  const server = await createServer({ configFile, appType: 'custom', server: options });
  let data;
  const contentDir = mode === 'fixtures' ? 'fixtures' : mode === 'articles' ? 'content' : null;
  server.watcher.on('all', (_, file) => {
    if (contentDir && file.startsWith(path.join(root, contentDir) + path.sep)) {
      data = undefined;
      server.ws.send({ type: 'full-reload' });
    }
  });
  server.middlewares.use(async (req, res, next) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      const pathname = pagePath(url.pathname);
      // 첫 화면을 여러 탭에서 동시에 열어도 그래프는 한 번만 읽는다.
      data ??= prepare(mode).catch(error => { data = undefined; throw error; });
      const { pages, recent, json } = await data;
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

async function previewSite(mode, options) {
  const outDir = outputDir(mode);
  const missing = path.join(root, outDir, '404.html');
  try {
    await fs.access(missing);
  } catch {
    throw new Error(`먼저 npm run wiki:build${mode === 'explore' ? '' : ' -- --' + mode}를 실행하세요.`);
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
    fixtures: { type: 'boolean' }, db: { type: 'boolean' }, explore: { type: 'boolean' }, articles: { type: 'boolean' },
    port: { type: 'string' }, host: { type: 'string' }, strictPort: { type: 'boolean' },
  } });
  const { port, host, strictPort, ...flags } = values;
  const mode = siteMode(flags);
  const options = { port, host, strictPort };
  if (options.port) options.port = Number(options.port);
  if (command === 'build') await buildSite(mode);
  else if (command === 'dev') await devSite(mode, options);
  else if (command === 'preview') await previewSite(mode, options);
  else throw new Error('wiki:dev / wiki:build / wiki:preview [--articles | --fixtures | --db]');
}
