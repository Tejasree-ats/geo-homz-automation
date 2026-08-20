# Deployment Guide: Geo Homz Automation

## 1. Environment & Linkage Baseline

- **Apps Script Project ID**: `1IlCTxmDr45L-gUliGGsoG4U7lIlAD_uJswgCUFGfXRZeK_p5wIuG_kMh` `[CONFIRMED]`
- **Online Script Editor**: [Geo Homz Automation Project](https://script.google.com/d/1IlCTxmDr45L-gUliGGsoG4U7lIlAD_uJswgCUFGfXRZeK_p5wIuG_kMh/edit) `[CONFIRMED]`
- **Local Tooling**: `@google/clasp` configured with `rootDir: "src"` `[CONFIRMED]`
- **Active Manifest**: `src/appsscript.json` (V8 runtime, `Asia/Kolkata` timezone) `[CONFIRMED]`
- **Current Deployment State**: Initial setup stage; application code is not yet deployed `[CONFIRMED]`.

---

## 2. Code Synchronization

### Pushing Local Code via Clasp `[CONFIRMED]`
To synchronize local changes from `src/` to the Google Apps Script project:
```bash
clasp push
```

---

## 3. Production Deployment & Trigger Setup `[PLANNED]`

The following deployment steps are planned for execution once application modules are developed:

1. **Version Creation & Deployment `[PLANNED]`**:
   - Creating versioned immutable releases using `clasp version` and `clasp deploy`.

2. **Secrets Configuration `[PLANNED]`**:
   - Populating production tokens/credentials in Apps Script Script Properties (`PropertiesService`).

3. **Trigger Installation `[PLANNED]`**:
   - Installing and binding the intake triggers: **`[TBD]`** (Specific trigger event type and setup procedure to be determined during integration design).
