# AI-Powered Student Admission and Document Verification System

> An intelligent, accessible and multilingual admission onboarding platform that helps students submit complete applications and enables admission teams to identify missing, incorrect or inconsistent information efficiently.

---

## Team Details

**Team Name:** Binary Builders

**Team Members:**
1. Sumit Maurya
2. Mudit Garg
3. Bembade Tejas Baban
4. Prince Kumar

---

## 1. Problem Statement

### Domain: Higher Education – Student Admission

Universities and colleges receive a large number of admission applications during admission cycles. Students are required to submit academic records, identity proofs, certificates and other supporting documents.

However, the admission process often faces challenges such as:

- Missing or incomplete supporting documents.
- Incorrect or inconsistent information across application forms and uploaded documents.
- Unreadable or incorrectly uploaded documents.
- Repeated communication between students and admission officers for corrections.
- Manual document verification that increases administrative workload.
- Lack of clear application status updates for students.

In addition to these challenges, students may face accessibility and language barriers while completing admission applications.

Students with visual impairments may find it difficult to navigate conventional admission portals, read instructions, complete forms and understand document verification feedback.

Similarly, students who are more comfortable communicating in regional languages may struggle to understand admission instructions, document requirements and correction messages provided only in English.

These challenges can create confusion, increase dependency on others and make the admission process less inclusive.

### Our Objective

To develop an AI-powered, accessible and multilingual student admission platform that assists students in submitting accurate and complete applications by analysing uploaded documents, detecting missing or inconsistent information, providing understandable feedback and enabling admission officers to review applications efficiently.

Our goal is to make the admission process **efficient, transparent, accessible and understandable for every student.**

---

## 2. Proposed Solution

We propose an **AI-Powered Student Admission and Document Verification System** with two primary interfaces:

### A. Student Portal

Students will be able to:

- Register and initiate an admission application.
- Enter personal and academic information.
- Upload marksheets, certificates and identity documents.
- Receive AI-assisted document analysis.
- Identify missing fields and inconsistent information.
- Understand errors through clear explanations.
- Correct information and resubmit documents.
- Track the progress of their admission application.
- Select their preferred language for portal instructions and feedback.
- Use accessibility options such as text-to-speech, adjustable text size and high-contrast mode.
- Navigate important application functions using a keyboard and screen-reader-compatible controls.

### B. Admission Officer Dashboard

Admission officers will be able to:

- View and manage submitted applications.
- Monitor application completeness.
- View information extracted from uploaded documents.
- Review AI-generated observations and flagged discrepancies.
- Request additional information or document corrections.
- Update application status.
- Make final admission decisions through human review.

### C. Core AI Capability

The system uses OCR and Large Language Models (LLMs) to extract and interpret information from uploaded documents.

For example, if a student enters an academic percentage of 85% but the uploaded marksheet contains 78%, the system flags the discrepancy and asks for verification.

AI assists with document understanding and explanation, while deterministic backend validation checks mandatory requirements.

Final document verification and admission decisions remain under the control of authorised admission officers.

---

## 3. Accessibility and Multilingual Support

One of the key objectives of our project is to ensure that students are not prevented from completing their admission applications because of language differences or visual impairments.

We aim to provide an inclusive admission experience through multilingual functionality and accessibility features.

### A. Multilingual Support – Breaking Language Barriers

**Problem:**

Students from different regions may not be comfortable reading or understanding the default language of an admission portal. They may struggle to understand application instructions, document requirements, error messages and correction requests.

This can result in confusion, incorrect document submissions and delays in the admission process.

**Proposed Features:**

1. **Language Selection:** Students can select their preferred language while accessing the portal.

2. **Multilingual Interface:** Important interface elements such as navigation menus, form labels, buttons and instructions will be available in supported languages.

3. **Translated Admission Guidelines:** Students can view admission instructions and document requirements in their selected language.

4. **Translated Error Messages:** If a document is missing, unreadable or contains potentially inconsistent information, the system explains the issue in the student's preferred language.

5. **Application Status Translation:** Updates such as "Submitted", "Under Review", "Incomplete" and "Correction Required" will be displayed in the selected language.

6. **AI-Powered Multilingual Assistance:** An AI assistant can help students understand basic admission-related questions in supported languages.

**Example:**

A student who is more comfortable with Hindi selects Hindi as the preferred language. The portal displays admission instructions and document requirements in Hindi.

If the uploaded marksheet appears to contain information different from the application form, the system explains the discrepancy in Hindi and tells the student what needs to be checked.

**Expected Benefits:**

- Makes admission instructions easier to understand.
- Reduces confusion caused by language differences.
- Helps students submit correct documents.
- Improves access for students who prefer regional languages.
- Creates a more inclusive admission experience.

### B. Accessibility for Visually Impaired Students

**Problem:**

Students with visual impairments may face difficulties using conventional admission portals. Small text, poorly labelled buttons, inaccessible forms, visual-only instructions and complex navigation can make it difficult to complete applications independently.

**Proposed Features:**

1. **Screen Reader Compatibility:** The portal will use accessible page structures, labels and descriptions so screen readers can identify form fields, buttons, headings and application information.

2. **Text-to-Speech:** Students can listen to admission instructions, document requirements, error messages and application status updates instead of relying only on displayed text.

3. **Keyboard Navigation:** Important functions such as registration, form completion, document upload and application tracking will be accessible using a keyboard without requiring a mouse.

4. **Adjustable Text Size:** Students can increase or decrease the text size according to their needs.

5. **High-Contrast Mode:** A high-contrast display option will improve readability for users who have difficulty distinguishing text and backgrounds.

6. **Accessible Document Upload:** Upload controls will have clear labels and accessible announcements explaining whether a file was uploaded successfully or requires correction.

7. **Clear Error Announcements:** Validation errors and application updates will be communicated through accessible text and screen-reader-compatible notifications, not only through colours or icons.

**Example:**

A visually impaired student opens the admission portal using a screen reader. The system reads out the admission instructions and form labels.

The student navigates through the form using a keyboard, uploads a marksheet and uses text-to-speech to listen to the document verification feedback.

If the document is unreadable, the system announces the issue and explains the next step, allowing the student to understand and correct the problem.

**Expected Benefits:**

- Helps visually impaired students navigate the portal more independently.
- Reduces dependence on others to understand admission instructions.
- Improves access to application information and feedback.
- Makes the admission process more inclusive.

### C. Integration with the Admission Workflow

Both multilingual and accessibility features will be integrated into the student portal and document verification workflow.

1. Student registers and starts an admission application.
2. Student selects a preferred language and accessibility settings.
3. The portal displays supported content in the selected language.
4. Student enters personal and academic information.
5. Student uploads the required documents.
6. OCR extracts text from uploaded documents.
7. AI interprets the extracted information and identifies relevant fields.
8. Backend validation checks mandatory requirements and compares extracted information with submitted application details.
9. The system identifies missing information and potential inconsistencies.
10. The system generates clear correction messages in the student's selected language.
11. Students can read or listen to feedback using available accessibility features.
12. Students correct their information or upload replacement documents.
13. Admission officers review applications and update their status.

### D. Important Implementation Considerations

- The prototype will initially support a limited number of languages, such as English and Hindi.
- Translation should preserve the meaning of admission instructions and document requirements.
- Original document text and extracted information should remain available for admission officer review.
- AI-generated translations may contain errors, so important admission instructions should be reviewed by the institution.
- Screen-reader compatibility should be tested using available assistive technologies.
- Accessibility options should be available without requiring students to disclose a disability.
- OCR and translation should not be treated as proof of document authenticity.

---

## 4. Technology Stack

| Component | Technology | Purpose |
|---|---|---|
| Frontend | React.js, Tailwind CSS | Student and admin interfaces |
| Backend | Node.js, Express.js | REST APIs and application workflow |
| Database | MongoDB | Users, applications, documents and review records |
| AI | LLM API | Document understanding and issue explanations |
| OCR | OCR service/library | Text extraction from uploaded documents |
| Authentication | JWT | Secure user authentication |
| File Upload | Multer | Handling document uploads |
| Accessibility | Web accessibility standards, browser speech features | Accessible navigation and text-to-speech |
| Translation | Translation API or multilingual AI model | Translating portal content and feedback |
| Testing | Jest, Supertest | Backend and API testing |
| Version Control | Git, GitHub | Team collaboration |

*The final OCR provider, LLM provider, translation provider and testing setup should be updated to match the actual implementation.*

---

## 5. Application Workflow

1. Student registers and starts an admission application.
2. Student selects their preferred language and accessibility settings.
3. Student enters personal and academic information.
4. Student uploads marksheets, certificates and identity documents.
5. The backend validates file types and required inputs.
6. OCR extracts text from uploaded documents.
7. The AI service interprets the extracted information and returns structured fields.
8. Backend validation compares the extracted information with the submitted application.
9. Missing information and potential inconsistencies are flagged.
10. Students receive clear explanations in their selected language.
11. Students can read or listen to feedback using accessibility features.
12. Students correct information and resubmit documents.
13. Admission officers review the application and update its status.

---

## 6. Project Structure

```text
student-admission-system/
│
├── client/
│   └── src/
│       ├── components/
│       │   ├── accessibility/
│       │   ├── language/
│       │   ├── forms/
│       │   └── common/
│       ├── pages/
│       ├── services/
│       └── App.jsx
│
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── services/
│       └── app.js
│
├── tests/
│   ├── application.test.js
│   ├── document-validation.test.js
│   └── accessibility.test.js
│
├── docs/
│   ├── problem.md
│   └── design.md
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

*The structure represents the proposed organisation. Adjust it to match the actual repository.*

---

## 7. Setup and Run Instructions

### Prerequisites

Install the following:

- Node.js (LTS version)
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/MuditGarg1/Binary-Builders-Hackathon.git
cd Binary-Builders-Hackathon
```

### Step 2: Install Dependencies

For the frontend:

```bash
cd client
npm install
```

For the backend:

```bash
cd ../server
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the backend directory using `.env.example` as a reference.

Example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
AI_API_KEY=your_ai_api_key
TRANSLATION_API_KEY=your_translation_api_key
```

Replace the placeholders with your own local development configuration. Never commit the actual `.env` file.

### Step 4: Start the Backend

```bash
cd server
npm run dev
```

### Step 5: Start the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

### Step 6: Run Automated Tests

From the backend directory:

```bash
npm test
```

The automated test suite should cover the core application workflow, including:

- Successful application submission.
- Missing mandatory document.
- Invalid document input.
- Detection of inconsistent extracted information.
- Rejected or correction-required application.
- Language selection and translated feedback.
- Accessible form controls and keyboard navigation.

Tests must use synthetic data and must be runnable using the instructions above.

---

## 8. Implementation Status

The following table should be updated to reflect the actual state of the project before the final submission.

| Feature | Status |
|---|---|
| Student registration and login | [ Pending] |
| Student admission application form | [ Pending] |
| Document upload | [ Pending] |
| OCR-based text extraction | [ Pending] |
| AI-assisted document analysis | [ Pending] |
| Missing-field detection | [ Pending] |
| Information mismatch detection | [ Pending] |
| Student application tracking | [ Pending] |
| Admission officer dashboard | [ Pending] |
| Human review and status updates | [ Pending] |
| English and Hindi language selection | [ Pending] |
| Translation of admission instructions | [ Pending] |
| Translation of correction messages | [ Pending] |
| Screen-reader-friendly interface | [ Pending] |
| Text-to-speech support | [ Pending] |
| Keyboard navigation | [ Pending] |
| Adjustable text size | [ Pending] |
| High-contrast mode | [ Pending] |
| Automated core-flow tests | [ Pending] |

### Simulated or Mocked Components

The prototype may use the following simulated components:

- Synthetic student profiles and admission applications.
- Sample academic marksheets and identity documents.
- Mock admission officer accounts.
- Simulated university admission requirements.
- Mock external university ERP or admission-system integrations.
- Simulated translation responses if a live translation service is not integrated.

Only components actually simulated in the final implementation should be listed here.

---

## 9. Assumptions

The solution depends on the following assumptions:

1. The university provides a predefined list of required documents for each admission category or programme.
2. Students submit documents in supported formats such as PDF, JPG or PNG.
3. Uploaded documents are readable enough for OCR processing.
4. Admission requirements and validation rules are available to the backend.
5. AI-generated extracted information may contain errors and must be validated.
6. Admission officers have access to the information required for manual review.
7. Synthetic data is sufficient to demonstrate the prototype without accessing real student records.
8. The prototype does not require integration with an actual university admission or ERP system.
9. The prototype initially supports a limited number of interface languages.
10. Students have access to a compatible browser and, where needed, assistive technology.

---

## 10. Known Limitations

- OCR accuracy may decrease for blurry, handwritten, damaged or poorly scanned documents.
- AI-generated information may contain extraction errors or incorrect interpretations.
- The system cannot independently establish the authenticity of certificates or identity documents.
- University-specific admission rules may vary and require configuration.
- External university ERP and admission-system integrations are not included in the prototype.
- Real-time verification with government or institutional databases is outside the current scope.
- Translation quality may vary, especially for technical or institution-specific terminology.
- Multilingual document OCR may be limited to selected languages and document types.
- Text-to-speech and screen-reader behaviour may vary depending on the browser and assistive technology.
- Full accessibility certification is outside the current prototype scope.
- Final admission eligibility and approval decisions require authorised human review.
- Prototype performance may differ from production performance under large application volumes.

---

## 11. Security and Data Privacy

- Only synthetic or fake student information is used in the repository and demonstrations.
- API keys, passwords, tokens and real credentials must not be committed.
- Environment-specific configuration is stored in local `.env` files.
- `.env.example` contains placeholder values only.
- Authentication and role-based access control are used to separate student and admission officer permissions.
- Uploaded files should be validated before processing.
- Sensitive documents should not be exposed through public URLs or unauthorised API access.
- Student documents and extracted information should be accessible only to authorised users.
- Translation and AI services should be used with appropriate privacy safeguards.

---

## 12. Testing Strategy

The core application workflow should be tested using automated tests.

| Scenario | Expected Behaviour |
|---|---|
| Valid application submission | Application is created successfully |
| Missing mandatory document | Application is flagged as incomplete |
| Invalid file format | Upload is rejected |
| Inconsistent extracted information | Discrepancy is flagged for review |
| Unreadable document | Processing failure is handled safely |
| Admission officer requests correction | Application status is updated |
| AI returns malformed output | Response is rejected and handled safely |
| Student changes language | Supported interface content changes language |
| Translated correction message | Student receives feedback in selected language |
| Keyboard-only navigation | Major form controls can be accessed and operated |
| Text-to-speech | Supported instructions and feedback can be read aloud |
| High-contrast mode | Text and controls remain distinguishable |
| Adjustable text size | Text can be enlarged without losing essential content |

All test inputs must use synthetic data.

Testing should cover both successful and unsuccessful application flows. Accessibility testing should include keyboard-only use and available screen-reader testing.

---

## 13. Repository and Team Collaboration

We follow a collaborative GitHub workflow:

- Each member works using their own GitHub account.
- Features are developed in separate branches.
- Changes are submitted through pull requests.
- Team members review and merge changes into the main branch.
- Meaningful commits are maintained throughout development.
- Important hackathon stages are marked using Git tags.
- Existing Git history is preserved; force-pushing to the main branch is avoided.

Example:

```bash
git checkout -b feature/document-verification

git add .
git commit -m "feat: implement document verification"

git push -u origin feature/document-verification
```

Suggested feature branches:

```text
feature/student-portal
feature/document-verification
feature/admin-dashboard
feature/multilingual-support
feature/accessibility
```

---

## 14. Future Scope

- Integration with university ERP and admission management systems.
- Advanced certificate authenticity verification.
- Support for additional Indian regional and international languages.
- Multilingual voice-based admission assistance.
- Improved OCR for documents written in different languages.
- Enhanced screen-reader compatibility and assistive technology support.
- Voice input for selected application fields.
- Automated notifications through email and SMS.
- Support for additional document formats.
- Analytics for admission officers to monitor application bottlenecks.

---

## 15. Project Vision

Our goal is to make the student admission process more transparent, efficient and inclusive.

By combining AI-assisted document analysis, multilingual communication and accessibility features, we aim to reduce avoidable document-related delays while helping students complete their admission journey with greater independence and confidence.

We believe that every student should be able to understand admission requirements and access the application process regardless of their preferred language or visual ability.

**AI assists. Backend rules validate. Accessibility empowers. Admission officers decide.**

---

## 16. Final Note

This project is a hackathon prototype intended to demonstrate how AI and accessible web technologies can improve student admission workflows.

The implementation status, supported languages, OCR capabilities and accessibility features should be accurately updated according to the functionality available in the final version.