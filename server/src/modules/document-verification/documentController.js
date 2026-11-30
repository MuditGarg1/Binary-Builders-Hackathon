const multer = require('multer');
const { extractTextFromImage, localRuleBasedParser } = require('./ocrService');
const { checkDocumentAuthenticity, extractDocumentFieldsWithLLM } = require('./huggingfaceService');
const { validateDocumentFormat, matchPersonalInformation } = require('./validationService');

// Multer in-memory storage so we don't pollute disk with temp synthetic uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/') || file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only images (JPEG, PNG) and PDF documents are allowed'));
    }
  }
});

/**
 * Controller: Handles Document Upload, OCR, Hugging Face validation, and field matching
 */
async function verifyDocumentController(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No document file uploaded. Please upload a PAN or Aadhaar card image.',
      });
    }

    // Extract user input from form body
    const {
      documentType = 'PAN', // PAN or AADHAAR
      fullName = '',
      dateOfBirth = '',
      documentNumber = '',
    } = req.body;

    const fileBuffer = req.file.buffer;

    // 1. Run Hugging Face Authenticity Check (Model: xRayon/convnext-ai-images-detector)
    const authenticityResult = await checkDocumentAuthenticity(fileBuffer);

    // 2. Perform OCR Text Extraction using Tesseract
    const ocrResult = await extractTextFromImage(fileBuffer);

    if (!ocrResult.success || !ocrResult.rawText.trim()) {
      return res.status(422).json({
        success: false,
        message: 'OCR could not read text from the uploaded document. Please upload a clearer image.',
        authenticity: authenticityResult,
        ocr: { confidence: 0, text: '' }
      });
    }

    // 3. Heuristic / Local Regex Extraction
    const localParsed = localRuleBasedParser(ocrResult.rawText);

    // 4. Hugging Face LLM Information Extraction
    const hfExtraction = await extractDocumentFieldsWithLLM(ocrResult.rawText, documentType);

    // Consolidate extracted values (Hugging Face preferred if available, fallback to local parser)
    const consolidatedExtracted = {
      documentType: hfExtraction.extracted?.documentType || localParsed.detectedType || documentType,
      documentNumber: hfExtraction.extracted?.documentNumber || localParsed.documentNumber,
      fullName: hfExtraction.extracted?.fullName || null,
      dateOfBirth: hfExtraction.extracted?.dateOfBirth || localParsed.dateOfBirth,
      rawOcrTextSnippet: ocrResult.rawText.substring(0, 300)
    };

    // 5. Validate document number format
    const formatCheck = validateDocumentFormat(documentType, consolidatedExtracted.documentNumber || documentNumber);

    // 6. Match user personal information with extracted document details
    const matchResult = matchPersonalInformation(
      { fullName, dateOfBirth, documentNumber, documentType },
      consolidatedExtracted
    );

    return res.status(200).json({
      success: true,
      data: {
        documentType,
        authenticity: authenticityResult,
        ocr: {
          confidence: ocrResult.confidence,
          textDetected: !!ocrResult.rawText
        },
        formatCheck,
        extractedFields: consolidatedExtracted,
        validation: matchResult,
        status: matchResult.isOverallValid ? 'VERIFIED' : 'REVIEW_REQUIRED'
      }
    });

  } catch (error) {
    console.error('Error in verifyDocumentController:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error while processing document verification',
      error: error.message
    });
  }
}

module.exports = {
  upload,
  verifyDocumentController
};
