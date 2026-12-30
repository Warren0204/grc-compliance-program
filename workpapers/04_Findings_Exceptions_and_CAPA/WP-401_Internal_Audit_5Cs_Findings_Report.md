# WP-401: Internal Audit Findings Report (5Cs Methodology & 5-Whys Root Cause Analysis)

## 1. Document Control & Engagement Rating
| Field | Value |
|---|---|
| **Workpaper ID** | `WP-401` |
| **Client Environment** | Aegis Shared Services Cebu (300-Seat Cebu IT Park BPO & Financial Services Hub) |
| **Engagement Reference** | 45-Day Pre-External Audit Readiness Assessment (`WP-101`, `WP-102`) |
| **Report Date** | 2026-12-30 (Fieldwork Cutoff: `2026-12-20`) |
| **Prepared By** | Internal Audit & GRC Readiness Lead (3rd Line Independent Assurance) |
| **Distribution** | Audit and Risk Committee (ARC), Site Managing Director, Functional Control Owners |
| **Linked PBC Item** | `PBC-020` (`GRC_Operating_Hub!06_Reg_Horizon_and_PBC`) |
| **Overall Readiness Rating** | **Unsatisfactory (Remediation Required Before External Audit Arrival)** |

---

## 2. Executive Summary of Audit Findings
Independent walkthroughs (`WP-202`), IPE verification (`WP-301`), 100% population HR-vs-ERP and AP SoD CAATs (`WP-302`), 50-seat BPO floor testing (`WP-303`), vendor assurance reviews (`WP-402`, `WP-403`), and automated CAPA governance checks (`05b_Monthly_Slippage_Diff`, `07_Audit_Trail_Log`) identified **5 formal audit findings** (**2 Critical**, **2 High**, **1 Medium**).

| Finding ID | Finding Title | Rating | Linked Risks & Controls | Linked CAPAs / Waivers | Governance Alert |
|---|---|---|---|---|---|
| **`FND-001`** | Terminated Ghost Accounts Active Post-Exit & Manual Offboarding Handoff Failure | **Critical** | `RSK-001` / `CTL-002`, `CTL-003` | `CAPA-001` | Closure attempt blocked (`Rejected_Rework`); Overdue (-15d) |
| **`FND-002`** | Core ERP AP Segregation of Duties Design Gap & Vendor-Employee Overlap Red Flag | **Critical** | `RSK-003` / `CTL-004` | `CAPA-003` | Closure attempt blocked (`Rejected_Rework`); Overdue (-12d) |
| **`FND-003`** | Operational Resilience RTO Breach (`IBS-02`) & Material Vendor SPOF (`AST-016`) | **High** | `RSK-002`, `RSK-006` / `CTL-007`, `CTL-008` | `CAPA-002`, `CAPA-006` | `CAPA-002` silent slippage **+60 days** (unapproved) |
| **`FND-004`** | Qualified Vendor SOC 2 Type II, Unowned CUECs & Broker Portal MFA Gap | **High** | `RSK-004`, `RSK-005` / `CTL-005`, `CTL-009`, `CTL-010` | `CAPA-004`, `CAPA-005`, `EXC-001` | `CAPA-005` silent slippage **+45 days**; `CAPA-004` overdue (-8d) |
| **`FND-005`** | BPO Floor GPO/Physical/Training Drift & Orphaned BMIT Macro Governance Gaps | **Medium** | `RSK-008`, `RSK-009`, `RSK-010` / `CTL-012` to `CTL-015` | `CAPA-008`, `CAPA-009`, `CAPA-010` | `CAPA-008` silent slippage **+35 days**; 14/50 seats impacted |

*(Positive Assurance Note: Shadow IT/AI tools `AST-010` to `AST-013` were remediated via SWG blocks and independently verified `Closed` under `CAPA-007` by M. Gomez on `2026-11-30`. Centralized SIEM logging `CTL-018` and automated CAPA evidence gating `CTL-019` operated effectively during testing.)*

---

## 3. Detailed 5Cs Audit Findings & 5-Whys Root Cause Analysis

---

### FND-001 (Critical): Terminated Ghost Accounts Active Post-Exit & Manual Offboarding Handoff Failure
* **In-Scope Assets / IBS:** `AST-001` (Core ERP), `AST-002` (Claims ERP), `AST-003` (Policy CRM), `AST-005` (HRIS) / `IBS-01`, `IBS-02`, `IBS-04`.
* **Workpaper Trail:** `WP-201` (`R2`, `R3`, `R4` / `C2`, `C3`), `WP-202`, `WP-301`, `WP-302` (`[T1]`, `[T2]`, `[T5]`), `apps_script/evidence_gate_proof.png`.

#### 1. Condition (What Was Observed)
Reconciliation of 100% of Q4 HR terminations (`15` exits in `hr_terminations_q4.csv`) against the `2026-12-20` active ERP/CRM population (`30` raw rows; `28` Active after `TRIM()` hygiene) identified **6 terminated ghost accounts** remaining `Active` between **5 and 14 days post-termination**, all recording post-exit logins (**4 to 11 days after exit**):
* `USR-002` (`EMP-1002`, Carlo Bautista, **Involuntary** Claims Ops exit `2026-12-06`): Active **14 days** post-exit; last login `2026-12-17` (+11d).
* `USR-004` (`EMP-1004`, Maria Elena Dela Cruz-Santos, Voluntary Claims Ops exit `2026-12-08`): Active **12 days** post-exit; last login `2026-12-16` (+8d); **HR-to-ERP name mismatch** (`"Dela Cruz-Santos, Maria Elena"` vs. `"Maria E. Santos"`).
* `USR-005` (`EMP-1007`, Paolo Villanueva, Voluntary Finance AP exit `2026-12-10`): Active **10 days** post-exit; last login `2026-12-18` (+8d).
* `USR-006` (`EMP-1009`, Jose M. Reyes Jr., **Involuntary** IT Ops L2 exit `2026-12-11`): Active **9 days** post-exit; last login `2026-12-19` (+8d); **HR-to-ERP name mismatch** (`"Reyes, Jose M. Jr."` vs. `"Jose Reyes-Alvarez"`) AND trailing space in `Account_Status` (`"Active "`).
* `USR-007` (`EMP-1012`, Clarissa Mendoza, Voluntary Broker Ops exit `2026-12-13`): Active **7 days** post-exit; last login `2026-12-18` (+5d).
* `USR-008` (`EMP-1014`, Marco Soriano, Voluntary Policy Admin exit `2026-12-15`): Active **5 days** post-exit; last login `2026-12-19` (+4d).

Additionally, `CAPA-001` was submitted for closure without an `Evidence_URL` or `GRC_Verifier` and was automatically blocked and reverted to `Rejected_Rework` by `evidenceGate.gs` (`07_Audit_Trail_Log`, `2026-12-29T16:51:11Z`).

#### 2. Criteria (What Should Be)
* **ISO/IEC 27001:2022 Annex A.5.18** and **PCI-DSS v4.0.1 Req 8.2.6:** Access rights for terminated personnel must be revoked immediately upon termination (same day).
* **NIST CSF 2.0 PR.AA-01 & PR.AA-05**, **GDPR Art. 32**, **PH RA 10173 IRR Sec. 28**, and **APRA CPS 230 Para 25/28:** Identity lifecycles and periodic User Access Reviews (UARs) must rely on complete, accurate population extracts reconciled via unique immutable keys.

#### 3. Cause (5-Whys Root Cause Analysis)
1. *Why did 6 terminated employees keep active ERP/CRM sessions up to 14 days post-exit?* Because IT IAM never processed deprovisioning tickets for December exits (`HR-OFF-412` to `HR-OFF-417`).
2. *Why did IT IAM miss those tickets?* Because HR Ops sends termination notices via manual email attachments instead of an automated HRIS-to-IAM workflow.
3. *Why did quarterly UAR checks fail to catch `EMP-1004` and `EMP-1009`?* Because legacy UAR spreadsheets matched employees by display name rather than immutable `Employee_ID`, breaking on hyphenated surnames and suffixes.
4. *Why did raw ERP extract filtering also leak 2 Disabled accounts and a trailing space (`"Active "`)?* Because IT IAM ran ad-hoc CSV exports without standardized IPE query parameters or `TRIM()` hygiene checks.
5. *Root Cause:* **Absence of automated HRIS-to-IdP/ERP deprovisioning integration combined with weak detective UAR design (display-name matching and unvalidated IPE extracts).**

#### 4. Consequence (Risk & Business Impact)
Retaining active credentials for involuntary leavers, especially IT Support L2 (`EMP-1009`) and Claims/Finance staff (`EMP-1002`, `EMP-1007`), creates direct exposure to retaliatory data exfiltration, unauthorized claims manipulation, and immediate audit failure under PCI-DSS v4.0.1 Req 8.2.6 and PH RA 10173.

#### 5. Corrective Action Plan & Management Response
* **Action Owner:** IT IAM Lead (`CAPA-001`, Target Remediation: Immediate Emergency Revocation within 24 hours; Workflow Automation by `2027-01-12`).
* **Required Deliverables:**
  1. Immediately disable all 6 ghost accounts (`USR-002`, `USR-004`, `USR-005`, `USR-006`, `USR-007`, `USR-008`), revoke active tokens, and submit SIEM forensic review of all post-exit login activity (`2026-12-16` to `2026-12-19`).
  2. Replace manual HR email handoffs with an automated daily HRIS termination feed into IT IAM ticketing with same-day SLA alerting.
  3. Institutionalize `Employee_ID` + `TRIM()` IPE reconciliation (`WP-301` / `04_CAATs_Access_Audit`) for all monthly/quarterly UAR cycles.
* **Closure Gate:** Must upload deactivation screenshots and SIEM review summary to `PBC_Evidence_Vault` and obtain independent GRC verifier sign-off in `05_CAPA_and_Exceptions` (`CTL-019`).

---

### FND-002 (Critical): Core ERP AP Segregation of Duties Design Gap & Vendor-Employee Overlap Red Flag
* **In-Scope Assets / IBS:** `AST-001` (Core Finance ERP) / `IBS-04` (Finance AP & Settlement Clearing).
* **Workpaper Trail:** `WP-201` (`R5`, `R6`, `R7` / `C6`), `WP-202` (ToD FAIL), `WP-203` (`RACM-06`), `WP-302` (`[T3]`, `[T4]`), `apps_script/evidence_gate_proof.png`.

#### 1. Condition (What Was Observed)
Walkthrough inspection (`WP-202`) proved that `Core_Finance_ERP` (`AST-001`) contains **zero preventive Segregation of Duties (SoD) conflict rules** blocking a single user from holding both `Vendor_Master_Create` and `Payment_Approve` (Test of Design: **CRITICAL FAIL**). Substantive 100% population CAATs (`WP-302`) identified **2 active AP analysts** holding this toxic combination:
* `USR-011` (`EMP-2003`, Patricia Ramos, AP Analyst): Holds `AP_Analyst;Vendor_Master_Create;Payment_Approve`.
* `USR-016` (`EMP-2008`, Dennis Navarro, AP Senior): Holds `AP_Senior;Vendor_Master_Create;Payment_Approve`.

Crucially, cross-matching `Payroll_Bank_Token` and `Address_Block_Ref` against `Last_Vendor_Action_Log` uncovered a **direct fraud red flag (`[T3]+[T4]`)**: `EMP-2003` created vendor **`VND-309` ("Apex Office Synthetic")** using bank token **`SYN-BNK-7712`** and address block **`SYN-BLK-09C`**, both of which **identically match `EMP-2003`'s own payroll bank account and home address**.

Additionally, `CAPA-003` attempted closure using an unverified draft link with a blank `GRC_Verifier` field and was blocked (`Rejected_Rework`) by `evidenceGate.gs` (`2026-12-29T16:53:07Z`).

#### 2. Criteria (What Should Be)
* **ISO/IEC 27001:2022 Annex A.5.3 (Segregation of Duties)**, **NIST CSF 2.0 PR.AA-05**, **PCI-DSS v4.0.1 Req 7.2.1**, **APRA CPS 230 Para 26**, and **SOX ITGC AP Standards:** Incompatible duties (creating/editing vendor master data and approving disbursement payments) must be segregated via preventive system role controls and supported by independent vendor-to-payroll matching.

#### 3. Cause (5-Whys Root Cause Analysis)
1. *Why were 2 AP analysts able to hold both `Vendor_Master_Create` and `Payment_Approve`?* Because IT IAM granted both roles during peak month-end coverage requests without system rejection.
2. *Why did `Core_Finance_ERP` allow both roles on a single profile?* Because SoD conflict rulesets were never enabled during ERP deployment.
3. *Why did `EMP-2003` create a vendor matching her own bank token and address undetected?* Because AP vendor onboarding lacks an automated cross-check comparing new vendor bank/address fields against the HRIS payroll master file.
4. *Why was the conflict not caught earlier by Finance management?* Because Finance Controller relied on manual batch review rather than periodic SoD role-matrix CAATs.
5. *Root Cause:* **Missing preventive ERP SoD enforcement (`CTL-004` design gap) paired with zero automated vendor-to-payroll master data screening.**

#### 4. Consequence (Risk & Business Impact)
An insider holding both vendor creation and payment approval can establish fictitious shell vendors and self-approve fraudulent cash disbursements. Without immediate payment holds and forensic review of `VND-309`, Aegis faces direct financial loss, client settlement misstatement, and severe external audit qualification on `IBS-04`.

#### 5. Corrective Action Plan & Management Response
* **Action Owner:** Finance Controller with IT IAM Lead (`CAPA-003`, Target: Immediate Emergency Hold & Role Strip within 24 hours; ERP SoD Ruleset Live by `2027-01-10`).
* **Required Deliverables:**
  1. Immediately place a payment freeze on **`VND-309`**, open a confidential forensic audit of all historical invoices/payments tied to `VND-309` and `VND-314`, and notify the Audit and Risk Committee Chair.
  2. Strip `Payment_Approve` from `USR-011` (`EMP-2003`) and `Vendor_Master_Create` from `USR-016` (`EMP-2008`) to restore strict role separation.
  3. Enable native preventive SoD conflict rules inside `AST-001` and run monthly automated vendor-to-payroll bank/address matching via `04_CAATs_Access_Audit`.
* **Closure Gate:** Upload ERP SoD rule configuration screenshot, updated user role export (0 conflicts), and forensic clearance memo to `PBC_Evidence_Vault` for independent GRC verification (`CTL-019`).

---

### FND-003 (High): Operational Resilience RTO Impact Tolerance Breach (`IBS-02`) & Material Vendor SPOF (`AST-016`)
* **In-Scope Assets / IBS:** `AST-002` (Claims Settlement ERP), `AST-016` (CloudSync Data Relay) / `IBS-01`, `IBS-02`.
* **Workpaper Trail:** `GRC_Operating_Hub!01_Asset_IBS_Inventory`, `05b_Monthly_Slippage_Diff`, `WP-404` (`REG-001`).

#### 1. Condition (What Was Observed)
1. **RTO Impact Tolerance Breach (`AST-002` / `IBS-02`):** December DR failover testing for `Claims_Settlement_ERP` required **6.5 hours** to restore operations against an approved **4.0-hour** target impact tolerance (**+2.5 hours breach**, flagged `BREACH` in `01_Asset_IBS_Inventory`).
2. **Material Vendor Single Point of Failure (`AST-016`):** `CloudSync Data Relay` acts as the sole integration middleware serving both `IBS-01` (Policy Admin) and `IBS-02` (Claims Settlement) with no warm secondary relay or tested manual fallback.
3. **Silent Target-Date Slippage (`CAPA-002`):** Automated monthly snapshot diffing (`05b_Monthly_Slippage_Diff`) revealed that `CAPA-002`'s due date was pushed twice without Risk Committee approval: from `2026-11-30` to `2026-12-30` (+30d) and again to `2027-01-29` (+30d), totaling **+60 days of unapproved silent slippage**.

#### 2. Criteria (What Should Be)
* **APRA CPS 230 (Para 35, 41, 54):** Critical operations (`IBS-01`, `IBS-02`) must demonstrate tested recovery within defined impact tolerances, manage fourth-party concentration risk, and maintain tested exit/fallback plans for Material Service Providers.
* **ISO/IEC 27001:2022 Annex A.5.29, A.5.30, A.5.19** and **NIST CSF 2.0 RC.RP-01, GV.SC-06:** ICT readiness for business continuity must meet defined RTOs, and remediation schedule extensions require formal governance approval (`CTL-020`).

#### 3. Cause (5-Whys Root Cause Analysis)
1. *Why did `IBS-02` DR failover take 6.5 hours instead of <=4.0 hours?* Because database restoration required manual re-indexing after failover cutover.
2. *Why was manual re-indexing still part of the runbook?* Because replica indexing automation was deferred during last year's database upgrade and never re-tested until December.
3. *Why does `AST-016` remain a SPOF across two Critical IBS workflows?* Because integration routing grew organically without an architectural concentration-risk review under APRA CPS 230.
4. *Why did `CAPA-002` slip 60 days without Board visibility?* Because prior tracking overwrote target due dates in place without retaining immutable monthly baseline snapshots.
5. *Root Cause:* **Unautomated DR failover scripts, unmanaged vendor concentration architecture, and historical lack of immutable target-date slippage governance (now remediated via `05b_Monthly_Slippage_Diff`).**

#### 4. Consequence (Risk & Business Impact)
During a regional outage or middleware failure, Aegis Cebu would breach contractual SLA impact tolerances for Australian APRA-regulated clients across two Critical IBS services simultaneously, exposing the firm to regulatory findings, service credits, and contract termination risk.

#### 5. Corrective Action Plan & Management Response
* **Action Owner:** IT Infrastructure Lead (`CAPA-002` Target: `2027-01-29` with formal ARC sign-off; `CAPA-006` Target: `2027-01-20`).
* **Required Deliverables:**
  1. Automate database failover indexing on `AST-002`, execute a witnessed re-test proving RTO `<= 4.0 hours`, and upload the signed failover report to `PBC_Evidence_Vault` (closing `PBC-016`).
  2. Provision a warm secondary relay or documented batch-queue fallback for `AST-016` (`CloudSync`) and document a CPS 230 exit playbook (`CAPA-006`).
  3. Require formal Site Risk Committee approval for any future due-date extension beyond 7 days (`CTL-020`).

---

### FND-004 (High): Qualified Vendor SOC 2 Type II, Unowned CUECs & Broker Portal MFA Gap
* **In-Scope Assets / IBS:** `AST-017` (CloudLedger Clearing SaaS), `AST-014` (Third-Party Broker Portal) / `IBS-01`, `IBS-04`.
* **Workpaper Trail:** `WP-402` (`EXC-001`), `WP-403`, `05b_Monthly_Slippage_Diff`, `07_Audit_Trail_Log`.

#### 1. Condition (What Was Observed)
1. **Qualified SOC 2 Type II & Unowned CUECs (`AST-017`):** Independent review (`WP-403`) of CloudLedger's SOC 2 Type II report (`2025-11-01` to `2026-10-31`) identified a **Qualified Opinion on Change Management (`CC8.1` / `CHG-04`)** where **3 of 25 sampled production hotfixes** bypassed peer review and CAB approval. Furthermore, no bridge letter covered `2026-11-01` to `2026-12-31`, and **3 critical CUECs** (`CUEC-01` access revocation, `CUEC-02` SSO/IP restriction, `CUEC-03` daily clearing reconciliation) had **zero assigned internal owners** prior to this audit. In addition, `CAPA-005` incurred **+45 days of unapproved silent slippage** (`2026-12-15` -> `2027-01-29`).
2. **External Broker Portal MFA Gap (`AST-014`):** `AST-014` cannot enforce SSO or native MFA, creating a PCI-DSS v4.0.1 Req 8.4.2 and ISO 27001 A.8.5 gap. While GRC formalized a strict **90-day Risk Acceptance Memo (`EXC-001`, expiring `2027-03-27`)** with 6 layered compensating controls (`CC-01` to `CC-06`), `CAPA-004` is **8 days overdue** (`2026-12-22`) pending full verification evidence of all 6 controls.

#### 2. Criteria (What Should Be)
* **ISO/IEC 27001:2022 Annex A.5.22 & A.8.5**, **PCI-DSS v4.0.1 Req 8.4.2 & 12.8.4**, **APRA CPS 230 Para 25 & 51**, **GDPR Art. 28**, and **NIST CSF 2.0 GV.SC-09:** Material vendors must be continuously monitored for audit exceptions, all CUECs must be assigned and tested internally, and non-MFA exceptions require time-bound executive risk acceptance with verified compensating controls.

#### 3. Cause (5-Whys Root Cause Analysis)
1. *Why were 3 CloudLedger CUECs unowned despite holding a SOC 2 Type II report on file?* Because annual vendor reviews checked only whether a PDF report existed rather than reading the auditor opinion and Section 3 CUECs.
2. *Why did `CAPA-005` slip 45 days silently?* Because Vendor Risk Lead delayed escalating CUEC ownership disputes across IT IAM, SecOps, and Finance.
3. *Why does `AST-014` remain active without native MFA?* Because the external insurance broker controls the portal's software release cycle and immediate blocking would halt `IBS-01` client servicing.
4. *Why was `CAPA-004` overdue by 8 days?* Because evidence screenshots for all 6 layered compensating controls (`CC-01` to `CC-06`) had not yet been consolidated in `PBC_Evidence_Vault`.
5. *Root Cause:* **Checklist-style vendor report collection (without CUEC mapping or opinion analysis) and delayed operational evidence assembly for compensating controls.**

#### 4. Consequence (Risk & Business Impact)
Unapproved vendor production changes in `AST-017` could corrupt `IBS-04` clearing settlements without detection, while unverified compensating controls on `AST-014` leave restricted `IBS-01` client records vulnerable to credential-stuffing attacks and PCI-DSS v4.0.1 non-compliance.

#### 5. Corrective Action Plan & Management Response
* **Action Owners:** Vendor Risk Lead (`CAPA-005`, Target: `2027-01-15` CUEC verification / `2027-01-29` full close) and Broker Ops Manager (`CAPA-004` / `EXC-001`, Target: `2027-01-05` for `CC-01` to `CC-06` proof; Hard Waiver Expiry: `2027-03-27`).
* **Required Deliverables:**
  1. Obtain CloudLedger's signed Bridge Letter (`2026-11-01` to `2026-12-31`) and Git branch-protection proof; execute and document internal testing of `CUEC-01` (IT IAM), `CUEC-02` (SecOps), and `CUEC-03` (Finance Controller).
  2. Upload verification proof for all six `WP-402` compensating controls (`CC-01` to `CC-06`) into `PBC_Evidence_Vault` and enforce automated `slaExpiryAlerts.gs` 30-day/7-day alerts ahead of the `2027-03-27` hard waiver cap.

---

### FND-005 (Medium): BPO Floor Control Drift, Orphaned BMIT Macros & Governance Slippage
* **In-Scope Assets / IBS:** `AST-006` to `AST-009` (Orphaned BMIT Excel VBA Macros), `AST-015` (BPO Workstations), `AST-020` (Badge/CCTV), `AST-005` (Training Records) / `IBS-02`, `IBS-03`, `IBS-04`.
* **Workpaper Trail:** `WP-303`, `01_Asset_IBS_Inventory`, `05b_Monthly_Slippage_Diff`.

#### 1. Condition (What Was Observed)
1. **BPO Floor Inspection Exceptions (`WP-303`):** Across 50 sampled workstations (`16.7%` of the 300-seat floor), **14 unique seats (28.0%)** exhibited at least one exception:
   * **GPO Screen-Lock Drift (`CTL-013`):** **4 of 50 workstations (8.0%)** violated the 5-minute timeout (`WS-CEB-014` 30m, `WS-CEB-027` Disabled, `WS-CEB-039` 15m, `WS-CEB-046` 20m).
   * **Clean-Desk Violations (`CTL-014`):** **2 of 50 workstations (4.0%)** had visible notes/scripts (`WS-CEB-014` sticky note on bezel; `WS-CEB-046` printed call script left on desk).
   * **Unsigned Night Visitor Logs (`CTL-014`):** **3 of 50 checks (6.0% overall; 23.1% of 13 Night-shift checks)** lacked escort signatures or sign-out timestamps (`CHK-018` Zone-B, `CHK-033` Zone-C, `CHK-048` Zone-D).
   * **Overdue Awareness Training (`CTL-015`):** **7 of 50 staff (14.0%)** were overdue 8 to 31 days on phishing, PCI-DSS, or PH RA 10173 refreshers (`EMP-3005`, `EMP-3012`, `EMP-3019`, `EMP-3026`, `EMP-3034`, `EMP-3041`, `EMP-3049`).
2. **Orphaned BMIT Excel Macros (`CTL-012`):** 4 operational Excel VBA macros (`AST-006` to `AST-009`) had no named business owners, version control, or integrity checks, and `CAPA-008` experienced **+35 days of unapproved silent slippage** (`2026-12-01` -> `2027-01-05`).

#### 2. Criteria (What Should Be)
* **ISO/IEC 27001:2022 Annex A.5.9, A.6.3, A.7.7, A.8.1**, **PCI-DSS v4.0.1 Req 8.2.8, 9.3.3, 12.6.1**, and **PH RA 10173 IRR Sec. 26-28:** Endpoints must enforce automatic 5-minute session locks, physical visitor logs must be 100% signed, annual privacy/security training must remain current, and all End-User Computing (EUC/BMIT) tools must have assigned owners and change control.

#### 3. Cause (5-Whys Root Cause Analysis)
1. *Why did 4 workstations drift from the 5-minute screen lock?* Because re-imaged endpoints (`WS-CEB-039`) were not automatically placed into the hardened Active Directory OU and local power settings were not locked (`WS-CEB-027`).
2. *Why did 100% of unsigned visitor log failures occur on the Night shift?* Because night-shift guards and floor leads had no morning handover reconciliation against badge-reader logs (`AST-020`).
3. *Why did overdue training reach 14.0%?* Because LMS reminder emails lacked automated 14-day team-lead escalation.
4. *Why did 4 BMIT Excel macros become orphaned and slip 35 days?* Because original macro authors departed without an EUC ownership transfer step in HR offboarding.
5. *Root Cause:* **Decentralized operational handoffs across IT re-imaging, night-shift facilities supervision, LMS escalation, and EUC/BMIT ownership transfers.**

#### 4. Consequence (Risk & Business Impact)
Unlocked BPO endpoints, unescorted night contractors, and overdue privacy training heighten insider shoulder-surfing and phishing risk on a 300-seat shared floor, while unowned BMIT macros risk silent formula corruption in claims and AP batch calculations.

#### 5. Corrective Action Plan & Management Response
* **Action Owners:** Operations Manager (`CAPA-008`, Target: `2027-01-05`), Facilities & IT Ops (`CAPA-009`, Overdue -2d -> Immediate Closure Target: `2027-01-04`), and HR Compliance Lead (`CAPA-010`, Target: `2027-01-06`).
* **Required Deliverables:**
  1. Re-bind all 300 floor workstations to the hardened `BPO-Floor-Locked` OU, disable local power-timeout overrides, institute daily 7:00 AM night-visitor log reconciliation, and run a follow-up 25-seat spot check (`CAPA-009`).
  2. Enforce mandatory completion for all 7 overdue staff and activate automated 14-day manager escalations in the LMS (`CAPA-010`).
  3. Assign named owners and migrate/lock formulas for `AST-006` to `AST-009` with version-controlled templates (`CAPA-008`).

---

## 4. Audit Sign-Off & External Audit Readiness Gate
Closure of **Critical findings `FND-001` (`CAPA-001`) and `FND-002` (`CAPA-003`)** is mandatory before external client auditors arrive. Every finding above is tracked live inside `GRC_Operating_Hub!05_CAPA_and_Exceptions` under automated `evidenceGate.gs` enforcement (`CTL-019`) and escalated in the Board Risk Committee Pack (`workpapers/05_Executive_Reporting/Board_Risk_Committee_Pack.pdf`).

* **Prepared By:** Internal Audit & GRC Readiness Lead | **Date:** `2026-12-30`
* **Reviewed By:** Audit and Risk Committee Chair (Pending Board Pack Briefing)
