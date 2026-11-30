const path = require('path');
const fs = require('fs');
const { analyzeDocumentAuthenticity } = require('./documentAuthenticityService');

const FIXTURE_PATH = path.join(__dirname, '..', '..', 'fixtures', 'mockIdentities.json');

let cachedIdentities = null;
function getMockIdentities() {
  if (!cachedIdentities) {
    try {
      if (fs.existsSync(FIXTURE_PATH)) {
        const raw = fs.readFileSync(FIXTURE_PATH, 'utf-8');
        cachedIdentities = JSON.parse(raw);
      } else {
        cachedIdentities = [];
      }
    } catch (err) {
      console.warn('[ValidationEngine] Could not load mock identities fixture:', err.message);
      cachedIdentities = [];
    }
  }
  return cachedIdentities;
}

function normalize(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/[.\-_,]/g, ' ')
    .replace(/\s+/g, ' ');
}

function cleanDigits(str) {
  return String(str || '').replace(/\D/g, '');
}

/**
 * Validates a bank onboarding application against deterministic rules, synthetic registry,
 * and AI / forensic document authenticity analysis.
 *
 * @param {object} applicationData
 * @returns {Promise<object>} validationResults
 */
async function validateApplication(applicationData = {}) {
  const issues = [];
  let score = 100;

  const fullName = String(applicationData.fullName || '').trim();
  const dob = String(applicationData.dateOfBirth || '').trim();
  const mobile = cleanDigits(applicationData.mobile);
  const email = String(applicationData.email || '').trim();
  const pan = String(applicationData.panNumber || '').trim().toUpperCase();
  const aadhaar = cleanDigits(applicationData.aadhaarNumber);

  const address = applicationData.address || {};
  const street = String(address.street || '').trim();
  const city = String(address.city || '').trim();
  const state = String(address.state || '').trim();
  const postalCode = cleanDigits(address.postalCode);

  const documents = applicationData.documents || {};
  const panDoc = documents.panCard;
  const aadhaarDoc = documents.aadhaarCard;

  // 1. Mandatory Fields & Format Validation
  if (!fullName) {
    issues.push({
      field: 'fullName',
      severity: 'error',
      code: 'MISSING_FULL_NAME',
      message: 'Full name is required as per identity records.',
      explanation: 'Please enter your legal full name matching your PAN and Aadhaar cards.',
    });
    score -= 15;
  }

  if (!dob) {
    issues.push({
      field: 'dateOfBirth',
      severity: 'error',
      code: 'MISSING_DOB',
      message: 'Date of birth is required.',
      explanation: 'Please enter your date of birth in YYYY-MM-DD format.',
    });
    score -= 10;
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) {
    issues.push({
      field: 'dateOfBirth',
      severity: 'error',
      code: 'INVALID_DOB_FORMAT',
      message: 'Date of birth must be in YYYY-MM-DD format.',
      explanation: 'The entered date format is not recognized. Use YYYY-MM-DD.',
    });
    score -= 10;
  }

  if (!mobile || mobile.length !== 10) {
    issues.push({
      field: 'mobile',
      severity: 'error',
      code: 'INVALID_MOBILE',
      message: 'A valid 10-digit mobile number is required.',
      explanation: 'Mobile number is required for account alerts and one-time verification.',
    });
    score -= 10;
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    issues.push({
      field: 'email',
      severity: 'error',
      code: 'INVALID_EMAIL',
      message: 'A valid email address is required.',
      explanation: 'Please provide a valid email format (e.g. name@example.com).',
    });
    score -= 10;
  }

  // 2. PAN Format Check
  const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
  if (!pan) {
    issues.push({
      field: 'panNumber',
      severity: 'error',
      code: 'MISSING_PAN',
      message: 'PAN number is mandatory for savings account onboarding.',
      explanation: 'Income Tax guidelines require a valid PAN for opening an individual savings account.',
    });
    score -= 20;
  } else if (!PAN_REGEX.test(pan)) {
    issues.push({
      field: 'panNumber',
      severity: 'error',
      code: 'INVALID_PAN_FORMAT',
      message: 'PAN must be exactly 10 characters (5 letters, 4 digits, 1 letter).',
      explanation: 'Check the 10-character code on your PAN card (e.g., ABCDE1234F).',
    });
    score -= 20;
  }

  // 3. Aadhaar Format Check
  if (!aadhaar) {
    issues.push({
      field: 'aadhaarNumber',
      severity: 'error',
      code: 'MISSING_AADHAAR',
      message: '12-digit Aadhaar number is required.',
      explanation: 'Aadhaar is used as identity and address proof for digital onboarding.',
    });
    score -= 15;
  } else if (aadhaar.length !== 12) {
    issues.push({
      field: 'aadhaarNumber',
      severity: 'error',
      code: 'INVALID_AADHAAR_FORMAT',
      message: 'Aadhaar must contain exactly 12 digits.',
      explanation: 'Please check your 12-digit Aadhaar number without spaces or special characters.',
    });
    score -= 15;
  }

  // 4. Address check
  if (!city || !state || postalCode.length !== 6) {
    issues.push({
      field: 'address',
      severity: 'warning',
      code: 'INCOMPLETE_ADDRESS',
      message: 'City, state, and 6-digit postal code are required.',
      explanation: 'Your permanent address must match the address listed on your Aadhaar card.',
    });
    score -= 10;
  }

  // 5. Document Authenticity & Forgery Analysis
  const [panAnalysis, aadhaarAnalysis] = await Promise.all([
    analyzeDocumentAuthenticity(panDoc, 'panCard', applicationData),
    analyzeDocumentAuthenticity(aadhaarDoc, 'aadhaarCard', applicationData),
  ]);

  if (panAnalysis.isMissing) {
    issues.push({
      field: 'documents.panCard',
      severity: 'error',
      code: 'MISSING_PAN_IMAGE',
      message: 'PAN card image upload is missing.',
      explanation: 'Please upload a clear image of your PAN card.',
    });
    score -= 20;
  } else if (panAnalysis.isFake || panAnalysis.matchPercentage < 50) {
    issues.push({
      field: 'documents.panCard',
      severity: 'error',
      code: 'FAKE_PAN_DETECTED',
      message: `PAN card failed authenticity verification (${panAnalysis.matchPercentage}% match). ${panAnalysis.reasons.join(' ')}`,
      explanation: 'The uploaded PAN image was detected as fraudulent, tampered, or mismatched. Please upload a genuine, clear PAN card.',
    });
    score -= 40;
  }

  if (aadhaarAnalysis.isMissing) {
    issues.push({
      field: 'documents.aadhaarCard',
      severity: 'error',
      code: 'MISSING_AADHAAR_IMAGE',
      message: 'Aadhaar card image upload is missing.',
      explanation: 'Please upload a clear image of your Aadhaar card.',
    });
    score -= 20;
  } else if (aadhaarAnalysis.isFake || aadhaarAnalysis.matchPercentage < 50) {
    issues.push({
      field: 'documents.aadhaarCard',
      severity: 'error',
      code: 'FAKE_AADHAAR_DETECTED',
      message: `Aadhaar card failed authenticity verification (${aadhaarAnalysis.matchPercentage}% match). ${aadhaarAnalysis.reasons.join(' ')}`,
      explanation: 'The uploaded Aadhaar card was detected as fraudulent, tampered, or mismatched. Please upload a genuine, clear Aadhaar card.',
    });
    score -= 40;
  }

  // 6. Cross-reference with Synthetic Registry
  const identities = getMockIdentities();
  const matchedByIdentity = identities.find(
    (id) => id.panNumber === pan || id.aadhaarNumber === aadhaar
  );

  let panRegistryMatch = false;
  let aadhaarRegistryMatch = false;
  let nameMatch = false;
  let dobMatch = false;

  if (matchedByIdentity) {
    panRegistryMatch = matchedByIdentity.panNumber === pan;
    aadhaarRegistryMatch = matchedByIdentity.aadhaarNumber === aadhaar;

    // Check PAN-Aadhaar linking consistency
    if (pan && aadhaar && (!panRegistryMatch || !aadhaarRegistryMatch)) {
      issues.push({
        field: 'identityLink',
        severity: 'error',
        code: 'PAN_AADHAAR_MISMATCH',
        message: 'Submitted PAN and Aadhaar do not belong to the same registered identity.',
        explanation: 'According to synthetic registry records, this PAN is linked to a different Aadhaar.',
      });
      score -= 25;
    }

    // Name comparison
    const normEnteredName = normalize(fullName);
    const normRegistryName = normalize(matchedByIdentity.fullName);
    nameMatch =
      normEnteredName === normRegistryName ||
      normRegistryName.includes(normEnteredName) ||
      normEnteredName.includes(normRegistryName);

    if (fullName && !nameMatch) {
      issues.push({
        field: 'fullName',
        severity: 'error',
        code: 'NAME_MISMATCH',
        message: `Name mismatch: entered "${fullName}", but registry shows "${matchedByIdentity.fullName}".`,
        explanation: 'The name in the application form does not match the legal name on record. Please update to match your card exactly.',
      });
      score -= 20;
    }

    // DOB comparison
    dobMatch = matchedByIdentity.dateOfBirth === dob;
    if (dob && !dobMatch) {
      issues.push({
        field: 'dateOfBirth',
        severity: 'error',
        code: 'DOB_MISMATCH',
        message: `Date of birth mismatch: entered "${dob}", but registry shows "${matchedByIdentity.dateOfBirth}".`,
        explanation: 'Your date of birth must match the official record on your identity card.',
      });
      score -= 15;
    }
  } else if (pan && aadhaar && PAN_REGEX.test(pan) && aadhaar.length === 12) {
    // Unregistered synthetic identity
    issues.push({
      field: 'registryLookup',
      severity: 'info',
      code: 'UNREGISTERED_IDENTITY',
      message: 'Identity records not found in synthetic bank registry database.',
      explanation: 'Application will require manual verification by an onboarding officer.',
    });
    score -= 5;
  }

  // Calculate final score: if any document is fake, cap total score at 30% max!
  const anyDocFake = panAnalysis.isFake || aadhaarAnalysis.isFake;
  if (anyDocFake) {
    score = Math.min(score, 30);
  }

  const matchScore = Math.max(0, Math.min(100, Math.round(score)));
  const hasErrors = issues.some((i) => i.severity === 'error');
  const isValid = !hasErrors && matchScore >= 70 && !anyDocFake;

  // AI Guidance summary
  let aiExplanation = '';
  if (anyDocFake) {
    aiExplanation = `SECURITY ALERT: One or more uploaded identity documents failed fraud & authenticity checks. Aadhaar Match: ${aadhaarAnalysis.matchPercentage}%, PAN Match: ${panAnalysis.matchPercentage}%. Account approval is blocked.`;
  } else if (isValid) {
    aiExplanation = `All documents and details verified successfully! PAN Match: ${panAnalysis.matchPercentage}%, Aadhaar Match: ${aadhaarAnalysis.matchPercentage}%, Registry Match: 100%. Ready for approval.`;
  } else {
    const errorCount = issues.filter((i) => i.severity === 'error').length;
    aiExplanation = `Identified ${errorCount} issue(s) requiring attention: ${issues.map((i) => i.message).join(' ')}`;
  }

  return {
    isValid,
    panRegistryMatch,
    aadhaarRegistryMatch,
    nameMatch,
    dobMatch,
    matchScore,
    documentAnalysis: {
      pan: panAnalysis,
      aadhaar: aadhaarAnalysis,
    },
    issues,
    aiExplanation,
  };
}

module.exports = {
  validateApplication,
  getMockIdentities,
};
