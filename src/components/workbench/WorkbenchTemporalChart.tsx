import React, { useMemo } from 'react';
import { TEMPORAL_CHART } from '../../data/scientificWorkbench';
import type {
  Phase7Bundle,
  WorkbenchClimateId,
  WorkbenchSpeciesId,
} from '../../i18n/phase7/types';
import {
  buildTemporalBandPath,
  buildTemporalMidPath,
  temporalXPos,
  temporalYPos,
  type TemporalPoint,
} from '../../lib/scientificWorkbenchModel';

interface WorkbenchTemporalChartProps {
  workbench: Phase7Bundle['workbench'];
  species: WorkbenchSpeciesId;
  climate: WorkbenchClimateId;
  series: readonly TemporalPoint[];
  hoveredMonth: number;
  onSelectMonth: (monthIndex: number) => void;
}

export const WorkbenchTemporalChart: React.FC<WorkbenchTemporalChartProps> = ({
  workbench,
  species,
  climate,
  series,
  hoveredMonth,
  onSelectMonth,
}) => {
  const { width: W, height: H, pad: PAD, yTicks } = TEMPORAL_CHART;
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const bandPath = useMemo(() => buildTemporalBandPath(series), [series]);
  const midPath = useMemo(() => buildTemporalMidPath(series), [series]);
  const activePoint = series[hoveredMonth] ?? series[6];

  return (
    <div className="bg-[#040D20] p-5 sm:p-7 lg:col-span-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="font-editorial text-xl font-medium tracking-[-0.01em] text-[#FAFAF8] sm:text-2xl">
            {workbench.temporalTitle}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            {workbench.temporalSubtitle}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono-data text-[10px] text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-3 border border-[#7DD3FC]/70 bg-[#7DD3FC]/30" aria-hidden="true" />
            {workbench.temporalRangeLegend}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-px w-3 bg-[#C9B182]" aria-hidden="true" />
            {workbench.temporalBaselineLegend}
          </span>
        </div>
      </div>

      <div className="mt-5" dir="ltr">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label={workbench.temporalTitle}
        >
          {/* Horizontal gridlines */}
          {yTicks.map((tick) => (
            <g key={tick}>
              <line
                x1={PAD.left}
                y1={temporalYPos(tick)}
                x2={W - PAD.right}
                y2={temporalYPos(tick)}
                stroke={tick === 100 ? 'rgba(201,177,130,0.55)' : 'rgba(255,255,255,0.08)'}
                strokeWidth={tick === 100 ? 1.2 : 1}
                strokeDasharray={tick === 100 ? '4 4' : undefined}
              />
              <text
                x={PAD.left - 8}
                y={temporalYPos(tick) + 3.5}
                textAnchor="end"
                className="fill-slate-400 font-mono-data text-[10px]"
              >
                {tick}
              </text>
            </g>
          ))}

          {/* Shaded uncertainty band */}
          <path d={bandPath} fill="rgba(125,211,252,0.16)" stroke="none" />

          {/* Central conceptual curve */}
          <path d={midPath} fill="none" stroke="#7DD3FC" strokeWidth={2} />

          {/* Active crosshair */}
          <line
            x1={temporalXPos(hoveredMonth)}
            y1={PAD.top}
            x2={temporalXPos(hoveredMonth)}
            y2={H - PAD.bottom}
            stroke="rgba(201,177,130,0.65)"
            strokeWidth={1}
            strokeDasharray="3 3"
          />

          {/* Month nodes & interactive hit zones */}
          {series.map((pt, i) => {
            const isActive = i === hoveredMonth;
            return (
              <g
                key={pt.monthLabel}
                onMouseEnter={() => onSelectMonth(i)}
                onFocus={() => onSelectMonth(i)}
                onClick={() => onSelectMonth(i)}
                tabIndex={0}
                role="button"
                aria-label={`${pt.monthLabel}: ${pt.low}-${pt.high} (${workbench.thermalClassLabels[pt.thermalClass]})`}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={temporalXPos(i) - innerW / 24}
                  y={PAD.top}
                  width={innerW / 12}
                  height={innerH + 22}
                  fill="transparent"
                />
                <circle
                  cx={temporalXPos(i)}
                  cy={temporalYPos(pt.mid)}
                  r={isActive ? 4.5 : 2.5}
                  fill={isActive ? '#C9B182' : '#7DD3FC'}
                  stroke="#040D20"
                  strokeWidth={1.5}
                />
                <text
                  x={temporalXPos(i)}
                  y={H - 12}
                  textAnchor="middle"
                  className={`font-mono-data text-[10px] ${
                    isActive ? 'fill-[#C9B182] font-semibold' : 'fill-slate-400'
                  }`}
                >
                  {pt.monthLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Month Readout Strip */}
      <div className="mt-4 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-4">
        <div className="bg-[#061430] px-3.5 py-2.5">
          <span className="block font-mono-data text-[10px] text-slate-400 uppercase">
            {workbench.temporalAxisY}
          </span>
          <span className="mt-0.5 block font-mono-data text-xs font-semibold text-[#FAFAF8] tabular-nums">
            {activePoint.monthLabel}
          </span>
        </div>
        <div className="bg-[#061430] px-3.5 py-2.5">
          <span className="block font-mono-data text-[10px] text-slate-400 uppercase">
            {workbench.temporalRangeLegend}
          </span>
          <span className="mt-0.5 block font-mono-data text-xs font-semibold text-[#7DD3FC] tabular-nums">
            {activePoint.low} – {activePoint.high}
          </span>
        </div>
        <div className="bg-[#061430] px-3.5 py-2.5">
          <span className="block font-mono-data text-[10px] text-slate-400 uppercase">
            {workbench.speciesLabel}
          </span>
          <span className="mt-0.5 block text-xs font-medium text-[#FAFAF8]">
            {workbench.species[species]}
          </span>
        </div>
        <div className="bg-[#061430] px-3.5 py-2.5">
          <span className="block font-mono-data text-[10px] text-slate-400 uppercase">
            {workbench.climates[climate]}
          </span>
          <span
            className={`mt-0.5 block font-mono-data text-xs font-semibold ${
              activePoint.thermalClass === 'elevated'
                ? 'text-[#C9B182]'
                : activePoint.thermalClass === 'moderate'
                ? 'text-[#7DD3FC]'
                : 'text-slate-200'
            }`}
          >
            {workbench.thermalClassLabels[activePoint.thermalClass]}
          </span>
        </div>
      </div>
      <p className="mt-2 text-[11px] text-slate-400">{workbench.temporalHoverHint}</p>
    </div>
  );
};
