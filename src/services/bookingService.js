import { hospitalData } from '../data.js';

const STORAGE_KEY = 'naqsh_hospital_taken_slots_v1';
const BOOKINGS_LIST_KEY = 'naqsh_hospital_bookings_v1';

// Default pre-booked slots per date so users can see greyed-out disabled slots immediately
const DEFAULT_TAKEN_SLOTS = ['10:00 AM', '05:30 PM'];

const MORNING_SLOTS = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
];

const EVENING_SLOTS = [
  '04:00 PM',
  '04:30 PM',
  '05:00 PM',
  '05:30 PM',
  '06:00 PM',
  '06:30 PM',
  '07:00 PM',
  '07:30 PM',
];

const inMemoryTakenSlots = new Set();

function formatLocalIsoDate(d) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function parseSlotMinutes(timeStr) {
  const match = String(timeStr).match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return 0;
  let hours = parseInt(match[1], 10);
  const mins = parseInt(match[2], 10);
  const mer = match[3].toUpperCase();
  if (mer === 'PM' && hours < 12) hours += 12;
  if (mer === 'AM' && hours === 12) hours = 0;
  return hours * 60 + mins;
}

function isPastSlotForDate(dateIso, timeStr, now = new Date()) {
  const todayIso = formatLocalIsoDate(now);
  if (dateIso < todayIso) return true;
  if (dateIso > todayIso) return false;
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  // If current time is already after 7:15 PM, don't block all evening slots on same-day demo view
  if (nowMinutes >= 19 * 60 + 15) return false;
  const slotMinutes = parseSlotMinutes(timeStr);
  return slotMinutes <= nowMinutes;
}

function loadTakenSet() {
  const combined = new Set(inMemoryTakenSlots);
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          parsed.forEach((key) => combined.add(key));
        }
      }
    } catch {
      // ignore storage errors
    }
  }
  return combined;
}

function saveTakenSlotKey(slotKey, bookingRecord) {
  inMemoryTakenSlots.add(slotKey);
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const current = loadTakenSet();
      current.add(slotKey);
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(Array.from(current))
      );
      if (bookingRecord) {
        const rawList = window.localStorage.getItem(BOOKINGS_LIST_KEY);
        const list = rawList ? JSON.parse(rawList) : [];
        if (Array.isArray(list)) {
          list.unshift(bookingRecord);
          window.localStorage.setItem(
            BOOKINGS_LIST_KEY,
            JSON.stringify(list.slice(0, 50))
          );
        }
      }
    } catch {
      // ignore storage errors
    }
  }
}

export function buildSlotKey(doctorId, date, time) {
  return `${doctorId}__${date}__${time}`;
}

/**
 * Returns all doctors, or doctors filtered by departmentId if provided.
 * @param {string} [departmentId]
 */
export async function getDoctors(departmentId) {
  const all = hospitalData.doctors || [];
  if (!departmentId || departmentId === 'all') {
    return [...all];
  }
  return all.filter((doc) => doc.departmentId === departmentId);
}

/**
 * Returns Morning and Evening slots for a given doctorId and YYYY-MM-DD date.
 * Booked or past slots have `booked: true`.
 * @param {string} doctorId
 * @param {string} date
 */
export async function getSlots(doctorId, date) {
  const takenSet = loadTakenSet();
  const now = new Date();

  const mapSlot = (time, period) => {
    const key = buildSlotKey(doctorId, date, time);
    const isDefaultBooked = DEFAULT_TAKEN_SLOTS.includes(time);
    const isPast = isPastSlotForDate(date, time, now);
    const isBooked = isDefaultBooked || takenSet.has(key) || isPast;
    return {
      time,
      period,
      booked: isBooked,
      isPast,
    };
  };

  return {
    morning: MORNING_SLOTS.map((t) => mapSlot(t, 'morning')),
    evening: EVENING_SLOTS.map((t) => mapSlot(t, 'evening')),
  };
}

/**
 * Creates a booking, marks the slot as taken in memory + localStorage, and returns the created record.
 */
export async function createBooking(data) {
  const {
    departmentId,
    doctorId,
    date,
    timeSlot,
    name,
    phone,
    note = '',
  } = data;
  if (!departmentId || !doctorId || !date || !timeSlot || !name || !phone) {
    throw new Error('Missing required booking fields');
  }

  const todayIso = formatLocalIsoDate(new Date());
  if (date < todayIso) {
    throw new Error('Cannot book an appointment for a past date');
  }

  const slotKey = buildSlotKey(doctorId, date, timeSlot);
  const currentSlots = await getSlots(doctorId, date);
  const allSlots = [...currentSlots.morning, ...currentSlots.evening];
  const targetSlot = allSlots.find((s) => s.time === timeSlot);

  if (targetSlot && targetSlot.booked) {
    throw new Error('Selected time slot is already booked or unavailable');
  }

  const dept =
    hospitalData.departments.find((d) => d.id === departmentId) ||
    hospitalData.departments[0];
  const doc =
    hospitalData.doctors.find((d) => d.id === doctorId) ||
    hospitalData.doctors[0];

  const bookingId = `NQ-${Date.now().toString().slice(-6)}`;

  const record = {
    bookingId,
    departmentId,
    doctorId,
    departmentName: dept.name,
    doctorName: doc.name,
    date,
    timeSlot,
    name: name.trim(),
    phone: phone.trim(),
    note: note.trim(),
    createdAt: new Date().toISOString(),
  };

  saveTakenSlotKey(slotKey, record);

  return record;
}

/**
 * Generates the next 14 days starting from today (or tomorrow if after 7:30 PM).
 * @param {Date} [baseDate]
 */
export function getNext14Days(baseDate = new Date()) {
  const start = new Date(baseDate);
  if (start.getHours() * 60 + start.getMinutes() >= 19 * 60 + 30) {
    start.setDate(start.getDate() + 1);
  }
  const days = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const iso = formatLocalIsoDate(d);
    days.push({
      iso,
      dayShortEn: d.toLocaleDateString('en-IN', { weekday: 'short' }),
      dayShortHi: d.toLocaleDateString('hi-IN', { weekday: 'short' }),
      dayNum: String(d.getDate()).padStart(2, '0'),
      monthShortEn: d.toLocaleDateString('en-IN', { month: 'short' }),
      monthShortHi: d.toLocaleDateString('hi-IN', { month: 'short' }),
    });
  }
  return days;
}
