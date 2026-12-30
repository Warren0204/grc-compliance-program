# Project Specification: Aegis Shared Services Cebu GRC Compliance Program

## 1. Engagement Context
- **Fictional Client:** Aegis Shared Services Cebu (300-seat BPO and Financial Services Shared Services Hub, Cebu IT Park)
- **Trigger:** Combined external client security audit and regional operational resilience review in 45 days
- **Architecture:** Pure-GRC free stack (Google Sheets, Google Apps Script, draw.io, Looker Studio, Google Slides, Markdown/Excel working papers). No Python pipelines or CI bloat.

## 2. Regulatory & Framework Scope
- ISO/IEC 27001:2022 Annex A
- NIST CSF 2.0
- ISO 31000:2018
- PCI-DSS v4.0.1
- GDPR & TCPA
- APRA CPS 230 / UK PRA Operational Resilience
- Philippine Data Privacy Act of 2012 (RA 10173)

## 3. Immutable Governance ID Scheme
| Prefix | Scope | Example |
|---|---|---|
| `IBS-` | Important Business Service | `IBS-02` (Claims Settlement) |
| `AST-` | Asset, BMIT, Shadow IT, or Vendor | `AST-014` (Third-Party Broker Portal) |
| `CTL-` | Unified Control ("Test Once, Comply Many") | `CTL-002` (Timely Access Revocation) |
| `RSK-` | Risk Register Entry | `RSK-001` (Orphaned Terminated Accounts) |
| `CAPA-` | Corrective & Preventive Action | `CAPA-001` (HR-to-IAM Offboarding Fix) |
| `EXC-` | Time-Bound Policy Exception / Waiver | `EXC-001` (90-Day Broker Portal MFA Waiver) |
| `PBC-` | Provided-By-Client External Audit Request | `PBC-001` (Q4 Terminations Extract) |

## 4. Planted Governance Failures Under Test (8/8 Traceable)
1. **Paper Compliance Closure Attempt:** `CAPA-001` and `CAPA-003` attempt `Closed` with missing evidence/verifier; blocked to `Rejected_Rework` by `evidenceGate.gs`.
2. **Silent Due-Date Slippage:** `CAPA-002` (+60d), `CAPA-005` (+45d), and `CAPA-008` (+35d) push target dates across Oct/Nov/Dec without approval; flagged in `05b_Monthly_Slippage_Diff`.
3. **Ghost Accounts & Name Discrepancies:** 6 Q4 terminated staff remain `Active` in ERP 5 to 14 days post-exit (`EMP-1002`, `EMP-1004`, `EMP-1007`, `EMP-1009`, `EMP-1012`, `EMP-1014`), including 2 hyphenated/middle-initial mismatches (`EMP-1004`, `EMP-1009`).
4. **AP Segregation of Duties & Fraud Red Flag:** `EMP-2003` and `EMP-2008` hold both `Vendor_Master_Create` and `Payment_Approve`; `EMP-2003` shares a synthetic bank token (`SYN-BNK-7712`) and block address (`SYN-BLK-09C`) with created vendor `VND-309`.
5. **Non-Blockable Broker Portal (`AST-014`):** Lacks SSO/MFA with commercial pushback; governed via compensating controls and 90-day Risk Acceptance Memo (`WP-402`).
6. **Qualified SOC 2 Type II + Unowned CUECs (`AST-017`):** Change-management exception and 3 unowned internal CUECs assigned to named IT owners (`WP-403`).
7. **Operational Resilience RTO Breach & SPOF:** `IBS-02` (`AST-002`) shows 6.5h actual DR test vs. 4.0h target RTO; `AST-016` is a shared vendor SPOF across `IBS-01` and `IBS-02`.
8. **Shadow IT, BMIT Sprawl & BPO Floor Drift:** 4 Shadow IT tools (`AST-010` to `AST-013`), 4 orphaned BMIT macros (`AST-006` to `AST-009`), 4 workstations with GPO screen-lock drift, 3 unsigned night-shift visitor logs, and 7/50 (14.0%) overdue security awareness training.
