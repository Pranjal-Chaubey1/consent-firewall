const misuseThreshold = 5;

function detectMisuse(appLogs) {
  let suspiciousScore = 0;

  if (appLogs.accessFrequency > 10) suspiciousScore++;
  if (appLogs.purposeMismatch) suspiciousScore += 2;
  if (appLogs.thirdPartyTransfer) suspiciousScore += 3;
  if (appLogs.outsideTimeWindow) suspiciousScore++;

  return suspiciousScore >= misuseThreshold;
}

module.exports = { detectMisuse };
