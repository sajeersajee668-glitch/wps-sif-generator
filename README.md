# WPS SIF Generator

A clean production-ready architecture for generating UAE WPS SIF payment files from Excel payroll sheets.

## Structure

- `frontend/` — Static UI, upload form, preview, and download actions.
- `backend/` — Express API, Excel parsing, validation, SIF generation.
- `shared/` — Constants, helper utilities, formatters.
- `tests/` — Unit tests for generator, parser, and validator.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. Open `http://localhost:3000` in your browser.

## Notes

- The frontend uploads an Excel file to `/api/sif`.
- The backend parses the workbook and returns WPS-compliant SIF output.
- Use `outputs/` for generated files and `uploads/` for temporary payloads.
