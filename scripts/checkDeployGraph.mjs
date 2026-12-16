import { readFileSync } from 'node:fs';
import { contentHashOf, openDb } from './graph/kg-lib.mjs';

const readJson = file => JSON.parse(readFileSync(file, 'utf8'));
let db;
let missing;
let matches = false;
try {
  const scripts = readJson('public/script-manifest.json');
  if (!Array.isArray(scripts) || !scripts.length) throw new Error('Invalid script manifest');
  missing = scripts.length;
  db = openDb('data/graph/kg/nikke_graph.db', { readOnly: true });
  const scenes = new Set(db.all('SELECT scene_id FROM scenes').map(row => row.scene_id));
  missing = scripts.filter(script => !scenes.has(script.id)).length;
  const manifest = readJson('data/graph/kg/manifest.json');
  matches = manifest.content_hash === contentHashOf(db);
  if (matches && !missing) console.log(`Graph OK: ${scripts.length} scenes, ${manifest.content_hash}`);
} catch (error) {
  console.error('Graph check failed', error.code ?? error.name);
} finally {
  db?.close();
}

if (!matches || missing !== 0) {
  console.error(`그래프를 다시 만든 뒤 배포하세요 (빠진 장면 ${missing ?? '?'}개, hash=${matches ? 'ok' : 'failed'})`);
  if (process.env.ALLOW_STALE_GRAPH !== '1') process.exitCode = 1;
}
