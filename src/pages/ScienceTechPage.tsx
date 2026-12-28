import React, { Suspense, lazy } from 'react';
import { Cloud, Cpu, Database } from 'lucide-react';
import { AcademicNetworkSection } from '../components/AcademicNetworkSection';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { VisualizationFallback } from '../components/LoadingShell';
import { PageHeroBackdrop } from '../components/PageHeroBackdrop';
import { FIELD_PHOTOS, toWebpUrl } from '../data/assets';
import { TranslationBundle } from '../i18n';
import type { Phase7Bundle } from '../i18n/phase7/types';
import { InternalLink } from '../components/InternalLink';
import { PageId } from '../types';

const ScientificWorkbench = lazy(() =>
  import('../components/ScientificWorkbench').then((m) => ({ default: m.ScientificWorkbench }))
);

interface ScienceTechPageProps {
  t: TranslationBundle;
  phase7: Phase7Bundle;
  onNavigate: (page: PageId) => void;
}

export const ScienceTechPage: React.FC<ScienceTechPageProps> = ({ t, phase7, onNavigate }) => {
  return (
    <div>
      {/* Dark Institutional Header */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#061430] py-16 text-white sm:py-24">
        <PageHeroBackdrop src={FIELD_PHOTOS.digitalTwinStanding} positionClass="object-[70%_35%] rtl:object-[30%_35%]" intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="editorial-kicker-dark">
                {t.sciencePage.kicker}
              </p>
              <h1 className="mt-2.5 font-editorial text-4xl font-medium tracking-[-0.012em] text-[#FAFAF8] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.07] [text-wrap:balance]">
                {t.sciencePage.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-300">
                {t.sciencePage.lead}
              </p>
            </div>
            <div className="lg:col-span-5">
              <figure className="overflow-hidden border border-white/15 bg-[#040D20]">
                <picture className="block w-full">
                  <source srcSet={toWebpUrl(FIELD_PHOTOS.digitalTwinResting) ?? undefined} type="image/webp" />
                  <img
                    src={FIELD_PHOTOS.digitalTwinResting}
                    alt={t.sciencePage.modelingCaption}
                    loading="eager"
                    referrerPolicy="no-referrer"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </picture>
                <figcaption className="border-t border-white/10 px-4 py-3 text-xs text-slate-300">
                  {t.sciencePage.modelingCaption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Scientific Intelligence Workbench */}
      <ErrorBoundary variant="section">
        <Suspense fallback={<VisualizationFallback variant="workbench" />}>
          <ScientificWorkbench workbench={phase7.workbench} ipNotice={phase7.ipNotice} />
        </Suspense>
      </ErrorBoundary>

      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-px border border-slate-200 bg-slate-200 lg:grid-cols-2">
            {t.sciencePage.chapters.map((chapter) => (
              <article
                key={chapter.index}
                className="bg-white p-6 sm:p-8"
              >
                <span className="font-mono-data text-xs font-semibold text-[#7B633A] tabular-nums">
                  {chapter.index}
                </span>
                <h2 className="mt-2 font-editorial text-2xl font-medium text-[#0F172A]">
                  {chapter.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {chapter.summary}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-4 text-sm text-slate-700">
                  {chapter.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-px w-2.5 shrink-0 bg-[#0A2558]" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Reference Network (No University Logos) */}
      <AcademicNetworkSection copy={phase7.academicNetwork} />

      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-editorial text-3xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-4xl [text-wrap:balance]">
              {t.sciencePage.modelingTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t.sciencePage.modelingBody}
            </p>
          </div>

          <h2 className="mt-14 font-editorial text-3xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-4xl [text-wrap:balance]">
            {t.sciencePage.architectureTitle}
          </h2>

          <div className="mt-8 grid gap-px border border-slate-200 bg-slate-200 lg:grid-cols-2">
            <div className="bg-[#FAFAF8] p-6 sm:p-8">
              <div className="flex items-center gap-3 text-[#0A2558]">
                <Database className="h-5 w-5" aria-hidden="true" />
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                {t.sciencePage.architectureOffline}
              </p>
            </div>
            <div className="bg-[#FAFAF8] p-6 sm:p-8">
              <div className="flex items-center gap-3 text-[#7B633A]">
                <Cloud className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                {t.sciencePage.architectureCloud}
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-5 text-xs leading-relaxed text-slate-600">
            {t.sciencePage.disclaimerBox}
          </div>

          <div className="mt-8">
            <InternalLink
              to="contact"
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center border border-[#0A2558] bg-[#0A2558] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#133475]"
            >
              {t.common.requestDemo}
            </InternalLink>
          </div>
        </div>
      </section>
    </div>
  );
};
