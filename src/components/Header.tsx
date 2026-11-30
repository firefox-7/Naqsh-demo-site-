import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, CalendarCheck, ArrowRight } from 'lucide-react';
import { hospitalData } from '../data.js';
import type { Language } from '../utils/appointmentUtils';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ lang, setLang }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems: { path: string; label: string }[] = [
    { path: '/', label: hospitalData.nav.home[lang] },
    { path: '/about', label: hospitalData.nav.about[lang] },
    { path: '/departments', label: hospitalData.nav.departments[lang] },
    { path: '/doctors', label: hospitalData.nav.doctors[lang] },
    { path: '/gallery', label: hospitalData.nav.gallery[lang] },
    { path: '/contact', label: hospitalData.nav.contact[lang] },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return (
      location.pathname === path || location.pathname.startsWith(`${path}/`)
    );
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/80'
          : 'bg-white border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        {/* Brand Logo (white background logo, 40px tall on mobile) */}
        <Link
          to="/"
          className="flex items-center gap-3 text-left group focus:outline-none shrink-0 min-h-[44px]"
          aria-label={hospitalData.brand.name[lang]}
        >
          <img
            src={hospitalData.brand.logoUrl}
            alt={hospitalData.brand.name[lang]}
            width={120}
            height={98}
            className="h-10 sm:h-12 w-auto object-contain rounded-lg bg-white shrink-0"
          />
          <div className="hidden sm:block">
            <span className="block font-bold text-base lg:text-lg text-[#0B2A5C] leading-tight tracking-tight">
              {hospitalData.brand.shortName[lang]}
            </span>
            <span className="block text-xs font-medium text-[#475569] leading-tight">
              {hospitalData.brand.locationTag[lang]}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Primary Navigation"
        >
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-medium transition-colors flex items-center ${
                  active
                    ? 'bg-[#E8F6F5] text-[#06A79B] font-semibold'
                    : 'text-[#475569] hover:text-[#0B2A5C] hover:bg-slate-50'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Language Toggle + Book Appointment (>=768px only) + Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher EN / हिं */}
          <div
            className="inline-flex items-center bg-[#E8F6F5] p-1 rounded-xl border border-[#06A79B]/20 min-h-[44px]"
            role="group"
            aria-label="Language Switcher"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-w-[40px] min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#06A79B] text-white'
                  : 'text-[#0B2A5C] hover:text-[#06A79B]'
              }`}
            >
              {hospitalData.nav.toggleEn}
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              aria-pressed={lang === 'hi'}
              className={`min-w-[40px] min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                lang === 'hi'
                  ? 'bg-[#06A79B] text-white'
                  : 'text-[#0B2A5C] hover:text-[#06A79B]'
              }`}
            >
              {hospitalData.nav.toggleHi}
            </button>
          </div>

          {/* Primary Action: Book Appointment (hidden below 768px as requested) */}
          <Link
            to="/book"
            className="hidden md:inline-flex min-h-[44px] items-center gap-2 bg-[#06A79B] hover:bg-[#058f85] text-white text-sm font-semibold px-4 lg:px-5 py-2.5 rounded-2xl transition-colors btn-press btn-primary-arrow"
          >
            <CalendarCheck className="w-4 h-4" strokeWidth={1.75} />
            <span>{hospitalData.nav.appointment[lang]}</span>
            <ArrowRight className="w-4 h-4 arrow-icon" strokeWidth={1.75} />
          </Link>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden min-w-[44px] min-h-[44px] p-2.5 rounded-xl text-[#0B2A5C] hover:bg-slate-100 border border-slate-200 flex items-center justify-center cursor-pointer"
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-6 space-y-1.5 shadow-lg">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`w-full min-h-[44px] flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#E8F6F5] text-[#06A79B] font-semibold'
                    : 'text-[#475569] hover:bg-slate-50'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              to="/book"
              className="w-full min-h-[48px] flex items-center justify-center gap-2 bg-[#06A79B] text-white font-semibold py-3 rounded-2xl text-sm btn-press"
            >
              <CalendarCheck className="w-4 h-4" strokeWidth={1.75} />
              <span>{hospitalData.nav.appointment[lang]}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
