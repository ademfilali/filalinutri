import type { LanguageCode } from '../../types';
import type { Phase5Bundle } from './types';
import { phase5En } from './en';
import { phase5Fr } from './fr';
import { phase5Es } from './es';
import { phase5Ar } from './ar';
import { phase5Zh } from './zh';
import { phase5De } from './de';
import { phase5It } from './it';

export const PHASE5_COPY: Record<LanguageCode, Phase5Bundle> = {
  en: phase5En,
  fr: phase5Fr,
  es: phase5Es,
  ar: phase5Ar,
  zh: phase5Zh,
  de: phase5De,
  it: phase5It,
};

export type { Phase5Bundle, SpeciesAtlasEntry, SpeciesAtlasId, RegionalScenarioId } from './types';
