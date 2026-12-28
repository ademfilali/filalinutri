import type { LanguageCode } from '../types';

export const REGIONAL_FONT_STYLESHEETS: Partial<Record<LanguageCode, string>> = {
  ar: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap',
  zh: 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700&display=swap',
};

/**
 * Dynamically injects regional Google Fonts CSS only when Arabic or Simplified Chinese
 * is active, removing ~469 kB of render-blocking @font-face declarations from Latin locales.
 */
export function ensureScriptFont(lang: LanguageCode): void {
  const href = REGIONAL_FONT_STYLESHEETS[lang];
  if (!href || typeof document === 'undefined') return;

  const selector = `link[data-filalinutri-font="${lang}"]`;
  if (document.head.querySelector(selector)) return;

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  link.setAttribute('data-filalinutri-font', lang);
  document.head.appendChild(link);
}
