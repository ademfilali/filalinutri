import { LanguageCode, PageId } from '../types';
import { ar } from './ar';
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { LANGUAGES, TranslationBundle } from './types';
import { zh } from './zh';

export { LANGUAGES };
export type { TranslationBundle };

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en,
  fr,
  es,
  ar,
  zh,
  de,
  it,
};

export const VALID_LANGUAGES: LanguageCode[] = ['en', 'fr', 'es', 'ar', 'zh', 'de', 'it'];

export const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'platform',
  'livestock',
  'nutrition',
  'crops-forage',
  'science-technology',
  'international',
  'founder',
  'contact',
];

const STORAGE_KEY = 'filalinutri_lang';

export function getSavedLanguage(): LanguageCode {
  try {
    const stored = localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
    if (stored && VALID_LANGUAGES.includes(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
  return 'en';
}

export function saveLanguage(lang: LanguageCode): void {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

export function parseHashRoute(): { lang: LanguageCode; page: PageId } | null {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!hash) return null;

  const segments = hash.split('/').filter(Boolean);
  if (segments.length === 0) return null;

  const first = segments[0] as LanguageCode;
  if (VALID_LANGUAGES.includes(first)) {
    const second = (segments[1] || 'home') as PageId;
    const page = VALID_PAGES.includes(second) ? second : 'home';
    return { lang: first, page };
  }

  // Fallback if hash only contains page id (e.g. #/platform)
  const pageOnly = first as unknown as PageId;
  if (VALID_PAGES.includes(pageOnly)) {
    return { lang: getSavedLanguage(), page: pageOnly };
  }

  return null;
}

export function buildHashUrl(lang: LanguageCode, page: PageId): string {
  return page === 'home' ? `#/${lang}` : `#/${lang}/${page}`;
}
