import { LanguageCode, LanguageMeta, ModuleStatus, PageId, SpeciesId } from '../types';

export const LANGUAGES: Record<LanguageCode, LanguageMeta> = {
  en: { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr', htmlLang: 'en' },
  fr: { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr', htmlLang: 'fr' },
  es: { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr', htmlLang: 'es' },
  ar: { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl', htmlLang: 'ar' },
  zh: { code: 'zh', name: 'Chinese (Simplified)', nativeName: '简体中文', dir: 'ltr', htmlLang: 'zh-Hans' },
  de: { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr', htmlLang: 'de' },
  it: { code: 'it', name: 'Italian', nativeName: 'Italiano', dir: 'ltr', htmlLang: 'it' },
};

export interface NavLabels {
  home: string;
  platformGroup: string;
  platform: string;
  livestock: string;
  nutrition: string;
  cropsForage: string;
  science: string;
  international: string;
  companyGroup: string;
  about: string;
  founder: string;
  contact: string;
  requestDemo: string;
  languageLabel: string;
  openMenu: string;
  closeMenu: string;
}

export interface ApproachNode {
  id: string;
  index: string;
  title: string;
  summary: string;
  inputs: string;
  outputs: string;
}

export interface SpeciesTranslation {
  id: SpeciesId;
  name: string;
  latin: string;
  focus: string;
  nutritionalSystem: string;
  physiologicalStages: string[];
  keyParameters: string[];
}

export interface PlatformModuleTranslation {
  id: 'livestock' | 'nutrition' | 'crops' | 'intelligence' | 'finance';
  code: string;
  title: string;
  status: ModuleStatus;
  statusLabel: string;
  summary: string;
  capabilities: string[];
  roadmapNote: string;
  pageTarget?: PageId;
}

export interface TranslationBundle {
  meta: {
    siteName: string;
    positioning: string;
    tagline: string;
    supportingMessage: string;
    pages: Record<PageId, { title: string; description: string }>;
  };
  nav: NavLabels;
  common: {
    learnMore: string;
    explorePlatform: string;
    discoverFilaliNutri: string;
    contactUs: string;
    requestDemo: string;
    contactFounder: string;
    operationalLabel: string;
    developmentLabel: string;
    scientificDisclaimer: string;
    verifiedLinks: string;
    backToHome: string;
    readTimeOrScope: string;
  };
  home: {
    hero: {
      kicker: string;
      headline: string;
      supporting: string;
      secondary: string;
      primaryCta: string;
      secondaryCta: string;
      tertiaryCta: string;
      captionPhoto: string;
      pillarsLine: string;
      scrollHint: string;
    };
    approach: {
      kicker: string;
      title: string;
      intro: string;
      diagramInstruction: string;
      coreLabel: string;
      inputsLabel: string;
      outputsLabel: string;
      screeningRoom: {
        roomNote: string;
        tablistLabel: string;
        connectedLabel: string;
        photoTag: string;
        videoTag: string;
        playVideo: string;
        pauseVideo: string;
        videoCaption: string;
        captions: {
          heroBarnAlley: string;
          dairyBarnCorridor: string;
          calfHousingFacility: string;
          ultrasoundScan: string;
          calfTraceability: string;
          cottonseedFeed: string;
          founderBarnLabCoat: string;
          founderFreestallInspection: string;
          beefGenetics: string;
        };
      };
      nodes: ApproachNode[];
    };
    platformSection: {
      kicker: string;
      title: string;
      subtitle: string;
      cards: {
        id: 'livestock' | 'nutrition' | 'crops' | 'intelligence';
        title: string;
        description: string;
        metricsLabel: string;
        page: PageId;
      }[];
    };
    speciesSection: {
      kicker: string;
      title: string;
      subtitle: string;
      stageHeading: string;
      parametersHeading: string;
      referenceHeading: string;
      species: SpeciesTranslation[];
    };
    scienceSection: {
      kicker: string;
      title: string;
      subtitle: string;
      inraeTitle: string;
      inraeBody: string;
      inraeUnits: string[];
      neTitle: string;
      neBody: string;
      neUnits: string[];
      dimensions: { title: string; detail: string }[];
      disclaimer: string;
    };
    cropsSection: {
      kicker: string;
      title: string;
      subtitle: string;
      crops: { name: string; role: string; keyMetric: string }[];
      cta: string;
      altPlains: string;
      altBaling: string;
      altSilage: string;
    };
    internationalSection: {
      kicker: string;
      title: string;
      subtitle: string;
      regions: { name: string; focus: string }[];
      note: string;
      agroclimaticMap: {
        headerTitle: string;
        headerMeta: string;
        ariaLabel: string;
        layerAll: string;
        layerPriority: string;
        layerClimate: string;
        priorityLegendLabel: string;
        applicabilityLegendLabel: string;
        characteristicsLabel: string;
        applicationsLabel: string;
        regionsLabel: string;
        priorityBadge: string;
        applicabilityBadge: string;
        corridorHeading: string;
        regionLabels: {
          northAfrica: string;
          sahel: string;
          subSaharan: string;
          gcc: string;
          qatar: string;
          europe: string;
          southAsia: string;
          eastAsia: string;
          latinAmerica: string;
          oceania: string;
          northAmerica: string;
        };
        zones: Record<
          | 'arid'
          | 'semi_arid'
          | 'mediterranean'
          | 'tropical_savanna'
          | 'humid_tropical'
          | 'temperate'
          | 'subtropical'
          | 'highland',
          {
            name: string;
            koppen: string;
            characteristics: string;
            applications: string;
            regions: string;
            isPriorityCore: boolean;
          }
        >;
      };
    };
    founderSection: {
      kicker: string;
      name: string;
      title: string;
      bio: string;
      portfolioEn: string;
      portfolioZh: string;
      linkedin: string;
      fullProfileCta: string;
    };
    finalCta: {
      title: string;
      subtitle: string;
      primaryBtn: string;
      secondaryBtn: string;
    };
  };
  aboutPage: {
    kicker: string;
    title: string;
    lead: string;
    sections: {
      heading: string;
      body: string[];
    }[];
    pillars: { number: string; title: string; detail: string }[];
    fieldToSoftwareCaption: string;
  };
  platformPage: {
    kicker: string;
    title: string;
    lead: string;
    statusLegendTitle: string;
    statusLegendOperational: string;
    statusLegendDevelopment: string;
    modules: PlatformModuleTranslation[];
    transparencyNote: string;
  };
  livestockPage: {
    kicker: string;
    title: string;
    lead: string;
    workflows: { number: string; title: string; description: string; indicators: string[] }[];
    clinicalTitle: string;
    clinicalBody: string;
    pastureCaption: string;
    ultrasoundCaption: string;
    calfCaption: string;
    housingCaption: string;
    videoTitle: string;
    videoSubtitle: string;
    videoCaption: string;
  };
  nutritionPage: {
    kicker: string;
    title: string;
    lead: string;
    explorerTitle: string;
    explorerSubtitle: string;
    selectFramework: string;
    selectCategory: string;
    frameworks: {
      id: 'inrae' | 'net_energy';
      label: string;
      origin: string;
      description: string;
      energyUnit: string;
      proteinUnit: string;
      intakeUnit: string;
    }[];
    categories: {
      id: string;
      label: string;
      dmRange: string;
      energyLabel: string;
      proteinLabel: string;
      forageRatio: string;
      fiberNote: string;
    }[];
    feedAnalysisTitle: string;
    feedAnalysisBody: string;
    forageInclusionLabel: string;
    silageCaption: string;
    feedingCaption: string;
    cottonseedCaption: string;
  };
  cropsPage: {
    kicker: string;
    title: string;
    lead: string;
    bridgeTitle: string;
    bridgeBody: string;
    filterLabels: {
      all: string;
      energy: string;
      protein: string;
      forage: string;
    };
    categoryTags: {
      energy: string;
      protein: string;
      forage: string;
    };
    resources: {
      name: string;
      botanical: string;
      category: 'energy' | 'protein' | 'forage';
      useCase: string;
      nutritionalRole: string;
    }[];
    balanceTitle: string;
    balanceSubtitle: string;
    proteinEnergyCard: {
      title: string;
      summary: string;
      points: string[];
    };
    mineralCorrectionCard: {
      title: string;
      summary: string;
      points: string[];
    };
    galleryTitle: string;
    gallerySubtitle: string;
    plainsCaption: string;
    ridgeCaption: string;
    rapeseedCaption: string;
    harvestCaption: string;
    tillageCaption: string;
    pastoralCaption: string;
  };
  sciencePage: {
    kicker: string;
    title: string;
    lead: string;
    chapters: {
      index: string;
      title: string;
      summary: string;
      points: string[];
    }[];
    architectureTitle: string;
    architectureOffline: string;
    architectureCloud: string;
    modelingTitle: string;
    modelingBody: string;
    modelingCaption: string;
    disclaimerBox: string;
  };
  internationalPage: {
    kicker: string;
    title: string;
    lead: string;
    corridors: {
      region: string;
      climateContext: string;
      strategicNeed: string;
    }[];
    positioningTitle: string;
    positioningBody: string;
    integrityStatement: string;
    landscapeCaption: string;
  };
  founderPage: {
    kicker: string;
    name: string;
    role: string;
    verifiedBio: string;
    domainsTitle: string;
    domains: { title: string; detail: string }[];
    engagementTitle: string;
    engagementBody: string;
    linksTitle: string;
    galleryCaptions: {
      corporate: string;
      barn: string;
      freestall: string;
    };
  };
  contactPage: {
    kicker: string;
    title: string;
    lead: string;
    directChannelsTitle: string;
    emailLabel: string;
    whatsappLabel: string;
    whatsappAction: string;
    wechatLabel: string;
    wechatNote: string;
    linkedinLabel: string;
    portfolioLabel: string;
    formTitle: string;
    formNotice: string;
    fields: {
      fullName: string;
      organization: string;
      email: string;
      country: string;
      subject: string;
      message: string;
    };
    placeholders: {
      fullName: string;
      organization: string;
      email: string;
      country: string;
      subject: string;
      message: string;
    };
    submitEmailBtn: string;
    submitWhatsappBtn: string;
    copySummaryBtn: string;
    copiedConfirm: string;
    validationError: string;
    dispatchedMessage: string;
  };
  footer: {
    positioning: string;
    navigationTitle: string;
    solutionsTitle: string;
    connectTitle: string;
    languagesTitle: string;
    copyright: string;
    nonEndorsement: string;
  };
}
