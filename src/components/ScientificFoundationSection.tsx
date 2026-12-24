import React from 'react';
import type { Phase5Bundle } from '../i18n/phase5';

interface ScientificFoundationSectionProps {
  copy: Phase5Bundle['scienceFoundation'];
}

export const ScientificFoundationSection: React.FC<ScientificFoundationSectionProps> = ({
  copy,
}) => {
  return (
    <section className="border-b border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="font-mono-data text-xs tracking-[0.12em] text-[#9A6B2F] uppercase rtl:tracking-normal">
            {copy.kicker}
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1] [text-wrap:balance]">
            {copy.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {copy.subtitle}
          </p>
        </div>

        {/* Complementary Nutritional Systems Comparison */}
        <p className="mt-8 border-y border-slate-200 py-3 text-xs leading-relaxed text-slate-600">
          {copy.complementaryNote}
        </p>

        <div className="mt-8 grid gap-px border border-slate-200 bg-slate-200 lg:grid-cols-2">
          {/* INRAE 2018 */}
          <article className="bg-[#FAFAF8] p-6 sm:p-8">
            <p className="font-mono-data text-[11px] text-[#9A6B2F]">
              {copy.inraeMeta}
            </p>
            <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#0A2558]">
              {copy.inraeTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {copy.inraeBody}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              {copy.inraeScope}
            </p>
            <ul className="mt-5 grid gap-2 border-t border-slate-200 pt-4 sm:grid-cols-2">
              {copy.inraeUnits.map((unit) => (
                <li
                  key={unit}
                  className="font-mono-data text-xs text-[#0F172A]"
                >
                  <span className="me-1.5 text-[#9A6B2F]" aria-hidden="true">·</span>
                  {unit}
                </li>
              ))}
            </ul>
          </article>

          {/* NASEM 2021 */}
          <article className="bg-[#FAFAF8] p-6 sm:p-8">
            <p className="font-mono-data text-[11px] text-[#9A6B2F]">
              {copy.neMeta}
            </p>
            <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#0A2558]">
              {copy.neTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {copy.neBody}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              {copy.neScope}
            </p>
            <ul className="mt-5 grid gap-2 border-t border-slate-200 pt-4 sm:grid-cols-2">
              {copy.neUnits.map((unit) => (
                <li
                  key={unit}
                  className="font-mono-data text-xs text-[#0F172A]"
                >
                  <span className="me-1.5 text-[#9A6B2F]" aria-hidden="true">·</span>
                  {unit}
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* 4-Layer Nutritional Modeling Architecture */}
        <div className="mt-12">
          <h3 className="font-mono-data text-xs tracking-[0.12em] text-slate-500 uppercase rtl:tracking-normal">
            {copy.architectureHeading}
          </h3>
          <div className="mt-4 grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {copy.architectureLayers.map((layer) => (
              <div key={layer.index} className="bg-white p-5 sm:p-6">
                <span className="font-mono-data text-xs text-[#9A6B2F] tabular-nums">
                  {layer.index}
                </span>
                <h4 className="mt-1.5 font-display text-sm font-bold text-[#0F172A]">
                  {layer.title}
                </h4>
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-600">
                  {layer.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-px w-2 shrink-0 bg-slate-400" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Henderson Statistical Methodology Plate (Dark Scientific Research Surface) */}
        <div className="mt-12 border border-[#0A2558]/20 bg-[#061430] p-6 text-white sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono-data text-[11px] tracking-[0.12em] text-[#D4A359] uppercase rtl:tracking-normal">
                {copy.hendersonKicker}
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#FAFAF8] sm:text-3xl [text-wrap:balance]">
                {copy.hendersonTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {copy.hendersonIntro}
              </p>
              <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-400">
                {copy.hendersonHonestyNote}
              </p>
            </div>

            <div className="space-y-5 lg:col-span-7">
              {/* Strictly LTR mathematical notation plates */}
              <div dir="ltr" className="border border-white/15 bg-[#040D20] p-5">
                <p className="font-mono-data text-[10px] tracking-[0.12em] text-[#D4A359] uppercase">
                  {copy.hendersonModelLabel}
                </p>
                <p className="mt-3 text-center font-editorial text-2xl tracking-wide text-[#FAFAF8] sm:text-3xl">
                  <strong className="font-semibold italic">y</strong>
                  <span className="mx-2 text-slate-400">=</span>
                  <strong className="font-semibold">X</strong>
                  <span className="italic">β</span>
                  <span className="mx-2 text-slate-400">+</span>
                  <strong className="font-semibold">Z</strong>
                  <strong className="font-semibold italic">u</strong>
                  <span className="mx-2 text-slate-400">+</span>
                  <strong className="font-semibold italic">e</strong>
                </p>
              </div>

              <div dir="ltr" className="overflow-x-auto border border-white/15 bg-[#040D20] p-5">
                <p className="font-mono-data text-[10px] tracking-[0.12em] text-[#D4A359] uppercase">
                  {copy.hendersonMmeLabel}
                </p>
                <div className="mt-4 flex min-w-[380px] items-center justify-center gap-3 font-editorial text-base text-[#FAFAF8] sm:text-lg">
                  {/* Coefficient Matrix */}
                  <div className="grid grid-cols-2 gap-x-5 gap-y-2 border-x border-slate-400 px-3 py-2 text-center">
                    <span>
                      <strong>X</strong>&prime;<strong>R</strong>
                      <sup className="text-[11px]">−1</sup>
                      <strong>X</strong>
                    </span>
                    <span>
                      <strong>X</strong>&prime;<strong>R</strong>
                      <sup className="text-[11px]">−1</sup>
                      <strong>Z</strong>
                    </span>
                    <span>
                      <strong>Z</strong>&prime;<strong>R</strong>
                      <sup className="text-[11px]">−1</sup>
                      <strong>X</strong>
                    </span>
                    <span>
                      <strong>Z</strong>&prime;<strong>R</strong>
                      <sup className="text-[11px]">−1</sup>
                      <strong>Z</strong> + <strong>G</strong>
                      <sup className="text-[11px]">−1</sup>
                    </span>
                  </div>
                  {/* Unknowns Vector */}
                  <div className="grid grid-rows-2 gap-y-2 border-x border-slate-400 px-3 py-2 text-center italic">
                    <span>β̂</span>
                    <span>
                      <strong className="not-italic">û</strong>
                    </span>
                  </div>
                  <span className="text-slate-400">=</span>
                  {/* RHS Vector */}
                  <div className="grid grid-rows-2 gap-y-2 border-x border-slate-400 px-3 py-2 text-center">
                    <span>
                      <strong>X</strong>&prime;<strong>R</strong>
                      <sup className="text-[11px]">−1</sup>
                      <strong>y</strong>
                    </span>
                    <span>
                      <strong>Z</strong>&prime;<strong>R</strong>
                      <sup className="text-[11px]">−1</sup>
                      <strong>y</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Mathematical Term Definitions */}
              <dl className="grid gap-x-6 gap-y-2.5 pt-1 sm:grid-cols-2">
                {copy.hendersonTerms.map((term) => (
                  <div key={term.symbol} className="flex items-baseline gap-2.5 text-xs">
                    <dt
                      dir="ltr"
                      className="font-mono-data w-10 shrink-0 font-semibold text-[#D4A359]"
                    >
                      {term.symbol}
                    </dt>
                    <dd className="leading-relaxed text-slate-300">{term.meaning}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Cross-Cutting Scientific Constraints */}
        <div className="mt-10">
          <h3 className="font-mono-data text-xs tracking-[0.12em] text-slate-500 uppercase rtl:tracking-normal">
            {copy.dimensionsHeading}
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.dimensions.map((dim) => (
              <div key={dim.title} className="border-t border-slate-300 pt-4">
                <h4 className="font-display text-sm font-semibold text-[#0F172A]">
                  {dim.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {dim.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Academic References */}
        <div className="mt-12 border-t border-slate-200 pt-8">
          <h3 className="font-mono-data text-xs tracking-[0.12em] text-slate-500 uppercase rtl:tracking-normal">
            {copy.referencesHeading}
          </h3>
          <ol className="mt-4 divide-y divide-slate-200 border border-slate-200 bg-[#FAFAF8]">
            {copy.references.map((ref, idx) => (
              <li key={ref.doi} className="grid gap-2 px-5 py-3.5 text-xs sm:grid-cols-12 sm:items-baseline">
                <span className="font-mono-data text-[#9A6B2F] tabular-nums sm:col-span-1">
                  [{idx + 1}]
                </span>
                <div className="sm:col-span-8">
                  <p className="leading-relaxed text-[#0F172A]">{ref.citation}</p>
                  <p className="mt-0.5 text-slate-500">{ref.scope}</p>
                </div>
                <a
                  href={`https://doi.org/${ref.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-data text-[11px] text-[#0A2558] hover:underline sm:col-span-3 sm:text-end"
                >
                  doi:{ref.doi}
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            {copy.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
};
