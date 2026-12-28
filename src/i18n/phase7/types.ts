export type AcademicRegionId = 'all' | 'france' | 'usa' | 'europe' | 'tunisia';

export interface AcademicInstitution {
  id: string;
  region: Exclude<AcademicRegionId, 'all'>;
  countryLabel: string;
  name: string;
  department: string;
  focus: string;
  url: string;
  classification: string;
}

export type WorkbenchSpeciesId =
  | 'dairy_cattle'
  | 'beef_cattle'
  | 'small_ruminants'
  | 'camelids'
  | 'equids'
  | 'broilers'
  | 'laying_hens'
  | 'rabbits';

export type WorkbenchClimateId = 'temperate' | 'mediterranean' | 'semi_arid' | 'hyper_arid';

export type DataLayerId = 'observed' | 'reference' | 'estimated' | 'output';

export interface Phase7Bundle {
  ipNotice: {
    heading: string;
    body: string;
  };
  academicNetwork: {
    kicker: string;
    title: string;
    subtitle: string;
    filterLabel: string;
    regionFilters: Record<AcademicRegionId, string>;
    websiteLabel: string;
    departmentLabel: string;
    distinctionHeading: string;
    distinctions: {
      code: string;
      title: string;
      detail: string;
    }[];
    noLogoNotice: string;
    institutions: AcademicInstitution[];
  };
  workbench: {
    kicker: string;
    title: string;
    subtitle: string;
    illustrativeBanner: string;
    speciesLabel: string;
    climateLabel: string;
    layerLabel: string;
    species: Record<WorkbenchSpeciesId, string>;
    climates: Record<WorkbenchClimateId, string>;
    layers: Record<
      DataLayerId,
      {
        label: string;
        tag: string;
        summary: string;
        examples: string;
        uncertaintyNote: string;
      }
    >;
    temporalTitle: string;
    temporalSubtitle: string;
    temporalAxisY: string;
    temporalRangeLegend: string;
    temporalBaselineLegend: string;
    temporalMonths: string[];
    temporalHoverHint: string;
    thermalClassLabels: {
      neutral: string;
      moderate: string;
      elevated: string;
    };
    radarTitle: string;
    radarSubtitle: string;
    radarRefLegend: string;
    radarProfileLegend: string;
    radarAxes: [string, string, string, string, string, string];
    matrixTitle: string;
    matrixSubtitle: string;
    matrixColumns: [string, string, string, string];
    matrixLevels: {
      low: string;
      moderate: string;
      high: string;
      critical: string;
    };
    provenanceTitle: string;
    provenanceNote: string;
    traditionsBridge: {
      heading: string;
      frenchTitle: string;
      frenchBody: string;
      americanTitle: string;
      americanBody: string;
      note: string;
    };
  };
  partners: {
    kicker: string;
    title: string;
    subtitle: string;
    catATitle: string;
    catASub: string;
    catAEmpty: string;
    catBTitle: string;
    catBSub: string;
    catBEmpty: string;
    catCTitle: string;
    catCSub: string;
    websiteLabel: string;
    affiliationLabel: string;
    locationLabel: string;
    esam: {
      monogram: string;
      name: string;
      affiliation: string;
      affiliationShort: string;
      classification: string;
      country: string;
      description: string;
      scopeNote: string;
      websiteUrl: string;
      websiteDisplay: string;
    };
    coopakal: {
      monogram: string;
      name: string;
      fullName: string;
      classification: string;
      country: string;
      location: string;
      description: string;
      scopeNote: string;
      websiteUrl: string;
      websiteDisplay: string;
    };
    scb: {
      name: string;
      classification: string;
      country: string;
      description: string;
      scopeNote: string;
      logoAlt: string;
    };
    openSlotLabel: string;
    integrityNote: string;
  };
  founderPhoto: {
    barnGlassesCaption: string;
    barnGlassesAlt: string;
    contextNote: string;
    seePartnersLink: string;
  };
  founder3dPortrait: {
    alt: string;
    caption: string;
    note: string;
  };
  livestockDairyPortraitCaption: string;
  nutritionNotice: string;
  scienceCta: {
    label: string;
    hint: string;
  };
}
