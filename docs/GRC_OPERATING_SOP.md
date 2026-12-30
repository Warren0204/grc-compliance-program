# GRC Operating Standard Operating Procedure (SOP)

## 1. Purpose, Scope & Governance Ownership
| Field | Value |
|---|---|
| **Document ID** | `SOP-GRC-001` (`docs/GRC_OPERATING_SOP.md`) |
| **Applies To** | Aegis Shared Services Cebu (300-Seat BPO & Financial Services Hub) |
| **System of Record** | `GRC_Operating_Hub` (Google Sheets), `PBC_Evidence_Vault` (Google Drive), `grc-compliance-program` (GitHub) |
| **Linked Controls & PBCs** | `CTL-003`, `CTL-010`, `CTL-016`, `CTL-017`, `CTL-019`, `CTL-020` / `PBC-017`, `PBC-020` |
| **Effective Date / Review Cycle** | `2026-12-30` / Quarterly |
| **Owner** | GRC Compliance Lead (2nd Line) |

This SOP defines the repeatable operational cadence for Aegis Shared Services Cebu's pure-GRC control environment: daily automated monitoring, monthly RCSA slippage governance, quarterly UAR/CAATs execution, evidence-gated CAPA closure, external audit PBC fulfillment, and mandatory 72-hour data breach escalation under **EU GDPR Art. 33** and **Philippine RA 10173 (NPC Circular 16-03)**.

---

## 2. Automated Daily & Scheduled Governance Cadence
| Cadence | Control / Activity | Responsible Role | Tool / Tab Used | Required Output / Evidence |
|---|---|---|---|---|
| **Daily (8:00 AM Asia/Manila)** | Automated High-CAPA SLA & Waiver Expiry Check (`30d` / `7d` / `Overdue`) | Automated (`slaExpiryAlerts.gs`) | `05_CAPA_and_Exceptions` -> `07_Audit_Trail_Log` | Idempotent UTC log rows (`record_id_tier_YYYY-MM-DD`) + 1 consolidated Gmail digest |
| **Daily (7:00 AM Shift Handover)** | Night-Shift Visitor & Maintenance Log Reconciliation | Facilities & IT Ops | Physical Log vs. `AST-020` Badge Export | Signed handover checklist; zero unsigned night entries (`CTL-014`) |
| **Per Closure Event (Real-Time)** | Evidence-Gated CAPA Closure Enforcement | Automated (`evidenceGate.gs`) + GRC Compliance | `05_CAPA_and_Exceptions` -> `07_Audit_Trail_Log` | Auto-revert to `Rejected_Rework` if `Evidence_URL` or `GRC_Verifier` is blank (`CTL-019`) |
| **Weekly (Fridays)** | Broker Portal (`AST-014`) User Roster Check (`CC-06`) & MDM Screen-Lock Sweep | Broker Ops Manager & IT Ops | `AST-014` Roster vs. HRIS Exits; MDM Console | Signed weekly UAR check + 0 workstations drifting above 5-min GPO lock |
| **Monthly (Last Business Day)** | Immutable RCSA Snapshot Archive & Slippage Diff Run | GRC Compliance | `05b_Monthly_Slippage_Diff` | Snapshot appended; any unapproved target-date push flagged `SILENT_SLIPPAGE` and escalated to Site Risk Committee |
| **Monthly (15th)** | Shadow IT / Unapproved AI Discovery Sweep | SecOps Lead | SWG Proxy Logs (`AST-018`) | Confirm `AST-010` to `AST-013` remain blocked; log new unapproved SaaS in `01_Asset_IBS_Inventory` |
| **Quarterly (End of Q1-Q4)** | IPE Verification, HR-vs-ERP UAR, AP SoD CAATs & Regulatory Horizon Scan | GRC Compliance + Internal Audit | `04_CAATs_Access_Audit`, `06_Reg_Horizon_and_PBC`, `WP-301` to `WP-404` | Reconciled `Employee_ID` CAATs workbook, updated PBC readiness %, and Board Risk Committee Pack |
| **Annual** | DR Impact Tolerance Failover Test (`IBS-01` to `IBS-04`) & Vendor SOC 2 Type II CUEC Review | IT Infrastructure Lead & Vendor Risk Lead | `01_Asset_IBS_Inventory`, `WP-403` | Witnessed RTO test proving `<= Target RTO`, Bridge Letter, and named CUEC test evidence |

---

## 3. Evidence-Gated CAPA Closure & Risk Exception Workflow (`CTL-010`, `CTL-019`)

### 3.1 Mandatory 4-Step CAPA Closure Protocol
1. **1st-Line Remediation & Upload:** The Action Owner completes remediation and uploads objective proof (configuration screenshot, signed test report, or reconciled export) to `My Drive > grc-compliance-program > PBC_Evidence_Vault/` using the naming format `CAPA-XXX_<Short_Title>_YYYY-MM-DD.<ext>`.
2. **Evidence Link Submission:** The Action Owner pastes the clickable Drive or GitHub link into `05_CAPA_and_Exceptions` Column `K` (`Evidence_URL`) and sets Status to `Pending_Verification` (NOT `Closed`).
3. **2nd-Line Independent Verification:** GRC Compliance inspects the uploaded proof to confirm the root cause is resolved. Only after independent verification does GRC type the verifier's name into Column `L` (`GRC_Verifier`) and change Column `J` (`Status`) to `Closed`.
4. **Automated Technical Enforcement (`evidenceGate.gs`):** If any user attempts to type `Closed` in Column `J` while either `Evidence_URL` (Col `K`) or `GRC_Verifier` (Col `L`) is blank, `onEdit(e)` immediately reverts the cell to **`Rejected_Rework`**, increments `Rework_Count` (Col `M`), stamps the UTC block time (Col `N`), and writes an immutable `CLOSURE_BLOCKED` row to `07_Audit_Trail_Log`.

### 3.2 Time-Bound Risk Acceptance & Waiver Rules (`CTL-010`)
* No policy exception may be granted indefinitely. Standard cap is **90 calendar days** (modeled on `EXC-001` / `WP-402`).
* Every waiver must document: (a) policy requirement and commercial constraint, (b) 5x5 Inherent vs. Residual risk score, (c) mandatory layered compensating controls with named owners, (d) hard expiry date logged in `05_CAPA_and_Exceptions`, and (e) executive sign-off by the Site Risk Committee Chair (never by Internal Audit).
* Waivers **do not auto-renew**. Automated `slaExpiryAlerts.gs` alerts fire at **30 days**, **7 days**, and **Overdue**.

### 3.3 Target-Date Slippage Governance (`CTL-020`)
* Action Owners may not extend `Current_Target_or_Expiry_Date` unilaterally. Any extension >7 days requires documented justification and Risk Committee approval (`Date_Change_Approved = Yes`).
* On the last business day of each month, GRC appends a frozen snapshot to `05b_Monthly_Slippage_Diff` (Columns `O:U`). Any item where `Total_Slippage_Days > 0` and `Date_Change_Approved = No` automatically flags **`SILENT_SLIPPAGE`** and is placed on the Board Risk Committee escalation agenda.

---

## 4. External Audit PBC Fulfillment & IPE Hygiene SOP (`CTL-003`)
1. **Single PBC Queue:** All external auditor evidence requests are logged in `06_Reg_Horizon_and_PBC` (`Record_Type = PBC_Tracker`) with a unique `PBC-XXX` ID, named `Owner_Role`, `Target_or_Effective_Date`, and status (`Pending` -> `In_Review` -> `Ready`).
2. **Mandatory IPE Pre-Check (`WP-301`):** Before uploading any system CSV/Excel extract to `PBC_Evidence_Vault`, the preparer must log: (a) source asset ID (`AST-`), (b) extraction timestamp and exact query filter parameters, (c) raw row count excluding header, and (d) data hygiene anomalies (e.g., leaked `Disabled` rows, mixed department casing, or trailing whitespace requiring `TRIM()`).
3. **Immutable Join Key Rule:** All user access reconciliations (`04_CAATs_Access_Audit`) must join HRIS and ERP/CRM populations strictly on **`Employee_ID`** (secondary verification via `Corporate_Email`), never on free-text display names.
4. **Zero-PII Portfolio & Repository Rule:** Public GitHub workpapers and raw extracts must contain zero real customer PII, real bank numbers, or production credentials. Synthetic identifiers (`SYN-BNK-`, `SYN-BLK-`, `@aegis-cebu.example`) are mandatory for demonstration datasets.

---

## 5. 72-Hour Data Breach Notification & DSAR Escalation SOP (`CTL-017` / `PBC-017`)
Aegis Shared Services Cebu processes personal data subject to both **EU GDPR (Art. 33 & 34)** and the **Philippine Data Privacy Act of 2012 (RA 10173, NPC Circular 16-03)**. Both regimes mandate regulatory breach notification within **72 hours** of knowledge of a qualifying personal data breach.

### 5.1 Mandatory 72-Hour Breach Escalation Timeline
| Elapsed Clock | Phase | Required Actions | Accountable Lead |
|---|---|---|---|
| **Hour 0 to Hour 4** | **Detection & Containment** | Isolate affected endpoint/account (`AST-001` to `AST-020`), revoke compromised tokens, preserve SIEM logs (`AST-018`) for 365-day forensic retention, and notify DPO / HR Compliance Lead + SecOps Lead immediately. | SecOps Lead |
| **Hour 4 to Hour 12** | **Triage & Scope Assessment** | Determine whether Personal Data / Sensitive Personal Information (SPI) was accessed or exfiltrated; identify affected jurisdictions (EU/EEA, Philippines, Australia, US) and impacted Critical IBS (`IBS-01` to `IBS-04`). | SecOps Lead + DPO / HR Compliance Lead |
| **Hour 12 to Hour 24** | **Client Controller Notification** | Because Aegis Cebu acts as a BPO **Data Processor / Personal Information Processor (PIP)** for foreign clients, notify impacted client Data Controllers within contractual SLA (typically **24 hours**, always well inside the 72-hour statutory window). | Site Managing Director + GRC Compliance |
| **Hour 24 to Hour 48** | **Regulatory Filing Drafting** | Draft formal breach notification packet detailing nature of breach, approximate records/subjects affected, likely consequences, and containment measures taken. Review with Legal Counsel and Site Risk Committee Chair. | DPO / HR Compliance Lead + Legal |
| **Before Hour 72** | **Statutory Submission & Subject Notice** | Submit mandatory notification to the **Philippine National Privacy Commission (NPC)** via DBNMS (if RA 10173 threshold met) and support client Data Controller submission to relevant **EU Supervisory Authority** (GDPR Art. 33) and **OAIC/APRA** (where applicable). Notify affected data subjects without undue delay if high risk exists. | DPO / HR Compliance Lead |
| **Day 5 to Day 14** | **Post-Incident CAPA & Closure** | Log root-cause CAPAs in `05_CAPA_and_Exceptions` under `CTL-019` evidence-gate enforcement and brief the Audit and Risk Committee. | GRC Compliance |

### 5.2 Data Subject Access / Deletion Request (DSAR) & TCPA Opt-Out Handling
* **GDPR / PH RA 10173 DSARs:** Log all access, rectification, or erasure requests received via Contact Center (`AST-004`) or CRM (`AST-003`) within **24 hours**, verify requester identity, route to the client Data Controller within **3 business days**, and close within statutory deadlines (**30 calendar days** under GDPR Art. 12).
* **US FCC TCPA Consent Revocation (`CTL-016` / `REG-002`):** Any customer opt-out request received on `AST-004` (voice, SMS, or email) must synchronize nightly to `AST-003` suppression lists and take full effect well within the mandatory **10 business days** FCC revocation ceiling.
