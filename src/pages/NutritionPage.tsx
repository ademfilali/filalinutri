import React, { useState } from 'react';
import { ImageFrame } from '../components/ImageFrame';
import { FIELD_PHOTOS } from '../data/assets';
import { TranslationBundle } from '../i18n';
import { PageId } from '../types';

interface NutritionPageProps {
  t: TranslationBundle;
  onNavigate: (page: PageId) => void;
}

export const NutritionPage: React.FC<NutritionPageProps> = ({ t, onNavigate }) => {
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
      <section className="border-b border-slate-200 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-data text-xs tracking-wider text-[#9A6B2F] uppercase">
              {t.nutritionPage.kicker}
            </p>
            <h1 className="mt-2 font-editorial text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
              {t.nutritionPage.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              {t.nutritionPage.lead}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Scientific Framework Explorer */}
      <section className="border-b border-slate-200 bg-[#FAFAF8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-3xl font-semibold text-[#0F172A] sm:text-4xl">
              {t.nutritionPage.explorerTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {t.nutritionPage.explorerSubtitle}
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Controls Column */}
            <div className="lg:col-span-5 space-y-6 rounded-xl border border-slate-200 bg-white p-6">
              <div>
                <p className="font-mono-data text-xs font-semibold text-slate-500 uppercase">
                  {t.nutritionPage.selectFramework}
                </p>
                <div className="mt-2.5 grid gap-2">
                  {t.nutritionPage.frameworks.map((fw) => (
                    <button
                      key={fw.id}
                      type="button"
                      onClick={() => setSelectedFrameworkId(fw.id)}
                      className={`rounded-lg border p-3.5 text-start transition-colors ${
                        fw.id === selectedFrameworkId
                          ? 'border-[#0A2558] bg-[#0A2558] text-white'
                          : 'border-slate-200 bg-[#FAFAF8] text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span className="block font-display text-sm font-semibold">{fw.label}</span>
                      <span
                        className={`mt-0.5 block text-xs ${
                          fw.id === selectedFrameworkId ? 'text-slate-200' : 'text-slate-500'
                        }`}
                      >
                        {fw.origin}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono-data text-xs font-semibold text-slate-500 uppercase">
                  {t.nutritionPage.selectCategory}
                </p>
                <div className="mt-2.5 grid gap-2">
                  {t.nutritionPage.categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategoryId(cat.id)}
                      className={`rounded-lg border px-4 py-3 text-start text-sm font-medium transition-colors ${
                        cat.id === selectedCategoryId
                          ? 'border-[#9A6B2F] bg-[#9A6B2F]/10 font-semibold text-[#0F172A]'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Scientific Output Matrix */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <div>
                <div className="border-b border-slate-200 pb-4">
                  <span className="font-mono-data text-xs text-[#9A6B2F] uppercase">
                    {activeFramework.origin}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#0F172A]">
                    {activeCategory.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {activeFramework.description}
                  </p>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 bg-[#FAFAF8] p-4">
                    <span className="block font-mono-data text-[11px] text-slate-500 uppercase">
                      {activeFramework.intakeUnit}
                    </span>
                    <span className="mt-1.5 block font-mono-data text-base font-semibold text-[#0A2558]">
                      {activeCategory.dmRange}
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-[#FAFAF8] p-4">
                    <span className="block font-mono-data text-[11px] text-slate-500 uppercase">
                      {t.nutritionPage.forageInclusionLabel}
                    </span>
                    <span className="mt-1.5 block font-mono-data text-base font-semibold text-[#0A2558]">
                      {activeCategory.forageRatio}
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-[#FAFAF8] p-4 sm:col-span-2">
                    <span className="block font-mono-data text-[11px] text-slate-500 uppercase">
                      {activeFramework.energyUnit}
                    </span>
                    <span className="mt-1.5 block font-mono-data text-sm font-semibold text-[#0F172A]">
                      {activeCategory.energyLabel}
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-[#FAFAF8] p-4 sm:col-span-2">
                    <span className="block font-mono-data text-[11px] text-slate-500 uppercase">
                      {activeFramework.proteinUnit}
                    </span>
                    <span className="mt-1.5 block font-mono-data text-sm font-semibold text-[#0F172A]">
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
            <h2 className="font-editorial text-3xl font-semibold text-[#0F172A] sm:text-4xl">
              {t.nutritionPage.feedAnalysisTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t.nutritionPage.feedAnalysisBody}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <ImageFrame
              src={FIELD_PHOTOS.silageMacro}
              alt={t.nutritionPage.silageCaption}
              caption={t.nutritionPage.silageCaption}
              aspectClass="aspect-[4/3]"
            />
            <ImageFrame
              src={FIELD_PHOTOS.cottonseedFeed}
              alt={t.nutritionPage.cottonseedCaption}
              caption={t.nutritionPage.cottonseedCaption}
              aspectClass="aspect-[4/3]"
            />
            <ImageFrame
              src={FIELD_PHOTOS.heroBarnAlley}
              alt={t.nutritionPage.feedingCaption}
              caption={t.nutritionPage.feedingCaption}
              aspectClass="aspect-[4/3]"
            />
          </div>

          <div className="mt-10">
            <button
              type="button"
              onClick={() => onNavigate('science-technology')}
              className="inline-flex min-h-[44px] items-center rounded-md bg-[#0A2558] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#133475]"
            >
              {t.nav.science}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
