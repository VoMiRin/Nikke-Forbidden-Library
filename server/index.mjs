import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { SUPPORTED_PROTOCOL_VERSIONS } from '@modelcontextprotocol/sdk/types.js';
import { createGraphServer } from '../scripts/graph/kg-mcp.mjs';
import { clientKey, createRequestLimits, createUsageBudget, remainingOutputTokens } from './usageBudget.mjs';
import { blockedContent, CONTENT_BLOCKED, isSafetyReason } from './contentFilter.mjs';
import { loadAiConfig } from './aiConfig.mjs';
import { searchDocuments } from '../lib/search.mjs';
import * as graphChat from './graphChat.mjs';
import {
  buildAskRecoveryResult,
  buildRecoveredAskResponse,
  fromFirestoreFields,
  normalizeAskRequestId,
} from './askRecovery.mjs';
import {
  getGeminiErrorDetails,
  isGeminiRateLimitError,
  isRetryableGeminiError,
} from './geminiFallback.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const loadEnvFile = async (filePath) => {
  try {
    const text = await fs.readFile(filePath, 'utf8');
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;

      const match = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
      if (!match) continue;

      const [, key, rawValue] = match;
      if (process.env[key]) continue;
      process.env[key] = rawValue.trim().replace(/^['"]|['"]$/g, '');
    }
  } catch (error) {
    if (error?.code !== 'ENOENT') {
      console.warn(`Could not load ${filePath}:`, error);
    }
  }
};

await loadEnvFile(path.join(rootDir, '.env.local'));
await loadEnvFile(path.join(rootDir, '.env'));

const development = process.argv.includes('--dev');
const aiConfig = await loadAiConfig({ rootDir, development });
let chatGraph;
try {
  chatGraph = graphChat.openChatGraph(aiConfig.graphSettings);
} catch {
  console.warn('Could not open chat graph.');
}
const graphScripts = new Map();
if (chatGraph) {
  try {
    const manifestPath = process.env.SCRIPT_MANIFEST_PATH ?? path.join(rootDir, 'public', 'script-manifest.json');
    for (const script of JSON.parse(await fs.readFile(manifestPath, 'utf8'))) graphScripts.set(script.id, script);
  } catch {
    console.warn('Source links unavailable: could not read script manifest.');
  }
}
if (development) {
  const { configureDevelopmentTransport } = await import('./devTransport.mjs');
  await configureDevelopmentTransport();
}
const port = Number(process.env.PORT ?? 8080);
const indexPath = process.env.SEARCH_INDEX_PATH ?? path.join(rootDir, 'public', 'search-index.json');
const geminiModel = aiConfig.model;
const allowedOrigins = (process.env.ACCESS_CONTROL_ALLOW_ORIGIN ?? '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const rateLimitWindowMs = Number(process.env.RATE_LIMIT_WINDOW_MS ?? 60_000);
const rateLimitMaxRequests = Number(process.env.RATE_LIMIT_MAX_REQUESTS ?? 120);
const limits = createRequestLimits({ searchLimit: rateLimitMaxRequests, searchWindow: rateLimitWindowMs });
const mcpEnabled = process.env.MCP_ENABLED !== '0';
const askGlobalRateLimitWindowMs = Number(process.env.ASK_GLOBAL_RATE_LIMIT_WINDOW_MS ?? 60_000);
const askGlobalRateLimitMaxRequests = Number(process.env.ASK_GLOBAL_RATE_LIMIT_MAX_REQUESTS ?? 6);
const geminiRetryCount = Number(process.env.GEMINI_RETRY_COUNT ?? 3);
const geminiRetryInitialDelayMs = Number(process.env.GEMINI_RETRY_INITIAL_DELAY_MS ?? 5_000);
const geminiRetryMaxDelayMs = Number(process.env.GEMINI_RETRY_MAX_DELAY_MS ?? 60_000);
const geminiProviderCooldownMs = Number(process.env.GEMINI_PROVIDER_COOLDOWN_MS ?? 60_000);
const countDevelopmentTokens = process.env.GEMINI_COUNT_TOKENS_BEFORE_REQUEST === '1';
const askLogStorage = development ? 'memory' : (process.env.ASK_LOG_STORAGE ?? 'off').trim().toLowerCase();
const developmentAskLogs = new Map();
const askLogProjectId = (
  process.env.ASK_LOG_PROJECT_ID
  ?? process.env.GOOGLE_CLOUD_PROJECT
  ?? process.env.GCLOUD_PROJECT
  ?? process.env.GCP_PROJECT
  ?? ''
).trim();
const askLogDatabaseId = (process.env.ASK_LOG_DATABASE_ID ?? '(default)').trim();
const askLogCollection = (process.env.ASK_LOG_COLLECTION ?? 'aiAskLogs').trim();
const askLogDefaultStatus = (process.env.ASK_LOG_DEFAULT_STATUS ?? 'pending_review').trim();
const askLogIncludePrompt = process.env.ASK_LOG_INCLUDE_PROMPT !== '0';
const askLogIncludeAnswer = development || process.env.ASK_LOG_INCLUDE_ANSWER !== '0';
const askLogWriteTimeoutMs = Number(process.env.ASK_LOG_WRITE_TIMEOUT_MS ?? 3_000);
let askGlobalRateLimitEntry = null;
let geminiProviderCooldownUntil = 0;
let geminiClient = null;
let firestoreAccessTokenEntry = null;

const readSearchIndex = async () => {
  const raw = await fs.readFile(indexPath, 'utf8');
  return JSON.parse(raw);
};

let cachedDocuments = null;

const getAllowedOrigin = (request) => {
  const requestOrigin = request.headers.origin?.toString();
  if (!requestOrigin || allowedOrigins.length === 0) {
    return null;
  }

  if (allowedOrigins.includes('*')) {
    return '*';
  }

  return allowedOrigins.includes(requestOrigin) ? requestOrigin : null;
};

const buildSecurityHeaders = (request) => {
  const allowedOrigin = getAllowedOrigin(request);
  const headers = {
    'cache-control': 'no-store',
    'content-type': 'application/json; charset=utf-8',
    'permissions-policy': 'camera=(), geolocation=(), microphone=()',
    'referrer-policy': 'no-referrer',
    'x-content-type-options': 'nosniff',
    'x-frame-options': 'DENY',
  };

  if (allowedOrigin) {
    headers['access-control-allow-origin'] = allowedOrigin;
    headers['access-control-allow-methods'] = 'GET,POST,OPTIONS';
    headers['access-control-allow-headers'] = 'content-type';
    headers.vary = 'Origin';
  }

  return headers;
};

let documentsPromise;
const getDocuments = async () => {
  if (!cachedDocuments) {
    // Concurrent cold-start requests share one index read and parse.
    if (!documentsPromise) documentsPromise = readSearchIndex().catch(error => { documentsPromise = null; throw error; });
    cachedDocuments = await documentsPromise;
  }

  return cachedDocuments;
};

const isAskGloballyRateLimited = () => {
  const now = Date.now();

  if (!askGlobalRateLimitEntry || askGlobalRateLimitEntry.resetAt <= now) {
    askGlobalRateLimitEntry = { count: 1, resetAt: now + askGlobalRateLimitWindowMs };
    return null;
  }

  if (askGlobalRateLimitEntry.count >= askGlobalRateLimitMaxRequests) {
    return Math.ceil((askGlobalRateLimitEntry.resetAt - now) / 1000);
  }

  askGlobalRateLimitEntry.count += 1;
  return null;
};

const writeJson = (request, response, statusCode, payload, extraHeaders = {}) => {
  const securityHeaders = buildSecurityHeaders(request);
  response.writeHead(statusCode, {
    ...securityHeaders,
    'cache-control': statusCode === 200 ? 'public, max-age=120' : 'no-store',
    ...extraHeaders,
  });
  response.end(JSON.stringify(payload));
};

// Keep the timeout active while the Firestore response body is read.
const fetchWithTimeout = (url, options = {}, timeoutMs = 3_000) => (
  fetch(url, { ...options, signal: AbortSignal.timeout(timeoutMs) })
);

const readJsonBody = async (request, maxBytes = 16_384) => {
  const tooLarge = () => Object.assign(new Error('Request body is too large.'), { code: 'BODY_TOO_LARGE' });
  if (Number(request.headers['content-length']) > maxBytes) throw tooLarge();
  const chunks = [];
  let size = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > maxBytes) throw tooLarge();
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new Error('Request body must be valid JSON.');
  }
};

const getGeminiClient = () => {
  if (geminiClient) return geminiClient;

  const { apiKey } = aiConfig;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured.');
  }

  geminiClient = new GoogleGenAI({ apiKey, vertexai: false });
  return geminiClient;
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const parseDelayMs = (value) => {
  if (!value) return null;

  if (typeof value === 'number' && Number.isFinite(value)) {
    return value > 1_000 ? value : value * 1_000;
  }

  if (typeof value !== 'string') return null;

  const trimmed = value.trim();
  const secondsMatch = trimmed.match(/^(\d+(?:\.\d+)?)s$/i);
  if (secondsMatch) {
    return Math.round(Number(secondsMatch[1]) * 1_000);
  }

  const millisMatch = trimmed.match(/^(\d+(?:\.\d+)?)ms$/i);
  if (millisMatch) {
    return Math.round(Number(millisMatch[1]));
  }

  const numericSeconds = Number(trimmed);
  if (Number.isFinite(numericSeconds)) {
    return Math.round(numericSeconds * 1_000);
  }

  const dateMs = Date.parse(trimmed);
  if (Number.isFinite(dateMs)) {
    return Math.max(0, dateMs - Date.now());
  }

  return null;
};

const getHeaderValue = (headers, name) => {
  if (!headers) return null;

  if (typeof headers.get === 'function') {
    return headers.get(name);
  }

  const lowerName = name.toLowerCase();
  return headers[name] ?? headers[lowerName] ?? null;
};

const getRetryAfterMs = (error) => {
  const headerValue = getHeaderValue(error?.headers, 'retry-after');
  const headerDelayMs = parseDelayMs(headerValue);
  if (headerDelayMs !== null) return headerDelayMs;

  const { details } = getGeminiErrorDetails(error);
  for (const detail of details) {
    const type = detail?.['@type'] ?? detail?.type;
    if (typeof type !== 'string' || !type.includes('RetryInfo')) continue;

    const delayMs = parseDelayMs(detail.retryDelay ?? detail.retry_delay);
    if (delayMs !== null) return delayMs;
  }

  return null;
};

const getGeminiRetryDelayMs = (error, attempt, initialDelayMs, maxDelayMs) => {
  const retryAfterMs = getRetryAfterMs(error);
  if (retryAfterMs !== null) {
    return Math.min(maxDelayMs, Math.max(1_000, retryAfterMs));
  }

  const exponentialDelayMs = initialDelayMs * (2 ** attempt);
  const jitterMs = Math.floor(Math.random() * Math.min(1_000, Math.round(exponentialDelayMs * 0.2)));
  return Math.min(maxDelayMs, exponentialDelayMs + jitterMs);
};

// Limit each network call and all retries together. A disconnected browser
// does not cancel generation because the result is recovered from Firestore.
const callModel = async (client, method, request, deadline) => {
  if (development) return client.models[method](request);
  const timeout = Math.min(deadline - Date.now(), aiConfig.requestConfig.httpOptions.timeout);
  const error = Object.assign(new Error('AI request timed out'), { status: 'DEADLINE_EXCEEDED' });
  if (timeout <= 0) throw error;
  const controller = new AbortController();
  let timer;
  try {
    return await Promise.race([
      new Promise((_, reject) => {
        timer = setTimeout(() => { reject(error); controller.abort(); }, timeout);
      }),
      client.models[method]({ ...request, config: {
        ...request.config, abortSignal: controller.signal, httpOptions: { ...request.config.httpOptions, timeout },
      } }),
    ]);
  } catch (failure) {
    // A local transport timeout after dispatch does not confirm zero usage.
    // A deadline reached before dispatch (above) or a rejected request does.
    if (method === 'generateContent') {
      if (failure === error || failure?.name === 'AbortError' || failure?.name === 'TimeoutError') {
        throw Object.assign(error, { usageUnknown: true });
      }
      if (failure instanceof TypeError && failure.cause) failure.usageUnknown = true;
    }
    throw failure;
  } finally {
    clearTimeout(timer);
  }
};

const isSafetyError = error => {
  const { code, status, details } = getGeminiErrorDetails(error);
  return isSafetyReason(code) || isSafetyReason(status) || details.some(detail => isSafetyReason(detail?.reason));
};

const generateContentWithRetry = async (client, request, deadline) => {
  for (let attempt = 0; ; attempt++) {
    try {
      return await callModel(client, 'generateContent', request, deadline);
    } catch (error) {
      if (isSafetyError(error) || !(attempt < geminiRetryCount) || !isRetryableGeminiError(error)) throw error;
      const delay = getGeminiRetryDelayMs(error, attempt, geminiRetryInitialDelayMs, geminiRetryMaxDelayMs);
      await sleep(Math.min(delay, Math.max(0, deadline - Date.now())));
    }
  }
};

const countPrompt = async (client, { model, contents, config }, deadline) => {
  if (development && !countDevelopmentTokens) return null;
  // The SDK rejects tools and systemInstruction in CountTokensConfig for
  // the Gemini API. Use its REST generateContentRequest field instead.
  const generateContentRequest = {
    model: 'models/' + model, contents, tools: config.tools, toolConfig: config.toolConfig,
    systemInstruction: { parts: [{ text: config.systemInstruction }] },
  };
  try {
    return await callModel(client, 'countTokens', {
      model, config: { httpOptions: { ...config.httpOptions, extraBody: { generateContentRequest } } },
    }, deadline);
  } catch (error) {
    if (!development || isSafetyError(error)) throw error;
    return null;
  }
};

const getGeminiCooldownRetryAfterSeconds = () => {
  const waitMs = geminiProviderCooldownUntil - Date.now();
  return waitMs > 0 ? Math.ceil(waitMs / 1_000) : null;
};

const setGeminiProviderCooldown = (error) => {
  const waitMs = getRetryAfterMs(error) ?? geminiProviderCooldownMs;
  geminiProviderCooldownUntil = Math.max(geminiProviderCooldownUntil, Date.now() + waitMs);
  return Math.ceil(waitMs / 1_000);
};

const toFirestoreValue = (value) => {
  if (value === null || value === undefined) {
    return { nullValue: null };
  }

  if (typeof value === 'string') {
    return { stringValue: value };
  }

  if (typeof value === 'boolean') {
    return { booleanValue: value };
  }

  if (typeof value === 'number') {
    if (!Number.isFinite(value)) {
      return { nullValue: null };
    }

    return Number.isInteger(value)
      ? { integerValue: String(value) }
      : { doubleValue: value };
  }

  if (Array.isArray(value)) {
    return {
      arrayValue: {
        values: value.map(toFirestoreValue),
      },
    };
  }

  return {
    mapValue: {
      fields: toFirestoreFields(value),
    },
  };
};

const toFirestoreFields = (data) => (
  Object.fromEntries(
    Object.entries(data)
      .filter(([, value]) => value !== undefined)
      .map(([key, value]) => [key, toFirestoreValue(value)])
  )
);

const getFirestoreAccessToken = async () => {
  if (process.env.ASK_LOG_ACCESS_TOKEN) {
    return process.env.ASK_LOG_ACCESS_TOKEN;
  }

  if (firestoreAccessTokenEntry && firestoreAccessTokenEntry.expiresAt > Date.now() + 60_000) {
    return firestoreAccessTokenEntry.accessToken;
  }

  const metadataUrl = 'http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token';
  const response = await fetchWithTimeout(metadataUrl, {
    headers: {
      'metadata-flavor': 'Google',
    },
  }, askLogWriteTimeoutMs);

  if (!response.ok) {
    throw new Error(`Could not get metadata access token: ${response.status}`);
  }

  const payload = await response.json();
  const accessToken = payload.access_token;
  if (!accessToken) {
    throw new Error('Metadata token response did not include access_token.');
  }

  firestoreAccessTokenEntry = {
    accessToken,
    expiresAt: Date.now() + Math.max(60, Number(payload.expires_in ?? 300) - 60) * 1_000,
  };

  return accessToken;
};

const documents = `projects/${askLogProjectId}/databases/${askLogDatabaseId || '(default)'}/documents`;
const firestoreUrl = 'https://firestore.googleapis.com/v1/' + documents.split('/').map(encodeURIComponent).join('/');
const getAskLogDocumentUrl = documentId => {
  if (!askLogProjectId || !askLogCollection) throw new Error('Ask log storage is not configured');
  return firestoreUrl + '/' + encodeURIComponent(askLogCollection) + '/' + encodeURIComponent(documentId);
};

const postUsage = async (operation, body) => {
  const accessToken = await getFirestoreAccessToken();
  const response = await fetchWithTimeout(firestoreUrl + ':' + operation, {
    method: 'POST',
    headers: { authorization: 'Bearer ' + accessToken, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  }, askLogWriteTimeoutMs);
  const result = await response.json();
  if (!response.ok) throw Object.assign(new Error('Usage storage unavailable'), { status: result.error?.status });
  if (operation === 'commit' && (!Array.isArray(result?.writeResults) || result.writeResults.length !== body.writes.length)) {
    throw new Error('Unconfirmed usage write');
  }
  return result;
};
const usageBudget = createUsageBudget({ development, documents, post: postUsage });

const writeAskLogToFirestore = async (documentId, logEntry) => {
  const accessToken = await getFirestoreAccessToken();
  const url = getAskLogDocumentUrl(documentId);
  let lastError;
  // The REST representation includes type tags. Leave space for document metadata.
  const encode = entry => JSON.stringify({ fields: toFirestoreFields(entry) });
  const maxBytes = 1_000_000;
  let body = encode(logEntry);
  if (Buffer.byteLength(body) > maxBytes) {
    const { rawAnswer, ...withoutRaw } = logEntry;
    body = encode({ ...withoutRaw, diagnosticsOmitted: true });
    if (Buffer.byteLength(body) > maxBytes) {
      const { citations, graph, ...essential } = withoutRaw;
      body = encode({ ...essential, diagnosticsOmitted: true });
    }
    if (Buffer.byteLength(body) > maxBytes) throw new Error('Ask log too large');
  }

  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const firestoreResponse = await fetchWithTimeout(url, {
        method: 'PATCH',
        headers: {
          authorization: `Bearer ${accessToken}`,
          'content-type': 'application/json',
        },
        body,
      }, askLogWriteTimeoutMs);

      if (firestoreResponse.ok) return;

      const errorBody = await firestoreResponse.text().catch(() => '');
      lastError = new Error(`Firestore ask log write failed: ${firestoreResponse.status} ${errorBody}`);
      if (firestoreResponse.status < 500 || attempt > 0) break;
    } catch (error) {
      lastError = error;
      if (attempt > 0) break;
    }

    await sleep(250);
  }

  throw lastError ?? new Error('Firestore ask log write failed.');
};

const readAskLogFromFirestore = async (documentId) => {
  const accessToken = await getFirestoreAccessToken();
  const url = getAskLogDocumentUrl(documentId);
  const firestoreResponse = await fetchWithTimeout(url, {
    headers: {
      authorization: `Bearer ${accessToken}`,
    },
  }, askLogWriteTimeoutMs);

  if (firestoreResponse.status === 404) return null;

  if (!firestoreResponse.ok) {
    const errorBody = await firestoreResponse.text().catch(() => '');
    throw new Error(`Firestore ask log read failed: ${firestoreResponse.status} ${errorBody}`);
  }

  const document = await firestoreResponse.json();
  return fromFirestoreFields(document.fields);
};

const saveAskLog = async ({
  documentId,
  prompt,
  answer = null,
  model,
  tokenUsage = null,
  grounding = null,
  rawAnswer,
  graphMode,
  generationStatus = 'completed',
  failureCode = null,
  failureMessage = null,
  createdAt = null,
}) => {
  const now = new Date().toISOString();
  const logEntry = {
    id: documentId,
    createdAt: createdAt ?? now,
    updatedAt: now,
    status: generationStatus === 'completed'
      ? askLogDefaultStatus || 'pending_review'
      : generationStatus === 'failed'
        ? 'generation_failed'
        : 'generating',
    generationStatus,
    model,
    path: '/api/ask',
    promptLength: prompt.length,
    answerLength: typeof answer === 'string' ? answer.length : 0,
    sources: grounding?.sources ?? [],
    groundingChunkCount: grounding?.groundingChunkCount ?? 0,
    groundingSupportCount: grounding?.groundingSupportCount ?? 0,
    tokenUsage,
    mode: graphMode, ...grounding,
  };

  if (failureCode) {
    logEntry.failureCode = failureCode;
  }

  if (failureMessage) {
    logEntry.failureMessage = failureMessage;
  }

  if (askLogIncludePrompt) {
    logEntry.prompt = prompt;
  }

  if (askLogIncludeAnswer && typeof answer === 'string') {
    logEntry.answer = answer;
    logEntry.rawAnswer = rawAnswer;
  }

  if (development) {
    // Development recovery stays local and disappears when the server stops.
    const cutoff = Date.now() - 70 * 60_000;
    for (const [id, entry] of developmentAskLogs) {
      const isGenerating = entry.generationStatus === 'processing' || entry.generationStatus === 'pending';
      if (!isGenerating && Date.parse(entry.updatedAt) < cutoff) developmentAskLogs.delete(id);
    }
    developmentAskLogs.set(documentId, logEntry);
  } else {
    await writeAskLogToFirestore(documentId, logEntry);
  }
};

const handleAskRequest = async (request, response, ip) => {
  const deadline = development ? Infinity : Date.now() + 8 * 60_000;
  if (!chatGraph || (!development && (askLogStorage !== 'firestore' || !askLogProjectId))) {
    writeJson(request, response, 503, { error: graphChat.MISSING_GRAPH });
    return;
  }

  let body;
  try {
    body = await readJsonBody(request);
  } catch (error) {
    writeJson(request, response, 400, {
      error: error instanceof Error ? error.message : 'Invalid request body.',
    });
    return;
  }

  const graphMode = development && body?.mode === 'graph_pack' ? 'graph_pack' : 'graph_tools';
  const prompt = typeof body?.prompt === 'string' ? body.prompt.trim() : '';
  const requestId = body?.requestId === undefined ? null : normalizeAskRequestId(body.requestId);

  if (body?.requestId !== undefined && !requestId) {
    writeJson(request, response, 400, { error: 'Invalid AI request ID.' });
    return;
  }

  if (!prompt) {
    writeJson(request, response, 400, { error: 'Prompt is required.' });
    return;
  }

  if (prompt.length > 1_200) {
    writeJson(request, response, 400, { error: 'Prompt is too long.' });
    return;
  }

  if (blockedContent(prompt)) {
    writeJson(request, response, 400, { status: 'CONTENT_BLOCKED', error: CONTENT_BLOCKED });
    return;
  }

  const cooldown = getGeminiCooldownRetryAfterSeconds();
  const retry = cooldown ?? isAskGloballyRateLimited();
  if (retry !== null) {
    writeJson(request, response, 429, {
      error: 'Too many AI requests for this service. Please try again later.',
      ...(cooldown && { status: 'RESOURCE_EXHAUSTED' }),
    }, { 'retry-after': String(retry) });
    return;
  }

  const askLogId = requestId ?? `ask_${randomUUID().replaceAll('-', '')}`;
  const askCreatedAt = new Date().toISOString();
  const tokenUsage = { rounds: [] };
  let reservation;
  const settle = async failed => {
    try {
      await reservation?.settle(tokenUsage, failed);
    } catch {
      // A failed settlement leaves the conservative reservation in place.
      console.warn('Could not confirm usage settlement.');
    }
  };
  const saveAskFailure = async (failureCode, failureMessage, result) => {
    await saveAskLog({
      documentId: askLogId,
      prompt,
      model: geminiModel,
      generationStatus: 'failed',
      failureCode,
      failureMessage,
      tokenUsage,
      graphMode,
      ...result,
      createdAt: askCreatedAt,
    }).catch((logError) => {
      console.warn('Could not save failed ask state:', logError);
    });
  };

  try {
    reservation = await usageBudget.reserve(ip);
    if (reservation.status) {
      const { status, error, retryAfter } = reservation;
      writeJson(request, response, 429, { status, error }, { 'retry-after': String(retryAfter) });
      return;
    }
    await saveAskLog({
      documentId: askLogId,
      prompt,
      model: geminiModel,
      generationStatus: 'processing',
      graphMode,
      createdAt: askCreatedAt,
    });
  } catch {
    await settle(true);
    console.warn('Could not register pending ask state.');
    writeJson(request, response, 503, {
      error: 'AI 질문을 서버에 등록하지 못했습니다. 잠시 후 다시 시도해 주세요.',
      status: 'ASK_REGISTRATION_FAILED',
    });
    return;
  }

  let generationPhase = 'generating';

  try {
    const client = getGeminiClient();
    const result = await graphChat.runGraphChat({
      context: chatGraph, mode: graphMode, prompt, aiConfig, scripts: graphScripts, tokenUsage,
      countTokens: req => countPrompt(client, req, deadline),
      generate: (req, counted) => {
        if (!development) {
          const maxOutputTokens = remainingOutputTokens(tokenUsage, counted?.totalTokens);
          if (!maxOutputTokens) throw new Error('Cannot fit generation into the reservation');
          req = { ...req, config: { ...req.config, maxOutputTokens } };
        }
        return generateContentWithRetry(client, req, deadline);
      },
    });
    if (Date.now() >= deadline) throw Object.assign(new Error('AI request timed out'), { status: 'DEADLINE_EXCEEDED' });
    await settle(Boolean(result.failure));
    graphChat.logGraphUsage(result);
    const { answer, grounding, rawAnswer, failure } = result;
    const payload = buildRecoveredAskResponse(askLogId, { answer, model: geminiModel, tokenUsage, ...grounding }, development);
    if (failure) {
      await saveAskFailure(failure.code, failure.message, { answer, tokenUsage, grounding, rawAnswer });
      generationPhase = 'failed';
      const { askLogId: unused, ...fields } = payload;
      writeJson(request, response, 502, {
        ...fields, error: failure.message, status: 'failed', failureCode: failure.code,
      });
      return;
    }

    try {
      await saveAskLog({
        documentId: askLogId,
        prompt,
        answer,
        model: geminiModel,
        tokenUsage,
        grounding, rawAnswer, graphMode,
        generationStatus: 'completed',
        createdAt: askCreatedAt,
      });
    } catch (logError) {
      console.warn('Could not confirm completed ask log write:', logError);

      const persistedRecoveryResult = await readAskLogFromFirestore(askLogId)
        .then((logEntry) => buildAskRecoveryResult(askLogId, logEntry, development))
        .catch((readError) => {
          console.warn('Could not verify completed ask log after write failure:', readError);
          return null;
        });

      if (persistedRecoveryResult?.state === 'completed') {
        generationPhase = 'completed';
        writeJson(request, response, 200, persistedRecoveryResult.response, {
          'cache-control': 'no-store',
        });
        return;
      }

      generationPhase = 'persistence_uncertain';
      writeJson(request, response, 503, {
        error: '생성된 답변의 저장 상태를 확인하고 있습니다. 잠시만 기다려 주세요.',
        status: 'ANSWER_PERSISTENCE_UNCERTAIN',
      }, {
        'cache-control': 'no-store',
        'retry-after': '2',
      });
      return;
    }

    generationPhase = 'completed';
    writeJson(request, response, 200, payload, { 'cache-control': 'no-store' });
  } catch (error) {
    if (generationPhase !== 'generating') {
      console.warn(`Could not return AI request state ${generationPhase}:`, error);
      return;
    }

    if (error?.usageUnknown) tokenUsage.incomplete = true;
    await settle(true);
    if (isSafetyError(error)) {
      await saveAskFailure('CONTENT_BLOCKED', CONTENT_BLOCKED);
      writeJson(request, response, 400, { status: 'CONTENT_BLOCKED', error: CONTENT_BLOCKED });
      return;
    }
    const { code, status, message } = getGeminiErrorDetails(error);
    console.error('Graph ask request failed: %j', { code, status, message: graphChat.providerMessage(message, aiConfig.apiKey) });

    if (isGeminiRateLimitError(error)) {
      const retryAfterSeconds = setGeminiProviderCooldown(error);
      const failureMessage = 'Gemini 사용량 제한으로 답변 생성을 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.';
      await saveAskFailure(status ?? 'RESOURCE_EXHAUSTED', failureMessage);
      writeJson(request, response, 429, {
        error: failureMessage,
        status: status ?? 'RESOURCE_EXHAUSTED',
      }, {
        'retry-after': String(retryAfterSeconds),
      });
      return;
    }

    const failureMessage = 'AI 답변 생성을 완료하지 못했습니다. 잠시 후 다시 질문해 주세요.';
    await saveAskFailure(status ?? 'PROVIDER_ERROR', failureMessage);
    writeJson(request, response, Number(code) === 503 ? 503 : 500, {
      error: failureMessage,
      status,
    });
  }
};

const handleAskResultRequest = async (request, response, url) => {
  const requestId = normalizeAskRequestId(url.searchParams.get('requestId'));
  if (!requestId) {
    writeJson(request, response, 400, { error: 'Invalid AI request ID.' });
    return;
  }

  if (!development && (askLogStorage !== 'firestore' || !askLogIncludeAnswer)) {
    writeJson(request, response, 503, {
      error: 'Stored AI answer recovery is not configured.',
      status: 'RECOVERY_NOT_CONFIGURED',
    }, {
      'retry-after': '3',
    });
    return;
  }

  try {
    const logEntry = development
      ? developmentAskLogs.get(requestId)
      : await readAskLogFromFirestore(requestId);
    const recoveryResult = buildAskRecoveryResult(requestId, logEntry, development);

    if (recoveryResult.state === 'not_found') {
      writeJson(request, response, 404, {
        status: 'not_found',
        requestId,
        error: 'AI 질문 기록을 아직 확인하지 못했습니다.',
      }, {
        'cache-control': 'no-store',
        'retry-after': '2',
      });
      return;
    }

    if (recoveryResult.graphFailure) {
      writeJson(request, response, 502, recoveryResult.graphFailure, { 'cache-control': 'no-store' });
      return;
    }
    if (recoveryResult.state === 'failed') {
      writeJson(request, response, 422, {
        status: 'failed',
        requestId,
        error: recoveryResult.error,
        failureCode: recoveryResult.failureCode,
      }, {
        'cache-control': 'no-store',
      });
      return;
    }

    if (recoveryResult.state === 'pending') {
      writeJson(request, response, 202, {
        status: 'processing',
        requestId,
      }, {
        'cache-control': 'no-store',
        'retry-after': '2',
      });
      return;
    }

    writeJson(request, response, 200, recoveryResult.response, {
      'cache-control': 'no-store',
    });
  } catch (error) {
    console.warn('Could not recover stored AI answer:', error);
    writeJson(request, response, 503, {
      error: 'Stored AI answer is temporarily unavailable.',
    }, {
      'retry-after': '3',
    });
  }
};

// SDK errors can include raw validation data and exception messages. Only the
// JSON-RPC code and request ID should cross the public HTTP boundary.
class PublicMcpTransport extends StreamableHTTPServerTransport {
  send(message, options) {
    if (message.error) {
      const { code } = message.error;
      const text = code === -32601 ? 'Method not found' : code === -32602 ? 'Invalid params' : 'Internal error';
      message = { ...message, error: { code, message: text } };
    }
    return super.send(message, options);
  }
}

const handleMcp = async (request, response, ip) => {
  const headers = {
    ...buildSecurityHeaders(request),
    'access-control-allow-origin': '*',
    'access-control-allow-methods': 'POST, OPTIONS',
    'access-control-allow-headers': 'content-type, accept, mcp-protocol-version, mcp-session-id, last-event-id, authorization',
    'access-control-expose-headers': 'mcp-protocol-version, mcp-session-id, retry-after',
  };
  for (const [name, value] of Object.entries(headers)) response.setHeader(name, value);
  const end = (status, retry) => {
    if (retry) response.setHeader('retry-after', String(retry));
    response.writeHead(status);
    response.end();
  };
  if (!mcpEnabled) return end(503);
  if (request.method === 'OPTIONS') return end(204);
  if (request.method !== 'POST') {
    response.setHeader('allow', 'POST, OPTIONS');
    return end(405);
  }
  if (!chatGraph) return end(503);
  const retry = limits.takeRequest(ip, 'mcp');
  if (retry) return end(429, retry);
  const version = request.headers['mcp-protocol-version'];
  if (version !== undefined && !SUPPORTED_PROTOCOL_VERSIONS.includes(version)) return end(400);
  let body;
  try {
    body = await readJsonBody(request, 64 * 1024);
  } catch (error) {
    if (error.code === 'BODY_TOO_LARGE') return end(429, 60);
    return end(400);
  }
  // One message per request keeps JSON-RPC batches from bypassing the call limit.
  if (!body || typeof body !== 'object' || Array.isArray(body)) return end(400);
  const mcp = createGraphServer(chatGraph.g, {
    onCall: stats => console.info(JSON.stringify(stats)),
    filter: text => blockedContent(text) ? CONTENT_BLOCKED : null,
  });
  try {
    const transport = new PublicMcpTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    await mcp.connect(transport);
    await transport.handleRequest(request, response, body);
  } catch {
    if (!response.headersSent) end(500);
    else response.end();
  } finally {
    await mcp.close();
  }
};

const server = http.createServer(async (request, response) => {
  if (!request.url) {
    writeJson(request, response, 400, { error: 'Missing request URL.' });
    return;
  }

  let url;
  try {
    url = new URL(request.url, 'http://127.0.0.1');
  } catch {
    writeJson(request, response, 400, { error: 'Invalid request URL.' });
    return;
  }

  const ip = clientKey(request);
  if (['/api/mcp', '/api/ask', '/api/search', '/api/ask/result'].includes(url.pathname) && limits.blocked(ip)) {
    response.writeHead(403, buildSecurityHeaders(request));
    response.end();
    return;
  }
  if (url.pathname === '/api/mcp') {
    await handleMcp(request, response, ip);
    return;
  }

  if (request.method === 'OPTIONS') {
    const allowedOrigin = getAllowedOrigin(request);
    if (!allowedOrigin) {
      response.writeHead(403, buildSecurityHeaders(request));
      response.end();
      return;
    }

    response.writeHead(204, buildSecurityHeaders(request));
    response.end();
    return;
  }

  if (url.pathname === '/healthz') {
    writeJson(request, response, 200, { ok: true });
    return;
  }

  if (url.pathname === '/api/ask') {
    if (request.method !== 'POST') {
      writeJson(request, response, 405, { error: 'Method not allowed.' });
      return;
    }

    await handleAskRequest(request, response, ip);
    return;
  }

  if (url.pathname === '/api/ask/result') {
    if (request.method !== 'GET') {
      writeJson(request, response, 405, { error: 'Method not allowed.' });
      return;
    }

    const retryAfterSeconds = limits.takeRequest(ip, 'result');
    if (retryAfterSeconds !== null) {
      writeJson(request, response, 429, {
        error: 'Too many stored answer checks. Please try again later.',
      }, {
        'retry-after': String(retryAfterSeconds),
      });
      return;
    }

    await handleAskResultRequest(request, response, url);
    return;
  }

  if (url.pathname !== '/api/search') {
    writeJson(request, response, 404, { error: 'Not found.' });
    return;
  }

  if (request.method !== 'GET') {
    writeJson(request, response, 405, { error: 'Method not allowed.' }, { allow: 'GET, OPTIONS' });
    return;
  }

  const retryAfterSeconds = limits.takeRequest(ip, 'search');
  if (retryAfterSeconds !== null) {
    writeJson(request, response, 429, {
      error: 'Too many search requests. Please try again later.',
    }, {
      'retry-after': String(retryAfterSeconds),
    });
    return;
  }

  const rawQuery = url.searchParams.get('q') ?? '';
  const legacyMode = url.searchParams.get('mode') === 'speaker' ? 'speaker' : 'content';
  const rawContentQuery = url.searchParams.get('content') ?? (legacyMode === 'speaker' ? '' : rawQuery);
  const rawSpeakerQuery = url.searchParams.get('speaker') ?? (legacyMode === 'speaker' ? rawQuery : '');
  const categoryKey = url.searchParams.get('category')?.trim() || null;
  const requestedLimit = Number(url.searchParams.get('limit') ?? 50);

  try {
    const result = searchDocuments(await getDocuments(), {
      contentQuery: rawContentQuery,
      speakerQuery: rawSpeakerQuery,
      categoryKey,
      limit: requestedLimit,
    });
    writeJson(request, response, 200, { ...result, source: 'api' });
  } catch (error) {
    console.error('Search request failed:', error);
    writeJson(request, response, 500, {
      error: 'Search index is unavailable.',
    });
  }
});

server.listen(port, development ? '127.0.0.1' : undefined, () => {
  console.log(`Search API listening on port ${server.address().port}`);
  if (development) {
    console.log(`Development AI: ${geminiModel}, flex only.`);
    console.log('Development AI: no local response timeout; requesting a 3600s server deadline (best effort).');
    process.send?.({ type: 'ready', port: server.address().port });
  }
});

if (development && process.connected) {
  process.on('disconnect', () => process.exit(0));
}
