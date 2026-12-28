import React, { useState } from 'react';
import { ImageFrame } from '../components/ImageFrame';
import { PageHeroBackdrop } from '../components/PageHeroBackdrop';
import { BEEF_MEDIA, FIELD_PHOTOS } from '../data/assets';
import { TranslationBundle } from '../i18n';
import type { Phase7Bundle } from '../i18n/phase7/types';
import { InternalLink } from '../components/InternalLink';
import { PageId } from '../types';

interface NutritionPageProps {
  t: TranslationBundle;
  phase7: Phase7Bundle;
  onNavigate: (page: PageId) => void;
}

export const NutritionPage: React.FC<NutritionPageProps> = ({ t, phase7, onNavigate }) => {
  const [selectedFrameworkId, setSelectedFrameworkId] = useState<'inrae' | 'net_energy'>('inrae');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    t.nutritionPage.categories[0].id
  );

  const activeFramework =
    t.nutritionPage.frameworks.find((f) => f.id === selectedFrameworkId) ??
    t.nutritionPage.frameworks[0];
  const activeCategory =
    t.nutritionPage.categories.find((c) => c.id === selectedCategoryId) ??
    t.nutritionPage.categories[0];

  return (
    <div>
      {/* Dark Institutional Header */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#061430] py-16 text-white sm:py-24">
        <PageHeroBackdrop src={FIELD_PHOTOS.dairyForageFeeding} positionClass="object-center" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="editorial-kicker-dark">
              {t.nutritionPage.kicker}
            </p>
            <h1 className="mt-2.5 font-editorial text-4xl font-medium tracking-[-0.012em] text-[#FAFAF8] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.07] [text-wrap:balance]">
              {t.nutritionPage.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              {t.nutritionPage.lead}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Scientific Framework Explorer */}
      <section className="border-b border-slate-200 bg-[#FAFAF8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-3xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-4xl [text-wrap:balance]">
              {t.nutritionPage.explorerTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {t.nutritionPage.explorerSubtitle}
            </p>
          </div>

          <div className="mt-8 grid gap-px border border-slate-200 bg-slate-200 lg:grid-cols-12">
            {/* Controls Column */}
            <div className="lg:col-span-5 space-y-6 bg-white p-6 sm:p-7">
              <div>
                <p className="font-display text-[11px] font-medium tracking-[0.04em] text-slate-600 rtl:tracking-normal">
                  {t.nutritionPage.selectFramework}
                </p>
                <div className="mt-3 grid gap-px border border-slate-200 bg-slate-200">
                  {t.nutritionPage.frameworks.map((fw) => (
                    <button
                      key={fw.id}
                      type="button"
                      onClick={() => setSelectedFrameworkId(fw.id)}
                      className={`p-4 text-start transition-colors ${
                        fw.id === selectedFrameworkId
                          ? 'bg-[#061430] text-white'
                          : 'bg-[#FAFAF8] text-slate-700 hover:bg-white'
                      }`}
                    >
                      <span className="block font-display text-sm font-semibold">{fw.label}</span>
                      <span
                        className={`mt-0.5 block text-xs ${
                          fw.id === selectedFrameworkId ? 'text-[#C9B182]' : 'text-slate-500'
                        }`}
                      >
                        {fw.origin}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-display text-[11px] font-medium tracking-[0.04em] text-slate-600 rtl:tracking-normal">
                  {t.nutritionPage.selectCategory}
                </p>
                <div className="mt-3 grid gap-px border border-slate-200 bg-slate-200">
                  {t.nutritionPage.categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategoryId(cat.id)}
                      className={`px-4 py-3 text-start text-sm font-medium transition-colors ${
                        cat.id === selectedCategoryId
                          ? 'bg-[#0A2558] font-semibold text-white'
                          : 'bg-white text-slate-700 hover:bg-[#FAFAF8]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Scientific Output Matrix */}
            <div className="lg:col-span-7 flex flex-col justify-between bg-white p-6 sm:p-8">
              <div>
                <div className="border-b border-slate-200 pb-4">
                  <span className="font-display text-[11px] font-medium tracking-[0.04em] text-[#7B633A] rtl:tracking-normal">
                    {activeFramework.origin}
                  </span>
                  <h3 className="mt-1.5 font-editorial text-2xl font-medium text-[#0F172A] sm:text-3xl">
                    {activeCategory.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {activeFramework.description}
                  </p>
                </div>

                <p className="mt-4 border border-[#7B633A]/35 bg-[#FAFAF8] px-3.5 py-2.5 text-[11px] font-medium leading-relaxed text-[#0F172A]">
                  {phase7.nutritionNotice}
                </p>

                <div className="mt-6 grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2">
                  <div className="bg-[#FAFAF8] p-4 sm:p-5">
                    <span className="block font-display text-[11px] font-medium tracking-[0.03em] text-slate-500 rtl:tracking-normal">
                      {activeFramework.intakeUnit}
                    </span>
                    <span className="mt-1.5 block font-mono-data text-base font-semibold text-[#0A2558] tabular-nums">
                      {activeCategory.dmRange}
                    </span>
                  </div>
                  <div className="bg-[#FAFAF8] p-4 sm:p-5">
                    <span className="block font-display text-[11px] font-medium tracking-[0.03em] text-slate-500 rtl:tracking-normal">
                      {t.nutritionPage.forageInclusionLabel}
                    </span>
                    <span className="mt-1.5 block font-mono-data text-base font-semibold text-[#0A2558] tabular-nums">
                      {activeCategory.forageRatio}
                    </span>
                  </div>
                  <div className="bg-[#FAFAF8] p-4 sm:p-5 sm:col-span-2">
                    <span className="block font-display text-[11px] font-medium tracking-[0.03em] text-slate-500 rtl:tracking-normal">
                      {activeFramework.energyUnit}
                    </span>
                    <span className="mt-1.5 block font-mono-data text-sm font-semibold text-[#0F172A] tabular-nums">
                      {activeCategory.energyLabel}
                    </span>
                  </div>
                  <div className="bg-[#FAFAF8] p-4 sm:p-5 sm:col-span-2">
                    <span className="block font-display text-[11px] font-medium tracking-[0.03em] text-slate-500 rtl:tracking-normal">
                      {activeFramework.proteinUnit}
                    </span>
                    <span className="mt-1.5 block font-mono-data text-sm font-semibold text-[#0F172A] tabular-nums">
                      {activeCategory.proteinLabel}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-700">
                  {activeCategory.fiberNote}
                </p>
              </div>

              <p className="mt-6 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500">
                {t.common.scientificDisclaimer}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Physical Feed Analysis Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-editorial text-3xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-4xl [text-wrap:balance]">
              {t.nutritionPage.feedAnalysisTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t.nutritionPage.feedAnalysisBody}
            </p>
          </div>

          <div className="mt-10 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-3">
            <div className="bg-[#FAFAF8]">
              <ImageFrame
                src={FIELD_PHOTOS.silageMacro}
                alt={t.nutritionPage.silageCaption}
                caption={t.nutritionPage.silageCaption}
                aspectClass="aspect-[4/3]"
              />
            </div>
            <div className="bg-[#FAFAF8]">
              <ImageFrame
                src={FIELD_PHOTOS.cottonseedFeed}
                alt={t.nutritionPage.cottonseedCaption}
                caption={t.nutritionPage.cottonseedCaption}
                aspectClass="aspect-[4/3]"
              />
            </div>
            <div className="bg-[#FAFAF8]">
              <ImageFrame
                src={BEEF_MEDIA.wide.png}
                webpSrc={BEEF_MEDIA.wide.webp}
                alt={t.nutritionPage.feedingCaption}
                caption={t.nutritionPage.feedingCaption}
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>

          <div className="mt-10">
            <InternalLink
              to="science-technology"
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center border border-[#0A2558] bg-[#0A2558] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#133475]"
            >
              {t.nav.science}
            </InternalLink>
          </div>
        </div>
      </section>
    </div>
  );
};
