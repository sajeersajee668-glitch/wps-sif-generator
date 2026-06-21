# API Reference

## Generate SIF

POST `/api/sif`

Request:
- form-data: `file` — Excel workbook containing payroll rows.

Response:
- `success`: boolean
- `data`: generated SIF records
- `sifText`: raw SIF file content
- `errors`: validation issues when present

## Validate Payroll

POST `/api/validate`

Request:
- form-data: `file` — Excel workbook

Response:
- `valid`: boolean
- `errors`: array of validation problems

## Export SIF File

POST `/api/export`

Request:
- form-data: `file` — Excel workbook

Response:
- returns a `.sif` file attachment for download
