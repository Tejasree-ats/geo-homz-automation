# System Workflow: Geo Homz Automation

## 1. High-Level Automation Pipeline

```text
┌─────────────────┐      ┌──────────────────┐      ┌─────────────────┐      ┌───────────────┐      ┌──────────────────┐
│ 1. Booking Form │ ───► │ 2. Booking Data  │ ───► │ 3. Invoice PDF  │ ───► │ 4. Email Send │ ───► │ 5. WhatsApp Alert│
│ (Intake Event)  │      │ (Canonical Store)│      │ (Render & Store)│      │  (Attach PDF) │      │  (Send Message)  │
│  [IMPLEMENTED]  │      │  [IMPLEMENTED]   │      │    [PLANNED]    │      │   [PLANNED]   │      │    [PLANNED]     │
└─────────────────┘      └──────────────────┘      └─────────────────┘      └───────────────┘      └──────────────────┘
```

---

## 2. Stage-by-Stage Workflow Breakdown

### Stage 1: Booking Intake `[IMPLEMENTED]`
- Trigger captures the form submission event via `onFormSubmit(e)`.
- `BookingIntakeService.parseFormEvent(e)` normalizes all 17 raw fields and extracts a deterministic `sourceIdentifier`.
- Strict concurrency lock (`LockService.getScriptLock()`) is acquired.

### Stage 2: Database Persistence & Idempotency `[IMPLEMENTED]`
- Checks canonical sheet (`Bookings_Database`) for existing `sourceIdentifier`.
  - If existing: returns existing record without duplicate insertion.
  - If new: generates sequential `Booking ID` (`BookingIdGenerator`) and appends canonical record with status `RECORDED`.
- Script lock is released.

### Stage 3: Invoice PDF Generation `[PLANNED]`
- Invoice data compiled and rendered into PDF invoice document `[CONFIRMED]`.
- PDF stored in Google Drive folder `[PLANNED]` (Folder ID `[TBD]`).

### Stage 4: Email Delivery `[PLANNED]`
- Confirmation email dispatched to guest with PDF attached `[CONFIRMED]` (Sender `[TBD]`).

### Stage 5: WhatsApp Notification `[PLANNED]`
- WhatsApp confirmation dispatched to guest contact number `[CONFIRMED]` (Provider `[TBD]`).
