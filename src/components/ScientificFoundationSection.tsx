import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Phase5Bundle } from '../i18n/phase5';
import type { Phase7Bundle } from '../i18n/phase7/types';
import type { PageId } from '../types';
import { InternalLink } from './InternalLink';

interface ScientificFoundationSectionProps {
  copy: Phase5Bundle['scienceFoundation'];
  ipNotice?: Phase7Bundle['ipNotice'];
  scienceCta?: Phase7Bundle['scienceCta'];
  onNavigate?: (page: PageId) => void;
}

export const ScientificFoundationSection: React.FC<ScientificFoundationSectionProps> = ({
  copy,
  ipNotice,
  scienceCta,
  onNavigate,
}) => {
  return (
    <section className="border-b border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="editorial-kicker-light">
            {copy.kicker}
          </p>
          <h2 className="mt-2.5 font-editorial text-3xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08] [text-wrap:balance]">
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
            <p className="font-mono-data text-[11px] text-[#7B633A]">
              {copy.inraeMeta}
            </p>
            <h3 className="mt-2 font-editorial text-2xl font-medium text-[#0A2558]">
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
                  <span className="me-1.5 text-[#7B633A]" aria-hidden="true">·</span>
                  {unit}
                </li>
              ))}
            </ul>
          </article>

          {/* NASEM 2021 */}
          <article className="bg-[#FAFAF8] p-6 sm:p-8">
            <p className="font-mono-data text-[11px] text-[#7B633A]">
              {copy.neMeta}
            </p>
            <h3 className="mt-2 font-editorial text-2xl font-medium text-[#0A2558]">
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
                  <span className="me-1.5 text-[#7B633A]" aria-hidden="true">·</span>
                  {unit}
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* 4-Layer Nutritional Modeling Architecture */}
        <div className="mt-12">
          <h3 className="font-display text-xs font-medium tracking-[0.04em] text-slate-600 rtl:tracking-normal">
            {copy.architectureHeading}
          </h3>
          <div className="mt-4 grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {copy.architectureLayers.map((layer) => (
              <div key={layer.index} className="bg-white p-5 sm:p-6">
                <span className="font-mono-data text-xs text-[#7B633A] tabular-nums">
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

        {/* Henderson Conceptual Statistical Philosophy Plate (Dark Scientific Research Surface) */}
        <div className="mt-12 border border-[#0A2558]/20 bg-[#061430] p-6 text-white sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="editorial-kicker-dark">
                {copy.hendersonKicker}
              </p>
              <h3 className="mt-2.5 font-editorial text-2xl font-medium tracking-[-0.012em] text-[#FAFAF8] sm:text-3xl [text-wrap:balance]">
                {copy.hendersonTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {copy.hendersonIntro}
              </p>
              <p className="mt-5 border-t border-white/15 pt-4 text-xs leading-relaxed text-slate-300">
                {copy.hendersonHonestyNote}
              </p>
            </div>

            <div className="lg:col-span-7">
              <p className="editorial-kicker-dark">
                {copy.hendersonPrinciplesHeading}
              </p>
              <div className="mt-4 grid gap-px border border-white/15 bg-white/10 sm:grid-cols-2">
                {copy.hendersonPrinciples.map((principle) => (
                  <article
                    key={principle.index}
                    className="flex flex-col justify-between bg-[#040D20] p-5"
                  >
                    <div>
                      <span className="font-mono-data text-[11px] text-[#C9B182] tabular-nums">
                        {principle.index}
                      </span>
                      <h4 className="mt-1.5 font-display text-sm font-semibold text-[#FAFAF8]">
                        {principle.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        {principle.detail}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Cross-Cutting Scientific Constraints */}
        <div className="mt-10">
          <h3 className="font-display text-xs font-medium tracking-[0.04em] text-slate-600 rtl:tracking-normal">
            {copy.dimensionsHeading}
          </h3>
          <div className="mt-4 grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {copy.dimensions.map((dim) => (
              <div key={dim.title} className="bg-[#FAFAF8] p-5">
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

        {/* Confidentiality & Attribution Footnote + Workbench CTA */}
        <div className="mt-10 border-t border-slate-200 pt-6 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl space-y-1.5">
            {ipNotice && (
              <p className="font-display text-[11px] font-medium tracking-[0.04em] text-[#7B633A] rtl:tracking-normal">
                {ipNotice.heading}
              </p>
            )}
            <p className="text-xs leading-relaxed text-slate-600">
              {ipNotice ? ipNotice.body : copy.disclaimer}
            </p>
            {ipNotice && (
              <p className="text-[11px] leading-relaxed text-slate-500">
                {copy.disclaimer}
              </p>
            )}
          </div>

          {scienceCta && onNavigate && (
            <div className="shrink-0">
              <InternalLink
                to="science-technology"
                onNavigate={onNavigate}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#0A2558] bg-[#0A2558] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#133475]"
              >
                <span>{scienceCta.label}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </InternalLink>
              <p className="mt-1.5 max-w-xs text-[11px] leading-snug text-slate-500">
                {scienceCta.hint}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
