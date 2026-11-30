export const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
export const PIN_REGEX = /^[1-9][0-9]{5}$/;
export const MOBILE_REGEX = /^[6-9][0-9]{9}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function formatAadhaarInput(raw) {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 12);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function normalizeAadhaarDigits(raw) {
  return String(raw || '').replace(/\D/g, '');
}

export function validateApplication(app = {}) {
  const issues = [];
  const fieldErrors = {};

  const addIssue = (code, affectedField, fieldKey, message) => {
    issues.push({ code, affectedField, fieldKey, severity: 'error', message });
    if (fieldKey && !fieldErrors[fieldKey]) {
      fieldErrors[fieldKey] = { code, affectedField, message };
    }
  };

  // 1. Personal Details
  const fullName = String(app.fullName || '').trim();
  if (!fullName) {
    addIssue('MISSING_FIELD', 'Full Name', 'fullName', 'Full name is required as per identity proof.');
  }

  const dob = String(app.dateOfBirth || '').trim();
  if (!dob) {
    addIssue('MISSING_FIELD', 'Date of Birth', 'dateOfBirth', 'Date of birth is required.');
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) {
    addIssue('INVALID_DOB_FORMAT', 'Date of Birth', 'dateOfBirth', 'Format must be YYYY-MM-DD.');
  }

  const mobile = String(app.mobile || '').replace(/\D/g, '');
  if (!mobile) {
    addIssue('MISSING_FIELD', 'Mobile Number', 'mobile', 'Mobile number is required for verification.');
  } else if (!MOBILE_REGEX.test(mobile)) {
    addIssue('INVALID_MOBILE', 'Mobile Number', 'mobile', 'Enter a valid 10-digit mobile number.');
  }

  const email = String(app.email || '').trim();
  if (!email) {
    addIssue('MISSING_FIELD', 'Email Address', 'email', 'Email address is required for communication.');
  } else if (!EMAIL_REGEX.test(email)) {
    addIssue('INVALID_EMAIL', 'Email Address', 'email', 'Enter a valid email format (e.g. name@example.com).');
  }

  // 2. PAN Number
  const pan = String(app.panNumber || '').trim().toUpperCase();
  if (!pan) {
    addIssue('MISSING_PAN', 'PAN Number', 'panNumber', 'PAN number is required for savings accounts.');
  } else if (!PAN_REGEX.test(pan)) {
    addIssue('INVALID_PAN_FORMAT', 'PAN Number', 'panNumber', 'PAN format must be 5 letters, 4 digits, 1 letter (e.g., ABCDE1234F).');
  }

  // 3. Aadhaar Number
  const aadhaar = normalizeAadhaarDigits(app.aadhaarNumber);
  if (!aadhaar) {
    addIssue('MISSING_AADHAAR', 'Aadhaar Number', 'aadhaarNumber', '12-digit Aadhaar number is required.');
  } else if (aadhaar.length !== 12) {
    addIssue('INVALID_AADHAAR_FORMAT', 'Aadhaar Number', 'aadhaarNumber', 'Aadhaar must contain exactly 12 digits.');
  }

  // 4. Address
  const address = app.address || {};
  if (!String(address.street || '').trim()) {
    addIssue('MISSING_FIELD', 'Street Address', 'address.street', 'Street/House address is required.');
  }
  if (!String(address.city || '').trim()) {
    addIssue('MISSING_FIELD', 'City', 'address.city', 'City is required.');
  }
  if (!String(address.state || '').trim()) {
    addIssue('MISSING_FIELD', 'State', 'address.state', 'State is required.');
  }
  const postalCode = String(address.postalCode || '').replace(/\D/g, '');
  if (!postalCode) {
    addIssue('MISSING_FIELD', 'PIN Code', 'address.postalCode', 'PIN code is required.');
  } else if (!PIN_REGEX.test(postalCode)) {
    addIssue('INVALID_PIN_FORMAT', 'PIN Code', 'address.postalCode', 'Enter a valid 6-digit PIN code.');
  }

  // 5. Documents
  const docs = app.documents || {};
  if (!docs.panCard || (!docs.panCard.dataUrl && !docs.panCard.fileName)) {
    addIssue('MISSING_PAN_IMAGE', 'PAN Card Document', 'documents.panCard', 'Please upload or generate a PAN card image.');
  }
  if (!docs.aadhaarCard || (!docs.aadhaarCard.dataUrl && !docs.aadhaarCard.fileName)) {
    addIssue('MISSING_AADHAAR_IMAGE', 'Aadhaar Card Document', 'documents.aadhaarCard', 'Please upload or generate an Aadhaar card image.');
  }

  return {
    issues,
    fieldErrors,
    errorCount: issues.length,
    isReadyToSubmit: issues.length === 0,
  };
}

export function computeCompleteness(app = {}) {
  const pan = String(app.panNumber || '').trim().toUpperCase();
  const aadhaar = normalizeAadhaarDigits(app.aadhaarNumber);
  const postal = String(app.address?.postalCode || '').replace(/\D/g, '');
  const docs = app.documents || {};

  const checks = [
    Boolean(String(app.fullName || '').trim()),
    Boolean(String(app.dateOfBirth || '').trim()),
    Boolean(String(app.mobile || '').replace(/\D/g, '').length === 10),
    EMAIL_REGEX.test(String(app.email || '').trim()),
    PAN_REGEX.test(pan),
    aadhaar.length === 12,
    Boolean(String(app.address?.street || '').trim()),
    Boolean(String(app.address?.city || '').trim() && String(app.address?.state || '').trim()),
    PIN_REGEX.test(postal),
    Boolean(docs.panCard && (docs.panCard.dataUrl || docs.panCard.fileName)),
    Boolean(docs.aadhaarCard && (docs.aadhaarCard.dataUrl || docs.aadhaarCard.fileName)),
  ];

  const done = checks.filter(Boolean).length;
  return Math.round((done / checks.length) * 100);
}
