const parseJson = (value) => {
  if (typeof value !== 'string' || !value.trim()) return null;

  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
};

export const parseGeminiErrorPayload = (error) => {
  const structuredCandidates = [
    error?.response?.data,
    error?.body,
    error?.cause?.response?.data,
  ];

  for (const candidate of structuredCandidates) {
    if (candidate && typeof candidate === 'object') return candidate;

    const parsedCandidate = parseJson(candidate);
    if (parsedCandidate) return parsedCandidate;
  }

  const parsedMessage = parseJson(error instanceof Error ? error.message : error);
  if (parsedMessage) return parsedMessage;

  if (error && typeof error === 'object' && error.error && typeof error.error === 'object') {
    return error;
  }

  const rawMessage = error instanceof Error ? error.message : String(error ?? '');
  return {
    error: {
      code: error?.code,
      status: error?.status,
      message: rawMessage,
      details: Array.isArray(error?.details) ? error.details : [],
    },
  };
};

export const getGeminiErrorDetails = (error) => {
  const payload = parseGeminiErrorPayload(error);
  const nestedError = payload?.error && typeof payload.error === 'object'
    ? payload.error
    : payload;

  return {
    payload,
    code: nestedError?.code ?? error?.code,
    status: nestedError?.status ?? error?.status,
    message: nestedError?.message ?? (error instanceof Error ? error.message : String(error ?? '')),
    details: Array.isArray(nestedError?.details)
      ? nestedError.details
      : Array.isArray(error?.details)
        ? error.details
        : [],
  };
};

export const isGeminiRateLimitError = (error) => {
  const { code, status, message } = getGeminiErrorDetails(error);

  return Number(code) === 429
    || status === 'RESOURCE_EXHAUSTED'
    || /rate limit|quota|resource exhausted|429/i.test(message);
};

const collectQuotaViolations = (details) => (
  details.flatMap((detail) => (
    Array.isArray(detail?.violations) ? detail.violations : []
  ))
);

const isDailyGenerateRequestViolation = (violation) => {
  if (!violation || typeof violation !== 'object') return false;

  const quotaId = String(violation.quotaId ?? violation.quota_id ?? '');
  const quotaMetric = String(violation.quotaMetric ?? violation.quota_metric ?? '');
  const description = String(violation.description ?? violation.subject ?? '');
  const quotaText = `${quotaId} ${quotaMetric} ${description}`;

  return /generate[^\s]*requests?[^\s]*per[^\s]*day/i.test(quotaId)
    || (
      /generate[_\s-]*content.*requests?|generate requests?/i.test(quotaText)
      && /per[_\s-]*day|daily/i.test(quotaText)
    );
};

export const isGeminiDailyRequestQuotaError = (error) => {
  if (!isGeminiRateLimitError(error)) return false;

  const { details, message } = getGeminiErrorDetails(error);
  if (collectQuotaViolations(details).some(isDailyGenerateRequestViolation)) {
    return true;
  }

  return /(?:daily|per[-\s]?day).{0,40}(?:request|quota)|(?:request|quota).{0,40}(?:daily|per[-\s]?day)/i
    .test(message);
};

export const isRetryableGeminiError = (error) => {
  if (isGeminiDailyRequestQuotaError(error)) return false;

  const { code, status, message } = getGeminiErrorDetails(error);

  return isGeminiRateLimitError(error)
    || Number(code) === 503
    || status === 'UNAVAILABLE'
    || /high demand|try again later|unavailable|503/i.test(message);
};
