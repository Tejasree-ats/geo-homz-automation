# Project Context: Geo Homz Automation

## 1. Overview

- **Project Name**: Geo Homz Automation `[CONFIRMED]`
- **Business Domain**: Homestay hospitality business for **Geo Homz** located in Kilakarai, Ramanathapuram District, Tamil Nadu `[CONFIRMED]`
- **Properties & Inventory**:
  - **Vintage Rooms**: 13 units (`101`, `102`, `103`, `201`, `202`, `203`, `204`, `301`, `302`, `303`, `304`, `401`, `402`, `403`) `[CONFIRMED]`
  - **Villas**: 3 units (`1301`, `1307`, `1402`) `[CONFIRMED]`
- **Core Automation Goal**: Automate the production pipeline: `Booking Form → Booking Database → Invoice PDF → Email → WhatsApp` `[CONFIRMED]`.

---

## 2. Production Artifacts Analyzed `[CONFIRMED]`

1. **Google Booking Form**: `Proforma 2026` (`docs.google.com/forms/d/179odoy0vgGyuI46LeX8YkqmxMPVhyNpGqLvJAZ41a6A/edit`)
2. **Database / Response Sheet**: `GHS Bookings -DEV 2026 - Proforma.csv` (17 columns)
3. **Proforma Invoice Template**: Branded Non-GST Proforma Invoice (`260820-786` / `GH000015`)

---

## 3. Current Project State

| Dimension | Current State | Status |
| :--- | :--- | :--- |
| **Project Stage** | Requirements & Documentation Phase | `[CONFIRMED]` |
| **Local Environment** | macOS arm64, Node.js `v20.18.0`, npm `10.8.2`, clasp `3.3.0` | `[CONFIRMED]` |
| **Apps Script Runtime** | V8 Engine (`runtimeVersion: "V8"` in `src/appsscript.json`) | `[CONFIRMED]` |
| **Apps Script Project** | Standalone Script (`1IlCTxmDr45L-gUliGGsoG4U7lIlAD_uJswgCUFGfXRZeK_p5wIuG_kMh`) | `[CONFIRMED]` |
| **Project Root** | `rootDir: "src"` defined in `.clasp.json` | `[CONFIRMED]` |
| **Timezone** | `Asia/Kolkata` (`src/appsscript.json`) | `[CONFIRMED]` |
| **Application Code** | **None implemented yet** (placeholder `src/.gitkeep`) | `[CONFIRMED]` |

---

## 4. Confirmed Baseline vs. Open TBD Scope

### Confirmed Baseline `[CONFIRMED]`
- Google Form field schema and response sheet columns.
- Mathematical models for Stay Duration (Nights), Gross Accommodation, Percentage Discounts, Net Total, and Balance Due.
- Bank account settlement details and Non-GST Proforma status.

### Major Open TBD Items `[TBD]`
1. **Room Rate Master Table**: Base rates for Vintage Rooms and Villas other than `1301` `[TBD]`.
2. **WhatsApp Integration**: Messaging provider selection (Meta Cloud API, Twilio, Interakt, etc.) and approved template `[TBD]`.
3. **Email Configuration**: Sender Gmail address / alias and branded email HTML template `[TBD]`.
4. **Drive Invoice Storage Folder**: Specific Google Drive folder ID for generated invoice storage `[TBD]`.
