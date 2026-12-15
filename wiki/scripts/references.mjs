import fs from 'node:fs';
import path from 'node:path';
import { openGraph } from '../../scripts/graph/kg-core.mjs';
import { DB_NAME, KG_DIR } from '../../scripts/graph/kg-lib.mjs';
import { writeJsonAtomic } from '../../scripts/graph/lib.mjs';
import { checkArticle, checkerOf } from './check.mjs';
import { contentDir, readJson, readNames } from './content.mjs';

export function articleFiles(dir) {
  const folder = path.join(dir, 'articles');
  return fs.existsSync(folder) ? fs.readdirSync(folder).filter((f) => f.endsWith('.json')).sort() : [];
}

// 링크를 풀기 전에 모든 글을 등록한다. 읽지 못한 파일도 주소 이름은 남긴다.
export function registerArticles(dir, files, catalog) {
  return files.map((file) => {
    const name = path.basename(file, '.json');
    try {
      const article = readJson(path.join(dir, 'articles', file));
      if (article?.slug !== name) throw new Error(`${file} 주소 이름 불일치`);
      catalog.register(article);
      return { name, article };
    } catch (error) {
      return { name, error };
    }
  });
}

function errorReport(slug, messages) {
  const errors = messages.map(message => ({ slug, message }));
  return { slug, errors, review: [], auto: [], notes: [], updated: false };
}

export async function run(args, dir = contentDir) {
  const [command, slug, reviewed] = args;
  const update = command === 'update';
  if (!(update && args.length === 3 && reviewed === '--reviewed' || command === 'check' && args.length === 1)) {
    throw new Error('사용법: npm run wiki:check 또는 npm run wiki:update -- <주소 이름> --reviewed');
  }
  const files = articleFiles(dir);
  if (update && !files.includes(slug + '.json')) throw new Error(`없는 글: ${slug}`);
  if (!files.length && !fs.existsSync(path.join(dir, 'names.json'))) return { ok: true, reports: [] };

  const g = openGraph(path.join(KG_DIR, DB_NAME));
  try {
    const ctx = checkerOf(g);
    // 한 글만 갱신해도 다른 글이 먼저 차지한 대상과의 충돌을 놓치지 않는다.
    const order = update ? [...files.filter(file => file !== slug + '.json'), slug + '.json'] : files;
    const articles = registerArticles(dir, order, ctx.catalog);
    const reports = [];
    if (!update) {
      const { errors } = readNames(dir, ctx.catalog);
      if (errors.length) reports.push(errorReport('names.json', errors));
    }
    for (const { name, article, error } of articles) {
      if (update && name !== slug) continue;
      try {
        if (error) throw error;
        const file = path.join(dir, 'references', name + '.json');
        const previous = fs.existsSync(file) ? readJson(file) : undefined;
        const { report, snapshot } = checkArticle(ctx, article, previous);
        // 후보가 남거나 오류가 있으면 --reviewed도 번호를 고를 수 없다.
        if (update && snapshot) await writeJsonAtomic(file, snapshot);
        const errors = report.errors.map((item) => ({ slug: name, ...item }));
        reports.push({ slug: name, ...report, errors, updated: update && !!snapshot });
      } catch (failure) {
        reports.push(errorReport(name, [failure.message]));
      }
    }
    return { ok: reports.every((r) => r.updated || (!r.errors.length && !r.review.length)), reports };
  } finally {
    g.close();
  }
}

if (import.meta.main) {
  try {
    const result = await run(process.argv.slice(2));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ok) process.exitCode = 1;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
