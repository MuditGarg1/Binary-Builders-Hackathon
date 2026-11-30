const Tesseract = require('tesseract.js');
const fs = require('fs');

/**
 * Perform OCR on an image file buffer or file path
 * @param {Buffer|string} input - Image buffer or path to image file
 * @returns {Promise<{text: string, confidence: number}>}
 */
async function extractTextFromImage(input) {
  try {
    const { data: { text, confidence } } = await Tesseract.recognize(
      input,
      'eng',
      {
        logger: () => {} // quiet mode
      }
    );

    return {
      success: true,
      rawText: text || '',
      confidence: confidence || 0,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error('OCR Extraction Error:', error.message);
    return {
      success: false,
      rawText: '',
      confidence: 0,
      error: error.message
    };
  }
}

/**
 * Basic deterministic heuristic parsing as instant fallback / local parser
 * in case Hugging Face is unavailable or rate-limited.
 */
function localRuleBasedParser(rawText) {
  const cleanText = rawText.replace(/\r\n/g, '\n');
  const lines = cleanText.split('\n').map(l => l.trim()).filter(Boolean);

  // PAN Regex: 5 letters, 4 digits, 1 letter (e.g., ABCDE1234F)
  const panRegex = /\b([A-Z]{5}[0-9]{4}[A-Z])\b/i;
  const panMatch = cleanText.match(panRegex);

  // Aadhaar Regex: 12 digits, often formatted as 4-4-4 (e.g. 1234 5678 9012)
  const aadhaarRegex = /\b(\d{4}\s?\d{4}\s?\d{4})\b/;
  const aadhaarMatch = cleanText.match(aadhaarRegex);

  // DOB pattern (DD/MM/YYYY or DD-MM-YYYY)
  const dobRegex = /\b(\d{2}[\/\-]\d{2}[\/\-]\d{4})\b/;
  const dobMatch = cleanText.match(dobRegex);

  // Detect document type
  let detectedType = 'UNKNOWN';
  if (panMatch || /INCOME TAX DEPARTMENT|PERMANENT ACCOUNT NUMBER|GOVT OF INDIA/i.test(cleanText)) {
    detectedType = 'PAN';
  } else if (aadhaarMatch || /UNIQUE IDENTIFICATION AUTHORITY OF INDIA|AADHAAR|GOVERNMENT OF INDIA/i.test(cleanText)) {
    detectedType = 'AADHAAR';
  }

  return {
    detectedType,
    documentNumber: panMatch ? panMatch[1].toUpperCase() : (aadhaarMatch ? aadhaarMatch[1].replace(/\s+/g, '') : null),
    dateOfBirth: dobMatch ? dobMatch[1] : null,
    lines
  };
}

module.exports = {
  extractTextFromImage,
  localRuleBasedParser
};
