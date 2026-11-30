import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { hospitalData } from '../data.js';
import { filterDoctors, type Language } from '../utils/appointmentUtils';
import { ImagePlaceholder } from '../components/ImagePlaceholder';
import {
  DoctorBottomSheet,
  type DoctorItem,
} from '../components/DoctorBottomSheet';

interface DoctorsPageProps {
  lang: Language;
}

export const DoctorsPage: React.FC<DoctorsPageProps> = ({ lang }) => {
  const navigate = useNavigate();
  const [selectedDeptId, setSelectedDeptId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorItem | null>(null);

  const filteredDoctors = useMemo(
    () => filterDoctors(hospitalData.doctors, selectedDeptId, searchQuery),
    [selectedDeptId, searchQuery]
  );

  const searchPlaceholder =
    lang === 'en'
      ? 'Search by doctor name or speciality...'
      : 'डॉक्टर के नाम या विभाग से खोजें...';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
      {/* Page Heading + Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#06A79B]">
            {lang === 'en' ? 'Medical Team' : 'चिकित्सा टीम'}
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold text-[#0B2A5C] mt-1.5">
            {hospitalData.nav.doctors[lang]}
          </h1>
          <p className="text-sm sm:text-base text-[#475569] mt-1">
            {lang === 'en'
              ? 'Tap any doctor card to view their profile, OPD schedule, and book an appointment.'
              : 'डॉक्टर की प्रोफाइल, ओपीडी समय और अपॉइंटमेंट बुक करने के लिए कार्ड पर टैप करें।'}
          </p>
        </div>

        {/* Search Input (16px min font size to prevent mobile zoom) */}
        <div className="relative w-full md:w-80">
          <Search
            className="w-4 h-4 text-[#475569] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full min-h-[48px] pl-11 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-base text-[#0B2A5C] placeholder:text-slate-400 focus:outline-none focus:border-[#06A79B]"
          />
        </div>
      </div>

      {/* Department Filter Chips */}
      <div
        className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
        role="group"
        aria-label="Filter doctors by department"
      >
        <button
          type="button"
          onClick={() => setSelectedDeptId('all')}
          className={`min-h-[44px] px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold shrink-0 transition-colors cursor-pointer ${
            selectedDeptId === 'all'
              ? 'bg-[#06A79B] text-white'
              : 'bg-white border border-slate-200 text-[#475569] hover:text-[#0B2A5C]'
          }`}
        >
          {hospitalData.ui.backToDepartments[lang]}
        </button>

        {hospitalData.departments.map((dept) => {
          const active = selectedDeptId === dept.id;
          return (
            <button
              key={dept.id}
              type="button"
              onClick={() => setSelectedDeptId(dept.id)}
              className={`min-h-[44px] px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#06A79B] text-white'
                  : 'bg-white border border-slate-200 text-[#475569] hover:text-[#0B2A5C]'
              }`}
            >
              {dept.name[lang]}
            </button>
          );
        })}
      </div>

      {/* Doctor Cards Grid (tapping opens DoctorBottomSheet) */}
      {filteredDoctors.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-10 text-center text-sm text-[#475569]">
          {lang === 'en'
            ? 'No doctors matched your filter. Try selecting "All Departments".'
            : 'कोई डॉक्टर नहीं मिला। कृपया "सभी विभाग" चुनें।'}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDoctors.map((doc) => {
            const dept = hospitalData.departments.find(
              (d) => d.id === doc.departmentId
            );
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => setSelectedDoctor(doc)}
                className="interactive-card bg-white rounded-2xl border border-slate-200/90 p-5 text-left shadow-xs hover:border-[#06A79B]/50 flex flex-col cursor-pointer"
              >
                <ImagePlaceholder
                  lang={lang}
                  slotLabel={doc.imageLabel[lang]}
                  aspectClass="aspect-[4/3]"
                  className="w-full mb-4"
                />
                {dept && (
                  <span className="inline-block self-start text-xs font-semibold text-[#06A79B] bg-[#E8F6F5] px-2.5 py-1 rounded-lg mb-2">
                    {dept.name[lang]}
                  </span>
                )}
                <h2 className="text-lg font-bold text-[#0B2A5C]">
                  {doc.name[lang]}
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
                  {doc.qualification[lang]}
                </p>
                <p className="text-xs font-medium text-[#06A79B] mt-2">
                  {doc.opdTiming[lang]}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* Doctor Bottom Sheet */}
      <DoctorBottomSheet
        doctor={selectedDoctor}
        lang={lang}
        onClose={() => setSelectedDoctor(null)}
        onBookDoctor={(departmentId, doctorId) =>
          navigate(`/book?dept=${departmentId}&doc=${doctorId}`)
        }
      />
    </div>
  );
};
