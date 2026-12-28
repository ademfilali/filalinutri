import React, { useMemo, useState } from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import type {
  DataLayerId,
  Phase7Bundle,
  WorkbenchClimateId,
  WorkbenchSpeciesId,
} from '../i18n/phase7/types';

interface ScientificWorkbenchProps {
  workbench: Phase7Bundle['workbench'];
  ipNotice: Phase7Bundle['ipNotice'];
}

type MatrixLevel = 'low' | 'moderate' | 'high' | 'critical';

const SPECIES_IDS: WorkbenchSpeciesId[] = [
  'dairy_cattle',
  'beef_cattle',
  'small_ruminants',
  'camelids',
  'equids',
  'broilers',
  'laying_hens',
  'rabbits',
];

const CLIMATE_IDS: WorkbenchClimateId[] = [
  'temperate',
  'mediterranean',
  'semi_arid',
  'hyper_arid',
];

const LAYER_IDS: DataLayerId[] = ['observed', 'reference', 'estimated', 'output'];

// Conceptual illustrative coefficients (0..100 scale) representing broad textbook biological patterns.
// NOT measured farm data, NOT proprietary calculations, NOT validated performance claims.
const SPECIES_PROFILES: Record<
  WorkbenchSpeciesId,
  {
    thermalSensitivity: number; // higher = more sensitive to summer heat
    forageReliance: number; // 0..1
    baselineRadar: [number, number, number, number, number, number];
    baseMatrix: [number, number, number, number]; // stability, load, forage, biosecurity (0..3)
  }
> = {
  dairy_cattle: {
    thermalSensitivity: 1.0,
    forageReliance: 0.9,
    baselineRadar: [84, 86, 88, 66, 78, 72],
    baseMatrix: [2, 2, 3, 2],
  },
  beef_cattle: {
    thermalSensitivity: 0.72,
    forageReliance: 0.85,
    baselineRadar: [86, 82, 86, 74, 80, 58],
    baseMatrix: [2, 1, 3, 1],
  },
  small_ruminants: {
    thermalSensitivity: 0.45,
    forageReliance: 0.88,
    baselineRadar: [82, 78, 90, 84, 86, 62],
    baseMatrix: [2, 1, 3, 2],
  },
  camelids: {
    thermalSensitivity: 0.2,
    forageReliance: 0.82,
    baselineRadar: [88, 74, 92, 95, 90, 48],
    baseMatrix: [3, 0, 2, 1],
  },
  equids: {
    thermalSensitivity: 0.6,
    forageReliance: 0.84,
    baselineRadar: [80, 76, 88, 76, 74, 60],
    baseMatrix: [2, 1, 3, 2],
  },
  broilers: {
    thermalSensitivity: 0.96,
    forageReliance: 0.1,
    baselineRadar: [88, 90, 54, 62, 42, 86],
    baseMatrix: [2, 2, 0, 3],
  },
  laying_hens: {
    thermalSensitivity: 0.88,
    forageReliance: 0.12,
    baselineRadar: [86, 88, 56, 66, 44, 84],
    baseMatrix: [2, 2, 0, 3],
  },
  rabbits: {
    thermalSensitivity: 0.92,
    forageReliance: 0.65,
    baselineRadar: [80, 82, 84, 60, 68, 82],
    baseMatrix: [1, 2, 2, 3],
  },
};

const CLIMATE_LOAD_CURVE: Record<WorkbenchClimateId, number[]> = {
  temperate: [0, 0, 0, 0.05, 0.12, 0.22, 0.34, 0.32, 0.18, 0.05, 0, 0],
  mediterranean: [0, 0, 0.04, 0.14, 0.32, 0.58, 0.82, 0.78, 0.52, 0.22, 0.06, 0],
  semi_arid: [0.02, 0.04, 0.14, 0.3, 0.56, 0.82, 0.96, 0.92, 0.68, 0.36, 0.12, 0.02],
  hyper_arid: [0.04, 0.08, 0.24, 0.48, 0.78, 0.98, 1.0, 1.0, 0.82, 0.5, 0.2, 0.05],
};

const CLIMATE_SEVERITY: Record<WorkbenchClimateId, number> = {
  temperate: 0,
  mediterranean: 0.35,
  semi_arid: 0.65,
  hyper_arid: 0.92,
};

const MATRIX_GLYPHS: Record<MatrixLevel, string> = {
  low: '▪',
  moderate: '▪▪',
  high: '▪▪▪',
  critical: '◆',
};

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function scoreToLevel(score: number): MatrixLevel {
  if (score >= 3) return 'critical';
  if (score === 2) return 'high';
  if (score === 1) return 'moderate';
  return 'low';
}

export const ScientificWorkbench: React.FC<ScientificWorkbenchProps> = ({
  workbench,
  ipNotice,
}) => {
  const [species, setSpecies] = useState<WorkbenchSpeciesId>('dairy_cattle');
  const [climate, setClimate] = useState<WorkbenchClimateId>('mediterranean');
  const [activeLayer, setActiveLayer] = useState<DataLayerId>('observed');
  const [hoveredMonth, setHoveredMonth] = useState<number>(6); // Default July peak highlight

  const sp = SPECIES_PROFILES[species];
  const severity = CLIMATE_SEVERITY[climate];

  // 12-month conceptual envelope
  const series = useMemo(() => {
    const curve = CLIMATE_LOAD_CURVE[climate];
    return curve.map((load, idx) => {
      const impact = load * sp.thermalSensitivity;
      const mid = Math.round(100 - impact * 17);
      const spread = Math.round(2.5 + impact * 6.5);
      const low = clamp(mid - spread, 68, 102);
      const high = clamp(mid + spread, 74, 106);
      const thermalClass: 'neutral' | 'moderate' | 'elevated' =
        impact >= 0.55 ? 'elevated' : impact >= 0.22 ? 'moderate' : 'neutral';
      return {
        monthIndex: idx,
        monthLabel: workbench.temporalMonths[idx] ?? String(idx + 1),
        mid,
        low,
        high,
        thermalClass,
      };
    });
  }, [climate, sp.thermalSensitivity, workbench.temporalMonths]);

  // 6-axis radar values (reference vs active climate-species profile)
  const radarData = useMemo(() => {
    const refValues = sp.baselineRadar;
    const energyShift = -Math.round(severity * sp.thermalSensitivity * 18);
    const proteinShift = -Math.round(severity * sp.thermalSensitivity * 14);
    const fiberShift = -Math.round(severity * sp.forageReliance * 12);
    const resilienceShift = -Math.round(severity * sp.thermalSensitivity * 22);
    const forageShift = -Math.round(severity * sp.forageReliance * 26);
    const monitorShift = Math.round(severity * (0.4 + sp.thermalSensitivity * 0.6) * 24);

    const activeValues: [number, number, number, number, number, number] = [
      clamp(refValues[0] + energyShift, 32, 98),
      clamp(refValues[1] + proteinShift, 34, 98),
      clamp(refValues[2] + fiberShift, 34, 98),
      clamp(refValues[3] + resilienceShift, 28, 98),
      clamp(refValues[4] + forageShift, 24, 96),
      clamp(refValues[5] + monitorShift, 36, 98),
    ];

    return { refValues, activeValues };
  }, [sp, severity]);

  // Cross-species matrix for active climate regime
  const matrixRows = useMemo(() => {
    const climateBoost =
      climate === 'hyper_arid' ? 1 : climate === 'semi_arid' ? 0.7 : climate === 'mediterranean' ? 0.35 : 0;

    return SPECIES_IDS.map((id) => {
      const profile = SPECIES_PROFILES[id];
      const thermalAdj = Math.min(
        3,
        Math.round(profile.baseMatrix[1] + climateBoost * profile.thermalSensitivity * 1.6)
      );
      const stabilityAdj = Math.min(
        3,
        Math.round(profile.baseMatrix[0] + climateBoost * profile.thermalSensitivity * 1.0)
      );
      const forageAdj = Math.min(
        3,
        Math.round(profile.baseMatrix[2] + (climateBoost > 0.5 && profile.forageReliance > 0.7 ? 0.4 : 0))
      );
      const bioAdj = Math.min(
        3,
        Math.round(profile.baseMatrix[3] + (climateBoost > 0.6 ? 0.35 : 0))
      );

      return {
        id,
        label: workbench.species[id],
        levels: [
          scoreToLevel(stabilityAdj),
          scoreToLevel(thermalAdj),
          scoreToLevel(forageAdj),
          scoreToLevel(bioAdj),
        ] as [MatrixLevel, MatrixLevel, MatrixLevel, MatrixLevel],
      };
    });
  }, [climate, workbench.species]);

  // SVG Temporal chart geometry
  const W = 680;
  const H = 250;
  const PAD = { top: 22, right: 20, bottom: 34, left: 44 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const yMin = 66;
  const yMax = 108;

  const xPos = (i: number) => PAD.left + (i / 11) * innerW;
  const yPos = (v: number) => PAD.top + ((yMax - v) / (yMax - yMin)) * innerH;

  const bandPath = useMemo(() => {
    const upper = series
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xPos(i).toFixed(1)} ${yPos(p.high).toFixed(1)}`)
      .join(' ');
    const lower = [...series]
      .reverse()
      .map((p, i) => {
        const origIdx = series.length - 1 - i;
        return `L ${xPos(origIdx).toFixed(1)} ${yPos(p.low).toFixed(1)}`;
      })
      .join(' ');
    return `${upper} ${lower} Z`;
  }, [series]);

  const midPath = useMemo(
    () =>
      series
        .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xPos(i).toFixed(1)} ${yPos(p.mid).toFixed(1)}`)
        .join(' '),
    [series]
  );

  const activePoint = series[hoveredMonth] ?? series[6];

  // SVG Radar geometry
  const RCX = 185;
  const RCY = 148;
  const RMAX = 78;

  const radarPoint = (axisIndex: number, value: number) => {
    const angle = -Math.PI / 2 + (axisIndex * 2 * Math.PI) / 6;
    const r = (value / 100) * RMAX;
    return {
      x: RCX + Math.cos(angle) * r,
      y: RCY + Math.sin(angle) * r,
    };
  };

  const toPoly = (vals: number[]) =>
    vals
      .map((v, i) => {
        const pt = radarPoint(i, v);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(' ');

  const layerColorClass = (layer: DataLayerId) => {
    switch (layer) {
      case 'observed':
        return 'text-[#7DD3FC]';
      case 'reference':
        return 'text-slate-200';
      case 'estimated':
        return 'text-[#C9B182]';
      case 'output':
        return 'text-[#FAFAF8]';
    }
  };

  const levelBadgeClass = (level: MatrixLevel) => {
    switch (level) {
      case 'critical':
        return 'text-[#C9B182] font-semibold';
      case 'high':
        return 'text-[#7DD3FC] font-medium';
      case 'moderate':
        return 'text-slate-200';
      case 'low':
        return 'text-slate-400';
    }
  };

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
          {/* Temporal Uncertainty Plot */}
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
                  <span className="h-2 w-3 bg-[#7DD3FC]/30 border border-[#7DD3FC]/70" aria-hidden="true" />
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
                className="w-full h-auto overflow-visible"
                role="img"
                aria-label={workbench.temporalTitle}
              >
                {/* Horizontal gridlines */}
                {[70, 80, 90, 100].map((tick) => (
                  <g key={tick}>
                    <line
                      x1={PAD.left}
                      y1={yPos(tick)}
                      x2={W - PAD.right}
                      y2={yPos(tick)}
                      stroke={tick === 100 ? 'rgba(201,177,130,0.55)' : 'rgba(255,255,255,0.08)'}
                      strokeWidth={tick === 100 ? 1.2 : 1}
                      strokeDasharray={tick === 100 ? '4 4' : undefined}
                    />
                    <text
                      x={PAD.left - 8}
                      y={yPos(tick) + 3.5}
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
                  x1={xPos(hoveredMonth)}
                  y1={PAD.top}
                  x2={xPos(hoveredMonth)}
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
                      onMouseEnter={() => setHoveredMonth(i)}
                      onFocus={() => setHoveredMonth(i)}
                      onClick={() => setHoveredMonth(i)}
                      tabIndex={0}
                      role="button"
                      aria-label={`${pt.monthLabel}: ${pt.low}-${pt.high} (${workbench.thermalClassLabels[pt.thermalClass]})`}
                      className="cursor-pointer focus:outline-none"
                    >
                      <rect
                        x={xPos(i) - innerW / 24}
                        y={PAD.top}
                        width={innerW / 12}
                        height={innerH + 22}
                        fill="transparent"
                      />
                      <circle
                        cx={xPos(i)}
                        cy={yPos(pt.mid)}
                        r={isActive ? 4.5 : 2.5}
                        fill={isActive ? '#C9B182' : '#7DD3FC'}
                        stroke="#040D20"
                        strokeWidth={1.5}
                      />
                      <text
                        x={xPos(i)}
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

          {/* 6-Axis Radar Profile */}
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
                {[25, 50, 75, 100].map((level) => (
                  <polygon
                    key={level}
                    points={toPoly([level, level, level, level, level, level])}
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
                  points={toPoly(radarData.refValues)}
                  fill="rgba(255,255,255,0.06)"
                  stroke="rgba(201,177,130,0.7)"
                  strokeWidth={1.5}
                  strokeDasharray="3 3"
                />
                {/* Active climate-species polygon */}
                <polygon
                  points={toPoly(radarData.activeValues)}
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
        </div>

        {/* Cross-Species Sensitivity Matrix + 4-Column Data Provenance Separation */}
        <div className="mt-px grid gap-px border-x border-b border-white/15 bg-white/10 lg:grid-cols-12">
          {/* Matrix */}
          <div className="min-w-0 max-w-full bg-[#040D20] p-5 sm:p-7 lg:col-span-6">
            <h3 className="font-editorial text-xl font-medium tracking-[-0.01em] text-[#FAFAF8]">
              {workbench.matrixTitle}
            </h3>
            <p className="mt-1 text-xs text-slate-400">{workbench.matrixSubtitle}</p>

            <div className="mt-4 max-w-full overflow-x-auto">
              <table className="w-full border-collapse text-start text-xs">
                <thead>
                  <tr className="border-b border-white/15 text-[10px] font-mono-data text-slate-400 uppercase">
                    <th className="py-2.5 pe-3 text-start font-medium">{workbench.speciesLabel}</th>
                    {workbench.matrixColumns.map((col) => (
                      <th key={col} className="px-2 py-2.5 text-start font-medium">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {matrixRows.map((row) => {
                    const isSelected = row.id === species;
                    return (
                      <tr
                        key={row.id}
                        onClick={() => setSpecies(row.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-[#0A2558]/70' : 'hover:bg-white/[0.04]'
                        }`}
                      >
                        <td className={`py-2.5 pe-3 font-medium ${isSelected ? 'text-[#C9B182]' : 'text-slate-200'}`}>
                          {row.label}
                        </td>
                        {row.levels.map((lv, ci) => (
                          <td key={`${row.id}-${ci}`} className={`px-2 py-2.5 font-mono-data text-[11px] whitespace-nowrap ${levelBadgeClass(lv)}`}>
                            <span className="me-1.5" aria-hidden="true">{MATRIX_GLYPHS[lv]}</span>
                            {workbench.matrixLevels[lv]}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4-Column Data Provenance Protocol */}
          <div className="min-w-0 max-w-full bg-[#040D20] p-5 sm:p-7 lg:col-span-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-editorial text-xl font-medium tracking-[-0.01em] text-[#FAFAF8]">
                  {workbench.provenanceTitle}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{workbench.provenanceNote}</p>
              </div>
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#C9B182]" aria-hidden="true" />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
              {LAYER_IDS.map((id) => {
                const isActive = id === activeLayer;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveLayer(id)}
                    className={`min-h-[42px] px-2.5 py-2 text-start text-[11px] transition-colors ${
                      isActive
                        ? 'bg-[#0A2558] font-semibold text-white'
                        : 'bg-[#061430] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className={`block font-mono-data text-[9px] uppercase ${isActive ? 'text-[#C9B182]' : 'text-slate-500'}`}>
                      {workbench.layers[id].tag}
                    </span>
                    <span className="mt-0.5 block leading-tight">{workbench.layers[id].label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 grid gap-px border border-white/15 bg-white/10 sm:grid-cols-2">
              {LAYER_IDS.map((id) => {
                const item = workbench.layers[id];
                const highlighted = id === activeLayer;
                return (
                  <article
                    key={id}
                    className={`p-4 transition-colors ${
                      highlighted ? 'bg-[#0A2558]/60' : 'bg-[#061430]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono-data text-[10px] uppercase ${layerColorClass(id)}`}>
                        {item.tag}
                      </span>
                      {highlighted && (
                        <span className="h-1.5 w-1.5 bg-[#C9B182]" aria-hidden="true" />
                      )}
                    </div>
                    <h4 className="mt-1 font-display text-sm font-semibold text-[#FAFAF8]">
                      {item.label}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {item.summary}
                    </p>
                    <p className="mt-2 border-t border-white/10 pt-2 text-[11px] leading-relaxed text-slate-400">
                      {item.examples}
                    </p>
                    <p className="mt-1.5 text-[10px] leading-relaxed text-slate-400">
                      {item.uncertaintyNote}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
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
