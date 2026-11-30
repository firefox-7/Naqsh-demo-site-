import React, { useState, useEffect } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  PhoneCall,
} from 'lucide-react';
import { hospitalData } from '../data.js';
import type { Language } from '../utils/appointmentUtils';
import { ImagePlaceholder } from '../components/ImagePlaceholder';

interface PageProps {
  lang: Language;
}

export const GalleryPage: React.FC<PageProps> = ({ lang }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const items = hospitalData.gallery;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight')
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      if (e.key === 'ArrowLeft')
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, items.length]);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
      <div className="max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-wider text-[#06A79B]">
          {hospitalData.nav.gallery[lang]}
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold text-[#0B2A5C] mt-1.5">
          {lang === 'en' ? 'Hospital Gallery' : 'अस्पताल गैलरी'}
        </h1>
        <p className="text-sm sm:text-base text-[#475569] mt-1">
          {lang === 'en'
            ? 'Replace these placeholders with photos of your building, reception, ICU, modular OT, and private rooms.'
            : 'यहाँ अपने अस्पताल भवन, रिसेप्शन, आईसीयू, मॉड्यूलर ओटी और कमरों की वास्तविक तस्वीरें जोड़ें।'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="interactive-card bg-white rounded-2xl border border-slate-200/90 p-4 text-left shadow-xs hover:border-[#06A79B]/50 cursor-pointer flex flex-col"
          >
            <ImagePlaceholder
              lang={lang}
              slotLabel={item.title[lang]}
              aspectClass="aspect-[4/3]"
              className="w-full mb-3"
            />
            <span className="text-[11px] font-semibold text-[#06A79B] bg-[#E8F6F5] px-2.5 py-1 rounded-lg self-start">
              {item.categoryLabel[lang]}
            </span>
            <h2 className="text-base font-bold text-[#0B2A5C] mt-2">
              {item.title[lang]}
            </h2>
            <p className="text-xs text-[#475569] mt-1">{item.desc[lang]}</p>
          </button>
        ))}
      </div>

      {/* Simple Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0B2A5C]/60 backdrop-blur-xs flex items-center justify-center p-4 bottom-sheet-backdrop"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title[lang]}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden p-5 sm:p-6 space-y-4 bottom-sheet-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[#06A79B]">
                  {activeItem.categoryLabel[lang]}
                </span>
                <h3 className="text-lg font-bold text-[#0B2A5C]">
                  {activeItem.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={lang === 'en' ? 'Close' : 'बंद करें'}
                className="min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0B2A5C] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>

            <ImagePlaceholder
              lang={lang}
              slotLabel={activeItem.title[lang]}
              aspectClass="aspect-[16/10]"
              className="w-full"
            />

            <p className="text-xs sm:text-sm text-[#475569]">
              {activeItem.desc[lang]}
            </p>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + items.length) % items.length
                  )
                }
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-[#0B2A5C] hover:bg-[#E8F6F5] flex items-center gap-1.5 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
                <span>{lang === 'en' ? 'Previous' : 'पिछला'}</span>
              </button>

              <span className="text-xs font-medium text-[#475569]">
                {lightboxIndex + 1} / {items.length}
              </span>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % items.length)
                }
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-[#0B2A5C] hover:bg-[#E8F6F5] flex items-center gap-1.5 cursor-pointer"
              >
                <span>{lang === 'en' ? 'Next' : 'अगला'}</span>
                <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const ContactPage: React.FC<PageProps> = ({ lang }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
      <div className="max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-wider text-[#06A79B]">
          {hospitalData.nav.contact[lang]}
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold text-[#0B2A5C] mt-1.5">
          {hospitalData.brand.name[lang]}
        </h1>
        <p className="text-sm sm:text-base text-[#475569] mt-1">
          {hospitalData.contact.address[lang]}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Contact Cards */}
        <div className="lg:col-span-5 space-y-4">
          {/* Address + Directions Button */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#E8F6F5] text-[#06A79B] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#0B2A5C]">
                  {lang === 'en' ? 'Hospital Address' : 'अस्पताल का पता'}
                </h2>
                <p className="text-sm text-[#475569] mt-1 leading-relaxed">
                  {hospitalData.contact.address[lang]}
                </p>
              </div>
            </div>

            <a
              href={hospitalData.contact.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] bg-[#06A79B] hover:bg-[#058f85] text-white font-semibold text-sm rounded-2xl px-5 py-3 flex items-center justify-center gap-2 transition-colors btn-press"
            >
              <span>{hospitalData.ui.getDirections[lang]}</span>
              <ExternalLink className="w-4 h-4" strokeWidth={1.75} />
            </a>
          </div>

          {/* Tap-to-Call & Emergency Call */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#E8F6F5] text-[#06A79B] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#0B2A5C]">
                  {lang === 'en' ? 'Phone & Reception' : 'फ़ोन और रिसेप्शन'}
                </h2>
                <a
                  href={`tel:${hospitalData.contact.phoneRaw}`}
                  className="inline-block text-base font-bold text-[#06A79B] hover:underline mt-1"
                >
                  {hospitalData.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <a
              href={`tel:${hospitalData.contact.emergencyRaw}`}
              className="w-full min-h-[48px] bg-white hover:bg-red-50/70 text-[#DC2626] border border-[#DC2626] font-semibold text-sm rounded-2xl px-5 py-3 flex items-center justify-center gap-2 transition-colors btn-press"
            >
              <PhoneCall className="w-4 h-4" strokeWidth={1.75} />
              <span>
                {hospitalData.ui.callEmergencyBtn[lang]} (
                {hospitalData.contact.emergencyDisplay})
              </span>
            </a>
          </div>

          {/* OPD Timings */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#E8F6F5] text-[#06A79B] flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0B2A5C]">
                {lang === 'en' ? 'OPD & Emergency Hours' : 'ओपीडी एवं इमरजेंसी समय'}
              </h2>
              <p className="text-sm text-[#475569] mt-1">
                {hospitalData.contact.opdTiming[lang]}
              </p>
              <p className="text-xs font-semibold text-[#06A79B] mt-1">
                {hospitalData.contact.emergencyTiming[lang]}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Lazy-loaded Google Maps iframe */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-3 shadow-xs overflow-hidden">
          <iframe
            title="Naqsh Multi-Speciality Hospital Location Map"
            src={hospitalData.contact.googleMapsEmbedUrl}
            width="100%"
            height="420"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-[340px] sm:h-[420px] rounded-xl border-0"
          />
        </div>
      </div>
    </div>
  );
};
