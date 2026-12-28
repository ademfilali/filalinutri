import { describe, expect, it } from 'vitest';
import { ar } from '../src/i18n/ar';
import { de } from '../src/i18n/de';
import { en } from '../src/i18n/en';
import { es } from '../src/i18n/es';
import { fr } from '../src/i18n/fr';
import { it as itBundle } from '../src/i18n/it';
import { zh } from '../src/i18n/zh';
import { phase5Ar } from '../src/i18n/phase5/ar';
import { phase5De } from '../src/i18n/phase5/de';
import { phase5En } from '../src/i18n/phase5/en';
import { phase5Es } from '../src/i18n/phase5/es';
import { phase5Fr } from '../src/i18n/phase5/fr';
import { phase5It } from '../src/i18n/phase5/it';
import { phase5Zh } from '../src/i18n/phase5/zh';
import { phase7Ar } from '../src/i18n/phase7/ar';
import { phase7De } from '../src/i18n/phase7/de';
import { phase7En } from '../src/i18n/phase7/en';
import { phase7Es } from '../src/i18n/phase7/es';
import { phase7Fr } from '../src/i18n/phase7/fr';
import { phase7It } from '../src/i18n/phase7/it';
import { phase7Zh } from '../src/i18n/phase7/zh';
import { LANGUAGES, VALID_LANGUAGES } from '../src/i18n';
import type { LanguageCode } from '../src/types';

function collectShapeIssues(reference: unknown, candidate: unknown, path: string): string[] {
  if (typeof reference !== typeof candidate) {
    return [`${path}: type mismatch (${typeof reference} vs ${typeof candidate})`];
  }
  if (reference === null || candidate === null) {
    return reference === candidate ? [] : [`${path}: null mismatch`];
  }
  if (typeof reference === 'string') {
    const refEmpty = reference.trim().length === 0;
    const candEmpty = (candidate as string).trim().length === 0;
    if (!refEmpty && candEmpty) {
      return [`${path}: empty string`];
    }
    return [];
  }
  if (Array.isArray(reference)) {
    if (!Array.isArray(candidate)) {
      return [`${path}: expected array`];
    }
    if (reference.length !== candidate.length) {
      return [`${path}: array length mismatch (${reference.length} vs ${candidate.length})`];
    }
    return reference.flatMap((item, idx) =>
      collectShapeIssues(item, candidate[idx], `${path}[${idx}]`)
    );
  }
  if (typeof reference === 'object') {
    const refObj = reference as Record<string, unknown>;
    const candObj = candidate as Record<string, unknown>;
    const refKeys = Object.keys(refObj).sort();
    const candKeys = Object.keys(candObj).sort();
    const issues: string[] = [];

    for (const k of refKeys) {
      if (!(k in candObj)) issues.push(`${path}.${k}: missing key`);
    }
    for (const k of candKeys) {
      if (!(k in refObj)) issues.push(`${path}.${k}: extra key`);
    }
    for (const k of refKeys) {
      if (k in candObj) {
        issues.push(...collectShapeIssues(refObj[k], candObj[k], `${path}.${k}`));
      }
    }
    return issues;
  }
  return [];
}

const CORE_BUNDLES: Record<LanguageCode, unknown> = {
  en,
  fr,
  es,
  ar,
  zh,
  de,
  it: itBundle,
};

const PHASE5_BUNDLES: Record<LanguageCode, unknown> = {
  en: phase5En,
  fr: phase5Fr,
  es: phase5Es,
  ar: phase5Ar,
  zh: phase5Zh,
  de: phase5De,
  it: phase5It,
};

const PHASE7_BUNDLES: Record<LanguageCode, unknown> = {
  en: phase7En,
  fr: phase7Fr,
  es: phase7Es,
  ar: phase7Ar,
  zh: phase7Zh,
  de: phase7De,
  it: phase7It,
};

describe('7-language metadata and translation parity', () => {
  it('defines metadata for all 7 supported languages with correct script directions', () => {
    expect(VALID_LANGUAGES).toEqual(['en', 'fr', 'es', 'ar', 'zh', 'de', 'it']);
    for (const code of VALID_LANGUAGES) {
      const meta = LANGUAGES[code];
      expect(meta.code).toBe(code);
      expect(meta.nativeName.trim().length).toBeGreaterThan(0);
      expect(meta.htmlLang.trim().length).toBeGreaterThan(0);
    }
    expect(LANGUAGES.ar.dir).toBe('rtl');
    expect(LANGUAGES.zh.htmlLang).toBe('zh-Hans');
    for (const code of ['en', 'fr', 'es', 'zh', 'de', 'it'] as const) {
      expect(LANGUAGES[code].dir).toBe('ltr');
    }
  });

  it('maintains exact key parity and non-empty strings across core bundles', () => {
    for (const lang of VALID_LANGUAGES) {
      if (lang === 'en') continue;
      expect(collectShapeIssues(CORE_BUNDLES.en, CORE_BUNDLES[lang], `core.${lang}`)).toEqual([]);
    }
  });

  it('maintains exact key parity and non-empty strings across phase5 bundles', () => {
    for (const lang of VALID_LANGUAGES) {
      if (lang === 'en') continue;
      expect(collectShapeIssues(PHASE5_BUNDLES.en, PHASE5_BUNDLES[lang], `phase5.${lang}`)).toEqual([]);
    }
  });

  it('maintains exact key parity and non-empty strings across phase7 bundles (incl. workbench & disclaimers)', () => {
    for (const lang of VALID_LANGUAGES) {
      if (lang === 'en') continue;
      expect(collectShapeIssues(PHASE7_BUNDLES.en, PHASE7_BUNDLES[lang], `phase7.${lang}`)).toEqual([]);
    }
  });
});
