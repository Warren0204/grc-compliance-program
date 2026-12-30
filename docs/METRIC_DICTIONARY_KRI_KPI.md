# Metric Dictionary: Executive Key Risk Indicators (KRIs) & Key Performance Indicators (KPIs)

## 1. Document Control & Dashboard Binding
| Field | Value |
|---|---|
| **Document ID** | `DOC-GRC-KRI-001` (`docs/METRIC_DICTIONARY_KRI_KPI.md`) |
| **Client Environment** | Aegis Shared Services Cebu (300-Seat Cebu IT Park BPO & Financial Services Hub) |
| **Primary Data Source** | `GRC_Operating_Hub` (Google Sheets, Tabs `01` through `07`) |
| **BI Layer** | [Live Interactive Executive Dashboard (Looker Studio / Google Data Studio)](https://datastudio.google.com/reporting/2b68544f-d2e5-4dff-b981-9a64063524e8) (2-Page KRI & Slippage View) |
| **Refresh & Review Cadence** | Live Sheet Connection (15-Minute Cache) / Monthly Board Risk Committee Review |
| **Cutoff Date** | `2026-12-30` |

This dictionary defines the **5 Key Risk Indicators (KRIs)** and **2 Key Performance Indicators (KPIs)** powering the Aegis Shared Services Cebu Looker Studio Executive Dashboard and Board Risk Committee Pack. Every metric maps 1-to-1 to a verifiable Google Sheets formula and objective Green / Amber / Red (RAG) escalation threshold.

---

## 2. Executive KRI & KPI Summary Matrix (Verified As-Of 2026-12-30)

| ID | Class | Metric Name | Source Tab & Column | Exact Calculation Formula | Current Value | Green (Target) | Amber (Watch) | Red (Escalate) | Current RAG |
|---|---|---|---|---|---|---|---|---|---|
| **`KRI-01`** | KRI | **Active Terminated Ghost Accounts** | `04_CAATs_Access_Audit` (`Col T`) | `COUNTIF(T2:T31, "GHOST_ACCOUNT")` | **6** | `0` | `1` | `>= 2` | **RED** |
| **`KRI-02`** | KRI | **Core ERP AP SoD Conflicts** | `04_CAATs_Access_Audit` (`Col U`) | `COUNTIF(U2:U31, "SOD_CONFLICT")` | **2** *(+1 bank overlap)* | `0` | `N/A` (Zero Tolerance) | `>= 1` | **RED** |
| **`KRI-03`** | KRI | **Critical IBS RTO Tolerance Breaches** | `01_Asset_IBS_Inventory` (`Col L`) | `COUNTIF(L2:L21, "BREACH")` | **1** (`IBS-02`: 6.5h vs 4.0h) | `0` | `N/A` (Zero Tolerance) | `>= 1` | **RED** |
| **`KRI-04`** | KRI | **Unapproved Silent CAPA Date Slippages** | `05b_Monthly_Slippage_Diff` (`Col L`) | `COUNTIF(L2:L11, "SILENT_SLIPPAGE")` | **3** (`+60d`, `+45d`, `+35d`) | `0` | `1` | `>= 2` | **RED** |
| **`KRI-05`** | KRI | **Blocked Paper-Compliance Closure Attempts** | `07_Audit_Trail_Log` (`Col C`) | `COUNTIF(C2:C10, "CLOSURE_BLOCKED")` | **2** (`CAPA-001`, `CAPA-003`) | `0` | `1` | `>= 2` | **RED** |
| **`KPI-01`** | KPI | **External Audit PBC Readiness %** | `06_Reg_Horizon_and_PBC` (`Cols B, I`) | `COUNTIFS(B:B,"PBC_Tracker",I:I,"Ready") / COUNTIF(B:B,"PBC_Tracker")` | **95.0%** (`19 / 20`) | `>= 90.0%` | `75.0% to 89.9%` | `< 75.0%` | **GREEN** |
| **`KPI-02`** | KPI | **Unified Control Effectiveness Rate %** | `02_Control_Crosswalk` (`Col N`) | `COUNTIF(N2:N21, "Effective") / COUNTA(A2:A21)` | **40.0%** (`8 / 20`) | `>= 85.0%` | `60.0% to 84.9%` | `< 60.0%` | **RED** |

*(Supporting Operational Metric Tracked on Page 2: **BPO Floor Awareness Training Overdue Rate** = `7 / 50` = **14.0%** from `WP-303` against a `< 5.0%` Green target -> **RED**; **Active Risk Waivers** = `1` (`EXC-001`, `87` days remaining until `2027-03-27` hard expiry) -> **GREEN**.)*

---

## 3. Detailed Metric Specifications & Escalation Protocols

### KRI-01: Active Terminated Ghost Accounts (Post-Exit)
* **Governance Objective:** Measures same-day identity revocation effectiveness (`CTL-002`, `CTL-003`) across Core ERP, Claims ERP, and Policy CRM using immutable `Employee_ID` reconciliation and `TRIM()` status hygiene (`WP-301`, `WP-302`).
* **Looker Studio Calculated Field:**
  `SUM(CASE WHEN Ghost_Account_Flag = "GHOST_ACCOUNT" THEN 1 ELSE 0 END)`
* **Owner & Escalation Trigger:** IT IAM Lead. Any value `>= 1` triggers emergency 24-hour revocation and SIEM post-exit login forensics; `>= 2` escalates immediately to Site Managing Director and ARC (`FND-001`).

### KRI-02: Core ERP AP Segregation of Duties (SoD) Conflicts
* **Governance Objective:** Detects active users holding incompatible disbursement roles (`Vendor_Master_Create` + `Payment_Approve`, `CTL-004`). Paired with `Bank_Addr_Overlap_Flag` (`FRAUD_RED_FLAG`) to catch fictitious vendor schemes (`VND-309`).
* **Looker Studio Calculated Field:**
  `SUM(CASE WHEN AP_SoD_Conflict_Flag = "SOD_CONFLICT" THEN 1 ELSE 0 END)`
* **Owner & Escalation Trigger:** Finance Controller. Zero-tolerance metric: `>= 1` triggers immediate payment freeze on associated vendors, role strip within 24 hours, and Audit & Risk Committee notification (`FND-002`).

### KRI-03: Critical IBS RTO Impact Tolerance Breaches
* **Governance Objective:** Monitors operational resilience compliance with **APRA CPS 230** (`CTL-007`) by comparing latest witnessed DR failover hours (`Actual_DR_RTO_Hrs`) against approved impact tolerance (`Target_RTO_Hrs`) across `IBS-01` through `IBS-04`.
* **Looker Studio Calculated Field:**
  `SUM(CASE WHEN RTO_Status = "BREACH" THEN 1 ELSE 0 END)`
* **Owner & Escalation Trigger:** IT Infrastructure Lead. Any breach (`>= 1`) requires funded remediation (`CAPA-002`) and a witnessed failover re-test prior to external client resilience review (`FND-003`).

### KRI-04: Unapproved Silent CAPA Target-Date Slippages
* **Governance Objective:** Prevents hidden remediation delays (`CTL-020`) by diffing frozen Oct, Nov, and Dec RCSA snapshots (`05b_Monthly_Slippage_Diff`). Flags any CAPA where `Total_Slippage_Days > 0` and `Date_Change_Approved = "No"`.
* **Looker Studio Calculated Field:**
  `SUM(CASE WHEN Slippage_Flag = "SILENT_SLIPPAGE" THEN 1 ELSE 0 END)`
* **Owner & Escalation Trigger:** GRC Compliance Lead. Currently **3** (`CAPA-002` +60d, `CAPA-005` +45d, `CAPA-008` +35d). Values `>= 2` place Action Owners on formal Board Risk Committee explanation agenda.

### KRI-05: Blocked Paper-Compliance Closure Attempts (Rework Events)
* **Governance Objective:** Measures first-line control discipline and confirms technical enforcement of `CTL-019` via `evidenceGate.gs`. Counts immutable `CLOSURE_BLOCKED` events written to `07_Audit_Trail_Log`.
* **Looker Studio Calculated Field:**
  `SUM(CASE WHEN Event_Type = "CLOSURE_BLOCKED" THEN 1 ELSE 0 END)`
* **Owner & Escalation Trigger:** GRC Compliance Lead. Currently **2** (`CAPA-001`, `CAPA-003`). Repeat blocks (`Rework_Count >= 2` on a single owner) trigger mandatory governance coaching by the Site Risk Committee Chair.

### KPI-01: External Audit PBC Readiness %
* **Governance Objective:** Tracks pre-audit document assembly across all 20 external auditor requests (`PBC-001` to `PBC-020`) in `06_Reg_Horizon_and_PBC`, strictly filtered to `Record_Type = "PBC_Tracker"`.
* **Looker Studio Calculated Field (with Filter `Record_Type = PBC_Tracker`):**
  `SUM(CASE WHEN Status = "Ready" THEN 1 ELSE 0 END) / COUNT(Record_ID)`
* **Owner & Target:** GRC Compliance Lead. Currently **95.0% (19/20 Ready)**, meeting the `>= 90.0%` Green threshold ahead of external audit arrival (only `PBC-016` DR re-test remains `In_Review`).

### KPI-02: Unified Control Effectiveness Rate %
* **Governance Objective:** Measures overall maturity of the 20-control multi-framework crosswalk (`02_Control_Crosswalk`) satisfying ISO 27001, NIST CSF 2.0, APRA CPS 230, GDPR, PCI-DSS v4.0.1, and PH RA 10173 simultaneously.
* **Looker Studio Calculated Field:**
  `SUM(CASE WHEN Current_Test_Status = "Effective" THEN 1 ELSE 0 END) / COUNT(Control_ID)`
* **Owner & Target:** Site Managing Director & GRC Compliance. Currently **40.0% (8 Effective, 8 Operating_Exception, 4 Design_Gap)**. Target is `>= 85.0%` (`17+/20`) following closure of `CAPA-001` through `CAPA-010`.
