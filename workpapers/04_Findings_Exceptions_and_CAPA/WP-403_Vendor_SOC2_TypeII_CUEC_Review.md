# WP-403: Vendor SOC 2 Type II Independent Review & CUEC Ownership Matrix

## 1. Engagement Metadata & Scope
| Field | Value |
|---|---|
| **Workpaper ID** | `WP-403` |
| **Vendor & Asset Assessed** | **CloudLedger Clearing SaaS (`VND-009`)** / `AST-017` |
| **Supported Critical IBS** | `IBS-04` (Finance AP & Settlement Clearing) |
| **Linked Risk / Control / CAPA** | `RSK-005` / `CTL-009` / `CAPA-005` |
| **Audit Report Reviewed** | CloudLedger Clearing SaaS SOC 2 Type II Report (AICPA Trust Services Criteria: Security, Availability, Confidentiality) |
| **Report Observation Period** | 2025-11-01 to 2026-10-31 (12 Months) |
| **Bridge Letter Status** | Requested for 2026-11-01 to 2026-12-27 (Required before external audit close) |
| **Review Date & Reviewer** | 2026-12-27 / Vendor Risk Lead & GRC Compliance |

---

## 2. Independent Auditor Opinion Summary
* **Opinion Type:** **Qualified Opinion** (Except-For Qualification on Change Management, Trust Services Criterion `CC8.1`).
* **Subservice Organization Carve-Out:** CloudLedger hosts its production clearing databases on **AWS (Amazon Web Services)** and uses the **Carve-Out Method**. Consequently, physical datacenter security and underlying hypervisor availability are excluded from CloudLedger's SOC 2 Type II scope. Aegis GRC verified that AWS maintains an independent clean SOC 2 Type II report covering the overlapping period and logged this dependency under `CTL-009`.

---

## 3. Analysis of Reported SOC 2 Type II Exception
| Criterion | Vendor Control ID | Exception Observed by External CPA | Vendor Management Response | Aegis GRC Risk Impact Assessment |
|---|---|---|---|---|
| **CC8.1 (Change Management)** | `CHG-04` | Out of a sample of 25 production application changes during the audit period, **3 emergency hotfixes** were deployed to production without documented pre-deployment peer review or CAB ticket approval. | Vendor states emergency tickets were retroactively logged within 48 hours and claims CI/CD branch protection rules were tightened in September 2026. | **High Impact (`RSK-005`).** Unapproved production changes in a clearing engine (`IBS-04`) risk silent posting errors or security regressions. Retroactive ticketing does not prove preventive control effectiveness across the full period. |

### Mandatory Follow-Up Actions on Qualified Exception
1. Obtain a signed **Bridge Letter** covering `2026-11-01` through `2026-12-31` confirming zero additional `CC8.1` emergency change bypasses after the September 2026 branch-protection fix.
2. Require CloudLedger to share redacted proof of enforced Git branch-protection settings (minimum 1 independent reviewer required on production branches) by `2027-01-15`.
3. Increase Finance AP reconciliation sampling on `IBS-04` settlement batches from monthly to weekly until the next clean SOC 2 Type II report or targeted remediation re-test is delivered.

---

## 4. Complementary User Entity Controls (CUECs) Ownership Assignment
A SOC 2 Type II report assumes the customer (Aegis Shared Services Cebu) operates specific Complementary User Entity Controls (CUECs). Prior to this review, **3 critical CUECs listed in Section 3 of CloudLedger's report had no assigned internal owner** at Aegis. Effective `2026-12-27`, all 3 unowned CUECs are formally mapped to internal controls, named owners, and verification gates under `CAPA-005`:

| CUEC Ref | Vendor-Stated User Entity Responsibility | Prior Aegis Status | Newly Assigned Internal Owner | Mapped Aegis Control | Target Verification Date & Proof Required |
|---|---|---|---|---|---|
| **CUEC-01** | User entity is responsible for timely revocation of terminated employee accounts and quarterly review of privileged clearing administrators. | **Unowned** | **IT IAM Lead** | `CTL-002`; `CTL-003` | `2027-01-10`: Include `AST-017` admin roster inside Q4 HR-vs-ERP UAR reconciliation (`WP-302`). |
| **CUEC-02** | User entity is responsible for enforcing SSO/MFA federation and restricting clearing console access to authorized corporate IP ranges. | **Unowned** | **SecOps Lead** | `CTL-005`; `CTL-018` | `2027-01-12`: Export IdP SAML enforcement screenshot + SWG IP allow-list rule into `PBC_Evidence_Vault`. |
| **CUEC-03** | User entity is responsible for reconciling daily clearing settlement totals against Core ERP (`AST-001`) and reporting discrepancies within 24 hours. | **Unowned** | **Finance Controller** | `CTL-004`; `CTL-019` | `2027-01-15`: Upload 5 consecutive daily signed clearing-to-ERP reconciliation logs into `PBC_Evidence_Vault`. |

---

## 5. Review Conclusion & Traceability
* **Vendor Risk Determination:** **Conditional Continue (Elevated Monitoring)** pending Bridge Letter receipt, branch-protection proof, and full evidence-gated verification of `CUEC-01`, `CUEC-02`, and `CUEC-03`.
* **Governance Alert:** Note that `CAPA-005` (`RSK-005`) was flagged in raw RCSA snapshot analysis for an unapproved target-date push from `2026-12-15` to `2027-01-29` (+45 days). This slippage will be surfaced directly in `05b_Monthly_Slippage_Diff` (Day 5) and escalated in the Board Risk Committee Pack (Day 7).
