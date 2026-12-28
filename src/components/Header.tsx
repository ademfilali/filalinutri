import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { LANGUAGES, TranslationBundle, VALID_LANGUAGES, buildRoutePath } from '../i18n';
import { shouldInterceptClick } from '../lib/routing';
import { LanguageCode, PageId } from '../types';
import { BrandMark } from './BrandMark';
import { InternalLink } from './InternalLink';

interface HeaderProps {
  lang: LanguageCode;
  currentPage: PageId;
  t: TranslationBundle;
  overHero?: boolean;
  onNavigate: (page: PageId) => void;
  onChangeLanguage: (lang: LanguageCode) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  currentPage,
  t,
  overHero = false,
  onNavigate,
  onChangeLanguage,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'platform' | 'company' | 'lang' | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!overHero) {
      setIsScrolled(false);
      return;
    }
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [overHero]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const closeMenus = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  const isPlatformActive = ['platform', 'livestock', 'nutrition', 'crops-forage'].includes(currentPage);
  const isCompanyActive = ['about', 'founder', 'contact'].includes(currentPage);
  const isTransparent = overHero && !isScrolled && !mobileOpen && openDropdown === null;

  return (
    <header
      ref={headerRef}
      className={`${overHero ? 'fixed inset-x-0 top-0' : 'sticky top-0'} z-50 border-b transition-colors duration-200 ${
        isTransparent
          ? 'border-white/15 bg-transparent text-white'
          : 'border-slate-200/90 bg-white/95 text-[#0F172A] backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Wordmark + AF Logo */}
        <InternalLink
          to="home"
          onNavigate={onNavigate}
          onAfterNavigate={closeMenus}
          className="flex items-center focus-visible:rounded-md"
          aria-label="FILALINUTRI Home"
        >
          <BrandMark variant={isTransparent ? 'dark' : 'light'} />
        </InternalLink>

        {/* Zone 2: Concise Single-Line Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          <InternalLink
            to="home"
            onNavigate={onNavigate}
            onAfterNavigate={closeMenus}
            className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors py-1 border-b-2 ${
              isTransparent
                ? currentPage === 'home'
                  ? 'border-[#C9B182] text-white'
                  : 'border-transparent text-white/85 hover:text-white'
                : currentPage === 'home'
                  ? 'border-[#0A2558] text-[#0A2558]'
                  : 'border-transparent text-slate-600 hover:text-[#0A2558]'
            }`}
          >
            {t.nav.home}
          </InternalLink>

          {/* Platform Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'platform' ? null : 'platform')}
              aria-expanded={openDropdown === 'platform'}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-sm font-medium transition-colors py-1 border-b-2 ${
                isTransparent
                  ? isPlatformActive
                    ? 'border-[#C9B182] text-white'
                    : 'border-transparent text-white/85 hover:text-white'
                  : isPlatformActive
                    ? 'border-[#0A2558] text-[#0A2558]'
                    : 'border-transparent text-slate-600 hover:text-[#0A2558]'
              }`}
            >
              <span>{t.nav.platformGroup}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openDropdown === 'platform' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {openDropdown === 'platform' && (
              <div className="absolute start-0 top-full mt-2 w-60 rounded-lg border border-slate-200 bg-white py-2 shadow-lg">
                {(
                  [
                    { id: 'platform', label: t.nav.platform },
                    { id: 'livestock', label: t.nav.livestock },
                    { id: 'nutrition', label: t.nav.nutrition },
                    { id: 'crops-forage', label: t.nav.cropsForage },
                  ] as { id: PageId; label: string }[]
                ).map((item) => (
                  <InternalLink
                    key={item.id}
                    to={item.id}
                    onNavigate={onNavigate}
                    onAfterNavigate={closeMenus}
                    className={`flex w-full items-center px-4 py-2.5 text-start text-sm transition-colors ${
                      currentPage === item.id
                        ? 'bg-slate-50 font-semibold text-[#0A2558]'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#0A2558]'
                    }`}
                  >
                    {item.label}
                  </InternalLink>
                ))}
              </div>
            )}
          </div>

          <InternalLink
            to="science-technology"
            onNavigate={onNavigate}
            onAfterNavigate={closeMenus}
            className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors py-1 border-b-2 ${
              isTransparent
                ? currentPage === 'science-technology'
                  ? 'border-[#C9B182] text-white'
                  : 'border-transparent text-white/85 hover:text-white'
                : currentPage === 'science-technology'
                  ? 'border-[#0A2558] text-[#0A2558]'
                  : 'border-transparent text-slate-600 hover:text-[#0A2558]'
            }`}
          >
            {t.nav.science}
          </InternalLink>

          <InternalLink
            to="international"
            onNavigate={onNavigate}
            onAfterNavigate={closeMenus}
            className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors py-1 border-b-2 ${
              isTransparent
                ? currentPage === 'international'
                  ? 'border-[#C9B182] text-white'
                  : 'border-transparent text-white/85 hover:text-white'
                : currentPage === 'international'
                  ? 'border-[#0A2558] text-[#0A2558]'
                  : 'border-transparent text-slate-600 hover:text-[#0A2558]'
            }`}
          >
            {t.nav.international}
          </InternalLink>

          {/* Company Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'company' ? null : 'company')}
              aria-expanded={openDropdown === 'company'}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-sm font-medium transition-colors py-1 border-b-2 ${
                isTransparent
                  ? isCompanyActive
                    ? 'border-[#C9B182] text-white'
                    : 'border-transparent text-white/85 hover:text-white'
                  : isCompanyActive
                    ? 'border-[#0A2558] text-[#0A2558]'
                    : 'border-transparent text-slate-600 hover:text-[#0A2558]'
              }`}
            >
              <span>{t.nav.companyGroup}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openDropdown === 'company' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {openDropdown === 'company' && (
              <div className="absolute start-0 top-full mt-2 w-56 rounded-lg border border-slate-200 bg-white py-2 shadow-lg">
                {(
                  [
                    { id: 'about', label: t.nav.about },
                    { id: 'founder', label: t.nav.founder },
                    { id: 'contact', label: t.nav.contact },
                  ] as { id: PageId; label: string }[]
                ).map((item) => (
                  <InternalLink
                    key={item.id}
                    to={item.id}
                    onNavigate={onNavigate}
                    onAfterNavigate={closeMenus}
                    className={`flex w-full items-center px-4 py-2.5 text-start text-sm transition-colors ${
                      currentPage === item.id
                        ? 'bg-slate-50 font-semibold text-[#0A2558]'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#0A2558]'
                    }`}
                  >
                    {item.label}
                  </InternalLink>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Language Selector + Primary Action CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'lang' ? null : 'lang')}
              aria-label={t.nav.languageLabel}
              aria-expanded={openDropdown === 'lang'}
              className={`inline-flex h-10 items-center gap-1.5 rounded-md border px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isTransparent
                  ? 'border-white/25 bg-white/10 text-white backdrop-blur-sm hover:border-white/45 hover:bg-white/20'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-[#0A2558]'
              }`}
            >
              <Globe className={`h-3.5 w-3.5 ${isTransparent ? 'text-[#C9B182]' : 'text-[#0A2558]'}`} aria-hidden="true" />
              <span>{LANGUAGES[lang].nativeName}</span>
              <ChevronDown className={`h-3 w-3 ${isTransparent ? 'text-white/70' : 'text-slate-400'}`} aria-hidden="true" />
            </button>
            {openDropdown === 'lang' && (
              <div className="absolute end-0 top-full mt-2 w-44 rounded-lg border border-slate-200 bg-white py-1.5 shadow-lg">
                {VALID_LANGUAGES.map((code) => (
                  <a
                    key={code}
                    href={buildRoutePath(code, currentPage)}
                    hrefLang={LANGUAGES[code].htmlLang}
                    onClick={(e) => {
                      if (!shouldInterceptClick(e)) return;
                      e.preventDefault();
                      onChangeLanguage(code);
                      setOpenDropdown(null);
                    }}
                    className={`flex w-full items-center justify-between px-3.5 py-2 text-start text-xs transition-colors ${
                      lang === code
                        ? 'bg-slate-50 font-semibold text-[#0A2558]'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{LANGUAGES[code].nativeName}</span>
                    <span className="font-mono-data text-[11px] uppercase text-slate-400">{code}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <InternalLink
            to="contact"
            onNavigate={onNavigate}
            onAfterNavigate={closeMenus}
            className={`hidden sm:inline-flex h-10 items-center justify-center rounded-md px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              isTransparent
                ? 'bg-white text-[#0A2558] hover:bg-slate-100'
                : 'bg-[#0A2558] text-white hover:bg-[#133475]'
            }`}
          >
            {t.nav.requestDemo}
          </InternalLink>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-md border transition-colors lg:hidden ${
              isTransparent
                ? 'border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
                : 'border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-4 lg:hidden">
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {(
              [
                { id: 'home', label: t.nav.home },
                { id: 'about', label: t.nav.about },
                { id: 'platform', label: t.nav.platform },
                { id: 'livestock', label: t.nav.livestock },
                { id: 'nutrition', label: t.nav.nutrition },
                { id: 'crops-forage', label: t.nav.cropsForage },
                { id: 'science-technology', label: t.nav.science },
                { id: 'international', label: t.nav.international },
                { id: 'founder', label: t.nav.founder },
                { id: 'contact', label: t.nav.contact },
              ] as { id: PageId; label: string }[]
            ).map((item) => (
              <InternalLink
                key={item.id}
                to={item.id}
                onNavigate={onNavigate}
                onAfterNavigate={closeMenus}
                className={`flex min-h-[44px] w-full items-center rounded-md px-3 text-start text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? 'bg-[#0A2558]/5 font-semibold text-[#0A2558]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </InternalLink>
            ))}
          </nav>

          <div className="mt-4 border-t border-slate-200 pt-4">
            <InternalLink
              to="contact"
              onNavigate={onNavigate}
              onAfterNavigate={closeMenus}
              className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0A2558] px-4 text-sm font-semibold text-white"
            >
              {t.nav.requestDemo}
            </InternalLink>
          </div>
        </div>
      )}
    </header>
  );
};
