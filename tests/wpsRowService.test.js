const { mapRowToWps, normalizeRows, toExportRow, WPS_COLUMNS } = require("../backend/services/wpsRowService");

test("WPS_COLUMNS is defined and contains expected keys", () => {
  expect(WPS_COLUMNS).toContain("Salary Month");
  expect(WPS_COLUMNS).toContain("Fixed Amt");
  expect(WPS_COLUMNS).toContain("Total");
});

test("mapRowToWps normalizes row values and computes total", () => {
  const input = {
    SalaryMonth: "2026-06",
    MOLID: "MOL123",
    RoutingCode: "R001",
    ACCOUNTNO: "AE070331234567890123456",
    "Employee Name": "Alice",
    PersonID: "P001",
    LeaveDays: 2,
    "Fixed Amount": 1200,
    VariableAmt: 300,
    Total: 1500,
    Comments: " payroll " ,
  };

  const mapped = mapRowToWps(input, 0);

  expect(mapped._rowNo).toBe(1);
  expect(mapped["Salary Month"]).toBe("2026-06");
  expect(mapped["MOL ID"]).toBe("MOL123");
  expect(mapped["Routing Code"]).toBe("R001");
  expect(mapped["ACCOUNT NO"]).toBe("AE070331234567890123456");
  expect(mapped["Employee Name"]).toBe("Alice");
  expect(mapped["Person ID"]).toBe("P001");
  expect(mapped["Leave Days"]).toBe("2");
  expect(mapped["Fixed Amt"]).toBe(1200);
  expect(mapped["Variable Amt"]).toBe(300);
  expect(mapped.Total).toBe(1500);
  expect(mapped.Remarks).toBe("payroll");
});

test("normalizeRows applies mapping across multiple rows", () => {
  const rawRows = [
    { "Employee Name": "Alice", "Fixed Amt": 100, "Variable Amt": 50 },
    { "Employee Name": "Bob", FixedAmount: 200, VariableAmount: 25 },
  ];

  const normalized = normalizeRows(rawRows);

  expect(normalized).toHaveLength(2);
  expect(normalized[0]["Employee Name"]).toBe("Alice");
  expect(normalized[1]["Employee Name"]).toBe("Bob");
  expect(normalized[1].Total).toBe(225);
});

test("toExportRow formats row values and preserves blanks", () => {
  const row = {
    "Salary Month": "2026-06",
    "MOL ID": "MOL123",
    "Fixed Amt": 500,
    "Variable Amt": 100,
    "Remarks": "OK",
  };

  const exportRow = toExportRow(row);

  expect(exportRow["Salary Month"]).toBe("2026-06");
  expect(exportRow["MOL ID"]).toBe("MOL123");
  expect(exportRow["Fixed Amt"]).toBe(500);
  expect(exportRow["Variable Amt"]).toBe(100);
  expect(exportRow.Total).toBe(600);
  expect(exportRow["ACCOUNT NO"]).toBe("");
});
