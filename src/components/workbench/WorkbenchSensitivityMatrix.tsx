import React from 'react';
import { MATRIX_GLYPHS, type MatrixLevel } from '../../data/scientificWorkbench';
import type { Phase7Bundle, WorkbenchSpeciesId } from '../../i18n/phase7/types';
import type { MatrixRow } from '../../lib/scientificWorkbenchModel';

interface WorkbenchSensitivityMatrixProps {
  workbench: Phase7Bundle['workbench'];
  rows: readonly MatrixRow[];
  selectedSpecies: WorkbenchSpeciesId;
  onSelectSpecies: (id: WorkbenchSpeciesId) => void;
}

function levelBadgeClass(level: MatrixLevel): string {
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
}

export const WorkbenchSensitivityMatrix: React.FC<WorkbenchSensitivityMatrixProps> = ({
  workbench,
  rows,
  selectedSpecies,
  onSelectSpecies,
}) => {
  return (
    <div className="min-w-0 max-w-full bg-[#040D20] p-5 sm:p-7 lg:col-span-6">
      <h3 className="font-editorial text-xl font-medium tracking-[-0.01em] text-[#FAFAF8]">
        {workbench.matrixTitle}
      </h3>
      <p className="mt-1 text-xs text-slate-400">{workbench.matrixSubtitle}</p>

      <div className="mt-4 max-w-full overflow-x-auto">
        <table className="w-full border-collapse text-start text-xs">
          <thead>
            <tr className="border-b border-white/15 font-mono-data text-[10px] text-slate-400 uppercase">
              <th className="py-2.5 pe-3 text-start font-medium">{workbench.speciesLabel}</th>
              {workbench.matrixColumns.map((col) => (
                <th key={col} className="px-2 py-2.5 text-start font-medium">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((row) => {
              const isSelected = row.id === selectedSpecies;
              return (
                <tr
                  key={row.id}
                  onClick={() => onSelectSpecies(row.id)}
                  className={`cursor-pointer transition-colors ${
                    isSelected ? 'bg-[#0A2558]/70' : 'hover:bg-white/[0.04]'
                  }`}
                >
                  <td
                    className={`py-2.5 pe-3 font-medium ${
                      isSelected ? 'text-[#C9B182]' : 'text-slate-200'
                    }`}
                  >
                    {row.label}
                  </td>
                  {row.levels.map((lv, ci) => (
                    <td
                      key={`${row.id}-${ci}`}
                      className={`px-2 py-2.5 font-mono-data text-[11px] whitespace-nowrap ${levelBadgeClass(lv)}`}
                    >
                      <span className="me-1.5" aria-hidden="true">
                        {MATRIX_GLYPHS[lv]}
                      </span>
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
  );
};
