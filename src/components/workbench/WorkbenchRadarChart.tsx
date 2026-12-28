import React from 'react';
import { RADAR_CHART } from '../../data/scientificWorkbench';
import type { Phase7Bundle } from '../../i18n/phase7/types';
import {
  radarPoint,
  toRadarPolygon,
  type RadarData,
} from '../../lib/scientificWorkbenchModel';

interface WorkbenchRadarChartProps {
  workbench: Phase7Bundle['workbench'];
  radarData: RadarData;
}

export const WorkbenchRadarChart: React.FC<WorkbenchRadarChartProps> = ({
  workbench,
  radarData,
}) => {
  const { cx: RCX, cy: RCY, gridLevels } = RADAR_CHART;

  return (
    <div className="flex flex-col justify-between bg-[#040D20] p-5 sm:p-7 lg:col-span-4">
      <div>
        <h3 className="font-editorial text-xl font-medium tracking-[-0.01em] text-[#FAFAF8] sm:text-2xl">
          {workbench.radarTitle}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-400">
          {workbench.radarSubtitle}
        </p>
      </div>

      <div className="my-4" dir="ltr">
        <svg
          viewBox="0 0 370 296"
          className="mx-auto w-full max-w-[360px]"
          role="img"
          aria-label={workbench.radarTitle}
        >
          {/* Concentric hexagonal grid */}
          {gridLevels.map((level) => (
            <polygon
              key={level}
              points={toRadarPolygon([level, level, level, level, level, level])}
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth={1}
            />
          ))}
          {/* Axes */}
          {workbench.radarAxes.map((label, i) => {
            const outer = radarPoint(i, 100);
            const textPt = radarPoint(i, 124);
            return (
              <g key={label}>
                <line
                  x1={RCX}
                  y1={RCY}
                  x2={outer.x}
                  y2={outer.y}
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth={1}
                />
                <text
                  x={textPt.x}
                  y={textPt.y}
                  textAnchor={
                    textPt.x < RCX - 18
                      ? 'end'
                      : textPt.x > RCX + 18
                      ? 'start'
                      : 'middle'
                  }
                  dominantBaseline="middle"
                  className="fill-slate-300 text-[9.5px]"
                >
                  {label.length > 18 ? `${label.slice(0, 17)}…` : label}
                </text>
              </g>
            );
          })}
          {/* Reference polygon */}
          <polygon
            points={toRadarPolygon(radarData.refValues)}
            fill="rgba(255,255,255,0.06)"
            stroke="rgba(201,177,130,0.7)"
            strokeWidth={1.5}
            strokeDasharray="3 3"
          />
          {/* Active climate-species polygon */}
          <polygon
            points={toRadarPolygon(radarData.activeValues)}
            fill="rgba(125,211,252,0.22)"
            stroke="#7DD3FC"
            strokeWidth={2}
          />
        </svg>
      </div>

      <div className="space-y-2 border-t border-white/10 pt-3">
        <div className="flex items-center justify-between font-mono-data text-[10px] text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-px w-3 border-t border-dashed border-[#C9B182]" aria-hidden="true" />
            {workbench.radarRefLegend}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-3 border border-[#7DD3FC] bg-[#7DD3FC]/25" aria-hidden="true" />
            {workbench.radarProfileLegend}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[10px]">
          {workbench.radarAxes.map((axis, i) => (
            <div key={axis} className="flex items-center justify-between gap-2 text-slate-300">
              <span className="truncate">{axis}</span>
              <span className="font-mono-data text-[#7DD3FC] tabular-nums">
                {radarData.activeValues[i]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
