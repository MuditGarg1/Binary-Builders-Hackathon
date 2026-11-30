const MAX_FILE_BYTES = 5 * 1024 * 1024;
const IMAGE_MIME_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
const ADDRESS_PROOF_MIME_TYPES = [...IMAGE_MIME_TYPES, 'application/pdf'];

export const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
export const PIN_REGEX = /^[1-9][0-9]{5}$/;
export const MOBILE_REGEX = /^[6-9][0-9]{9}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function formatAadhaarInput(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 12);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function normalizeAadhaarDigits(raw) {
  return (raw || '').replace(/\D/g, '');
}

export function formatBytes(bytes) {
  if (!bytes && bytes !== 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function validateUploadedFile(file, allowPdf = false) {
  if (!file) return { valid: false, code: 'MISSING_FILE' };
  const allowed = allowPdf ? ADDRESS_PROOF_MIME_TYPES : IMAGE_MIME_TYPES;
  if (!allowed.includes(file.type)) {
    return { valid: false, code: 'UNSUPPORTED_FORMAT' };
  }
  if (file.size > MAX_FILE_BYTES) {
    return { valid: false, code: 'FILE_TOO_LARGE' };
  }
  return { valid: true, code: null };
}

function getAgeYears(dobStr) {
  if (!dobStr) return null;
  const dob = new Date(dobStr);
  if (Number.isNaN(dob.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age -= 1;
  }
  return age;
}

export function validateApplication(app) {
  const issues = [];
  const fieldErrors = {};

  const addIssue = (code, affectedField, fieldKey, section, severity = 'error') => {
    issues.push({ code, affectedField, fieldKey, section, severity });
    if (fieldKey && !fieldErrors[fieldKey]) {
      fieldErrors[fieldKey] = { code, affectedField };
    }
  };

  // 1. Personal Details
  if (!app.personal.fullName.trim()) {
    addIssue('MISSING_FIELD', 'Full Name', 'personal.fullName', 'personal');
  }
  if (!app.personal.guardianName.trim()) {
    addIssue('MISSING_FIELD', 'Father / Guardian Name', 'personal.guardianName', 'personal');
  }
  if (!app.personal.dob) {
    addIssue('MISSING_FIELD', 'Date of Birth', 'personal.dob', 'personal');
  } else {
    const age = getAgeYears(app.personal.dob);
    if (age !== null && age < 18 && app.account.accountType !== 'youth') {
      addIssue('UNDERAGE_APPLICANT', 'Date of Birth', 'personal.dob', 'personal', 'warning');
    }
  }
  if (!app.personal.gender) {
    addIssue('MISSING_FIELD', 'Gender', 'personal.gender', 'personal');
  }
  if (!app.personal.maritalStatus) {
    addIssue('MISSING_FIELD', 'Marital Status', 'personal.maritalStatus', 'personal');
  }
  if (!app.personal.email.trim()) {
    addIssue('MISSING_FIELD', 'Email Address', 'personal.email', 'personal');
  } else if (!EMAIL_REGEX.test(app.personal.email.trim())) {
    addIssue('INVALID_EMAIL', 'Email Address', 'personal.email', 'personal');
  }
  if (!app.personal.mobile.trim()) {
    addIssue('MISSING_FIELD', 'Mobile Number', 'personal.mobile', 'personal');
  } else if (!MOBILE_REGEX.test(app.personal.mobile.replace(/\D/g, ''))) {
    addIssue('INVALID_MOBILE', 'Mobile Number', 'personal.mobile', 'personal');
  }

  // 2. Identity & Address
  const cleanPan = app.identity.panNumber.trim().toUpperCase();
  if (!cleanPan) {
    addIssue('MISSING_FIELD', 'PAN Number', 'identity.panNumber', 'identityAddress');
  } else if (!PAN_REGEX.test(cleanPan)) {
    addIssue('INVALID_PAN_FORMAT', 'PAN Number', 'identity.panNumber', 'identityAddress');
  }

  const aadhaarDigits = normalizeAadhaarDigits(app.identity.aadhaarNumber);
  if (!aadhaarDigits) {
    addIssue('MISSING_FIELD', 'Aadhaar Number', 'identity.aadhaarNumber', 'identityAddress');
  } else if (aadhaarDigits.length !== 12) {
    addIssue('INVALID_AADHAAR_FORMAT', 'Aadhaar Number', 'identity.aadhaarNumber', 'identityAddress');
  }

  if (
    (app.identity.secondaryIdType === 'passport' ||
      app.identity.secondaryIdType === 'drivingLicence') &&
    app.identity.secondaryIdExpiry
  ) {
    const exp = new Date(app.identity.secondaryIdExpiry);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (!Number.isNaN(exp.getTime()) && exp < today) {
      addIssue(
        'DOCUMENT_EXPIRED',
        'Supporting Document Expiry Date',
        'identity.secondaryIdExpiry',
        'identityAddress'
      );
    }
  }

  if (!app.address.line1.trim()) {
    addIssue('MISSING_FIELD', 'Address Line 1', 'address.line1', 'identityAddress');
  }
  if (!app.address.city.trim()) {
    addIssue('MISSING_FIELD', 'City / Town', 'address.city', 'identityAddress');
  }
  if (!app.address.district.trim()) {
    addIssue('MISSING_FIELD', 'District', 'address.district', 'identityAddress');
  }
  if (!app.address.state) {
    addIssue('MISSING_FIELD', 'State / UT', 'address.state', 'identityAddress');
  }
  if (!app.address.pinCode.trim()) {
    addIssue('MISSING_FIELD', 'PIN Code', 'address.pinCode', 'identityAddress');
  } else if (!PIN_REGEX.test(app.address.pinCode.trim())) {
    addIssue('INVALID_PIN_FORMAT', 'PIN Code', 'address.pinCode', 'identityAddress');
  }

  if (!app.address.sameAsCurrent) {
    if (!app.address.permanentLine1.trim()) {
      addIssue('MISSING_FIELD', 'Permanent Address Line 1', 'address.permanentLine1', 'identityAddress');
    }
    if (!app.address.permanentCity.trim()) {
      addIssue('MISSING_FIELD', 'Permanent City', 'address.permanentCity', 'identityAddress');
    }
    if (!app.address.permanentState) {
      addIssue('MISSING_FIELD', 'Permanent State', 'address.permanentState', 'identityAddress');
    }
    if (!app.address.permanentPinCode.trim()) {
      addIssue('MISSING_FIELD', 'Permanent PIN Code', 'address.permanentPinCode', 'identityAddress');
    } else if (!PIN_REGEX.test(app.address.permanentPinCode.trim())) {
      addIssue('INVALID_PIN_FORMAT', 'Permanent PIN Code', 'address.permanentPinCode', 'identityAddress');
    }
  }

  // 3. Account & Nominee
  if (!app.account.preferredBranch.trim()) {
    addIssue('MISSING_FIELD', 'Preferred Branch / City', 'account.preferredBranch', 'accountNominee');
  }
  if (!app.account.occupation) {
    addIssue('MISSING_FIELD', 'Occupation Type', 'account.occupation', 'accountNominee');
  }
  if (!app.account.annualIncome) {
    addIssue('MISSING_FIELD', 'Annual Income Bracket', 'account.annualIncome', 'accountNominee');
  }
  if (!app.account.sourceOfFunds) {
    addIssue('MISSING_FIELD', 'Primary Source of Funds', 'account.sourceOfFunds', 'accountNominee');
  }

  if (app.nominee.enabled) {
    if (!app.nominee.name.trim()) {
      addIssue('MISSING_FIELD', 'Nominee Full Name', 'nominee.name', 'accountNominee');
    }
    if (!app.nominee.relation) {
      addIssue('MISSING_FIELD', 'Nominee Relationship', 'nominee.relation', 'accountNominee');
    }
    if (!app.nominee.dob) {
      addIssue('MISSING_FIELD', 'Nominee Date of Birth', 'nominee.dob', 'accountNominee');
    }
    if (!app.nominee.sameAddress && !app.nominee.address.trim()) {
      addIssue('MISSING_FIELD', 'Nominee Address', 'nominee.address', 'accountNominee');
    }
  }

  // 4. Document Images
  if (!app.documents.panCard) {
    addIssue('MISSING_PAN_IMAGE', 'PAN Card Image', 'documents.panCard', 'documents');
  }
  if (!app.documents.aadhaarFront) {
    addIssue('MISSING_AADHAAR_FRONT', 'Aadhaar Front Image', 'documents.aadhaarFront', 'documents');
  }
  if (!app.documents.aadhaarBack) {
    addIssue('MISSING_AADHAAR_BACK', 'Aadhaar Back Image', 'documents.aadhaarBack', 'documents');
  }
  if (!app.documents.applicantPhoto) {
    addIssue('MISSING_PHOTO', 'Applicant Photograph', 'documents.applicantPhoto', 'documents');
  }
  if (!app.documents.signature) {
    addIssue('MISSING_SIGNATURE', 'Applicant Signature', 'documents.signature', 'documents');
  }

  // 5. Consent
  if (!app.consent.taxResident || !app.consent.termsAccepted) {
    addIssue('CONSENT_REQUIRED', 'Declarations & Consent', 'consent', 'review');
  }

  return {
    issues,
    fieldErrors,
    errorCount: issues.filter((i) => i.severity === 'error').length,
    warningCount: issues.filter((i) => i.severity === 'warning').length,
    isReadyToSubmit: issues.filter((i) => i.severity === 'error').length === 0,
  };
}

export function translateIssue(t, issue) {
  if (!issue) return null;
  if (issue.code === 'MISSING_FIELD') {
    return t('validation.MISSING_FIELD', { field: issue.affectedField });
  }
  return t(`validation.${issue.code}`);
}

export function computeCompleteness(app) {
  const checks = [
    Boolean(app.personal.fullName.trim()),
    Boolean(app.personal.guardianName.trim()),
    Boolean(app.personal.dob),
    Boolean(app.personal.gender),
    Boolean(app.personal.email.trim()),
    Boolean(app.personal.mobile.trim()),
    PAN_REGEX.test(app.identity.panNumber.trim().toUpperCase()),
    normalizeAadhaarDigits(app.identity.aadhaarNumber).length === 12,
    Boolean(app.address.line1.trim() && app.address.city.trim() && app.address.state),
    PIN_REGEX.test(app.address.pinCode.trim()),
    Boolean(app.account.occupation && app.account.annualIncome && app.account.sourceOfFunds),
    Boolean(app.documents.panCard),
    Boolean(app.documents.aadhaarFront),
    Boolean(app.documents.aadhaarBack),
    Boolean(app.documents.applicantPhoto),
    Boolean(app.documents.signature),
  ];
  const done = checks.filter(Boolean).length;
  return Math.round((done / checks.length) * 100);
}
