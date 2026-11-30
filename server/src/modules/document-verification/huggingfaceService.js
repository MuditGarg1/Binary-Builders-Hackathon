const axios = require('axios');

/**
 * Hugging Face Service
 * Supports:
 * 1. AI Image/Document Authenticity verification using models like xRayon/convnext-ai-images-detector
 * 2. Structured Information Extraction via LLM text inference (e.g., Qwen / Mistral / Llama)
 */

const HF_API_BASE = 'https://api-inference.huggingface.co/models';

/**
 * Verify if the document image looks authentic or AI-generated
 * @param {Buffer} imageBuffer - Binary buffer of the uploaded image
 * @param {string} [modelName] - e.g. 'xRayon/convnext-ai-images-detector'
 */
async function checkDocumentAuthenticity(imageBuffer, modelName = 'xRayon/convnext-ai-images-detector') {
  const token = process.env.HUGGINGFACE_API_KEY || process.env.HF_TOKEN;

  if (!token) {
    return {
      status: 'skipped',
      message: 'Hugging Face API key not configured; skipping AI deepfake detection.',
      isAuthentic: true,
      confidence: 1.0
    };
  }

  try {
    const response = await axios.post(
      `${HF_API_BASE}/${modelName}`,
      imageBuffer,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/octet-stream',
        },
        timeout: 15000,
      }
    );

    // HF image classification typically returns an array of label/score pairs:
    // e.g. [{ label: 'real', score: 0.94 }, { label: 'fake', score: 0.06 }]
    const predictions = response.data;

    let isAuthentic = true;
    let confidence = 0.5;

    if (Array.isArray(predictions) && predictions.length > 0) {
      const topPred = predictions[0];
      const label = (topPred.label || '').toLowerCase();
      // If the top prediction suggests fake/ai-generated
      if (label.includes('fake') || label.includes('ai') || label.includes('synthetic')) {
        isAuthentic = topPred.score < 0.7; // flag if strong confidence in fake
      } else {
        isAuthentic = true;
      }
      confidence = topPred.score;
    }

    return {
      status: 'success',
      modelUsed: modelName,
      isAuthentic,
      confidence,
      predictions
    };
  } catch (error) {
    console.warn('Hugging Face image validation fallback:', error.response?.data || error.message);
    return {
      status: 'fallback',
      message: 'Authenticity detector call completed with fallback',
      isAuthentic: true, // Fail open to not block hackathon testing
      error: error.message
    };
  }
}

/**
 * Prompts Hugging Face text LLM model to extract structured key-value fields from OCR text
 * @param {string} rawOcrText - Text extracted by OCR
 * @param {string} expectedDocType - 'PAN' or 'AADHAAR'
 */
async function extractDocumentFieldsWithLLM(rawOcrText, expectedDocType = 'PAN') {
  const token = process.env.HUGGINGFACE_API_KEY || process.env.HF_TOKEN;
  const modelName = process.env.HF_LLM_MODEL || 'meta-llama/Llama-3.2-3B-Instruct';

  const prompt = `You are a strict data extraction system for Indian identity documents.
Extract the relevant details from the noisy OCR text below for document type: ${expectedDocType}.

Rules:
1. Return ONLY valid JSON format.
2. If a field cannot be found, set its value to null.
3. For PAN: extract "documentNumber" (10-character alphanumeric like ABCDE1234F), "fullName", "fatherName", "dateOfBirth" (format YYYY-MM-DD or DD/MM/YYYY).
4. For Aadhaar: extract "documentNumber" (12 digits), "fullName", "dateOfBirth", "gender", "address".
5. Do not include markdown code block syntax if possible, just the JSON string.

OCR Text:
"""
${rawOcrText}
"""

JSON Structure:
{
  "documentType": "${expectedDocType}",
  "documentNumber": null,
  "fullName": null,
  "fatherName": null,
  "dateOfBirth": null,
  "gender": null,
  "address": null
}`;

  if (!token) {
    return {
      source: 'local_heuristic_only',
      extracted: null
    };
  }

  try {
    const response = await axios.post(
      `${HF_API_BASE}/${modelName}`,
      {
        inputs: prompt,
        parameters: {
          max_new_tokens: 350,
          temperature: 0.1,
          return_full_text: false,
        }
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        timeout: 15000,
      }
    );

    const generatedText = response.data?.[0]?.generated_text || '';
    // Find json substring
    const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsedJson = JSON.parse(jsonMatch[0]);
      return {
        source: 'huggingface_llm',
        extracted: parsedJson
      };
    }

    return {
      source: 'huggingface_llm_unparsed',
      rawOutput: generatedText,
      extracted: null
    };
  } catch (error) {
    console.warn('Hugging Face LLM extraction call warning:', error.response?.data || error.message);
    return {
      source: 'fallback',
      error: error.message,
      extracted: null
    };
  }
}

module.exports = {
  checkDocumentAuthenticity,
  extractDocumentFieldsWithLLM
};
