const express = require("express");
const dataRoutes = require("./routes/dataRoutes");

const app = express();
app.use(express.json());

app.use("/api/data", dataRoutes);

app.listen(3000, () => {
  console.log("🔥 Consent Firewall running on port 3000");
});
