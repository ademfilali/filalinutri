export type SpeciesAtlasId =
  | 'cattle'
  | 'sheep'
  | 'goats'
  | 'equids'
  | 'camelids'
  | 'rabbits'
  | 'broilers'
  | 'laying_hens';

export type RegionalScenarioId =
  | 'maghreb'
  | 'subsaharan'
  | 'mena_gcc'
  | 'europe'
  | 'north_america'
  | 'china'
  | 'australia';

export interface SpeciesAtlasEntry {
  id: SpeciesAtlasId;
  index: string;
  name: string;
  latin: string;
  orientation: string;
  description: string;
  nutritionalSystem: string;
  imageSourceNote: string;
  stages: string[];
  parameters: string[];
  relations: {
    nutrition: string;
    performance: string;
    management: string;
  };
}

export interface IntegratedChainStage {
  index: string;
  layerTag: string;
  title: string;
  summary: string;
  detail: string;
  inputs: string;
  outputs: string;
  subItems: string[];
  feedbackNote?: string;
}

export interface RegionalScenario {
  id: RegionalScenarioId;
  region: string;
  climateCodes: string;
  climateSummary: string;
  cropsAndForages: string[];
  speciesList: string[];
  adaptationStrategy: string;
  imageAlt: string;
}

export interface Phase5Bundle {
  atlas: {
    tierCoreLabel: string;
    tierCoreSub: string;
    tierAdditionalLabel: string;
    tierAdditionalSub: string;
    tierGlobalLabel: string;
    layerTargetMarkets: string;
    probeHeading: string;
    probeHint: string;
    probeCodeLabel: string;
    probeOceanLabel: string;
    probeClassLabel: string;
    probeCoordinatesLabel: string;
    targetMarketsTitle: string;
    coreMarketsList: string;
    additionalMarketsList: string;
    methodologyHeading: string;
    methodologyBody: string;
    sourceAttribution: string;
    groupingNote: string;
    moroccoContinuityNote: string;
    disclaimerShort: string;
  };
  speciesAtlas: {
    kicker: string;
    title: string;
    subtitle: string;
    exhibitionNote: string;
    tablistLabel: string;
    orientationLabel: string;
    systemLabel: string;
    stagesLabel: string;
    parametersLabel: string;
    relationsLabel: string;
    relationNutrition: string;
    relationPerformance: string;
    relationManagement: string;
    authenticPhotoTag: string;
    editorialVisualTag: string;
    cattleDairyLabel: string;
    cattleBeefLabel: string;
    entries: SpeciesAtlasEntry[];
  };
  scienceFoundation: {
    kicker: string;
    title: string;
    subtitle: string;
    complementaryNote: string;
    inraeMeta: string;
    inraeTitle: string;
    inraeBody: string;
    inraeScope: string;
    inraeUnits: string[];
    neMeta: string;
    neTitle: string;
    neBody: string;
    neScope: string;
    neUnits: string[];
    architectureHeading: string;
    architectureLayers: {
      index: string;
      title: string;
      items: string[];
    }[];
    hendersonKicker: string;
    hendersonTitle: string;
    hendersonIntro: string;
    hendersonPrinciplesHeading: string;
    hendersonPrinciples: {
      index: string;
      title: string;
      detail: string;
    }[];
    hendersonHonestyNote: string;
    dimensionsHeading: string;
    dimensions: { title: string; detail: string }[];
    disclaimer: string;
  };
  integratedSystem: {
    kicker: string;
    title: string;
    subtitle: string;
    chainHeading: string;
    chainTablistLabel: string;
    topologyCaption: string;
    forwardFlowLegend: string;
    feedbackFlowLegend: string;
    envConstraintLegend: string;
    subComponentsLabel: string;
    inputsLabel: string;
    outputsLabel: string;
    feedbackLoopsHeading: string;
    feedbackLoops: {
      code: string;
      from: string;
      to: string;
      label: string;
    }[];
    stages: IntegratedChainStage[];
    scenarioHeading: string;
    scenarioSubtitle: string;
    scenarioTablistLabel: string;
    climateLabel: string;
    cropsLabel: string;
    speciesLabel: string;
    adaptationLabel: string;
    noUniversalNote: string;
    scenarios: RegionalScenario[];
    cta: string;
  };
}
