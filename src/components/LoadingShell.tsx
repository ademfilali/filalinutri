import React from 'react';

interface PageLoadingFallbackProps {
  label?: string;
}

export const PageLoadingFallback: React.FC<PageLoadingFallbackProps> = ({
  label = 'Loading content…',
}) => (
  <div
    role="status"
    aria-live="polite"
    className="flex min-h-[70vh] flex-col items-center justify-center bg-[#FAFAF8] px-4"
  >
    <div className="h-px w-28 overflow-hidden bg-slate-200" aria-hidden="true">
      <div className="h-full w-1/2 animate-pulse bg-[#C9B182]" />
    </div>
    <span className="sr-only">{label}</span>
  </div>
);

interface VisualizationFallbackProps {
  variant: 'map' | 'workbench';
  label?: string;
}

export const VisualizationFallback: React.FC<VisualizationFallbackProps> = ({
  variant,
  label = variant === 'map'
    ? 'Loading agroclimatic map…'
    : 'Loading scientific workbench…',
}) => (
  <div
    role="status"
    aria-live="polite"
    className={`flex w-full flex-col items-center justify-center border border-white/10 bg-[#061430] px-6 text-center ${
      variant === 'map' ? 'min-h-[540px] sm:min-h-[620px]' : 'min-h-[640px] sm:min-h-[720px]'
    }`}
  >
    <div className="h-px w-24 overflow-hidden bg-white/15" aria-hidden="true">
      <div className="h-full w-1/2 animate-pulse bg-[#C9B182]" />
    </div>
    <p className="mt-4 font-display text-xs font-medium tracking-[0.04em] text-slate-400">
      {label}
    </p>
  </div>
);

interface LocaleBootFallbackProps {
  dir?: 'ltr' | 'rtl';
}

export const LocaleBootFallback: React.FC<LocaleBootFallbackProps> = ({ dir = 'ltr' }) => (
  <div
    dir={dir}
    role="status"
    aria-live="polite"
    className="flex min-h-screen flex-col items-center justify-center bg-[#061430] px-4"
  >
    <div className="h-px w-28 overflow-hidden bg-white/15" aria-hidden="true">
      <div className="h-full w-1/2 animate-pulse bg-[#C9B182]" />
    </div>
    <span className="sr-only">FILALINUTRI</span>
  </div>
);
