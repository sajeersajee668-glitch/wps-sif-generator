const { validateRoster, validateRow, isLikelyIBANorAccount } = require("../backend/services/wpsValidationService");

test("isLikelyIBANorAccount returns false for blank values", () => {
  expect(isLikelyIBANorAccount("")).toBe(false);
  expect(isLikelyIBANorAccount(null)).toBe(false);
});

test("isLikelyIBANorAccount returns true for long numeric strings", () => {
  expect(isLikelyIBANorAccount("12345678")).toBe(true);
  expect(isLikelyIBANorAccount(" AE070331234567890123456 ")).toBe(true);
});

test("validateRow reports missing required fields and warnings", () => {
  const issues = validateRow({
    "Employee Name": "",
    "Person ID": "",
    "ACCOUNT NO": "",
    "Fixed Amt": 100,
    "Variable Amt": 50,
    Total: 160,
  });

  expect(issues).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ code: "EMPLOYEE_NAME_MISSING" }),
      expect.objectContaining({ code: "PERSON_ID_MISSING" }),
      expect.objectContaining({ code: "ACCOUNT_MISSING" }),
      expect.objectContaining({ code: "TOTAL_MISMATCH" }),
    ])
  );
});

test("validateRow flags zero salary and negative salary", () => {
  expect(validateRow({ "Employee Name": "Alice", "Person ID": "P001", "ACCOUNT NO": "AE12345678", "Fixed Amt": 0, "Variable Amt": 0, Total: 0 })).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ code: "ZERO_SALARY" }),
    ])
  );

  expect(validateRow({ "Employee Name": "Bob", "Person ID": "P002", "ACCOUNT NO": "AE12345678", "Fixed Amt": -10, "Variable Amt": 20, Total: 10 })).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ code: "NEGATIVE_SALARY" }),
    ])
  );
});

test("validateRoster detects duplicate Person IDs", () => {
  const rows = [
    { _rowId: "row-1", _rowNo: 1, "Employee Name": "Alice", "Person ID": "P001", "ACCOUNT NO": "AE12345678", "Fixed Amt": 100, "Variable Amt": 50, Total: 150 },
    { _rowId: "row-2", _rowNo: 2, "Employee Name": "Bob", "Person ID": "P001", "ACCOUNT NO": "AE12345678", "Fixed Amt": 120, "Variable Amt": 30, Total: 150 },
  ];

  const result = validateRoster(rows);

  expect(result.summary.totalRows).toBe(2);
  expect(result.summary.errors).toBe(0);
  expect(result.summary.warnings).toBe(2);
  expect(result.rows[0].issues).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ code: "DUPLICATE_PERSON_ID" }),
    ])
  );
});
