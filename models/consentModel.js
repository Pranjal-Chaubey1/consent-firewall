const consents = {
  "user1-app1": {
    allowedPurposes: ["login", "delivery"]
  }
};

function getConsent(userId, appId) {
  return consents[`${userId}-${appId}`];
}

module.exports = { getConsent };
