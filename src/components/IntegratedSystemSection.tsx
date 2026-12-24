import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FIELD_PHOTOS, toWebpUrl } from '../data/assets';
import type { Phase5Bundle, RegionalScenarioId } from '../i18n/phase5';
import type { PageId } from '../types';

interface IntegratedSystemSectionProps {
  copy: Phase5Bundle['integratedSystem'];
  onNavigate: (page: PageId) => void;
}

const SCENARIO_PHOTO_MAP: Record<RegionalScenarioId, string> = {
  maghreb: FIELD_PHOTOS.northAfricanPlains,
  subsaharan: FIELD_PHOTOS.mechanizedBaling,
  mena_gcc: FIELD_PHOTOS.silageMacro,
  europe: FIELD_PHOTOS.forageRidgeLandscape,
  north_america: FIELD_PHOTOS.tractorTillage,
  china: FIELD_PHOTOS.cottonseedFeed,
};

export const IntegratedSystemSection: React.FC<IntegratedSystemSectionProps> = ({
  copy,
  onNavigate,
}) => {
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [activeScenarioId, setActiveScenarioId] = useState<RegionalScenarioId>('maghreb');

  const activeStage = copy.stages[activeStageIdx] ?? copy.stages[0];
  const activeScenario =
    copy.scenarios.find((s) => s.id === activeScenarioId) ?? copy.scenarios[0];
  const scenarioPhoto = SCENARIO_PHOTO_MAP[activeScenario.id];

  return (
    <section className="border-b border-slate-200 bg-[#FAFAF8] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono-data text-xs tracking-[0.12em] text-[#9A6B2F] uppercase rtl:tracking-normal">
              {copy.kicker}
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1] [text-wrap:balance]">
              {copy.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {copy.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('crops-forage')}
            className="inline-flex min-h-[42px] items-center gap-2 border border-[#0A2558] px-4 py-2 text-sm font-semibold text-[#0A2558] transition-colors hover:bg-[#0A2558] hover:text-white whitespace-nowrap shrink-0"
          >
            <span>{copy.cta}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive 7-Stage Agricultural Intelligence Chain */}
        <div className="mt-10">
          <p className="font-mono-data text-[11px] tracking-[0.12em] text-slate-500 uppercase rtl:tracking-normal">
            {copy.chainHeading}
          </p>

          <div
            role="tablist"
            aria-label={copy.chainTablistLabel}
            className="mt-3 grid grid-cols-1 gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-7"
          >
            {copy.stages.map((stage, idx) => {
              const isActive = idx === activeStageIdx;
              return (
                <button
                  key={stage.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStageIdx(idx)}
                  className={`flex min-h-[96px] flex-col justify-between p-4 text-start transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0A2558] ${
                    isActive
                      ? 'bg-[#061430] text-white'
                      : 'bg-white text-[#0F172A] hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`font-mono-data text-[11px] tabular-nums ${
                      isActive ? 'text-[#D4A359]' : 'text-[#9A6B2F]'
                    }`}
                  >
                    {stage.index}
                    {idx < copy.stages.length - 1 && (
                      <span className="ms-1.5 hidden lg:inline text-slate-400" aria-hidden="true">
                        →
                      </span>
                    )}
                  </span>
                  <span className="mt-2 font-display text-xs font-semibold leading-snug">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Technical Readout */}
          <div className="grid gap-4 border-x border-b border-slate-200 bg-white px-5 py-4 sm:grid-cols-12 sm:items-baseline sm:px-6">
            <p className="font-mono-data text-xs font-semibold text-[#0A2558] sm:col-span-3">
              {activeStage.index}. {activeStage.title}
            </p>
            <p className="text-sm text-slate-700 sm:col-span-5">{activeStage.summary}</p>
            <p className="text-xs leading-relaxed text-slate-500 sm:col-span-4">
              {activeStage.detail}
            </p>
          </div>
        </div>

        {/* Regional Agroclimatic Scenario Switcher */}
        <div className="mt-14">
          <div className="max-w-2xl">
            <h3 className="font-editorial text-2xl font-semibold text-[#0F172A] sm:text-3xl">
              {copy.scenarioHeading}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {copy.scenarioSubtitle}
            </p>
          </div>

          {/* Region Selector Tabs */}
          <div
            role="tablist"
            aria-label={copy.scenarioTablistLabel}
            className="mt-6 flex flex-wrap gap-2"
          >
            {copy.scenarios.map((sc) => {
              const isSelected = sc.id === activeScenario.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveScenarioId(sc.id)}
                  className={`min-h-[40px] border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A2558] ${
                    isSelected
                      ? 'border-[#0A2558] bg-[#0A2558] text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-[#0A2558]/60'
                  }`}
                >
                  {sc.region}
                </button>
              );
            })}
          </div>

          {/* Scenario Detail Split Plate */}
          <div className="mt-5 grid overflow-hidden border border-slate-200 bg-white lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div className="space-y-5">
                <div className="border-b border-slate-200 pb-4">
                  <p className="font-mono-data text-[11px] text-[#9A6B2F]">
                    {copy.climateLabel} · {activeScenario.climateCodes}
                  </p>
                  <h4 className="mt-1.5 font-editorial text-2xl font-semibold text-[#0F172A]">
                    {activeScenario.region}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {activeScenario.climateSummary}
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="font-mono-data text-[11px] text-slate-500">
                      {copy.cropsLabel}
                    </p>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                      {activeScenario.cropsAndForages.map((crop) => (
                        <li key={crop} className="flex items-start gap-2">
                          <span className="mt-2.5 h-px w-2.5 shrink-0 bg-[#9A6B2F]" aria-hidden="true" />
                          <span>{crop}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-mono-data text-[11px] text-slate-500">
                      {copy.speciesLabel}
                    </p>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                      {activeScenario.speciesList.map((sp) => (
                        <li key={sp} className="flex items-start gap-2">
                          <span className="mt-2.5 h-px w-2.5 shrink-0 bg-[#0A2558]" aria-hidden="true" />
                          <span>{sp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4">
                <p className="font-mono-data text-[11px] text-[#0A2558]">
                  {copy.adaptationLabel}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {activeScenario.adaptationStrategy}
                </p>
              </div>
            </div>

            <div className="relative min-h-[260px] bg-slate-100 lg:col-span-5 lg:min-h-0">
              <picture className="block h-full w-full">
                {toWebpUrl(scenarioPhoto) && (
                  <source srcSet={toWebpUrl(scenarioPhoto) ?? undefined} type="image/webp" />
                )}
                <img
                  key={activeScenario.id}
                  src={scenarioPhoto}
                  alt={activeScenario.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </picture>
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#040D20]/80 to-transparent"
                aria-hidden="true"
              />
              <p className="absolute inset-x-0 bottom-0 p-4 text-xs text-slate-100">
                {activeScenario.imageAlt}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            {copy.noUniversalNote}
          </p>
        </div>
      </div>
    </section>
  );
};
