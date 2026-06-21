const { parseExcel } = require("../backend/services/excelService");
const XLSX = require("xlsx");

function buildWorkbook(data) {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Payroll");
  return XLSX.write(workbook, { bookType: "xlsx", type: "buffer" });
}

test("parseExcel maps standard payroll columns", () => {
  const buffer = buildWorkbook([
    { EmployeeID: "E001", Name: "Alice", IBAN: "AE070331234567890123456", Salary: 1500 },
  ]);

  const records = parseExcel(buffer);

  expect(records).toHaveLength(1);
  expect(records[0]).toMatchObject({ employeeId: "E001", fullName: "Alice", iban: "AE070331234567890123456", salary: 1500 });
});
