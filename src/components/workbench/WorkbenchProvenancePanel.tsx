import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { LAYER_IDS } from '../../data/scientificWorkbench';
import type { DataLayerId, Phase7Bundle } from '../../i18n/phase7/types';

interface WorkbenchProvenancePanelProps {
  workbench: Phase7Bundle['workbench'];
  activeLayer: DataLayerId;
  onSelectLayer: (layer: DataLayerId) => void;
}

function layerColorClass(layer: DataLayerId): string {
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
}

export const WorkbenchProvenancePanel: React.FC<WorkbenchProvenancePanelProps> = ({
  workbench,
  activeLayer,
  onSelectLayer,
}) => {
  return (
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
              onClick={() => onSelectLayer(id)}
              className={`min-h-[42px] px-2.5 py-2 text-start text-[11px] transition-colors ${
                isActive
                  ? 'bg-[#0A2558] font-semibold text-white'
                  : 'bg-[#061430] text-slate-400 hover:text-slate-200'
              }`}
            >
              <span
                className={`block font-mono-data text-[9px] uppercase ${
                  isActive ? 'text-[#C9B182]' : 'text-slate-500'
                }`}
              >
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
  );
};
