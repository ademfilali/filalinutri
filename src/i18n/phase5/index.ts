import type { LanguageCode } from '../../types';
import { phase5En } from './en';
import type { Phase5Bundle } from './types';

const phase5Cache = new Map<LanguageCode, Phase5Bundle>([['en', phase5En]]);

const PHASE5_LOADERS: Record<Exclude<LanguageCode, 'en'>, () => Promise<Phase5Bundle>> = {
  fr: () => import('./fr').then((m) => m.phase5Fr),
  es: () => import('./es').then((m) => m.phase5Es),
  ar: () => import('./ar').then((m) => m.phase5Ar),
  zh: () => import('./zh').then((m) => m.phase5Zh),
  de: () => import('./de').then((m) => m.phase5De),
  it: () => import('./it').then((m) => m.phase5It),
};

export function getCachedPhase5(lang: LanguageCode): Phase5Bundle | undefined {
  return phase5Cache.get(lang);
}

export function getEnPhase5(): Phase5Bundle {
  return phase5En;
}

export async function loadPhase5(lang: LanguageCode): Promise<Phase5Bundle> {
  const cached = phase5Cache.get(lang);
  if (cached) return cached;
  const loaded = await PHASE5_LOADERS[lang as Exclude<LanguageCode, 'en'>]();
  phase5Cache.set(lang, loaded);
  return loaded;
}

export type { Phase5Bundle, SpeciesAtlasEntry, SpeciesAtlasId, RegionalScenarioId } from './types';
