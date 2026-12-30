# WP-202: Process Walkthrough Summary (Test of Design vs. Test of Operating Effectiveness)

## 1. Document Control
| Field | Value |
|---|---|
| **Workpaper ID** | `WP-202` |
| **Linked Swimlane & RACM** | `WP-201_JML_and_AP_Control_Swimlane` / `WP-203_RACM_and_Control_Crosswalk.xlsx` |
| **Processes Walked Through** | Process A: Joiner-Mover-Leaver (JML) Offboarding (`AST-005` -> `AST-001/002/003`); Process B: Accounts Payable Vendor Master & Payment Approval (`AST-001`) |
| **Walkthrough Method** | Inquiry of process owners, observation of live screens/exports, and inspection of 1 end-to-end sample transaction per workflow |
| **Walkthrough Date** | 2026-12-28 |

---

## 2. Walkthrough Methodology: ToD vs. ToE Distinction
* **Test of Design (ToD):** Evaluates whether a control, as designed on paper and configured in the system, is capable of preventing or detecting a material risk if operated as intended. **If ToD fails (Design Gap), performing full ToE sampling is inefficient because the control cannot succeed even if followed 100% of the time.**
* **Test of Operating Effectiveness (ToE):** Evaluates whether a properly designed control actually operated consistently across the audit period (verified in CAATs fieldwork `WP-302`).

---

## 3. Process A Walkthrough: JML Offboarding (`HR -> IT IAM -> GRC`)
* **End-to-End Trace Observed:** Observed offboarding record `HR-OFF-401` (`EMP-1001`, Voluntary exit on `2026-10-14`). HR Ops logged the exit in Enterprise HRIS (`AST-005`), manually emailed a termination spreadsheet/ticket to IT IAM, and IT IAM manually disabled `USR-001` in `Claims_Settlement_ERP`.
* **Control Evaluation:**
  * **Swimlane Risks Mapped:** `R1` (Unapproved provisioning), `R2` (HR-to-IT manual offboarding handoff delay), `R3` (Incomplete quarterly UAR population / name-format mismatch), `R4` (Ghost accounts retaining post-exit access).
  * **Swimlane Controls Mapped:** `C1` (`CTL-001` Role-based approval), `C2` (`CTL-002` Same-day revocation), `C3` (`CTL-003` Quarterly UAR + IPE verification), `C4` (`CTL-018` Centralized SIEM login monitoring).
* **ToD Result:** **Partially Effective (Handoff Fragility Noted).** While the policy mandates same-day revocation upon ticket receipt (`CTL-002`), the absence of an automated HRIS-to-IdP webhook creates a manual email handoff bottleneck (`R2`). Furthermore, quarterly UAR matching by display name rather than immutable `Employee_ID` fails when hyphenated or middle-initial names differ (`R3`).
* **Planned ToE Action (`WP-302`):** Reconcile 100% of Q4 HR terminations (`15` records in `hr_terminations_q4.csv`) against `erp_crm_active_users.csv` (`30` records) using `Employee_ID` and corporate email keys after IPE completeness verification (`WP-301`).

---

## 4. Process B Walkthrough: Finance AP Vendor Creation & Payment Approval (`AST-001`)
* **End-to-End Trace Observed:** Observed Finance AP onboarding and payment release workflow inside `Core_Finance_ERP` (`AST-001`). Requested Finance Controller and IT IAM to demonstrate system role permissions for AP Analysts (`USR-011` / `EMP-2003` and `USR-016` / `EMP-2008`).
* **Critical Design Failure Observed Live:**
  * During role-matrix inspection, `Core_Finance_ERP` (`AST-001`) had **no system-enforced Segregation of Duties (SoD) conflict rule** preventing a single user profile from holding both `Vendor_Master_Create` and `Payment_Approve` simultaneously (`R6`).
  * Furthermore, AP vendor onboarding does not cross-check new vendor bank tokens or physical addresses against the employee payroll master file (`R7`).
* **Swimlane Risks & Controls Mapped:** `R5` (Unverified vendor onboarding), `R6` (Toxic AP SoD combination), `R7` (Fictitious vendor / employee bank-address overlap), `R8` (Paper-compliance CAPA closure without evidence). Controls: `C5` (`CTL-001`), `C6` (`CTL-004` Preventive AP SoD), `C7` (`CTL-019` Evidence-Gated CAPA Closure), `C8` (`CTL-020` Monthly RCSA Slippage Diff).
* **ToD Result:** **FAIL - Critical Design Gap (`CTL-004`).** Because the ERP permits toxic role assignment without automated block or mandatory dual-approval workflow, control design is ineffective.
* **Planned Substantive / CAATs Action (`WP-302`):** Skip reliance on preventive SoD control; run 100% population CAATs query on `erp_crm_active_users.csv` to identify every user holding both `Vendor_Master_Create` and `Payment_Approve`, and inspect `Last_Vendor_Action_Log` for payroll bank token or address overlaps.

---

## 5. Consolidated Walkthrough Verdict Matrix
| Process | Control Ref | Swimlane Tags | Test of Design (ToD) | Test of Operating Effectiveness (ToE) Plan | Escalation Status |
|---|---|---|---|---|---|
| JML Provisioning | `CTL-001` | `R1` / `C1` | **Effective** | Confirm manager approval in 25-item sample (`WP-302`) | Standard Testing |
| JML Offboarding Revocation | `CTL-002` | `R2`, `R4` / `C2` | **Weak Design (Manual Handoff)** | 100% Q4 termination-to-ERP CAATs reconciliation (`WP-302`) | High Priority (`CAPA-001`) |
| Quarterly UAR & IPE | `CTL-003` | `R3` / `C3` | **Weak Design (Name-Match Flaw)** | Full IPE log (`WP-301`) + `Employee_ID` CAATs (`WP-302`) | High Priority (`CAPA-001`) |
| AP Vendor vs Payment SoD | `CTL-004` | `R5`, `R6`, `R7` / `C6` | **Design Gap (FAIL)** | Substantive 100% role & bank-token overlap CAATs (`WP-302`) | Critical Escalation (`CAPA-003`) |
| CAPA Evidence & Slippage Gate | `CTL-019`, `CTL-020` | `R8` / `C7`, `C8` | **Effective (Automated Gate)** | Live Apps Script block test & Oct-Dec diff test (`05b_Monthly_Slippage_Diff`) | Enforced via `evidenceGate.gs` |
