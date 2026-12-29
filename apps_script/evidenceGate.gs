/**
 * evidenceGate.gs
 * Control Ref: CTL-019 (Evidence-Gated CAPA Closure & Independent Verification)
 * Bound Sheet: GRC_Operating_Hub (Tab: 05_CAPA_and_Exceptions -> Log: 07_Audit_Trail_Log)
 *
 * Behavior:
 * Intercepts edits to the Status column (Col J / col 10) on 05_CAPA_and_Exceptions.
 * If a user attempts to set Status = "Closed" while Evidence_URL (Col K / col 11)
 * OR GRC_Verifier (Col L / col 12) is blank, the script automatically reverts Status
 * to "Rejected_Rework", increments Rework_Count (Col M / col 13), stamps Last_Gate_Action
 * (Col N / col 14), and appends an immutable UTC row to 07_Audit_Trail_Log.
 *
 * Deployment Note:
 * Works out-of-the-box as a Simple Trigger (onEdit). No external libraries required.
 */

var GATE_CONFIG = {
  CAPA_SHEET: "05_CAPA_and_Exceptions",
  LOG_SHEET: "07_Audit_Trail_Log",
  COL_RECORD_ID: 1,       // A
  COL_STATUS: 10,         // J
  COL_EVIDENCE_URL: 11,   // K
  COL_GRC_VERIFIER: 12,   // L
  COL_REWORK_COUNT: 13,   // M
  COL_LAST_ACTION: 14,    // N
  BLOCKED_STATUS: "Rejected_Rework"
};

function onEdit(e) {
  if (!e || !e.range) return;

  var sheet = e.range.getSheet();
  if (sheet.getName() !== GATE_CONFIG.CAPA_SHEET) return;

  var startRow = e.range.getRow();
  var numRows = e.range.getNumRows();
  var startCol = e.range.getColumn();
  var endCol = startCol + e.range.getNumColumns() - 1;

  // Only fire when the edited range intersects the Status column (Column J)
  if (GATE_CONFIG.COL_STATUS < startCol || GATE_CONFIG.COL_STATUS > endCol) return;

  var ss = sheet.getParent();
  var logSheet = ss.getSheetByName(GATE_CONFIG.LOG_SHEET);
  var utcNow = Utilities.formatDate(new Date(), "UTC", "yyyy-MM-dd'T'HH:mm:ss'Z'");
  var actor = getSafeActorEmail_();

  for (var r = startRow; r < startRow + numRows; r++) {
    if (r <= 1) continue; // Skip header row

    var statusVal = String(sheet.getRange(r, GATE_CONFIG.COL_STATUS).getValue()).trim();
    if (statusVal.toLowerCase() !== "closed") continue;

    var recordId = String(sheet.getRange(r, GATE_CONFIG.COL_RECORD_ID).getValue()).trim() || ("ROW_" + r);
    var evidenceUrl = String(sheet.getRange(r, GATE_CONFIG.COL_EVIDENCE_URL).getValue()).trim();
    var verifier = String(sheet.getRange(r, GATE_CONFIG.COL_GRC_VERIFIER).getValue()).trim();

    var missingFields = [];
    if (!evidenceUrl) missingFields.push("Evidence_URL");
    if (!verifier) missingFields.push("GRC_Verifier");

    if (missingFields.length > 0) {
      // BLOCK PAPER-COMPLIANCE CLOSURE
      var currentRework = Number(sheet.getRange(r, GATE_CONFIG.COL_REWORK_COUNT).getValue()) || 0;
      var newRework = currentRework + 1;
      var reason = "Blocked Closed attempt: missing " + missingFields.join(" and ") + ".";

      sheet.getRange(r, GATE_CONFIG.COL_STATUS).setValue(GATE_CONFIG.BLOCKED_STATUS);
      sheet.getRange(r, GATE_CONFIG.COL_REWORK_COUNT).setValue(newRework);
      sheet.getRange(r, GATE_CONFIG.COL_LAST_ACTION).setValue("BLOCKED_" + utcNow);

      // Highlight blocked status cell in light red for clear audit visibility
      sheet.getRange(r, GATE_CONFIG.COL_STATUS).setBackground("#FEE2E2").setFontColor("#991B1B");

      if (logSheet) {
        logSheet.appendRow([
          utcNow,
          "evidenceGate.gs",
          "CLOSURE_BLOCKED",
          recordId,
          actor,
          "Closed",
          GATE_CONFIG.BLOCKED_STATUS,
          reason,
          recordId + "_BLOCK_" + utcNow
        ]);
      }

      ss.toast(
        recordId + " reverted to " + GATE_CONFIG.BLOCKED_STATUS + ". Missing: " + missingFields.join(", "),
        "GRC Evidence Gate Blocked",
        8
      );
    } else {
      // ALLOW VERIFIED CLOSURE AND LOG
      sheet.getRange(r, GATE_CONFIG.COL_LAST_ACTION).setValue("VERIFIED_CLOSED_" + utcNow);
      sheet.getRange(r, GATE_CONFIG.COL_STATUS).setBackground("#DCFCE7").setFontColor("#166534");

      if (logSheet) {
        logSheet.appendRow([
          utcNow,
          "evidenceGate.gs",
          "CLOSURE_VERIFIED",
          recordId,
          actor,
          "Closed",
          "Closed",
          "Verified closure allowed: Evidence_URL and GRC_Verifier (" + verifier + ") present.",
          recordId + "_CLOSED_" + utcNow
        ]);
      }
    }
  }
}

function getSafeActorEmail_() {
  try {
    var email = Session.getActiveUser().getEmail();
    return email ? email : "sheet_editor_simple_trigger";
  } catch (err) {
    return "sheet_editor_simple_trigger";
  }
}
