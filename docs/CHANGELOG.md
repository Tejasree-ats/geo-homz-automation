# Changelog: Geo Homz Automation

All notable changes to the **Geo Homz Automation** project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [Unreleased]

### Planned Scope `[PLANNED]`
- PDF invoice generation and Google Drive storage pipeline (`InvoiceService.js`)
- Automated confirmation email dispatch with PDF attachment (`EmailService.js`)
- WhatsApp notification delivery integration (`WhatsAppService.js`)
- Room rate lookup matrix and multi-room calculation engine

---

## [0.2.0] - 2026-08-20

### Added `[IMPLEMENTED]`
- **Booking Intake & Persistence Layer**:
  - `src/Config.js`: Centralized configuration accessor for ScriptProperties and sheet constants.
  - `src/BookingIdGenerator.js`: Isolated atomic Booking ID generation (`GH000016`+) with concurrency locking.
  - `src/BookingIntakeService.js`: Normalization of 17 raw form fields and deterministic idempotency enforcement.
  - `src/DatabaseService.js`: Google Sheets canonical database store (`Bookings_Database`) preserving raw response data.
  - `src/Handlers.js`: `onFormSubmit(e)` event trigger entry point.
  - `src/Tests.js`: Self-contained unit and functional test harness for intake parsing and ID formatting.
- Updated documentation across `ARCHITECTURE.md`, `WORKFLOW.md`, and `ERROR_HANDLING.md`.

---

## [0.1.0] - 2026-08-20

### Added `[IMPLEMENTED]`
- Initial project structure with `src/`, `docs/`, `.gitignore`, and `README.md`.
- Apps Script manifest `src/appsscript.json` configured for V8 runtime and `Asia/Kolkata` timezone.
- Integration and link with standalone Google Apps Script project (Script ID: `1IlCTxmDr45L-gUliGGsoG4U7lIlAD_uJswgCUFGfXRZeK_p5wIuG_kMh`) via clasp (`3.3.0`).
- Agent operating instructions in `AGENTS.md`.
- Documentation baseline suite in `docs/`.
