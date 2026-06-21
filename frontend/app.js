const form = document.getElementById("upload-form");
const fileInput = document.getElementById("payroll-file");
const exportButton = document.getElementById("export-button");
const statusEl = document.getElementById("status");
const previewEl = document.getElementById("preview");

function renderPreview(records) {
  if (!Array.isArray(records) || records.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "No records to preview.";
    previewEl.appendChild(emptyMessage);
    return;
  }

  const headers = Object.keys(records[0]);
  const table = document.createElement("table");
  const headRow = document.createElement("tr");

  headers.forEach((header) => {
    const th = document.createElement("th");
    th.textContent = header;
    headRow.appendChild(th);
  });

  table.appendChild(headRow);
  records.slice(0, 10).forEach((record) => {
    const row = document.createElement("tr");
    headers.forEach((header) => {
      const td = document.createElement("td");
      td.textContent = record[header];
      row.appendChild(td);
    });
    table.appendChild(row);
  });

  previewEl.appendChild(table);
}

function renderValidation(validation) {
  if (!validation || !validation.summary) return;

  const summary = document.createElement("div");
  summary.className = "validation-summary";
  summary.innerHTML = `
    <p><strong>Validation</strong></p>
    <p>Errors: ${validation.summary.errors} | Warnings: ${validation.summary.warnings}</p>
  `;

  previewEl.appendChild(summary);
}

function showStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.style.color = isError ? "#f87171" : "#a5f3fc";
}

async function downloadExport() {
  try {
    const response = await fetch("/api/export/sif");
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      showStatus(error.message || "Failed to download export.", true);
      return;
    }

    const blob = await response.blob();
    const disposition = response.headers.get("Content-Disposition") || "";
    const match = disposition.match(/filename="(.+)"/);
    const filename = match ? match[1] : "WPS_SIF.xlsx";
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showStatus("Export downloaded successfully.");
  } catch (err) {
    showStatus(err.message || "Export failed.", true);
  }
}

async function uploadAndGenerate(file) {
  exportButton.disabled = true;
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("/api/import/file", {
    method: "POST",
    body: formData,
  });

  const result = await response.json();
  if (!response.ok) {
    showStatus(result.message || "Failed to generate preview.", true);
    previewEl.innerHTML = "";
    previewEl.textContent = JSON.stringify(result, null, 2);
    return;
  }

  showStatus("Preview loaded successfully.");
  previewEl.innerHTML = "";
  renderValidation(result.validation);
  renderPreview(result.rows);

  exportButton.disabled = result.validation.summary.errors > 0;
}

async function previewSelectedFile() {
  const file = fileInput.files[0];
  if (!file) {
    showStatus("Select an Excel file first.", true);
    return;
  }

  showStatus("Uploading and generating preview...", false);
  await uploadAndGenerate(file);
}

fileInput.addEventListener("change", previewSelectedFile);
exportButton.addEventListener("click", downloadExport);

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  await previewSelectedFile();
});
