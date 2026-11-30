import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Star,
} from 'lucide-react';
import { hospitalData } from '../data.js';
import type { Language } from '../utils/appointmentUtils';
import { ImagePlaceholder } from '../components/ImagePlaceholder';
import { DepartmentIcon } from '../components/DepartmentIcon';
import { Hero } from '../components/Hero.jsx';
import { Accordion } from '../components/AccordionAndTabs';
import {
  DoctorBottomSheet,
  type DoctorItem,
} from '../components/DoctorBottomSheet';

interface HomePageProps {
  lang: Language;
}

export const HomePage: React.FC<HomePageProps> = ({ lang }) => {
  const navigate = useNavigate();
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorItem | null>(null);
  const [reviewIndex, setReviewIndex] = useState(0);
  const doctorScrollRef = useRef<HTMLDivElement>(null);
  const reviewTouchStartX = useRef<number | null>(null);

  const totalReviews = hospitalData.reviews.length;
  const currentReview =
    hospitalData.reviews[reviewIndex] || hospitalData.reviews[0];

  const scrollDoctors = (dir: 'left' | 'right') => {
    if (!doctorScrollRef.current) return;
    const offset = dir === 'left' ? -300 : 300;
    doctorScrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const handleReviewSwipeStart = (e: React.TouchEvent) => {
    reviewTouchStartX.current = e.touches[0].clientX;
  };

  const handleReviewSwipeEnd = (e: React.TouchEvent) => {
    if (reviewTouchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - reviewTouchStartX.current;
    if (deltaX < -40) {
      setReviewIndex((prev) => (prev + 1) % totalReviews);
    } else if (deltaX > 40) {
      setReviewIndex((prev) => (prev - 1 + totalReviews) % totalReviews);
    }
    reviewTouchStartX.current = null;
  };

  const faqItems = hospitalData.faqs.map((item) => ({
    id: item.id,
    title: item.q[lang],
    body: item.a[lang],
  }));

  return (
    <div className="space-y-16 lg:space-y-24 pb-16">
      {/* SECTION 2: HERO */}
      <Hero lang={lang} />

      {/* SECTION 3: DEPARTMENTS (compact grid of 11: icon + name only) */}
      <section
        aria-labelledby="home-departments-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-up"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#06A79B]">
              {lang === 'en' ? '11 Specialities' : '11 विशेषज्ञ विभाग'}
            </span>
            <h2
              id="home-departments-heading"
              className="text-2xl sm:text-3xl font-bold text-[#0B2A5C] mt-1"
            >
              {hospitalData.nav.departments[lang]}
            </h2>
          </div>
          <Link
            to="/departments"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#06A79B] hover:text-[#0B2A5C] transition-colors min-h-[44px]"
          >
            <span>{hospitalData.ui.viewAllDepartments[lang]}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {hospitalData.departments.map((dept, index) => {
            const staggerClass = `stagger-${Math.min(index + 1, 6)}`;
            return (
              <Link
                key={dept.id}
                to={`/departments/${dept.id}`}
                className={`reveal-up ${staggerClass} interactive-card bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 flex items-center gap-3.5 shadow-xs hover:border-[#06A79B]/50 min-h-[72px]`}
              >
                <div className="w-11 h-11 rounded-xl bg-[#E8F6F5] text-[#06A79B] flex items-center justify-center shrink-0">
                  <DepartmentIcon name={dept.icon} className="w-5 h-5" />
                </div>
                <span className="font-semibold text-xs sm:text-sm text-[#0B2A5C] leading-snug">
                  {dept.name[lang]}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: ABOUT TEASER (2 lines + "Learn more" link to /about) */}
      <section
        aria-labelledby="home-about-heading"
        className="bg-[#E8F6F5]/70 py-14 lg:py-18 reveal-up"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#06A79B]">
            {hospitalData.nav.about[lang]}
          </span>
          <h2
            id="home-about-heading"
            className="text-2xl sm:text-3xl font-bold text-[#0B2A5C] mt-1.5"
          >
            {hospitalData.about.homeTeaserHeading[lang]}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed line-clamp-2 max-w-2xl mx-auto">
            {hospitalData.about.homeTeaserText[lang]}
          </p>
          <div className="mt-6">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-2xl bg-white border border-slate-200/90 text-sm font-semibold text-[#0B2A5C] hover:border-[#06A79B] hover:text-[#06A79B] shadow-xs transition-colors btn-press btn-primary-arrow"
            >
              <span>{hospitalData.ui.learnMore[lang]}</span>
              <ArrowRight className="w-4 h-4 arrow-icon" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5: DOCTORS (horizontal scroll-snap cards -> Doctor Bottom Sheet on tap) */}
      <section
        aria-labelledby="home-doctors-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-up"
      >
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#06A79B]">
              {lang === 'en' ? 'Medical Team' : 'चिकित्सा टीम'}
            </span>
            <h2
              id="home-doctors-heading"
              className="text-2xl sm:text-3xl font-bold text-[#0B2A5C] mt-1"
            >
              {hospitalData.nav.doctors[lang]}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollDoctors('left')}
              aria-label="Scroll doctors left"
              className="hidden sm:flex min-w-[44px] min-h-[44px] rounded-xl border border-slate-200 bg-white hover:bg-[#E8F6F5] text-[#0B2A5C] items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => scrollDoctors('right')}
              aria-label="Scroll doctors right"
              className="hidden sm:flex min-w-[44px] min-h-[44px] rounded-xl border border-slate-200 bg-white hover:bg-[#E8F6F5] text-[#0B2A5C] items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
            </button>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#06A79B] hover:text-[#0B2A5C] min-h-[44px] px-2"
            >
              <span>{hospitalData.ui.viewAllDoctors[lang]}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>

        <div
          ref={doctorScrollRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {hospitalData.doctors.map((doc) => {
            const dept = hospitalData.departments.find(
              (d) => d.id === doc.departmentId
            );
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => setSelectedDoctor(doc)}
                className="snap-start shrink-0 w-[240px] sm:w-[260px] bg-white rounded-2xl border border-slate-200/90 p-4 text-left shadow-xs hover:border-[#06A79B]/50 interactive-card cursor-pointer flex flex-col"
              >
                <ImagePlaceholder
                  lang={lang}
                  slotLabel={doc.imageLabel[lang]}
                  aspectClass="aspect-[4/3]"
                  className="w-full mb-3.5"
                />
                {dept && (
                  <span className="inline-block self-start text-[11px] font-semibold text-[#06A79B] bg-[#E8F6F5] px-2.5 py-1 rounded-lg mb-1.5">
                    {dept.name[lang]}
                  </span>
                )}
                <h3 className="font-bold text-base text-[#0B2A5C] leading-snug">
                  {doc.name[lang]}
                </h3>
                <p className="text-xs text-[#475569] mt-0.5">
                  {doc.qualification[lang]}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 6: REVIEWS (one card at a time, swipeable, SAMPLE badge, "View on Google" link) */}
      <section
        aria-labelledby="home-reviews-heading"
        className="bg-[#E8F6F5]/60 py-14 lg:py-18 reveal-up"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#06A79B]">
              {hospitalData.ui.sampleNotice[lang]}
            </span>
            <h2
              id="home-reviews-heading"
              className="text-2xl sm:text-3xl font-bold text-[#0B2A5C] mt-1"
            >
              {lang === 'en' ? 'Patient Reviews' : 'मरीजों के अनुभव'}
            </h2>
          </div>

          <div
            onTouchStart={handleReviewSwipeStart}
            onTouchEnd={handleReviewSwipeEnd}
            className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs"
          >
            <div key={currentReview.id} className="review-crossfade">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: currentReview.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-current"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#06A79B] bg-[#E8F6F5] px-2.5 py-1 rounded-lg">
                  {currentReview.date[lang]}
                </span>
              </div>

              <p className="text-base sm:text-lg text-[#0B2A5C] font-medium leading-relaxed">
                “{currentReview.comment[lang]}”
              </p>

              <div className="mt-5 flex items-center justify-between gap-4 pt-4 border-t border-slate-100">
                <div>
                  <p className="text-sm font-bold text-[#0B2A5C]">
                    {currentReview.patientName[lang]}
                  </p>
                  <p className="text-xs text-[#475569]">
                    {currentReview.department[lang]} •{' '}
                    {currentReview.location[lang]}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setReviewIndex(
                        (prev) => (prev - 1 + totalReviews) % totalReviews
                      )
                    }
                    aria-label="Previous review"
                    className="min-w-[44px] min-h-[44px] rounded-xl border border-slate-200 hover:bg-[#E8F6F5] text-[#0B2A5C] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setReviewIndex((prev) => (prev + 1) % totalReviews)
                    }
                    aria-label="Next review"
                    className="min-w-[44px] min-h-[44px] rounded-xl border border-slate-200 hover:bg-[#E8F6F5] text-[#0B2A5C] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <a
              href={hospitalData.contact.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-2xl bg-white border border-slate-200/90 text-sm font-semibold text-[#0B2A5C] hover:border-[#06A79B] hover:text-[#06A79B] transition-colors btn-press"
            >
              <span>{hospitalData.ui.viewOnGoogle[lang]}</span>
              <ExternalLink
                className="w-4 h-4 text-[#06A79B]"
                strokeWidth={1.75}
              />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 7: FAQ (collapsed accordion: OPD timings, Ayushman card, emergency, reports, visiting hours) */}
      <section
        aria-labelledby="home-faq-heading"
        className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 reveal-up"
      >
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#06A79B]">
            FAQ
          </span>
          <h2
            id="home-faq-heading"
            className="text-2xl sm:text-3xl font-bold text-[#0B2A5C] mt-1"
          >
            {lang === 'en' ? 'Frequently Asked Questions' : 'अक्सर पूछे जाने वाले प्रश्न'}
          </h2>
        </div>

        <Accordion items={faqItems} defaultOpenIndex={null} />
      </section>

      {/* Doctor Bottom Sheet */}
      <DoctorBottomSheet
        doctor={selectedDoctor}
        lang={lang}
        onClose={() => setSelectedDoctor(null)}
        onBookDoctor={(departmentId, doctorId) => {
          navigate(`/book?dept=${departmentId}&doc=${doctorId}`);
        }}
      />
    </div>
  );
};
