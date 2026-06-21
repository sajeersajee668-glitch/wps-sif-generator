const { REQUIRED_EMPLOYEE_FIELDS } = require("../../shared/constants");
const { validateRoster } = require("./wpsValidationService");

function validateEmployees(employees) {
  const errors = [];

  employees.forEach((employee, rowIndex) => {
    REQUIRED_EMPLOYEE_FIELDS.forEach((field) => {
      if (employee[field] === undefined || employee[field] === "" || employee[field] === null) {
        errors.push({
          row: rowIndex + 1,
          field,
          message: `${field} is required for row ${rowIndex + 1}`,
        });
      }
    });

    if (employee.salary && Number.isNaN(Number(employee.salary))) {
      errors.push({ row: rowIndex + 1, field: "salary", message: "Salary must be a number." });
    }

    if (String(employee.iban).length < 15) {
      errors.push({ row: rowIndex + 1, field: "iban", message: "IBAN looks invalid." });
    }
  });

  return { valid: errors.length === 0, errors };
}

module.exports = {
  validateEmployees,
  validateRoster,
};
