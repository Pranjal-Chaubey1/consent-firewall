const express = require("express");
const consentFirewall = require("../middleware/consentFirewall");

const router = express.Router();

router.post("/access", consentFirewall, (req, res) => {
  res.json({
    message: "✅ Data access granted under valid consent"
  });
});

module.exports = router;
