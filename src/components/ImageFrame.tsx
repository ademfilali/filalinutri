import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { toWebpUrl } from '../data/assets';

interface ImageFrameProps {
  src: string;
  webpSrc?: string | null;
  alt: string;
  caption?: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  priority?: boolean;
}

export const ImageFrame: React.FC<ImageFrameProps> = ({
  src,
  webpSrc: explicitWebpSrc,
  alt,
  caption,
  className = '',
  imgClassName = 'object-cover',
  aspectClass = 'aspect-[16/10]',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const webpSrc = explicitWebpSrc !== undefined ? explicitWebpSrc : toWebpUrl(src);

  return (
    <figure className={`group ${className}`}>
      <div
        className={`relative w-full overflow-hidden bg-slate-100 ${aspectClass}`}
      >
        {!hasError ? (
          <picture className="block h-full w-full">
            {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
            <img
              src={src}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.015] ${imgClassName}`}
            />
          </picture>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center text-slate-500">
            <ImageOff className="mb-2 h-6 w-6 text-slate-400" aria-hidden="true" />
            <span className="text-xs font-medium text-slate-600">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="border-t border-slate-200 px-4 py-3 text-xs leading-relaxed text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
