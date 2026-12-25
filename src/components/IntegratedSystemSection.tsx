import React, { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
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
  australia: FIELD_PHOTOS.livestockPasture,
};

/**
 * Node center coordinates in the 1120×270 logical topology space (desktop SVG layer).
 * Kept strictly LTR for geometric flow clarity across all 7 languages including Arabic RTL.
 */
const TOP_ROW_X = [140, 420, 700, 980]; // Stages 01–04
const BOTTOM_ROW_X = [240, 560, 880];   // Stages 05–07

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

  const isStageHighlightedByFeedback = (stageIndexStr: string) => {
    const activeCode = activeStage.index;
    return copy.feedbackLoops.some(
      (fb) =>
        (fb.from === activeCode && fb.to === stageIndexStr) ||
        (fb.to === activeCode && fb.from === stageIndexStr)
    );
  };

  const renderNodeCard = (stage: (typeof copy.stages)[number], idx: number) => {
    const isActive = idx === activeStageIdx;
    const isConnectedNeighbor =
      Math.abs(idx - activeStageIdx) === 1 ||
      (activeStageIdx === 0 && idx === 4) ||
      (activeStageIdx === 4 && idx === 0);
    const isFeedbackPeer = isStageHighlightedByFeedback(stage.index);

    return (
      <button
        key={stage.index}
        type="button"
        role="tab"
        aria-selected={isActive}
        onClick={() => setActiveStageIdx(idx)}
        className={`group flex h-full w-full flex-col justify-between border p-3.5 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A359] ${
          isActive
            ? 'border-[#D4A359] bg-[#0F2A5C] text-white'
            : isConnectedNeighbor || isFeedbackPeer
              ? 'border-[#D4A359]/45 bg-[#0A1E44] text-slate-100 hover:border-[#D4A359]/80'
              : 'border-white/15 bg-[#040D20] text-slate-200 hover:border-white/35 hover:bg-[#081938]'
        }`}
      >
        <div className="flex items-baseline justify-between gap-2">
          <span
            className={`font-mono-data text-[11px] tabular-nums ${
              isActive ? 'text-[#D4A359]' : 'text-[#D4A359]/80'
            }`}
          >
            {stage.index}
          </span>
          <span className="font-mono-data text-[9px] tracking-[0.1em] text-slate-400 uppercase truncate rtl:tracking-normal">
            {stage.layerTag}
          </span>
        </div>
        <span className="mt-2 font-display text-xs font-semibold leading-snug text-[#FAFAF8]">
          {stage.title}
        </span>
      </button>
    );
  };

  const activeFeedbackCodes = new Set(
    copy.feedbackLoops
      .filter((fb) => fb.from === activeStage.index || fb.to === activeStage.index)
      .map((fb) => fb.code)
  );

  const stageIndexToIdx = (code: string) => {
    const found = copy.stages.findIndex((s) => s.index === code);
    return found >= 0 ? found : 0;
  };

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

        {/* Cartographic-Grade Dark Architecture Blueprint */}
        <div className="mt-10 border border-[#0A2558]/20 bg-[#061430] text-white">
          {/* Blueprint Top Chrome */}
          <div className="flex flex-col gap-3 border-b border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <p className="font-mono-data text-[11px] tracking-[0.12em] text-[#D4A359] uppercase rtl:tracking-normal">
                {copy.chainHeading}
              </p>
              <p className="mt-1 text-xs text-slate-400">{copy.topologyCaption}</p>
            </div>
            {/* Legend */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-slate-300">
              <span className="inline-flex items-center gap-2">
                <span className="h-px w-6 bg-slate-200" aria-hidden="true" />
                <span>{copy.forwardFlowLegend}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  className="h-0 w-6 border-t border-dashed border-[#D4A359]"
                  aria-hidden="true"
                />
                <span>{copy.feedbackFlowLegend}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  className="h-0 w-6 border-t border-dotted border-sky-300/70"
                  aria-hidden="true"
                />
                <span>{copy.envConstraintLegend}</span>
              </span>
            </div>
          </div>

          {/* Interactive 7-Stage Topology Diagram (Desktop: SVG vectors + HTML nodes for crisp i18n) */}
          <div className="px-4 py-6 sm:px-7 sm:py-8">
            <div
              dir="ltr"
              role="tablist"
              aria-label={copy.chainTablistLabel}
              className="hidden lg:block"
            >
              <div className="relative mx-auto w-full max-w-[1120px] aspect-[1120/278]">
                {/* Vector Connections & Closed-Loop Feedback Arcs */}
                <svg
                  viewBox="0 0 1120 278"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <marker
                      id="fn-arrow-fwd"
                      viewBox="0 0 8 8"
                      refX="6.5"
                      refY="4"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto"
                    >
                      <path d="M 0 1 L 7 4 L 0 7 z" fill="#CBD5E1" />
                    </marker>
                    <marker
                      id="fn-arrow-fwd-active"
                      viewBox="0 0 8 8"
                      refX="6.5"
                      refY="4"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto"
                    >
                      <path d="M 0 1 L 7 4 L 0 7 z" fill="#D4A359" />
                    </marker>
                    <marker
                      id="fn-arrow-fb"
                      viewBox="0 0 8 8"
                      refX="6.5"
                      refY="4"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto"
                    >
                      <path d="M 0 1 L 7 4 L 0 7 z" fill="#D4A359" />
                    </marker>
                    <marker
                      id="fn-arrow-env"
                      viewBox="0 0 8 8"
                      refX="6.5"
                      refY="4"
                      markerWidth="5"
                      markerHeight="5"
                      orient="auto"
                    >
                      <path d="M 0 1 L 7 4 L 0 7 z" fill="#7DD3FC" fillOpacity="0.7" />
                    </marker>
                  </defs>

                  {/* Subtle engineering grid ticks */}
                  <line x1="20" y1="142" x2="1100" y2="142" stroke="#FFFFFF" strokeOpacity="0.06" strokeDasharray="2 6" />

                  {/* Forward Arrows: Row 1 (01→02→03→04) */}
                  {[0, 1, 2].map((i) => {
                    const x1 = TOP_ROW_X[i] + 112;
                    const x2 = TOP_ROW_X[i + 1] - 114;
                    const isHot = activeStageIdx === i || activeStageIdx === i + 1;
                    return (
                      <line
                        key={`top-${i}`}
                        x1={x1}
                        y1={64}
                        x2={x2}
                        y2={64}
                        stroke={isHot ? '#D4A359' : '#94A3B8'}
                        strokeOpacity={isHot ? 0.95 : 0.65}
                        strokeWidth={isHot ? 1.8 : 1.25}
                        markerEnd={isHot ? 'url(#fn-arrow-fwd-active)' : 'url(#fn-arrow-fwd)'}
                      />
                    );
                  })}

                  {/* Forward Connector: 04 (Feed Science) → 05 (Species Requirements) */}
                  {(() => {
                    const isHot = activeStageIdx === 3 || activeStageIdx === 4;
                    return (
                      <path
                        d="M 980 108 L 980 142 L 240 142 L 240 172"
                        fill="none"
                        stroke={isHot ? '#D4A359' : '#94A3B8'}
                        strokeOpacity={isHot ? 0.95 : 0.55}
                        strokeWidth={isHot ? 1.8 : 1.25}
                        markerEnd={isHot ? 'url(#fn-arrow-fwd-active)' : 'url(#fn-arrow-fwd)'}
                      />
                    );
                  })()}

                  {/* Forward Arrows: Row 2 (05→06→07) */}
                  {[0, 1].map((i) => {
                    const x1 = BOTTOM_ROW_X[i] + 124;
                    const x2 = BOTTOM_ROW_X[i + 1] - 126;
                    const isHot = activeStageIdx === i + 4 || activeStageIdx === i + 5;
                    return (
                      <line
                        key={`bot-${i}`}
                        x1={x1}
                        y1={216}
                        x2={x2}
                        y2={216}
                        stroke={isHot ? '#D4A359' : '#94A3B8'}
                        strokeOpacity={isHot ? 0.95 : 0.65}
                        strokeWidth={isHot ? 1.8 : 1.25}
                        markerEnd={isHot ? 'url(#fn-arrow-fwd-active)' : 'url(#fn-arrow-fwd)'}
                      />
                    );
                  })}

                  {/* Environmental Constraint Bus: 01 Climate → 05 Species Requirements (THI / Stress) */}
                  <path
                    d="M 100 108 L 100 216 L 114 216"
                    fill="none"
                    stroke="#7DD3FC"
                    strokeOpacity={activeStageIdx === 0 || activeStageIdx === 4 ? 0.85 : 0.45}
                    strokeWidth={1.25}
                    strokeDasharray="3 4"
                    markerEnd="url(#fn-arrow-env)"
                  />
                  <text
                    x="86"
                    y="162"
                    textAnchor="end"
                    fill="#7DD3FC"
                    fillOpacity="0.8"
                    fontSize="9"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    THI
                  </text>

                  {/* FB-1: 06 (Modelling) → 05 (Species Requirements) */}
                  <path
                    d="M 530 260 Q 400 278 270 260"
                    fill="none"
                    stroke="#D4A359"
                    strokeOpacity={activeFeedbackCodes.has('FB-1') ? 1 : 0.55}
                    strokeWidth={activeFeedbackCodes.has('FB-1') ? 1.8 : 1.2}
                    strokeDasharray="4 4"
                    markerEnd="url(#fn-arrow-fb)"
                  />
                  <text
                    x="400"
                    y="273"
                    textAnchor="middle"
                    fill="#D4A359"
                    fontSize="9"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    FB-1
                  </text>

                  {/* FB-2: 04 (Feed Science) → 03 (Crops) */}
                  <path
                    d="M 940 20 Q 840 2 740 20"
                    fill="none"
                    stroke="#D4A359"
                    strokeOpacity={activeFeedbackCodes.has('FB-2') ? 1 : 0.55}
                    strokeWidth={activeFeedbackCodes.has('FB-2') ? 1.8 : 1.2}
                    strokeDasharray="4 4"
                    markerEnd="url(#fn-arrow-fb)"
                  />
                  <text
                    x="840"
                    y="14"
                    textAnchor="middle"
                    fill="#D4A359"
                    fontSize="9"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    FB-2
                  </text>

                  {/* FB-3: 07 (Decisions) → 02 (Soil) */}
                  <path
                    d="M 1004 216 L 1068 216 L 1068 128 L 420 128 L 420 109"
                    fill="none"
                    stroke="#D4A359"
                    strokeOpacity={activeFeedbackCodes.has('FB-3') ? 1 : 0.45}
                    strokeWidth={activeFeedbackCodes.has('FB-3') ? 1.8 : 1.15}
                    strokeDasharray="5 4"
                    markerEnd="url(#fn-arrow-fb)"
                  />
                  <text
                    x="700"
                    y="123"
                    textAnchor="middle"
                    fill="#D4A359"
                    fontSize="9"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    FB-3
                  </text>
                </svg>

                {/* Row 1 HTML Nodes (01–04) */}
                {copy.stages.slice(0, 4).map((stage, i) => (
                  <div
                    key={stage.index}
                    className="absolute h-[30.5%] w-[19.8%]"
                    style={{
                      left: `${((TOP_ROW_X[i] - 111) / 1120) * 100}%`,
                      top: `${(22 / 278) * 100}%`,
                    }}
                  >
                    {renderNodeCard(stage, i)}
                  </div>
                ))}

                {/* Row 2 HTML Nodes (05–07) */}
                {copy.stages.slice(4, 7).map((stage, i) => (
                  <div
                    key={stage.index}
                    className="absolute h-[30.5%] w-[22%]"
                    style={{
                      left: `${((BOTTOM_ROW_X[i] - 123) / 1120) * 100}%`,
                      top: `${(174 / 278) * 100}%`,
                    }}
                  >
                    {renderNodeCard(stage, i + 4)}
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile & Tablet Responsive Hairline Grid (01–07) */}
            <div
              role="tablist"
              aria-label={copy.chainTablistLabel}
              className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:hidden"
            >
              {copy.stages.map((stage, idx) => (
                <div key={stage.index} className="min-h-[84px]">
                  {renderNodeCard(stage, idx)}
                </div>
              ))}
            </div>
          </div>

          {/* Active Stage Technical Dossier Panel */}
          <div className="border-t border-white/15 bg-[#040D20] px-5 py-6 sm:px-7 sm:py-8">
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Narrative & Scope */}
              <div className="lg:col-span-5">
                <p className="font-mono-data text-[11px] tracking-[0.12em] text-[#D4A359] uppercase tabular-nums rtl:tracking-normal">
                  {activeStage.index} · {activeStage.layerTag}
                </p>
                <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#FAFAF8] sm:text-3xl [text-wrap:balance]">
                  {activeStage.title}
                </h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-slate-200">
                  {activeStage.summary}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                  {activeStage.detail}
                </p>
                {activeStage.feedbackNote && (
                  <p className="mt-4 border-t border-white/10 pt-3.5 text-xs leading-relaxed text-[#E7C992]">
                    {activeStage.feedbackNote}
                  </p>
                )}
              </div>

              {/* Inputs / Outputs + Sub-Components */}
              <div className="space-y-5 lg:col-span-7">
                <div className="grid gap-px border border-white/15 bg-white/10 sm:grid-cols-2">
                  <div className="bg-[#061430] p-4 sm:p-5">
                    <p className="font-mono-data text-[10px] tracking-[0.12em] text-slate-400 uppercase rtl:tracking-normal">
                      {copy.inputsLabel}
                    </p>
                    <p className="mt-2.5 flex items-start gap-2 text-xs leading-relaxed text-slate-200">
                      <span className="mt-2 h-px w-2 shrink-0 bg-[#7DD3FC]/70" aria-hidden="true" />
                      <span>{activeStage.inputs}</span>
                    </p>
                  </div>
                  <div className="bg-[#061430] p-4 sm:p-5">
                    <p className="font-mono-data text-[10px] tracking-[0.12em] text-slate-400 uppercase rtl:tracking-normal">
                      {copy.outputsLabel}
                    </p>
                    <p className="mt-2.5 flex items-start gap-2 text-xs leading-relaxed text-slate-200">
                      <span className="mt-2 h-px w-2 shrink-0 bg-[#D4A359]" aria-hidden="true" />
                      <span>{activeStage.outputs}</span>
                    </p>
                  </div>
                </div>

                {/* Sub-Components (8 species at Stage 05, provenance at Stage 04, etc.) */}
                <div className="border-t border-white/10 pt-4">
                  <p className="font-mono-data text-[10px] tracking-[0.12em] text-[#D4A359] uppercase rtl:tracking-normal">
                    {copy.subComponentsLabel}
                  </p>
                  <ul className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
                    {activeStage.subItems.map((sub) => (
                      <li
                        key={sub}
                        className="border border-white/10 bg-[#061430] px-3 py-2 text-xs leading-snug text-slate-200"
                      >
                        {sub}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Closed-Loop Feedback Calibration Strip */}
          <div className="border-t border-white/15">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-2.5 sm:px-7">
              <RotateCcw className="h-3.5 w-3.5 text-[#D4A359]" aria-hidden="true" />
              <span className="font-mono-data text-[10px] tracking-[0.12em] text-[#D4A359] uppercase rtl:tracking-normal">
                {copy.feedbackLoopsHeading}
              </span>
            </div>
            <div className="grid gap-px bg-white/10 md:grid-cols-3">
              {copy.feedbackLoops.map((fb) => {
                const isSelected = activeFeedbackCodes.has(fb.code);
                return (
                  <button
                    key={fb.code}
                    type="button"
                    onClick={() => setActiveStageIdx(stageIndexToIdx(fb.to))}
                    className={`flex flex-col items-start gap-1.5 px-5 py-4 text-start transition-colors sm:px-7 ${
                      isSelected
                        ? 'bg-[#0A1E44] text-white'
                        : 'bg-[#061430] text-slate-300 hover:bg-[#081938]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        dir="ltr"
                        className="font-mono-data text-[11px] font-semibold text-[#D4A359] tabular-nums"
                      >
                        {fb.code} · {fb.from} → {fb.to}
                      </span>
                    </div>
                    <span className="text-xs leading-relaxed text-slate-200">
                      {fb.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Regional Agroclimatic Scenario Switcher (7 scenarios incl. Australia) */}
        <div className="mt-14">
          <div className="max-w-2xl">
            <h3 className="font-editorial text-2xl font-semibold text-[#0F172A] sm:text-3xl">
              {copy.scenarioHeading}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {copy.scenarioSubtitle}
            </p>
          </div>

          {/* Region Selector Strip (sharp hairline tabs) */}
          <div
            role="tablist"
            aria-label={copy.scenarioTablistLabel}
            className="mt-6 flex flex-wrap gap-px border border-slate-200 bg-slate-200 w-fit max-w-full"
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
                  className={`min-h-[40px] px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0A2558] ${
                    isSelected
                      ? 'bg-[#061430] text-white'
                      : 'bg-white text-slate-700 hover:bg-slate-50'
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
