const express = require("express");
const multer = require("multer");
const { importWpsFile } = require("../services/excelService");
const { validateRoster } = require("../services/validationService");
const { setRoster, setCompanyMeta } = require("../services/rosterStore");

const router = express.Router();
const upload = multer();

router.post("/file", upload.single("file"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const rows = importWpsFile(req.file.buffer);
    setRoster(rows);

    if (req.body.salaryMonth) {
      setCompanyMeta({ salaryMonth: req.body.salaryMonth });
    }

    const validation = validateRoster(rows);

    return res.json({
      success: true,
      rows,
      validation,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
