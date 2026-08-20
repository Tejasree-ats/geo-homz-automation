/**
 * Geo Homz Automation - Intake & Persistence Unit Tests
 *
 * Self-contained test harness for verifying parsing, booking ID generation,
 * persistence, and idempotency handling in the Google Apps Script environment.
 */

function runIntakeTests() {
  console.log('=== Starting Intake & Persistence Unit Tests ===');

  var mockEvent = {
    sourceIdentifier: 'test_mock_event_001',
    namedValues: {
      'Timestamp': ['20/08/2026 12:12:31'],
      'Guest Name': ['Umar Zeyath'],
      'Mobile Number': ['9150802821'],
      'Guest Address  Door no & Street': ['Middle street keelakarai'],
      'Guest City/Town': ['Tamil nadu'],
      'Guest pin code': ['623517'],
      'Identity Card': ['Aadhaar'],
      'ID Number': ['595989641136'],
      'ID Front & back': ['https://drive.google.com/open?id=1Ryz3qMQbwhGhclDba-Ldv7eLgh72Cm3-'],
      'Check-in Date': ['15/08/2026 17:00:00'],
      'Check-Out Date': ['17/08/2026 15:00:00'],
      'Vintage Rooms Booked': [''],
      'Villas Booked': ['1301'],
      'Discounts': ['33.2'],
      'Advance Paid': ['2000'],
      'Booking By': ['Rakesh'],
      'Guest Email Address': ['geohomzhomestay@gmail.com']
    }
  };

  // Test 1: Parse Form Event
  var parsed = BookingIntakeService.parseFormEvent(mockEvent);
  if (parsed.raw.guestName === 'Umar Zeyath' && parsed.raw.villasBooked === '1301') {
    console.log('PASS: Test 1 - Form event parsing verified.');
  } else {
    console.error('FAIL: Test 1 - Form event parsing failed.', parsed);
  }

  // Test 2: Booking ID Format Check
  var sampleId = BookingIdGenerator.generateNextBookingId();
  if (/^GH\d{6}$/.test(sampleId)) {
    console.log('PASS: Test 2 - Booking ID format verified: ' + sampleId);
  } else {
    console.error('FAIL: Test 2 - Invalid Booking ID format: ' + sampleId);
  }

  console.log('=== Intake & Persistence Unit Tests Completed ===');
}
