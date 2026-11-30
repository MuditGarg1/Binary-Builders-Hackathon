# System Design — AI-Powered Bank Account Onboarding Assistant

**Team:** Binary Builders  
**Status:** Proposed design; update to reflect actual implementation and tests.

## 1. Design goals

Build a focused, testable savings account onboarding journey with synthetic data, meaningful live AI, deterministic validation, multilingual feedback and employee-controlled decisions. Prefer a working vertical slice over broad unfinished functionality.

## 2. User journey

```mermaid
flowchart TD
    A[Customer signs in] --> B[Choose preferred language]
    B --> C[Enter personal and PAN details]
    C --> D[Upload synthetic documents]
    D --> E[OCR and AI extraction]
    E --> F[Backend validation]
    F --> G{Correctable issues?}
    G -->|Yes| H[Display multilingual correction guidance]
    H --> C
    G -->|No| I[Submit for employee review]
    F -->|Uncertain extraction| I
    I --> J{Employee decision}
    J -->|Request correction| H
    J -->|Approve or reject| K[Update status and review history]
```

Missing mandatory inputs block normal submission; uncertain extraction may be routed to manual review. No AI output approves an account.

## 3. Architecture

```mermaid
flowchart LR
    C[React customer portal] --> API[Express REST API]
    E[React employee dashboard] --> API
    API --> AUTH[JWT and role/ownership checks]
    API --> DB[(MongoDB)]
    API --> FS[Private synthetic upload storage]
    API --> OCR[OCR adapter]
    OCR --> AI[LLM extraction adapter]
    AI --> V[Schema and deterministic validation]
    V --> API
    API --> L[LLM explanation adapter]
    L --> API
```

| Layer | Proposed technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express |
| Data | MongoDB, Mongoose |
| Identity | JWT, password hashing, role and ownership checks |
| Uploads | Multer, private local storage for demo |
| OCR | Tesseract.js or configured OCR service |
| AI | Configurable server-side LLM API |
| Language | i18next, react-i18next |
| Testing | Jest, Supertest and manual checks |

Provider choices and dependency versions remain to be confirmed.

## 4. Proposed data model

| Collection | Main fields |
|---|---|
| User | id, name, email, passwordHash, role, preferredLanguage, timestamps |
| Application | id, customerId, personalDetails, panDetails, address, status, validationIssues, revision, timestamps |
| Document | id, applicationId, type, privateStorageKey, mimeType, size, processingStatus, extractedFields, extractionWarnings, timestamps |
| Review | id, applicationId, employeeId, decision, notes, applicationRevision, createdAt |

Roles: CUSTOMER and EMPLOYEE. Document types: PAN, IDENTITY_PROOF, ADDRESS_PROOF (prototype configuration). All records are synthetic. Do not return password hashes or private storage paths in API responses.

## 5. Status transitions

| From | To | Actor / condition |
|---|---|---|
| DRAFT / INCOMPLETE | INCOMPLETE | Backend detects missing or correctable mandatory issues |
| DRAFT / INCOMPLETE / CORRECTION_REQUIRED | SUBMITTED | Owner submits after required checks; uncertain extraction explicitly flagged for review |
| SUBMITTED | UNDER_REVIEW | Employee starts review |
| UNDER_REVIEW | CORRECTION_REQUIRED | Employee requests corrections |
| UNDER_REVIEW | APPROVED / REJECTED | Authorised employee records decision |

Editing submitted applications requires a correction request. Revalidate after edits or document replacement; invalidate stale extraction results. Approval is simulated and does not create a bank account. Enforce transitions on the server.

## 6. Proposed REST API

| Method | Endpoint | Access / purpose |
|---|---|---|
| GET | /api/health | Health check |
| POST | /api/auth/register | Public; customer registration only |
| POST | /api/auth/login | Public; authenticate |
| POST | /api/applications | Customer; create draft |
| GET | /api/applications | Customer; own applications |
| GET | /api/applications/:id | Owner or authorised employee |
| PATCH | /api/applications/:id | Owner; editable application details |
| POST | /api/applications/:id/documents | Owner; upload or replace document |
| GET | /api/applications/:id/documents/:documentId | Owner or authorised employee; protected retrieval |
| POST | /api/applications/:id/validate | Owner; run checks and extraction as needed |
| POST | /api/applications/:id/submit | Owner; submit for review |
| GET | /api/employee/applications | Employee; review queue |
| POST | /api/employee/applications/:id/review | Employee; start review, request correction or decide |

Validate request schemas, ownership, role and status on every protected endpoint. Use consistent error responses with stable codes and safe messages. Endpoint names are proposed, not implemented claims.

## 7. Document and AI pipeline

1. Validate file size, supported type and content; store privately with generated filename.
2. Extract text using OCR. For the initial demo, prefer PNG/JPEG; PDF support requires a verified conversion or OCR path.
3. Send only synthetic extracted text to the server-side LLM adapter. Treat document text as untrusted data, not instructions.
4. Require structured JSON fields such as documentType, name, pan, dateOfBirth, address and expiryDate. Unknown fields must be null; reject invalid schema output.
5. Run deterministic checks on application and extracted fields.
6. Generate explanations from confirmed issue codes using the LLM in the selected language. Preserve underlying values and status; use predefined fallback messages.
7. Present extraction uncertainty and discrepancies to the employee. Never infer authenticity or eligibility from AI output.

### Validation rules

| Code | Rule |
|---|---|
| MISSING_FIELD | Required personal field absent |
| MISSING_PAN | Required PAN document absent |
| MISSING_IDENTITY_PROOF / MISSING_ADDRESS_PROOF | Configured required proof absent |
| INVALID_PAN_FORMAT | Configured format check fails; not government verification |
| NAME_MISMATCH / PAN_MISMATCH / DOB_MISMATCH / ADDRESS_MISMATCH | Relevant known fields differ after documented normalisation |
| DOCUMENT_EXPIRED | Known expiry date is past and applicable to the document type |
| UNREADABLE_DOCUMENT | OCR fails or produces unusable text |
| MANUAL_REVIEW_REQUIRED | Extraction is uncertain, unavailable or malformed |

Issue fields: code, severity, affectedField, recommendedAction and explanation. Do not treat missing extracted values as matches. Normalise dates and whitespace consistently; ambiguous name/address differences require review.

## 8. Frontend and multilingual design

Customer screens: registration/login, dashboard, application form, document checklist/upload, correction feedback and status. Employee screens: review queue, application details, extracted fields, issue list and decision form.

### Multilingual support

- English and Hindi locale JSON files for labels, instructions, statuses and common errors.
- Language selector with persisted preference; update the HTML lang attribute.
- Preserve form state when switching languages.
- LLM-generated explanations use the selected language; predefined translations provide fallback.
- Keep issue codes and application status independent of translation. Multilingual OCR is outside MVP scope.

## 9. Failure handling and security

| Failure | Response |
|---|---|
| Unsupported or oversized upload | Reject safely with a clear error |
| Unreadable document | Request replacement or manual review |
| AI timeout / invalid JSON | Mark extraction uncertain; fallback guidance; no automatic approval |
| Translation unavailable | Use predefined messages in selected language |
| Database unavailable | Return safe service error; do not claim data saved |
| Unauthorised access | Reject with appropriate 401/403 or non-disclosing 404 |

Use synthetic data only, private uploads, password hashing, server-side credentials, environment variables and `.env.example` placeholders. Ignore actual `.env`, uploads and generated files in Git. Avoid logging credentials or document contents. Apply file size limits, input validation and server-side authorisation. No real banking or KYC integration.

## 10. Testing and acceptance criteria

| Test | Expected result |
|---|---|
| Complete consistent application | Submitted for employee review |
| Missing mandatory proof | Flagged incomplete |
| Invalid upload | Rejected |
| Known field mismatch / applicable expired proof | Deterministic issue raised |
| OCR failure / AI timeout / malformed output | Safe correction or manual review |
| Customer accesses another application or approves | Access denied |
| Employee requests correction and reviews resubmission | Status and history updated |
| English/Hindi switching | Form values and issue codes preserved |

Automate core positive and negative flows using synthetic fixtures and mocked external providers. Separately demonstrate at least one live AI call. Record actual test results, including failures and manual checks.

## 11. Incremental delivery

1. Initialise project, health endpoint and basic test.
2. Finalise problem and design documentation.
3. Implement database models and authentication.
4. Implement customer application APIs and customer portal.
5. Add synthetic uploads and deterministic validation.
6. Integrate OCR and live AI extraction/explanations.
7. Implement correction, resubmission and employee review.
8. Add English/Hindi support.
9. Run end-to-end tests, update documentation and prepare demo.

Each checkpoint should be tested and committed with a meaningful message by the actual contributor. Preserve Git history; no force-push or fabricated contributions. Create required milestone tags only after verification.

## 12. Implementation boundaries

The fictional bank, synthetic documents, employee accounts and approval outcome are simulated. Real account creation, government verification and external KYC integrations are excluded. OCR/AI providers, supported file formats, actual implementation status and test results must be confirmed during development. No production security or regulatory compliance is claimed.
