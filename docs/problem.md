# Problem Definition — AI-Powered Bank Account Onboarding Assistant

**Team:** Binary Builders  
**Domain:** Retail Banking — Individual Savings Account Onboarding  
**Members:** Sumit Maurya, Mudit Garg, Bembade Tejas Baban, Prince Kumar

## 1. Problem statement

Prospective savings account customers may submit incomplete, unreadable or inconsistent documents, or misunderstand onboarding requirements. Bank employees must identify these issues and request corrections, potentially creating repeated work and delays. Customers who prefer regional languages or use assistive technology may also struggle to understand instructions and complete digital forms independently.

**How might we help prospective savings account customers submit complete and consistent applications, understand correction requests and access onboarding independently, while reducing avoidable employee review work?**

## 2. Users and pain points

| User | Need | Potential pain point |
|---|---|---|
| Prospective customer | Submit a complete application | Unclear requirements, missing documents, repeated uploads |
| Customer preferring Hindi | Understand instructions and feedback | English-only guidance |
| Customer who is blind or has low vision | Operate forms and understand status | Unlabelled controls, visual-only errors, mouse-dependent navigation |
| Bank onboarding employee | Review applications efficiently | Repetitive checks, inconsistent information, correction requests |

These pain points are hypotheses about the fictional organisation, not measured observations.

## 3. Evidence and assumptions

| Classification | Statement | Basis / validation |
|---|---|---|
| Given | Organisation and customers are fictional; synthetic data only. | Hackathon challenge brief, shared boundaries |
| Given | Digital or assisted onboarding is permitted; simulated integrations must be identified. | Challenge brief |
| Given | At least one meaningful AI-enabled capability is required. | Challenge brief, AI in the Solution |
| Researched | No independently verified sector-specific evidence has been collected yet. | Add dated source links and findings after research; do not invent statistics. |
| Assumption | The fictional bank offers individual savings accounts and requires personal details, PAN and accepted identity/address proof. | Team-selected prototype rules |
| Assumption | Supported document types, formats, size limits and applicable expiry rules can be configured. | Team-selected scope |
| Assumption | English and Hindi are initial interface languages; customers have compatible browsers. | Proposed README scope |
| Hypothesis | Earlier completeness and consistency checks reduce correction cycles and manual review time. | Compare scripted manual and assisted tasks |
| Hypothesis | Translated guidance and accessible controls improve independent task completion. | Test language switching and assistive-technology journeys |

### Frequency and cost

Actual frequency, affected customer volumes and financial costs are unknown. With authorised operational data, estimate monthly review effort as affected applications × additional review minutes per application / 60. Multiply by an appropriate hourly staff cost to estimate direct labour cost. No real-world savings are claimed.

## 4. Current and proposed journey

The assumed current journey is: enter details → upload documents → employee checks → request corrections → customer resubmits → employee reviews again.

The proposed journey is: enter details → upload synthetic documents → OCR and AI extraction → deterministic checks → accessible multilingual correction guidance → correct or submit for employee review → human decision.

## 5. Scope

In scope: one savings account application journey; personal and PAN details; synthetic identity/address documents; completeness, readability, consistency and applicable expiry checks; correction feedback; employee review; English/Hindi interface; accessible forms, keyboard navigation, optional speech, text enlargement and contrast.

Out of scope: real account creation, government identity checks, real KYC integration, document authenticity certification, regulatory compliance claims, multilingual OCR, additional languages and full accessibility certification.

## 6. Why AI is appropriate

OCR and an LLM can interpret varying document layouts and explain validated issues in understandable language. Mandatory fields, formats, comparisons, expiry and permissions are deterministic backend rules. AI does not authenticate documents or approve accounts. An employee retains final decision authority.

## 7. Validation plan and success measures

| Measure | Proposed method |
|---|---|
| Detection accuracy | Compare flagged issues with labelled synthetic cases; record false flags and missed issues |
| Review effort | Time equivalent manual and assisted scripted reviews |
| Correction cycles | Count resubmissions in equivalent scenarios |
| Language support | Complete a task in English and Hindi; verify unchanged data and issue codes |
| Safe failure | Test missing documents, unreadable uploads, AI timeout and malformed output |

Use synthetic cases only. Record actual results and limitations separately. Synthetic tests demonstrate prototype behaviour, not real-world impact. With more time, seek authorised user research and anonymised operational metrics, including testing with people who use assistive technology.

## 8. Open questions

- Which document types and expiry rules will the fictional bank support?
- Which OCR and LLM providers are available to the team?
- What is the actual baseline review time and frequency of incomplete applications?
- Which translated terms and assistive technologies can be verified during the hackathon?

**Status:** Proposed problem framing. No user research, measured impact or completed implementation is asserted.
