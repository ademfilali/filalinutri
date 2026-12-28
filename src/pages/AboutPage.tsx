import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ImageFrame } from '../components/ImageFrame';
import { PageHeroBackdrop } from '../components/PageHeroBackdrop';
import { FIELD_PHOTOS } from '../data/assets';
import { TranslationBundle } from '../i18n';
import { InternalLink } from '../components/InternalLink';
import { PageId } from '../types';

interface AboutPageProps {
  t: TranslationBundle;
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ t, onNavigate }) => {
  return (
    <div>
      {/* Dark Institutional Header */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#061430] py-16 text-white sm:py-24">
        <PageHeroBackdrop src={FIELD_PHOTOS.mechanizedBaling} positionClass="object-center" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="editorial-kicker-dark">
              {t.aboutPage.kicker}
            </p>
            <h1 className="mt-2.5 font-editorial text-4xl font-medium tracking-[-0.012em] text-[#FAFAF8] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.07] [text-wrap:balance]">
              {t.aboutPage.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              {t.aboutPage.lead}
            </p>
          </div>
        </div>
      </section>

      {/* Narrative + Non-Portrait Agronomy Field Plate */}
      <section className="border-b border-slate-200 bg-[#FAFAF8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-10">
              {t.aboutPage.sections.map((sec, idx) => (
                <div key={sec.heading} className="border-t border-slate-200 pt-6 first:border-t-0 first:pt-0">
                  <span className="font-mono-data text-[11px] text-[#7B633A] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-1 font-editorial text-2xl font-medium text-[#0F172A] sm:text-3xl [text-wrap:balance]">
                    {sec.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600">
                    {sec.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5">
              <div className="border border-slate-200 bg-white">
                <ImageFrame
                  src={FIELD_PHOTOS.northAfricanPlains}
                  alt={t.cropsPage.plainsCaption}
                  caption={t.cropsPage.plainsCaption}
                  aspectClass="aspect-[4/3]"
                  imgClassName="object-cover object-center"
                />
              </div>
              <div className="mt-px border border-slate-200 bg-white">
                <ImageFrame
                  src={FIELD_PHOTOS.dairyBarnCorridor}
                  alt={t.livestockPage.housingCaption}
                  caption={t.livestockPage.housingCaption}
                  aspectClass="aspect-[16/10]"
                  imgClassName="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Pillars — Sharp Hairline Grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {t.aboutPage.pillars.map((pillar) => (
              <div key={pillar.number} className="bg-[#FAFAF8] p-6">
                <span className="font-mono-data text-xs font-semibold text-[#7B633A] tabular-nums">
                  {pillar.number}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0F172A]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4 border-t border-slate-200 pt-8">
            <InternalLink
              to="platform"
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#0A2558] bg-[#0A2558] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#133475]"
            >
              <span>{t.common.explorePlatform}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </InternalLink>
            <InternalLink
              to="founder"
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0A2558] hover:text-[#0A2558]"
            >
              {t.nav.founder}
            </InternalLink>
          </div>
        </div>
      </section>
    </div>
  );
};
