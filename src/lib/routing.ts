import type { LanguageCode, PageId } from '../types';

export const VALID_LANGUAGES: readonly LanguageCode[] = [
  'en',
  'fr',
  'es',
  'ar',
  'zh',
  'de',
  'it',
];

export const VALID_PAGES: readonly PageId[] = [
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

export const NESTED_PAGES: readonly Exclude<PageId, 'home'>[] = [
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

export const HREFLANG_CODES: Record<LanguageCode, string> = {
  en: 'en',
  fr: 'fr',
  es: 'es',
  ar: 'ar',
  zh: 'zh-Hans',
  de: 'de',
  it: 'it',
};

export const OG_LOCALES: Record<LanguageCode, string> = {
  en: 'en_US',
  fr: 'fr_FR',
  es: 'es_ES',
  ar: 'ar_TN',
  zh: 'zh_CN',
  de: 'de_DE',
  it: 'it_IT',
};

export type ResolvedRoute =
  | {
      kind: 'page';
      lang: LanguageCode;
      page: PageId;
      replacePath?: string;
    }
  | {
      kind: 'not-found';
      lang: LanguageCode;
      pathname: string;
    };

export function isValidLanguage(value: string): value is LanguageCode {
  return (VALID_LANGUAGES as readonly string[]).includes(value);
}

export function isValidPage(value: string): value is PageId {
  return (VALID_PAGES as readonly string[]).includes(value);
}

/**
 * Builds canonical no-trailing-slash History API path:
 * - home: `/{lang}`
 * - nested page: `/{lang}/{page}`
 */
export function buildRoutePath(lang: LanguageCode, page: PageId): string {
  return page === 'home' ? `/${lang}` : `/${lang}/${page}`;
}

export function buildAbsoluteUrl(siteUrl: string, lang: LanguageCode, page: PageId): string {
  const cleanOrigin = siteUrl.trim().replace(/\/+$/, '');
  return `${cleanOrigin}${buildRoutePath(lang, page)}`;
}

/**
 * Legacy hash-route parser preserved strictly for backward-compatible migration
 * of shared/bookmarked `#/{lang}`, `#/{lang}/{page}`, and `#/{page}` links.
 */
export function parseLegacyHashRoute(
  hash: string,
  fallbackLang: LanguageCode = 'en'
): { lang: LanguageCode; page: PageId } | null {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return null;

  const segments = cleaned.split('/').filter(Boolean);
  if (segments.length === 0) return null;

  const first = segments[0];
  if (isValidLanguage(first)) {
    if (segments.length === 1) {
      return { lang: first, page: 'home' };
    }
    const second = segments[1];
    if (segments.length === 2 && isValidPage(second)) {
      return { lang: first, page: second };
    }
    return null;
  }

  if (segments.length === 1 && isValidPage(first)) {
    return { lang: fallbackLang, page: first };
  }

  return null;
}

/**
 * Parses `window.location.pathname` (and optional legacy `hash`) into either a
 * valid localized route or an explicit `not-found` state so unknown URLs never
 * silently masquerade as valid homepage content.
 */
export function parseLocationRoute(
  pathname: string,
  hash: string = '',
  fallbackLang: LanguageCode = 'en'
): ResolvedRoute {
  // 1. Migrate legacy hash links (`/#/fr/founder`, `/#/platform`, etc.) when present on root
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  if (normalizedPath === '/' && hash.startsWith('#/')) {
    const legacy = parseLegacyHashRoute(hash, fallbackLang);
    if (legacy) {
      return {
        kind: 'page',
        lang: legacy.lang,
        page: legacy.page,
        replacePath: buildRoutePath(legacy.lang, legacy.page),
      };
    }
    return {
      kind: 'not-found',
      lang: fallbackLang,
      pathname: hash,
    };
  }

  // 2. Root `/` resolves cleanly to the default/saved language home route
  if (normalizedPath === '/') {
    return {
      kind: 'page',
      lang: fallbackLang,
      page: 'home',
      replacePath: undefined,
    };
  }

  // 3. Split path segments cleanly (reject trailing-slash variants via normalization)
  const segments = normalizedPath.split('/').filter(Boolean);
  if (segments.length === 0) {
    return { kind: 'page', lang: fallbackLang, page: 'home' };
  }

  const first = segments[0];

  // Language-prefixed routes: `/{lang}` or `/{lang}/{page}`
  if (isValidLanguage(first)) {
    if (segments.length === 1) {
      return {
        kind: 'page',
        lang: first,
        page: 'home',
        replacePath: pathname !== `/${first}` ? `/${first}` : undefined,
      };
    }
    if (segments.length === 2 && segments[1] === 'home') {
      return {
        kind: 'page',
        lang: first,
        page: 'home',
        replacePath: `/${first}`,
      };
    }
    if (segments.length === 2 && isValidPage(segments[1])) {
      const canonical = buildRoutePath(first, segments[1]);
      return {
        kind: 'page',
        lang: first,
        page: segments[1],
        replacePath: pathname !== canonical ? canonical : undefined,
      };
    }
    return {
      kind: 'not-found',
      lang: first,
      pathname,
    };
  }

  // Page-only convenience route (e.g. `/platform` -> `/{fallbackLang}/platform`)
  if (segments.length === 1 && isValidPage(first)) {
    return {
      kind: 'page',
      lang: fallbackLang,
      page: first,
      replacePath: buildRoutePath(fallbackLang, first),
    };
  }

  // Anything else is a genuine unknown route (404 / NotFound)
  return {
    kind: 'not-found',
    lang: fallbackLang,
    pathname,
  };
}

export function shouldInterceptClick(event: {
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  defaultPrevented: boolean;
}): boolean {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}
