import React from 'react';
import { SpeciesId } from '../types';

interface SpeciesIconProps {
  species: SpeciesId;
  className?: string;
}

export const SpeciesIcon: React.FC<SpeciesIconProps> = ({ species, className = 'h-7 w-7' }) => {
  const stroke = 'currentColor';
  switch (species) {
    case 'cattle':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M6 12C4.5 9.5 5 6.5 7 5.5M26 12C27.5 9.5 27 6.5 25 5.5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M9 10.5C11 9.2 21 9.2 23 10.5L24.5 18.5C24.5 22.5 20.8 25.5 16 25.5C11.2 25.5 7.5 22.5 7.5 18.5L9 10.5Z" stroke={stroke} strokeWidth="1.6" />
          <circle cx="12.5" cy="15.5" r="1" fill={stroke} />
          <circle cx="19.5" cy="15.5" r="1" fill={stroke} />
          <path d="M13 21.5H19" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'sheep':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M9 14C6 13.5 4.5 16 5.5 18.5C6 19.8 7.5 20 8.5 19.5M23 14C26 13.5 27.5 16 26.5 18.5C26 19.8 24.5 20 23.5 19.5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M10.5 11.5C12.5 8.5 19.5 8.5 21.5 11.5L23 18.5C23 22.5 19.8 25 16 25C12.2 25 9 22.5 9 18.5L10.5 11.5Z" stroke={stroke} strokeWidth="1.6" />
          <circle cx="13" cy="16" r="1" fill={stroke} />
          <circle cx="19" cy="16" r="1" fill={stroke} />
        </svg>
      );
    case 'goats':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M12 10L9 4.5M20 10L23 4.5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M10.5 11.5H21.5L20 21.5L16 25.5L12 21.5L10.5 11.5Z" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M16 25.5V28" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="13.5" cy="16" r="1" fill={stroke} />
          <circle cx="18.5" cy="16" r="1" fill={stroke} />
        </svg>
      );
    case 'equines':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M9 26L11.5 13L15 6L19 8.5L24.5 15.5L22.5 18.5L18 17.5L17 26" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="18" cy="12" r="1" fill={stroke} />
        </svg>
      );
    case 'camels':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M5 24V16C5 13.5 7 12 9 13C11 14 12.5 10.5 15.5 10.5C18.5 10.5 19.5 15.5 22 15.5C24 15.5 24.5 10.5 26 9.5L28 10.5L27 12.5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 24V19M19 24V19" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'rabbits':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M12.5 13.5C11 8 11.5 5 13 5C14.5 5 15 8.5 15 13" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M19.5 13.5C21 8 20.5 5 19 5C17.5 5 17 8.5 17 13" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="16" cy="19.5" rx="6.5" ry="5.5" stroke={stroke} strokeWidth="1.6" />
          <circle cx="13.5" cy="18.5" r="1" fill={stroke} />
          <circle cx="18.5" cy="18.5" r="1" fill={stroke} />
        </svg>
      );
    case 'poultry':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M8 19C8 14.5 11.5 11.5 16 11.5C19.5 11.5 22.5 14 23 17.5L26.5 16.5L23.5 19.5C22.5 22.5 19.5 24.5 16 24.5C11.5 24.5 8 22 8 19Z" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M14 11.5C14 9 15.5 7.5 17 8.5C18 7.5 19.5 8.5 19.5 10.5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="19.5" cy="15.5" r="1" fill={stroke} />
        </svg>
      );
  }
};
