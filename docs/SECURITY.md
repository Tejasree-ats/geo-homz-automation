# Security & Secrets Management: Geo Homz Automation

## 1. Secrets Management Policy

1. **Zero Secrets in Source Control `[CONFIRMED]` / `[IMPLEMENTED]`**:
   - No API keys, OAuth client secrets, or private tokens may be committed to Git.
   - The `.gitignore` file explicitly excludes `.clasp.json`, `.clasprc.json`, `credentials.json`, `token.json`, and `.env*` files.

2. **Runtime Configuration & Script Properties `[DECISION]`**:
   - Production secrets (e.g., WhatsApp API tokens, sensitive endpoint URLs) must be stored in Google Apps Script `PropertiesService.getScriptProperties()` and retrieved at runtime.
   - Configuration values should remain separated from application logic.

---

## 2. Access Controls & Data Handling `[PLANNED]`

1. **Google Workspace Permissions `[PLANNED]`**:
   - Google Sheets database, Google Drive storage folders, and the Google Apps Script project should reside under authorized client account ownership.
   - External sharing of backend database sheets and internal Drive storage folders should be restricted.

2. **OAuth Scopes `[PLANNED]`**:
   - Maintain least-privilege OAuth scopes in `src/appsscript.json` as service integrations are introduced.
