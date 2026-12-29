# WP-303: BPO Floor Physical Security, GPO Drift, Clean-Desk & Training Health Check

## 1. Document Control & Sampling Basis
| Field | Value |
|---|---|
| **Workpaper ID** | `WP-303` |
| **Client Environment** | Aegis Shared Services Cebu (300-Seat Cebu IT Park BPO Floor, Zones A to D) |
| **Source Extract (IPE Verified)** | `workpapers/03_Fieldwork_and_CAATs/raw_extracts/bpo_floor_healthcheck_sample.csv` (`50` sampled seats, `2026-12-18`) |
| **Linked Assets / Controls** | `AST-005`, `AST-015`, `AST-020` / `CTL-013`, `CTL-014`, `CTL-015` |
| **Linked Risks & CAPAs** | `RSK-009` (`CAPA-009`), `RSK-010` (`CAPA-010`) / `PBC-012` |
| **Inspection Scope** | 50-seat stratified sample (16.7% of 300-seat floor) across `Zone-A` (12), `Zone-B` (13), `Zone-C` (12), and `Zone-D` (13) spanning `Day` (20), `Mid` (17), and `Night` (13) shifts. |

---

## 2. Executive Inspection Summary (Observable Counts Only)
| Control Attribute Tested | Control Ref | Policy Standard | Exceptions Observed | Sample Size | Exception Rate | Test Verdict |
|---|---|---|---|---|---|---|
| Workstation GPO Screen-Lock Timeout | `CTL-013` | `<= 5 minutes` enforced via MDM/GPO | **4** | 50 | **8.0%** | **Operating Exception** |
| Clean-Desk & Credential Hygiene | `CTL-014` | Zero sticky notes, printed scripts, or visible PII | **2** | 50 | **4.0%** | **Operating Exception** |
| Physical Visitor Escort & Sign-Off Log | `CTL-014` | 100% escort signature + sign-out timestamp | **3** (all Night shift) | 50 (13 Night checks) | **6.0%** (23.1% of Night checks) | **Operating Exception** |
| Annual InfoSec / PCI-DSS / RA 10173 Training | `CTL-015` | 100% completion within annual cycle | **7** | 50 | **14.0%** | **Operating Exception** |
| **Overall Seat-Level Compliance** | `CTL-013` to `CTL-015` | Zero exceptions across all 4 checks | **14 seats with >=1 exception** (36 fully compliant) | 50 | **28.0%** non-compliant seats | **Remediation Required** |

*(Note: 2 workstations, `WS-CEB-014` and `WS-CEB-046`, failed both GPO screen-lock and clean-desk checks simultaneously, resulting in 16 total control exceptions across 14 distinct seats.)*

---

## 3. Detailed Exception Schedules

### 3.1 Workstation GPO Screen-Lock Drift (`CTL-013` - 4 Workstations)
| Check ID | Floor Zone | Shift | Workstation ID | Observed Setting | Policy Limit | Auditor Observation |
|---|---|---|---|---|---|---|
| `CHK-014` | `Zone-B` | Day | `WS-CEB-014` | **30 mins** | 5 mins | GPO drift (30m timeout) plus sticky note on monitor bezel |
| `CHK-027` | `Zone-C` | Day | `WS-CEB-027` | **Disabled** | 5 mins | Local power override disabled screen lock entirely |
| `CHK-039` | `Zone-D` | Day | `WS-CEB-039` | **15 mins** | 5 mins | GPO drift (15m timeout) following workstation re-image |
| `CHK-046` | `Zone-D` | Night | `WS-CEB-046` | **20 mins** | 5 mins | GPO drift (20m timeout) plus printed call script left on desk |

### 3.2 Clean-Desk Failures (`CTL-014` - 2 Workstations)
| Check ID | Floor Zone | Shift | Workstation ID | Clean-Desk Violation Observed |
|---|---|---|---|---|
| `CHK-014` | `Zone-B` | Day | `WS-CEB-014` | Handwritten sticky note attached to monitor bezel |
| `CHK-046` | `Zone-D` | Night | `WS-CEB-046` | Printed customer call script left unattended on desk |

### 3.3 Unsigned Night-Shift Visitor & Maintenance Logs (`CTL-014` - 3 Entries)
| Check ID | Floor Zone | Normalized Shift (Raw Value) | Bay Workstation Ref | Visitor Log Deficiency Observed |
|---|---|---|---|---|
| `CHK-018` | `Zone-B` | Night (`Night`) | `WS-CEB-018` | Bay B night contractor log missing required escort signature |
| `CHK-033` | `Zone-C` | Night (`NIGHT`) | `WS-CEB-033` | Zone C night vendor entry missing sign-out timestamp |
| `CHK-048` | `Zone-D` | Night (`night`) | `WS-CEB-048` | Zone D night maintenance log unsigned by floor lead |

### 3.4 Overdue Security Awareness, PCI-DSS & RA 10173 Training (`CTL-015` - 7 of 50 Staff / 14.0%)
| Check ID | Employee ID | Floor Zone | Shift | Overdue Module & Aging |
|---|---|---|---|---|
| `CHK-005` | `EMP-3005` | `Zone-A` | Day | Annual phishing module overdue **19 days** |
| `CHK-012` | `EMP-3012` | `Zone-A` | Night | PH RA 10173 refresher overdue **12 days** |
| `CHK-019` | `EMP-3019` | `Zone-B` | Night | PCI-DSS handling module overdue **24 days** |
| `CHK-026` | `EMP-3026` | `Zone-C` | Day | Annual InfoSec awareness overdue **8 days** |
| `CHK-034` | `EMP-3034` | `Zone-C` | Night | PH RA 10173 refresher overdue **31 days** |
| `CHK-041` | `EMP-3041` | `Zone-D` | Mid | Annual phishing module overdue **15 days** |
| `CHK-049` | `EMP-3049` | `Zone-D` | Mid | PCI-DSS handling module overdue **11 days** |

---

## 4. Root Cause Patterns & Remediation Linkages
1. **Re-Imaging OU Drop (`CAPA-009` / Facilities & IT Ops):** Re-imaged endpoints (`WS-CEB-039`) and local power overrides (`WS-CEB-027`) indicate newly imaged machines are not automatically bound to the hardened `BPO-Floor-Locked` Active Directory OU. Action: Force `gpupdate /force`, lock local power settings, and run weekly MDM compliance drift sweeps.
2. **Night-Shift Supervision Gap (`CAPA-009` / Facilities & IT Ops):** 100% of unsigned visitor log failures (`3 of 3`) occurred during the Night shift (`Zone-B`, `Zone-C`, `Zone-D`). Action: Require mandatory Day-shift handover sign-off reconciling night visitor badges against `AST-020` badge logs every morning at 7:00 AM.
3. **Training Escalation Absence (`CAPA-010` / HR Compliance Lead):** Overdue training reached `14.0%` (max aging `31 days`) because LMS reminders stop at email notices with no team-lead escalation. Action: Enforce 14-day manager escalation and clear all 7 overdue records prior to external audit arrival.
