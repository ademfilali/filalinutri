import React, { useState } from 'react';

interface RegionItem {
  name: string;
  focus: string;
}

interface WorldOutlookMapProps {
  regions: RegionItem[];
  note: string;
}

const REGION_MARKERS = [
  { id: 0, cx: 215, cy: 132, rx: 64, ry: 22 }, // North Africa
  { id: 1, cx: 245, cy: 235, rx: 78, ry: 58 }, // Sub-Saharan Africa
  { id: 2, cx: 404, cy: 158, rx: 14, ry: 12 }, // Qatar
  { id: 3, cx: 386, cy: 168, rx: 40, ry: 28 }, // GCC
  { id: 4, cx: 318, cy: 142, rx: 95, ry: 36 }, // Wider MENA / WANA
];

export const WorldOutlookMap: React.FC<WorldOutlookMapProps> = ({ regions, note }) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
      {/* Architectural Geographic Schematic */}
      <div dir="ltr" className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-700/70 bg-[#0A1D42] p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
          <span className="font-mono-data text-xs tracking-wider text-slate-300 uppercase">
            WANA · AFRICA · GCC AGRO-CLIMATIC CORRIDOR
          </span>
          <span className="font-mono-data text-xs text-[#D4A359]">15°W — 60°E</span>
        </div>

        <div className="my-4">
          <svg
            viewBox="0 0 560 340"
            className="w-full h-auto"
            role="img"
            aria-label="Geographical schematic covering North Africa, Sub-Saharan Africa, Qatar, GCC, and MENA"
          >
            {/* Graticule grid lines */}
            {[60, 120, 180, 240, 300].map((y) => (
              <line key={`lat-${y}`} x1="20" y1={y} x2="540" y2={y} stroke="#1E3A6E" strokeWidth="0.7" />
            ))}
            {[80, 160, 240, 320, 400, 480].map((x) => (
              <line key={`lon-${x}`} x1={x} y1="20" x2={x} y2="320" stroke="#1E3A6E" strokeWidth="0.7" />
            ))}

            {/* Simplified Continental Outlines (Africa, Europe South, Arabian Peninsula, Levant) */}
            {/* Europe / Mediterranean North Rim */}
            <path
              d="M125 65 L195 55 L265 68 L315 60 L365 78 L345 96 L280 92 L220 94 L165 88 Z"
              fill="#132B5C"
              stroke="#2D4F8E"
              strokeWidth="1"
            />
            {/* Africa */}
            <path
              d="M150 112 L215 104 L285 112 L310 124 L330 165 L355 202 L320 250 L295 305 L260 318 L235 280 L225 232 L182 210 L138 175 L134 135 Z"
              fill="#16346E"
              stroke="#3B62A8"
              strokeWidth="1.2"
            />
            {/* Arabian Peninsula & Levant */}
            <path
              d="M322 108 L368 106 L418 135 L435 162 L416 196 L364 205 L335 166 Z"
              fill="#16346E"
              stroke="#3B62A8"
              strokeWidth="1.2"
            />

            {/* Highlighted Regional Zones */}
            {REGION_MARKERS.map((m) => {
              const active = selectedIdx === m.id;
              return (
                <g
                  key={m.id}
                  onClick={() => setSelectedIdx(m.id)}
                  className="cursor-pointer"
                >
                  <ellipse
                    cx={m.cx}
                    cy={m.cy}
                    rx={m.rx}
                    ry={m.ry}
                    fill={active ? 'rgba(212, 163, 89, 0.25)' : 'rgba(148, 163, 184, 0.08)'}
                    stroke={active ? '#D4A359' : '#64748B'}
                    strokeWidth={active ? '1.8' : '0.9'}
                    strokeDasharray={active ? undefined : '3 3'}
                  />
                  <circle
                    cx={m.cx}
                    cy={m.cy}
                    r={active ? 5 : 3.5}
                    fill={active ? '#D4A359' : '#CBD5E1'}
                  />
                </g>
              );
            })}

            {/* Clean Coordinate Annotations */}
            <text x="195" y="136" fill="#E2E8F0" fontSize="9.5" fontWeight="600" textAnchor="middle">
              N. AFRICA
            </text>
            <text x="245" y="242" fill="#E2E8F0" fontSize="9.5" fontWeight="600" textAnchor="middle">
              SUB-SAHARAN AFRICA
            </text>
            <text x="415" y="148" fill="#FDE68A" fontSize="9" fontWeight="700">
              QATAR
            </text>
            <text x="385" y="185" fill="#E2E8F0" fontSize="9" fontWeight="600" textAnchor="middle">
              GCC
            </text>
            <text x="315" y="100" fill="#CBD5E1" fontSize="8.5" fontWeight="500" textAnchor="middle">
              WANA / MENA CORRIDOR
            </text>
          </svg>
        </div>

        <p className="text-xs leading-relaxed text-slate-400 border-t border-slate-700/60 pt-3">
          {note}
        </p>
      </div>

      {/* Interactive Regional List */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
        {regions.map((reg, idx) => {
          const active = selectedIdx === idx;
          return (
            <button
              key={reg.name}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-lg border p-4 text-start transition-colors ${
                active
                  ? 'border-[#D4A359] bg-[#0F2A5E] text-white'
                  : 'border-slate-700/70 bg-[#0A1D42]/70 text-slate-200 hover:border-slate-500'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-sm font-semibold text-white">
                  {reg.name}
                </span>
                <span className="font-mono-data text-xs text-[#D4A359]">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {reg.focus}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
