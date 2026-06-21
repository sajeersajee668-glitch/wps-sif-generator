const XLSX = require("xlsx");
const { toNumber } = require("../utils/number");
const { importWpsFile: importWpsFileFromWps } = require("./wpsImportService");

function parseExcel(buffer) {
  const workbook = XLSX.read(buffer, { type: "buffer" });
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const rows = XLSX.utils.sheet_to_json(sheet, { defval: "" });

  return rows.map((row) => ({
    employeeId: String(row.EmployeeID || row.employeeId || row.ID || "").trim(),
    fullName: String(row.Name || row.FullName || row.fullName || "").trim(),
    iban: String(row.IBAN || row.Iban || row.iban || "").trim(),
    salary: toNumber(row.Salary || row.salary || row.Amount || row.amount || 0),
    bankCode: String(row.BankCode || row.bankCode || "").trim(),
  }));
}

module.exports = {
  parseExcel,
  importWpsFile: importWpsFileFromWps,
};
