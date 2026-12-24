export type LanguageCode = 'en' | 'fr' | 'es' | 'ar' | 'zh' | 'de' | 'it';

export type PageId =
  | 'home'
  | 'about'
  | 'platform'
  | 'livestock'
  | 'nutrition'
  | 'crops-forage'
  | 'science-technology'
  | 'international'
  | 'founder'
  | 'contact';

export type SpeciesId =
  | 'cattle'
  | 'sheep'
  | 'goats'
  | 'equines'
  | 'camels'
  | 'rabbits'
  | 'poultry';

export type ModuleStatus = 'operational' | 'development';

export interface LanguageMeta {
  code: LanguageCode;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  htmlLang: string;
}
