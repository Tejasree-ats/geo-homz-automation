/**
 * Geo Homz Automation - Booking ID Generator
 *
 * STATUS: [TBD] Isolated Temporary Implementation.
 * NOTE: The final numbering algorithm is awaiting business confirmation from the business owner.
 *
 * This implementation generates unique IDs following the observed format: "GH" + 6 digits (e.g. "GH000015").
 * Concurrency is guarded via atomic counter management in ScriptProperties.
 */

var BookingIdGenerator = (function() {
  var COUNTER_KEY = 'BOOKING_ID_COUNTER';
  var ID_PREFIX = 'GH';
  var ID_DIGITS = 6;
  var DEFAULT_START_COUNTER = 15; // Based on observed sample GH000015

  /**
   * Generates the next sequential Booking ID atomically.
   * MUST be invoked within a LockService lock to guarantee uniqueness under concurrent executions.
   *
   * @return {string} Generated Booking ID, e.g. "GH000016"
   */
  function generateNextBookingId() {
    var properties = PropertiesService.getScriptProperties();
    var rawCounter = properties.getProperty(COUNTER_KEY);
    var currentCounter = rawCounter ? parseInt(rawCounter, 10) : DEFAULT_START_COUNTER;

    if (isNaN(currentCounter)) {
      currentCounter = DEFAULT_START_COUNTER;
    }

    var nextCounter = currentCounter + 1;
    properties.setProperty(COUNTER_KEY, String(nextCounter));

    var paddedNumber = String(nextCounter);
    while (paddedNumber.length < ID_DIGITS) {
      paddedNumber = '0' + paddedNumber;
    }

    var bookingId = ID_PREFIX + paddedNumber;
    console.log('Generated next Booking ID (TBD algorithm): ' + bookingId);
    return bookingId;
  }

  return {
    generateNextBookingId: generateNextBookingId
  };
})();
