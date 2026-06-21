const XLSX = require("xlsx");
const { WPS_COLUMNS, toExportRow } = require("./wpsMapper");

function buildExportRows(rows = []) {
  return rows.map(toExportRow);
}

function buildWorkbookBuffer(rows = []) {
  const exportRows = buildExportRows(rows);
  const worksheet = XLSX.utils.json_to_sheet(exportRows, {
    header: WPS_COLUMNS,
  });

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "SIF");

  return XLSX.write(workbook, {
    type: "buffer",
    bookType: "xlsx",
  });
}

module.exports = {
  buildExportRows,
  buildWorkbookBuffer,
};
