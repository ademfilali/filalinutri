import React, { useMemo, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { CLIMATE_IDS, SPECIES_IDS } from '../data/scientificWorkbench';
import type {
  DataLayerId,
  Phase7Bundle,
  WorkbenchClimateId,
  WorkbenchSpeciesId,
} from '../i18n/phase7/types';
import {
  computeMatrixRows,
  computeRadarData,
  computeTemporalSeries,
} from '../lib/scientificWorkbenchModel';
import { WorkbenchProvenancePanel } from './workbench/WorkbenchProvenancePanel';
import { WorkbenchRadarChart } from './workbench/WorkbenchRadarChart';
import { WorkbenchSensitivityMatrix } from './workbench/WorkbenchSensitivityMatrix';
import { WorkbenchTemporalChart } from './workbench/WorkbenchTemporalChart';

interface ScientificWorkbenchProps {
  workbench: Phase7Bundle['workbench'];
  ipNotice: Phase7Bundle['ipNotice'];
}

export const ScientificWorkbench: React.FC<ScientificWorkbenchProps> = ({
  workbench,
  ipNotice,
}) => {
  const [species, setSpecies] = useState<WorkbenchSpeciesId>('dairy_cattle');
  const [climate, setClimate] = useState<WorkbenchClimateId>('mediterranean');
  const [activeLayer, setActiveLayer] = useState<DataLayerId>('observed');
  const [hoveredMonth, setHoveredMonth] = useState<number>(6); // Default July peak highlight

  const series = useMemo(
    () => computeTemporalSeries(climate, species, workbench.temporalMonths),
    [climate, species, workbench.temporalMonths]
  );

  const radarData = useMemo(
    () => computeRadarData(climate, species),
    [climate, species]
  );

  const matrixRows = useMemo(
    () => computeMatrixRows(climate, workbench.species),
    [climate, workbench.species]
  );

  return (
    <section
      id="scientific-workbench"
      className="border-b border-white/10 bg-[#061430] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="editorial-kicker-dark">
              {workbench.kicker}
            </p>
            <h2 className="mt-2.5 font-editorial text-3xl font-medium tracking-[-0.012em] text-[#FAFAF8] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08] [text-wrap:balance]">
              {workbench.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {workbench.subtitle}
            </p>
          </div>

          <div className="max-w-sm border border-[#C9B182]/35 bg-[#040D20] px-4 py-3">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#C9B182]" aria-hidden="true" />
              <p className="text-[11px] leading-relaxed text-slate-200">
                {workbench.illustrativeBanner}
              </p>
            </div>
          </div>
        </div>

        {/* Coordinated Control Strip */}
        <div className="mt-10 grid gap-px border border-white/15 bg-white/10 lg:grid-cols-12">
          {/* Species selector */}
          <div className="bg-[#040D20] p-5 lg:col-span-7">
            <p className="font-display text-[11px] font-medium tracking-[0.05em] text-slate-400 uppercase rtl:tracking-normal">
              {workbench.speciesLabel}
            </p>
            <div
              role="tablist"
              aria-label={workbench.speciesLabel}
              className="mt-3 grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4"
            >
              {SPECIES_IDS.map((id) => {
                const active = id === species;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSpecies(id)}
                    className={`min-h-[40px] px-3 py-2 text-start text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#C9B182] font-semibold text-[#061430]'
                        : 'bg-[#061430] text-slate-300 hover:bg-[#0A2558] hover:text-white'
                    }`}
                  >
                    {workbench.species[id]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Climate regime selector */}
          <div className="bg-[#040D20] p-5 lg:col-span-5">
            <p className="font-display text-[11px] font-medium tracking-[0.05em] text-slate-400 uppercase rtl:tracking-normal">
              {workbench.climateLabel}
            </p>
            <div
              role="tablist"
              aria-label={workbench.climateLabel}
              className="mt-3 grid grid-cols-2 gap-px bg-white/10"
            >
              {CLIMATE_IDS.map((id) => {
                const active = id === climate;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setClimate(id)}
                    className={`min-h-[40px] px-3 py-2 text-start font-mono-data text-[11px] transition-colors ${
                      active
                        ? 'bg-[#7DD3FC] font-semibold text-[#061430]'
                        : 'bg-[#061430] text-slate-300 hover:bg-[#0A2558] hover:text-white'
                    }`}
                  >
                    {workbench.climates[id]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Coordinated Analytical Stage: Temporal Envelope + Multi-Variable Radar */}
        <div className="mt-px grid gap-px border-x border-b border-white/15 bg-white/10 lg:grid-cols-12">
          <WorkbenchTemporalChart
            workbench={workbench}
            species={species}
            climate={climate}
            series={series}
            hoveredMonth={hoveredMonth}
            onSelectMonth={setHoveredMonth}
          />
          <WorkbenchRadarChart workbench={workbench} radarData={radarData} />
        </div>

        {/* Cross-Species Sensitivity Matrix + 4-Column Data Provenance Separation */}
        <div className="mt-px grid gap-px border-x border-b border-white/15 bg-white/10 lg:grid-cols-12">
          <WorkbenchSensitivityMatrix
            workbench={workbench}
            rows={matrixRows}
            selectedSpecies={species}
            onSelectSpecies={setSpecies}
          />
          <WorkbenchProvenancePanel
            workbench={workbench}
            activeLayer={activeLayer}
            onSelectLayer={setActiveLayer}
          />
        </div>

        {/* French & American Methodological Traditions Bridge */}
        <div className="mt-px grid gap-px border-x border-b border-white/15 bg-white/10 lg:grid-cols-12">
          <div className="bg-[#040D20] p-5 sm:p-6 lg:col-span-4">
            <h3 className="font-editorial text-xl font-medium tracking-[-0.01em] text-[#FAFAF8]">
              {workbench.traditionsBridge.heading}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {workbench.traditionsBridge.note}
            </p>
          </div>
          <div className="bg-[#061430] p-5 sm:p-6 lg:col-span-4">
            <p className="font-mono-data text-[10px] tracking-[0.06em] text-[#C9B182] uppercase rtl:tracking-normal">
              INRAE · FR
            </p>
            <h4 className="mt-1.5 font-display text-sm font-semibold text-[#FAFAF8]">
              {workbench.traditionsBridge.frenchTitle}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {workbench.traditionsBridge.frenchBody}
            </p>
          </div>
          <div className="bg-[#061430] p-5 sm:p-6 lg:col-span-4">
            <p className="font-mono-data text-[10px] tracking-[0.06em] text-[#7DD3FC] uppercase rtl:tracking-normal">
              NASEM / NRC · US
            </p>
            <h4 className="mt-1.5 font-display text-sm font-semibold text-[#FAFAF8]">
              {workbench.traditionsBridge.americanTitle}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {workbench.traditionsBridge.americanBody}
            </p>
          </div>
        </div>

        {/* IP Protection Footer Notice */}
        <div className="mt-6 flex flex-col gap-2 border-t border-white/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[11px] font-medium tracking-[0.04em] text-[#C9B182] uppercase rtl:tracking-normal">
            {ipNotice.heading}
          </p>
          <p className="max-w-3xl text-xs leading-relaxed text-slate-400">
            {ipNotice.body}
          </p>
        </div>
      </div>
    </section>
  );
};
