import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import {
  Phone,
  PhoneCall,
  MapPin,
  Clock,
  CalendarCheck,
  ArrowRight,
} from 'lucide-react';
import { hospitalData } from '../data.js';
import type { Language } from '../utils/appointmentUtils';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  return (
    <footer className="bg-[#F8FAFC] border-t border-slate-200/90 text-[#475569]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Column 1: Logo + tagline */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-3 mb-4 focus:outline-none"
            >
              <img
                src={hospitalData.brand.logoUrl}
                alt={hospitalData.brand.name[lang]}
                width={120}
                height={98}
                loading="lazy"
                className="h-12 w-auto object-contain rounded-xl bg-white p-1 border border-slate-200/80"
              />
              <div>
                <span className="block font-bold text-base text-[#0B2A5C] leading-tight">
                  {hospitalData.brand.shortName[lang]}
                </span>
                <span className="block text-xs text-[#06A79B] font-semibold">
                  {hospitalData.brand.locationTag[lang]}
                </span>
              </div>
            </Link>
            <p className="text-sm text-[#475569] leading-relaxed max-w-sm">
              {hospitalData.hero.subtext[lang]}
            </p>
          </div>

          {/* Column 2: 4 Quick Links (About, Departments, Doctors, Contact) */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B2A5C] mb-4">
              {lang === 'en' ? 'Quick Links' : 'त्वरित लिंक'}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { path: '/about', label: hospitalData.nav.about[lang] },
                {
                  path: '/departments',
                  label: hospitalData.nav.departments[lang],
                },
                { path: '/doctors', label: hospitalData.nav.doctors[lang] },
                { path: '/contact', label: hospitalData.nav.contact[lang] },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex items-center min-h-[36px] text-[#475569] hover:text-[#06A79B] font-medium transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Address (tap opens Maps), Phone, OPD Timings */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B2A5C] mb-4">
              {hospitalData.nav.contact[lang]}
            </h3>
            <ul className="space-y-3 text-sm text-[#475569]">
              <li>
                <a
                  href={hospitalData.contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 hover:text-[#06A79B] transition-colors"
                >
                  <MapPin
                    className="w-4 h-4 text-[#06A79B] shrink-0 mt-1"
                    strokeWidth={1.75}
                  />
                  <span>{hospitalData.contact.address[lang]}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${hospitalData.contact.phoneRaw}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#06A79B] font-medium transition-colors"
                >
                  <Phone
                    className="w-4 h-4 text-[#06A79B] shrink-0"
                    strokeWidth={1.75}
                  />
                  <span>{hospitalData.contact.phoneDisplay}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="w-4 h-4 text-[#06A79B] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <span>{hospitalData.contact.opdTiming[lang]}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#475569]">
          <p>
            © {new Date().getFullYear()} {hospitalData.brand.name[lang]}
          </p>
          <p>{hospitalData.brand.locationTag[lang]}</p>
        </div>
      </div>
    </footer>
  );
};

interface MobileBottomBarProps {
  lang: Language;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ lang }) => {
  const location = useLocation();

  // Keep the dock pinned to the visible screen bottom even when mobile browser toolbars resize visualViewport
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;

    const syncVisualViewportBottom = () => {
      const layoutH = window.innerHeight || document.documentElement.clientHeight;
      const visibleBottom = vv.height + vv.offsetTop;
      const occludedBottom = Math.max(0, Math.round(layoutH - visibleBottom));
      document.documentElement.style.setProperty(
        '--vv-bottom-offset',
        `${occludedBottom}px`
      );
    };

    syncVisualViewportBottom();
    vv.addEventListener('resize', syncVisualViewportBottom);
    vv.addEventListener('scroll', syncVisualViewportBottom);
    window.addEventListener('resize', syncVisualViewportBottom);

    return () => {
      vv.removeEventListener('resize', syncVisualViewportBottom);
      vv.removeEventListener('scroll', syncVisualViewportBottom);
      window.removeEventListener('resize', syncVisualViewportBottom);
    };
  }, []);

  // Hide sticky bottom bar only on /book where the booking step Continue bar is at the bottom
  if (location.pathname === '/book' || location.pathname.startsWith('/book/')) {
    return null;
  }

  const dockContent = (
    <nav
      aria-label="Fixed Bottom Actions"
      className="screen-bottom-dock"
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 'var(--vv-bottom-offset, 0px)',
        width: '100%',
        zIndex: 9999,
      }}
    >
      <div className="screen-bottom-dock-inner bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-[0_-6px_24px_rgba(11,42,92,0.12)] pb-safe">
        <div className="max-w-3xl mx-auto flex items-center justify-center gap-2.5 sm:gap-4 px-3 sm:px-6 py-2.5">
          {/* Book Appointment Button */}
          <Link
            to="/book"
            className="flex-1 min-h-[48px] sm:min-h-[52px] px-3 sm:px-6 rounded-2xl bg-[#06A79B] hover:bg-[#058f85] text-white font-semibold text-xs sm:text-base flex items-center justify-center gap-1.5 sm:gap-2.5 shadow-[0_2px_8px_rgba(6,167,155,0.22)] transition-colors btn-press btn-primary-arrow whitespace-nowrap"
          >
            <CalendarCheck
              className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
              strokeWidth={1.75}
            />
            <span>{hospitalData.hero.bookCta[lang]}</span>
            <ArrowRight
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 arrow-icon"
              strokeWidth={1.75}
            />
          </Link>

          {/* Emergency Call Button */}
          <a
            href={`tel:${hospitalData.contact.emergencyRaw}`}
            aria-label={hospitalData.hero.emergencyCta[lang]}
            className="flex-1 min-h-[48px] sm:min-h-[52px] px-3 sm:px-6 rounded-2xl border-2 border-[#DC2626] bg-white hover:bg-red-50/80 text-[#DC2626] font-semibold text-xs sm:text-base flex items-center justify-center gap-1.5 sm:gap-2.5 transition-colors emergency-pulse-btn btn-press whitespace-nowrap"
          >
            <PhoneCall
              className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
              strokeWidth={1.75}
            />
            <span>{hospitalData.hero.emergencyCta[lang]}</span>
          </a>
        </div>
      </div>
    </nav>
  );

  if (typeof document !== 'undefined' && document.body) {
    return createPortal(dockContent, document.body);
  }

  return dockContent;
};
