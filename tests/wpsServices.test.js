const XLSX = require("xlsx");
const { importWpsFile } = require("../backend/services/wpsImportService");
const { buildExportRows, buildWorkbookBuffer } = require("../backend/services/sifExportService");
const { setRoster, getRoster, updateRosterRow } = require("../backend/services/rosterStore");

function buildWorkbook(data) {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Payroll");
  return XLSX.write(workbook, { bookType: "xlsx", type: "buffer" });
}

test("importWpsFile reads uploaded Excel and normalizes WPS rows", () => {
  const buffer = buildWorkbook([
    {
      "SalaryMonth": "2026-06",
      "MOLID": "MOL123",
      "RoutingCode": "R001",
      "AccountNo": "AE070331234567890123456",
      "Employee Name": "Alice",
      "Person ID": "P001",
      "LeaveDays": 1,
      "Fixed Amount": 1000,
      "VariableAmt": 200,
      Remarks: "OK",
    },
  ]);

  const rows = importWpsFile(buffer);

  expect(rows).toHaveLength(1);
  expect(rows[0]["Salary Month"]).toBe("2026-06");
  expect(rows[0]["Fixed Amt"]).toBe(1000);
  expect(rows[0]["Variable Amt"]).toBe(200);
  expect(rows[0].Total).toBe(1200);
});

test("buildExportRows and buildWorkbookBuffer generate a workbook with WPS columns", () => {
  const rows = [
    {
      "Salary Month": "2026-06",
      "MOL ID": "MOL123",
      "Routing Code": "R001",
      "ACCOUNT NO": "AE070331234567890123456",
      "Employee Name": "Alice",
      "Person ID": "P001",
      "Leave Days": "1",
      "Fixed Amt": 1000,
      "Variable Amt": 200,
      Total: 1200,
      Remarks: "OK",
    },
  ];

  const exportRows = buildExportRows(rows);
  expect(exportRows[0]["Fixed Amt"]).toBe(1000);
  expect(exportRows[0]["Total"]).toBe(1200);

  const buffer = buildWorkbookBuffer(rows);
  const workbook = XLSX.read(buffer, { type: "buffer" });
  const imported = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]], { defval: "" });

  expect(imported).toHaveLength(1);
  expect(imported[0]["Employee Name"]).toBe("Alice");
  expect(imported[0]["Total"]).toBe(1200);
});

test("rosterStore updates rows and recomputes Total after patch", () => {
  setRoster([
    { _rowId: "row-1", _rowNo: 1, "Employee Name": "Alice", "Fixed Amt": 100, "Variable Amt": 50, Total: 150 },
  ]);

  const updated = updateRosterRow("row-1", { "Fixed Amt": 200 });

  expect(updated["Fixed Amt"]).toBe(200);
  expect(updated["Variable Amt"]).toBe(50);
  expect(updated.Total).toBe(250);
  expect(getRoster()[0].Total).toBe(250);
});
