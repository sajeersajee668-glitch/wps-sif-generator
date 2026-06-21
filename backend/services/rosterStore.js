const { toFixed2 } = require("../utils/number");

let currentRoster = [];
let companyMeta = {
  companyName: "Saad Exchange",
  salaryMonth: "",
  notes: "",
};

function setRoster(rows) {
  currentRoster = Array.isArray(rows) ? rows : [];
}

function getRoster() {
  return currentRoster;
}

function updateRosterRow(rowId, patch = {}) {
  let updatedRow;

  currentRoster = currentRoster.map((row) => {
    if (row._rowId !== rowId) return row;

    const fixed = patch["Fixed Amt"] !== undefined ? Number(patch["Fixed Amt"]) || 0 : row["Fixed Amt"];
    const variable = patch["Variable Amt"] !== undefined ? Number(patch["Variable Amt"]) || 0 : row["Variable Amt"];

    updatedRow = {
      ...row,
      ...patch,
      "Fixed Amt": fixed,
      "Variable Amt": variable,
      Total: toFixed2(fixed + variable),
    };

    return updatedRow;
  });

  return updatedRow;
}

function setCompanyMeta(meta = {}) {
  companyMeta = {
    ...companyMeta,
    ...meta,
  };
}

function getCompanyMeta() {
  return companyMeta;
}

module.exports = {
  setRoster,
  getRoster,
  updateRosterRow,
  setCompanyMeta,
  getCompanyMeta,
};
