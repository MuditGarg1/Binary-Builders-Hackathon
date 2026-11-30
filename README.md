# AI-Powered Student Admission and Document Verification System

> An intelligent admission onboarding platform that helps students submit complete applications and enables admission teams to identify missing, incorrect, or inconsistent information efficiently.

## Team Details

**Team Name:** Binary Builders

**Team Members:**
1. Member 1 – Sumit Maurya
2. Member 2 – Mudit Garg
3. Member 3 – Bembade Tejas Baban
4. Member 4 – Prince Kumar

---

## 1. Problem Statement

### Domain: Higher Education – Student Admission

Universities and colleges receive a large number of admission applications during admission cycles. Students are required to submit academic records, identity proofs, certificates, and other supporting documents.

However, the admission process often faces challenges such as:

- Missing or incomplete supporting documents.
- Incorrect or inconsistent information across application forms and uploaded documents.
- Unreadable or incorrectly uploaded documents.
- Repeated communication between students and admission officers for corrections.
- Manual document verification that increases administrative workload.
- Lack of clear application status updates for students.

These issues can delay admission processing, increase administrative effort, and create a frustrating experience for prospective students.

### Our Objective

To develop an AI-powered student admission platform that assists students in submitting accurate and complete applications by analysing uploaded documents, detecting missing or inconsistent information, providing actionable feedback, and enabling admission officers to review applications efficiently.

---

## 2. Proposed Solution

We propose an **AI-Powered Student Admission and Document Verification System** with two primary interfaces:

### A. Student Portal

Students will be able to:

- Register and initiate an admission application.
- Enter personal and academic information.
- Upload marksheets, certificates, and identity documents.
- Receive AI-assisted document analysis.
- Identify missing fields and inconsistent information.
- Understand errors through clear explanations.
- Correct information and resubmit documents.
- Track the progress of their admission application.

### B. Admission Officer Dashboard

Admission officers will be able to:

- View and manage submitted applications.
- Monitor application completeness.
- View information extracted from uploaded documents.
- Review AI-generated observations and flagged discrepancies.
- Request additional information or document corrections.
- Update application status.
- Make final admission decisions through human review.

### Core AI Capability

The system uses OCR and Large Language Models (LLMs) to extract and interpret information from uploaded documents.

For example, if a student enters an academic percentage of 85% but the uploaded marksheet contains 78%, the system flags the discrepancy and asks for verification.

AI assists with document understanding and explanation, while deterministic backend validation checks mandatory requirements. Final admission decisions remain under the control of authorised admission officers.

---

## 3. Technology Stack

| Component | Technology | Purpose |
|---|---|---|
| Frontend | React.js, Tailwind CSS | Student and admin interfaces |
| Backend | Node.js, Express.js | REST APIs and application workflow |
| Database | MongoDB | Users, applications, documents and review records |
| AI | LLM API | Document understanding and issue explanations |
| OCR | OCR service/library | Text extraction from uploaded documents |
| Authentication | JWT | Secure user authentication |
| File Upload | Multer | Handling document uploads |
| Testing | Jest, Supertest | Backend and API testing |
| Version Control | Git, GitHub | Team collaboration |

*The final OCR provider, LLM provider, and testing setup should be updated to match the actual implementation.*

---

## 4. Application Workflow

1. Student registers and starts an admission application.
2. Student enters personal and academic information.
3. Student uploads the required documents.
4. The backend validates file types and required inputs.
5. OCR extracts text from uploaded documents.
6. The AI service interprets the extracted information and returns structured fields.
7. Backend validation compares the extracted information with the submitted application.
8. Missing information and inconsistencies are flagged.
9. Students receive explanations and can correct their submissions.
10. Admission officers review the application and update its status.

---

## 5. Project Structure

```text
student-admission-system/
│
├── client/
│   └── src/
│       ├── components/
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
│   └── document-validation.test.js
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

## 6. Setup and Run Instructions

### Prerequisites

Install the following:

- Node.js (LTS version)
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git

### Step 1: Clone the Repository

```bash
git clone <https://github.com/MuditGarg1/Binary-Builders-Hackathon.git>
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

Tests must use synthetic data and must be runnable using the instructions above.

---

## 7. Implementation Status

The following table should be updated to reflect the actual state of the project before the final submission.

| Feature | Status |
|---|---|
| Student registration and login | [Implemented / Pending] |
| Student admission application form | [Implemented / Pending] |
| Document upload | [Implemented / Pending] |
| OCR-based text extraction | [Implemented / Pending] |
| AI-assisted document analysis | [Implemented / Pending] |
| Missing-field detection | [Implemented / Pending] |
| Information mismatch detection | [Implemented / Pending] |
| Student application tracking | [Implemented / Pending] |
| Admission officer dashboard | [Implemented / Pending] |
| Human review and status updates | [Implemented / Pending] |
| Automated core-flow tests | [Implemented / Pending] |

### Simulated or Mocked Components

The prototype may use the following simulated components:

- Synthetic student profiles and admission applications.
- Sample academic marksheets and identity documents.
- Mock admission officer accounts.
- Simulated university admission requirements.
- Mock external university ERP or admission-system integrations.

Only components actually simulated in the final implementation should be listed here.

---

## 8. Assumptions

The solution depends on the following assumptions:

1. The university provides a predefined list of required documents for each admission category or programme.
2. Students submit documents in supported formats such as PDF, JPG, or PNG.
3. Uploaded documents are readable enough for OCR processing.
4. Admission requirements and validation rules are available to the backend.
5. AI-generated extracted information may contain errors and must be validated.
6. Admission officers have access to the information required for manual review.
7. Synthetic data is sufficient to demonstrate the prototype without accessing real student records.
8. The prototype does not require integration with an actual university admission or ERP system.

---

## 9. Known Limitations

- OCR accuracy may decrease for blurry, handwritten, damaged, or poorly scanned documents.
- AI-generated information may contain extraction errors or incorrect interpretations.
- The system cannot independently establish the authenticity of certificates or identity documents.
- University-specific admission rules may vary and require configuration.
- External university ERP and admission-system integrations are not included in the prototype.
- Real-time verification with government or institutional databases is outside the current scope.
- Final admission eligibility and approval decisions require authorised human review.
- Prototype performance may differ from production performance under large application volumes.

---

## 10. Security and Data Privacy

- Only synthetic or fake student information is used in the repository and demonstrations.
- API keys, passwords, tokens, and real credentials must not be committed.
- Environment-specific configuration is stored in local `.env` files.
- `.env.example` contains placeholder values only.
- Authentication and role-based access control are used to separate student and admission officer permissions.
- Uploaded files should be validated before processing.
- Sensitive documents should not be exposed through public URLs or unauthorised API access.

---

## 11. Testing Strategy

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

All test inputs must use synthetic data.

Testing should cover both successful and unsuccessful application flows.

---

## 12. Repository and Team Collaboration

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

---

## 13. Future Scope

- Integration with university ERP and admission management systems.
- Advanced certificate authenticity verification.
- Multilingual student assistance.
- Automated notifications through email and SMS.
- Support for additional document formats.
- Improved OCR and document classification.
- Analytics for admission officers to monitor application bottlenecks.

---

## 14. Project Vision

Our goal is to make the student admission process more transparent, efficient, and accessible by reducing avoidable document-related delays and providing students with clear guidance throughout their admission journey.

**AI assists. Backend rules validate. Admission officers decide.**V