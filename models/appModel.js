const bannedApps = new Set();

function banApp(appId) {
  bannedApps.add(appId);
}

function isBanned(appId) {
  return bannedApps.has(appId);
}

module.exports = { banApp, isBanned };
