'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');

const DEFAULT_MODEL = 'dima806/deepfake_vs_real_image_detection';
const HF_ROUTER_BASE_URL = 'https://router.huggingface.co/hf-inference/models';
const DEFAULT_TIMEOUT_MS = 30_000;
const DEFAULT_MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
const DEFAULT_FAKE_THRESHOLD = 0.5;
const DEFAULT_UNCERTAIN_MARGIN = 0.1; // scores within [0.4, 0.6] -> UNCERTAIN

const MIME_BY_EXT = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.bmp': 'image/bmp',
  '.tif': 'image/tiff',
  '.tiff': 'image/tiff',
};

const FAKE_LABEL_KEYWORDS = ['fake', 'deepfake', 'artificial', 'ai', 'generated', 'synthetic', 'spoof'];
const REAL_LABEL_KEYWORDS = ['real', 'human', 'authentic', 'natural', 'genuine', 'original'];

class FakeImageDetectionError extends Error {
  /**
   * @param {string} message
   * @param {string} code
   * @param {number} [statusCode]
   */
  constructor(message, code, statusCode) {
    super(message);
    this.name = 'FakeImageDetectionError';
    this.code = code;
    if (statusCode !== undefined) {
      this.statusCode = statusCode;
    }
  }
}

/**
 * Categorize a Hugging Face classification label as 'fake', 'real', or 'unknown'.
 * @param {string} label
 * @returns {'fake' | 'real' | 'unknown'}
 */
function classifyLabelCategory(label) {
  const normalized = String(label || '').toLowerCase().trim();
  if (!normalized) return 'unknown';

  const tokens = normalized.split(/[^a-z0-9]+/).filter(Boolean);
  const hasFake = tokens.some((t) => FAKE_LABEL_KEYWORDS.includes(t)) || FAKE_LABEL_KEYWORDS.some((k) => normalized.includes(k));
  const hasReal = tokens.some((t) => REAL_LABEL_KEYWORDS.includes(t));

  if (hasFake && !hasReal) return 'fake';
  if (hasReal && !hasFake) return 'real';
  return 'unknown';
}

/**
 * Normalize Hugging Face Inference API output into a sorted array of { label, score }.
 * @param {unknown} rawData
 * @returns {Array<{ label: string, score: number }>}
 */
function normalizePredictions(rawData) {
  let items = rawData;
  if (Array.isArray(items) && Array.isArray(items[0])) {
    items = items[0];
  }

  if (!Array.isArray(items) || items.length === 0) {
    throw new FakeImageDetectionError(
      'Unexpected response format from Hugging Face API: expected non-empty prediction array.',
      'INVALID_API_RESPONSE'
    );
  }

  return items
    .map((item) => ({
      label: String(item?.label ?? ''),
      score: Number(item?.score ?? 0),
    }))
    .filter((item) => item.label.length > 0 && Number.isFinite(item.score))
    .sort((a, b) => b.score - a.score);
}

/**
 * Interpret sorted predictions into a structured fake-image detection result.
 * @param {Array<{ label: string, score: number }>} predictions
 * @param {string} model
 * @param {number} threshold
 * @param {number} uncertainMargin
 */
function interpretPredictions(predictions, model, threshold, uncertainMargin) {
  if (predictions.length === 0) {
    throw new FakeImageDetectionError(
      'No valid predictions returned by Hugging Face model.',
      'EMPTY_PREDICTIONS'
    );
  }

  let fakeScore = 0;
  let realScore = 0;

  for (const pred of predictions) {
    const category = classifyLabelCategory(pred.label);
    if (category === 'fake') {
      fakeScore += pred.score;
    } else if (category === 'real') {
      realScore += pred.score;
    }
  }

  // Fallback if model uses non-standard labels
  const top = predictions[0];
  const topCategory = classifyLabelCategory(top.label);

  let verdict = 'UNCERTAIN';
  let isFake = false;
  let needsManualReview = false;

  const lowerBound = Math.max(0, threshold - uncertainMargin);
  const upperBound = Math.min(1, threshold + uncertainMargin);

  if (fakeScore > 0 || realScore > 0) {
    if (fakeScore >= lowerBound && fakeScore <= upperBound && Math.abs(fakeScore - realScore) < uncertainMargin * 2) {
      verdict = 'UNCERTAIN';
      isFake = fakeScore >= threshold;
      needsManualReview = true;
    } else if (fakeScore >= threshold) {
      verdict = 'FAKE';
      isFake = true;
    } else {
      verdict = 'REAL';
      isFake = false;
    }
  } else {
    verdict = 'UNCERTAIN';
    isFake = topCategory === 'fake';
    needsManualReview = true;
  }

  return {
    isFake,
    verdict,
    confidence: Number(top.score.toFixed(6)),
    fakeScore: Number(fakeScore.toFixed(6)),
    realScore: Number(realScore.toFixed(6)),
    topLabel: top.label,
    predictions,
    model,
    needsManualReview,
  };
}

/**
 * Resolve input (file path, Buffer, Uint8Array, or { buffer, mimeType }) into bytes + mimeType.
 * @param {string | Buffer | Uint8Array | { buffer: Buffer | Uint8Array, mimeType?: string }} input
 * @param {number} maxFileBytes
 */
async function resolveImageInput(input, maxFileBytes) {
  let buffer;
  let mimeType = 'application/octet-stream';

  if (typeof input === 'string') {
    const ext = path.extname(input).toLowerCase();
    if (ext && !MIME_BY_EXT[ext]) {
      throw new FakeImageDetectionError(
        `Unsupported image extension "${ext}". Supported: ${Object.keys(MIME_BY_EXT).join(', ')}`,
        'UNSUPPORTED_IMAGE_TYPE'
      );
    }
    if (ext) {
      mimeType = MIME_BY_EXT[ext];
    }
    buffer = await fs.readFile(input);
  } else if (Buffer.isBuffer(input) || input instanceof Uint8Array) {
    buffer = Buffer.from(input);
  } else if (input && typeof input === 'object' && (Buffer.isBuffer(input.buffer) || input.buffer instanceof Uint8Array)) {
    buffer = Buffer.from(input.buffer);
    if (input.mimeType) {
      mimeType = String(input.mimeType);
    }
  } else {
    throw new FakeImageDetectionError(
      'Invalid image input. Provide a file path string, Buffer, Uint8Array, or { buffer, mimeType }.',
      'INVALID_INPUT'
    );
  }

  if (buffer.length === 0) {
    throw new FakeImageDetectionError('Image input is empty.', 'EMPTY_IMAGE');
  }

  if (buffer.length > maxFileBytes) {
    throw new FakeImageDetectionError(
      `Image size (${buffer.length} bytes) exceeds maximum allowed (${maxFileBytes} bytes).`,
      'IMAGE_TOO_LARGE'
    );
  }

  return { buffer, mimeType };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Detect whether an image is AI-generated / fake using the Hugging Face Inference API.
 *
 * @param {string | Buffer | Uint8Array | { buffer: Buffer | Uint8Array, mimeType?: string }} input
 * @param {object} [options]
 * @param {string} [options.apiKey] Hugging Face API token (defaults to HF_TOKEN or HUGGINGFACE_API_KEY env var)
 * @param {string} [options.model] Hugging Face model ID (defaults to HF_FAKE_IMAGE_MODEL or dima806/deepfake_vs_real_image_detection)
 * @param {number} [options.threshold] Fake probability threshold in [0, 1] (default 0.5)
 * @param {number} [options.uncertainMargin] Margin around threshold that flags UNCERTAIN for manual review (default 0.1)
 * @param {number} [options.timeoutMs] Request timeout in milliseconds (default 30000)
 * @param {number} [options.maxRetries] Retries when HF model is cold-starting (503) (default 2)
 * @param {number} [options.maxFileBytes] Max image size in bytes (default 10 MB)
 * @param {typeof fetch} [options.fetchImpl] Custom fetch implementation (useful for testing)
 */
async function detectFakeImage(input, options = {}) {
  const apiKey = options.apiKey || process.env.HF_TOKEN || process.env.HUGGINGFACE_API_KEY;
  if (!apiKey) {
    throw new FakeImageDetectionError(
      'Missing Hugging Face API token. Set HF_TOKEN (or HUGGINGFACE_API_KEY) or pass options.apiKey.',
      'MISSING_API_KEY'
    );
  }

  const model = options.model || process.env.HF_FAKE_IMAGE_MODEL || DEFAULT_MODEL;
  const threshold = options.threshold ?? DEFAULT_FAKE_THRESHOLD;
  const uncertainMargin = options.uncertainMargin ?? DEFAULT_UNCERTAIN_MARGIN;
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const maxRetries = options.maxRetries ?? 2;
  const maxFileBytes = options.maxFileBytes ?? DEFAULT_MAX_FILE_BYTES;
  const fetchImpl = options.fetchImpl || globalThis.fetch;

  if (typeof fetchImpl !== 'function') {
    throw new FakeImageDetectionError('No fetch implementation available.', 'FETCH_UNAVAILABLE');
  }

  const { buffer, mimeType } = await resolveImageInput(input, maxFileBytes);
  const endpoint = `${HF_ROUTER_BASE_URL}/${model}`;

  let attempt = 0;
  while (true) {
    attempt += 1;
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': mimeType,
      },
      body: buffer,
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (response.status === 503 && attempt <= maxRetries) {
      let estimatedWaitMs = 3000;
      try {
        const body = await response.json();
        if (typeof body?.estimated_time === 'number' && body.estimated_time > 0) {
          estimatedWaitMs = Math.min(Math.ceil(body.estimated_time * 1000), 10_000);
        }
      } catch {
        // Ignore JSON parse errors on 503 retry
      }
      await sleep(estimatedWaitMs);
      continue;
    }

    if (!response.ok) {
      let errorDetail = response.statusText || 'Unknown error';
      try {
        const errBody = await response.json();
        if (errBody?.error) {
          errorDetail = Array.isArray(errBody.error) ? errBody.error.join('; ') : String(errBody.error);
        }
      } catch {
        // Ignore non-JSON error bodies
      }
      throw new FakeImageDetectionError(
        `Hugging Face API request failed (${response.status}): ${errorDetail}`,
        'HF_API_ERROR',
        response.status
      );
    }

    const data = await response.json();
    const predictions = normalizePredictions(data);
    return interpretPredictions(predictions, model, threshold, uncertainMargin);
  }
}

async function runCli() {
  const imagePath = process.argv[2];
  if (!imagePath) {
    console.error('Usage: HF_TOKEN=<your_token> node ai/fakeImageDetector.js <path-to-image> [model-id]');
    process.exitCode = 1;
    return;
  }

  const model = process.argv[3];
  try {
    const result = await detectFakeImage(imagePath, model ? { model } : undefined);
    console.log(JSON.stringify(result, null, 2));
  } catch (err) {
    console.error(JSON.stringify({ error: err.message, code: err.code || 'UNKNOWN_ERROR' }, null, 2));
    process.exitCode = 1;
  }
}

if (require.main === module) {
  runCli();
}

module.exports = {
  DEFAULT_MODEL,
  FakeImageDetectionError,
  classifyLabelCategory,
  detectFakeImage,
  interpretPredictions,
  normalizePredictions,
};
