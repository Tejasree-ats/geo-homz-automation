# Business Rules: Geo Homz Automation

## 1. Confirmed Operational & Business Rules `[CONFIRMED]`

Based on analysis of production artifacts (`Proforma 2026` Google Form, `GHS Bookings -DEV 2026 - Proforma.csv`, and proforma invoice `260820-786`), the following business rules are confirmed:

### 1.1. Property & Room Inventory `[CONFIRMED]`
- **Location**: Kilakarai, Ramanathapuram District, Tamil Nadu (Pincode: `623517`).
- **Vintage Rooms**: `101`, `102`, `103`, `201`, `202`, `203`, `204`, `301`, `302`, `303`, `304`, `401`, `402`, `403` (13 units).
- **Villas**: `1301`, `1307`, `1402` (3 units).

### 1.2. Staff & Booking Intake `[CONFIRMED]`
- **Booking Originators (`Booking By`)**: `Fuaaad`, `Meena`, `Office`, `Rakesh`, `Ram Kumar`, `Others`.
- **Accepted Identity Types**: `Aadhaar`, `Driving Licence`, `Voter ID`, `Passport`.
- **Identity Proof Upload**: Google Drive file upload supporting PDF and Image formats (up to 5 files, 10MB limit).

### 1.3. Stay Duration Calculation `[CONFIRMED]`
- **Nights Derived**: The number of nights equals the calendar date difference between `Check-Out Date` and `Check-in Date`.
  - Example: Check-in `15/08/2026`, Check-out `17/08/2026` = `2` Nights.

### 1.4. Pricing & Invoice Calculations `[CONFIRMED]`
- **Gross Accommodation Total**: `Gross = Qty (Nights) * Room Rate`.
- **Discount Handling**: The `Discounts` field in the form is a **percentage rate** (e.g., `33.2` = 33.2%).
  - `Discount Amount = Gross * (Discounts % / 100)`.
- **Net Payable Amount**: `Net Total = Gross - Discount Amount`.
- **Advance & Balance Due**:
  - `Balance Due = Net Total - Advance Paid`.
- **Tax Policy (`Non-GST Proforma`)**:
  - Invoices are issued as **Non-GST Proforma Invoices**.
  - No GST is added to the bill (Invoice note: *"This Proforma invoice is issued by an individual (not registered under GST)... The amount shown does not include GST as the issuer is not liable to collect GST on this service"*).

---

## 2. Business Rules Requiring Clarification `[TBD]`

1. **Room Tariff Master Rates `[TBD]`**:
   - Villa `1301` is confirmed at **`₹12,000 / night`**.
   - Base rates for all other units (Vintage Rooms `101`–`403`, Villas `1307` and `1402`) are **`[TBD]`** and not present in the form or response sheet.
2. **Multi-Room Rate Computation `[TBD]`**:
   - When multiple Vintage Rooms or Villas are selected in a single submission, how rates and invoice line items are summed or displayed is **`[TBD]`**.
3. **Form Constraint on Room Selection `[TBD]`**:
   - In the Google Form UI, `Vintage Rooms Booked` is marked mandatory (`*`), but in historical CSV records, Villa-only bookings contain blank `Vintage Rooms Booked`. Form validation behavior for Villa-only reservations is **`[TBD]`**.
4. **Cancellation / Refund Policy `[TBD]`**:
   - Advance refund rules and cancellation terms are **`[TBD]`**.
