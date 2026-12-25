import React, { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { AcademicRegionId, Phase7Bundle } from '../i18n/phase7/types';

interface AcademicNetworkSectionProps {
  copy: Phase7Bundle['academicNetwork'];
}

const REGION_ORDER: AcademicRegionId[] = ['all', 'france', 'usa', 'europe', 'tunisia'];

export const AcademicNetworkSection: React.FC<AcademicNetworkSectionProps> = ({ copy }) => {
  const [region, setRegion] = useState<AcademicRegionId>('all');

  const filtered = useMemo(
    () =>
      region === 'all'
        ? copy.institutions
        : copy.institutions.filter((inst) => inst.region === region),
    [region, copy.institutions]
  );

  return (
    <section
      id="academic-network"
      className="border-b border-slate-200 bg-[#FAFAF8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Region Filter */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono-data text-xs tracking-[0.14em] text-[#9A6B2F] uppercase rtl:tracking-normal">
              {copy.kicker}
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1] [text-wrap:balance]">
              {copy.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {copy.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-px border border-slate-300 bg-slate-300" role="tablist" aria-label={copy.filterLabel}>
            {REGION_ORDER.map((id) => {
              const active = id === region;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRegion(id)}
                  className={`min-h-[40px] px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#061430] font-semibold text-white'
                      : 'bg-white text-slate-700 hover:bg-[#FAFAF8] hover:text-[#0A2558]'
                  }`}
                >
                  {copy.regionFilters[id]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Institutions Hairline Grid — Text & Official Links Only (No University Logos) */}
        <div className="mt-10 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((inst) => (
            <article
              key={inst.id}
              className="flex flex-col justify-between bg-white p-6 transition-colors hover:bg-[#FAFAF8]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <span className="font-mono-data text-[10px] tracking-[0.1em] text-[#9A6B2F] uppercase rtl:tracking-normal">
                    {inst.countryLabel}
                  </span>
                  <span className="font-mono-data text-[10px] text-slate-500">
                    {inst.classification}
                  </span>
                </div>

                <h3 className="mt-4 font-editorial text-2xl font-semibold leading-snug text-[#0A2558]">
                  {inst.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-slate-700">
                  {inst.department}
                </p>

                <div className="mt-4 border-t border-slate-100 pt-3">
                  <p className="font-mono-data text-[10px] tracking-[0.08em] text-slate-500 uppercase rtl:tracking-normal">
                    {copy.departmentLabel}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {inst.focus}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4">
                <a
                  href={inst.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A2558] hover:underline underline-offset-4"
                >
                  <span>{copy.websiteLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* 4-Way Relationship Classification */}
        <div className="mt-12">
          <p className="font-mono-data text-xs tracking-[0.12em] text-slate-500 uppercase rtl:tracking-normal">
            {copy.distinctionHeading}
          </p>
          <div className="mt-4 grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {copy.distinctions.map((item) => (
              <div key={item.code} className="bg-white p-5">
                <span className="font-mono-data text-xs font-semibold text-[#9A6B2F] tabular-nums">
                  {item.code}
                </span>
                <h4 className="mt-1.5 font-display text-sm font-bold text-[#0F172A]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500">
          {copy.noLogoNotice}
        </p>
      </div>
    </section>
  );
};
