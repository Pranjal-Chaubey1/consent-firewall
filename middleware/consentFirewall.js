const { detectMisuse } = require("../ai/behaviorAI");
const consentDB = require("../models/consentModel");
const appDB = require("../models/appModel");
const logsDB = require("../models/logModel");

function consentFirewall(req, res, next) {
  const { userId, appId, purpose } = req.body;

  if (appDB.isBanned(appId)) {
    return res.status(403).json({ error: "🚫 App is banned due to misuse" });
  }

  const consent = consentDB.getConsent(userId, appId);
  if (!consent || !consent.allowedPurposes.includes(purpose)) {
    return res.status(401).json({ error: "❌ Consent violation blocked" });
  }

  const logs = logsDB.logAccess(appId, purpose);

  if (detectMisuse(logs)) {
    appDB.banApp(appId);
    return res.status(403).json({
      error: "🤖 AI detected misuse. App auto-banned"
    });
  }

  next();
}

module.exports = consentFirewall;
