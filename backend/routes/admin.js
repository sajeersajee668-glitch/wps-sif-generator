const express = require("express");
const { getRoster, updateRosterRow, getCompanyMeta, setCompanyMeta } = require("../services/rosterStore");
const { validateRoster } = require("../services/validationService");

const router = express.Router();

router.get("/roster", (req, res) => {
  const rows = getRoster();
  const validation = validateRoster(rows);

  res.json({
    success: true,
    company: getCompanyMeta(),
    rows,
    validation,
  });
});

router.post("/company", (req, res) => {
  setCompanyMeta(req.body || {});
  res.json({
    success: true,
    company: getCompanyMeta(),
  });
});

router.patch("/row/:rowId", (req, res) => {
  const { rowId } = req.params;
  const updatedRow = updateRosterRow(rowId, req.body || {});
  const rows = getRoster();
  const validation = validateRoster(rows);

  res.json({
    success: true,
    rows,
    updatedRow,
    validation,
  });
});

module.exports = router;
