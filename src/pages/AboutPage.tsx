import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CalendarCheck, ArrowRight } from 'lucide-react';
import { hospitalData } from '../data.js';
import type { Language } from '../utils/appointmentUtils';
import { ImagePlaceholder } from '../components/ImagePlaceholder';
import { SlidingTabs } from '../components/AccordionAndTabs';

interface AboutPageProps {
  lang: Language;
}

export const AboutPage: React.FC<AboutPageProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<'story' | 'mission' | 'facilities'>(
    'story'
  );

  const tabs = [
    { id: 'story', label: hospitalData.about.tabs.story[lang] },
    { id: 'mission', label: hospitalData.about.tabs.missionVision[lang] },
    { id: 'facilities', label: hospitalData.about.tabs.facilities[lang] },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-[#06A79B]">
          {hospitalData.nav.about[lang]}
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold text-[#0B2A5C] mt-1.5">
          {hospitalData.about.pageTitle[lang]}
        </h1>
        <p className="text-sm sm:text-base text-[#475569] mt-2">
          {hospitalData.about.pageSubtitle[lang]}
        </p>
      </div>

      {/* Main Layout: Photo Placeholder + Tabs Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5">
          <ImagePlaceholder
            lang={lang}
            slotLabel={hospitalData.about.imagePlaceholderTitle[lang]}
            aspectClass="aspect-[4/3]"
            className="w-full"
          />
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
          <SlidingTabs
            tabs={tabs}
            activeTab={activeTab}
            onChange={(id) =>
              setActiveTab(id as 'story' | 'mission' | 'facilities')
            }
            ariaLabel="About Naqsh Hospital sections"
          />

          <div className="p-6 sm:p-8 min-h-[240px]">
            {activeTab === 'story' && (
              <div key="story" className="route-fade space-y-4">
                <h2 className="text-lg sm:text-xl font-bold text-[#0B2A5C]">
                  {hospitalData.about.tabs.story[lang]}
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {hospitalData.about.storyText1[lang]}
                </p>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {hospitalData.about.storyText2[lang]}
                </p>
              </div>
            )}

            {activeTab === 'mission' && (
              <div key="mission" className="route-fade space-y-5">
                <div className="p-4 sm:p-5 rounded-2xl bg-[#E8F6F5]/60 border border-[#06A79B]/20">
                  <h2 className="text-base sm:text-lg font-bold text-[#0B2A5C]">
                    {lang === 'en' ? 'Our Mission' : 'हमारा मिशन'}
                  </h2>
                  <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">
                    {hospitalData.about.mission[lang]}
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <h2 className="text-base sm:text-lg font-bold text-[#0B2A5C]">
                    {lang === 'en' ? 'Our Vision' : 'हमारा विज़न'}
                  </h2>
                  <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">
                    {hospitalData.about.vision[lang]}
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'facilities' && (
              <div key="facilities" className="route-fade">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {hospitalData.about.facilitiesList[lang].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#E8F6F5]/50 text-sm font-medium text-[#0B2A5C]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#06A79B] shrink-0 mt-0.5"
                        strokeWidth={1.75}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Single Primary CTA */}
      <div className="text-center pt-2">
        <Link
          to="/book"
          className="inline-flex items-center gap-2 min-h-[48px] bg-[#06A79B] hover:bg-[#058f85] text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-2xl transition-colors btn-press btn-primary-arrow"
        >
          <CalendarCheck className="w-4 h-4" strokeWidth={1.75} />
          <span>{hospitalData.nav.appointment[lang]}</span>
          <ArrowRight className="w-4 h-4 arrow-icon" strokeWidth={1.75} />
        </Link>
      </div>
    </div>
  );
};
