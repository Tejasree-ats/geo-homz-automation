/**
 * Geo Homz Automation - Central Configuration
 *
 * Provides access to script properties and configuration constants.
 * Does not contain hardcoded credentials or secrets.
 */

var Config = (function() {
  var DEFAULTS = {
    CANONICAL_SHEET_NAME: 'Bookings_Database',
    FORM_RESPONSES_SHEET_NAME: 'GHS Bookings -DEV 2026 - Proforma',
    LOCK_TIMEOUT_MS: 30000
  };

  /**
   * Retrieves a configuration property from ScriptProperties or fallback defaults.
   * @param {string} key
   * @return {string}
   */
  function getProperty(key) {
    try {
      var properties = PropertiesService.getScriptProperties();
      var value = properties.getProperty(key);
      if (value !== null && value !== undefined && value !== '') {
        return value;
      }
    } catch (e) {
      console.warn('PropertiesService access failed, using default or null for: ' + key, e);
    }
    return DEFAULTS[key] || '';
  }

  /**
   * Gets the target Spreadsheet instance.
   * Checks SPREADSHEET_ID in ScriptProperties first, then falls back to ActiveSpreadsheet if container-bound.
   * @return {GoogleAppsScript.Spreadsheet.Spreadsheet}
   */
  function getSpreadsheet() {
    var spreadsheetId = getProperty('SPREADSHEET_ID');
    if (spreadsheetId) {
      return SpreadsheetApp.openById(spreadsheetId);
    }
    try {
      var active = SpreadsheetApp.getActiveSpreadsheet();
      if (active) {
        return active;
      }
    } catch (e) {
      // Not container-bound
    }
    throw new Error('Spreadsheet not configured. Please set SPREADSHEET_ID in Script Properties.');
  }

  return {
    getProperty: getProperty,
    getSpreadsheet: getSpreadsheet,
    CANONICAL_SHEET_NAME: DEFAULTS.CANONICAL_SHEET_NAME,
    FORM_RESPONSES_SHEET_NAME: DEFAULTS.FORM_RESPONSES_SHEET_NAME,
    LOCK_TIMEOUT_MS: DEFAULTS.LOCK_TIMEOUT_MS
  };
})();
