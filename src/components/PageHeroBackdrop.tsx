import React from 'react';
import { toWebpUrl } from '../data/assets';

interface PageHeroBackdropProps {
  src: string;
  positionClass?: string;
  /** Controls photo visibility behind layered #061430 navy scrim */
  intensity?: 'cinematic' | 'subtle';
}

/**
 * Reusable atmospheric photographic backdrop for institutional dark navy page headers.
 * Decorative only (aria-hidden): headings and copy remain crisp over directional navy gradients.
 */
export const PageHeroBackdrop: React.FC<PageHeroBackdropProps> = ({
  src,
  positionClass = 'object-center',
  intensity = 'cinematic',
}) => {
  const webp = toWebpUrl(src);
  const photoOpacity = intensity === 'subtle' ? 'opacity-25' : 'opacity-42';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <picture className="block h-full w-full">
        {webp && <source srcSet={webp} type="image/webp" />}
        <img
          src={src}
          alt=""
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className={`h-full w-full object-cover ${positionClass} ${photoOpacity} scale-[1.01]`}
        />
      </picture>

      {/* Directional navy vignette — preserves crisp text legibility in LTR and RTL */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#061430]/95 via-[#061430]/78 to-[#061430]/42 rtl:bg-gradient-to-l" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#040D20]/65 via-transparent to-[#061430]/95" />
    </div>
  );
};
