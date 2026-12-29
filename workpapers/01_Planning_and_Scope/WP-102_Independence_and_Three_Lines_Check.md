# WP-102: Audit Independence Attestation and Three Lines Model Boundary Check

## 1. Document Control
| Field | Value |
|---|---|
| **Workpaper ID** | `WP-102` |
| **Linked Charter & PBC** | `WP-101` / `PBC-002` |
| **Standards Reference** | IIA Three Lines Model (2020) & Global Internal Audit Standards Domain II (Ethics and Professionalism) |
| **Assessment Date** | 2026-12-28 |
| **Attesting Reviewer** | Internal Audit & GRC Readiness Lead |

---

## 2. Three Lines Model Role Separation at Aegis Shared Services Cebu
To protect objectivity during the 45-day external audit readiness sprint, operational ownership, risk governance, and independent assurance boundaries are strictly enforced across all 20 controls (`CTL-001` to `CTL-020`):

| Line | Aegis Cebu Roles | Core Accountability | Prohibited Actions |
|---|---|---|---|
| **1st Line (Management & Operations)** | HR Ops, IT IAM Lead, IT Infrastructure Lead, Finance Controller, Broker Ops Manager, Claims Ops Director, Contact Center Lead, Facilities & IT Ops, Operations Manager | Own assets (`AST-001` to `AST-020`), execute controls daily, remediate CAPAs, upload objective proof to `PBC_Evidence_Vault`. | Cannot self-approve `Closed` CAPA status or unilaterally push target due dates without Risk Committee approval. |
| **2nd Line (Risk, Compliance & Security Governance)** | GRC Compliance, Vendor Risk Lead, SecOps Lead, HR Compliance Lead | Maintain `GRC_Operating_Hub`, review SOC 2 Type II CUECs (`WP-403`), manage regulatory horizon (`WP-404`), verify evidence before CAPA closure (`CTL-019`). | Cannot hold production write/approval roles in Core ERP (`AST-001`) or deploy production IT changes. |
| **3rd Line (Independent Internal Audit)** | Internal Audit Lead (Reporting to Audit & Risk Committee) | Perform independent walkthroughs (`WP-202`), run IPE and CAATs testing (`WP-301`, `WP-302`), issue formal 5Cs findings (`WP-401`), validate remediation sustainability. | Cannot own First-Line operational controls, configure production ERP roles, or approve commercial risk waivers (`EXC-001`). |

---

## 3. Independence & Conflict-of-Interest Screening Checklist
| Check ID | Independence Verification Criterion | Result | Evidence / Safeguard Applied |
|---|---|---|---|
| `IND-01` | Auditor holds zero privileged write or approval roles in `AST-001` (Core ERP), `AST-002` (Claims), `AST-003` (CRM), or `AST-005` (HRIS). | **Pass** | `erp_crm_active_users.csv` confirms GRC user `EMP-2015` (`USR-023`) holds `Audit_ReadOnly` access only. |
| `IND-02` | Auditor did not design or operate the AP vendor creation or payment approval process being audited. | **Pass** | Finance Controller and AP Analysts own `AST-001` workflows; Audit acts strictly as independent reviewer. |
| `IND-03` | Risk acceptance for non-blockable Broker Portal (`AST-014` / `EXC-001`) was approved by executive management, not by Internal Audit. | **Pass** | `WP-402` documents 1st-Line submission by Broker Ops Manager and executive risk acceptance by Site Risk Committee Chair. |
| `IND-04` | Self-review threat check: Because GRC coordinates `GRC_Operating_Hub` tooling (`evidenceGate.gs`), how is objectivity preserved when auditing CAPA governance? | **Safeguarded** | All Apps Script logic is version-controlled in public GitHub (`apps_script/`), append-only logs write to `07_Audit_Trail_Log`, and external auditors re-perform independent sample testing on `PBC-020`. |
| `IND-05` | Prior-year operational employment cooling-off check (12-month rule). | **Pass** | Engagement lead held zero First-Line operational duties across Claims, Finance AP, or IT IAM during the preceding 12 months. |

---

## 4. Formal Independence Attestation
I attest that no personal, financial, or operational conflicts of interest impair my objectivity for the Aegis Shared Services Cebu 45-day readiness engagement. All identified self-review risks regarding GRC hub tooling are formally disclosed under `IND-04` and mitigated through read-only ERP scoping, immutable audit logging, and executive ownership of all risk acceptance decisions.

* **Signed:** Internal Audit & GRC Readiness Lead
* **Date:** 2026-12-28
* **Counter-Review:** Audit & Risk Committee Chair
