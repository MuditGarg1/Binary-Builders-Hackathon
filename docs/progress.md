# Project Development Progress Tracking

**Project:** AI-Powered Bank Account Onboarding Assistant  
**Team:** Binary Builders  
**Domain:** Retail Banking — Individual Savings Account Onboarding  

---

## Current Architecture & Scope Alignment

### Streamlined Customer Onboarding (Synced Backend & Frontend)
- **Supported Documents:** Strictly limited to **PAN Card** and **Aadhaar Card** image uploads. All secondary IDs, utility bills, applicant photos, signatures, and nominee forms have been removed for a clean, focused, high-trust onboarding experience.
- **Essential Customer Fields:**
  1. Full Legal Name
  2. Date of Birth (`YYYY-MM-DD`)
  3. Mobile Number (10 digits)
  4. Email Address
  5. PAN Number (`ABCDE1234F`)
  6. Aadhaar Number (12 digits)
  7. Permanent Address (House/Street, City, State, 6-digit PIN Code)
- **Backend API Synchronization:**
  - `POST /api/applications/verify`: Real-time cross-referencing of entered details against uploaded PAN & Aadhaar images and the 50 synthetic identities in `mockIdentities.json` / `PanRegistry` / `AadhaarRegistry`.
  - `POST /api/applications/submit`: Persists application into MongoDB (with in-memory fallback), assigns Reference ID (`NB-SB-2026-XXXX`), and routes to Employee queue.
  - `GET /api/applications`: Real-time queue for Bank Employee Review Portal.
  - `PATCH /api/applications/:id/decision`: Authorizes account opening (`APPROVED`), requests corrections (`CORRECTION_REQUIRED`), or rejects (`REJECTED`) with officer review notes.
  - `GET /api/applications/identities`: Exposes synthetic identities for 1-click test evaluation.
- **Frontend Experience:**
  - Clean, modern fintech design styled for high trust and zero clutter.
  - Interactive "1-Click Synthetic Demo Applicant" dropdown to quickly test valid matches or deliberate discrepancy scenarios.
  - Side-by-side card previews for PAN and Aadhaar with extracted field badges.
  - Real-time AI explanation of discrepancies.
  - Real-time Bank Employee Review Portal with queue inspection and action buttons.

---

## Test Verification
- All 25 automated backend tests across 5 test suites pass:
  - `tests/applications.test.js`: 6 tests passing (synthetic identity lookup, verification, format checks, name mismatch flagging, application submission, employee decision).
  - `tests/health.test.js`: 2 tests passing.
  - `tests/db.test.js`: 3 tests passing.
  - `tests/models.test.js`: 10 tests passing.
  - `tests/seed.test.js`: 4 tests passing.
- Frontend builds cleanly in 1.05s via Vite (`npm run build`).
