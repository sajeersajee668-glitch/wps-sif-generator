const express = require("express");
const router = express.Router();
const { parseExcel } = require("../services/excelService");
const { generateSIF } = require("../services/sifService");
const { validateEmployees } = require("../services/validationService");
const { formatSIFText } = require("../../shared/formatters");

router.post("/", async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: "Missing uploaded Excel file." });
    }

    const employees = parseExcel(req.file.buffer);
    const validation = validateEmployees(employees);

    if (!validation.valid) {
      return res.status(400).json({ success: false, errors: validation.errors });
    }

    const sifRecords = generateSIF(employees);
    const sifText = formatSIFText(sifRecords);

    res.json({ success: true, data: sifRecords, sifText });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
