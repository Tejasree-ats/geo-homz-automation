# Architectural & Technical Decisions: Geo Homz Automation

This document records the confirmed architectural decisions (ADRs) established for the **Geo Homz Automation** project.

---

### ADR-001: Modern V8 Runtime `[DECISION]`
- **Decision**: Use the modern Google Apps Script V8 runtime (`runtimeVersion: "V8"` in `src/appsscript.json`).
- **Rationale**: Enables modern ECMAScript standard features (ES6+ classes, arrow functions, destructuring, template literals).
- **Status**: `[IMPLEMENTED]`

---

### ADR-002: Local Clasp Workflow with `src/` Directory `[DECISION]`
- **Decision**: Manage development locally via `@google/clasp` with `rootDir: "src"`. Keep pushable code and active manifest in `src/`, keeping documentation in `docs/`.
- **Rationale**: Isolates production code from documentation and local tool configs.
- **Status**: `[IMPLEMENTED]`

---

### ADR-003: Timezone Configuration `[DECISION]`
- **Decision**: Set timezone to `Asia/Kolkata` in `src/appsscript.json`.
- **Rationale**: Aligns all date/time parsing, logging, and scheduled automation with the homestay's operational timezone (IST).
- **Status**: `[IMPLEMENTED]`

---

### ADR-004: Native Google Workspace Architecture (No Unnecessary External Servers) `[DECISION]`
- **Decision**: Build the automation natively on Google Apps Script and Google Workspace assets (Forms, Sheets, Drive, Gmail) rather than introducing external VPS, AWS, or Firebase servers.
- **Rationale**: Keeps architecture lightweight, cost-effective, and fully maintainable within Google Workspace.
- **Status**: `[DECISION]`

---

### ADR-005: Client Ownership of Production Assets `[DECISION]`
- **Decision**: All production assets (Google Forms, Google Sheets database, Google Drive folders, Apps Script project) belong to and must reside in the client's Google account environment.
- **Status**: `[DECISION]`

---

### ADR-006: Documentation as Single Source of Truth `[DECISION]`
- **Decision**: Treat `docs/` and `README.md` as the single source of truth for all requirements and decisions. If documentation conflicts with the user's current explicit requirement, the explicit requirement wins and documentation must be updated. TBD items must not be converted into decisions without explicit user approval.
- **Status**: `[IMPLEMENTED]`

---

### ADR-007: Zero Secrets in Source Control `[DECISION]`
- **Decision**: Never commit API keys, tokens, or credentials to version control. Store secrets in `PropertiesService.getScriptProperties()` and enforce strict `.gitignore` rules.
- **Status**: `[IMPLEMENTED]`

---

### ADR-008: Non-Blocking Auxiliary Notification Failures `[DECISION]`
- **Decision**: Auxiliary notification failures (e.g., WhatsApp API downtime) must not invalidate or roll back successful database recording or invoice generation. Errors must be logged for inspection.
- **Status**: `[DECISION]`

---

## Technical Proposals Awaiting Implementation `[PLANNED]`

The following technical implementation specifics are **`[PLANNED]`** proposals and are not yet finalized decisions:
- **Modular File Layout** (`BookingService.js`, `InvoiceService.js`, etc.): `[PLANNED]`
- **Concurrency Management & Lock Mechanism** (`LockService` timeouts & retry intervals): `[PLANNED]` (`[TBD]`)
- **Specific Error Enumerations and Status Column Values**: `[PLANNED]` (`[TBD]`)
- **Intake Trigger Binding Type** (`onFormSubmit` vs other trigger mechanisms): `[PLANNED]` (`[TBD]`)
