const express = require('express');
const router = express.Router();
const { upload, verifyDocumentController } = require('./documentController');

/**
 * POST /api/documents/verify
 * Accepts multipart/form-data:
 * - file: document image (PAN or Aadhaar)
 * - documentType: 'PAN' or 'AADHAAR'
 * - fullName: string
 * - dateOfBirth: string (e.g. DD/MM/YYYY)
 * - documentNumber: string
 */
router.post('/verify', upload.single('file'), verifyDocumentController);

module.exports = router;
