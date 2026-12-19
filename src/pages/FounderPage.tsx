import React from 'react';
import { ExternalLink, Mail, MessageSquare } from 'lucide-react';
import { ImageFrame } from '../components/ImageFrame';
import { BRAND_ASSETS, FIELD_PHOTOS, VERIFIED_CONTACT } from '../data/assets';
import { TranslationBundle } from '../i18n';
import { PageId } from '../types';

interface FounderPageProps {
  t: TranslationBundle;
  onNavigate: (page: PageId) => void;
}

export const FounderPage: React.FC<FounderPageProps> = ({ t, onNavigate }) => {
  return (
    <div>
      <section className="border-b border-slate-200 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <ImageFrame
                src={FIELD_PHOTOS.founderCorporate}
                alt={t.founderPage.galleryCaptions.corporate}
                caption={t.founderPage.galleryCaptions.corporate}
                aspectClass="aspect-[3/4]"
                imgClassName="object-cover object-center"
                priority
              />
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <img
                  src={BRAND_ASSETS.afLogo}
                  alt="AF — Adem Filali monogram"
                  referrerPolicy="no-referrer"
                  className="h-7 w-auto object-contain"
                />
                <span className="h-4 w-px bg-slate-300" aria-hidden="true" />
                <p className="font-mono-data text-xs tracking-wider text-[#9A6B2F] uppercase">
                  {t.founderPage.kicker}
                </p>
              </div>
              <h1 className="mt-3 font-editorial text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
                {t.founderPage.name}
              </h1>
              <p className="mt-2 text-base font-semibold text-[#0A2558]">
                {t.founderPage.role}
              </p>

              <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-lg">
                {t.founderPage.verifiedBio}
              </p>

              <div className="mt-8 border-t border-slate-200 pt-6">
                <h2 className="font-display text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  {t.founderPage.linksTitle}
                </h2>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={VERIFIED_CONTACT.portfolioEnUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-slate-200 bg-[#FAFAF8] px-4 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#0A2558]"
                  >
                    <span>{t.home.founderSection.portfolioEn}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={VERIFIED_CONTACT.portfolioZhUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-slate-200 bg-[#FAFAF8] px-4 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#0A2558]"
                  >
                    <span>{t.home.founderSection.portfolioZh}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={VERIFIED_CONTACT.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-slate-200 bg-[#FAFAF8] px-4 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#0A2558]"
                  >
                    <span>{t.home.founderSection.linkedin}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0A2558] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#133475]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.contactFounder}</span>
                </button>
                <a
                  href={VERIFIED_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:border-[#0A2558]"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[#FAFAF8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
            {t.founderPage.domainsTitle}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.founderPage.domains.map((dom) => (
              <div key={dom.title} className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-base font-bold text-[#0A2558]">
                  {dom.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {dom.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-editorial text-3xl font-semibold text-[#0F172A] sm:text-4xl">
              {t.founderPage.engagementTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t.founderPage.engagementBody}
            </p>
          </div>

          <div className="mt-10 grid max-w-4xl gap-8 md:grid-cols-2">
            <ImageFrame
              src={FIELD_PHOTOS.founderBarnLabCoat}
              alt={t.founderPage.galleryCaptions.barn}
              caption={t.founderPage.galleryCaptions.barn}
              aspectClass="aspect-[3/4]"
              imgClassName="object-cover object-center"
            />
            <ImageFrame
              src={FIELD_PHOTOS.founderFreestallInspection}
              alt={t.founderPage.galleryCaptions.freestall}
              caption={t.founderPage.galleryCaptions.freestall}
              aspectClass="aspect-[3/4]"
              imgClassName="object-cover object-center"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
