import type { LanguageCode } from '../../types';
import type { Phase7Bundle } from './types';
import { phase7En } from './en';
import { phase7Fr } from './fr';
import { phase7Es } from './es';
import { phase7Ar } from './ar';
import { phase7Zh } from './zh';
import { phase7De } from './de';
import { phase7It } from './it';

export const PHASE7_COPY: Record<LanguageCode, Phase7Bundle> = {
  en: phase7En,
  fr: phase7Fr,
  es: phase7Es,
  ar: phase7Ar,
  zh: phase7Zh,
  de: phase7De,
  it: phase7It,
};

export type {
  Phase7Bundle,
  AcademicRegionId,
  AcademicInstitution,
  WorkbenchSpeciesId,
  WorkbenchClimateId,
  DataLayerId,
} from './types';
