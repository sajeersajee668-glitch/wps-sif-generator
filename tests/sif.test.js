const { generateSIF } = require("../backend/services/sifService");

test("generateSIF returns formatted SIF records", () => {
  const employees = [
    { employeeId: "E001", fullName: "Alice", iban: "AE070331234567890123456", salary: 1500, bankCode: "001" },
  ];

  const result = generateSIF(employees);

  expect(result).toHaveLength(1);
  expect(result[0]).toMatchObject({
    employeeId: "E001",
    fullName: "Alice",
    iban: "AE070331234567890123456",
    amount: "1500.00",
    currency: "AED",
  });
});
