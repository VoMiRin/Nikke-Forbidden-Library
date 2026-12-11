import { open } from 'node:fs/promises';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { GoogleGenAI } from '@google/genai';
import { loadAiConfig } from '../../server/aiConfig.mjs';
import { configureDevelopmentTransport } from '../../server/devTransport.mjs';
import { getGeminiErrorDetails, isRetryableGeminiError } from '../../server/geminiFallback.mjs';
import { MISSING_GRAPH, openChatGraph, providerMessage, runGraphChat } from '../../server/graphChat.mjs';

const rootDir = fileURLToPath(new URL('../../', import.meta.url));
const RETRY_SECONDS = [5, 10, 20];

async function firstQuestion() {
  const file = await open(path.join(rootDir, 'data/graph/gate/questions.jsonl'));
  try {
    for await (const line of file.readLines()) {
      if (line.trim()) return JSON.parse(line).question;
    }
  } finally {
    await file.close();
  }
}

export async function smoke({ aiConfig, context, prompt, generate, wait = delay }) {
  const rows = [];
  for (const finalForce of ['mode_none', 'hint_only']) {
    let round = 0;
    let retries = 0;
    let started;
    const finishRound = stats => {
      round++;
      rows.push({ finalForce, round, forcedFinal: round === 2, retries, ...stats });
      console.error(`[${finalForce}] ${round}바퀴 끝 (${(stats.ms / 1000).toFixed(1)}초, 호출 ${stats.calls})`);
      started = undefined;
    };
    const generateWithRetry = async request => {
      started = performance.now();
      for (retries = 0; ; retries++) {
        try {
          return await generate(request);
        } catch (error) {
          if (retries >= RETRY_SECONDS.length || !isRetryableGeminiError(error)) throw error;
          const seconds = RETRY_SECONDS[retries];
          console.error(`[${finalForce}] ${round + 1}바퀴 다시 시도 ${retries + 1}/${RETRY_SECONDS.length} (공급자 혼잡, ${seconds}초 뒤)`);
          await wait(seconds * 1000);
        }
      }
    };
    try {
      const result = await runGraphChat({ aiConfig, context, prompt, mode: 'graph_tools', roundMax: 2, finalForce,
        generate: generateWithRetry, onRound: finishRound });
      if (result.failure) rows.push({ finalForce, retries: 0, error: result.failure.message });
    } catch (error) {
      const { message } = getGeminiErrorDetails(error);
      const safeMessage = providerMessage(message, aiConfig.apiKey);
      if (started !== undefined) finishRound({ ms: Math.round(performance.now() - started), calls: 0, error: safeMessage });
      else rows.push({ finalForce, round: round + 1, retries: 0, error: safeMessage });
    }
  }
  return rows;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: { question: { type: 'string' }, help: { type: 'boolean', short: 'h' } } });
  if (values.help) console.log('node scripts/graph/kg-chat-smoke.mjs [--question <질문>]');
  else {
    let context;
    try {
      const aiConfig = await loadAiConfig({ rootDir, development: true });
      context = openChatGraph(aiConfig.graphSettings);
      if (!context) throw Error(MISSING_GRAPH);
      const prompt = values.question ?? await firstQuestion();
      if (!prompt?.trim()) throw Error('질문이 비어 있습니다. --question 으로 질문을 주세요.');
      await configureDevelopmentTransport();
      const client = new GoogleGenAI({ apiKey: aiConfig.apiKey, vertexai: false });
      const rows = await smoke({ aiConfig, context, prompt, generate: req => client.models.generateContent(req) });
      console.table(rows);
      if (rows.some(row => Object.hasOwn(row, 'error'))) {
        process.exitCode = 1;
      } else if (rows.length === 2 && rows.every(row => row.round === 1 && row.calls === 0)) {
        console.log('도구 호출이 없어 마지막 바퀴를 견주지 못했습니다. --question 으로 조회가 필요한 질문을 주세요.');
      }
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    } finally {
      context?.g.close();
    }
  }
}
