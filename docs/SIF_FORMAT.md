# SIF Format

This repository produces a simple comma-separated SIF export for WPS payroll use.

Each line contains:
- `recordNumber`
- `employeeId`
- `fullName`
- `iban`
- `amount`
- `currency`
- `bankCode`

Example:
```
WPS SIF EXPORT
1,E001,Alice,AE070331234567890123456,1500.00,AED,001
```