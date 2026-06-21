const { SIF_HEADER, SIF_LINE_SEPARATOR } = require("./constants");

function formatSIFText(records) {
  const lines = [SIF_HEADER];

  records.forEach((record) => {
    lines.push([
      record.recordNumber,
      record.employeeId,
      record.fullName,
      record.iban,
      record.amount,
      record.currency,
      record.bankCode,
    ].join(","));
  });

  return lines.join(SIF_LINE_SEPARATOR);
}

module.exports = { formatSIFText };
