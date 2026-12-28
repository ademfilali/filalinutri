import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ImageFrame } from '../components/ImageFrame';
import { PageHeroBackdrop } from '../components/PageHeroBackdrop';
import { FIELD_PHOTOS } from '../data/assets';
import { TranslationBundle } from '../i18n';
import { InternalLink } from '../components/InternalLink';
import { PageId } from '../types';

interface CropsForagePageProps {
  t: TranslationBundle;
  onNavigate: (page: PageId) => void;
}

type CropFilter = 'all' | 'energy' | 'protein' | 'forage';

export const CropsForagePage: React.FC<CropsForagePageProps> = ({ t, onNavigate }) => {
  const [filter, setFilter] = useState<CropFilter>('all');

  const filteredResources =
    filter === 'all'
      ? t.cropsPage.resources
      : t.cropsPage.resources.filter((res) => res.category === filter);

  const filterKeys: CropFilter[] = ['all', 'energy', 'protein', 'forage'];

  return (
    <div>
      {/* Dark Institutional Header */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#061430] py-16 text-white sm:py-24">
        <PageHeroBackdrop src={FIELD_PHOTOS.tractorTillage} positionClass="object-center" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="editorial-kicker-dark">
              {t.cropsPage.kicker}
            </p>
            <h1 className="mt-2.5 font-editorial text-4xl font-medium tracking-[-0.012em] text-[#FAFAF8] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.07] [text-wrap:balance]">
              {t.cropsPage.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              {t.cropsPage.lead}
            </p>
          </div>
        </div>
      </section>

      {/* Crop & Forage Inventory with Functional Category Filter */}
      <section className="border-b border-slate-200 bg-[#FAFAF8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h2 className="font-editorial text-3xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-4xl [text-wrap:balance]">
                {t.cropsPage.bridgeTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {t.cropsPage.bridgeBody}
              </p>
            </div>

            <div
              className="flex flex-wrap gap-px border border-slate-200 bg-slate-200 shrink-0 w-fit max-w-full"
              role="group"
              aria-label={t.cropsPage.bridgeTitle}
            >
              {filterKeys.map((key) => {
                const active = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(key)}
                    className={`min-h-[40px] px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#061430] text-white'
                        : 'bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {t.cropsPage.filterLabels[key]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">
            {filteredResources.map((res) => (
              <article
                key={res.name}
                className="flex flex-col justify-between bg-white p-6"
              >
                <div>
                  <p className="font-display text-[11px] font-medium tracking-[0.03em] text-[#7B633A] rtl:tracking-normal">
                    {t.cropsPage.categoryTags[res.category]}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
                    <h3 className="font-editorial text-xl font-medium text-[#0A2558]">
                      {res.name}
                    </h3>
                    <span className="font-mono-data text-[11px] italic text-slate-500">
                      {res.botanical}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    {res.useCase}
                  </p>
                </div>
                <p className="mt-5 border-t border-slate-200 bg-[#FAFAF8] p-3 text-xs leading-relaxed text-slate-600">
                  {res.nutritionalRole}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Protein–Energy Synchronization & Calcium / Potassium Correction */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-editorial text-3xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-4xl [text-wrap:balance]">
              {t.cropsPage.balanceTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t.cropsPage.balanceSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-px border border-slate-200 bg-slate-200 lg:grid-cols-2">
            <article className="bg-[#FAFAF8] p-6 sm:p-8">
              <h3 className="font-editorial text-2xl font-medium text-[#0A2558]">
                {t.cropsPage.proteinEnergyCard.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {t.cropsPage.proteinEnergyCard.summary}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5 text-sm text-slate-700">
                {t.cropsPage.proteinEnergyCard.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-2.5 h-px w-3 shrink-0 bg-[#0A2558]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="bg-[#FAFAF8] p-6 sm:p-8">
              <h3 className="font-editorial text-2xl font-medium text-[#0A2558]">
                {t.cropsPage.mineralCorrectionCard.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {t.cropsPage.mineralCorrectionCard.summary}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5 text-sm text-slate-700">
                {t.cropsPage.mineralCorrectionCard.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-2.5 h-px w-3 shrink-0 bg-[#7B633A]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Large-Scale Cereal & Forage Parcel Gallery */}
      <section className="bg-[#FAFAF8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-editorial text-3xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-4xl [text-wrap:balance]">
              {t.cropsPage.galleryTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t.cropsPage.gallerySubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white">
              <ImageFrame
                src={FIELD_PHOTOS.northAfricanPlains}
                alt={t.cropsPage.plainsCaption}
                caption={t.cropsPage.plainsCaption}
                aspectClass="aspect-[4/3]"
              />
            </div>
            <div className="bg-white">
              <ImageFrame
                src={FIELD_PHOTOS.forageRidgeLandscape}
                alt={t.cropsPage.ridgeCaption}
                caption={t.cropsPage.ridgeCaption}
                aspectClass="aspect-[4/3]"
              />
            </div>
            <div className="bg-white">
              <ImageFrame
                src={FIELD_PHOTOS.rapeseedField}
                alt={t.cropsPage.rapeseedCaption}
                caption={t.cropsPage.rapeseedCaption}
                aspectClass="aspect-[4/3]"
              />
            </div>
            <div className="bg-white">
              <ImageFrame
                src={FIELD_PHOTOS.silageMacro}
                alt={t.nutritionPage.silageCaption}
                caption={t.nutritionPage.silageCaption}
                aspectClass="aspect-[4/3]"
              />
            </div>
            <div className="bg-white">
              <ImageFrame
                src={FIELD_PHOTOS.mechanizedBaling}
                alt={t.cropsPage.harvestCaption}
                caption={t.cropsPage.harvestCaption}
                aspectClass="aspect-[4/3]"
              />
            </div>
            <div className="bg-white">
              <ImageFrame
                src={FIELD_PHOTOS.silvopastoralMeadow}
                alt={t.cropsPage.pastoralCaption}
                caption={t.cropsPage.pastoralCaption}
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <InternalLink
              to="nutrition"
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#0A2558] bg-[#0A2558] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#133475]"
            >
              <span>{t.nav.nutrition}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </InternalLink>
            <InternalLink
              to="contact"
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0A2558] hover:text-[#0A2558]"
            >
              {t.common.requestDemo}
            </InternalLink>
          </div>
        </div>
      </section>
    </div>
  );
};
