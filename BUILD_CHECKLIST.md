# GRC Compliance Program - 7-Day Build Checklist

- **Repository:** `grc-compliance-program` (Public, MIT)
- **Drive Workspace:** `/MyDrive/grc-compliance-program/`
- **Sprint Window:** Sat, Dec 26, 2026 to Sun, Jan 3, 2027 (3:00 PM - 5:00 PM Asia/Manila; Dec 31 & Jan 1 OFF)
- **Shutdown Rule:** 4:55 PM update checklist, commit, `git push`, hard stop at 5:00 PM.

## Day 1 (Sat, Dec 26) - M0 + M1: Setup, Asset/IBS Inventory & Control Crosswalk
- [x] Initialize public GitHub repo `grc-compliance-program` with 5-folder audit taxonomy and `.gitignore`
- [x] Create matching Google Drive folder `/MyDrive/grc-compliance-program/` + `PBC_Evidence_Vault/` subfolder
- [x] Save `BUILD_CHECKLIST.md` and `docs/PROJECT_SPEC.md`
- [x] Save all 4 zero-PII messy CSV extracts into `workpapers/03_Fieldwork_and_CAATs/raw_extracts/`
- [x] Create Google Sheet `GRC_Operating_Hub` with Tabs `01_Asset_IBS_Inventory` (20 assets) and `02_Control_Crosswalk` (20 unified controls)
- [x] **Gate 1:** Zero orphan IDs (`AST-`, `IBS-`, `CTL-`); `IBS-02` 6.5h vs. 4.0h RTO breach and `AST-016` SPOF flagged

## Day 2 (Sun, Dec 27) - M2 + TPRM: Risk Register, Reg Horizon, SOC 2 & Exception Memo
- [x] Populate Tab `03_Risk_RCSA_Register` (15-20 Cause/Event/Impact risks, 5x5 Inherent vs. Residual)
- [x] Populate Tab `06_Reg_Horizon_and_PBC` (GDPR/TCPA/CPS 230 horizon scan + 20-item PBC tracker)
- [x] Write `workpapers/04_Findings_Exceptions_and_CAPA/WP-402_Risk_Acceptance_Memo_Broker_Portal.md` (`AST-014`)
- [x] Write `workpapers/04_Findings_Exceptions_and_CAPA/WP-403_Vendor_SOC2_TypeII_CUEC_Review.md` (`AST-017`)
- [x] Write `workpapers/04_Findings_Exceptions_and_CAPA/WP-404_Regulatory_Horizon_Scan_GDPR_TCPA_CPS230.md`
- [x] **Gate 2:** Every `RSK-` row maps cleanly to valid `AST-` and `CTL-` IDs; WP-402/403/404 committed

## Day 3 (Mon, Dec 28) - M3: Charter, 4-Role Swimlane, Walkthrough & RACM
- [x] Draft `workpapers/01_Planning_and_Scope/WP-101_Audit_Charter_and_Scope.md`
- [x] Draft `workpapers/01_Planning_and_Scope/WP-102_Independence_and_Three_Lines_Check.md`
- [x] Draw `WP-201_JML_and_AP_Control_Swimlane` in draw.io (4 roles, `R1-R8`, `C1-C8`) and export `.drawio`, `.vsdx`, `.png`
- [x] Complete `workpapers/02_Process_Maps_and_RACM/WP-202_Walkthrough_ToD_vs_ToE_Summary.md`
- [x] Complete `workpapers/02_Process_Maps_and_RACM/WP-203_RACM_and_Control_Crosswalk.xlsx`
- [x] **Gate 3:** All 3 swimlane export formats committed; AP SoD design gap and offboarding handoff gap isolated in RACM

## Day 4 (Tue, Dec 29) - M4: IPE Log, Access CAATs & BPO Floor Health Check
- [x] Document `workpapers/03_Fieldwork_and_CAATs/WP-301_IPE_Completeness_and_Accuracy_Log.md`
- [x] Build Tab `04_CAATs_Access_Audit` and export `WP-302_User_Access_and_SoD_CAATs_Workpaper.xlsx` (XLOOKUP/COUNTIFS + tickmarks + 25-item sample)
- [x] Complete `workpapers/03_Fieldwork_and_CAATs/WP-303_BPO_Floor_Physical_and_CleanDesk_Checklist.md`
- [x] **Gate 4:** 100% raw extract rows reconciled; 6 ghost accounts, 2 AP SoD conflicts, 1 vendor-employee overlap, 4 GPO drift units, 3 unsigned night logs, and 14.0% overdue training documented
  
## Day 5 (Wed, Dec 30 - Rizal Day) - M5: CAPA Hub, Slippage Diff & Apps Script Gate
- [x] Populate Tab `05_CAPA_and_Exceptions`, Tab `05b_Monthly_Slippage_Diff`, and Tab `07_Audit_Trail_Log`
- [x] Bind `evidenceGate.gs` (`onEdit` blocker) and `slaExpiryAlerts.gs` (daily dedup trigger) to `GRC_Operating_Hub`
- [x] Run live test blocking 2 High CAPA paper-compliance closures (`CAPA-001`, `CAPA-003`) and capture proof screenshot
- [x] Export `.gs` files to `apps_script/`
- [x] **Gate 5:** Screenshot verifies auto-revert to `Rejected_Rework` + `07_Audit_Trail_Log` entry; 3 silent date pushes flagged via formulas

## Holiday Pause (Thu, Dec 31 & Fri, Jan 1)
- [x] Full days OFF (New Year's Eve & New Year's Day)

## Day 6 (Sat, Jan 2) - M6: 5Cs Internal Audit Report, Operating SOP & ADRs
- [x] Write `workpapers/04_Findings_Exceptions_and_CAPA/WP-401_Internal_Audit_5Cs_Findings_Report.md` (5 formal 5Cs findings + 5-Whys RCA)
- [x] Write `docs/GRC_OPERATING_SOP.md`
- [x] Write `docs/GOVERNANCE_TRADEOFFS.md` (3 ADRs)
- [x] **Gate 6:** All 5 findings enforce Criteria/Condition/Cause/Consequence/Corrective Action with owners and target dates

## Day 7 (Sun, Jan 3) - M7: Looker Studio Dashboard, 6-Slide Board Pack & Ship
- [x] Connect `GRC_Operating_Hub` live to Looker Studio (2-page Executive KRI & Slippage Dashboard) and save screenshots in `looker_studio/screenshots/`
- [x] Write `docs/METRIC_DICTIONARY_KRI_KPI.md` (5 KRIs + 2 KPIs with RAG thresholds)
- [x] Export 6-slide `workpapers/05_Executive_Reporting/Board_Risk_Committee_Pack.pdf` and `GRC_Operating_Hub_Snapshot.xlsx`
- [x] Polish `README.md` with live Looker Studio link and verified audit counts
- [x] **Gate 7:** All 5 audit folders complete and pushed to `main` (ready for Step C Packaging)
