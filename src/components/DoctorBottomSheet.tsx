import React, { useState, useEffect, useRef } from 'react';
import { X, Clock, CalendarCheck, ArrowRight, Award } from 'lucide-react';
import { hospitalData } from '../data.js';
import type { Language } from '../utils/appointmentUtils';
import { ImagePlaceholder } from './ImagePlaceholder';
import { SlidingTabs } from './AccordionAndTabs';

export interface DoctorItem {
  id: string;
  departmentId: string;
  name: { en: string; hi: string };
  qualification: { en: string; hi: string };
  designation: { en: string; hi: string };
  experience: { en: string; hi: string };
  opdTiming: { en: string; hi: string };
  about: { en: string; hi: string };
  imageLabel: { en: string; hi: string };
}

interface DoctorBottomSheetProps {
  doctor: DoctorItem | null;
  lang: Language;
  onClose: () => void;
  onBookDoctor: (departmentId: string, doctorId: string) => void;
}

export const DoctorBottomSheet: React.FC<DoctorBottomSheetProps> = ({
  doctor,
  lang,
  onClose,
  onBookDoctor,
}) => {
  const [activeTab, setActiveTab] = useState<'about' | 'timings'>('about');
  const [dragOffsetY, setDragOffsetY] = useState(0);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    if (doctor) {
      setActiveTab('about');
      setDragOffsetY(0);
    }
  }, [doctor]);

  useEffect(() => {
    if (!doctor) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [doctor, onClose]);

  if (!doctor) return null;

  const dept = hospitalData.departments.find(
    (d) => d.id === doctor.departmentId
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartYRef.current === null) return;
    const delta = e.touches[0].clientY - touchStartYRef.current;
    if (delta > 0) {
      setDragOffsetY(delta);
    }
  };

  const handleTouchEnd = () => {
    if (dragOffsetY > 56) {
      onClose();
    } else {
      setDragOffsetY(0);
    }
    touchStartYRef.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bottom-sheet-backdrop bg-[#0B2A5C]/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="doctor-sheet-title"
    >
      <div
        className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 shadow-xl overflow-hidden bottom-sheet-panel"
        style={
          dragOffsetY > 0
            ? { transform: `translateY(${dragOffsetY}px)`, transition: 'none' }
            : undefined
        }
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Drag handle on mobile */}
        <div className="pt-3 pb-1 flex justify-center sm:hidden">
          <span className="w-10 h-1.5 rounded-full bg-slate-300" />
        </div>

        {/* Header */}
        <div className="p-5 sm:p-6 flex items-start justify-between gap-4 border-b border-slate-100">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-18 h-18 sm:w-20 sm:h-20 shrink-0">
              <ImagePlaceholder
                lang={lang}
                slotLabel={doctor.imageLabel[lang]}
                variant="compact"
                className="w-full h-full rounded-2xl"
              />
            </div>
            <div className="min-w-0">
              {dept && (
                <span className="inline-block text-xs font-semibold text-[#06A79B] bg-[#E8F6F5] px-2.5 py-1 rounded-lg mb-1.5">
                  {dept.name[lang]}
                </span>
              )}
              <h3
                id="doctor-sheet-title"
                className="text-lg sm:text-xl font-bold text-[#0B2A5C] truncate"
              >
                {doctor.name[lang]}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-[#475569] mt-0.5">
                {doctor.qualification[lang]}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close' : 'बंद करें'}
            className="min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0B2A5C] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Sliding Tabs: About | Timings */}
        <SlidingTabs
          tabs={[
            { id: 'about', label: lang === 'en' ? 'About' : 'परिचय' },
            { id: 'timings', label: lang === 'en' ? 'Timings' : 'समय' },
          ]}
          activeTab={activeTab}
          onChange={(id) => setActiveTab(id as 'about' | 'timings')}
          ariaLabel="Doctor details tabs"
        />

        {/* Tab Panel */}
        <div className="p-5 sm:p-6 min-h-[140px]">
          {activeTab === 'about' ? (
            <div key="about" className="route-fade space-y-3">
              <p className="text-sm text-[#475569] leading-relaxed">
                {doctor.about[lang]}
              </p>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0B2A5C] bg-[#E8F6F5]/60 px-3.5 py-2.5 rounded-xl">
                <Award
                  className="w-4 h-4 text-[#06A79B] shrink-0"
                  strokeWidth={1.75}
                />
                <span>
                  {doctor.designation[lang]} • {doctor.experience[lang]}
                </span>
              </div>
            </div>
          ) : (
            <div key="timings" className="route-fade space-y-3">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#E8F6F5]/60 border border-[#06A79B]/20">
                <Clock
                  className="w-5 h-5 text-[#06A79B] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#06A79B]">
                    {lang === 'en' ? 'OPD Schedule' : 'ओपीडी समय'}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#0B2A5C] mt-1">
                    {doctor.opdTiming[lang]}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <div className="p-5 sm:p-6 pt-0">
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookDoctor(doctor.departmentId, doctor.id);
            }}
            className="w-full min-h-[48px] bg-[#06A79B] hover:bg-[#058f85] text-white font-semibold text-sm sm:text-base rounded-2xl px-6 py-3.5 flex items-center justify-center gap-2 transition-colors cursor-pointer btn-press btn-primary-arrow"
          >
            <CalendarCheck className="w-4 h-4" strokeWidth={1.75} />
            <span>{hospitalData.ui.bookAppointmentBtn[lang]}</span>
            <ArrowRight className="w-4 h-4 arrow-icon" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </div>
  );
};
