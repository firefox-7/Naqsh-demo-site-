import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  UserCheck,
  MessageCircle,
  Sun,
  Sunset,
  AlertCircle,
} from 'lucide-react';
import { hospitalData } from '../data.js';
import {
  getDoctors,
  getSlots,
  createBooking,
  getNext14Days,
} from '../services/bookingService.js';
import {
  validateAppointmentForm,
  buildWhatsAppAppointmentUrl,
  downloadIcsFile,
  type Language,
} from '../utils/appointmentUtils';
import { DepartmentIcon } from '../components/DepartmentIcon';
import { ImagePlaceholder } from '../components/ImagePlaceholder';
import type { DoctorItem } from '../components/DoctorBottomSheet';

interface BookAppointmentPageProps {
  lang: Language;
}

interface SlotItem {
  time: string;
  period: string;
  booked: boolean;
  isPast: boolean;
}

export const BookAppointmentPage: React.FC<BookAppointmentPageProps> = ({
  lang,
}) => {
  const [searchParams] = useSearchParams();
  const initialDept = searchParams.get('dept') || '';
  const initialDoc = searchParams.get('doc') || '';

  const days = useMemo(() => getNext14Days(), []);

  // Determine starting step if query params pre-populate dept/doc
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(() => {
    if (initialDept && initialDoc) return 3;
    if (initialDept) return 2;
    return 1;
  });

  const [departmentId, setDepartmentId] = useState<string>(initialDept);
  const [doctorId, setDoctorId] = useState<string>(initialDoc);
  const [doctorsForDept, setDoctorsForDept] = useState<DoctorItem[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(
    days[0]?.iso || ''
  );
  const [slotGroups, setSlotGroups] = useState<{
    morning: SlotItem[];
    evening: SlotItem[];
  }>({ morning: [], evening: [] });
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [patientName, setPatientName] = useState<string>('');
  const [patientPhone, setPatientPhone] = useState<string>('');
  const [patientNote, setPatientNote] = useState<string>('');
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    phone?: string;
  }>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [confirmedBooking, setConfirmedBooking] = useState<{
    bookingId: string;
    departmentId: string;
    doctorId: string;
    date: string;
    timeSlot: string;
    name: string;
    phone: string;
    note?: string;
  } | null>(null);

  // Load doctors for selected department via bookingService.getDoctors()
  useEffect(() => {
    let active = true;
    if (!departmentId) {
      setDoctorsForDept([]);
      setDoctorId('');
      return;
    }
    getDoctors(departmentId).then((docs: DoctorItem[]) => {
      if (!active) return;
      setDoctorsForDept(docs);
      const valid = docs.some((d) => d.id === doctorId);
      if (!valid && docs.length > 0) {
        setDoctorId(docs[0].id);
      }
    });
    return () => {
      active = false;
    };
  }, [departmentId, doctorId]);

  // Load slots for selected doctor & date via bookingService.getSlots()
  useEffect(() => {
    let active = true;
    if (!doctorId || !selectedDate) {
      setSlotGroups({ morning: [], evening: [] });
      return;
    }
    getSlots(doctorId, selectedDate).then(
      (groups: { morning: SlotItem[]; evening: SlotItem[] }) => {
        if (!active) return;
        setSlotGroups(groups);
        if (selectedSlot) {
          const all = [...groups.morning, ...groups.evening];
          const match = all.find((s) => s.time === selectedSlot);
          if (!match || match.booked) {
            setSelectedSlot('');
          }
        }
      }
    );
    return () => {
      active = false;
    };
  }, [doctorId, selectedDate, confirmedBooking, selectedSlot]);

  const selectedDepartmentObj = hospitalData.departments.find(
    (d) => d.id === departmentId
  );
  const selectedDoctorObj = hospitalData.doctors.find((d) => d.id === doctorId);

  const progressPercentage =
    step === 1 ? 25 : step === 2 ? 50 : step === 3 ? 75 : 100;

  const canContinue =
    (step === 1 && Boolean(departmentId)) ||
    (step === 2 && Boolean(doctorId)) ||
    (step === 3 && Boolean(selectedDate && selectedSlot)) ||
    step === 4 ||
    step === 5;

  const handleNext = async () => {
    setSubmitError('');
    if (step === 1 && departmentId) {
      setStep(2);
    } else if (step === 2 && doctorId) {
      setStep(3);
    } else if (step === 3 && selectedDate && selectedSlot) {
      setStep(4);
    } else if (step === 4) {
      const validation = validateAppointmentForm(
        {
          name: patientName,
          phone: patientPhone,
          departmentId,
          doctorId,
          date: selectedDate,
          timeSlot: selectedSlot,
          message: patientNote,
        },
        lang
      );
      if (!validation.isValid) {
        setFieldErrors({
          name: validation.errors.name,
          phone: validation.errors.phone,
        });
        return;
      }
      setFieldErrors({});
      setStep(5);
    } else if (step === 5) {
      try {
        const record = await createBooking({
          departmentId,
          doctorId,
          date: selectedDate,
          timeSlot: selectedSlot,
          name: patientName,
          phone: patientPhone,
          note: patientNote,
        });
        setConfirmedBooking(record);
        setStep(6);
      } catch (err) {
        setSubmitError(
          err instanceof Error
            ? err.message
            : lang === 'en'
            ? 'Could not complete booking. Please choose another slot.'
            : 'बुकिंग पूरी नहीं हो सकी। कृपया दूसरा समय चुनें।'
        );
      }
    }
  };

  const handleBack = () => {
    setSubmitError('');
    if (step === 2) setStep(1);
    else if (step === 3) setStep(2);
    else if (step === 4) setStep(3);
    else if (step === 5) setStep(4);
  };

  const stepLabels = [
    { en: 'Department', hi: 'विभाग' },
    { en: 'Doctor', hi: 'डॉक्टर' },
    { en: 'Date & Time', hi: 'तारीख व समय' },
    { en: 'Patient Details', hi: 'मरीज का विवरण' },
  ];

  // SUCCESS SCREEN (Step 6)
  if (step === 6 && confirmedBooking) {
    const deptName =
      selectedDepartmentObj?.name[lang] || confirmedBooking.departmentId;
    const docName = selectedDoctorObj?.name[lang] || confirmedBooking.doctorId;

    const { whatsappUrl } = buildWhatsAppAppointmentUrl(
      hospitalData.contact.whatsappNumber,
      {
        name: confirmedBooking.name,
        phone: `+91 ${confirmedBooking.phone}`,
        departmentId: confirmedBooking.departmentId,
        doctorId: confirmedBooking.doctorId,
        date: confirmedBooking.date,
        timeSlot: confirmedBooking.timeSlot,
        message: confirmedBooking.note || '',
        bookingId: confirmedBooking.bookingId,
      },
      deptName,
      docName
    );

    const handleDownloadIcs = () => {
      downloadIcsFile({
        bookingId: confirmedBooking.bookingId,
        departmentName:
          selectedDepartmentObj?.name.en || confirmedBooking.departmentId,
        doctorName: selectedDoctorObj?.name.en || confirmedBooking.doctorId,
        patientName: confirmedBooking.name,
        date: confirmedBooking.date,
        timeSlot: confirmedBooking.timeSlot,
      });
    };

    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs text-center space-y-6 booking-step-anim">
          {/* Self-drawing SVG checkmark */}
          <div className="w-16 h-16 rounded-full bg-[#E8F6F5] text-[#06A79B] flex items-center justify-center mx-auto">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-9 h-9 text-[#06A79B]"
              aria-hidden="true"
            >
              <path
                d="M5 13l4 4L19 7"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="svg-check-draw"
              />
            </svg>
          </div>

          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#06A79B] bg-[#E8F6F5] px-3 py-1 rounded-lg">
              {lang === 'en' ? 'Booking ID' : 'बुकिंग आईडी'}:{' '}
              {confirmedBooking.bookingId}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0B2A5C] mt-3">
              {lang === 'en'
                ? 'Appointment Confirmed'
                : 'अपॉइंटमेंट कन्फर्म हो गया'}
            </h1>
            <p className="text-sm text-[#475569] mt-1">
              {lang === 'en'
                ? 'Your slot has been reserved. Save to calendar or share via WhatsApp.'
                : 'आपका स्लॉट बुक हो गया है। कैलेंडर में जोड़ें या व्हाट्सएप पर साझा करें।'}
            </p>
          </div>

          {/* Booking Summary Card */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-5 text-left space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-[#475569]">
                {stepLabels[0][lang]}
              </span>
              <span className="font-semibold text-[#0B2A5C] text-right">
                {deptName}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#475569]">
                {stepLabels[1][lang]}
              </span>
              <span className="font-semibold text-[#0B2A5C] text-right">
                {docName}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#475569]">
                {stepLabels[2][lang]}
              </span>
              <span className="font-semibold text-[#0B2A5C] text-right">
                {confirmedBooking.date} • {confirmedBooking.timeSlot}
              </span>
            </div>
            <div className="flex justify-between gap-4 pt-2 border-t border-slate-200/70">
              <span className="text-[#475569]">
                {lang === 'en' ? 'Patient' : 'मरीज'}
              </span>
              <span className="font-semibold text-[#0B2A5C] text-right">
                {confirmedBooking.name} (+91 {confirmedBooking.phone})
              </span>
            </div>
          </div>

          {/* Actions: Add to Calendar (.ics) + Share on WhatsApp */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={handleDownloadIcs}
              className="min-h-[48px] px-5 py-3 rounded-2xl border border-slate-200 bg-white hover:bg-[#E8F6F5]/60 text-[#0B2A5C] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer btn-press"
            >
              <Calendar className="w-4 h-4 text-[#06A79B]" strokeWidth={1.75} />
              <span>
                {lang === 'en'
                  ? 'Add to Calendar (.ics)'
                  : 'कैलेंडर में जोड़ें (.ics)'}
              </span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-5 py-3 rounded-2xl bg-[#06A79B] hover:bg-[#058f85] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors btn-press"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
              <span>
                {lang === 'en' ? 'Share on WhatsApp' : 'व्हाट्सएप पर साझा करें'}
              </span>
            </a>
          </div>

          <div className="pt-2">
            <Link
              to="/"
              className="text-xs font-semibold text-[#06A79B] hover:text-[#0B2A5C]"
            >
              {lang === 'en' ? 'Back to Home' : 'होम पेज पर वापस जाएं'}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-28 sm:pb-16">
      {/* Top Heading + Animated Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#06A79B]">
            {lang === 'en' ? 'OPD Appointment' : 'ओपीडी अपॉइंटमेंट'}
          </span>
          <span className="text-xs font-semibold text-[#475569]">
            {step <= 4
              ? `${lang === 'en' ? 'Step' : 'चरण'} ${step} / 4`
              : lang === 'en'
              ? 'Review & Confirm'
              : 'समीक्षा और पुष्टि'}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-[#0B2A5C]">
          {hospitalData.nav.appointment[lang]}
        </h1>

        {/* Progress Bar */}
        <div
          className="mt-4 h-2 w-full bg-slate-200 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPercentage}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full bg-[#06A79B] rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Step Labels */}
        <div className="mt-2.5 grid grid-cols-4 gap-2 text-[11px] font-semibold">
          {stepLabels.map((label, idx) => {
            const sNum = idx + 1;
            const active = step >= sNum;
            return (
              <span
                key={idx}
                className={`truncate ${
                  active ? 'text-[#0B2A5C]' : 'text-slate-400'
                }`}
              >
                {sNum}. {label[lang]}
              </span>
            );
          })}
        </div>
      </div>

      {/* Back Button (Steps 2-5) */}
      {step > 1 && (
        <div className="mb-4">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#06A79B] hover:text-[#0B2A5C] min-h-[44px] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
            <span>{lang === 'en' ? 'Back' : 'पीछे जाएं'}</span>
          </button>
        </div>
      )}

      {/* STEP 1: Select Department */}
      {step === 1 && (
        <div key="step-1" className="booking-step-anim space-y-4">
          <h2 className="text-lg font-bold text-[#0B2A5C]">
            1. {lang === 'en' ? 'Select Department' : 'विभाग चुनें'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {hospitalData.departments.map((dept) => {
              const selected = departmentId === dept.id;
              return (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => setDepartmentId(dept.id)}
                  aria-pressed={selected}
                  className={`min-h-[68px] p-4 rounded-2xl border text-left flex items-center gap-3.5 transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#E8F6F5] border-[#06A79B] ring-2 ring-[#06A79B]/20'
                      : 'bg-white border-slate-200/90 hover:border-[#06A79B]/50'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      selected
                        ? 'bg-[#06A79B] text-white'
                        : 'bg-[#E8F6F5] text-[#06A79B]'
                    }`}
                  >
                    <DepartmentIcon name={dept.icon} className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-sm text-[#0B2A5C]">
                    {dept.name[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 2: Select Doctor (filtered by department) */}
      {step === 2 && (
        <div key="step-2" className="booking-step-anim space-y-4">
          <h2 className="text-lg font-bold text-[#0B2A5C]">
            2. {lang === 'en' ? 'Select Doctor' : 'डॉक्टर चुनें'}
          </h2>
          <div className="grid grid-cols-1 gap-3.5">
            {doctorsForDept.map((doc) => {
              const selected = doctorId === doc.id;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => setDoctorId(doc.id)}
                  aria-pressed={selected}
                  className={`p-4 sm:p-5 rounded-2xl border text-left flex items-center gap-4 transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#E8F6F5] border-[#06A79B] ring-2 ring-[#06A79B]/20'
                      : 'bg-white border-slate-200/90 hover:border-[#06A79B]/50'
                  }`}
                >
                  <div className="w-16 h-16 shrink-0">
                    <ImagePlaceholder
                      lang={lang}
                      slotLabel={doc.imageLabel[lang]}
                      variant="compact"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-base text-[#0B2A5C]">
                      {doc.name[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
                      {doc.qualification[lang]} • {doc.experience[lang]}
                    </p>
                    <p className="text-xs font-semibold text-[#06A79B] mt-1">
                      {doc.opdTiming[lang]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 3: Date (next 14 days chips) + Time Slots grouped Morning / Evening */}
      {step === 3 && (
        <div key="step-3" className="booking-step-anim space-y-6">
          {/* Date Chips */}
          <div>
            <h2 className="text-lg font-bold text-[#0B2A5C] mb-3">
              3. {lang === 'en' ? 'Choose Date & Time Slot' : 'तारीख और समय चुनें'}
            </h2>
            <div className="flex items-center gap-2.5 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
              {days.map((d) => {
                const selected = selectedDate === d.iso;
                return (
                  <button
                    key={d.iso}
                    type="button"
                    onClick={() => setSelectedDate(d.iso)}
                    aria-pressed={selected}
                    className={`min-w-[74px] min-h-[68px] px-3 py-2.5 rounded-2xl border flex flex-col items-center justify-center shrink-0 transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#06A79B] border-[#06A79B] text-white shadow-xs'
                        : 'bg-white border-slate-200 text-[#0B2A5C] hover:border-[#06A79B]'
                    }`}
                  >
                    <span
                      className={`text-[11px] font-semibold uppercase ${
                        selected ? 'text-white/90' : 'text-[#475569]'
                      }`}
                    >
                      {lang === 'en' ? d.dayShortEn : d.dayShortHi}
                    </span>
                    <span className="text-lg font-bold leading-tight mt-0.5">
                      {d.dayNum}
                    </span>
                    <span
                      className={`text-[10px] font-medium ${
                        selected ? 'text-white/90' : 'text-[#475569]'
                      }`}
                    >
                      {lang === 'en' ? d.monthShortEn : d.monthShortHi}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Morning & Evening Time Slots */}
          <div className="space-y-5">
            {/* Morning */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0B2A5C]">
                <Sun className="w-4 h-4 text-[#06A79B]" strokeWidth={1.75} />
                <span>
                  {lang === 'en' ? 'Morning Slots' : 'सुबह के स्लॉट'}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {slotGroups.morning.map((slot) => {
                  const selected = selectedSlot === slot.time;
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={slot.booked}
                      onClick={() => setSelectedSlot(slot.time)}
                      aria-pressed={selected}
                      className={`min-h-[46px] px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                        slot.booked
                          ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed line-through'
                          : selected
                          ? 'bg-[#06A79B] border-[#06A79B] text-white slot-selected-pop cursor-pointer'
                          : 'bg-white border-slate-200 text-[#0B2A5C] hover:border-[#06A79B] cursor-pointer'
                      }`}
                    >
                      <span className="block">{slot.time}</span>
                      {slot.booked && (
                        <span className="block text-[10px] font-normal no-underline">
                          {lang === 'en' ? 'Booked' : 'बुक है'}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Evening */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0B2A5C]">
                <Sunset className="w-4 h-4 text-[#06A79B]" strokeWidth={1.75} />
                <span>
                  {lang === 'en' ? 'Evening Slots' : 'शाम के स्लॉट'}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {slotGroups.evening.map((slot) => {
                  const selected = selectedSlot === slot.time;
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={slot.booked}
                      onClick={() => setSelectedSlot(slot.time)}
                      aria-pressed={selected}
                      className={`min-h-[46px] px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                        slot.booked
                          ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed line-through'
                          : selected
                          ? 'bg-[#06A79B] border-[#06A79B] text-white slot-selected-pop cursor-pointer'
                          : 'bg-white border-slate-200 text-[#0B2A5C] hover:border-[#06A79B] cursor-pointer'
                      }`}
                    >
                      <span className="block">{slot.time}</span>
                      {slot.booked && (
                        <span className="block text-[10px] font-normal no-underline">
                          {lang === 'en' ? 'Booked' : 'बुक है'}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: Patient Details (Name, +91 10-digit phone, optional note — no health details) */}
      {step === 4 && (
        <div
          key="step-4"
          className="booking-step-anim bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-5"
        >
          <h2 className="text-lg font-bold text-[#0B2A5C]">
            4. {stepLabels[3][lang]}
          </h2>

          {/* Patient Name */}
          <div>
            <label
              htmlFor="patient-name"
              className="block text-xs font-bold uppercase tracking-wider text-[#0B2A5C] mb-2"
            >
              {lang === 'en' ? 'Patient Full Name' : 'मरीज का पूरा नाम'} *
            </label>
            <input
              id="patient-name"
              type="text"
              value={patientName}
              onChange={(e) => {
                setPatientName(e.target.value);
                if (fieldErrors.name)
                  setFieldErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder={
                lang === 'en' ? 'Enter full name' : 'मरीज का पूरा नाम लिखें'
              }
              className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-slate-200 text-base text-[#0B2A5C] placeholder:text-slate-400 focus:outline-none focus:border-[#06A79B]"
            />
            {fieldErrors.name && (
              <p className="mt-1.5 text-xs font-medium text-[#DC2626] flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{fieldErrors.name}</span>
              </p>
            )}
          </div>

          {/* +91 Phone (10 digits) */}
          <div>
            <label
              htmlFor="patient-phone"
              className="block text-xs font-bold uppercase tracking-wider text-[#0B2A5C] mb-2"
            >
              {lang === 'en' ? 'Mobile Number (+91)' : 'मोबाइल नंबर (+91)'} *
            </label>
            <div className="flex items-stretch rounded-xl border border-slate-200 overflow-hidden focus-within:border-[#06A79B] bg-white">
              <span className="px-3.5 bg-slate-100 text-[#0B2A5C] font-semibold text-base flex items-center border-r border-slate-200 select-none">
                +91
              </span>
              <input
                id="patient-phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={patientPhone}
                onChange={(e) => {
                  const digitsOnly = e.target.value
                    .replace(/\D/g, '')
                    .slice(0, 10);
                  setPatientPhone(digitsOnly);
                  if (fieldErrors.phone)
                    setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder={
                  lang === 'en'
                    ? '10-digit mobile number'
                    : '10 अंकों का मोबाइल नंबर'
                }
                className="w-full min-h-[48px] px-4 py-3 text-base text-[#0B2A5C] placeholder:text-slate-400 focus:outline-none"
              />
            </div>
            {fieldErrors.phone && (
              <p className="mt-1.5 text-xs font-medium text-[#DC2626] flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{fieldErrors.phone}</span>
              </p>
            )}
          </div>

          {/* Optional Note (no health details) */}
          <div>
            <label
              htmlFor="patient-note"
              className="block text-xs font-bold uppercase tracking-wider text-[#0B2A5C] mb-2"
            >
              {lang === 'en'
                ? 'Optional Note (No health details needed)'
                : 'वैकल्पिक नोट (स्वास्थ्य विवरण आवश्यक नहीं)'}
            </label>
            <textarea
              id="patient-note"
              rows={2}
              value={patientNote}
              onChange={(e) => setPatientNote(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'e.g., First OPD consultation / language preference'
                  : 'उदा., प्रथम ओपीडी परामर्श'
              }
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-base text-[#0B2A5C] placeholder:text-slate-400 focus:outline-none focus:border-[#06A79B]"
            />
          </div>
        </div>
      )}

      {/* STEP 5: Review Screen & Confirm */}
      {step === 5 && (
        <div
          key="step-5"
          className="booking-step-anim bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6"
        >
          <div>
            <h2 className="text-xl font-bold text-[#0B2A5C]">
              {lang === 'en'
                ? 'Review Appointment Details'
                : 'अपॉइंटमेंट विवरण की समीक्षा करें'}
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              {lang === 'en'
                ? 'Please verify the details below before confirming your booking.'
                : 'कृपया अपनी बुकिंग कन्फर्म करने से पहले विवरण जांच लें।'}
            </p>
          </div>

          <div className="bg-[#E8F6F5]/60 rounded-2xl border border-[#06A79B]/20 p-5 space-y-3.5 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#475569]">{stepLabels[0][lang]}</span>
              <span className="font-bold text-[#0B2A5C] text-right">
                {selectedDepartmentObj?.name[lang]}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#475569]">{stepLabels[1][lang]}</span>
              <span className="font-bold text-[#0B2A5C] text-right">
                {selectedDoctorObj?.name[lang]}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#475569] flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#06A79B]" />
                <span>{stepLabels[2][lang]}</span>
              </span>
              <span className="font-bold text-[#0B2A5C] text-right">
                {selectedDate} • {selectedSlot}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#06A79B]/15">
              <span className="text-[#475569] flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-[#06A79B]" />
                <span>{stepLabels[3][lang]}</span>
              </span>
              <span className="font-bold text-[#0B2A5C] text-right">
                {patientName} (+91 {patientPhone})
              </span>
            </div>
            {patientNote.trim() && (
              <div className="flex items-start justify-between gap-4">
                <span className="text-[#475569]">
                  {lang === 'en' ? 'Note' : 'नोट'}
                </span>
                <span className="font-medium text-[#0B2A5C] text-right">
                  {patientNote}
                </span>
              </div>
            )}
          </div>

          {submitError && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-[#DC2626]">
              {submitError}
            </div>
          )}
        </div>
      )}

      {/* Sticky Bottom Continue / Confirm Button on Mobile, Inline on Desktop */}
      <div className="fixed bottom-0 inset-x-0 z-30 sm:static bg-white/95 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none border-t border-slate-200 sm:border-0 p-3 sm:p-0 sm:mt-8 pb-safe">
        <button
          type="button"
          disabled={!canContinue}
          onClick={handleNext}
          className={`w-full min-h-[50px] rounded-2xl px-6 py-3.5 font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-all btn-press btn-primary-arrow ${
            canContinue
              ? 'bg-[#06A79B] hover:bg-[#058f85] text-white cursor-pointer shadow-xs'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <span>
            {step === 5
              ? lang === 'en'
                ? 'Confirm Appointment'
                : 'अपॉइंटमेंट कन्फर्म करें'
              : lang === 'en'
              ? 'Continue'
              : 'आगे बढ़ें'}
          </span>
          <ArrowRight className="w-4 h-4 arrow-icon" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
};
