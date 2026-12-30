# Governance Architecture Decision Records (ADRs) & Trade-Off Analysis

## 1. Document Purpose
| Field | Value |
|---|---|
| **Document ID** | `ADR-GRC-SET` (`docs/GOVERNANCE_TRADEOFFS.md`) |
| **Client Environment** | Aegis Shared Services Cebu (300-Seat BPO & Financial Services Hub) |
| **Date** | 2026-12-30 |
| **Author** | GRC Compliance & Internal Audit Readiness Lead |

Every design decision in `grc-compliance-program` balances **audit defensibility**, **zero-cost reproducibility**, and **operational reality on a 300-seat Cebu BPO floor**. The four Architecture Decision Records (ADRs) below document why specific technical and governance patterns were chosen over heavier or less defensible alternatives.

---

## ADR-001: Pure-GRC Free Stack (Google Workspace + draw.io + Looker Studio) vs. Enterprise SaaS GRC or Custom Python/SQL Pipelines
* **Status:** Accepted (`2026-12-26`)
* **Context:** Aegis Shared Services Cebu faces an external client audit in 45 days with zero budget for a $50k+ enterprise GRC platform (ServiceNow GRC, Archer, MetricStream, OneTrust). Meanwhile, building a custom Python/Docker backend would alienate non-technical 1st-Line control owners (HR Ops, Finance Controller, Facilities, Broker Ops) who operate daily in spreadsheets and documents.
* **Options Considered:**
  1. *Enterprise SaaS GRC Platform:* Full workflow engine and vendor portal, but prohibitive licensing cost and 4 to 6 months implementation lead time (misses 45-day audit deadline).
  2. *Custom Code Pipeline (Python/PostgreSQL/React):* High engineering flexibility, but creates a single-developer maintenance bottleneck and prevents external auditors from directly inspecting live formulas.
  3. *Pure-GRC Free Stack (Selected):* Google Sheets (`GRC_Operating_Hub`) + Google Apps Script (`evidenceGate.gs`, `slaExpiryAlerts.gs`) + Google Drive (`PBC_Evidence_Vault`) + `draw.io` + Looker Studio + GitHub version control.
* **Decision & Trade-Offs Accepted:**
  * **Gains:** Deployed in 7 days at **$0 cost**; 100% transparent to external auditors (every formula, tickmark, and `07_Audit_Trail_Log` row is directly auditable); zero onboarding friction for 1st-Line BPO managers.
  * **Limitations & Mitigations:** Google Sheets does not enforce enterprise RBAC or immutable WORM database storage natively. Mitigated by (a) separating evidence into `PBC_Evidence_Vault`, (b) protecting `07_Audit_Trail_Log` via sheet-range permissions, (c) version-controlling all workpapers and `.gs` scripts in GitHub, and (d) recommending migration to a dedicated SaaS GRC tool once seat count exceeds ~1,000 or annual audit volume triples.

---

## ADR-002: Immutable `Employee_ID` Reconciliation + `TRIM()` IPE Hygiene vs. Display-Name Matching in Access CAATs
* **Status:** Accepted (`2026-12-29`)
* **Context:** Legacy quarterly User Access Reviews (`CTL-003`) matched HR termination lists against ERP user exports using employee display names. Raw extracts from Aegis Cebu (`hr_terminations_q4.csv` and `erp_crm_active_users.csv`) revealed real-world data hygiene defects: hyphenated/suffix name variants (`EMP-1004`, `EMP-1009`), trailing spaces in `Account_Status` (`"Active "` on `USR-006`), mixed-case departments, and 2 leaked `Disabled` records inside an "active" export.
* **Options Considered:**
  1. *Display-Name `VLOOKUP` / Fuzzy Text Matching:* Fast to explain, but silently misses `EMP-1004` (`"Dela Cruz-Santos, Maria Elena"` vs. `"Maria E. Santos"`) and `EMP-1009` (`"Reyes, Jose M. Jr."` vs. `"Jose Reyes-Alvarez"`), producing catastrophic false negatives on involuntary exits.
  2. *Immutable `Employee_ID` `XLOOKUP` + `TRIM()` + Explicit IPE Pre-Check (Selected):* Mandates `WP-301` IPE verification before testing, wraps status filters in `=TRIM(H2)`, joins strictly on `Employee_ID` (secondary check on `Corporate_Email`), and explicitly isolates leaked `Disabled` rows under tickmark `[T5]`.
* **Decision & Trade-Offs Accepted:**
  * **Gains:** 100% ghost-account recall (**6 of 6 caught**, including both name mismatches and the trailing-space involuntary IT L2 account) with zero false negatives and full audit re-performance capability in Excel (`WP-302`) and Google Sheets (`04_CAATs_Access_Audit`).
  * **Limitations & Mitigations:** Requires HRIS `Employee_ID` to be populated in downstream ERP/CRM directories during provisioning. For legacy third-party portals lacking an `Employee_ID` field (such as `AST-014`), fallback matching uses normalized lowercase `Corporate_Email` verified weekly under `WP-402` (`CC-06`).

---

## ADR-003: Preventive Apps Script Evidence Gate + Immutable Monthly Slippage Diff vs. Trust-Based CAPA Tracking
* **Status:** Accepted (`2026-12-30`)
* **Context:** Two classic GRC governance failures undermine pre-audit readiness: (a) **paper-compliance closures**, where stressed owners mark High CAPAs `Closed` without proof or independent verification (`CAPA-001`, `CAPA-003`), and (b) **silent target-date slippage**, where owners quietly overwrite due dates forward by 30 to 60 days so items always look "On Track" (`CAPA-002` +60d, `CAPA-005` +45d, `CAPA-008` +35d).
* **Options Considered:**
  1. *Manual Monthly Review Only:* Relies on GRC manually spotting overwritten dates and clicking every link before Board meetings; prone to human fatigue and undetectable mid-month edits.
  2. *Technical Enforcement Gate + Formula-Based Snapshot Diff (Selected):* Bind `evidenceGate.gs` (`onEdit`) directly to `05_CAPA_and_Exceptions` to auto-revert unverified `Closed` edits to `Rejected_Rework` and log UTC blocks to `07_Audit_Trail_Log`, paired with `05b_Monthly_Slippage_Diff` comparing frozen Oct/Nov/Dec snapshots via `XLOOKUP` and `slaExpiryAlerts.gs` daily idempotent alerts (`record_id_tier_YYYY-MM-DD`).
* **Decision & Trade-Offs Accepted:**
  * **Gains:** Converts `CTL-019` from a soft administrative policy into an automated preventive control (proven live in `apps_script/evidence_gate_proof.png`), eliminates duplicate alert spam via daily dedup keys, and gives the Audit and Risk Committee zero-spin visibility into unapproved schedule pushes.
  * **Limitations & Mitigations:** Simple `onEdit` triggers can be bypassed if a malicious sheet owner deletes the script or edits raw CSV imports offline. Mitigated by restricting Apps Script edit rights strictly to 2nd-Line GRC, storing `.gs` source code in GitHub (`apps_script/`), and performing independent 3rd-Line sample verification (`WP-102` Safeguard `IND-04`).

---

## ADR-004: Time-Bound 90-Day Risk Acceptance With Layered Compensating Controls vs. Hard-Blocking Commercial Broker Portal (`AST-014`)
* **Status:** Accepted (`2026-12-27`)
* **Context:** `AST-014` (Third-Party Broker Portal) supports daily `IBS-01` insurance policy endorsements but does not yet support SAML 2.0 SSO or native MFA, violating `CTL-005` (ISO 27001 A.8.5 and PCI-DSS v4.0.1 Req 8.4.2).
* **Options Considered:**
  1. *Immediate Hard Block at Firewall/SWG:* Achieves instant technical policy compliance, but immediately halts `IBS-01` revenue workflows and triggers contractual SLA breach penalties with the broker partner.
  2. *Informal Verbal Exception:* Keeps business running, but creates an undocumented compliance violation and indefinite risk exposure during external audit.
  3. *Formal 90-Day Conditional Risk Acceptance + 6 Compensating Controls (Selected):* Documented in `WP-402` (`EXC-001`, `2026-12-27` to `2027-03-27`), lowering Residual Risk from `16/25 (Critical)` to `8/25 (Medium)` via static egress IP allow-listing (`CC-01`), MFA-protected VDI isolation (`CC-02`), 16+ char PAM-vaulted 30-day passwords (`CC-03`), SWG/DLP export blocking (`CC-04`), SIEM off-shift login alerting (`CC-05`), and weekly HR-exit roster reconciliation (`CC-06`), tracked automatically by `slaExpiryAlerts.gs`.
* **Decision & Trade-Offs Accepted:**
  * **Gains:** Preserves commercial continuity while demonstrating mature, audit-defensible PCI-DSS v4.0.1 compensating-control governance and clear Three Lines separation (executive risk acceptance by Site Risk Committee Chair, not Internal Audit).
  * **Limitations & Mitigations:** Layered compensating controls carry higher ongoing operational effort (weekly UAR checks and 30-day rotations) than native SSO/MFA. Mitigated by enforcing a **non-renewing 90-day hard cap (`2027-03-27`)** and tying exit criteria directly to vendor SSO/MFA delivery or migration to a compliant channel.
