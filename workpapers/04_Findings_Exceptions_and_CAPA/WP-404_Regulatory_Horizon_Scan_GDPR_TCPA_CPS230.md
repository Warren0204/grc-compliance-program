# WP-404: Q4 2026 Multi-Jurisdiction Regulatory Horizon Scan

## 1. Document Control & Scope
| Field | Value |
|---|---|
| **Workpaper ID** | `WP-404` |
| **Client Environment** | Aegis Shared Services Cebu (300-Seat Cebu IT Park BPO & Financial Services Hub) |
| **Review Cadence & Date** | Quarterly Regulatory Horizon Scan / 2026-12-27 |
| **Linked Control & Tracker** | `CTL-016` / `GRC_Operating_Hub!06_Reg_Horizon_and_PBC` (`REG-001` to `REG-006`) |
| **Jurisdictions Monitored** | Australia (APRA), United States (FCC), European Union (EDPB), Philippines (NPC), Payment Card Industry (PCI SSC), UK/EU Resilience (PRA/DORA) |

---

## 2. Executive Horizon Summary
Aegis Shared Services Cebu operates cross-border BPO and financial shared services supporting Australian, US, and EU clients from Cebu IT Park. This scan identifies **5 active obligations requiring immediate remediation** before the 45-day external audit window closes, plus **1 regional alignment benchmark** under active monitoring.

| Reg ID | Regulator / Standard | Effective Status | Impacted Aegis Assets / IBS | Current Readiness Gap | Required Action & Linked ID |
|---|---|---|---|---|---|
| `REG-001` | **APRA CPS 230** (Operational Risk Management) | Effective July 1, 2025 (Active) | `AST-002` (`IBS-02`), `AST-016` (`IBS-01`, `IBS-02`), `AST-017` (`IBS-04`) | `IBS-02` actual DR recovery (6.5h) breaches 4.0h impact tolerance; `AST-016` is an unmitigated vendor SPOF. | Remediate failover (`CAPA-002`), add secondary relay (`CAPA-006`), complete vendor CUECs (`CAPA-005`). |
| `REG-002` | **FCC TCPA** (US Telephone Consumer Protection Act) | Revocation Rule Active (April 2025 / 2026 Enforcement) | `AST-004` (`IBS-03` Cloud Contact Center ACD) | Legacy campaign opt-out workflows risk exceeding the 10-business-day consent revocation mandate and one-to-one consent verification rules. | Audit ACD opt-out sync logs and update outbound BPO scripts (`RSK-014`, `PBC-015`). |
| `REG-003` | **EU GDPR** (Art. 28, 32, 33 & Cross-Border Transfers) | Active (Heightened AI Enforcement) | `AST-003` (`IBS-01`), `AST-010` to `AST-012` (Shadow IT) | Unsanctioned GenAI extension (`AST-010`) and free PDF merger (`AST-012`) risk unlawful transfer of EU policyholder PII without SCCs or DPA coverage. | Maintain SWG blocks (`CAPA-007`), verify 72-hour breach escalation SOP (`PBC-017`). |
| `REG-004` | **PH RA 10173 & NPC Advisories** (Data Privacy Act of 2012) | Active (NPC Circ. 16-03 & AI Advisory 2024-04) | `AST-005`, `AST-010`, `AST-015`, `AST-019` | 7 of 50 sampled floor staff (14.0%) are overdue on annual RA 10173 privacy refreshers; Shadow AI lacks Privacy Impact Assessment (PIA). | Close training backlog (`CAPA-010`), enforce GPO screen locks (`CAPA-009`), publish AI Acceptable Use SOP. |
| `REG-005` | **PCI-DSS v4.0.1** (Future-Dated Controls Active) | Effective March 31, 2025 (Active) | `AST-001`, `AST-014`, `AST-015` | Req 8.4.2 mandates MFA for all non-console access into cardholder/restricted environments; `AST-014` lacks native MFA. | Enforce layered compensating controls and strict 90-day waiver (`WP-402` / `EXC-001`), close ghost accounts (`CAPA-001`). |
| `REG-006` | **UK PRA PS6/21 & EU DORA** (ICT Resilience) | Active (2025-2026 Supervisory Cycle) | `AST-016`, `AST-017` | Client questionnaires increasingly mirror DORA ICT register and exit-strategy testing alongside APRA CPS 230. | Maintain unified asset/IBS/vendor register (`01_Asset_IBS_Inventory`) to satisfy CPS 230 and DORA simultaneously. |

---

## 3. Deep-Dive Impact Notes by Priority Regime

### 3.1 APRA CPS 230 (Operational Resilience & Material Service Providers)
* **Why It Matters to Aegis Cebu:** As a shared services hub delivering `IBS-01` (Policy Admin), `IBS-02` (Claims Settlement), `IBS-03` (Contact Center), and `IBS-04` (Finance AP) to APRA-regulated clients, Aegis is contractually bound as a Material Service Provider (MSP) and fourth-party link.
* **Observable Audit Exposure:** December DR testing proved `IBS-02` requires **6.5 hours** to recover against a **4.0-hour** tolerance (+2.5h breach). Additionally, `CloudSync Data Relay (AST-016)` introduces concentration risk across 2 critical services (`IBS-01` and `IBS-02`). Both gaps must show funded remediation plans and executive visibility prior to client audit fieldwork.

### 3.2 US TCPA (Contact Center Dialing & Consent Revocation)
* **Why It Matters to Aegis Cebu:** Contact Center agents operating on `AST-004` handle US outbound servicing and renewal outreach. Under updated FCC TCPA rules, consumers may revoke consent through any reasonable method, and callers must honor revocation within **10 business days**.
* **Control Action:** Contact Center Lead and GRC must validate that opt-out dispositions logged in `AST-004` synchronize nightly with `AST-003` (Policy Admin CRM) with zero manual spreadsheet handoffs.

### 3.3 EU GDPR & Philippine RA 10173 (Privacy & Unsanctioned AI Governance)
* **Why It Matters to Aegis Cebu:** Both the EU GDPR (Art. 33) and the Philippine National Privacy Commission (NPC Circular 16-03) impose a strict **72-hour mandatory breach notification clock** upon knowledge of a qualifying personal data breach. Furthermore, NPC Advisory 2024-04 requires transparency, lawful basis, and Privacy Impact Assessments (PIAs) before deploying AI systems on personal data.
* **Control Action:** Blocking `AST-010` (Unapproved GenAI Summarizer), `AST-011` (Personal Cloud File Drop), and `AST-012` (Free PDF Merger) eliminates immediate uncontrolled PII leakage. Closing the **14.0% (7/50)** overdue awareness training backlog under `CAPA-010` reinforces first-line privacy accountability on the BPO floor.

---

## 4. Next Scheduled Horizon Review
* **Next Review Date:** `2027-03-27` (coinciding with `EXC-001` 90-day Broker Portal waiver expiry).
* **Ownership:** GRC Compliance Lead updates `06_Reg_Horizon_and_PBC` quarterly and briefs the Site Risk Committee on any new regulatory deadlines within 15 days of publication.
