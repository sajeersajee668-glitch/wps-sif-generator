function toNumber(value) {
  if (value === null || value === undefined || value === "") return 0;

  const cleaned = String(value).replace(/,/g, "").trim();
  const n = Number(cleaned);

  return Number.isFinite(n) ? n : 0;
}

function toFixed2(value) {
  const n = toNumber(value);
  return Math.round(n * 100) / 100;
}

module.exports = {
  toNumber,
  toFixed2,
};
