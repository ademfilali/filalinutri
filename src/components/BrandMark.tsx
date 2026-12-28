import React from 'react';
import { BRAND_ASSETS } from '../data/assets';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export const BrandMark: React.FC<BrandMarkProps> = ({ variant = 'light', size = 'md' }) => {
  const isDarkSurface = variant === 'dark';
  const markSrc = isDarkSurface ? BRAND_ASSETS.filaliMarkDark : BRAND_ASSETS.filaliMarkLight;

  return (
    <span
      dir="ltr"
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none"
    >
      <img
        src={markSrc}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className={`w-auto shrink-0 object-contain transition-opacity duration-200 ${
          size === 'sm' ? 'h-[26px]' : 'h-[30px]'
        }`}
      />
      <span
        className={`font-display font-semibold tracking-[0.12em] uppercase ${
          size === 'sm' ? 'text-[13px]' : 'text-[14px]'
        } ${isDarkSurface ? 'text-[#FAFAF8]' : 'text-[#0A2558]'}`}
      >
        FILALINUTRI
      </span>
    </span>
  );
};
