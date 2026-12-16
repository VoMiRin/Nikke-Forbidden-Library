import assert from 'node:assert/strict';
import test from 'node:test';

import {
  isGeminiDailyRequestQuotaError,
  isGeminiRateLimitError,
  isRetryableGeminiError,
} from '../server/geminiFallback.mjs';

const PRIMARY_MODEL = 'gemini-3.7-flash';

const makeQuotaError = (quotaId, model = PRIMARY_MODEL) => new Error(JSON.stringify({
  error: {
    code: 429,
    message: 'You exceeded your current quota.',
    status: 'RESOURCE_EXHAUSTED',
    details: [
      {
        '@type': 'type.googleapis.com/google.rpc.QuotaFailure',
        violations: [
          {
            quotaMetric: 'generativelanguage.googleapis.com/generate_content_free_tier_requests',
            quotaId,
            quotaDimensions: {
              location: 'global',
              model,
            },
            quotaValue: quotaId.includes('PerDay') ? '20' : '5',
          },
        ],
      },
    ],
  },
}));

test('daily quota errors are not retryable', () => {
  const dailyError = makeQuotaError('GenerateRequestsPerDayPerProjectPerModel-FreeTier');
  const minuteError = makeQuotaError('GenerateRequestsPerMinutePerProjectPerModel-FreeTier');
  const generic429 = new Error(JSON.stringify({
    error: {
      code: 429,
      status: 'RESOURCE_EXHAUSTED',
      message: 'Resource exhausted. Please retry shortly.',
    },
  }));

  assert.equal(isGeminiRateLimitError(dailyError), true);
  assert.equal(isGeminiDailyRequestQuotaError(dailyError), true);
  assert.equal(isRetryableGeminiError(dailyError), false);

  assert.equal(isGeminiRateLimitError(minuteError), true);
  assert.equal(isGeminiDailyRequestQuotaError(minuteError), false);
  assert.equal(isRetryableGeminiError(minuteError), true);

  assert.equal(isGeminiDailyRequestQuotaError(generic429), false);
  assert.equal(isRetryableGeminiError(generic429), true);
  assert.equal(isRetryableGeminiError(new Error(JSON.stringify({
    error: { code: 503, status: 'UNAVAILABLE', message: 'High demand.' },
  }))), true);
});
