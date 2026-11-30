const stringSimilarity = require('string-similarity');

/**
 * Normalizes strings by lowercasing, removing special characters, and extra spaces
 */
function cleanString(str) {
  if (!str || typeof str !== 'string') return '';
  return str.toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
}

/**
 * Normalizes date representations into standard DD/MM/YYYY or comparable components
 */
function normalizeDate(dateStr) {
  if (!dateStr) return null;
  const cleaned = dateStr.trim().replace(/[-.]/g, '/');
  // Formats: DD/MM/YYYY or YYYY/MM/DD
  const parts = cleaned.split('/');
  if (parts.length === 3) {
    if (parts[0].length === 4) {
      // YYYY/MM/DD -> DD/MM/YYYY
      return `${parts[2].padStart(2, '0')}/${parts[1].padStart(2, '0')}/${parts[0]}`;
    }
    return `${parts[0].padStart(2, '0')}/${parts[1].padStart(2, '0')}/${parts[2]}`;
  }
  return cleaned;
}

/**
 * Validates document number format
 */
function validateDocumentFormat(docType, docNumber) {
  if (!docNumber) return { valid: false, message: 'Document number missing' };
  
  const cleanNumber = docNumber.replace(/\s+/g, '').toUpperCase();

  if (docType === 'PAN') {
    // 5 letters, 4 numbers, 1 letter
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
    const isValid = panRegex.test(cleanNumber);
    return {
      valid: isValid,
      cleanedNumber: cleanNumber,
      message: isValid ? 'Valid PAN format' : 'Invalid PAN format. Must be 5 letters, 4 digits, 1 letter.'
    };
  }

  if (docType === 'AADHAAR') {
    // 12 digits
    const aadhaarRegex = /^[0-9]{12}$/;
    const isValid = aadhaarRegex.test(cleanNumber);
    return {
      valid: isValid,
      cleanedNumber: cleanNumber,
      message: isValid ? 'Valid Aadhaar format' : 'Invalid Aadhaar format. Must be 12 digits.'
    };
  }

  return { valid: true, cleanedNumber: cleanNumber, message: 'Format check not enforced for this type' };
}

/**
 * Matches user's submitted personal information against extracted document data
 * @param {Object} userInput - { fullName, dateOfBirth, documentNumber, documentType }
 * @param {Object} extractedData - Extracted from OCR / LLM { fullName, dateOfBirth, documentNumber, documentType }
 */
function matchPersonalInformation(userInput, extractedData) {
  const discrepancies = [];
  const matches = [];

  // 1. Match Document Number
  const userDocNum = (userInput.documentNumber || '').replace(/\s+/g, '').toUpperCase();
  const extDocNum = (extractedData.documentNumber || '').replace(/\s+/g, '').toUpperCase();

  let docNumberMatch = false;
  if (userDocNum && extDocNum) {
    docNumberMatch = userDocNum === extDocNum;
    if (docNumberMatch) {
      matches.push({ field: 'documentNumber', message: 'Document number verified matching' });
    } else {
      discrepancies.push({
        field: 'documentNumber',
        expected: userDocNum,
        foundInDocument: extDocNum,
        message: 'Document number does not match submitted value'
      });
    }
  } else if (!extDocNum) {
    discrepancies.push({
      field: 'documentNumber',
      expected: userDocNum,
      foundInDocument: null,
      message: 'Could not clearly detect document number on the uploaded page'
    });
  }

  // 2. Match Name (using fuzzy string similarity to tolerate OCR noise or name ordering)
  const userCleanName = cleanString(userInput.fullName);
  const extCleanName = cleanString(extractedData.fullName);

  let nameScore = 0;
  if (userCleanName && extCleanName) {
    nameScore = stringSimilarity.compareTwoStrings(userCleanName, extCleanName);
    
    // Also check token set overlap (e.g., "Prince Kumar" vs "Kumar Prince")
    const userWords = userCleanName.split(' ');
    const extWords = extCleanName.split(' ');
    const commonWords = userWords.filter(w => extWords.includes(w));
    const tokenMatchRatio = commonWords.length / Math.max(userWords.length, 1);

    const isNameMatch = nameScore >= 0.70 || tokenMatchRatio >= 0.80;

    if (isNameMatch) {
      matches.push({ field: 'fullName', score: Math.max(nameScore, tokenMatchRatio), message: 'Name matches closely' });
    } else {
      discrepancies.push({
        field: 'fullName',
        expected: userInput.fullName,
        foundInDocument: extractedData.fullName,
        similarity: nameScore,
        message: 'Name on document does not match application details'
      });
    }
  } else if (!extCleanName) {
    discrepancies.push({
      field: 'fullName',
      expected: userInput.fullName,
      foundInDocument: null,
      message: 'Name could not be detected from document'
    });
  }

  // 3. Match Date of Birth
  const userDOB = normalizeDate(userInput.dateOfBirth);
  const extDOB = normalizeDate(extractedData.dateOfBirth);

  if (userDOB && extDOB) {
    if (userDOB === extDOB) {
      matches.push({ field: 'dateOfBirth', message: 'Date of birth matches' });
    } else {
      discrepancies.push({
        field: 'dateOfBirth',
        expected: userInput.dateOfBirth,
        foundInDocument: extractedData.dateOfBirth,
        message: 'Date of birth does not match'
      });
    }
  }

  const isOverallValid = discrepancies.length === 0;

  return {
    isOverallValid,
    confidenceScore: discrepancies.length === 0 ? 0.95 : (matches.length > 0 ? 0.50 : 0.10),
    matches,
    discrepancies
  };
}

module.exports = {
  cleanString,
  normalizeDate,
  validateDocumentFormat,
  matchPersonalInformation
};
