import React from 'react';
import { VERIFIED_CONTACT } from '../data/assets';
import { LANGUAGES, TranslationBundle, VALID_LANGUAGES, buildRoutePath } from '../i18n';
import { shouldInterceptClick } from '../lib/routing';
import { LanguageCode, PageId } from '../types';
import { BrandMark } from './BrandMark';
import { InternalLink } from './InternalLink';

interface FooterProps {
  lang: LanguageCode;
  currentPage: PageId;
  t: TranslationBundle;
  onNavigate: (page: PageId) => void;
  onChangeLanguage: (lang: LanguageCode) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  currentPage,
  t,
  onNavigate,
  onChangeLanguage,
}) => {
  return (
    <footer className="border-t border-slate-800 bg-[#061430] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <InternalLink
              to="home"
              onNavigate={onNavigate}
              aria-label="FILALINUTRI Home"
              className="inline-flex items-center focus-visible:rounded-md"
            >
              <BrandMark variant="dark" size="sm" />
            </InternalLink>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {t.footer.positioning}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              {t.meta.tagline}
            </p>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-medium tracking-[0.06em] text-white uppercase rtl:tracking-normal">
              {t.footer.navigationTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  { id: 'home', label: t.nav.home },
                  { id: 'about', label: t.nav.about },
                  { id: 'international', label: t.nav.international },
                  { id: 'founder', label: t.nav.founder },
                  { id: 'contact', label: t.nav.contact },
                ] as { id: PageId; label: string }[]
              ).map((item) => (
                <li key={item.id}>
                  <InternalLink
                    to={item.id}
                    onNavigate={onNavigate}
                    className="text-start text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </InternalLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform & Science Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-medium tracking-[0.06em] text-white uppercase rtl:tracking-normal">
              {t.footer.solutionsTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  { id: 'platform', label: t.nav.platform },
                  { id: 'livestock', label: t.nav.livestock },
                  { id: 'nutrition', label: t.nav.nutrition },
                  { id: 'crops-forage', label: t.nav.cropsForage },
                  { id: 'science-technology', label: t.nav.science },
                ] as { id: PageId; label: string }[]
              ).map((item) => (
                <li key={item.id}>
                  <InternalLink
                    to={item.id}
                    onNavigate={onNavigate}
                    className="text-start text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </InternalLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Languages */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-medium tracking-[0.06em] text-white uppercase rtl:tracking-normal">
              {t.footer.connectTitle}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li>
                <a
                  href={`mailto:${VERIFIED_CONTACT.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {VERIFIED_CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={VERIFIED_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors font-mono-data text-xs"
                  dir="ltr"
                >
                  WhatsApp: {VERIFIED_CONTACT.whatsappDisplay}
                </a>
              </li>
              <li className="font-mono-data text-xs text-slate-400" dir="ltr">
                WeChat: {VERIFIED_CONTACT.wechatId}
              </li>
              <li className="pt-1 flex flex-wrap gap-4 text-xs">
                <a
                  href={VERIFIED_CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-slate-600 underline-offset-4 hover:text-white"
                >
                  LinkedIn
                </a>
                <a
                  href={VERIFIED_CONTACT.portfolioEnUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-slate-600 underline-offset-4 hover:text-white"
                >
                  Portfolio (EN)
                </a>
                <a
                  href={VERIFIED_CONTACT.portfolioZhUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-slate-600 underline-offset-4 hover:text-white"
                >
                  中文履历
                </a>
              </li>
            </ul>

            <h3 className="mt-6 font-display text-xs font-medium tracking-[0.06em] text-white uppercase rtl:tracking-normal">
              {t.footer.languagesTitle}
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1.5 text-xs">
              {VALID_LANGUAGES.map((code) => (
                <a
                  key={code}
                  href={buildRoutePath(code, currentPage)}
                  hrefLang={LANGUAGES[code].htmlLang}
                  onClick={(e) => {
                    if (!shouldInterceptClick(e)) return;
                    e.preventDefault();
                    onChangeLanguage(code);
                  }}
                  className={`transition-colors ${
                    lang === code
                      ? 'font-semibold text-white underline underline-offset-4'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {LANGUAGES[code].nativeName}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800/90 pt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-slate-400">{t.footer.copyright}</p>
          <p className="text-xs text-slate-400 max-w-xl">{t.footer.nonEndorsement}</p>
        </div>
      </div>
    </footer>
  );
};
