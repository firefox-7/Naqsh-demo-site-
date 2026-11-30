import React from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { hospitalData } from '../data.js';
import type { Language } from '../utils/appointmentUtils';

interface ImagePlaceholderProps {
  lang: Language;
  slotLabel?: string;
  className?: string;
  aspectClass?: string;
  variant?: 'default' | 'hero' | 'compact';
}

export const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  lang,
  slotLabel,
  className = '',
  aspectClass = 'aspect-[4/3]',
  variant = 'default',
}) => {
  const mainPrompt = hospitalData.ui.addPhotoHere[lang];

  if (variant === 'hero') {
    return (
      <div
        className={`relative w-full h-full bg-[#E8F6F5] flex flex-col items-center justify-center select-none overflow-hidden rounded-2xl ${className}`}
        role="img"
        aria-label={slotLabel || mainPrompt}
      >
        <div className="relative z-10 flex flex-col items-center justify-center p-6 text-[#475569]">
          <ImageIcon className="w-7 h-7 mb-2 text-[#06A79B]" strokeWidth={1.5} />
          <span className="text-xs font-semibold tracking-wide text-[#0B2A5C]">
            {mainPrompt}
          </span>
          {slotLabel && (
            <span className="text-xs text-[#475569] mt-1 text-center max-w-xs">
              {slotLabel}
            </span>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div
        className={`bg-slate-100 border border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-1 p-2 text-center overflow-hidden text-[#475569] select-none ${className}`}
        role="img"
        aria-label={slotLabel || mainPrompt}
      >
        <ImageIcon className="w-4 h-4 text-[#06A79B] shrink-0" strokeWidth={1.5} />
        <span className="text-[11px] leading-tight font-medium text-[#0B2A5C]">
          {slotLabel || mainPrompt}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${aspectClass} bg-slate-100 border border-slate-200/90 rounded-2xl flex flex-col items-center justify-center p-6 text-center select-none transition-colors ${className}`}
      role="img"
      aria-label={slotLabel ? `${mainPrompt} - ${slotLabel}` : mainPrompt}
    >
      <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center mb-2">
        <ImageIcon className="w-5 h-5 text-[#06A79B]" strokeWidth={1.5} />
      </div>
      <p className="text-xs font-semibold text-[#0B2A5C]">{mainPrompt}</p>
      {slotLabel && (
        <p className="text-xs text-[#475569] mt-1 max-w-[220px] leading-snug">
          {slotLabel}
        </p>
      )}
    </div>
  );
};
