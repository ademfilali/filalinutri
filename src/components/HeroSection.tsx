import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { HERO_MEDIA } from '../data/assets';
import { TranslationBundle } from '../i18n';
import { PageId } from '../types';
import { InternalLink } from './InternalLink';

interface HeroSectionProps {
  t: TranslationBundle;
  onNavigate: (page: PageId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ t, onNavigate }) => {
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mediaReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mediaDesktop = window.matchMedia('(min-width: 768px)');
    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const el = parallaxRef.current;
      if (!el) return;
      if (mediaReduced.matches || !mediaDesktop.matches) {
        el.style.transform = '';
        return;
      }
      const clampedY = Math.min(Math.max(window.scrollY, 0), 960);
      el.style.transform = `translate3d(0, ${(clampedY * 0.14).toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    mediaReduced.addEventListener('change', updateParallax);
    mediaDesktop.addEventListener('change', updateParallax);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mediaReduced.removeEventListener('change', updateParallax);
      mediaDesktop.removeEventListener('change', updateParallax);
    };
  }, []);

  const handleScrollToApproach = () => {
    const target = document.getElementById('approach');
    if (!target) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section
      aria-label={t.home.hero.headline}
      className="relative isolate flex min-h-[88svh] w-full flex-col justify-end overflow-hidden bg-[#061430] text-white sm:min-h-[92svh] lg:min-h-[94svh] lg:max-h-[960px]"
    >
      {/* Full-bleed cinematic aerial visual with subtle compositor parallax */}
      <div
        ref={parallaxRef}
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden will-change-transform"
        aria-hidden="true"
      >
        <picture className="block h-full w-full">
          <source
            media="(max-width: 767px)"
            srcSet={HERO_MEDIA.mobileWebp}
            type="image/webp"
            width={614}
            height={768}
          />
          <source
            srcSet={HERO_MEDIA.desktopWebp}
            type="image/webp"
            width={1376}
            height={768}
          />
          <img
            src={HERO_MEDIA.fallbackJpg}
            alt={t.home.hero.captionPhoto}
            width={1376}
            height={768}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="hero-kenburns h-full w-full object-cover object-[58%_48%]"
          />
        </picture>
      </div>

      {/* Measured contrast scrims preserving golden-hour ridge while guaranteeing WCAG AA text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-[#061430]/75 via-[#061430]/28 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#061430]/88 via-[#061430]/48 to-[#061430]/10 rtl:bg-gradient-to-l"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#061430]/92 via-[#061430]/35 to-transparent"
      />

      {/* Editorial Foreground */}
      <div className="mx-auto flex w-full max-w-7xl flex-col px-4 pb-8 pt-28 sm:px-6 sm:pb-10 sm:pt-32 lg:px-8 lg:pb-12">
        <div className="max-w-3xl">
          <p className="hero-reveal hero-reveal-1 editorial-kicker-dark sm:text-[13px]">
            {t.home.hero.kicker}
          </p>

          <h1 className="hero-reveal hero-reveal-2 mt-4 font-editorial text-[clamp(2.45rem,5.4vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.018em] text-[#FAFAF8] [text-wrap:balance] rtl:leading-[1.16] rtl:tracking-normal">
            {t.home.hero.headline.includes('赋能现代农业') ? (
              <>
                {t.home.hero.headline.split('赋能现代农业')[0]}
                <span className="inline-block whitespace-nowrap">赋能现代农业</span>
                {t.home.hero.headline.split('赋能现代农业')[1]}
              </>
            ) : (
              t.home.hero.headline
            )}
          </h1>

          <p className="hero-reveal hero-reveal-3 mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:mt-6 sm:text-lg">
            {t.home.hero.supporting}
          </p>

          <div className="hero-reveal hero-reveal-4 mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center">
            <InternalLink
              to="platform"
              onNavigate={onNavigate}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-md bg-white px-6 py-3 text-sm font-semibold text-[#0A2558] transition-colors duration-200 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto whitespace-nowrap shrink-0"
            >
              <span>{t.home.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </InternalLink>

            <InternalLink
              to="about"
              onNavigate={onNavigate}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md border border-white/40 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur-[2px] transition-colors duration-200 hover:border-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto whitespace-nowrap shrink-0"
            >
              {t.home.hero.secondaryCta}
            </InternalLink>
          </div>
        </div>

        {/* Minimal low-horizon baseline metadata & scroll cue */}
        <div className="hero-reveal hero-reveal-5 mt-12 flex flex-col gap-3 border-t border-white/15 pt-4 sm:mt-14 sm:flex-row sm:items-center sm:justify-between lg:mt-16">
          <p className="font-display text-xs font-normal tracking-[0.02em] text-slate-300/95 rtl:tracking-normal">
            {t.home.hero.pillarsLine.split(' · ').map((segment, index, arr) => (
              <React.Fragment key={segment}>
                <span className="whitespace-nowrap">{segment}</span>
                {index < arr.length - 1 && (
                  <span className="mx-2 text-white/40" aria-hidden="true">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </p>

          <button
            type="button"
            onClick={handleScrollToApproach}
            className="inline-flex w-fit items-center gap-2 text-xs font-medium text-slate-200 transition-colors duration-200 hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white whitespace-nowrap shrink-0"
          >
            <span>{t.home.hero.scrollHint}</span>
            <ArrowDown className="hero-scroll-cue h-3.5 w-3.5 text-[#C9B182]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
