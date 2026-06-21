const { validateEmployees } = require("../backend/services/validationService");

test("validateEmployees rejects missing required fields", () => {
  const records = [{ employeeId: "", fullName: "", iban: "", salary: "" }];
  const validation = validateEmployees(records);

  expect(validation.valid).toBe(false);
  expect(validation.errors.length).toBeGreaterThan(0);
});

test("validateEmployees accepts valid records", () => {
  const records = [{ employeeId: "E001", fullName: "Alice", iban: "AE070331234567890123456", salary: 2000 }];
  const validation = validateEmployees(records);

  expect(validation.valid).toBe(true);
  expect(validation.errors).toHaveLength(0);
});
