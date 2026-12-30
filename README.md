# Enterprise GRC & Internal Audit Compliance Program: Aegis Shared Services Cebu

A complete, end-to-end **Governance, Risk, Compliance (GRC), and Internal Audit** program built on a **Pure-GRC Free Stack** (Google Sheets, Google Apps Script, draw.io, Excel CAATs, and Looker Studio / Google Data Studio) for a fictional Cebu-based shared services and BPO operation (**Verified Baseline Cutoff: `2026-12-30`**).

Rather than static policy templates, this program embeds **8 real-world governance failures** (including post-exit ghost accounts, AP Segregation of Duties (SoD) conflicts with a vendor-employee fraud red flag, an APRA CPS 230 RTO breach, silent CAPA target-date slippage, and paper-compliance closure attempts) and catches them using live formulas, CAATs reconciliation, and automated Apps Script enforcement.

---

## Live Executive Dashboard & Operating Hub

- **Live Interactive Executive Dashboard (Looker Studio / Google Data Studio):** [Open Live Executive KRI & Slippage Dashboard](https://datastudio.google.com/reporting/2b68544f-d2e5-4dff-b981-9a64063524e8)
- **Executive Board Pack (5-Slide PDF):** [`workpapers/05_Executive_Reporting/Board_Risk_Committee_Pack.pdf`](workpapers/05_Executive_Reporting/Board_Risk_Committee_Pack.pdf)
- **Operating Hub Snapshot (Excel):** [`workpapers/05_Executive_Reporting/GRC_Operating_Hub_Snapshot.xlsx`](workpapers/05_Executive_Reporting/GRC_Operating_Hub_Snapshot.xlsx)
- **Core Governance Docs:** [`PROJECT_SPEC.md`](docs/PROJECT_SPEC.md) | [`GRC_OPERATING_SOP.md`](docs/GRC_OPERATING_SOP.md) | [`GOVERNANCE_TRADEOFFS.md`](docs/GOVERNANCE_TRADEOFFS.md) | [`METRIC_DICTIONARY_KRI_KPI.md`](docs/METRIC_DICTIONARY_KRI_KPI.md)

---

## Executive Baseline Scorecard (As-Of 2026-12-30)

- **Enterprise Risk Posture:** **18** scored risks (**3** Critical, **2** High, **8** Medium, **5** Low) across 20 assets and 4 Critical Important Business Services (`IBS-01` to `IBS-04`).
- **Key Risk Indicators (KRIs):** `KRI-01` Ghost Accounts = **6** (RED) | `KRI-02` AP SoD Conflicts = **2** + 1 bank/address overlap (RED) | `KRI-03` Critical IBS RTO Breaches = **1** (`IBS-02`: 6.5h vs. 4.0h, RED) | `KRI-04` Unapproved Silent CAPA Slippages = **3** (`CAPA-002` +60d, `CAPA-005` +45d, `CAPA-008` +35d, RED) | `KRI-05` Blocked Paper-Compliance Closures = **2** (`CAPA-001`, `CAPA-003`, RED).
- **Key Performance Indicators (KPIs):** `KPI-01` External Audit PBC Readiness = **95.0%** (`19 / 20` Ready, GREEN) | `KPI-02` Unified Control Effectiveness Rate = **40.0%** (`8 / 20` Effective, RED).

---

## Regulatory & Framework Alignment (6 Frameworks: "Test Once, Comply Many")

| Framework / Regulation | Primary Coverage in Program |
| :--- | :--- |
| **ISO/IEC 27001:2022** | Asset Inventory (`AST-001` to `AST-020`), Access Control (`CTL-001` to `CTL-005`), Physical/Clean-Desk ([`WP-303`](workpapers/03_Fieldwork_and_CAATs/WP-303_BPO_Floor_Physical_and_CleanDesk_Checklist.md)), Internal Audit ([`WP-401`](workpapers/04_Findings_Exceptions_and_CAPA/WP-401_Internal_Audit_5Cs_Findings_Report.md)) |
| **NIST CSF 2.0** | Govern/Identify/Protect/Detect/Respond/Recover control crosswalk (`02_Control_Crosswalk`) & Risk Register (`03_Risk_RCSA_Register`) |
| **APRA CPS 230** | Critical Important Business Services (`IBS-01` to `IBS-04`), RTO tolerance testing (`IBS-02` 6.5h vs. 4.0h breach), Material Service Provider SOC 2 review ([`WP-403`](workpapers/04_Findings_Exceptions_and_CAPA/WP-403_Vendor_SOC2_TypeII_CUEC_Review.md)) |
| **EU GDPR & PH RA 10173** | 72-Hour Data Breach Notification & DSAR Escalation SOP ([`docs/GRC_OPERATING_SOP.md`](docs/GRC_OPERATING_SOP.md)), Shadow AI governance (`CAPA-007`), Privacy training ([`WP-303`](workpapers/03_Fieldwork_and_CAATs/WP-303_BPO_Floor_Physical_and_CleanDesk_Checklist.md)) |
| **PCI-DSS v4.0.1** | MFA enforcement & 90-day compensating-control risk acceptance (`EXC-001` / [`WP-402`](workpapers/04_Findings_Exceptions_and_CAPA/WP-402_Risk_Acceptance_Memo_Broker_Portal.md)), 365-day SIEM log retention (`AST-018`) |
| **IIA Standards & SOX ITGC** | Audit Charter ([`WP-101`](workpapers/01_Planning_and_Scope/WP-101_Audit_Charter_and_Scope.md)), Three Lines Independence Check ([`WP-102`](workpapers/01_Planning_and_Scope/WP-102_Independence_and_Three_Lines_Check.md)), IPE Completeness/Accuracy Proof ([`WP-301`](workpapers/03_Fieldwork_and_CAATs/WP-301_IPE_Completeness_and_Accuracy_Log.md)), 5Cs Audit Report ([`WP-401`](workpapers/04_Findings_Exceptions_and_CAPA/WP-401_Internal_Audit_5Cs_Findings_Report.md)) |

---

## Verified Audit Findings & Live Control Metrics (Q4 2026)

| Domain | Verified Metric / Exception Caught | Workpaper / System Proof |
| :--- | :--- | :--- |
| **Identity & Access CAATs** | **6** post-exit ghost accounts active 5 to 14 days (including **2** hyphenated/suffix name mismatches caught via immutable `Employee_ID` `XLOOKUP`) + **2** leaked Disabled rows | [`WP-301`](workpapers/03_Fieldwork_and_CAATs/WP-301_IPE_Completeness_and_Accuracy_Log.md), [`WP-302.xlsx`](workpapers/03_Fieldwork_and_CAATs/WP-302_User_Access_and_SoD_CAATs_Workpaper.xlsx) |
| **Finance AP SoD & Fraud** | **2** AP analysts holding `Vendor_Master_Create` + `Payment_Approve` (`EMP-2003`, `EMP-2008`); **1** employee-vendor bank/address overlap (`EMP-2003` / `VND-309`) | [`WP-202`](workpapers/02_Process_Maps_and_RACM/WP-202_Walkthrough_ToD_vs_ToE_Summary.md), [`WP-302.xlsx`](workpapers/03_Fieldwork_and_CAATs/WP-302_User_Access_and_SoD_CAATs_Workpaper.xlsx) |
| **Operational Resilience** | `IBS-02` Claims Settlement DR failover **6.5h vs. 4.0h** RTO (`BREACH`); `AST-016` CloudSync flagged as unmitigated **SPOF** | `01_Asset_IBS_Inventory`, [`WP-401`](workpapers/04_Findings_Exceptions_and_CAPA/WP-401_Internal_Audit_5Cs_Findings_Report.md) |
| **Evidence-Gated CAPA** | **2 / 2 (100%)** unverified closure attempts (`CAPA-001`, `CAPA-003`) auto-reverted to `Rejected_Rework`; **6** High-CAPA SLA alerts logged with daily deduplication | [`evidenceGate.gs`](apps_script/evidenceGate.gs), [`slaExpiryAlerts.gs`](apps_script/slaExpiryAlerts.gs) |
| **Silent Slippage Detection** | **3** unapproved target-date pushes flagged via pure-Sheets `XLOOKUP` diff (`CAPA-002` +60d, `CAPA-005` +45d, `CAPA-008` +35d) | `05b_Monthly_Slippage_Diff`, [`WP-401`](workpapers/04_Findings_Exceptions_and_CAPA/WP-401_Internal_Audit_5Cs_Findings_Report.md) |
| **BPO Floor Health Check** | 50-seat sample: **4** GPO screen-lock drift units (8.0%), **3** unsigned night visitor logs (23.1% of Night), **2** clean-desk fails, **14.0%** overdue training | [`WP-303`](workpapers/03_Fieldwork_and_CAATs/WP-303_BPO_Floor_Physical_and_CleanDesk_Checklist.md) |
| **TPRM & PBC Readiness** | Qualified SOC 2 Type II (`AST-017`, `CC8.1`) + **3** CUECs assigned; **90-day** MFA waiver (`EXC-001`); **19 / 20 (95.0%)** PBC Ready; **8 / 20 (40.0%)** Controls Effective | [`WP-402`](workpapers/04_Findings_Exceptions_and_CAPA/WP-402_Risk_Acceptance_Memo_Broker_Portal.md), [`WP-403`](workpapers/04_Findings_Exceptions_and_CAPA/WP-403_Vendor_SOC2_TypeII_CUEC_Review.md), [`WP-404`](workpapers/04_Findings_Exceptions_and_CAPA/WP-404_Regulatory_Horizon_Scan_GDPR_TCPA_CPS230.md) |

---

## Visual Proof Gallery

### 1. 4-Role JML Offboarding & Finance AP Control Swimlane (`WP-201`)
![JML and AP Control Swimlane](workpapers/02_Process_Maps_and_RACM/WP-201_JML_and_AP_Control_Swimlane.png)

### 2. Automated Evidence-Gate & Daily SLA Audit Trail (`07_Audit_Trail_Log`)
![Apps Script Evidence Gate Proof](apps_script/evidence_gate_proof.png)

### 3. Looker Studio Executive KRI & Slippage Dashboard
**[Launch Live Interactive Executive Dashboard (Looker Studio / Google Data Studio)](https://datastudio.google.com/reporting/2b68544f-d2e5-4dff-b981-9a64063524e8)**

![Looker Studio Page 1 - Executive KRI Overview](looker_studio/screenshots/page1_executive_kri.png)
![Looker Studio Page 2 - CAPA Slippage and PBC Readiness](looker_studio/screenshots/page2_capa_slippage.png)

---

## Repository Architecture

```text
grc-compliance-program/
├── apps_script/
│   ├── evidenceGate.gs                                      # onEdit() blocker -> Rejected_Rework + UTC log
│   ├── slaExpiryAlerts.gs                                   # Daily 8:00 AM Asia/Manila deduped SLA alerts
│   └── evidence_gate_proof.png                              # Live execution proof from 07_Audit_Trail_Log
├── docs/
│   ├── PROJECT_SPEC.md                                      # Program scope, entity profile & 8 planted failures
│   ├── GRC_OPERATING_SOP.md                                 # Operating cadence + 72h Breach & DSAR SOP
│   ├── GOVERNANCE_TRADEOFFS.md                              # 4 Architecture Decision Records (ADR-001 to ADR-004)
│   └── METRIC_DICTIONARY_KRI_KPI.md                         # 5 KRIs + 2 KPIs with RAG thresholds
├── looker_studio/screenshots/                               # 2-page live Executive Dashboard exports
├── workpapers/
│   ├── 01_Planning_and_Scope/                               # WP-101 Charter, WP-102 Independence Check
│   ├── 02_Process_Maps_and_RACM/                            # WP-201 Swimlane (.drawio/.png), WP-202, WP-203.xlsx
│   ├── 03_Fieldwork_and_CAATs/                              # Raw zero-PII CSVs, WP-301 IPE Log, WP-302.xlsx, WP-303
│   ├── 04_Findings_Exceptions_and_CAPA/                     # WP-401 5Cs Report, WP-402 Waiver, WP-403 SOC 2, WP-404 Horizon
│   └── 05_Executive_Reporting/                              # 5-slide Board Risk Committee Pack PDF & Hub Snapshot (.xlsx)
└── README.md                                                # Portfolio overview & executive index
```
