import React from 'react';
import { Cloud, Cpu, Database } from 'lucide-react';
import { FIELD_PHOTOS, toWebpUrl } from '../data/assets';
import { TranslationBundle } from '../i18n';
import { PageId } from '../types';

interface ScienceTechPageProps {
  t: TranslationBundle;
  onNavigate: (page: PageId) => void;
}

export const ScienceTechPage: React.FC<ScienceTechPageProps> = ({ t, onNavigate }) => {
  return (
    <div>
      <section className="border-b border-slate-200 bg-[#061430] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono-data text-xs tracking-[0.14em] text-[#D4A359] uppercase">
                {t.sciencePage.kicker}
              </p>
              <h1 className="mt-2 font-editorial text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {t.sciencePage.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-300">
                {t.sciencePage.lead}
              </p>
            </div>
            <div className="lg:col-span-5">
              <figure className="overflow-hidden rounded-xl border border-slate-700/80 bg-[#030914]">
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
                <figcaption className="border-t border-slate-800 px-4 py-3 text-xs text-slate-300">
                  {t.sciencePage.modelingCaption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[#FAFAF8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {t.sciencePage.chapters.map((chapter) => (
              <article
                key={chapter.index}
                className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
              >
                <span className="font-mono-data text-xs font-semibold text-[#9A6B2F]">
                  {chapter.index}.
                </span>
                <h2 className="mt-2 font-display text-xl font-bold text-[#0F172A]">
                  {chapter.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {chapter.summary}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm text-slate-700">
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

      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-editorial text-3xl font-semibold text-[#0F172A] sm:text-4xl">
              {t.sciencePage.modelingTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t.sciencePage.modelingBody}
            </p>
          </div>

          <h2 className="mt-14 font-editorial text-3xl font-semibold text-[#0F172A] sm:text-4xl">
            {t.sciencePage.architectureTitle}
          </h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-[#FAFAF8] p-6 sm:p-8">
              <div className="flex items-center gap-3 text-[#0A2558]">
                <Database className="h-5 w-5" aria-hidden="true" />
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                {t.sciencePage.architectureOffline}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#FAFAF8] p-6 sm:p-8">
              <div className="flex items-center gap-3 text-[#9A6B2F]">
                <Cloud className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                {t.sciencePage.architectureCloud}
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-5 text-xs leading-relaxed text-slate-600">
            {t.sciencePage.disclaimerBox}
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] items-center rounded-md bg-[#0A2558] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#133475]"
            >
              {t.common.requestDemo}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
