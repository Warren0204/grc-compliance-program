/**
 * slaExpiryAlerts.gs
 * Control Ref: CTL-010 (Time-Bound Risk Acceptance) & CTL-019 (CAPA SLA Governance)
 * Bound Sheet: GRC_Operating_Hub (Tab: 05_CAPA_and_Exceptions -> Log: 07_Audit_Trail_Log)
 *
 * Behavior:
 * Runs daily via Time-Driven Trigger (or manually via runDailySlaExpiryCheck).
 * Evaluates all active Waivers (Exception_Waiver) and High-severity open CAPAs against
 * 30-day, 7-day, and Overdue SLA tiers. Uses an idempotent daily deduplication key:
 *   record_id + "_" + tier + "_" + YYYY-MM-DD
 * checked against 07_Audit_Trail_Log (Col I) so repeat runs on the same day never
 * send duplicate emails or duplicate alert log rows.
 */

var SLA_CONFIG = {
  CAPA_SHEET: "05_CAPA_and_Exceptions",
  LOG_SHEET: "07_Audit_Trail_Log",
  TIMEZONE: "Asia/Manila",
  SEND_EMAIL: true, // Set false for log-only dry run; true sends 1 consolidated digest to sheet owner
  CLOSED_STATUSES: ["closed", "waiver_expired_closed"]
};

function runDailySlaExpiryCheck() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var capaSheet = ss.getSheetByName(SLA_CONFIG.CAPA_SHEET);
  var logSheet = ss.getSheetByName(SLA_CONFIG.LOG_SHEET);

  if (!capaSheet || !logSheet) {
    throw new Error("Required tabs 05_CAPA_and_Exceptions or 07_Audit_Trail_Log not found.");
  }

  var now = new Date();
  var todayStr = Utilities.formatDate(now, SLA_CONFIG.TIMEZONE, "yyyy-MM-dd");
  var utcNow = Utilities.formatDate(now, "UTC", "yyyy-MM-dd'T'HH:mm:ss'Z'");
  var todayMidnight = parseIsoDateLocal_(todayStr);

  // Build existing Dedup_Key lookup set from 07_Audit_Trail_Log Column I (col 9)
  var existingKeys = {};
  var logLastRow = logSheet.getLastRow();
  if (logLastRow >= 2) {
    var keyValues = logSheet.getRange(2, 9, logLastRow - 1, 1).getValues();
    for (var k = 0; k < keyValues.length; k++) {
      var keyStr = String(keyValues[k][0]).trim();
      if (keyStr) existingKeys[keyStr] = true;
    }
  }

  var data = capaSheet.getDataRange().getValues();
  var alertsTriggered = [];

  for (var i = 1; i < data.length; i++) {
    var row = data[i];
    var recordId = String(row[0]).trim();
    var recordType = String(row[1]).trim();
    var severity = String(row[4]).trim();
    var title = String(row[5]).trim();
    var owner = String(row[6]).trim();
    var targetRaw = row[8]; // Col I: Current_Target_or_Expiry_Date
    var status = String(row[9]).trim();

    if (!recordId || !targetRaw) continue;
    if (SLA_CONFIG.CLOSED_STATUSES.indexOf(status.toLowerCase()) !== -1) continue;

    // Monitor all Exception_Waiver items AND all High-severity open CAPAs
    var isWaiver = (recordType === "Exception_Waiver");
    var isHighCapa = (recordType === "CAPA" && severity.toLowerCase() === "high");
    if (!isWaiver && !isHighCapa) continue;

    var targetDate = coerceToDateMidnight_(targetRaw);
    if (!targetDate) continue;

    var msPerDay = 24 * 60 * 60 * 1000;
    var daysRemaining = Math.round((targetDate.getTime() - todayMidnight.getTime()) / msPerDay);

    var tier = "";
    if (daysRemaining < 0) {
      tier = "OVERDUE";
    } else if (daysRemaining <= 7) {
      tier = "DUE_7D";
    } else if (daysRemaining <= 30) {
      tier = "DUE_30D";
    } else {
      continue; // Not yet inside 30-day alert window
    }

    var dedupKey = recordId + "_" + tier + "_" + todayStr;
    if (existingKeys[dedupKey]) {
      continue; // Idempotent skip: alert already logged/sent today
    }

    var detail = recordType + " (" + severity + ") owned by " + owner +
      " | Days Remaining: " + daysRemaining + " | Target: " +
      Utilities.formatDate(targetDate, SLA_CONFIG.TIMEZONE, "yyyy-MM-dd") +
      " | Status: " + status;

    logSheet.appendRow([
      utcNow,
      "slaExpiryAlerts.gs",
      "SLA_ALERT_TRIGGERED",
      recordId,
      "Daily_Trigger_Asia_Manila",
      tier,
      status,
      detail,
      dedupKey
    ]);

    existingKeys[dedupKey] = true;
    alertsTriggered.push({
      recordId: recordId,
      tier: tier,
      daysRemaining: daysRemaining,
      owner: owner,
      title: title,
      status: status
    });
  }

  // Send 1 consolidated email digest if new non-duplicate alerts fired
  if (SLA_CONFIG.SEND_EMAIL && alertsTriggered.length > 0) {
    var recipient = Session.getEffectiveUser().getEmail();
    if (recipient) {
      var subject = "[Aegis GRC Hub] Daily SLA & Waiver Expiry Alert (" + alertsTriggered.length + " items - " + todayStr + ")";
      var lines = [
        "Aegis Shared Services Cebu - Automated GRC SLA & Waiver Expiry Digest",
        "Run Date (Asia/Manila): " + todayStr,
        "New Alerts Triggered (Idempotent Dedup Active): " + alertsTriggered.length,
        ""
      ];
      for (var a = 0; a < alertsTriggered.length; a++) {
        var item = alertsTriggered[a];
        lines.push(
          "- [" + item.tier + "] " + item.recordId +
          " (" + item.daysRemaining + "d remaining) | Owner: " + item.owner +
          " | Status: " + item.status + " | " + item.title
        );
      }
      lines.push("");
      lines.push("Audit Trail: Logged to GRC_Operating_Hub!07_Audit_Trail_Log");
      MailApp.sendEmail(recipient, subject, lines.join("\n"));
    }
  }

  Logger.log("SLA Check Complete (" + todayStr + "): " + alertsTriggered.length + " new alerts logged.");
  return alertsTriggered.length;
}

/**
 * One-time helper: installs a daily 8:00 AM Asia/Manila time-driven trigger
 * without creating duplicate triggers.
 */
function installDailySlaTrigger() {
  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === "runDailySlaExpiryCheck") {
      Logger.log("Daily SLA trigger already installed.");
      return;
    }
  }
  ScriptApp.newTrigger("runDailySlaExpiryCheck")
    .timeBased()
    .everyDays(1)
    .atHour(8)
    .inTimezone(SLA_CONFIG.TIMEZONE)
    .create();
  Logger.log("Installed daily 8:00 AM Asia/Manila trigger for runDailySlaExpiryCheck.");
}

function parseIsoDateLocal_(isoStr) {
  var parts = isoStr.split("-");
  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

function coerceToDateMidnight_(val) {
  if (val instanceof Date && !isNaN(val.getTime())) {
    return new Date(val.getFullYear(), val.getMonth(), val.getDate());
  }
  var s = String(val).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    return parseIsoDateLocal_(s);
  }
  var parsed = new Date(s);
  if (!isNaN(parsed.getTime())) {
    return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
  }
  return null;
}
