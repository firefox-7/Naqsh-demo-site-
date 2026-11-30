import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CalendarCheck, PhoneCall, ArrowRight } from 'lucide-react';
import { hospitalData } from '../data.js';
import { PHOTO_FOCUS, LIGHT_ORIGIN, WINDOW_GLOWS } from '../config.js';
import { DepartmentIcon } from './DepartmentIcon';
import { useHeroScene } from '../hero/useHeroScene.js';

const GLOW_DURATIONS = ['3.2s', '4.1s', '3.7s', '4.6s', '5.0s'];
const GLOW_DELAYS = ['0s', '-1.1s', '-2.3s', '-0.7s', '-1.8s'];

export const Hero = ({ lang = 'en' }) => {
  const location = useLocation();
  const {
    heroRef,
    skyCanvasRef,
    photoStageRef,
    photoCoordRef,
    imgRef,
    bloomRef,
    mistWrapRef,
    mistCanvasRef,
    fallbackMistRef,
    handlePhotoTap,
  } = useHeroScene();

  const isDebugGlows =
    typeof window !== 'undefined' &&
    (new URLSearchParams(location.search).get('debug') === '1' ||
      new URLSearchParams(window.location.search).get('debug') === '1');

  return (
    <section
      aria-label="Naqsh Multi-Speciality Hospital Hero Banner"
      className="relative w-full bg-[#F4FBFB]"
    >
      {/* .hero: position relative, isolation isolate, overflow hidden */}
      <div ref={heroRef} className="hero">
        {/* 1. SKY (static): 40px-wide offscreen canvas stretched to cover the hero (bilinear upscale = free blur) */}
        <canvas
          ref={skyCanvasRef}
          aria-hidden="true"
          className="hero-sky-canvas"
        />

        {/* Soft scrim behind the headline: linear-gradient(#F4FBFB, transparent), 120px tall */}
        <div aria-hidden="true" className="hero-top-scrim" />

        {/* 5. UI (z-index 2): Headline & Buttons */}
        <div className="hero-ui-container">
          <div className="hero-ui-column">
            <h1 className="hero-headline">
              {/* Line 1: "Complete & Compassionate" (22px mobile one line, clamp(28px, 4vw, 48px) desktop) */}
              <span className="hero-stagger-1 hero-line-1">
                {hospitalData.hero.line1[lang]}
              </span>

              {/* Line 2: "Healthcare" (44px mobile, clamp(44px, 7vw, 88px) desktop, teal #06A79B) */}
              <span className="hero-stagger-2 hero-line-2">
                {hospitalData.hero.line2[lang]}
              </span>

              {/* Line 3: "Under One Roof" (20px real Italic 500, navy #0B2A5C, font-synthesis none; Hindi non-italic) + teal swoosh */}
              <span className="hero-stagger-3 hero-line-3-wrap">
                <span
                  className={
                    lang === 'hi' ? 'hero-line-3-hi' : 'hero-line-3-en'
                  }
                >
                  {hospitalData.hero.line3[lang]}
                </span>
                <svg
                  width="120"
                  height="10"
                  viewBox="0 0 120 10"
                  fill="none"
                  aria-hidden="true"
                  className="mt-1 overflow-visible"
                >
                  <path
                    d="M1.5 8C38 2 82 2 118.5 7.5"
                    pathLength={1}
                    stroke="#06A79B"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="hero-swoosh-path"
                  />
                </svg>
              </span>
            </h1>

            {/* Subtext: desktop only (>= 821px) */}
            <p className="hero-stagger-4 hero-subtext">
              {hospitalData.hero.subtext[lang]}
            </p>

            {/* Buttons row: 16px side padding on mobile, 12px below headline */}
            <div id="hero-cta-row" className="hero-stagger-5 hero-buttons-row">
              <Link
                to="/book"
                className="hero-btn-book btn-press btn-primary-arrow"
              >
                <CalendarCheck
                  className="w-4 h-4 shrink-0"
                  strokeWidth={1.75}
                />
                <span>{hospitalData.hero.bookCta[lang]}</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 arrow-icon"
                  strokeWidth={1.75}
                />
              </Link>

              {/* Mobile (<= 820px): 52x52 red-outline Emergency icon button */}
              <a
                href={`tel:${hospitalData.contact.emergencyRaw}`}
                aria-label="Emergency Call"
                className="hero-btn-emergency-mobile emergency-pulse-btn btn-press"
              >
                <PhoneCall className="w-5 h-5 shrink-0" strokeWidth={1.75} />
              </a>

              {/* Desktop (>= 821px): Full Emergency Call button */}
              <a
                href={`tel:${hospitalData.contact.emergencyRaw}`}
                className="hero-btn-emergency-desktop emergency-pulse-btn btn-press"
              >
                <PhoneCall className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>{hospitalData.hero.emergencyCta[lang]}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2, 3, 4. PHOTO WRAPPER + LIGHT + MIST */}
        <div
          ref={photoStageRef}
          onClick={handlePhotoTap}
          className="hero-photo-wrapper"
        >
          {/* Inner layer transformed by --par and --intro */}
          <div className="hero-photo-motion-layer">
            {/* Exact image aspect-ratio coordinate box (1485 x 1536) positioned at PHOTO_FOCUS */}
            <div ref={photoCoordRef} className="hero-photo-coord">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/assets/aistudio/naqsh-building-hero-900w.webp 900w, /assets/aistudio/naqsh-building-hero-1600w.webp 1600w"
                  sizes="(max-width: 820px) 100vw, 60vw"
                />
                <img
                  ref={imgRef}
                  src="/assets/aistudio/naqsh-building-hero.webp"
                  srcSet="/assets/aistudio/naqsh-building-hero-900w.webp 900w, /assets/aistudio/naqsh-building-hero-1600w.webp 1600w"
                  sizes="(max-width: 820px) 100vw, 60vw"
                  alt={hospitalData.hero.photoAlt[lang]}
                  width={1485}
                  height={1536}
                  decoding="async"
                  fetchPriority="high"
                  loading="eager"
                  style={{ objectPosition: PHOTO_FOCUS }}
                  className="hero-sharp-img"
                />
              </picture>

              {/* 3c) WINDOW GLOWS: soft warm radial blobs (#FFB45A at 55% alpha) over lit windows & entrance */}
              <div
                aria-hidden="true"
                className="hero-window-glows-layer"
              >
                {WINDOW_GLOWS.map((glow, idx) => (
                  <div
                    key={idx}
                    style={{
                      left: `${glow.x}%`,
                      top: `${glow.y}%`,
                      width: `${glow.w}%`,
                      height: `${glow.h}%`,
                      animationDuration:
                        GLOW_DURATIONS[idx % GLOW_DURATIONS.length],
                      animationDelay: GLOW_DELAYS[idx % GLOW_DELAYS.length],
                    }}
                    className={`hero-window-glow ${
                      isDebugGlows ? 'hero-window-glow-debug' : ''
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* 3a & 3b) LIGHT OVERLAY: Bloom + Sheen (above photo, below mist, pointer-events none, aria-hidden) */}
            <div aria-hidden="true" className="hero-light-layer">
              {/* 3a) BLOOM: soft warm radial-gradient at LIGHT_ORIGIN */}
              <div
                ref={bloomRef}
                style={{
                  background: `radial-gradient(circle at ${LIGHT_ORIGIN}, rgba(255,240,205,0.7) 0%, rgba(255,240,205,0) 60%)`,
                }}
                className="hero-bloom"
              />

              {/* 3b) SHEEN: diagonal strip (105deg, 55% wide, skewX(-12deg), -120% to 220% in 1600ms every 9s) */}
              <div className="hero-sheen" />
            </div>
          </div>

          {/* 4. MIST: <canvas> over the lower 55% of the photo wrapper (bottom aligned), pointer-events none */}
          <div
            ref={mistWrapRef}
            aria-hidden="true"
            className="hero-mist-wrap"
          >
            <canvas ref={mistCanvasRef} className="hero-mist-canvas" />

            {/* Fallback (no WebGL2, context lost, or too slow): two large gradient divs drifting horizontally */}
            <div ref={fallbackMistRef} className="hero-mist-fallback">
              <div className="hero-mist-fallback-band hero-mist-fallback-band-1" />
              <div className="hero-mist-fallback-band hero-mist-fallback-band-2" />
            </div>
          </div>
        </div>
      </div>

      {/* 4-FEATURE CARD (unchanged structure, sits seamlessly below the mist) */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 min-[821px]:pt-0 min-[821px]:-mt-9">
        <div className="hero-stagger-card bg-white rounded-2xl border border-slate-200/80 shadow-[0_10px_30px_-12px_rgba(11,42,92,0.10)] p-3.5 md:p-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-4 lg:gap-0 lg:divide-x lg:divide-slate-200/80">
            {hospitalData.hero.features.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-2.5 md:gap-3 lg:px-6 first:lg:pl-2 last:lg:pr-2"
              >
                <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-[#E8F6F5] text-[#06A79B] flex items-center justify-center shrink-0">
                  <DepartmentIcon
                    name={item.icon}
                    className="w-4 h-4 md:w-5 md:h-5"
                  />
                </div>
                <span className="font-semibold text-[12px] md:text-sm lg:text-base text-[#0B2A5C] leading-snug">
                  {item.title[lang]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
