import { normalizeSourceTarget } from '../lib/sourceLinks.mjs';

const ASK_REQUEST_ID_PATTERN = /^ask_[0-9a-f]{32}$/;

export const normalizeAskRequestId = (value) => {
  if (typeof value !== 'string') return null;

  const normalized = value.trim().toLowerCase();
  return ASK_REQUEST_ID_PATTERN.test(normalized) ? normalized : null;
};

export const fromFirestoreValue = (value) => {
  if (!value || typeof value !== 'object') return null;

  if ('nullValue' in value) return null;
  if ('stringValue' in value) return value.stringValue;
  if ('booleanValue' in value) return value.booleanValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return Number(value.doubleValue);
  if ('timestampValue' in value) return value.timestampValue;

  if ('arrayValue' in value) {
    const values = Array.isArray(value.arrayValue?.values) ? value.arrayValue.values : [];
    return values.map(fromFirestoreValue);
  }

  if ('mapValue' in value) {
    return fromFirestoreFields(value.mapValue?.fields);
  }

  return null;
};

export const fromFirestoreFields = (fields) => {
  if (!fields || typeof fields !== 'object') return {};

  return Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, fromFirestoreValue(value)])
  );
};

const normalizeSources = (sources) => {
  if (!Array.isArray(sources)) return [];

  return sources
    .filter((source) => source && typeof source === 'object' && typeof source.title === 'string')
    .map((source) => ({
      title: source.title,
      ...(normalizeSourceTarget(source.target) ? { target: normalizeSourceTarget(source.target) } : {}),
      ...(typeof source.fileSearchStore === 'string'
        ? { fileSearchStore: source.fileSearchStore }
        : {}),
    }));
};

export const buildRecoveredAskResponse = (documentId, logEntry, development = false) => {
  if (!logEntry || typeof logEntry !== 'object' || typeof logEntry.answer !== 'string') {
    return null;
  }

  const groundingChunkCount = Number(logEntry.groundingChunkCount ?? 0);
  const groundingSupportCount = Number(logEntry.groundingSupportCount ?? 0);
  const graph = development && logEntry.graph;
  const sources = graph ? logEntry.sources : normalizeSources(logEntry.sources);

  return {
    status: 'completed',
    answer: logEntry.answer,
    model: typeof logEntry.model === 'string' ? logEntry.model : '',
    grounded: graph ? logEntry.grounded : true,
    ...(graph && {
      mode: logEntry.mode, graph: logEntry.graph, citations: logEntry.citations, citationSummary: logEntry.citationSummary,
    }),
    sources,
    groundingChunkCount: Number.isFinite(groundingChunkCount) ? groundingChunkCount : 0,
    groundingSupportCount: Number.isFinite(groundingSupportCount) ? groundingSupportCount : 0,
    tokenUsage: logEntry.tokenUsage && typeof logEntry.tokenUsage === 'object'
      ? logEntry.tokenUsage
      : null,
    askLogId: documentId,
  };
};

export const buildAskRecoveryResult = (documentId, logEntry, development = false) => {
  if (!logEntry || typeof logEntry !== 'object') {
    return { state: 'not_found' };
  }

  if (development && logEntry.generationStatus === 'failed' && logEntry.graph && typeof logEntry.answer === 'string') {
    const { askLogId, ...response } = buildRecoveredAskResponse(documentId, logEntry, development);
    return { state: 'failed', graphFailure: { ...response, status: 'failed', error: logEntry.failureMessage, failureCode: logEntry.failureCode } };
  }
  if (logEntry.generationStatus === 'failed') {
    return {
      state: 'failed',
      error: typeof logEntry.failureMessage === 'string' && logEntry.failureMessage.trim()
        ? logEntry.failureMessage
        : 'AI 답변 생성이 완료되지 않았습니다. 다시 질문해 주세요.',
      failureCode: typeof logEntry.failureCode === 'string' ? logEntry.failureCode : null,
    };
  }

  const response = buildRecoveredAskResponse(documentId, logEntry, development);
  if (response) {
    return { state: 'completed', response };
  }

  return { state: 'pending' };
};
