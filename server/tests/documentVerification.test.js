const { validateDocumentFormat, matchPersonalInformation, cleanString } = require('../src/modules/document-verification/validationService');
const { localRuleBasedParser } = require('../src/modules/document-verification/ocrService');

describe('Document Verification & Personal Information Matcher Tests', () => {
  describe('Format Validation', () => {
    test('should validate correct PAN format', () => {
      const res = validateDocumentFormat('PAN', 'ABCDE1234F');
      expect(res.valid).toBe(true);
    });

    test('should flag invalid PAN format', () => {
      const res = validateDocumentFormat('PAN', '12345ABCDE');
      expect(res.valid).toBe(false);
    });

    test('should validate 12-digit Aadhaar format', () => {
      const res = validateDocumentFormat('AADHAAR', '1234 5678 9012');
      expect(res.valid).toBe(true);
    });
  });

  describe('Rule-Based Parsing from OCR Text', () => {
    test('should parse PAN card text correctly', () => {
      const sampleOcrText = `
        INCOME TAX DEPARTMENT
        GOVT. OF INDIA
        Permanent Account Number
        ABCDE1234F
        Name: PRINCE KUMAR
        Father's Name: SURESH KUMAR
        DOB: 15/08/1998
      `;
      const result = localRuleBasedParser(sampleOcrText);
      expect(result.detectedType).toBe('PAN');
      expect(result.documentNumber).toBe('ABCDE1234F');
      expect(result.dateOfBirth).toBe('15/08/1998');
    });

    test('should parse Aadhaar card text correctly', () => {
      const sampleOcrText = `
        Government of India
        Unique Identification Authority of India
        To,
        Prince Kumar
        DOB: 15-08-1998
        Male
        9876 5432 1098
      `;
      const result = localRuleBasedParser(sampleOcrText);
      expect(result.detectedType).toBe('AADHAAR');
      expect(result.documentNumber).toBe('987654321098');
    });
  });

  describe('Personal Information Matching Logic', () => {
    test('should match identical user information and document details', () => {
      const userInput = {
        fullName: 'Prince Kumar',
        dateOfBirth: '15/08/1998',
        documentNumber: 'ABCDE1234F',
        documentType: 'PAN'
      };

      const extractedData = {
        fullName: 'Prince Kumar',
        dateOfBirth: '15/08/1998',
        documentNumber: 'ABCDE1234F',
        documentType: 'PAN'
      };

      const result = matchPersonalInformation(userInput, extractedData);
      expect(result.isOverallValid).toBe(true);
      expect(result.discrepancies.length).toBe(0);
    });

    test('should tolerate name order differences (fuzzy match)', () => {
      const userInput = {
        fullName: 'Prince Kumar',
        dateOfBirth: '15/08/1998',
        documentNumber: 'ABCDE1234F',
      };

      const extractedData = {
        fullName: 'Kumar Prince',
        dateOfBirth: '15/08/1998',
        documentNumber: 'ABCDE1234F',
      };

      const result = matchPersonalInformation(userInput, extractedData);
      expect(result.isOverallValid).toBe(true);
    });

    test('should detect mismatch when document number or DOB is wrong', () => {
      const userInput = {
        fullName: 'Prince Kumar',
        dateOfBirth: '15/08/1998',
        documentNumber: 'ABCDE1234F',
      };

      const extractedData = {
        fullName: 'Prince Kumar',
        dateOfBirth: '10/01/1995', // Mismatch!
        documentNumber: 'ZZZZZ9999Z', // Mismatch!
      };

      const result = matchPersonalInformation(userInput, extractedData);
      expect(result.isOverallValid).toBe(false);
      expect(result.discrepancies.length).toBe(2);
    });
  });
});
