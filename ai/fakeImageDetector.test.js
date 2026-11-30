'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');

const {
  DEFAULT_MODEL,
  FakeImageDetectionError,
  classifyLabelCategory,
  detectFakeImage,
} = require('./fakeImageDetector');

function createMockFetch(responses) {
  let callIndex = 0;
  const calls = [];

  const mockFetch = async (url, init) => {
    calls.push({ url, init });
    const entry = responses[Math.min(callIndex, responses.length - 1)];
    callIndex += 1;

    return {
      ok: entry.status >= 200 && entry.status < 300,
      status: entry.status,
      statusText: entry.statusText || '',
      json: async () => entry.body,
    };
  };

  mockFetch.calls = calls;
  return mockFetch;
}

test('classifyLabelCategory categorizes fake and real labels accurately', () => {
  assert.equal(classifyLabelCategory('Fake'), 'fake');
  assert.equal(classifyLabelCategory('Deepfake'), 'fake');
  assert.equal(classifyLabelCategory('AI-generated'), 'fake');
  assert.equal(classifyLabelCategory('Real'), 'real');
  assert.equal(classifyLabelCategory('Human'), 'real');
  assert.equal(classifyLabelCategory('something_else'), 'unknown');
});

test('detectFakeImage detects a fake image from Buffer', async () => {
  const mockFetch = createMockFetch([
    {
      status: 200,
      body: [
        { label: 'Fake', score: 0.92 },
        { label: 'Real', score: 0.08 },
      ],
    },
  ]);

  const result = await detectFakeImage(Buffer.from([0x89, 0x50, 0x4e, 0x47]), {
    apiKey: 'hf_test_token',
    fetchImpl: mockFetch,
  });

  assert.equal(result.isFake, true);
  assert.equal(result.verdict, 'FAKE');
  assert.equal(result.confidence, 0.92);
  assert.equal(result.fakeScore, 0.92);
  assert.equal(result.realScore, 0.08);
  assert.equal(result.needsManualReview, false);
  assert.equal(result.model, DEFAULT_MODEL);
  assert.equal(mockFetch.calls.length, 1);
  assert.equal(
    mockFetch.calls[0].url,
    `https://router.huggingface.co/hf-inference/models/${DEFAULT_MODEL}`
  );
  assert.equal(mockFetch.calls[0].init.headers.Authorization, 'Bearer hf_test_token');
});

test('detectFakeImage detects a real image from file path', async () => {
  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'fake-detector-'));
  const imgPath = path.join(tempDir, 'sample.jpg');
  await fs.writeFile(imgPath, Buffer.from([0xff, 0xd8, 0xff, 0xe0]));

  const mockFetch = createMockFetch([
    {
      status: 200,
      body: [
        { label: 'Real', score: 0.95 },
        { label: 'Fake', score: 0.05 },
      ],
    },
  ]);

  try {
    const result = await detectFakeImage(imgPath, {
      apiKey: 'hf_test_token',
      fetchImpl: mockFetch,
    });

    assert.equal(result.isFake, false);
    assert.equal(result.verdict, 'REAL');
    assert.equal(result.confidence, 0.95);
    assert.equal(result.needsManualReview, false);
    assert.equal(mockFetch.calls[0].init.headers['Content-Type'], 'image/jpeg');
  } finally {
    await fs.rm(tempDir, { recursive: true, force: true });
  }
});

test('detectFakeImage flags borderline predictions as UNCERTAIN for manual review', async () => {
  const mockFetch = createMockFetch([
    {
      status: 200,
      body: [
        { label: 'Fake', score: 0.54 },
        { label: 'Real', score: 0.46 },
      ],
    },
  ]);

  const result = await detectFakeImage(Buffer.from([1, 2, 3]), {
    apiKey: 'hf_test_token',
    fetchImpl: mockFetch,
  });

  assert.equal(result.verdict, 'UNCERTAIN');
  assert.equal(result.needsManualReview, true);
});

test('detectFakeImage retries on 503 model loading response', async () => {
  const mockFetch = createMockFetch([
    {
      status: 503,
      body: { error: 'Model is currently loading', estimated_time: 0.01 },
    },
    {
      status: 200,
      body: [
        { label: 'Fake', score: 0.88 },
        { label: 'Real', score: 0.12 },
      ],
    },
  ]);

  const result = await detectFakeImage(Buffer.from([1, 2, 3]), {
    apiKey: 'hf_test_token',
    fetchImpl: mockFetch,
    maxRetries: 2,
  });

  assert.equal(mockFetch.calls.length, 2);
  assert.equal(result.verdict, 'FAKE');
});

test('detectFakeImage throws FakeImageDetectionError when API key is missing', async () => {
  const prevHfToken = process.env.HF_TOKEN;
  const prevHfApiKey = process.env.HUGGINGFACE_API_KEY;
  delete process.env.HF_TOKEN;
  delete process.env.HUGGINGFACE_API_KEY;

  try {
    await assert.rejects(
      () => detectFakeImage(Buffer.from([1, 2, 3])),
      (err) => err instanceof FakeImageDetectionError && err.code === 'MISSING_API_KEY'
    );
  } finally {
    if (prevHfToken !== undefined) process.env.HF_TOKEN = prevHfToken;
    if (prevHfApiKey !== undefined) process.env.HUGGINGFACE_API_KEY = prevHfApiKey;
  }
});

test('detectFakeImage rejects empty buffers and unsupported file extensions', async () => {
  await assert.rejects(
    () => detectFakeImage(Buffer.alloc(0), { apiKey: 'hf_test_token' }),
    (err) => err instanceof FakeImageDetectionError && err.code === 'EMPTY_IMAGE'
  );

  await assert.rejects(
    () => detectFakeImage('document.pdf', { apiKey: 'hf_test_token' }),
    (err) => err instanceof FakeImageDetectionError && err.code === 'UNSUPPORTED_IMAGE_TYPE'
  );
});

test('detectFakeImage surfaces Hugging Face HTTP errors', async () => {
  const mockFetch = createMockFetch([
    {
      status: 401,
      statusText: 'Unauthorized',
      body: { error: 'Invalid credentials in Authorization header' },
    },
  ]);

  await assert.rejects(
    () =>
      detectFakeImage(Buffer.from([1, 2, 3]), {
        apiKey: 'bad_token',
        fetchImpl: mockFetch,
      }),
    (err) =>
      err instanceof FakeImageDetectionError &&
      err.code === 'HF_API_ERROR' &&
      err.statusCode === 401
  );
});
