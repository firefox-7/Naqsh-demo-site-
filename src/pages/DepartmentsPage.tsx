import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarCheck } from 'lucide-react';
import { hospitalData } from '../data.js';
import type { Language } from '../utils/appointmentUtils';
import { DepartmentIcon } from '../components/DepartmentIcon';
import { ImagePlaceholder } from '../components/ImagePlaceholder';
import { Accordion, SlidingTabs } from '../components/AccordionAndTabs';
import {
  DoctorBottomSheet,
  type DoctorItem,
} from '../components/DoctorBottomSheet';

interface DepartmentsPageProps {
  lang: Language;
}

export const DepartmentsPage: React.FC<DepartmentsPageProps> = ({ lang }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="max-w-2xl mb-10">
        <span className="text-xs font-bold uppercase tracking-wider text-[#06A79B]">
          {lang === 'en' ? '11 Specialities' : '11 विशेषज्ञ विभाग'}
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold text-[#0B2A5C] mt-1.5">
          {hospitalData.nav.departments[lang]}
        </h1>
        <p className="text-sm sm:text-base text-[#475569] mt-2">
          {hospitalData.hero.subtext[lang]}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {hospitalData.departments.map((dept) => (
          <Link
            key={dept.id}
            to={`/departments/${dept.id}`}
            className="interactive-card bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 flex items-center justify-between gap-4 shadow-xs hover:border-[#06A79B]/50 min-h-[84px]"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-[#E8F6F5] text-[#06A79B] flex items-center justify-center shrink-0">
                <DepartmentIcon name={dept.icon} className="w-6 h-6" />
              </div>
              <h2 className="font-bold text-base text-[#0B2A5C] leading-snug">
                {dept.name[lang]}
              </h2>
            </div>
            <ArrowRight
              className="w-4 h-4 text-[#06A79B] shrink-0"
              strokeWidth={1.75}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export const DepartmentDetailPage: React.FC<DepartmentsPageProps> = ({
  lang,
}) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<
    'overview' | 'treatments' | 'doctors' | 'faq'
  >('overview');
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorItem | null>(null);

  const dept = hospitalData.departments.find((d) => d.id === id);

  if (!dept) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#0B2A5C]">
          {lang === 'en' ? 'Department Not Found' : 'विभाग नहीं मिला'}
        </h1>
        <Link
          to="/departments"
          className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-2xl bg-[#06A79B] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
          <span>{hospitalData.ui.backToDepartments[lang]}</span>
        </Link>
      </div>
    );
  }

  const departmentDoctors = hospitalData.doctors.filter(
    (doc) => doc.departmentId === dept.id
  );

  const treatmentAccordionItems = dept.treatments.map((t, index) => ({
    id: `${dept.id}-tr-${index}`,
    title: t.title[lang],
    body: t.detail[lang],
  }));

  const faqAccordionItems = dept.faqs.map((f, index) => ({
    id: `${dept.id}-faq-${index}`,
    title: f.q[lang],
    body: f.a[lang],
  }));

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      {/* Back link */}
      <div>
        <Link
          to="/departments"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#06A79B] hover:text-[#0B2A5C] min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
          <span>{hospitalData.ui.backToDepartments[lang]}</span>
        </Link>
      </div>

      {/* Department Header */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#E8F6F5] text-[#06A79B] flex items-center justify-center shrink-0">
            <DepartmentIcon name={dept.icon} className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#06A79B]">
              {hospitalData.nav.departments[lang]}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0B2A5C] mt-0.5">
              {dept.name[lang]}
            </h1>
          </div>
        </div>

        <Link
          to={`/book?dept=${dept.id}`}
          className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#06A79B] hover:bg-[#058f85] text-white font-semibold text-sm px-6 py-3 rounded-2xl transition-colors shrink-0 btn-press btn-primary-arrow"
        >
          <CalendarCheck className="w-4 h-4" strokeWidth={1.75} />
          <span>{hospitalData.nav.appointment[lang]}</span>
          <ArrowRight className="w-4 h-4 arrow-icon" strokeWidth={1.75} />
        </Link>
      </div>

      {/* Tabs: Overview | Treatments | Doctors | FAQ */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
        <SlidingTabs
          tabs={[
            { id: 'overview', label: lang === 'en' ? 'Overview' : 'परिचय' },
            { id: 'treatments', label: lang === 'en' ? 'Treatments' : 'उपचार' },
            { id: 'doctors', label: hospitalData.nav.doctors[lang] },
            { id: 'faq', label: 'FAQ' },
          ]}
          activeTab={activeTab}
          onChange={(tabId) =>
            setActiveTab(
              tabId as 'overview' | 'treatments' | 'doctors' | 'faq'
            )
          }
          ariaLabel="Department information tabs"
        />

        <div className="p-6 sm:p-8">
          {/* Overview: 2-3 lines + photo placeholder */}
          {activeTab === 'overview' && (
            <div key="overview" className="route-fade space-y-6">
              <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
                {dept.overview[lang]}
              </p>
              <ImagePlaceholder
                lang={lang}
                slotLabel={dept.imageLabel[lang]}
                aspectClass="aspect-[16/9]"
                className="w-full max-w-xl"
              />
            </div>
          )}

          {/* Treatments: collapsed accordion */}
          {activeTab === 'treatments' && (
            <div key="treatments" className="route-fade">
              <Accordion
                items={treatmentAccordionItems}
                defaultOpenIndex={null}
              />
            </div>
          )}

          {/* Doctors: lists department doctors, tap opens bottom sheet */}
          {activeTab === 'doctors' && (
            <div key="doctors" className="route-fade">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {departmentDoctors.map((doc) => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => setSelectedDoctor(doc)}
                    className="interactive-card bg-slate-50/70 hover:bg-white rounded-2xl border border-slate-200/90 p-4 flex items-center gap-4 text-left transition-colors cursor-pointer"
                  >
                    <div className="w-16 h-16 shrink-0">
                      <ImagePlaceholder
                        lang={lang}
                        slotLabel={doc.imageLabel[lang]}
                        variant="compact"
                        className="w-full h-full"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-base text-[#0B2A5C] truncate">
                        {doc.name[lang]}
                      </h3>
                      <p className="text-xs text-[#475569] mt-0.5">
                        {doc.qualification[lang]}
                      </p>
                      <p className="text-xs font-semibold text-[#06A79B] mt-1">
                        {doc.opdTiming[lang]}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* FAQ: collapsed accordion */}
          {activeTab === 'faq' && (
            <div key="faq" className="route-fade">
              <Accordion items={faqAccordionItems} defaultOpenIndex={null} />
            </div>
          )}
        </div>
      </div>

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
