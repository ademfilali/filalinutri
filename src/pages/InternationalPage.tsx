import React, { Suspense, lazy } from 'react';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { ImageFrame } from '../components/ImageFrame';
import { VisualizationFallback } from '../components/LoadingShell';
import { PageHeroBackdrop } from '../components/PageHeroBackdrop';
import { FIELD_PHOTOS } from '../data/assets';
import { TranslationBundle } from '../i18n';
import type { Phase5Bundle } from '../i18n/phase5';
import { InternalLink } from '../components/InternalLink';
import { PageId } from '../types';

const WorldOutlookMap = lazy(() =>
  import('../components/WorldOutlookMap').then((m) => ({ default: m.WorldOutlookMap }))
);

interface InternationalPageProps {
  t: TranslationBundle;
  phase5: Phase5Bundle;
  onNavigate: (page: PageId) => void;
}

export const InternationalPage: React.FC<InternationalPageProps> = ({ t, phase5, onNavigate }) => {
  return (
    <div>
      {/* Dark Institutional Header */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#061430] py-16 text-white sm:py-24">
        <PageHeroBackdrop src={FIELD_PHOTOS.aerialPlantation} positionClass="object-center" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="editorial-kicker-dark">
              {t.internationalPage.kicker}
            </p>
            <h1 className="mt-2.5 font-editorial text-4xl font-medium tracking-[-0.012em] text-[#FAFAF8] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.07] [text-wrap:balance]">
              {t.internationalPage.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              {t.internationalPage.lead}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-800 bg-[#061430] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ErrorBoundary variant="section">
            <Suspense fallback={<VisualizationFallback variant="map" />}>
              <WorldOutlookMap
                regions={t.home.internationalSection.regions}
                note={t.home.internationalSection.note}
                mapCopy={t.home.internationalSection.agroclimaticMap}
                atlasCopy={phase5.atlas}
              />
            </Suspense>
          </ErrorBoundary>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[#FAFAF8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">
            {t.internationalPage.corridors.map((cor, idx) => (
              <article key={cor.region} className="flex flex-col justify-between bg-white p-6 sm:p-7">
                <div>
                  <span className="font-mono-data text-[11px] text-[#7B633A] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-1.5 font-editorial text-2xl font-medium text-[#0A2558]">
                    {cor.region}
                  </h2>
                  <p className="mt-3 text-xs font-medium leading-relaxed text-slate-500">
                    {cor.climateContext}
                  </p>
                </div>
                <p className="mt-4 border-t border-slate-200 pt-3 text-sm leading-relaxed text-slate-700">
                  {cor.strategicNeed}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid border border-slate-200 bg-[#FAFAF8] lg:grid-cols-12">
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <h2 className="font-editorial text-3xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-4xl [text-wrap:balance]">
                  {t.internationalPage.positioningTitle}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {t.internationalPage.positioningBody}
                </p>
                <p className="mt-6 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-600">
                  {t.internationalPage.integrityStatement}
                </p>
              </div>
              <div className="mt-8">
                <InternalLink
                  to="contact"
                  onNavigate={onNavigate}
                  className="inline-flex min-h-[44px] items-center border border-[#0A2558] bg-[#0A2558] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#133475]"
                >
                  {t.common.contactUs}
                </InternalLink>
              </div>
            </div>

            <div className="lg:col-span-6 border-t border-slate-200 lg:border-t-0 lg:border-s">
              <ImageFrame
                src={FIELD_PHOTOS.forageRidgeLandscape}
                alt={t.cropsPage.ridgeCaption}
                caption={t.cropsPage.ridgeCaption}
                aspectClass="aspect-[16/10] lg:h-full"
                className="h-full"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
