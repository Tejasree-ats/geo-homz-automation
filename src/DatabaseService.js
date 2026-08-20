/**
 * Geo Homz Automation - Database Service
 *
 * Handles persistence of canonical booking records in Google Sheets.
 * Preserves the raw Form Responses sheet without modification.
 */

var DatabaseService = (function() {
  var HEADERS = [
    'Booking ID',
    'Source Identifier',
    'Processing Status',
    'Created At',
    'Updated At',
    'Timestamp',
    'Guest Name',
    'Mobile Number',
    'Guest Address  Door no & Street',
    'Guest City/Town',
    'Guest pin code',
    'Identity Card',
    'ID Number',
    'ID Front & back',
    'Check-in Date',
    'Check-Out Date',
    'Vintage Rooms Booked',
    'Villas Booked',
    'Discounts',
    'Advance Paid',
    'Booking By',
    'Guest Email Address'
  ];

  /**
   * Ensures the canonical booking sheet exists with correct headers.
   * @param {GoogleAppsScript.Spreadsheet.Spreadsheet} spreadsheet
   * @return {GoogleAppsScript.Spreadsheet.Sheet}
   */
  function getOrCreateCanonicalSheet(spreadsheet) {
    var sheetName = Config.CANONICAL_SHEET_NAME;
    var sheet = spreadsheet.getSheetByName(sheetName);
    if (!sheet) {
      sheet = spreadsheet.insertSheet(sheetName);
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      console.log('Created canonical sheet: ' + sheetName);
    }
    return sheet;
  }

  /**
   * Finds an existing canonical booking record by its source identifier.
   * Used for deterministic idempotency verification.
   *
   * @param {GoogleAppsScript.Spreadsheet.Sheet} sheet
   * @param {string} sourceIdentifier
   * @return {Object|null} Existing record data or null if not found
   */
  function findBySourceIdentifier(sheet, sourceIdentifier) {
    if (!sourceIdentifier) {
      return null;
    }
    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) {
      return null;
    }

    var data = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    for (var i = 0; i < data.length; i++) {
      var row = data[i];
      var existingSourceId = String(row[1]); // Column 2: Source Identifier
      if (existingSourceId === String(sourceIdentifier)) {
        return {
          rowIndex: i + 2,
          bookingId: row[0],
          sourceIdentifier: row[1],
          processingStatus: row[2],
          createdAt: row[3],
          updatedAt: row[4],
          raw: {
            timestamp: row[5],
            guestName: row[6],
            mobileNumber: row[7],
            guestAddressDoorNoStreet: row[8],
            guestCityTown: row[9],
            guestPinCode: row[10],
            identityCard: row[11],
            idNumber: row[12],
            idFrontBack: row[13],
            checkInDate: row[14],
            checkOutDate: row[15],
            vintageRoomsBooked: row[16],
            villasBooked: row[17],
            discounts: row[18],
            advancePaid: row[19],
            bookingBy: row[20],
            guestEmailAddress: row[21]
          }
        };
      }
    }
    return null;
  }

  /**
   * Appends a new canonical booking record to the sheet.
   *
   * @param {GoogleAppsScript.Spreadsheet.Sheet} sheet
   * @param {Object} canonicalRecord
   * @return {Object} Persisted record metadata
   */
  function insertCanonicalRecord(sheet, canonicalRecord) {
    var raw = canonicalRecord.raw || {};
    var rowValues = [
      canonicalRecord.bookingId || '',
      canonicalRecord.sourceIdentifier || '',
      canonicalRecord.processingStatus || 'RECORDED',
      canonicalRecord.createdAt || new Date().toISOString(),
      canonicalRecord.updatedAt || new Date().toISOString(),
      raw.timestamp !== undefined ? raw.timestamp : '',
      raw.guestName !== undefined ? raw.guestName : '',
      raw.mobileNumber !== undefined ? raw.mobileNumber : '',
      raw.guestAddressDoorNoStreet !== undefined ? raw.guestAddressDoorNoStreet : '',
      raw.guestCityTown !== undefined ? raw.guestCityTown : '',
      raw.guestPinCode !== undefined ? raw.guestPinCode : '',
      raw.identityCard !== undefined ? raw.identityCard : '',
      raw.idNumber !== undefined ? raw.idNumber : '',
      raw.idFrontBack !== undefined ? raw.idFrontBack : '',
      raw.checkInDate !== undefined ? raw.checkInDate : '',
      raw.checkOutDate !== undefined ? raw.checkOutDate : '',
      raw.vintageRoomsBooked !== undefined ? raw.vintageRoomsBooked : '',
      raw.villasBooked !== undefined ? raw.villasBooked : '',
      raw.discounts !== undefined ? raw.discounts : '',
      raw.advancePaid !== undefined ? raw.advancePaid : '',
      raw.bookingBy !== undefined ? raw.bookingBy : '',
      raw.guestEmailAddress !== undefined ? raw.guestEmailAddress : ''
    ];

    sheet.appendRow(rowValues);
    console.log('Appended canonical booking record: ' + canonicalRecord.bookingId);
    return canonicalRecord;
  }

  return {
    HEADERS: HEADERS,
    getOrCreateCanonicalSheet: getOrCreateCanonicalSheet,
    findBySourceIdentifier: findBySourceIdentifier,
    insertCanonicalRecord: insertCanonicalRecord
  };
})();
