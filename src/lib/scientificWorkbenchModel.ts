import {
  CLIMATE_LOAD_CURVE,
  CLIMATE_MATRIX_BOOST,
  CLIMATE_SEVERITY,
  RADAR_CHART,
  SPECIES_IDS,
  SPECIES_PROFILES,
  TEMPORAL_CHART,
  type MatrixLevel,
  type MatrixLevelTuple,
  type RadarTuple,
  type ThermalClass,
} from '../data/scientificWorkbench';
import type { WorkbenchClimateId, WorkbenchSpeciesId } from '../i18n/phase7/types';

export interface TemporalPoint {
  monthIndex: number;
  monthLabel: string;
  mid: number;
  low: number;
  high: number;
  thermalClass: ThermalClass;
}

export interface RadarData {
  refValues: RadarTuple;
  activeValues: RadarTuple;
}

export interface MatrixRow {
  id: WorkbenchSpeciesId;
  label: string;
  levels: MatrixLevelTuple;
}

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function scoreToLevel(score: number): MatrixLevel {
  if (score >= 3) return 'critical';
  if (score === 2) return 'high';
  if (score === 1) return 'moderate';
  return 'low';
}

export function computeTemporalSeries(
  climate: WorkbenchClimateId,
  species: WorkbenchSpeciesId,
  monthLabels: readonly string[]
): TemporalPoint[] {
  const sp = SPECIES_PROFILES[species];
  const curve = CLIMATE_LOAD_CURVE[climate];

  return curve.map((load, idx) => {
    const impact = load * sp.thermalSensitivity;
    const mid = Math.round(100 - impact * 17);
    const spread = Math.round(2.5 + impact * 6.5);
    const low = clamp(mid - spread, 68, 102);
    const high = clamp(mid + spread, 74, 106);
    const thermalClass: ThermalClass =
      impact >= 0.55 ? 'elevated' : impact >= 0.22 ? 'moderate' : 'neutral';

    return {
      monthIndex: idx,
      monthLabel: monthLabels[idx] ?? String(idx + 1),
      mid,
      low,
      high,
      thermalClass,
    };
  });
}

export function computeRadarData(
  climate: WorkbenchClimateId,
  species: WorkbenchSpeciesId
): RadarData {
  const sp = SPECIES_PROFILES[species];
  const severity = CLIMATE_SEVERITY[climate];
  const refValues = sp.baselineRadar;

  const energyShift = -Math.round(severity * sp.thermalSensitivity * 18);
  const proteinShift = -Math.round(severity * sp.thermalSensitivity * 14);
  const fiberShift = -Math.round(severity * sp.forageReliance * 12);
  const resilienceShift = -Math.round(severity * sp.thermalSensitivity * 22);
  const forageShift = -Math.round(severity * sp.forageReliance * 26);
  const monitorShift = Math.round(severity * (0.4 + sp.thermalSensitivity * 0.6) * 24);

  const activeValues: RadarTuple = [
    clamp(refValues[0] + energyShift, 32, 98),
    clamp(refValues[1] + proteinShift, 34, 98),
    clamp(refValues[2] + fiberShift, 34, 98),
    clamp(refValues[3] + resilienceShift, 28, 98),
    clamp(refValues[4] + forageShift, 24, 96),
    clamp(refValues[5] + monitorShift, 36, 98),
  ];

  return { refValues, activeValues };
}

export function computeMatrixRows(
  climate: WorkbenchClimateId,
  speciesLabels: Record<WorkbenchSpeciesId, string>
): MatrixRow[] {
  const climateBoost = CLIMATE_MATRIX_BOOST[climate];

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
      Math.round(
        profile.baseMatrix[2] + (climateBoost > 0.5 && profile.forageReliance > 0.7 ? 0.4 : 0)
      )
    );
    const bioAdj = Math.min(
      3,
      Math.round(profile.baseMatrix[3] + (climateBoost > 0.6 ? 0.35 : 0))
    );

    return {
      id,
      label: speciesLabels[id],
      levels: [
        scoreToLevel(stabilityAdj),
        scoreToLevel(thermalAdj),
        scoreToLevel(forageAdj),
        scoreToLevel(bioAdj),
      ],
    };
  });
}

export function temporalXPos(index: number): number {
  const innerW = TEMPORAL_CHART.width - TEMPORAL_CHART.pad.left - TEMPORAL_CHART.pad.right;
  return TEMPORAL_CHART.pad.left + (index / 11) * innerW;
}

export function temporalYPos(value: number): number {
  const innerH = TEMPORAL_CHART.height - TEMPORAL_CHART.pad.top - TEMPORAL_CHART.pad.bottom;
  return (
    TEMPORAL_CHART.pad.top +
    ((TEMPORAL_CHART.yMax - value) / (TEMPORAL_CHART.yMax - TEMPORAL_CHART.yMin)) * innerH
  );
}

export function buildTemporalBandPath(series: readonly TemporalPoint[]): string {
  const upper = series
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${temporalXPos(i).toFixed(1)} ${temporalYPos(p.high).toFixed(1)}`)
    .join(' ');
  const lower = [...series]
    .reverse()
    .map((p, i) => {
      const origIdx = series.length - 1 - i;
      return `L ${temporalXPos(origIdx).toFixed(1)} ${temporalYPos(p.low).toFixed(1)}`;
    })
    .join(' ');
  return `${upper} ${lower} Z`;
}

export function buildTemporalMidPath(series: readonly TemporalPoint[]): string {
  return series
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${temporalXPos(i).toFixed(1)} ${temporalYPos(p.mid).toFixed(1)}`)
    .join(' ');
}

export function radarPoint(axisIndex: number, value: number): { x: number; y: number } {
  const angle = -Math.PI / 2 + (axisIndex * 2 * Math.PI) / 6;
  const r = (value / 100) * RADAR_CHART.maxRadius;
  return {
    x: RADAR_CHART.cx + Math.cos(angle) * r,
    y: RADAR_CHART.cy + Math.sin(angle) * r,
  };
}

export function toRadarPolygon(vals: readonly number[]): string {
  return vals
    .map((v, i) => {
      const pt = radarPoint(i, v);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');
}
