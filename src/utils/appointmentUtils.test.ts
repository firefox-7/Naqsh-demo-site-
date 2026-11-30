import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeIndianPhone,
  validateAppointmentForm,
  buildWhatsAppAppointmentUrl,
  buildIcsCalendarContent,
  filterDoctors,
} from './appointmentUtils.ts';

describe('appointmentUtils unit tests', () => {
  it('validates and normalizes 10-digit Indian mobile numbers starting with 6-9', () => {
    assert.equal(normalizeIndianPhone('9876543210'), '+91 98765 43210');
    assert.equal(normalizeIndianPhone('+91 9876543210'), '+91 98765 43210');
    assert.equal(normalizeIndianPhone('1234567890'), null);
    assert.equal(normalizeIndianPhone('98765'), null);
  });

  it('validates appointment form fields in English and Hindi', () => {
    const invalid = validateAppointmentForm(
      {
        name: 'A',
        phone: '12345',
        departmentId: '',
        doctorId: '',
        date: '',
        timeSlot: '',
        message: '',
      },
      'en'
    );
    assert.equal(invalid.isValid, false);
    assert.ok(invalid.errors.name);
    assert.ok(invalid.errors.phone);

    const valid = validateAppointmentForm(
      {
        name: 'Ramesh Kumar',
        phone: '9876543210',
        departmentId: 'cardiology',
        doctorId: 'doc-6',
        date: '2026-11-12',
        timeSlot: '10:30 AM',
        message: 'First visit',
      },
      'hi'
    );
    assert.equal(valid.isValid, true);
  });

  it('builds a WhatsApp booking URL with booking ID and +91 phone', () => {
    const { whatsappUrl, formattedMessage } = buildWhatsAppAppointmentUrl(
      '919876543210',
      {
        name: 'Sita Devi',
        phone: '+91 9876543210',
        departmentId: 'cardiology',
        doctorId: 'doc-6',
        date: '2026-11-12',
        timeSlot: '10:30 AM',
        message: 'OPD consultation',
        bookingId: 'NQ-123456',
      },
      'Cardiology',
      'Dr. Name 6'
    );
    assert.ok(whatsappUrl.startsWith('https://wa.me/919876543210?text='));
    assert.ok(formattedMessage.includes('NQ-123456'));
    assert.ok(formattedMessage.includes('+91 9876543210'));
  });

  it('builds valid .ics calendar content', () => {
    const ics = buildIcsCalendarContent({
      bookingId: 'NQ-998877',
      departmentName: 'General Surgery',
      doctorName: 'Dr. Name 1',
      patientName: 'Test Patient',
      date: '2026-11-15',
      timeSlot: '10:30 AM',
    });
    assert.ok(ics.includes('BEGIN:VCALENDAR'));
    assert.ok(ics.includes('BEGIN:VEVENT'));
    assert.ok(ics.includes('UID:NQ-998877@naqshhospitalpatna.com'));
    assert.ok(ics.includes('DTSTART:20261115T103000'));
    assert.ok(ics.includes('END:VCALENDAR'));
  });

  it('filters doctors by department ID and query', () => {
    const sample = [
      {
        id: 'd1',
        departmentId: 'cardiology',
        name: { en: 'Dr. Name 1', hi: 'डॉ. नाम 1' },
        qualification: { en: 'MD', hi: 'एमडी' },
        designation: { en: 'Consultant', hi: 'कंसल्टेंट' },
        experience: { en: '10 yrs', hi: '10 वर्ष' },
        opdTiming: { en: '9 AM', hi: '9 AM' },
        imageLabel: { en: 'Photo', hi: 'फोटो' },
      },
      {
        id: 'd2',
        departmentId: 'nephrology',
        name: { en: 'Dr. Name 2', hi: 'डॉ. नाम 2' },
        qualification: { en: 'DM', hi: 'डीएम' },
        designation: { en: 'Consultant', hi: 'कंसल्टेंट' },
        experience: { en: '8 yrs', hi: '8 वर्ष' },
        opdTiming: { en: '11 AM', hi: '11 AM' },
        imageLabel: { en: 'Photo', hi: 'फोटो' },
      },
    ];
    assert.equal(filterDoctors(sample, 'cardiology').length, 1);
    assert.equal(filterDoctors(sample, 'all').length, 2);
  });
});
