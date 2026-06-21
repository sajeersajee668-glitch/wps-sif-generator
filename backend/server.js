const express = require("express");
const cors = require("cors");
const path = require("path");
const importRoute = require("./routes/import");
const exportRoute = require("./routes/export");
const adminRoute = require("./routes/admin");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/import", importRoute);
app.use("/api/export", exportRoute);
app.use("/api/admin", adminRoute);

app.use(express.static(path.join(__dirname, "../frontend")));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`WPS Salary Module running at http://localhost:${PORT}`);
});

module.exports = app;
