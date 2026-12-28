import { LanguageCode, PageId } from '../types';
import { en } from './en';
import { getCachedPhase5, getEnPhase5, loadPhase5, type Phase5Bundle } from './phase5';
import { getCachedPhase7, getEnPhase7, loadPhase7, type Phase7Bundle } from './phase7';
import { LANGUAGES, TranslationBundle } from './types';

export { LANGUAGES };
export type { TranslationBundle, Phase5Bundle, Phase7Bundle };

export interface ResolvedLocaleBundle {
  lang: LanguageCode;
  t: TranslationBundle;
  phase5: Phase5Bundle;
  phase7: Phase7Bundle;
}

const coreCache = new Map<LanguageCode, TranslationBundle>([['en', en]]);
const inflightRequests = new Map<LanguageCode, Promise<ResolvedLocaleBundle>>();

const CORE_LOADERS: Record<Exclude<LanguageCode, 'en'>, () => Promise<TranslationBundle>> = {
  fr: () => import('./fr').then((m) => m.fr),
  es: () => import('./es').then((m) => m.es),
  ar: () => import('./ar').then((m) => m.ar),
  zh: () => import('./zh').then((m) => m.zh),
  de: () => import('./de').then((m) => m.de),
  it: () => import('./it').then((m) => m.it),
};

async function loadCore(lang: LanguageCode): Promise<TranslationBundle> {
  const cached = coreCache.get(lang);
  if (cached) return cached;
  const loaded = await CORE_LOADERS[lang as Exclude<LanguageCode, 'en'>]();
  coreCache.set(lang, loaded);
  return loaded;
}

export function getEnglishFallbackBundle(): ResolvedLocaleBundle {
  return {
    lang: 'en',
    t: en,
    phase5: getEnPhase5(),
    phase7: getEnPhase7(),
  };
}

export function getCachedLocaleBundle(lang: LanguageCode): ResolvedLocaleBundle | null {
  const t = coreCache.get(lang);
  const phase5 = getCachedPhase5(lang);
  const phase7 = getCachedPhase7(lang);
  if (t && phase5 && phase7) {
    return { lang, t, phase5, phase7 };
  }
  return null;
}

export function loadLocaleBundle(lang: LanguageCode): Promise<ResolvedLocaleBundle> {
  const cached = getCachedLocaleBundle(lang);
  if (cached) {
    return Promise.resolve(cached);
  }
  const existing = inflightRequests.get(lang);
  if (existing) {
    return existing;
  }
  const promise = Promise.all([loadCore(lang), loadPhase5(lang), loadPhase7(lang)])
    .then(([t, phase5, phase7]) => {
      const resolved: ResolvedLocaleBundle = { lang, t, phase5, phase7 };
      inflightRequests.delete(lang);
      return resolved;
    })
    .catch((err) => {
      inflightRequests.delete(lang);
      throw err;
    });
  inflightRequests.set(lang, promise);
  return promise;
}

export {
  VALID_LANGUAGES,
  VALID_PAGES,
  HREFLANG_CODES,
  OG_LOCALES,
  buildRoutePath,
  buildAbsoluteUrl,
  parseLegacyHashRoute,
  parseLocationRoute,
  isValidLanguage,
  isValidPage,
} from '../lib/routing';

import {
  VALID_LANGUAGES,
  VALID_PAGES,
  parseLegacyHashRoute,
} from '../lib/routing';

const STORAGE_KEY = 'filalinutri_lang';

export function getSavedLanguage(): LanguageCode {
  try {
    const stored = localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
    if (stored && (VALID_LANGUAGES as readonly string[]).includes(stored)) {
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
  return parseLegacyHashRoute(window.location.hash, getSavedLanguage());
}

export function buildHashUrl(lang: LanguageCode, page: PageId): string {
  return page === 'home' ? `#/${lang}` : `#/${lang}/${page}`;
}

export function isKnownPage(page: string): page is PageId {
  return (VALID_PAGES as readonly string[]).includes(page);
}
