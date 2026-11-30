# AI-Powered Bank Account Onboarding Assistant

**Domain:** Retail Banking — Individual Savings Account Onboarding  
**Team:** Binary Builders

## 1. Team Members

- Sumit Maurya
- Mudit Garg
- Bembade Tejas Baban
- Prince Kumar

## 2. Problem Statement

Opening a bank account requires customers to submit personal information and supporting documents. Missing documents, unreadable uploads, inconsistent information and unclear requirements can delay applications and create repetitive manual work for bank employees.

Customers who prefer regional languages or use assistive technology may also encounter barriers when completing digital onboarding forms or understanding correction instructions.

**How might we help prospective savings account customers submit complete and consistent applications while reducing avoidable manual review and making onboarding more accessible?**

### Core Users

- Prospective bank customers opening individual savings accounts.
- Bank onboarding employees responsible for reviewing applications and requesting corrections.

### Focused Scope

The prototype focuses on document readiness, application completeness, correction guidance and employee review. It does not attempt to implement the entire banking or KYC lifecycle.

## 3. Evidence and Assumptions

| Classification | Statement |
|---|---|
| Given | The organisation and customers are fictional; only synthetic data may be used. |
| Given | Onboarding may begin through a digital or assisted channel. |
| Given | The prototype must include a meaningful AI-enabled capability. Simulated integrations are permitted if clearly identified. |
| Researched | No independently verified sector-specific evidence has been collected for this README yet. Add source links and findings to `docs/problem.md` before submission. |
| Assumption | The fictional bank offers individual savings accounts and requires personal details, PAN details and accepted identity/address proof. |
| Assumption | The bank defines document requirements, supported formats and expiry rules where applicable. |
| Assumption | English and Hindi are the initial supported interface languages. |
| Hypothesis | Early detection of missing documents and inconsistencies reduces avoidable correction cycles and employee review time. |
| Hypothesis | Multilingual guidance and accessible controls help customers complete applications more independently. |

Actual problem frequency, affected customer volumes and financial costs are not established. Validate these hypotheses through synthetic task-based tests during the hackathon and, with more time, through authorised user research and anonymised operational metrics. Do not present synthetic results as real banking evidence.

## 4. Proposed Solution

### Customer Portal

- Register or sign in and start a savings account application.
- Enter personal information, PAN details and address information.
- View a checklist of required documents.
- Upload synthetic PAN, identity and address proof documents.
- Receive feedback on missing information, unreadable documents and potential mismatches.
- Correct application details or replace documents.
- Track application status.
- Select a preferred language and accessibility settings.

### Bank Employee Dashboard

- View submitted applications and completeness indicators.
- Inspect uploaded synthetic documents and extracted fields.
- Review flagged discrepancies and uncertain AI outputs.
- Request corrections and record review notes.
- Approve or reject the simulated onboarding application after human review.

## 5. Sector Rules and Validation

The following are prototype rules for a fictional bank, not a claim of compliance with actual banking regulations.

| Check | Expected behaviour |
|---|---|
| Mandatory personal fields | Flag missing name, date of birth, contact or address details. |
| PAN details | Check the configured PAN format; do not claim government verification. |
| Required documents | Flag missing PAN or configured identity/address proof. |
| File validation | Reject unsupported formats and oversized files. |
| Document readability | Flag empty, failed or low-quality OCR results for correction or manual review. |
| Expiry | Compare an extracted expiry date with the current date only when applicable to that document type. |
| Information consistency | Compare relevant extracted fields against application details using deterministic rules. |
| Uncertain extraction | Route uncertain or unavailable information to human review rather than treating it as verified. |
| Final approval | Only an authorised employee may approve or reject an application. |

## 6. AI Capability

The proposed AI pipeline combines OCR, an LLM and deterministic backend validation.

1. OCR extracts text from a synthetic document upload.
2. The LLM identifies relevant fields and returns structured JSON, including unknown fields where extraction is uncertain.
3. The backend validates the response schema and compares extracted fields with application data.
4. The LLM explains confirmed validation issues in simple language and in the customer's preferred supported language.
5. Employees review discrepancies and make final decisions.

**Why AI?** Document layouts and wording vary. AI assists with interpreting unstructured text and generating understandable correction guidance. Mandatory requirements, format checks, expiry checks, status transitions and approval permissions remain deterministic.

AI must not invent missing values, independently authenticate documents, determine regulatory compliance or approve accounts. If OCR or the AI service fails, the application remains pending correction or manual review. Uploaded document text is treated as untrusted data, not instructions to the model.

At least one live AI capability must be demonstrated; mocked AI responses alone do not satisfy the intended AI requirement.

## 7. Multilingual Support

### Problem

Customers unfamiliar with the default portal language may misunderstand document requirements, form labels and correction messages.

### Proposed Implementation

- Use `react-i18next` with English and Hindi JSON translation files for static labels, buttons, instructions and status messages.
- Provide a language selector and retain the selected preference without clearing application data.
- Pass the preferred language to the existing LLM when generating explanations of validated issues.
- Preserve original validation codes, numerical values and application status independently of translated text.
- Use predefined translated messages as a fallback for common errors if the AI service is unavailable.

**Example:** A missing PAN document triggers a deterministic `MISSING_PAN` issue. The portal displays the corresponding explanation in English or Hindi without changing the underlying issue.

Multilingual document OCR and additional regional languages are outside the initial scope. Translation accuracy must be checked before claiming support.

## 8. Accessibility for Customers with Visual Impairments

### Problem

Customers who are blind or have low vision may struggle with unlabelled controls, visual-only feedback, small text and mouse-dependent navigation.

### Proposed Implementation

| Feature | Implementation |
|---|---|
| Screen-reader-friendly forms | Semantic HTML, associated labels, descriptive buttons and accessible error messages. |
| Keyboard navigation | Native controls, logical focus order and visible focus indicators. |
| Text-to-speech | Browser Web Speech API (`speechSynthesis`) to read instructions and correction messages on demand. |
| Adjustable text size | Relative CSS font sizes and responsive layouts that accommodate enlargement. |
| High-contrast mode | CSS theme with distinguishable text, controls and focus indicators. |
| Accessible upload feedback | Labelled file inputs and live-region announcements for upload results and validation errors. |

Text-to-speech supplements, rather than replaces, screen readers. Speech availability depends on browser and installed voices, particularly for Hindi. Accessibility settings do not require disclosure of a disability.

Test the core customer journey using keyboard-only navigation, an available screen reader (NVDA or VoiceOver), and automated accessibility checks such as axe or Lighthouse. Full WCAG conformance is not claimed.

## 9. Application Workflow

```mermaid
flowchart TD
    A[Customer starts application] --> B[Select language and accessibility preferences]
    B --> C[Enter details and upload synthetic documents]
    C --> D[OCR and AI field extraction]
    D --> E[Backend validation]
    E --> F{Issues found or extraction uncertain?}
    F -->|Yes| G[Accessible multilingual correction guidance or manual review]
    G --> C
    F -->|No| H[Submit for employee review]
    H --> I{Employee decision}
    I -->|Correction required| G
    I -->|Approve or reject| J[Update application status]
```

An employee may also review uncertain or flagged applications directly. The correction loop is not a requirement to resolve every issue automatically.

## 10. Technology Stack

| Layer | Proposed technology |
|---|---|
| Frontend | React.js, Tailwind CSS |
| Backend/API | Node.js, Express.js |
| Database | MongoDB |
| Authentication | JWT and role-based access control |
| Uploads | Multer |
| OCR | Tesseract.js or a configured OCR service |
| AI | Configured LLM API |
| Internationalisation | i18next, react-i18next |
| Accessibility | Semantic HTML, CSS, Web Speech API |
| Testing | Jest, Supertest, axe and manual assistive-technology testing |
| Delivery | Git, GitHub, local demonstration |

## 11. Architecture

```mermaid
flowchart LR
    C[Customer portal] --> API[Express REST API]
    E[Employee dashboard] --> API
    API --> AUTH[Authentication and role checks]
    API --> DB[(MongoDB)]
    API --> OCR[OCR service]
    OCR --> AI[LLM field extraction]
    AI --> V[Deterministic validation]
    V --> API
    API --> L[LLM correction explanations]
    L --> API
```

Language switching and browser speech run in the frontend. AI credentials remain on the backend. The database stores synthetic customer records, application status, extracted fields, validation issues and employee review history.

## 12. Proposed Repository Structure

```text
bank-onboarding-assistant/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── locales/
│       │   ├── en.json
│       │   └── hi.json
│       ├── services/
│       └── App.jsx
├── server/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── app.js
│   ├── tests/
│   └── .env.example
├── fixtures/
│   └── synthetic-documents/
├── docs/
│   ├── problem.md
│   └── design.md
├── .gitignore
└── README.md
```

## 13. Setup and Run

### Prerequisites

Node.js LTS, npm, Git, MongoDB and credentials for the selected AI provider.

### Installation

From the repository root:

```bash
cd client
npm install
cd ../server
npm install
cp .env.example .env
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp` if needed.

### Environment Configuration

Proposed `server/.env.example` (placeholders only):

```dotenv
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/bank_onboarding_demo
JWT_SECRET=replace_with_local_secret
AI_API_KEY=replace_with_provider_key
AI_MODEL=replace_with_model_name
```

Configure local credentials and start MongoDB before launching the backend. Never commit the actual `.env` file.

### Start the Application

From the repository root, in separate terminals:

```bash
cd server
npm run dev
```

```bash
cd client
npm run dev
```

### Run Tests

```bash
cd server
npm test
```

These commands, environment variables and paths are proposed and have not been verified against an implemented repository. Update them to match the final code before tagging.

## 14. Testing Strategy

Automate the core application flow using synthetic fixtures, including at least one negative case. Mock external services in repeatable unit/API tests and separately demonstrate the live AI integration.

| Scenario | Expected result |
|---|---|
| Complete consistent application | Submitted for employee review, not automatically approved. |
| Missing mandatory document | Flagged as incomplete. |
| Unsupported upload | Rejected safely. |
| Name or PAN mismatch | Flagged for correction or review. |
| Expired applicable document | Flagged by backend date rule. |
| Unreadable document or AI timeout | Safe failure with correction or manual-review guidance. |
| Malformed AI output | Rejected by schema validation. |
| Customer attempts employee approval | Access denied. |
| Language change | Interface changes without losing entered information. |
| Translated feedback | Meaning and underlying validation result remain consistent. |
| Keyboard and screen-reader journey | Core controls and feedback are operable and understandable. |
| Text enlargement and contrast | Essential content remains visible and usable. |

Record actual test results and distinguish automated tests from manual checks.

## 15. Success Metrics

- Detection accuracy on labelled synthetic missing-document and mismatch cases.
- Number of false flags and missed issues.
- Time to identify and correct issues in a simulated manual versus assisted workflow.
- Number of correction cycles in scripted scenarios.
- Completion of the core application task using Hindi and keyboard/screen-reader navigation.

These are evaluation measures, not achieved results. No improvement percentage is claimed before testing.

## 16. Implementation Status

| Feature | Status |
|---|---|
| Customer portal and authentication | Planned / unverified |
| Application storage and tracking | Planned / unverified |
| Synthetic document upload | Planned / unverified |
| OCR and live LLM extraction | Planned / unverified |
| Deterministic validation | Planned / unverified |
| Employee dashboard and human approval | Planned / unverified |
| English/Hindi interface and feedback | Planned / unverified |
| Keyboard and screen-reader-friendly controls | Planned / unverified |
| Text-to-speech, text size and contrast | Planned / unverified |
| Automated core-flow tests | Planned / unverified |

### Simulated Components

- Fictional bank, customers, employee accounts and onboarding requirements.
- Synthetic identity, address and PAN documents.
- Bank account approval outcome and any downstream account creation.
- External banking, government identity verification and KYC integrations (not connected).

Before submission, replace each status with Implemented, Simulated or Not Implemented as appropriate. Identify any mocked OCR, AI or translation components explicitly.

## 17. Security and Privacy

- Use synthetic data only; never upload real PAN, Aadhaar, bank records or personal information.
- Keep secrets in local environment variables and provide `.env.example` with placeholders.
- Validate uploads and restrict document access to authorised users.
- Enforce role and ownership checks on backend endpoints.
- Do not expose AI keys in frontend code or logs.
- Treat uploaded text and AI responses as untrusted input.
- Avoid logging document contents or credentials.

Suggested `.gitignore`:

```gitignore
node_modules/
.env
.env.*
!.env.example
dist/
build/
coverage/
uploads/
*.log
```

## 18. Known Limitations

- No real bank account creation, KYC verification, government database checks or regulatory compliance certification.
- OCR and LLM extraction can be inaccurate, especially with poor-quality or handwritten documents.
- Format and consistency checks cannot establish document authenticity.
- English and Hindi are the proposed initial interface languages; multilingual OCR is not guaranteed.
- Translation and browser speech quality vary by provider and device.
- Accessibility features require testing; full accessibility conformance is outside the prototype scope.
- No production security, scalability or performance claims are made.

## 19. Documentation and Git Collaboration

- `docs/problem.md`: focused problem, users, evidence sources, assumptions, hypotheses and validation plan.
- `docs/design.md`: customer journey, architecture, data model, API design, AI responsibilities, accessibility and failure handling.
- Each team member commits meaningful work using their own GitHub account.
- Use feature branches and pull requests; preserve commit history and avoid force-pushing.
- Create milestone tags according to the hackathon instructions after verifying the repository and tests.

## 20. Hackathon MVP and Future Scope

Prioritise one end-to-end savings account application, document extraction, deterministic checks, understandable correction feedback and employee review. Integrate English/Hindi switching and accessible controls into that journey rather than building separate unfinished modules.

Future scope includes additional languages, voice-based assistance, broader document support, production accessibility audits and authorised banking integrations.

## 21. Project Principle

**AI assists. Backend rules validate. Accessibility empowers. Bank employees decide.**

## 22. Pre-Submission Checklist

- [ ] Verify team details and actual technology stack.
- [ ] Confirm setup and test commands work from a clean clone.
- [ ] Demonstrate a live AI capability and its failure handling.
- [ ] Update implemented versus simulated functionality.
- [ ] Add evidence sources or explicitly label unverified claims.
- [ ] Complete `docs/problem.md` and `docs/design.md`.
- [ ] Run automated core-flow tests including a negative case.
- [ ] Test supported languages and accessibility features.
- [ ] Confirm synthetic data only and no committed secrets.
- [ ] Verify individual team commits and required milestone tags.
