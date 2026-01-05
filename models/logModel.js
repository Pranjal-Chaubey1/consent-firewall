const logs = {};

function logAccess(appId, purpose) {
  if (!logs[appId]) {
    logs[appId] = {
      accessFrequency: 0,
      purposeMismatch: false,
      thirdPartyTransfer: false,
      outsideTimeWindow: false
    };
  }

  logs[appId].accessFrequency++;

  if (purpose === "ads") logs[appId].purposeMismatch = true;
  if (logs[appId].accessFrequency > 12)
    logs[appId].thirdPartyTransfer = true;

  return logs[appId];
}

module.exports = { logAccess };
