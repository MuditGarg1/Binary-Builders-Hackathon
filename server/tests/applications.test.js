const request = require('supertest');
const app = require('../src/app');

describe('Applications & Verification API', () => {
  const validSyntheticApplicant = {
    fullName: 'Amit Kumar Sharma',
    dateOfBirth: '1975-01-01',
    mobile: '9876543210',
    email: 'amit.sharma@example.test',
    panNumber: 'ABCDE1001A',
    aadhaarNumber: '000000000001',
    address: {
      street: '101, Demo Colony',
      city: 'Kurukshetra',
      state: 'Haryana',
      postalCode: '136118',
    },
    documents: {
      panCard: {
        fileName: 'synthetic-pan.svg',
        dataUrl: 'data:image/svg+xml;utf-8,<svg>PAN</svg>',
      },
      aadhaarCard: {
        fileName: 'synthetic-aadhaar.svg',
        dataUrl: 'data:image/svg+xml;utf-8,<svg>AADHAAR</svg>',
      },
    },
  };

  it('GET /api/applications/identities should return synthetic identities list', async () => {
    const res = await request(app).get('/api/applications/identities');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.identities.length).toBeGreaterThan(0);
    expect(res.body.identities[0]).toHaveProperty('panNumber');
    expect(res.body.identities[0]).toHaveProperty('aadhaarNumber');
  });

  it('POST /api/applications/verify with valid data should return isValid: true and high score', async () => {
    const res = await request(app)
      .post('/api/applications/verify')
      .send(validSyntheticApplicant);

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.validationResults.isValid).toBe(true);
    expect(res.body.validationResults.panRegistryMatch).toBe(true);
    expect(res.body.validationResults.aadhaarRegistryMatch).toBe(true);
    expect(res.body.validationResults.matchScore).toBeGreaterThanOrEqual(80);
  });

  it('POST /api/applications/verify with invalid PAN format should return format error', async () => {
    const invalidApp = {
      ...validSyntheticApplicant,
      panNumber: 'INVALID_PAN',
    };
    const res = await request(app)
      .post('/api/applications/verify')
      .send(invalidApp);

    expect(res.status).toBe(200);
    expect(res.body.validationResults.isValid).toBe(false);
    const panIssue = res.body.validationResults.issues.find(
      (i) => i.code === 'INVALID_PAN_FORMAT'
    );
    expect(panIssue).toBeDefined();
  });

  it('POST /api/applications/verify with mismatched name should flag NAME_MISMATCH', async () => {
    const mismatchApp = {
      ...validSyntheticApplicant,
      fullName: 'Vikramaditya Rathore',
    };
    const res = await request(app)
      .post('/api/applications/verify')
      .send(mismatchApp);

    expect(res.status).toBe(200);
    expect(res.body.validationResults.isValid).toBe(false);
    const nameIssue = res.body.validationResults.issues.find(
      (i) => i.code === 'NAME_MISMATCH'
    );
    expect(nameIssue).toBeDefined();
  });

  it('POST /api/applications/submit should create application and return 201', async () => {
    const res = await request(app)
      .post('/api/applications/submit')
      .send(validSyntheticApplicant);

    expect(res.status).toBe(201);
    expect(res.body.status).toBe('ok');
    expect(res.body.application).toBeDefined();
    expect(res.body.application.applicationId).toMatch(/^NB-SB-2026-\d{4}$/);
    expect(res.body.application.status).toBe('UNDER_REVIEW');
  });

  it('POST /api/applications/verify with fake/tampered Aadhaar should flag FAKE_AADHAAR_DETECTED and reduce score', async () => {
    const fakeAadhaarApp = {
      ...validSyntheticApplicant,
      documents: {
        ...validSyntheticApplicant.documents,
        aadhaarCard: {
          fileName: 'fake_tampered_aadhaar.png',
          dataUrl: 'data:image/svg+xml;utf-8,<svg>FAKE_COUNTERFEIT_SAMPLE</svg>',
          extractedNumber: '999988887777', // mismatched number
        },
      },
    };
    const res = await request(app)
      .post('/api/applications/verify')
      .send(fakeAadhaarApp);

    expect(res.status).toBe(200);
    expect(res.body.validationResults.isValid).toBe(false);
    expect(res.body.validationResults.matchScore).toBeLessThan(40);
    const fakeIssue = res.body.validationResults.issues.find(
      (i) => i.code === 'FAKE_AADHAAR_DETECTED'
    );
    expect(fakeIssue).toBeDefined();
    expect(res.body.validationResults.documentAnalysis.aadhaar.isFake).toBe(true);
  });

  it('GET /api/applications and PATCH /api/applications/:id/decision should work', async () => {
    // 1. Submit
    const submitRes = await request(app)
      .post('/api/applications/submit')
      .send(validSyntheticApplicant);

    const appId = submitRes.body.application.applicationId;

    // 2. Fetch list
    const listRes = await request(app).get('/api/applications');
    expect(listRes.status).toBe(200);
    expect(listRes.body.applications.some((a) => a.applicationId === appId)).toBe(true);

    // 3. Employee Decision: APPROVE
    const patchRes = await request(app)
      .patch(`/api/applications/${appId}/decision`)
      .send({
        decision: 'APPROVED',
        notes: 'Documents verified and matched registry.',
        reviewedBy: 'Senior Branch Manager',
      });

    expect(patchRes.status).toBe(200);
    expect(patchRes.body.application.status).toBe('APPROVED');
    expect(patchRes.body.application.employeeNotes).toBe('Documents verified and matched registry.');
  });
});
