# Testing Strategy: Geo Homz Automation

## 1. Overview

Testing procedures for the Geo Homz Automation system are planned to ensure reliability before production deployment.

> [!NOTE]
> No automated test suites, mock runners, or test data currently exist in the codebase. All testing frameworks and verification procedures described below are **`[PLANNED]`**.

---

## 2. Planned Testing Stages `[PLANNED]`

### 2.1. Local Validation `[CONFIRMED]` / `[IMPLEMENTED]`
- Validate JSON manifest structure (`src/appsscript.json`) and JavaScript syntax prior to pushing via `clasp push`.

### 2.2. Script Functional Testing `[PLANNED]`
- Develop test functions in Apps Script to validate discrete units (such as price calculation logic, string formatters, and payload builders) once modules are written `[PLANNED]`.

### 2.3. End-to-End Pipeline Verification `[PLANNED]`
- Perform staged end-to-end integration tests using controlled test submissions:
  1. Submit test intake response.
  2. Verify row insertion in Google Sheets database.
  3. Verify PDF generation and Google Drive storage.
  4. Verify email receipt with attached PDF.
  5. Verify WhatsApp message delivery to a verified test phone number.

---

## 3. Test Data Isolation `[PLANNED]`
- Establish a convention to tag or identify test records to avoid corrupting production booking records.
