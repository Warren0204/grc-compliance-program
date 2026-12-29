# WP-101: Internal Audit Charter and 45-Day Readiness Engagement Scope

## 1. Document Control & Governance Metadata
| Field | Value |
|---|---|
| **Workpaper ID** | `WP-101` |
| **Client Environment** | Aegis Shared Services Cebu (300-Seat Cebu IT Park BPO & Financial Services Hub) |
| **Engagement Title** | Pre-Audit Internal Control, Operational Resilience, and TPRM Readiness Assessment |
| **Engagement Window** | 45-Day Pre-External Audit Readiness Cycle (Fieldwork Baseline: December 2026) |
| **Charter Sponsor** | Audit and Risk Committee (ARC), Aegis Shared Services Cebu |
| **Audit Lead** | Internal Audit & GRC Readiness Lead |
| **Professional Standards** | IIA Global Internal Audit Standards, ISO/IEC 27001:2022, NIST CSF 2.0, ISO 31000:2018 |

---

## 2. Purpose, Mandate, and Authority
The Internal Audit function provides independent, objective assurance and advisory testing designed to validate control design and operating effectiveness before Aegis Shared Services Cebu undergoes its combined external client security audit and regional regulatory resilience review in 45 days.

To fulfill this mandate, the Audit and Risk Committee grants the Audit Lead:
1. **Unrestricted Record Access:** Full read-only access to all in-scope HRIS termination extracts (`AST-005`), ERP/CRM user populations (`AST-001`, `AST-002`, `AST-003`), RCSA historical snapshots, BPO floor security logs (`AST-015`, `AST-020`), and vendor assurance reports (`AST-014`, `AST-016`, `AST-017`).
2. **Direct Escalation Line:** Functional reporting directly to the Audit and Risk Committee Chair, independent of First-Line operational leadership (Finance, Claims Ops, Policy Admin, Broker Ops, Contact Center, and IT Operations).
3. **Mandatory Evidence Gate:** Authority to reject self-attested CAPA closures lacking independent verification evidence (`CTL-019` enforced via `evidenceGate.gs`).

---

## 3. Engagement Scope and Regulatory Criteria
### In-Scope Important Business Services (IBS) & Assets
| IBS ID | Service Name | Primary In-Scope Assets | Target RTO | Regulatory Drivers |
|---|---|---|---|---|
| `IBS-01` | Policy Admin & Client Servicing | `AST-003`, `AST-007`, `AST-011`, `AST-014`, `AST-016` | 4.0 hrs | ISO 27001, GDPR, PH RA 10173, APRA CPS 230 |
| `IBS-02` | Claims Settlement | `AST-002`, `AST-006`, `AST-012`, `AST-016` | 4.0 hrs | APRA CPS 230, ISO 27001, PH RA 10173 |
| `IBS-03` | Contact Center & Floor Ops | `AST-004`, `AST-009`, `AST-010`, `AST-013`, `AST-015`, `AST-020` | 2.0 hrs | PCI-DSS v4.0, FCC TCPA, PH RA 10173 |
| `IBS-04` | Finance AP & Settlement Clearing | `AST-001`, `AST-005`, `AST-008`, `AST-017`, `AST-018`, `AST-019` | 4.0 hrs | SOX ITGC / SoD, ISO 27001, APRA CPS 230 |

### Priority Audit Domains
1. **Identity & Access Management (JML & SoD):** Joiner-Mover-Leaver offboarding timeliness (`CTL-002`, `CTL-003`) and Finance AP Segregation of Duties (`CTL-004`) across `AST-001`, `AST-002`, `AST-003`, and `AST-005`.
2. **Operational Resilience & Third-Party Risk:** Impact tolerance failover testing (`CTL-007`), material vendor SPOF concentration (`CTL-008`), SOC 2 Type II CUEC ownership (`CTL-009`), and time-bound risk acceptance governance (`CTL-010`).
3. **Asset Sprawl & BPO Floor Controls:** Shadow IT/AI discovery (`CTL-011`), orphaned BMIT macro governance (`CTL-012`), workstation GPO screen locks (`CTL-013`), clean-desk/night visitor logs (`CTL-014`), and awareness training (`CTL-015`).
4. **Remediation Integrity:** Evidence-gated CAPA closure enforcement (`CTL-019`) and monthly RCSA target-date slippage monitoring (`CTL-020`).

### Explicit Scope Exclusions
* Physical base-building structural engineering managed by the Cebu IT Park landlord (outside Aegis leased floors).
* Financial statement substantive GAAP/IFRS revenue audits (only ITGC and AP disbursement control design/SoD are in scope).
* Production penetration testing or live denial-of-service stress testing during peak BPO shift hours.

---

## 4. Deliverables & Engagement Milestones
| Phase | Key Workpapers | Linked PBC IDs | Target Completion |
|---|---|---|---|
| Planning & Scope | `WP-101`, `WP-102` | `PBC-001`, `PBC-002` | 2026-12-28 |
| Process Maps & RACM | `WP-201` (`.drawio`/`.vsdx`/`.png`), `WP-202`, `WP-203` | `PBC-006`, `PBC-007` | 2026-12-28 |
| Fieldwork & CAATs | `WP-301`, `WP-302`, `WP-303` | `PBC-008` to `PBC-012` | 2026-12-29 |
| CAPA Automation & TPRM | `WP-402`, `WP-403`, `WP-404`, `evidenceGate.gs`, `slaExpiryAlerts.gs` | `PBC-013` to `PBC-019` | 2026-12-30 |
| Findings & Executive Pack | `WP-401`, `Board_Risk_Committee_Pack.pdf`, Looker Studio KRI Hub | `PBC-020` | 2027-01-03 |

---

## 5. Charter Approval
| Role | Function | Approval Status | Date |
|---|---|---|---|
| Audit & Risk Committee Chair | Governance Oversight | Approved | 2026-12-28 |
| Site Managing Director | Executive Sponsor (Cebu Hub) | Acknowledged | 2026-12-28 |
| Internal Audit & GRC Lead | Engagement Owner | Signed | 2026-12-28 |
