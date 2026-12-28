import type { LanguageCode } from '../../types';
import { phase7En } from './en';
import type { Phase7Bundle } from './types';

const phase7Cache = new Map<LanguageCode, Phase7Bundle>([['en', phase7En]]);

const PHASE7_LOADERS: Record<Exclude<LanguageCode, 'en'>, () => Promise<Phase7Bundle>> = {
  fr: () => import('./fr').then((m) => m.phase7Fr),
  es: () => import('./es').then((m) => m.phase7Es),
  ar: () => import('./ar').then((m) => m.phase7Ar),
  zh: () => import('./zh').then((m) => m.phase7Zh),
  de: () => import('./de').then((m) => m.phase7De),
  it: () => import('./it').then((m) => m.phase7It),
};

export function getCachedPhase7(lang: LanguageCode): Phase7Bundle | undefined {
  return phase7Cache.get(lang);
}

export function getEnPhase7(): Phase7Bundle {
  return phase7En;
}

export async function loadPhase7(lang: LanguageCode): Promise<Phase7Bundle> {
  const cached = phase7Cache.get(lang);
  if (cached) return cached;
  const loaded = await PHASE7_LOADERS[lang as Exclude<LanguageCode, 'en'>]();
  phase7Cache.set(lang, loaded);
  return loaded;
}

export type {
  Phase7Bundle,
  AcademicRegionId,
  AcademicInstitution,
  WorkbenchSpeciesId,
  WorkbenchClimateId,
  DataLayerId,
} from './types';
