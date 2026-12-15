import { cpus } from 'node:os';
import { performance } from 'node:perf_hooks';
import { gzipSync } from 'node:zlib';
import { CATEGORIES, articlePath } from '../src/pages.mjs';
import { prepareSearch, search, searchIndex } from '../src/search.mjs';
import { serialize } from './site.mjs';

// 실제 글이나 DB 없이 같은 목록을 다시 만들 수 있도록 조합 순서를 고정한다.
const categories = Object.keys(CATEGORIES);
const syllables = [...'가나레모바소아자차카파하도미은진율빛린루별라새연운하유청한설월린솔서봄여름겨울'];
const name = i => syllables[i % 24] + syllables[Math.floor(i / 24)] + syllables[i * 13 % syllables.length];
const heading = (number, title, children = []) => ({ number, title, children });

export const samples = Array.from({ length: 600 }, (_, i) => {
  const title = name(i);
  return {
    aliases: [`시험 ${title}`, `대상 ${i + 1}`],
    page: {
      title, path: articlePath(title), category: categories[i % categories.length],
      sections: [
        heading('1', '개요'), heading('2', '성격'),
        heading('3', '작중 행적', [heading('3.1', '메인 스토리'), heading('3.2', '이벤트 스토리'), heading('3.3', '개인 기록')]),
        heading('4', '인간관계', [1, 2, 3].map(j => heading('4.' + j, name((i + j) % 600) + '와의 관계'))),
        heading('5', '복선'), heading('6', '여담'),
      ],
    },
  };
});

function benchmark() {
  const json = serialize(searchIndex(samples));
  const start = performance.now();
  const index = prepareSearch(JSON.parse(json).documents);
  const preparation = performance.now() - start;
  const queries = [name(312), '대상 402', '시험' + name(123), 'ㅇㄱㄱㄱ', 'ㅈㅈ', '개요', '와의 관계', '없음'];
  for (let i = 0; i < 200; i++) search(index, queries[i % queries.length]);
  const times = [];
  for (let i = 0; i < 2400; i++) {
    const query = queries[i % queries.length];
    const before = performance.now();
    search(index, query);
    times.push(performance.now() - before);
  }
  times.sort((a, b) => a - b);
  const ms = n => Number(n.toFixed(3));
  console.log(JSON.stringify({
    runtime: process.version, cpu: cpus()[0]?.model, documents: index.length,
    aliases: index.reduce((n, doc) => n + doc.names.length - 1, 0),
    headings: index.reduce((n, doc) => n + doc.sections.length, 0),
    bytes: Buffer.byteLength(json), gzipBytes: gzipSync(json).length, parseAndPrepareMs: ms(preparation),
    queries, samples: times.length, meanMs: ms(times.reduce((a, b) => a + b) / times.length),
    p50Ms: ms(times[Math.floor(times.length * 0.5)]), p95Ms: ms(times[Math.floor(times.length * 0.95)]),
  }, null, 2));
}

if (import.meta.main) benchmark();
