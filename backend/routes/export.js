const express = require("express");
const { getRoster, getCompanyMeta } = require("../services/rosterStore");
const { validateRoster } = require("../services/validationService");
const { buildWorkbookBuffer } = require("../services/sifExportService");

const router = express.Router();

router.get("/sif", (req, res) => {
  try {
    const rows = getRoster();
    const validation = validateRoster(rows);

    if (validation.summary.errors > 0) {
      return res.status(400).json({
        success: false,
        message: "Cannot export. Please resolve error-level validation issues first.",
        validation,
      });
    }

    const salaryMonth = getCompanyMeta().salaryMonth || "";
    const safeMonth = String(salaryMonth).replace(/[^\w\-]+/g, "_");
    const fileName = `WPS_SIF_${safeMonth}.xlsx`;
    const buffer = buildWorkbookBuffer(rows);

    res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");

    return res.send(buffer);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
