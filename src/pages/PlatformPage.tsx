import React from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { ImageFrame } from '../components/ImageFrame';
import { PageHeroBackdrop } from '../components/PageHeroBackdrop';
import { FIELD_PHOTOS } from '../data/assets';
import { TranslationBundle } from '../i18n';
import { InternalLink } from '../components/InternalLink';
import { PageId } from '../types';

interface PlatformPageProps {
  t: TranslationBundle;
  onNavigate: (page: PageId) => void;
}

export const PlatformPage: React.FC<PlatformPageProps> = ({ t, onNavigate }) => {
  const modulePhotos: Record<string, string> = {
    livestock: FIELD_PHOTOS.dairyCowPortrait,
    nutrition: FIELD_PHOTOS.dairyForageFeeding,
    crops: FIELD_PHOTOS.tractorTillage,
    intelligence: FIELD_PHOTOS.digitalTwinStanding,
    finance: FIELD_PHOTOS.dairyBarnCorridor,
  };

  return (
    <div>
      {/* Dark Institutional Header */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#061430] py-16 text-white sm:py-24">
        <PageHeroBackdrop src={FIELD_PHOTOS.heroBarnAlley} positionClass="object-center" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="editorial-kicker-dark">
              {t.platformPage.kicker}
            </p>
            <h1 className="mt-2.5 font-editorial text-4xl font-medium tracking-[-0.012em] text-[#FAFAF8] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.07] [text-wrap:balance]">
              {t.platformPage.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              {t.platformPage.lead}
            </p>
          </div>

          {/* Development Status Legend */}
          <div className="mt-10 border-t border-white/15 pt-6">
            <p className="font-display text-[11px] font-medium tracking-[0.06em] text-slate-400 uppercase rtl:tracking-normal">
              {t.platformPage.statusLegendTitle}
            </p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8 text-sm">
              <div className="flex items-center gap-2 text-[#FAFAF8] font-medium">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C9B182]" aria-hidden="true" />
                <span>{t.platformPage.statusLegendOperational}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300 font-medium">
                <Clock className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>{t.platformPage.statusLegendDevelopment}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAF8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-px border border-slate-200 bg-slate-200">
            {t.platformPage.modules.map((mod) => {
              const isOp = mod.status === 'operational';
              return (
                <article
                  key={mod.id}
                  className="bg-white"
                >
                  <div className="grid lg:grid-cols-12">
                    <div className="p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 text-xs">
                          <span className="font-mono-data font-semibold text-slate-500 tabular-nums">
                            {mod.code}
                          </span>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <span
                            className={`inline-flex items-center gap-1.5 font-semibold ${
                              isOp ? 'text-[#0A2558]' : 'text-[#7B633A]'
                            }`}
                          >
                            {isOp ? (
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>{mod.statusLabel}</span>
                          </span>
                        </div>

                        <h2 className="mt-3 font-editorial text-2xl font-medium text-[#0F172A] sm:text-3xl">
                          {mod.title}
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-slate-600">
                          {mod.summary}
                        </p>

                        <ul className="mt-6 grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2">
                          {mod.capabilities.map((cap) => (
                            <li
                              key={cap}
                              className="flex items-start gap-2.5 bg-[#FAFAF8] p-3.5 text-xs leading-relaxed text-slate-700"
                            >
                              <span className="mt-2 h-px w-2.5 shrink-0 bg-[#7B633A]" aria-hidden="true" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs text-slate-500">{mod.roadmapNote}</p>
                        {mod.pageTarget && (
                          <InternalLink
                            to={mod.pageTarget}
                            onNavigate={onNavigate}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2558] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                          >
                            <span>{t.common.learnMore}</span>
                            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                          </InternalLink>
                        )}
                      </div>
                    </div>

                    <div className="border-t lg:border-t-0 lg:border-s border-slate-200 bg-slate-50 lg:col-span-5">
                      <ImageFrame
                        src={modulePhotos[mod.id]}
                        alt={mod.title}
                        aspectClass="aspect-[16/11] lg:h-full"
                        imgClassName={
                          mod.id === 'livestock'
                            ? 'object-cover object-[50%_28%]'
                            : 'object-cover object-center'
                        }
                        className="h-full"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 border-t border-slate-200 pt-5 text-xs leading-relaxed text-slate-600">
            {t.platformPage.transparencyNote}
          </div>
        </div>
      </section>
    </div>
  );
};
