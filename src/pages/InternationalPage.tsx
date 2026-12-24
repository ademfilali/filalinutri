import React from 'react';
import { ImageFrame } from '../components/ImageFrame';
import { WorldOutlookMap } from '../components/WorldOutlookMap';
import { FIELD_PHOTOS } from '../data/assets';
import { TranslationBundle } from '../i18n';
import type { Phase5Bundle } from '../i18n/phase5';
import { PageId } from '../types';

interface InternationalPageProps {
  t: TranslationBundle;
  phase5: Phase5Bundle;
  onNavigate: (page: PageId) => void;
}

export const InternationalPage: React.FC<InternationalPageProps> = ({ t, phase5, onNavigate }) => {
  return (
    <div>
      <section className="border-b border-slate-200 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-data text-xs tracking-wider text-[#9A6B2F] uppercase">
              {t.internationalPage.kicker}
            </p>
            <h1 className="mt-2 font-editorial text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
              {t.internationalPage.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              {t.internationalPage.lead}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-800 bg-[#061430] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <WorldOutlookMap
            regions={t.home.internationalSection.regions}
            note={t.home.internationalSection.note}
            mapCopy={t.home.internationalSection.agroclimaticMap}
            atlasCopy={phase5.atlas}
          />
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[#FAFAF8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.internationalPage.corridors.map((cor) => (
              <article key={cor.region} className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-xl font-bold text-[#0A2558]">
                  {cor.region}
                </h2>
                <p className="mt-3 text-xs font-medium leading-relaxed text-slate-500">
                  {cor.climateContext}
                </p>
                <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-relaxed text-slate-700">
                  {cor.strategicNeed}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h2 className="font-editorial text-3xl font-semibold text-[#0F172A] sm:text-4xl">
                {t.internationalPage.positioningTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {t.internationalPage.positioningBody}
              </p>
              <p className="mt-5 rounded-lg border border-slate-200 bg-[#FAFAF8] p-4 text-xs leading-relaxed text-slate-600">
                {t.internationalPage.integrityStatement}
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[44px] items-center rounded-md bg-[#0A2558] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#133475]"
                >
                  {t.common.contactUs}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageFrame
                src={FIELD_PHOTOS.aerialPlantation}
                alt={t.internationalPage.landscapeCaption}
                caption={t.internationalPage.landscapeCaption}
                aspectClass="aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
