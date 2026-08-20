# Error Handling & Reliability: Geo Homz Automation

## 1. Reliability & Error Strategy

The Geo Homz Automation pipeline implements structured exception handling, atomic locking, and deterministic idempotency guards.

---

## 2. Implemented Mechanisms `[IMPLEMENTED]`

1. **Structured Exception Logging `[IMPLEMENTED]`**:
   - `src/appsscript.json` configured with `"exceptionLogging": "STACKDRIVER"`.
   - All runtime intake errors logged via `console.error` with execution context.

2. **Concurrency & Atomic Locking `[IMPLEMENTED]`**:
   - `BookingIntakeService` acquires `LockService.getScriptLock()` with a configurable timeout (`Config.LOCK_TIMEOUT_MS = 30000`) before accessing the database or generating IDs.

3. **Deterministic Idempotency Protection `[IMPLEMENTED]`**:
   - Every submission extracts or builds a unique `sourceIdentifier`.
   - Duplicate triggers for an already-recorded submission return the existing canonical record and avoid generating duplicate Booking IDs or rows.

---

## 3. Downstream Error Handling `[PLANNED]`

1. **Non-Blocking Auxiliary Notification Failures `[DECISION]`**:
   - When invoice generation and notification modules are added, failures in WhatsApp or Email will not roll back canonical database persistence.
2. **Retry & Recovery Strategy `[PLANNED]`**:
   - Exponential backoff retry logic for external API network calls `[PLANNED]`.
