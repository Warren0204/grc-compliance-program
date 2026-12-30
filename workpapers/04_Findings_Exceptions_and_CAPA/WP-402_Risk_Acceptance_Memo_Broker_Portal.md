# WP-402: Time-Bound Risk Acceptance Memo (Third-Party Broker Portal)

## 1. Document Control & Governance Traceability
| Field | Value |
|---|---|
| **Workpaper ID** | `WP-402` |
| **Exception / Waiver ID** | `EXC-001` |
| **Client Environment** | Aegis Shared Services Cebu (300-Seat BPO & Financial Services Hub) |
| **Linked Asset / IBS** | `AST-014` (Third-Party Broker Portal) / `IBS-01` (Policy Admin & Client Servicing) |
| **Linked Risk / Controls / CAPA** | `RSK-004` / `CTL-005`, `CTL-010` / `CAPA-004` |
| **Requestor (1st Line)** | Broker Ops Manager |
| **Reviewing Function (2nd Line)** | GRC Compliance Lead |
| **Effective Window** | **2026-12-27 to 2027-03-27 (Strict 90-Day Expiry)** |
| **Status** | Active Waiver (Conditional on Compensating Controls) |

---

## 2. Policy Requirement & Control Gap
* **Policy Standard:** Enterprise Identity and Access Policy (`CTL-005`), aligned with ISO/IEC 27001:2022 Annex A.8.5, NIST CSF 2.0 PR.AA-03, PCI-DSS v4.0.1 Req 8.4.2, and APRA CPS 230 Para 25, mandates Enterprise Single Sign-On (SSO) and phishing-resistant Multi-Factor Authentication (MFA) for all applications processing Restricted or Confidential client data.
* **Identified Gap:** `AST-014` (Third-Party Broker Portal), an external SaaS portal operated by a key regional insurance broker partner, only supports legacy username-and-password authentication. SAML 2.0 / OIDC SSO and native TOTP/FIDO2 MFA are not available on the partner's current software release.
* **Commercial Constraint:** Broker Operations processes daily policy endorsements and renewal schedules for `IBS-01` through `AST-014`. Blocking access immediately would halt SLA-bound client servicing and trigger material contractual penalties. Commercial leadership has escalated a formal vendor enhancement request, with partner roadmap delivery targeted for Q1 2027.

---

## 3. Risk Assessment (5x5 Matrix)
* **Risk Statement (`RSK-004`):** Because `AST-014` lacks SSO and MFA and cannot be blocked without halting `IBS-01` revenue workflows, stolen or reused credentials could enable unauthorized access to restricted client policy data.
* **Inherent Risk Rating:** **16 / 25 (Critical)** (Likelihood: 4, Impact: 4).
* **Residual Risk Rating (With Layered Compensating Controls Below):** **8 / 25 (Medium)** (Likelihood: 2, Impact: 4).
* **Risk Treatment Decision:** **Conditional Time-Bound Risk Acceptance (90 Days)** paired with mandatory layered compensating controls and automated expiration tracking (`slaExpiryAlerts.gs`).

---

## 4. Mandatory Layered Compensating Controls
This exception is valid **only** while all six compensating controls below operate continuously. Failure of any single control immediately revokes `EXC-001`.

| Comp ID | Control Layer | Specific Technical / Procedural Requirement | Owner | Verification Evidence |
|---|---|---|---|---|
| `CC-01` | Network Boundary | Restrict outbound access to `AST-014` strictly to Aegis Cebu static egress IPs via Secure Web Gateway (SWG); partner applies reciprocal IP allow-listing. | SecOps Lead | SWG policy export + partner IP allow-list confirmation email |
| `CC-02` | Endpoint Isolation | Access to `AST-014` is permitted exclusively from MFA-protected corporate VDI / managed BPO workstations (`AST-015`); direct access from unmanaged devices is blocked. | IT IAM Lead | Conditional access & VDI session policy screenshot |
| `CC-03` | Credential Hygiene | Enforce unique 16+ character randomly generated passwords vaulted in corporate PAM with zero local browser password saving and 30-day forced rotation. | IT IAM Lead | PAM vault rotation log (`PBC_Evidence_Vault`) |
| `CC-04` | Data Loss Prevention | Enforce SWG/endpoint DLP policy blocking bulk CSV exports and unapproved clipboard transfers from `AST-014` to Shadow IT tools (`AST-010` to `AST-013`). | SecOps Lead | DLP rule test log |
| `CC-05` | Continuous Monitoring | Forward proxy session logs for `AST-014` to Managed SIEM (`AST-018`) with real-time alerting on off-shift logins (outside Cebu scheduled shifts) and repeated failed attempts. | SecOps Lead | SIEM correlation rule ID + alert test screenshot |
| `CC-06` | Accelerated Review | Conduct weekly Broker Ops user access reconciliation against HR termination feeds (`hr_terminations_q4.csv` process) to ensure zero orphaned broker accounts. | Broker Ops Manager | Weekly signed UAR check-off sheet |

---

## 5. Strict 90-Day Expiry, Monitoring & Exit Criteria
* **Automated Expiry Tracking:** `EXC-001` is registered in `GRC_Operating_Hub!05_CAPA_and_Exceptions` with `Expiry_Date = 2027-03-27`. The daily `slaExpiryAlerts.gs` trigger issues automated escalation alerts at **30 days remaining (2027-02-25)**, **7 days remaining (2027-03-20)**, and **Overdue (2027-03-28+)**.
* **Non-Renewal Rule:** This memo does not auto-renew. Any extension beyond 90 days requires written sign-off from the Site Managing Director and Chief Risk Officer alongside proof of active vendor remediation progress.
* **Exit Criteria to Close `EXC-001` and `CAPA-004`:**
  1. Partner enables SAML 2.0 SSO or native MFA on `AST-014` and GRC verifies live MFA prompt evidence; **OR**
  2. Commercial leadership executes formal migration of `IBS-01` policy endorsements to an alternate MFA-compliant broker channel.

---

## 6. Formal Governance Sign-Off
| Role | Function | Decision | Target / Sign-Off Date |
|---|---|---|---|
| Broker Ops Manager | 1st Line Business Risk Owner | Submitted & Committed to `CC-06` | 2026-12-27 |
| IT IAM Lead & SecOps Lead | Technical Compensating Control Owners | Verified `CC-01` to `CC-05` Active | 2026-12-27 |
| GRC Compliance Lead | 2nd Line Independent Review | Recommended Conditional Approval | 2026-12-27 |
| Site Risk Committee Chair | Executive Risk Acceptor | Approved (90-Day Hard Cap: 2027-03-27) | 2026-12-27 |
