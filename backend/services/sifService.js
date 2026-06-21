const { CURRENCY } = require("../../shared/constants");
const { toNumber } = require("../utils/number");

function generateSIF(employees) {
  return employees.map((employee, index) => ({
    recordNumber: index + 1,
    employeeId: employee.employeeId,
    fullName: employee.fullName,
    iban: employee.iban,
    amount: toNumber(employee.salary || 0).toFixed(2),
    currency: CURRENCY,
    bankCode: employee.bankCode || "",
  }));
}

module.exports = { generateSIF };
