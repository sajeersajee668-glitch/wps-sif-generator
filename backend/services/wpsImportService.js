const XLSX = require("xlsx");
const { normalizeRows } = require("./wpsMapper");

function parseWorkbook(buffer) {
  const workbook = XLSX.read(buffer, { type: "buffer" });
  const firstSheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[firstSheetName];

  return XLSX.utils.sheet_to_json(worksheet, {
    defval: "",
  });
}

function importWpsFile(buffer) {
  const rawRows = parseWorkbook(buffer);
  return normalizeRows(rawRows);
}

module.exports = {
  importWpsFile,
  parseWorkbook,
};
