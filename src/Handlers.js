/**
 * Geo Homz Automation - Trigger Handlers
 *
 * Entry point functions invoked by Google Apps Script triggers.
 */

/**
 * Trigger handler for Google Form submissions.
 * Can be bound to Form submit installable trigger or spreadsheet onFormSubmit.
 *
 * @param {Object} e Google Form / Spreadsheet submission event object
 */
function onFormSubmit(e) {
  console.log('onFormSubmit trigger received event at ' + new Date().toISOString());
  try {
    var result = BookingIntakeService.processFormSubmission(e);
    if (!result.success) {
      console.error('onFormSubmit processing failed: ' + (result.error || result.processingStatus));
    } else if (result.isDuplicate) {
      console.warn('onFormSubmit detected duplicate submission. Booking ID: ' + result.bookingId);
    } else {
      console.log('onFormSubmit completed successfully. Booking ID: ' + result.bookingId);
    }
  } catch (err) {
    console.error('Unhandled fatal exception in onFormSubmit: ' + err.message, err);
  }
}
