export type Language = 'en' | 'hi';

export interface AppointmentFormInput {
  name: string;
  phone: string;
  departmentId: string;
  doctorId: string;
  date: string;
  timeSlot: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof AppointmentFormInput, string>>;
}

export function sanitizePhoneDigits(phone: string): string {
  return (phone || '').replace(/\D/g, '');
}

/**
 * Validates Indian mobile numbers of 10 digits (starting 6-9), optionally prefixed with +91.
 * Returns normalized "+91 XXXXX XXXXX" string if valid, or null if invalid.
 */
export function normalizeIndianPhone(phone: string): string | null {
  const trimmed = (phone || '').trim();
  const digits = sanitizePhoneDigits(trimmed);
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  if (
    digits.length === 12 &&
    digits.startsWith('91') &&
    (trimmed.startsWith('+91') || trimmed.startsWith('91'))
  ) {
    const core = digits.slice(2);
    if (/^[6-9]\d{9}$/.test(core)) {
      return `+91 ${core.slice(0, 5)} ${core.slice(5)}`;
    }
  }
  return null;
}

export function validateAppointmentForm(
  input: AppointmentFormInput,
  lang: Language = 'en'
): ValidationResult {
  const errors: Partial<Record<keyof AppointmentFormInput, string>> = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name =
      lang === 'hi'
        ? 'कृपया मरीज का पूरा नाम दर्ज करें'
        : 'Please enter the patient full name';
  }

  const normalizedPhone = normalizeIndianPhone(input.phone || '');
  if (!normalizedPhone) {
    errors.phone =
      lang === 'hi'
        ? 'कृपया 10 अंकों का वैध +91 मोबाइल नंबर दर्ज करें'
        : 'Please enter a valid 10-digit +91 mobile number';
  }

  if (!input.departmentId || input.departmentId.trim() === '') {
    errors.departmentId =
      lang === 'hi' ? 'कृपया विभाग चुनें' : 'Please select a department';
  }

  if (!input.doctorId || input.doctorId.trim() === '') {
    errors.doctorId =
      lang === 'hi' ? 'कृपया डॉक्टर चुनें' : 'Please select a doctor';
  }

  if (!input.date || input.date.trim() === '') {
    errors.date =
      lang === 'hi'
        ? 'कृपया अपॉइंटमेंट की तारीख चुनें'
        : 'Please select an appointment date';
  }

  if (!input.timeSlot || input.timeSlot.trim() === '') {
    errors.timeSlot =
      lang === 'hi'
        ? 'कृपया समय स्लॉट चुनें'
        : 'Please select a preferred time slot';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppAppointmentUrl(
  whatsappNumber: string,
  formData: AppointmentFormInput & { bookingId?: string },
  departmentName: string,
  doctorName: string
): { whatsappUrl: string; formattedMessage: string } {
  const cleanTargetPhone = sanitizePhoneDigits(whatsappNumber);
  const lines = [
    '*Appointment Confirmation - Naqsh Multi-Speciality Hospital, Anisabad, Patna*',
  ];
  if (formData.bookingId) {
    lines.push(`• *Booking ID:* ${formData.bookingId}`);
  }
  lines.push(
    `• *Patient Name:* ${formData.name.trim()}`,
    `• *Phone:* ${formData.phone.trim()}`,
    `• *Department:* ${departmentName}`,
    `• *Doctor:* ${doctorName}`,
    `• *Date:* ${formData.date}`,
    `• *Time Slot:* ${formData.timeSlot}`
  );

  if (formData.message && formData.message.trim().length > 0) {
    lines.push(`• *Note:* ${formData.message.trim()}`);
  }

  const formattedMessage = lines.join('\n');
  const encodedText = encodeURIComponent(formattedMessage);
  const whatsappUrl = `https://wa.me/${cleanTargetPhone}?text=${encodedText}`;

  return { whatsappUrl, formattedMessage };
}

function parseDateTimeStrings(dateIso: string, timeSlot: string) {
  const [yyyy, mm, dd] = dateIso.split('-').map(Number);
  const match = timeSlot.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  let hours = 10;
  let minutes = 0;
  if (match) {
    hours = parseInt(match[1], 10);
    minutes = parseInt(match[2], 10);
    const meridiem = match[3].toUpperCase();
    if (meridiem === 'PM' && hours < 12) hours += 12;
    if (meridiem === 'AM' && hours === 12) hours = 0;
  }
  const pad = (n: number) => String(n).padStart(2, '0');
  const startStr = `${yyyy}${pad(mm)}${pad(dd)}T${pad(hours)}${pad(minutes)}00`;
  const endHours = hours + (minutes + 30 >= 60 ? 1 : 0);
  const endMinutes = (minutes + 30) % 60;
  const endStr = `${yyyy}${pad(mm)}${pad(dd)}T${pad(endHours)}${pad(endMinutes)}00`;
  return { startStr, endStr };
}

export function buildGoogleCalendarUrl(params: {
  bookingId: string;
  doctorName: string;
  departmentName: string;
  date: string;
  timeSlot: string;
  patientName: string;
}): string {
  const { startStr, endStr } = parseDateTimeStrings(
    params.date,
    params.timeSlot
  );

  const title = encodeURIComponent(
    `OPD Appointment: ${params.doctorName} (${params.departmentName}) - Naqsh Hospital`
  );
  const details = encodeURIComponent(
    `Booking ID: ${params.bookingId}\nPatient: ${params.patientName}\nDoctor: ${params.doctorName}\nDepartment: ${params.departmentName}\nTime: ${params.timeSlot}`
  );
  const location = encodeURIComponent(
    'Naqsh Multi-Speciality Hospital, Ali Nagar Colony, Anisabad, Patna 800002'
  );

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startStr}/${endStr}&details=${details}&location=${location}`;
}

/**
 * Generates an RFC 5545 .ics calendar file string for downloading on the booking success screen.
 */
export function buildIcsCalendarContent(params: {
  bookingId: string;
  doctorName: string;
  departmentName: string;
  date: string;
  timeSlot: string;
  patientName: string;
}): string {
  const { startStr, endStr } = parseDateTimeStrings(
    params.date,
    params.timeSlot
  );
  const summary = `OPD Appointment: ${params.doctorName} (${params.departmentName})`;
  const description = `Booking ID: ${params.bookingId}\\nPatient: ${params.patientName}\\nDoctor: ${params.doctorName}\\nDepartment: ${params.departmentName}\\nTime: ${params.timeSlot}`;
  const location =
    'Naqsh Multi-Speciality Hospital, Ali Nagar Colony, Main Road, Anisabad, Patna, Bihar 800002';

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Naqsh Multi-Speciality Hospital//Appointment Booking//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${params.bookingId}@naqshhospitalpatna.com`,
    `DTSTAMP:${startStr}Z`,
    `DTSTART:${startStr}`,
    `DTEND:${endStr}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function downloadIcsFile(params: {
  bookingId: string;
  doctorName: string;
  departmentName: string;
  date: string;
  timeSlot: string;
  patientName: string;
}) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const content = buildIcsCalendarContent(params);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `naqsh-appointment-${params.bookingId}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export interface BilingualDoctorItem {
  id: string;
  departmentId: string;
  name: { en: string; hi: string };
  qualification: { en: string; hi: string };
  designation: { en: string; hi: string };
  experience: { en: string; hi: string };
  about?: { en: string; hi: string };
  opdTiming: { en: string; hi: string };
  imageLabel: { en: string; hi: string };
}

export function filterDoctors<T extends BilingualDoctorItem>(
  doctors: T[],
  departmentId: string,
  searchQuery: string = ''
): T[] {
  const q = searchQuery.trim().toLowerCase();
  return doctors.filter((doc) => {
    const matchesDept =
      !departmentId ||
      departmentId === 'all' ||
      doc.departmentId === departmentId;
    if (!matchesDept) return false;
    if (!q) return true;
    return (
      doc.name.en.toLowerCase().includes(q) ||
      doc.name.hi.toLowerCase().includes(q) ||
      doc.qualification.en.toLowerCase().includes(q) ||
      doc.designation.en.toLowerCase().includes(q)
    );
  });
}
