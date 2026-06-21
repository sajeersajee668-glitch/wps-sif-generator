const { WPS_COLUMNS, COLUMN_ALIASES } = require("../config/wpsSchema");
const { toFixed2 } = require("../utils/number");

function findValue(row, canonicalKey) {
  const aliases = COLUMN_ALIASES[canonicalKey] || [canonicalKey];

  for (const alias of aliases) {
    if (row[alias] !== undefined) return row[alias];
  }

  return "";
}

function normalizeMonth(value) {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

function normalizeText(value) {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

function mapRowToWps(row, rowIndex = 0) {
  const fixedAmt = toFixed2(findValue(row, "Fixed Amt"));
  const variableAmt = toFixed2(findValue(row, "Variable Amt"));

  // If uploaded Total exists, we still recompute final total from fixed + variable
  // because workflows depend on editable fixed/variable values.
  const total = toFixed2(fixedAmt + variableAmt);

  return {
    _rowId: `row-${Date.now()}-${rowIndex}`,
    _rowNo: rowIndex + 1,
    "Salary Month": normalizeMonth(findValue(row, "Salary Month")),
    "MOL ID": normalizeText(findValue(row, "MOL ID")),
    "Routing Code": normalizeText(findValue(row, "Routing Code")),
    "ACCOUNT NO": normalizeText(findValue(row, "ACCOUNT NO")),
    "Employee Name": normalizeText(findValue(row, "Employee Name")),
    "Person ID": normalizeText(findValue(row, "Person ID")),
    "Leave Days": normalizeText(findValue(row, "Leave Days")),
    "Fixed Amt": fixedAmt,
    "Variable Amt": variableAmt,
    Total: total,
    Remarks: normalizeText(findValue(row, "Remarks")),
  };
}

function normalizeRows(rawRows = []) {
  return rawRows.map((row, index) => mapRowToWps(row, index));
}

function toExportRow(row) {
  return {
    "Salary Month": row["Salary Month"] || "",
    "MOL ID": row["MOL ID"] || "",
    "Routing Code": row["Routing Code"] || "",
    "ACCOUNT NO": row["ACCOUNT NO"] || "",
    "Employee Name": row["Employee Name"] || "",
    "Person ID": row["Person ID"] || "",
    "Leave Days": row["Leave Days"] || "",
    "Fixed Amt": toFixed2(row["Fixed Amt"]),
    "Variable Amt": toFixed2(row["Variable Amt"]),
    Total: toFixed2(row["Fixed Amt"] + row["Variable Amt"]),
    Remarks: row["Remarks"] || "",
  };
}

module.exports = {
  WPS_COLUMNS,
  mapRowToWps,
  normalizeRows,
  toExportRow,
};
