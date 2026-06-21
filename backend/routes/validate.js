const express = require("express");
const router = express.Router();
const { parseExcel } = require("../services/excelService");
const { validateEmployees } = require("../services/validationService");

router.post("/", (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, error: "Missing uploaded Excel file." });
  }

  const employees = parseExcel(req.file.buffer);
  const validation = validateEmployees(employees);
  res.json(validation);
});

module.exports = router;
