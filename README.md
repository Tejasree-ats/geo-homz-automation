# Geo Homz Automation

Production-grade Google Apps Script automation system for **Geo Homz** homestay business.

## Purpose & Workflow

```text
Booking Form ➔ Booking Database ➔ Invoice PDF ➔ Email ➔ WhatsApp
```

- **Booking Form**: Intake guest details and booking requests.
- **Booking Database**: Store, validate, and manage reservation records.
- **Invoice PDF**: Generate custom-branded PDF invoices in Google Drive.
- **Email**: Send confirmation emails with invoice PDF attachments.
- **WhatsApp**: Trigger automated booking notifications and check-in instructions.

---

## Project Structure

```text
geo-homz/
├── src/               # Google Apps Script source files (.js / .gs)
├── appsscript.json    # Apps Script manifest file (V8 runtime)
├── .gitignore         # Rules to ignore clasp config, secrets, and temp files
└── README.md          # Documentation and workflow overview
```

---

## Current Status

- **Status**: Initial project setup
- **Runtime**: Google Apps Script V8 Runtime