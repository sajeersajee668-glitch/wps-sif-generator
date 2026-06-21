const { toFixed2 } = require("../utils/number");

function isLikelyIBANorAccount(value) {
  if (!value) return false;
  const s = String(value).replace(/\s+/g, "").trim();
  return s.length >= 8;
}

function validateRow(row) {
  const issues = [];
  const fixed = toFixed2(row["Fixed Amt"]);
  const variable = toFixed2(row["Variable Amt"]);
  const expectedTotal = toFixed2(fixed + variable);
  const currentTotal = toFixed2(row["Total"]);

  if (!row["Employee Name"]) {
    issues.push({
      type: "error",
      code: "EMPLOYEE_NAME_MISSING",
      message: "Employee Name is missing",
    });
  }

  if (!row["Person ID"]) {
    issues.push({
      type: "error",
      code: "PERSON_ID_MISSING",
      message: "Person ID is missing",
    });
  }

  if (!row["ACCOUNT NO"]) {
    issues.push({
      type: "warning",
      code: "ACCOUNT_MISSING",
      message: "Account / IBAN is blank",
    });
  } else if (!isLikelyIBANorAccount(row["ACCOUNT NO"])) {
    issues.push({
      type: "warning",
      code: "ACCOUNT_SHORT",
      message: "Account / IBAN looks too short",
    });
  }

  if (fixed < 0 || variable < 0) {
    issues.push({
      type: "error",
      code: "NEGATIVE_SALARY",
      message: "Fixed or Variable amount cannot be negative",
    });
  }

  if (currentTotal !== expectedTotal) {
    issues.push({
      type: "warning",
      code: "TOTAL_MISMATCH",
      message: `Total adjusted to ${expectedTotal.toFixed(2)} from Fixed + Variable`,
    });
  }

  if (fixed === 0 && variable === 0) {
    issues.push({
      type: "warning",
      code: "ZERO_SALARY",
      message: "Salary is 0. Keep only if intentionally set to zero.",
    });
  }

  return issues;
}

function validateRoster(rows = []) {
  const duplicateTracker = new Map();
  const result = rows.map((row) => ({
    rowId: row._rowId,
    rowNo: row._rowNo,
    employeeName: row["Employee Name"],
    personId: row["Person ID"],
    issues: validateRow(row),
  }));

  for (const row of rows) {
    const pid = String(row["Person ID"] || "").trim();
    if (!pid) continue;

    if (!duplicateTracker.has(pid)) duplicateTracker.set(pid, []);
    duplicateTracker.get(pid).push(row);
  }

  for (const [pid, entries] of duplicateTracker.entries()) {
    if (entries.length > 1) {
      for (const entry of entries) {
        const bucket = result.find((r) => r.rowId === entry._rowId);
        if (bucket) {
          bucket.issues.push({
            type: "warning",
            code: "DUPLICATE_PERSON_ID",
            message: `Duplicate Person ID detected: ${pid}`,
          });
        }
      }
    }
  }

  const summary = {
    totalRows: rows.length,
    errors: 0,
    warnings: 0,
  };

  for (const item of result) {
    for (const issue of item.issues) {
      if (issue.type === "error") summary.errors += 1;
      if (issue.type === "warning") summary.warnings += 1;
    }
  }

  return {
    rows: result,
    summary,
  };
}

module.exports = {
  validateRoster,
  validateRow,
  isLikelyIBANorAccount,
};
