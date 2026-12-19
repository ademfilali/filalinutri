import React, { useState } from 'react';
import { ApproachNode } from '../i18n/types';

interface ApproachDiagramProps {
  nodes: ApproachNode[];
  instruction: string;
  coreLabel: string;
  inputsLabel: string;
  outputsLabel: string;
}

const NODE_COORDS: { x: number; y: number }[] = [
  { x: 260, y: 58 },  // Top center
  { x: 454, y: 184 }, // Top right
  { x: 392, y: 374 }, // Bottom right
  { x: 128, y: 374 }, // Bottom left
  { x: 66, y: 184 },  // Top left
];

export const ApproachDiagram: React.FC<ApproachDiagramProps> = ({
  nodes,
  instruction,
  coreLabel,
  inputsLabel,
  outputsLabel,
}) => {
  const [activeId, setActiveId] = useState<string>(nodes[0]?.id ?? 'engineering');
  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
      {/* Architectural SVG Diagram */}
      <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <p className="mb-3 text-xs text-slate-500">{instruction}</p>
        <div dir="ltr">
          <svg
            viewBox="0 0 520 440"
            className="w-full h-auto select-none"
            role="img"
            aria-label="FilaliNutri Integrated Five-Discipline Architecture"
          >
          {/* Outer orbital ring */}
          <circle
            cx="260"
            cy="232"
            r="158"
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle
            cx="260"
            cy="232"
            r="84"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1"
          />

          {/* Connection lines from hub to nodes */}
          {nodes.map((node, idx) => {
            const pos = NODE_COORDS[idx] ?? { x: 260, y: 232 };
            const isSelected = node.id === activeNode.id;
            return (
              <line
                key={`line-${node.id}`}
                x1="260"
                y1="232"
                x2={pos.x}
                y2={pos.y}
                stroke={isSelected ? '#0A2558' : '#CBD5E1'}
                strokeWidth={isSelected ? '2.2' : '1.2'}
              />
            );
          })}

          {/* Central FILALINUTRI Core */}
          <circle
            cx="260"
            cy="232"
            r="56"
            fill="#0A2558"
            stroke="#9A6B2F"
            strokeWidth="2"
          />
          <text
            x="260"
            y="227"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11.5"
            fontWeight="700"
            letterSpacing="1.8"
          >
            FILALINUTRI
          </text>
          <text
            x="260"
            y="245"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="8.5"
            fontWeight="500"
          >
            {coreLabel}
          </text>

          {/* Interactive Discipline Nodes */}
          {nodes.map((node, idx) => {
            const pos = NODE_COORDS[idx] ?? { x: 260, y: 232 };
            const isSelected = node.id === activeNode.id;
            return (
              <g
                key={node.id}
                transform={`translate(${pos.x}, ${pos.y})`}
                onClick={() => setActiveId(node.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
                aria-pressed={isSelected}
              >
                <circle
                  cx="0"
                  cy="0"
                  r="40"
                  fill={isSelected ? '#0A2558' : '#FAFAF8'}
                  stroke={isSelected ? '#9A6B2F' : '#94A3B8'}
                  strokeWidth={isSelected ? '2.2' : '1.2'}
                />
                <text
                  x="0"
                  y="-6"
                  textAnchor="middle"
                  fill={isSelected ? '#E2E8F0' : '#9A6B2F'}
                  fontSize="10"
                  fontWeight="600"
                >
                  {node.index}
                </text>
                <text
                  x="0"
                  y="11"
                  textAnchor="middle"
                  fill={isSelected ? '#FFFFFF' : '#0F172A'}
                  fontSize="9.5"
                  fontWeight="600"
                >
                  {node.title.length > 18 ? `${node.title.slice(0, 16)}…` : node.title}
                </text>
              </g>
            );
          })}
          </svg>
        </div>
      </div>

      {/* Discipline Detail Inspector */}
      <div className="lg:col-span-6 space-y-3">
        {nodes.map((node) => {
          const isSelected = node.id === activeNode.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              className={`w-full rounded-lg border p-4 text-start transition-colors ${
                isSelected
                  ? 'border-[#0A2558] bg-white shadow-sm'
                  : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300 hover:bg-white'
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-base font-semibold text-[#0F172A]">
                  <span className="font-mono-data text-xs text-[#9A6B2F] me-2.5">{node.index}.</span>
                  {node.title}
                </h3>
              </div>
              {isSelected && (
                <div className="mt-2.5 space-y-2.5 border-t border-slate-100 pt-2.5">
                  <p className="text-sm leading-relaxed text-slate-600">{node.summary}</p>
                  <div className="grid gap-2 sm:grid-cols-2 text-xs">
                    <div className="rounded bg-slate-50 px-3 py-2 border border-slate-100">
                      <span className="block font-mono-data text-[11px] text-slate-500">
                        {inputsLabel}
                      </span>
                      <span className="mt-0.5 block text-slate-700">{node.inputs}</span>
                    </div>
                    <div className="rounded bg-slate-50 px-3 py-2 border border-slate-100">
                      <span className="block font-mono-data text-[11px] text-[#9A6B2F]">
                        {outputsLabel}
                      </span>
                      <span className="mt-0.5 block text-slate-700">{node.outputs}</span>
                    </div>
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
