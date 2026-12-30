# WP-301: Information Produced by Entity (IPE) Completeness and Accuracy Log

## 1. Document Control & Audit Objective
| Field | Value |
|---|---|
| **Workpaper ID** | `WP-301` |
| **Client Environment** | Aegis Shared Services Cebu (300-Seat BPO & Financial Services Hub) |
| **Linked Controls & PBCs** | `CTL-002`, `CTL-003`, `CTL-004`, `CTL-013`, `CTL-014`, `CTL-015` / `PBC-008`, `PBC-009`, `PBC-010`, `PBC-012` |
| **Fieldwork Baseline Date** | 2026-12-29 |
| **Audit Objective** | Independently validate completeness, accuracy, extraction parameters, and data hygiene of all system-generated reports prior to executing CAATs fieldwork (`WP-302`) and floor testing (`WP-303`). |

---

## 2. IPE Verification Summary Matrix
| Extract File (`raw_extracts/`) | Source System (`AST-`) | Extract As-Of Date | Verified Data Rows (Excl. Header) | Control Total / Parameters Checked | Data Hygiene Quirks Identified | IPE Verdict |
|---|---|---|---|---|---|---|
| `hr_terminations_q4.csv` | Enterprise HRIS (`AST-005`) | `2026-12-20` | **15** (16 lines incl. header) | Filter: `Status = Terminated`, Q4 exit range `2026-10-14` to `2026-12-15` (13 Voluntary, 2 Involuntary); unique `Employee_ID` count = 15. | 4 mixed-case `Department` entries (`CLAIMS OPS`, `claims ops`, `finance ap`, `POLICY ADMIN`); 1 trailing space in `HR_Full_Name` (`"Villanueva, Paolo "`); 2 hyphenated/suffix name variants (`EMP-1004`, `EMP-1009`). | **Verified (Normalize Before Join)** |
| `erp_crm_active_users.csv` | Core ERP, Claims ERP, Policy CRM (`AST-001`, `AST-002`, `AST-003`) | `2026-12-20` | **30** (31 lines incl. header) | Requested filter: `Account_Status = Active`; unique `User_ID` = 30; unique `Employee_ID` = 30. | **2 `Disabled` rows leaked** into the "active" extract (`USR-001`/`EMP-1001`, `USR-003`/`EMP-1003`); **1 trailing space** on `Account_Status` (`"Active "` on `USR-006`/`EMP-1009`); 2 department casing anomalies; 1 lowercase display name (`tricia.lopez`). | **Verified With Exception (Filter & TRIM Required)** |
| `bpo_floor_healthcheck_sample.csv` | BPO Floor Inspection & MDM (`AST-015`, `AST-020`) | `2026-12-18` | **50** (51 lines incl. header) | Stratified sample across 4 floor zones (`Zone-A`: 12, `Zone-B`: 13, `Zone-C`: 12, `Zone-D`: 13) and 3 shifts (`Day`: 20, `Mid`: 17, `Night`: 13). | 3 `Shift` casing anomalies (`CHK-012` `night`, `CHK-033` `NIGHT`, `CHK-048` `night`). | **Verified (Normalize Shift Casing)** |
| `rcsa_snapshots_oct_nov_dec.csv` | `GRC_Operating_Hub` RCSA Archive (`CTL-020`) | `2026-12-20` | **30** (31 lines incl. header) | 10 unique CAPAs (`CAPA-001` to `CAPA-010`) x 3 monthly cutoffs (`2026-10-31`, `2026-11-30`, `2026-12-20`). | Intentional blank `Evidence_URL` and `GRC_Verifier` cells preserved for `evidenceGate.gs` and monthly slippage diff testing. | **Verified (Ready for Testing)** |

---

## 3. Critical IPE Findings Impacting CAATs Design (`WP-302`)
Performing IPE completeness and accuracy verification before running formulas prevented **three silent false negatives** that would have broken a naive spreadsheet audit:

1. **Trailing Whitespace Trap on `USR-006` (`EMP-1009`, Involuntary Exit):**
   * In `erp_crm_active_users.csv`, row 7 (`USR-006`, Jose Reyes-Alvarez, IT Support L2) carries `Account_Status = "Active "` (with a trailing space).
   * **Audit Impact:** A standard `COUNTIFS(..., "Active")` or `IF(H7="Active", ...)` without `TRIM()` silently excludes this involuntary-exit IT L2 ghost account. Wrapping status checks in `=TRIM(H2)` fixes the leak and correctly reconciles **28 Active** + **2 Disabled** = **30 total ERP rows**.
2. **Leaked Disabled Records Inside "Active" User Export:**
   * IT IAM exported 30 rows under the filename `erp_crm_active_users.csv`, yet **2 records** (`USR-001` / `EMP-1001` and `USR-003` / `EMP-1003`) have `Account_Status = Disabled` and pre-termination `Last_Login_Date` values (`2026-10-13` and `2026-10-27`).
   * **Audit Impact:** These 2 rows confirm timely revocation for October exits and must be isolated with tickmark `[T5]` rather than counted as ghost accounts or included in the 25-item active user sample test.
3. **Display-Name Format Divergence (Why `Employee_ID` Is Mandatory):**
   * Legacy quarterly UAR reviews (`CTL-003`) matched HR spreadsheets to ERP extracts by employee name. IPE inspection proves name-matching fails on **2 terminated ghost accounts**:
     * `EMP-1004`: HR lists `"Dela Cruz-Santos, Maria Elena"` vs. ERP `"Maria E. Santos"`.
     * `EMP-1009`: HR lists `"Reyes, Jose M. Jr."` vs. ERP `"Jose Reyes-Alvarez"`.
   * **Audit Impact:** All `WP-302` reconciliations join strictly on immutable **`Employee_ID`** (cross-checked by `Corporate_Email`) via `XLOOKUP` and `COUNTIFS`, guaranteeing 100% ghost-account detection.

---

## 4. Population Reconciliation Sign-Off
* **HR Terminations Control Total:** `15` raw rows = `15` unique terminated employees (`8` present in ERP extract: `6` Active ghosts + `2` properly Disabled; `7` absent from ERP extract, confirming no active ERP profile).
* **ERP Extract Control Total:** `30` raw rows = `28` Active accounts (after `TRIM()`) + `2` Disabled leaked rows (`100%` reconciled).
* **Prepared By:** Internal Audit & GRC Readiness Lead | **Date:** `2026-12-29`
