<div align="center">

# 🏦 NavBharat Bank — AI-Powered Bank Account Onboarding Assistant

**Streamlining Retail Savings Account Onboarding with Deterministic Validation, Synthetic Document Pre-Checks, and Human-in-the-Loop Employee Review.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-4-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![i18next](https://img.shields.io/badge/i18n-EN_%2F_%E0%A4%B9%E0%A4%BF%E0%A4%A8%E0%A5%8D%E0%A4%A6%E0%A5%80-26A69A?style=flat-square)](https://www.i18next.com/)

**Team:** Binary Builders · **Domain:** Retail Banking (Individual Savings Accounts)

> *"AI assists, backend rules validate, customers are guided, and bank employees decide."*

</div>

---

## 📌 Problem Statement

Opening an individual savings account often stalls due to missing documents, mismatched personal details across PAN and Aadhaar records, format errors, and unclear correction instructions. These avoidable errors frustrate prospective customers and create repetitive manual verification work for bank staff.

**How might we help prospective savings account customers submit complete and consistent applications while reducing avoidable manual review and keeping onboarding transparent?**

---

## ✨ Key Features

### 👤 Customer Onboarding Portal (`client/`)
- **Live Application Completeness Meter:** Tracks readiness in real time across personal details, PAN/Aadhaar numbers, permanent address, and required document uploads.
- **Instant Client-Side Validation & Input Formatting:** Validates PAN (`ABCDE1234F`), 12-digit Aadhaar (auto-spaced `0000 0000 0000`), 10-digit Indian mobile numbers, email, and 6-digit PIN codes before submission.
- **PAN & Aadhaar Document Cards:** Upload images (`PNG`, `JPG`, `SVG`) with instant preview, full-size viewer, and extracted field chips.
- **1-Click Synthetic Demo Profiles & SVG Card Generator:** Select pre-configured synthetic applicants (including valid matches and deliberate name-mismatch scenarios) and dynamically generate crisp synthetic PAN and Aadhaar SVG cards matching the applicant's details.
- **Real-Time Registry Pre-Check (`POST /api/applications/verify`):** Computes a match confidence score (`0–100%`), flags mismatches, and surfaces actionable correction guidance before final submission.
- **Bilingual Foundation (`EN / हिन्दी`):** Configured with `i18next` and English/Hindi locale bundles (`en.json` & `hi.json`) plus `localStorage` preference persistence.

### 🛡️ Bank Employee Review Portal (`EmployeeReviewPreview`)
- **Live Review Queue:** Fetches submitted applications (`GET /api/applications`) with instant search (by Name, PAN, or Reference ID) and status filters (`ALL`, `UNDER_REVIEW`, `APPROVED`, `CORRECTION_REQUIRED`).
- **Consistency Breakdown:** Displays at-a-glance status indicators for **PAN Match**, **Aadhaar Match**, **Name Match**, **DOB Match**, and overall **AI Match Score**.
- **Side-by-Side Document Inspection:** View uploaded PAN and Aadhaar cards alongside applicant form data and flagged issues.
- **Human-in-the-Loop Decisions (`PATCH /api/applications/:id/decision`):** Bank officers can **Approve & Open Account**, **Request Correction** (with custom notes), or **Reject Application**.

### 🤖 AI & Resilient Backend (`server/` + `ai/`)
- **Synthetic Registry Cross-Referencing:** Deterministic validation engine cross-checks submitted details against `server/fixtures/mockIdentities.json` (50 synthetic profiles) and MongoDB registry schemas (`PanRegistry`, `AadhaarRegistry`).
- **Zero-Config In-Memory Fallback:** Automatically falls back to an in-memory store if local MongoDB is offline—so the demo runs smoothly anywhere.
- **Deepfake / Synthetic Image Detector (`ai/fakeImageDetector.js`):** Standalone Hugging Face Inference API module & CLI (`dima806/deepfake_vs_real_image_detection`) with cold-start retries and `FAKE` / `REAL` / `UNCERTAIN` manual-review routing.

---

## 🔄 Application Workflow & Architecture

```mermaid
flowchart TD
    A["👤 Customer Portal<br/>Enter Details & Upload PAN/Aadhaar"] --> B["⚡ Client Validation<br/>Format & Completeness Check"]
    B --> C["🔍 Pre-Check API<br/>POST /api/applications/verify"]
    C --> D{"Issues or<br/>Mismatch Found?"}
    D -- Yes --> E["⚠️ Flag Discrepancies<br/>Show Confidence & Guidance"]
    E --> A
    D -- No / Ready --> F["📨 Submit Application<br/>POST /api/applications/submit"]
    F --> G["🗄️ MongoDB / In-Memory Store<br/>Status: UNDER_REVIEW"]
    G --> H["🏦 Employee Review Portal<br/>Inspect Docs, Checks & Notes"]
    H --> I{"Officer Decision"}
    I -- Request Correction --> E
    I -- Approve / Reject --> J["✅ Final Status Updated<br/>APPROVED / REJECTED"]
```

```mermaid
flowchart LR
    UI["React 19 + Tailwind v4<br/>(Vite :3000)"] -- "/api proxy" --> API["Express REST API<br/>(Node :5000)"]
    API --> VAL["Validation Engine<br/>(Deterministic + Mock Registry)"]
    API --> DB[("MongoDB /<br/>In-Memory Fallback")]
    AI["ai/fakeImageDetector.js<br/>(Hugging Face Inference API)"] -. "Standalone Module / CLI" .-> HF["Deepfake Detection Model"]
```

---

## 🛠️ Tech Stack

| Layer | Technologies Used |
|---|---|
| **Frontend** | React 19, Vite 8, Tailwind CSS v4, Lucide React, `i18next`, `react-i18next` |
| **Backend / API** | Node.js, Express 4, Multer, CORS, `dotenv` |
| **Database & Models** | MongoDB, Mongoose 9 (`Application`, `MockIdentity`, `PanRegistry`, `AadhaarRegistry`) + In-Memory Map Fallback |
| **AI & OCR Modules** | Tesseract.js OCR, `@huggingface/inference`, `string-similarity` (`server/src/modules/document-verification/`) & `ai/fakeImageDetector.js` |
| **Testing** | Jest & Supertest (`server/tests/`), Node `node:test` (`ai/fakeImageDetector.test.js`) |

---

## 📂 Repository Structure

```text
Binary-Builders-Hackathon/
├── client/                          # React + Vite + Tailwind CSS v4 frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx           # Brand, API health indicator, EN/HI toggle, portal switcher
│   │   │   ├── DocumentUploadCard.jsx   # PAN/Aadhaar upload, preview & synthetic card trigger
│   │   │   └── EmployeeReviewPreview.jsx # Officer review queue, filters, docs & decision actions
│   │   ├── constants/
│   │   │   └── formOptions.js       # Initial state, Indian states list & quick demo profiles
│   │   ├── locales/
│   │   │   ├── en.json              # English translation dictionary
│   │   │   └── hi.json              # Hindi translation dictionary
│   │   ├── services/
│   │   │   ├── validationService.js     # Client-side regex & completeness calculation
│   │   │   └── sampleImageGenerator.js  # Dynamic SVG PAN & Aadhaar generator
│   │   ├── App.jsx                  # Main customer onboarding workspace & API integration
│   │   └── i18n.js                  # i18next configuration
│   └── vite.config.js               # Dev server (:3000) & /api proxy to :5000
├── server/                          # Express REST API & validation engine
│   ├── src/
│   │   ├── config/db.js             # MongoDB connection helper
│   │   ├── models/                  # Mongoose schemas (Application, Pan/Aadhaar registries)
│   │   ├── modules/
│   │   │   └── document-verification/ # Multer upload, Tesseract OCR, HF & similarity validation
│   │   ├── routes/applicationRoutes.js  # /api/applications endpoints + in-memory fallback
│   │   ├── services/validationEngine.js # Deterministic checks + synthetic registry lookup
│   │   ├── app.js                   # Express app setup & /api/health
│   │   └── server.js                # Server entry point
│   ├── fixtures/mockIdentities.json # 50 synthetic customer profiles
│   ├── scripts/seedMockIdentities.js # MongoDB seeding script
│   └── tests/                       # Jest + Supertest suites
├── ai/                              # Standalone AI fake-image detection module & tests
│   ├── fakeImageDetector.js
│   └── fakeImageDetector.test.js
├── docs/                            # Problem definition, design specs & progress log
├── package.json                     # Root convenience scripts
└── README.md
```

---

## 🔌 API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Returns API status and MongoDB connection state |
| `GET` | `/api/applications/identities` | Returns sample synthetic identities for 1-click testing |
| `POST` | `/api/applications/verify` | Runs deterministic + registry validation without saving |
| `POST` | `/api/documents/verify` | Multipart image upload (`file`) with Tesseract OCR & AI document verification |
| `POST` | `/api/applications/submit` | Validates, assigns `NB-SB-2026-XXXX` ID, and saves application |
| `GET` | `/api/applications` | Lists all submitted applications for the Employee Portal |
| `GET` | `/api/applications/:id` | Retrieves a single application by `applicationId` |
| `PATCH` | `/api/applications/:id/decision` | Records employee decision (`APPROVED`, `REJECTED`, `CORRECTION_REQUIRED`, `UNDER_REVIEW`) |

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (LTS v18+) and **npm**
- **MongoDB** *(optional — the backend automatically falls back to an in-memory store if MongoDB is unavailable)*

### 1. Clone & Install Dependencies

```bash
git clone <your-repo-url>
cd Binary-Builders-Hackathon

# Install frontend and backend dependencies
npm install --prefix client
npm install --prefix server
```

### 2. Configure Environment Variables

```bash
cp server/.env.example server/.env
```

Default `server/.env` settings:
```dotenv
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
MONGODB_URI=mongodb://localhost:27017/bank_onboarding
```

*(Optional)* Seed synthetic identities into MongoDB if running a local MongoDB instance:
```bash
npm run seed --prefix server
```

### 3. Run the Application

Open two terminals from the repository root:

```bash
# Terminal 1 — Start Express backend (http://localhost:5000)
npm run dev:server
```

```bash
# Terminal 2 — Start React frontend (http://localhost:3000)
npm run dev:client
```

Then open **http://localhost:3000** in your browser and use the **Select Synthetic Demo Applicant** dropdown at the top for instant 1-click testing.

### 4. Run Standalone AI Fake-Image Detector (Optional)

```bash
HF_TOKEN=<your_huggingface_token> node ai/fakeImageDetector.js <path-to-image>
```

---

## 🧪 Running Tests & Build

```bash
# Run backend Jest + Supertest suite
npm run test:server

# Run AI module unit tests (Node built-in test runner)
node --test ai/fakeImageDetector.test.js

# Build frontend for production
npm run build:client
```

---

## 📊 Implementation Status (Prototype Honesty Matrix)

| Capability | Status | Details |
|---|---|---|
| Customer onboarding form & completeness meter | **Implemented** | React 19 + Tailwind v4 (`client/src/App.jsx`) |
| PAN & Aadhaar upload + synthetic SVG generator | **Implemented** | Client `FileReader` preview & SVG generator (`sampleImageGenerator.js`) |
| Deterministic + synthetic registry validation | **Implemented** | Client & server checks against 50 synthetic profiles (`validationEngine.js`) |
| Employee review queue & approval workflow | **Implemented** | Search, filter, document inspection & `PATCH` decision persistence |
| MongoDB persistence + in-memory fallback | **Implemented** | Mongoose models with automatic Map fallback when DB is offline |
| AI deepfake / synthetic image detection | **Implemented (Standalone)** | `ai/fakeImageDetector.js` via Hugging Face API (not yet wired into upload route) |
| Bilingual UI (`EN / हिन्दी`) | **Partial** | `i18next` switcher & full `en.json`/`hi.json` bundles exist; form labels still need `t()` wiring |
| Live OCR extraction & LLM explanations | **Simulated / Planned** | Extracted card metadata comes from synthetic generator; explanations use deterministic templates |
| Authentication & Role-Based Access Control | **Planned** | Portal tabs switch client-side for demo purposes without JWT login |

---

## 🔒 Security, Privacy & Disclaimers

- **Synthetic Data Only:** This is an educational/hackathon prototype for a fictional bank (**NavBharat Bank**). **Never upload real PAN, Aadhaar, or personal banking records.**
- **No Regulatory / KYC Claim:** Format and registry checks use local synthetic fixtures (`mockIdentities.json`) and do not connect to government APIs (UIDAI/NSDL) or create real bank accounts.
- **Human Final Authority:** Automated checks assist with readiness and discrepancy detection; final approval decisions remain with the bank employee.

---

## 👥 Team — Binary Builders

| Member | Repository |
|---|---|
| **Sumit Maurya** | Binary-Builders-Hackathon |
| **Mudit Garg** | Binary-Builders-Hackathon |
| **Bembade Tejas Baban** | Binary-Builders-Hackathon |
| **Prince Kumar** | Binary-Builders-Hackathon |

---

<div align="center">
  <sub>Built by <strong>Binary Builders</strong> · Retail Banking Onboarding Prototype</sub>
</div>
