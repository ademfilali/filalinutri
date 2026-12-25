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
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <img
        src={markSrc}
        alt="FILALINUTRI logo"
        referrerPolicy="no-referrer"
        className={`w-auto shrink-0 object-contain transition-opacity duration-200 ${
          size === 'sm' ? 'h-7' : 'h-8'
        } ${
          isDarkSurface
            ? 'drop-shadow-[0_1px_10px_rgba(56,189,248,0.22)]'
            : ''
        }`}
      />
      <span
        className={`font-display font-bold tracking-[0.14em] uppercase ${
          size === 'sm' ? 'text-sm' : 'text-[15px]'
        } ${isDarkSurface ? 'text-white' : 'text-[#0A2558]'}`}
      >
        FILALINUTRI
      </span>
    </span>
  );
};
