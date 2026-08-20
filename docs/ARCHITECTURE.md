# System Architecture: Geo Homz Automation

## 1. High-Level Automation Pipeline

```text
┌─────────────────┐      ┌──────────────────┐      ┌─────────────────┐      ┌───────────────┐      ┌──────────────────┐
│ 1. Booking Form │ ───► │ 2. Booking Data  │ ───► │ 3. Invoice PDF  │ ───► │ 4. Email Send │ ───► │ 5. WhatsApp Alert│
│ (Intake Event)  │      │ (Canonical Store)│      │ (Drive Storage) │      │  (Attach PDF) │      │  (Send Message)  │
│  [IMPLEMENTED]  │      │  [IMPLEMENTED]   │      │    [PLANNED]    │      │   [PLANNED]   │      │    [PLANNED]     │
└─────────────────┘      └──────────────────┘      └─────────────────┘      └───────────────┘      └──────────────────┘
```

---

## 2. Architectural Layers

| Layer / Component | Description | Current Status |
| :--- | :--- | :--- |
| **Local Tooling & Clasp** | Local workspace linked via `@google/clasp` (`3.3.0`) to standalone script ID `1IlCTxmDr45L-gUliGGsoG4U7lIlAD_uJswgCUFGfXRZeK_p5wIuG_kMh` with `rootDir: "src"`. | `[CONFIRMED]` / `[IMPLEMENTED]` |
| **Manifest & Runtime** | `src/appsscript.json` configured with V8 runtime, `Asia/Kolkata` timezone, and Stackdriver exception logging. | `[CONFIRMED]` / `[IMPLEMENTED]` |
| **Intake Trigger & Handler** | `onFormSubmit` handler capturing form submission events or spreadsheet rows. | `[IMPLEMENTED]` |
| **Booking ID Generator** | Atomic ID generation mechanism (`GH` + 6 digits) isolated as temporary/TBD algorithm. | `[IMPLEMENTED]` (Algorithm `[TBD]`) |
| **Database Persistence** | `DatabaseService` maintaining canonical booking store (`Bookings_Database`) while preserving raw response sheets. | `[IMPLEMENTED]` |
| **Invoice Engine** | Generation pipeline rendering customized PDF invoices and storing in Google Drive. | `[PLANNED]` (Template format `[TBD]`) |
| **Email Notifier** | Email dispatch service delivering confirmation and attaching the invoice PDF. | `[PLANNED]` (Sender & template `[TBD]`) |
| **WhatsApp Notifier** | Messaging service delivering booking alerts to guest phone numbers. | `[PLANNED]` (Provider & API details `[TBD]`) |

---

## 3. Modular Code Structure

```text
src/
├── appsscript.json          # Apps Script manifest [IMPLEMENTED]
├── Config.js                # Configuration accessor and sheet constants [IMPLEMENTED]
├── Handlers.js              # onFormSubmit trigger entry point [IMPLEMENTED]
├── BookingIdGenerator.js    # Atomic Booking ID generator [IMPLEMENTED] (Algorithm [TBD])
├── BookingIntakeService.js  # Normalization, validation, idempotency coordinator [IMPLEMENTED]
├── DatabaseService.js       # Canonical Google Sheets database persistence [IMPLEMENTED]
├── Tests.js                 # Unit and functional test harness [IMPLEMENTED]
├── InvoiceService.js        # PDF invoice generation [PLANNED]
├── EmailService.js          # Email composition and delivery [PLANNED]
└── WhatsAppService.js       # WhatsApp messaging client [PLANNED]
```
