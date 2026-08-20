# Agent Guidelines for Geo Homz Automation

This document provides mandatory operational instructions for AI coding assistants working in the **Geo Homz Automation** codebase.

---

## 1. Core Operating Principles

1. **Documentation as Source of Truth**:
   - Treat the documentation in `docs/` and `README.md` as the single source of truth for the project.
   - Read relevant documentation in `docs/` before proposing, creating, or modifying any code.
   - If documentation conflicts with the user's current explicit requirement, the current explicit requirement wins, and the documentation must then be updated.

2. **No Invented Requirements**:
   - Never invent business requirements, form fields, column names, schema structures, invoice formulas, GST/tax rules, payment terms, or external provider configurations.
   - If a business rule or requirement is unspecified, explicitly mark it as `TBD` or ask the user for confirmation.
   - **TBD information must never be converted into implementation decisions without explicit user confirmation or approval.**

3. **Security & Credential Protection**:
   - Never expose, log, hardcode, or commit sensitive credentials, API keys, OAuth tokens, `.clasprc.json`, `.clasp.json`, or environment variables.
   - Ensure all secrets remain properly git-ignored.

4. **Preserve Production & Tooling Configuration**:
   - Never casually modify production configurations, Apps Script manifest (`src/appsscript.json`), project bindings, or clasp linkage.
   - The project is linked to Google Apps Script standalone project (Script ID: `1IlCTxmDr45L-gUliGGsoG4U7lIlAD_uJswgCUFGfXRZeK_p5wIuG_kMh`) with `rootDir: "src"`. Do not create new Apps Script projects or overwrite `.clasp.json` settings.

5. **Incremental, Focused Changes**:
   - Make small, surgical, incremental modifications.
   - Avoid whole-file rewrites and avoid unrelated refactoring.

6. **Preserve Idempotency & Reliability**:
   - Ensure all automation flows (form submissions, invoice generation, email sending, WhatsApp alerts) are designed with idempotency guards to prevent duplicate processing, multiple invoice generation, or duplicate message dispatch.
   - Preserve robust structured logging (`STACKDRIVER`) and error handling across all modules.

7. **Documentation Maintenance**:
   - Update relevant files in `docs/` whenever architectural patterns, workflows, data models, or business rules are decided, modified, or implemented.
   - Keep `docs/CHANGELOG.md` updated with significant changes.

8. **Validation & Completion Reporting**:
   - Validate syntax, manifest compatibility, and clasp sync before claiming completion.
   - At the conclusion of every task, explicitly report:
     - Files created or modified
     - Assumptions made
     - Important decisions recorded
     - Remaining `TBD` items

---

## 2. Status Classification Standards

When documenting or discussing system elements, strictly use and distinguish these status indicators:
- **`[CONFIRMED]`**: Verified facts confirmed by project handoff or repository inspection.
- **`[TBD]`**: Pending or unknown requirements awaiting clarification.
- **`[DECISION]`**: Architectural or design decisions formally adopted.
- **`[IMPLEMENTED]`**: Fully implemented, validated, and pushed functionality.
- **`[PLANNED]`**: Identified scope/features planned for future development.

Do **NOT** describe planned functionality as implemented.
