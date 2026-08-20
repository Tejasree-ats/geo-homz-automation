# Third-Party Integrations: Geo Homz Automation

## 1. Google Workspace Ecosystem

| Service | Purpose | Integration Details | Status |
| :--- | :--- | :--- | :--- |
| **Google Apps Script** | Core automation runtime | Standalone project (`1IlCTxmDr45L-gUliGGsoG4U7lIlAD_uJswgCUFGfXRZeK_p5wIuG_kMh`) using V8 runtime and clasp (`rootDir: "src"`). | `[CONFIRMED]` / `[IMPLEMENTED]` |
| **Google Booking Form** | Guest intake mechanism | Existing Form `Proforma 2026` (`docs.google.com/forms/d/179odoy0vgGyuI46LeX8YkqmxMPVhyNpGqLvJAZ41a6A/edit`). | `[CONFIRMED]` |
| **Google Sheets Database** | Response & reservation persistence | Target sheet: `GHS Bookings -DEV 2026 - Proforma` (17 columns). | `[CONFIRMED]` |
| **Google Drive** | Invoices and ID uploads | Storage for generated PDF invoices (Folder ID `[TBD]`) and guest ID uploads (`ID Front & back`). | `[CONFIRMED]` / `[TBD]` |
| **Invoice Generator** | PDF rendering engine | Populates Non-GST Proforma template with booking, guest, bank details, and amounts. | `[PLANNED]` |
| **Gmail Service** | Confirmation email dispatch | Sender identity, subject, and body format `[TBD]`. | `[PLANNED]` (`[TBD]`) |

---

## 2. Bank & Payment Integration Details `[CONFIRMED]`

As confirmed from the invoice template:
- **Account Holder Name**: `Propcorp Web Solutions`
- **Bank Name**: `ICICI Bank`
- **Account Number**: `905501560`
- **IFSC Code**: `ICIC0000009`
- **Branch**: `Nungambakkam`

---

## 3. WhatsApp Notification Service `[PLANNED]`

- **Provider**: `[TBD]` (No WhatsApp provider selected yet).
- **Integration Mechanism**: `[TBD]` (HTTP REST API via `UrlFetchApp`).
- **Authentication**: Secure storage in `PropertiesService.getScriptProperties()` `[DECISION]`.
- **Templates & Content**: Message template name, variables, and dispatch triggers `[TBD]`.
