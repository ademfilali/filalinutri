import React from 'react';
import { BRAND_ASSETS } from '../data/assets';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export const BrandMark: React.FC<BrandMarkProps> = ({ variant = 'light', size = 'md' }) => {
  const isDarkSurface = variant === 'dark';
  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none">
      <span
        className={`inline-flex items-center justify-center rounded-md overflow-hidden shrink-0 ${
          isDarkSurface ? 'bg-white p-1' : 'bg-transparent'
        } ${size === 'sm' ? 'h-8 w-10' : 'h-9 w-11'}`}
      >
        <img
          src={BRAND_ASSETS.afLogo}
          alt="AF — Adem Filali monogram"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain"
        />
      </span>
      <span
        className={`font-display font-bold tracking-[0.12em] uppercase ${
          size === 'sm' ? 'text-sm' : 'text-base'
        } ${isDarkSurface ? 'text-white' : 'text-[#0A2558]'}`}
      >
        FILALINUTRI
      </span>
    </span>
  );
};
