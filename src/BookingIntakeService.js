/**
 * Geo Homz Automation - Booking Intake Service
 *
 * Coordinates parsing, idempotency verification, Booking ID generation,
 * and canonical persistence for incoming Google Form submissions.
 */

var BookingIntakeService = (function() {

  /**
   * Normalizes incoming form event data or raw key-value mapping into
   * a structured raw response object containing all 17 canonical fields.
   *
   * @param {Object} eventObject Google Form trigger event or raw input object
   * @return {Object} Normalized raw fields and source identity
   */
  function parseFormEvent(eventObject) {
    var e = eventObject || {};
    var namedValues = e.namedValues || {};
    var values = e.values || [];

    // Helper to get string value from namedValues (which are arrays in Apps Script form triggers)
    function getVal(key) {
      if (namedValues[key] !== undefined && namedValues[key] !== null) {
        var val = namedValues[key];
        return Array.isArray(val) ? val.join(', ').trim() : String(val).trim();
      }
      if (e[key] !== undefined && e[key] !== null) {
        return String(e[key]).trim();
      }
      return '';
    }

    // Determine deterministic source identifier from event
    var sourceId = '';
    if (e.response && typeof e.response.getId === 'function') {
      sourceId = 'form_response_' + e.response.getId();
    } else if (e.range && typeof e.range.getRow === 'function') {
      sourceId = 'sheet_row_' + e.range.getRow();
    } else if (e.sourceIdentifier) {
      sourceId = String(e.sourceIdentifier);
    } else {
      // Fallback deterministic key combining timestamp, name, and mobile
      var ts = getVal('Timestamp') || (values[0] ? String(values[0]) : new Date().toISOString());
      var name = getVal('Guest Name') || (values[1] ? String(values[1]) : '');
      var mobile = getVal('Mobile Number') || (values[2] ? String(values[2]) : '');
      sourceId = 'sub_' + Utilities.base64EncodeWebSafe(ts + '_' + name + '_' + mobile);
    }

    var rawFields = {
      timestamp: getVal('Timestamp') || (values[0] !== undefined ? String(values[0]) : new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })),
      guestName: getVal('Guest Name') || (values[1] !== undefined ? String(values[1]) : ''),
      mobileNumber: getVal('Mobile Number') || (values[2] !== undefined ? String(values[2]) : ''),
      guestAddressDoorNoStreet: getVal('Guest Address  Door no & Street') || getVal('Guest Address Door no & Street') || (values[3] !== undefined ? String(values[3]) : ''),
      guestCityTown: getVal('Guest City/Town') || (values[4] !== undefined ? String(values[4]) : ''),
      guestPinCode: getVal('Guest pin code') || (values[5] !== undefined ? String(values[5]) : ''),
      identityCard: getVal('Identity Card') || (values[6] !== undefined ? String(values[6]) : ''),
      idNumber: getVal('ID Number') || (values[7] !== undefined ? String(values[7]) : ''),
      idFrontBack: getVal('ID Front & back') || (values[8] !== undefined ? String(values[8]) : ''),
      checkInDate: getVal('Check-in Date') || (values[9] !== undefined ? String(values[9]) : ''),
      checkOutDate: getVal('Check-Out Date') || (values[10] !== undefined ? String(values[10]) : ''),
      vintageRoomsBooked: getVal('Vintage Rooms Booked') || (values[11] !== undefined ? String(values[11]) : ''),
      villasBooked: getVal('Villas Booked') || (values[12] !== undefined ? String(values[12]) : ''),
      discounts: getVal('Discounts') || (values[13] !== undefined ? String(values[13]) : '0'),
      advancePaid: getVal('Advance Paid') || (values[14] !== undefined ? String(values[14]) : '0'),
      bookingBy: getVal('Booking By') || (values[15] !== undefined ? String(values[15]) : ''),
      guestEmailAddress: getVal('Guest Email Address') || (values[16] !== undefined ? String(values[16]) : '')
    };

    return {
      sourceIdentifier: sourceId,
      raw: rawFields
    };
  }

  /**
   * Processes an incoming form submission with strict idempotency and atomic locking.
   *
   * @param {Object} eventObject Google Form trigger event object or raw submission payload
   * @return {Object} Processing result containing canonical booking record and status
   */
  function processFormSubmission(eventObject) {
    var lock = LockService.getScriptLock();
    var lockAcquired = false;

    try {
      lockAcquired = lock.tryLock(Config.LOCK_TIMEOUT_MS);
      if (!lockAcquired) {
        console.error('Could not acquire lock within ' + Config.LOCK_TIMEOUT_MS + 'ms');
        return {
          success: false,
          error: 'Concurrency lock timeout. System busy.',
          processingStatus: 'LOCK_TIMEOUT'
        };
      }

      var parsed = parseFormEvent(eventObject);
      var spreadsheet = Config.getSpreadsheet();
      var canonicalSheet = DatabaseService.getOrCreateCanonicalSheet(spreadsheet);

      // Idempotency Check: Verify if this submission was already recorded
      var existingRecord = DatabaseService.findBySourceIdentifier(canonicalSheet, parsed.sourceIdentifier);
      if (existingRecord) {
        console.warn('Idempotency guard: duplicate submission detected for source ID: ' + parsed.sourceIdentifier + '. Returning existing Booking ID: ' + existingRecord.bookingId);
        return {
          success: true,
          isDuplicate: true,
          bookingId: existingRecord.bookingId,
          processingStatus: existingRecord.processingStatus,
          record: existingRecord
        };
      }

      // Generate isolated temporary Booking ID
      var bookingId = BookingIdGenerator.generateNextBookingId();
      var nowIso = new Date().toISOString();

      var canonicalRecord = {
        bookingId: bookingId,
        sourceIdentifier: parsed.sourceIdentifier,
        processingStatus: 'RECORDED',
        createdAt: nowIso,
        updatedAt: nowIso,
        raw: parsed.raw
      };

      // Persist canonical booking
      DatabaseService.insertCanonicalRecord(canonicalSheet, canonicalRecord);

      console.log('Successfully recorded canonical booking: ' + bookingId + ' (Source ID: ' + parsed.sourceIdentifier + ')');

      return {
        success: true,
        isDuplicate: false,
        bookingId: bookingId,
        processingStatus: 'RECORDED',
        record: canonicalRecord
      };

    } catch (error) {
      console.error('Error during booking intake processing: ' + error.message, error);
      return {
        success: false,
        error: error.message,
        processingStatus: 'ERROR'
      };
    } finally {
      if (lockAcquired) {
        try {
          lock.releaseLock();
        } catch (e) {
          console.warn('Error releasing lock', e);
        }
      }
    }
  }

  return {
    parseFormEvent: parseFormEvent,
    processFormSubmission: processFormSubmission
  };
})();
