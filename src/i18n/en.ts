import { TranslationBundle } from './types';

export const en: TranslationBundle = {
  meta: {
    siteName: 'FILALINUTRI',
    positioning: 'International Agricultural Technology & Intelligent Farm Management',
    tagline: 'Engineering Intelligence for Sustainable Agriculture.',
    supportingMessage: 'Scientific Knowledge. Intelligent Technology. Better Agricultural Decisions.',
    pages: {
      home: {
        title: 'FILALINUTRI — Engineering Intelligence for Sustainable Agriculture',
        description:
          'FilaliNutri is an international agricultural technology platform connecting livestock management, scientific animal nutrition, crops & forage, and farm intelligence.',
      },
      about: {
        title: 'About FILALINUTRI — Vision & Agricultural Engineering Identity',
        description:
          'Learn how FilaliNutri bridges field agricultural engineering, animal nutrition science, One Health, and farm decision support.',
      },
      platform: {
        title: 'Platform — Integrated Agricultural Management System | FILALINUTRI',
        description:
          'Explore FilaliNutri modules: Livestock Management, Animal Nutrition, Crops & Forage, Farm Intelligence, and Inventory & Financial Analysis.',
      },
      livestock: {
        title: 'Livestock Management — Multi-Species Herd & Health Systems | FILALINUTRI',
        description:
          'Structured herd records, reproduction monitoring, biosurveillance, and traceability across cattle, sheep, goats, equines, camels, rabbits, and poultry.',
      },
      nutrition: {
        title: 'Animal Nutrition — INRAE & Net Energy Ration Intelligence | FILALINUTRI',
        description:
          'Scientific ration formulation integrating French INRAE methodologies and the American Net Energy system across diverse feed resources.',
      },
      'crops-forage': {
        title: 'Crops & Forage — Agronomy to Ration Integration | FILALINUTRI',
        description:
          'Connecting wheat, barley, oats, alfalfa, silage preservation, and pasture planning directly to livestock nutritional balance.',
      },
      'science-technology': {
        title: 'Scientific Foundation & Technology | FILALINUTRI',
        description:
          'Institutional overview of nutritional calculation frameworks, climatic stress modeling, offline-first architecture, and future IoT possibilities.',
      },
      international: {
        title: 'International Vision — Africa, MENA & GCC, Europe, Americas, China & Australia | FILALINUTRI',
        description:
          'Advancing science-based agricultural decision support across North Africa, Sub-Saharan Africa, MENA (incl. GCC), and additional target countries including Europe, North America, China, and Australia.',
      },
      founder: {
        title: 'Adem Filali — Agricultural Engineer & Founder | FILALINUTRI',
        description:
          'Profile of Adem Filali, Agricultural Engineer specializing in animal and forage production, livestock nutrition, biosurveillance, and AgriTech.',
      },
      contact: {
        title: 'Contact & Institutional Inquiries | FILALINUTRI',
        description:
          'Connect directly with founder Adem Filali via email, WhatsApp, WeChat, or LinkedIn for demonstrations, collaborations, and institutional inquiries.',
      },
    },
  },
  nav: {
    home: 'Home',
    platformGroup: 'Platform',
    platform: 'Platform Overview',
    livestock: 'Livestock Management',
    nutrition: 'Animal Nutrition',
    cropsForage: 'Crops & Forage',
    science: 'Science & Tech',
    international: 'International',
    companyGroup: 'Company',
    about: 'About FilaliNutri',
    founder: 'Founder',
    contact: 'Contact',
    requestDemo: 'Request Demo',
    languageLabel: 'Language',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  common: {
    learnMore: 'Learn more',
    explorePlatform: 'Explore Our Platform',
    discoverFilaliNutri: 'Discover FilaliNutri',
    contactUs: 'Contact Us',
    requestDemo: 'Request a Demonstration',
    contactFounder: 'Contact the Founder',
    operationalLabel: 'Operational Core',
    developmentLabel: 'In Active Development',
    scientificDisclaimer:
      'Methodological Note: FilaliNutri integrates established international scientific references (including French INRAE frameworks and the American Net Energy system) as calculation methodologies within its software. FilaliNutri does not claim institutional endorsement, certification, or ownership by INRAE or external research bodies.',
    verifiedLinks: 'Verified External Profiles',
    backToHome: 'Return to Home',
    readTimeOrScope: 'Technical Brief',
  },
  home: {
    hero: {
      kicker: 'International Agricultural Technology & Intelligent Farm Management',
      headline: 'Engineering Intelligence for Agriculture.',
      supporting:
        'Connecting livestock science, animal nutrition and agronomic intelligence in one integrated digital system.',
      secondary: 'Transforming agricultural knowledge and farm data into practical production decisions.',
      primaryCta: 'Explore Our Platform',
      secondaryCta: 'Discover FilaliNutri',
      tertiaryCta: 'Contact Us',
      captionPhoto: 'Conceptual aerial agricultural landscape at golden hour',
      pillarsLine: 'Livestock · Animal Nutrition · Forage Systems',
      scrollHint: 'Scroll to explore',
    },
    approach: {
      kicker: 'The FilaliNutri Approach',
      title: 'Where Agricultural Science Meets Intelligent Technology.',
      intro:
        'Modern agricultural enterprises often suffer from fragmented tools: herd logs sit separately from ration spreadsheets, while forage inventories are managed independently from financial cost tracking. FilaliNutri unifies five core disciplines into one coherent decision architecture.',
      diagramInstruction: 'Select any discipline node to inspect how it connects within the FilaliNutri architecture.',
      coreLabel: 'DECISION CORE',
      inputsLabel: 'INPUTS',
      outputsLabel: 'OUTPUTS',
      screeningRoom: {
        roomNote: 'Authentic field photography & video',
        tablistLabel: 'Five scientific disciplines of the FilaliNutri architecture',
        connectedLabel: 'CONNECTED DISCIPLINES',
        photoTag: 'DOCUMENTARY STILL',
        videoTag: 'FIELD VIDEO · 0:16',
        playVideo: 'Play field video',
        pauseVideo: 'Pause field video',
        videoCaption: 'Fattening bulls observed inside a real production pen',
        captions: {
          heroBarnAlley: 'Open-sided dairy barn with ventilation fans and mixed-breed feeding alley',
          dairyBarnCorridor: 'Symmetrical cathedral-roof dairy housing corridor during feeding',
          calfHousingFacility: 'Calf housing alley equipped with overhead climate circulation units',
          ultrasoundScan: 'Portable veterinary ultrasound equipment used for clinical monitoring',
          calfTraceability: 'Individual ear-tag identification on fresh straw bedding',
          cottonseedFeed: 'Raw whole cottonseed ration sample inspected prior to formulation',
          founderBarnLabCoat: 'Zootechnical engineering inspection inside a dairy feeding corridor',
          founderFreestallInspection: 'Field observation inside a resting freestall cattle area',
          beefGenetics: 'Beef bull housed inside a straw-bedded fattening facility',
        },
      },
      nodes: [
        {
          id: 'engineering',
          index: '01',
          title: 'Agricultural Engineering',
          summary: 'Translates barn infrastructure, mechanized harvesting, and biological systems into structured software workflows.',
          inputs: 'Facility capacities, housing conditions, equipment cycles',
          outputs: 'Standardized operational parameters & farm-level constraints',
        },
        {
          id: 'animal_production',
          index: '02',
          title: 'Animal Production',
          summary: 'Tracks physiological stages, reproductive timelines, growth trajectories, and biosurveillance across seven species.',
          inputs: 'Herd structure, breeding events, health & clinical observations',
          outputs: 'Group physiological profiles & herd performance indicators',
        },
        {
          id: 'scientific_nutrition',
          index: '03',
          title: 'Scientific Nutrition',
          summary: 'Applies established INRAE and Net Energy evaluation frameworks to balance energy, protein, fiber, and dry matter.',
          inputs: 'Feed composition, forage dry matter, species requirements',
          outputs: 'Calibrated rations & nutritional margin evaluations',
        },
        {
          id: 'farm_management',
          index: '04',
          title: 'Farm Management',
          summary: 'Links forage stocks, crop harvests, purchased concentrates, and feeding costs into unified operational control.',
          inputs: 'Forage reserves, input procurement, daily allocation logs',
          outputs: 'Inventory visibility & cost-per-unit production analysis',
        },
        {
          id: 'data_analysis',
          index: '05',
          title: 'Agricultural Data Analysis',
          summary: 'Synthesizes historical production records, climate stress factors, and ration efficiency into actionable decisions.',
          inputs: 'Longitudinal farm records, ambient temperature-humidity context',
          outputs: 'Decision alerts, efficiency benchmarks & strategic scenarios',
        },
      ],
    },
    platformSection: {
      kicker: 'The Platform',
      title: 'An Integrated Approach to Agricultural Management.',
      subtitle:
        'Four interconnected operational pillars built from real agricultural engineering practice, engineered for clarity under field conditions.',
      cards: [
        {
          id: 'livestock',
          title: 'Livestock Management',
          description:
            'Individual and group herd registries, reproduction tracking, early-life calf traceability, clinical observations, and biosurveillance workflows.',
          metricsLabel: 'Multi-Species Herd Registry · Reproduction & Health',
          page: 'livestock',
        },
        {
          id: 'nutrition',
          title: 'Animal Nutrition',
          description:
            'Precision ration balancing anchored in French INRAE and American Net Energy systems, accounting for physiological stage and thermal environment.',
          metricsLabel: 'INRAE UF/PDI · American Net Energy System',
          page: 'nutrition',
        },
        {
          id: 'crops',
          title: 'Crops & Forage',
          description:
            'Connecting wheat, barley, oats, alfalfa, and conserved silages directly to herd dry-matter demand and seasonal feed autonomy.',
          metricsLabel: 'Forage Inventory · Silage Quality · Crop Cycles',
          page: 'crops-forage',
        },
        {
          id: 'intelligence',
          title: 'Farm Intelligence',
          description:
            'Cross-referencing nutritional outputs, feed costs, and production responses to support clear technical and economic decisions.',
          metricsLabel: 'Offline-First Core · Structured Analytics',
          page: 'platform',
        },
      ],
    },
    speciesSection: {
      kicker: 'Multi-Species Management',
      title: 'Engineered Across Seven Key Agricultural Species.',
      subtitle:
        'Rather than forcing diverse production systems into a single dairy template, FilaliNutri models species-specific physiology, feed intake capacity, and nutritional requirements.',
      stageHeading: 'Tracked Physiological & Production Stages',
      parametersHeading: 'Primary Technical Parameters',
      referenceHeading: 'Nutritional Evaluation Basis',
      species: [
        {
          id: 'cattle',
          name: 'Cattle',
          latin: 'Bos taurus / Bos indicus',
          focus: 'Dairy lactation curves, beef finishing efficiency, replacement heifer growth, and reproductive management.',
          nutritionalSystem: 'INRAE (UFL, UFV, PDIN, PDIE, UEL/UEB) & NASEM Net Energy (NEl, NEm, NEg)',
          physiologicalStages: ['Lactating cows', 'Dry & transition cows', 'Calves & replacement heifers', 'Growing & finishing beef'],
          keyParameters: ['Dry Matter Intake (kg DM/d)', 'Milk yield & fat/protein correction', 'Body Condition Score (BCS)', 'Forage-to-concentrate ratio'],
        },
        {
          id: 'sheep',
          name: 'Sheep',
          latin: 'Ovis aries',
          focus: 'Flock nutrition across arid and Mediterranean systems, prolificacy support, and lamb fattening efficiency.',
          nutritionalSystem: 'INRAE Small Ruminant Standards (UFL, UFV, PDI, Fill Units) & NRC',
          physiologicalStages: ['Flushing & mating ewes', 'Late gestation (single/twin)', 'Lactating ewes', 'Weaned & fattening lambs'],
          keyParameters: ['Litter size adjustment', 'Rangeland vs. barn supplementation', 'Average Daily Gain (ADG)', 'Mineral & urinary calculi balance'],
        },
        {
          id: 'goats',
          name: 'Goats',
          latin: 'Capra hircus',
          focus: 'Browse-adapted intake modeling, dairy goat ration formulation, and kid-rearing performance.',
          nutritionalSystem: 'INRAE Caprine System & NRC Small Ruminant Net Energy',
          physiologicalStages: ['Dairy does', 'Pregnant does', 'Growing kids', 'Breeding bucks'],
          keyParameters: ['Selective intake behavior', 'Fiber digestibility (NDF/ADF)', 'Energy density during peak lactation', 'Parasite & biosurveillance logs'],
        },
        {
          id: 'equines',
          name: 'Equines',
          latin: 'Equus caballus',
          focus: 'Balanced forage-first nutrition for breeding mares, growing foals, and working or sport horses.',
          nutritionalSystem: 'INRAE Equine System (UFC, MADC) & NRC Equine',
          physiologicalStages: ['Maintenance & light/heavy work', 'Gestating & lactating mares', 'Growing yearlings', 'Breeding stallions'],
          keyParameters: ['Equine Feed Units (UFC)', 'Digestible protein (MADC)', 'Starch ceiling per meal', 'Forage hygiene & hydration'],
        },
        {
          id: 'camels',
          name: 'Camels',
          latin: 'Camelus dromedarius',
          focus: 'Arid-zone dairy and meat production modeling adapted to low-quality roughage utilization and water efficiency.',
          nutritionalSystem: 'Species-adapted Arid Ruminant & INRAE/CIRAD-referenced Camelid Equations',
          physiologicalStages: ['Lactating she-camels', 'Pregnant females', 'Growing calves', 'Racing & working camels'],
          keyParameters: ['Arid browse & halophyte tolerance', 'Energy partitioning in heat stress', 'Mineral balance (Na, Ca, P)', 'Herd mobility & calving intervals'],
        },
        {
          id: 'rabbits',
          name: 'Rabbits',
          latin: 'Oryctolagus cuniculus',
          focus: 'Intensive reproductive doe management, digestive health fiber thresholds, and fattening feed conversion.',
          nutritionalSystem: 'INRAE Lagomorph Digestible Energy & Critical Fiber Standards',
          physiologicalStages: ['Reproductive does', 'Lactating does with litters', 'Post-weaning kits', 'Fattening growers'],
          keyParameters: ['Digestible Energy (kcal DE/kg)', 'Lignocellulose & ADF fiber floor', 'Protein-to-energy ratio', 'Feed Conversion Ratio (FCR)'],
        },
        {
          id: 'poultry',
          name: 'Poultry',
          latin: 'Gallus gallus domesticus',
          focus: 'Broiler growth phase formulation, layer hen amino-acid precision, and flock environmental monitoring.',
          nutritionalSystem: 'Metabolizable Energy (AME / TMEn) & Ideal Digestible Amino Acid Profiles',
          physiologicalStages: ['Starter phase', 'Grower & finisher broilers', 'Pullet rearing', 'Peak & late-phase layers'],
          keyParameters: ['AMEn (kcal/kg)', 'Digestible Lysine & Methionine', 'Calcium-to-available-phosphorus', 'Thermal stress intake adjustment'],
        },
      ],
    },
    scienceSection: {
      kicker: 'Scientific Foundation',
      title: 'Built on Established Scientific Nutritional References.',
      subtitle:
        'FilaliNutri does not rely on arbitrary rules of thumb. Its calculation architecture integrates internationally recognized animal nutrition frameworks calibrated for real-world feedstuffs and regional climates.',
      inraeTitle: 'French INRAE-Based Methodologies',
      inraeBody:
        'Structured around Feed Units for Lactation and Meat (UFL/UFV), Metabolizable Protein supplied by feed and microbial synthesis (PDIN/PDIE), and physical Fill Units (UEL/UEB) to predict voluntary dry matter intake accurately.',
      inraeUnits: ['UFL / UFV Energy', 'PDIN / PDIE Protein', 'Fill Units (UE)', 'UFC / MADC Equine'],
      neTitle: 'American Net Energy System',
      neBody:
        'Integrates NASEM / NRC Net Energy partitioning for Maintenance (NEm), Gain (NEg), and Lactation (NEl), alongside Metabolizable Protein (MP) and neutral detergent fiber (NDF) constraints for high-precision ration evaluation.',
      neUnits: ['NEl Lactation', 'NEm Maintenance', 'NEg Growth & Gain', 'Metabolizable Protein'],
      dimensions: [
        {
          title: 'Species-Specific Physiology',
          detail: 'Distinct digestive mechanics for ruminants, hindgut fermenters, lagomorphs, and avian species.',
        },
        {
          title: 'Production Systems',
          detail: 'Adaptable across intensive zero-grazing barns, semi-intensive mixed farms, and arid pastoral systems.',
        },
        {
          title: 'Local Feed Resources',
          detail: 'Supports regional cereal straws, olive by-products, irrigated alfalfa, and farm-grown silages.',
        },
        {
          title: 'Climatic Considerations',
          detail: 'Accounts for Temperature-Humidity Index (THI) impacts on dry matter intake and maintenance energy.',
        },
      ],
      disclaimer:
        'Transparency Statement: French INRAE methodologies and the American Net Energy system are established public scientific references integrated into FilaliNutri software models. Their citation reflects methodological alignment and implies no official endorsement, certification, or partnership.',
    },
    cropsSection: {
      kicker: 'Crops & Forage Integration',
      title: 'Connecting Field Agronomy Directly to the Feed Bunk.',
      subtitle:
        'Livestock profitability and sustainability depend on forage quality, harvest timing, and crop-by-product planning. FilaliNutri bridges agronomy and animal nutrition in a single workflow.',
      crops: [
        { name: 'Maize & Sorghum', role: 'High-energy silage & grain sources calibrated for starch fermentation', keyMetric: 'UFL/UFV · NEg/NEl' },
        { name: 'Faba Bean & Soybean', role: 'Protein-rich legumes balancing nitrogen & amino acid density', keyMetric: 'PDIN/PDIE · Protein' },
        { name: 'Ryegrass & Alfalfa', role: 'Digestible grass & high-calcium legume forages supporting rumen buffer', keyMetric: 'DM · Ca & K Balance' },
        { name: 'Wheat, Barley & Triticale', role: 'Multi-purpose cereals linking grain energy, whole-crop silage & straw', keyMetric: 'Starch · NDF · UFL' },
      ],
      cta: 'Explore Crops & Forage Module',
      altPlains: 'North African cereal and forage plains beneath mountain ridges',
      altBaling: 'Mechanized forage and straw baling operations',
      altSilage: 'Chopped silage fiber structure and kernel fraction',
    },
    internationalSection: {
      kicker: 'International Outlook',
      title: 'Connecting Agricultural Innovation Across Markets.',
      subtitle:
        'Designed for agricultural enterprises, cooperatives, and institutions operating across diverse agro-climatic corridors—where feed efficiency, water stewardship, and climate resilience are strategic priorities.',
      regions: [
        {
          name: 'North Africa & Maghreb',
          focus: 'Cereal-forage integration, dairy intensification, and semi-arid flock management.',
        },
        {
          name: 'Sub-Saharan Africa',
          focus: 'Practical offline-first farm records, pastoral-to-feedlot nutrition, and herd health tracking.',
        },
        {
          name: 'MENA & GCC',
          focus: 'Collective Gulf & MENA systems (Saudi Arabia, UAE, Qatar, Kuwait, Bahrain, Oman): imported forage precision, camelids & heat mitigation.',
        },
        {
          name: 'Europe & North America',
          focus: 'INRAE & NASEM precision dairy, beef, and poultry workflows across FR, DE, ES, NL, BE, US & CA.',
        },
        {
          name: 'China & Australia',
          focus: 'Diverse agroclimatic reach spanning intensive multi-species barns and extensive dryland pastoral systems.',
        },
      ],
      note: 'Regional scope reflects FilaliNutri’s technical design priorities and market vision; no unverified local offices or institutional partnerships are implied.',
      agroclimaticMap: {
        headerTitle: 'Global Agroclimatic Intelligence Atlas',
        headerMeta: 'Natural Earth 1:110m · Köppen-Geiger Grouped Agroclimatic Zones',
        ariaLabel: 'Interactive world map showing Köppen-Geiger agroclimatic zones and FilaliNutri priority geographic corridors across Africa, MENA, and GCC',
        layerAll: 'All Layers',
        layerPriority: 'Priority Markets',
        layerClimate: 'Climate Zones',
        priorityLegendLabel: 'Priority Geographic Markets (Africa, Maghreb, Middle East & GCC)',
        applicabilityLegendLabel: 'Global Agroclimatic Applicability (Technical Relevance)',
        characteristicsLabel: 'Agroclimatic Characteristics',
        applicationsLabel: 'Livestock & Forage Applications',
        regionsLabel: 'Representative Regions',
        priorityBadge: 'Priority Market Focus',
        applicabilityBadge: 'Global Agroclimatic Applicability',
        corridorHeading: 'Priority Geographic Corridors',
        regionLabels: {
          northAfrica: 'North Africa',
          sahel: 'Sahel',
          subSaharan: 'Sub-Saharan Africa',
          gcc: 'GCC',
          europe: 'Europe',
          southAsia: 'South Asia',
          eastAsia: 'China',
          latinAmerica: 'Latin America',
          oceania: 'Australia',
          northAmerica: 'N. America',
        },
        zones: {
          arid: {
            name: 'Arid & Hyper-Arid',
            koppen: 'BWh / BWk',
            characteristics: 'Extreme heat load, scarce precipitation, high evaporation, and heavy reliance on irrigated forages or imported feedstuffs.',
            applications: 'Heat-stress THI intake calibration, camel and small-ruminant efficiency, controlled-environment dairy cooling, and imported ration ROI tracking.',
            regions: 'Sahara, Arabian Peninsula & GCC (SA, AE, QA, KW, BH, OM), Iraq, Jordan, interior Australia',
            isPriorityCore: true,
          },
          semi_arid: {
            name: 'Semi-Arid & Dry Steppe',
            koppen: 'BSh / BSk',
            characteristics: 'Seasonal low rainfall, volatile biomass yields, pastoral-to-sedentary transitions, and acute dry-season feed deficits.',
            applications: 'Seasonal forage reserve forecasting, small-ruminant supplementation, agro-byproduct valorization, and water-smart stocking planning.',
            regions: 'Sahel belt, Horn of Africa, Southern Africa margins, Central Asian steppe, northern Mexico',
            isPriorityCore: true,
          },
          mediterranean: {
            name: 'Mediterranean',
            koppen: 'Csa / Csb',
            characteristics: 'Mild wet winters supporting cereal-legume rotations contrasted with hot, dry summers compressing rain-fed forage quality.',
            applications: 'Cereal-forage dry matter balancing, winter silage planning, dairy intensification, and legume protein autonomy (alfalfa, faba bean).',
            regions: 'Morocco, Tunisia, northern Maghreb rim, Southern Europe, Levant, Turkey',
            isPriorityCore: true,
          },
          tropical_savanna: {
            name: 'Tropical Savanna & Seasonal',
            koppen: 'Aw / As',
            characteristics: 'Pronounced wet and dry seasons driving cyclical pasture protein deficits and mixed crop-livestock biomass variation.',
            applications: 'Offline-first herd registries, wet-to-dry season ration transitions, fattening growth curves, and preventive biosurveillance.',
            regions: 'West, East & Southern Africa, Brazilian Cerrado, India, Southeast Asian mainland',
            isPriorityCore: true,
          },
          humid_tropical: {
            name: 'Humid Tropical',
            koppen: 'Af / Am',
            characteristics: 'Year-round high temperature and humidity creating elevated thermal stress, parasite pressure, and forage preservation challenges.',
            applications: 'High-humidity THI adjustments, fiber digestibility checks, One Health biosecurity tracking, and silage stability monitoring.',
            regions: 'Central Africa basin, Amazon rim, Indonesia, Malaysia, Philippines, Central America',
            isPriorityCore: true,
          },
          temperate: {
            name: 'Temperate Oceanic & Continental',
            koppen: 'Cfb / Dfb',
            characteristics: 'Four-season grass and cereal cycles supporting high-forage dairy systems, intensive silage conservation, and winter barn housing.',
            applications: 'High-yield INRAE / Net Energy ration precision, forage-to-concentrate margin control, and multi-lot herd performance analytics.',
            regions: 'Central & Northern Europe, North America, New Zealand, southern Chile',
            isPriorityCore: false,
          },
          subtropical: {
            name: 'Subtropical',
            koppen: 'Cfa / Cwa',
            characteristics: 'Warm humid summers paired with productive double-cropping rotations linking grain, oilseed meals, and intensive livestock.',
            applications: 'Integrated dairy, beef, and poultry protein-energy balancing, heat-wave transition support, and feed-cost scenario planning.',
            regions: 'East China, Argentina, Uruguay, Paraguay, Japan, South Korea',
            isPriorityCore: false,
          },
          highland: {
            name: 'Highland & Mountainous',
            koppen: 'H / ET / Cwb',
            characteristics: 'Cooler elevation-driven temperatures, steep pasture topography, shorter growing windows, and mixed small-ruminant/dairy systems.',
            applications: 'Cold-season maintenance energy calibration, alpine/highland grazing records, and multi-species herd resilience monitoring.',
            regions: 'Ethiopian Highlands, Andes (Peru, Bolivia), Himalayas, Alps, Caucasus',
            isPriorityCore: false,
          },
        },
      },
    },
    founderSection: {
      kicker: 'Leadership & Engineering Origin',
      name: 'Adem Filali',
      title: 'Agricultural Engineer | Founder of FilaliNutri',
      bio: 'Adem Filali is an agricultural engineer specializing in animal and forage production. His professional interests include livestock nutrition, agricultural management, animal health, biosurveillance, One Health and agricultural technology. Through FilaliNutri, he aims to make science-based agricultural decision support more accessible to professional agricultural businesses across Africa and the wider WANA region.',
      portfolioEn: 'Official Portfolio (EN)',
      portfolioZh: 'Chinese Portfolio (ZH)',
      linkedin: 'LinkedIn Profile',
      fullProfileCta: 'View Full Founder Profile',
    },
    finalCta: {
      title: 'Let’s Advance Agricultural Intelligence Together.',
      subtitle:
        'Connect with FilaliNutri for platform demonstrations, institutional collaboration, or technical discussions tailored to your agricultural operations.',
      primaryBtn: 'Request a Demonstration',
      secondaryBtn: 'Contact the Founder',
    },
  },
  aboutPage: {
    kicker: 'About FilaliNutri',
    title: 'Bridging Field Agronomy, Animal Science, and Enterprise Software.',
    lead:
      'FilaliNutri was initiated from direct engineering work in commercial barns, forage fields, and veterinary diagnostics—where decisions require scientific precision rather than guesswork.',
    sections: [
      {
        heading: 'Why FilaliNutri Exists',
        body: [
          'Across North Africa, the Gulf, and wider emerging agricultural markets, livestock and forage producers manage complex biological and economic systems. Yet critical decisions—how to balance a dairy ration when forage dry matter shifts, or how to align crop harvests with herd expansion—often rely on disconnected spreadsheets or static paper records.',
          'FilaliNutri translates established animal nutrition models, forage agronomy, and herd management discipline into an accessible, structured digital platform built for working engineers, farm managers, and agricultural enterprises.',
        ],
      },
      {
        heading: 'One Health & Biosurveillance Perspective',
        body: [
          'Sustainable livestock production cannot separate nutrition from animal health and environmental stewardship. Balanced rations strengthen metabolic resilience, reduce nutrient waste, and support preventive herd health monitoring.',
          'By keeping reproductive records, clinical observations, and nutritional histories in one unified structure, FilaliNutri reinforces practical One Health and biosurveillance awareness at farm level.',
        ],
      },
    ],
    pillars: [
      {
        number: '01',
        title: 'Field-Grounded Engineering',
        detail: 'Built from firsthand barn, feedlot, and forage-field experience rather than abstract software assumptions.',
      },
      {
        number: '02',
        title: 'Methodological Rigor',
        detail: 'Anchored in recognized INRAE and American Net Energy systems with transparent scientific unit definitions.',
      },
      {
        number: '03',
        title: 'Offline-First Accessibility',
        detail: 'Engineered to remain dependable in rural agricultural zones with intermittent internet connectivity.',
      },
      {
        number: '04',
        title: 'Regional Adaptability',
        detail: 'Multilingual architecture (EN, FR, ES, AR, ZH, DE, IT) ready for international cooperation and diverse feed matrices.',
      },
    ],
    fieldToSoftwareCaption: 'Adem Filali conducting field evaluation inside a commercial dairy facility.',
  },
  platformPage: {
    kicker: 'The FilaliNutri Platform',
    title: 'Modular Architecture for Complete Production Oversight.',
    lead:
      'Every module in FilaliNutri shares a unified biological and economic data model—while clearly distinguishing operational capabilities from components in active development.',
    statusLegendTitle: 'Development Transparency',
    statusLegendOperational: 'Operational Core — Active functional foundation and calculation workflows',
    statusLegendDevelopment: 'In Active Development — Scheduled engineering expansion and advanced integration',
    modules: [
      {
        id: 'livestock',
        code: 'Module A',
        title: 'Livestock Management',
        status: 'operational',
        statusLabel: 'Operational Core',
        summary:
          'Structured herd and flock registries across seven species, capturing animal identification, physiological groups, reproduction events, and health observations.',
        capabilities: [
          'Individual and batch animal registration with ear-tag / ID tracking',
          'Lactation, gestation, calving/lambing, and weaning timelines',
          'Reproductive ultrasound & clinical check recording',
          'Mortality, culling, and basic biosurveillance event logs',
        ],
        roadmapNote: 'Expanding automated alert thresholds for reproductive intervals and transition-period monitoring.',
        pageTarget: 'livestock',
      },
      {
        id: 'nutrition',
        code: 'Module B',
        title: 'Animal Nutrition',
        status: 'operational',
        statusLabel: 'Operational Core',
        summary:
          'Scientific ration formulation and evaluation engine integrating INRAE (UFL, UFV, PDI, UE) and American Net Energy (NEm, NEg, NEl) frameworks.',
        capabilities: [
          'Feedstuff library covering forages, grains, silages, and agro-byproducts',
          'Multi-species requirement calculation by body weight, yield, and physiological stage',
          'Dry matter intake checks, NDF fiber balance, and protein-energy synchronization',
          'Least-cost ration adjustment guidance based on local ingredient pricing',
        ],
        roadmapNote: 'Adding expanded mineral/trace-element micro-balancing and dynamic heat-stress intake corrections.',
        pageTarget: 'nutrition',
      },
      {
        id: 'crops',
        code: 'Module C',
        title: 'Crops & Forage',
        status: 'operational',
        statusLabel: 'Operational Core',
        summary:
          'Aligns parcel-level forage production—wheat, barley, oats, alfalfa, and conserved silages—directly with annual livestock dry matter requirements.',
        capabilities: [
          'Plot and crop cycle tracking for major cereals and leguminous forages',
          'Harvest yield, dry matter percentage, and bale/silage lot cataloging',
          'Forage autonomy forecasting against herd headcount projections',
          'Pasture and rotational grazing scheduling support',
        ],
        roadmapNote: 'Developing satellite/weather data connectors for regional biomass and irrigation advisory.',
        pageTarget: 'crops-forage',
      },
      {
        id: 'intelligence',
        code: 'Module D',
        title: 'Farm Intelligence',
        status: 'development',
        statusLabel: 'In Active Development',
        summary:
          'Cross-module analytical layer correlating nutritional inputs, herd productivity, and seasonal climate pressure into executive farm insights.',
        capabilities: [
          'Feed efficiency tracking (milk or weight gain per kg dry matter)',
          'Temperature-Humidity Index (THI) stress correlation views',
          'Scenario comparison for feed price volatility and herd expansion',
          'Exportable technical briefs for veterinarians, nutritionists, and farm owners',
        ],
        roadmapNote: 'Currently refining longitudinal benchmark dashboards and offline-to-cloud synchronization protocols.',
      },
      {
        id: 'finance',
        code: 'Module E',
        title: 'Inventory & Financial Analysis',
        status: 'development',
        statusLabel: 'In Active Development',
        summary:
          'Links physical feed stocks, veterinary consumables, and crop inputs to daily ration cost and income-over-feed-cost (IOFC) indicators.',
        capabilities: [
          'Silo, warehouse, and forage-stack depletion tracking',
          'Daily feed cost per animal group and per liter/kg produced',
          'Procurement reorder alerts based on ration consumption rates',
          'Unit-level margin summaries for enterprise planning',
        ],
        roadmapNote: 'Undergoing validation with multi-lot cost accounting workflows for mixed crop-livestock farms.',
      },
    ],
    transparencyNote:
      'Note on Software Visuals: FilaliNutri does not display fabricated software screenshots. All capabilities described above reflect real architectural design and ongoing engineering milestones.',
  },
  livestockPage: {
    kicker: 'Livestock Management',
    title: 'Precision Herd Oversight Built on Real Clinical & Barn Practice.',
    lead:
      'Effective livestock operations depend on accurate individual traceability, timely reproductive intervention, and disciplined biosurveillance across every physiological stage.',
    workflows: [
      {
        number: '01',
        title: 'Identification & Early-Life Traceability',
        description:
          'Register animals individually or by production lot from birth, capturing maternal lineage, birth weight, ear-tag identifiers, and colostrum/weaning milestones.',
        indicators: ['Ear-tag & batch IDs', 'Calf growth & weaning logs', 'Replacement selection history'],
      },
      {
        number: '02',
        title: 'Reproduction & Diagnostic Continuity',
        description:
          'Synchronize insemination records, pregnancy confirmations (including field ultrasound checks), dry-off dates, and expected parturition calendars.',
        indicators: ['Calving / lambing intervals', 'Ultrasound exam tracking', 'Dry-period transition flags'],
      },
      {
        number: '03',
        title: 'Health, Biosurveillance & One Health',
        description:
          'Maintain structured vaccination schedules, antiparasitic treatments, clinical observations, and biosecurity event logs to protect herd resilience.',
        indicators: ['Treatment & withdrawal logs', 'Morbidity pattern tracking', 'Biosecurity protocol checklists'],
      },
    ],
    clinicalTitle: 'Pasture Oversight & Field Diagnostics to Digital History',
    clinicalBody:
      'In commercial livestock environments, critical observations happen both on pasture and chute-side—during body-condition checks, ultrasound pregnancy exams, and calf care. FilaliNutri structures these observations so nutritionists and veterinarians share one verified reality.',
    pastureCaption: 'Montbéliarde dual-purpose cattle grazing structured green pasture under natural light.',
    ultrasoundCaption: 'Field reproductive & clinical ultrasound evaluation (CHISON 600VET) during herd monitoring.',
    calfCaption: 'Individual calf identification (ear tag TN 21 0041 5470) on clean straw bedding.',
    housingCaption: 'Structured calf housing and ventilated barn aisle organization.',
    videoTitle: 'Beef Conformation & Fattening Performance Assessment',
    videoSubtitle:
      'Field evaluation of fattening bulls integrates muscular conformation, live weight gain trajectories (ADG), and high-energy finishing rations calibrated for digestive stability.',
    videoCaption: 'Fattening bulls live conformation showcase — muscular development and finishing condition monitoring.',
  },
  nutritionPage: {
    kicker: 'Animal Nutrition',
    title: 'Scientific Ration Formulation Without Black-Box Guesswork.',
    lead:
      'Feed typically represents the largest operational cost in livestock production. FilaliNutri integrates established international evaluation systems so engineers can balance performance, digestive health, and ration economics.',
    explorerTitle: 'Interactive Nutritional Framework Explorer',
    explorerSubtitle:
      'Compare how the French INRAE and American Net Energy systems evaluate key animal categories within the FilaliNutri methodological model.',
    selectFramework: 'Evaluation System',
    selectCategory: 'Animal Category',
    frameworks: [
      {
        id: 'inrae',
        label: 'French INRAE Reference',
        origin: 'INRAE Feed Unit & PDI System',
        description:
          'Evaluates net energy via Forage Units (UFL for lactation, UFV for meat) and separates rumen-degradable protein (PDIN) from energy-limited microbial protein (PDIE), paired with Fill Units (UE) to model intake.',
        energyUnit: 'UFL / UFV per kg DM',
        proteinUnit: 'g PDIN & PDIE / kg DM',
        intakeUnit: 'Fill Units (UEL / UEB)',
      },
      {
        id: 'net_energy',
        label: 'American Net Energy System',
        origin: 'NASEM / NRC Net Energy Partitioning',
        description:
          'Separates dietary energy into Net Energy for Maintenance (NEm), Gain (NEg), and Lactation (NEl), evaluating Metabolizable Protein (MP), physically effective NDF, and dry matter intake dynamics.',
        energyUnit: 'Mcal NEl / NEm / NEg per kg DM',
        proteinUnit: 'g Metabolizable Protein (MP)',
        intakeUnit: 'kg Dry Matter Intake (DMI)',
      },
    ],
    categories: [
      {
        id: 'dairy_lactating',
        label: 'High-Yield Dairy Cow',
        dmRange: '18 – 25 kg DM / day',
        energyLabel: '0.92 – 0.98 UFL/kg DM  |  1.62 – 1.72 Mcal NEl/kg',
        proteinLabel: '100 – 112 g PDI/kg DM  |  16 – 17.5% CP equiv.',
        forageRatio: '50% – 65% Forage DM',
        fiberNote: 'Minimum 28–32% NDF to maintain rumen pH and butterfat stability.',
      },
      {
        id: 'beef_finishing',
        label: 'Finishing Beef Cattle',
        dmRange: '8 – 12 kg DM / day',
        energyLabel: '0.95 – 1.05 UFV/kg DM  |  1.25 – 1.40 Mcal NEg/kg',
        proteinLabel: '90 – 105 g PDI/kg DM  |  12.5 – 14% CP equiv.',
        forageRatio: '20% – 40% Forage DM',
        fiberNote: 'Controlled starch fermentation with adequate effective fiber to prevent acidosis.',
      },
      {
        id: 'sheep_lactation',
        label: 'Lactating Ewe (Twin Litter)',
        dmRange: '2.0 – 2.8 kg DM / day',
        energyLabel: '0.88 – 0.96 UFL/kg DM  |  1.50 – 1.65 Mcal NEl/kg',
        proteinLabel: '105 – 120 g PDI/kg DM  |  15 – 17% CP equiv.',
        forageRatio: '55% – 70% Forage DM',
        fiberNote: 'High energy density critical in early lactation to limit body reserve mobilization.',
      },
      {
        id: 'camel_lactation',
        label: 'Lactating Dromedary Camel',
        dmRange: '9 – 14 kg DM / day',
        energyLabel: '0.78 – 0.88 UFL/kg DM  |  1.35 – 1.50 Mcal NEl/kg',
        proteinLabel: '80 – 95 g PDI/kg DM  |  12 – 14% CP equiv.',
        forageRatio: '65% – 85% Roughage / Browse DM',
        fiberNote: 'Superior low-quality fiber digestion and urea recycling adapted to arid forages.',
      },
    ],
    feedAnalysisTitle: 'Physical Forage Evaluation & Bunk Execution',
    feedAnalysisBody:
      'Formulation on paper only succeeds when physical silage particle length, raw feedstuff quality, and bunk presentation match calculated assumptions.',
    forageInclusionLabel: 'Forage Inclusion',
    silageCaption: 'Macro inspection of chopped silage fiber structure and grain fraction.',
    feedingCaption: 'Dual-breed dairy barn with forced ventilation and structured feed bunks.',
    cottonseedCaption: 'On-site inspection of whole cottonseed lint and oilseed feed quality.',
  },
  cropsPage: {
    kicker: 'Crops & Forage',
    title: 'Agronomic Planning Anchored to Herd Nutritional Demand.',
    lead:
      'In sustainable agricultural systems, crop production and livestock nutrition form a continuous biological cycle: soil and forage quality determine ration performance, while manure nutrients return to the land.',
    bridgeTitle: 'Closing the Gap Between Agronomy and Animal Feeding',
    bridgeBody:
      'Instead of treating parcels purely by fresh tonnage, FilaliNutri evaluates every crop—from cereals and high-energy silages to protein-dense legumes and oilseeds—in harvested Dry Matter, metabolizable energy, digestible protein, and macro-mineral composition.',
    filterLabels: {
      all: 'All Crops & Forages',
      energy: 'Energy Crops',
      protein: 'Protein Crops',
      forage: 'Forages & Pastures',
    },
    categoryTags: {
      energy: 'Energy-Rich Crop',
      protein: 'Protein-Rich Crop',
      forage: 'Structural Forage',
    },
    resources: [
      {
        name: 'Maize (Corn)',
        botanical: 'Zea mays',
        category: 'energy',
        useCase: 'Benchmark high-yielding whole-plant silage and concentrate energy grain for dairy and fattening bulls.',
        nutritionalRole: 'Concentrated fermentable starch and UFL/NE energy density; naturally low in crude protein and Calcium (Ca).',
      },
      {
        name: 'Sorghum',
        botanical: 'Sorghum bicolor',
        category: 'energy',
        useCase: 'Heat- and drought-resilient summer forage, silage, and grain crop for water-limited Mediterranean and African basins.',
        nutritionalRole: 'High biomass energy alternative to maize requiring careful Potassium (K) and hydrocyanic stage management.',
      },
      {
        name: 'Triticale',
        botanical: '× Triticosecale',
        category: 'energy',
        useCase: 'Robust wheat–rye hybrid delivering superior winter forage yield, whole-crop silage, and feed grain.',
        nutritionalRole: 'Bridges grain starch energy and digestible cell-wall fiber across autumn-spring crop rotations.',
      },
      {
        name: 'Barley',
        botanical: 'Hordeum vulgare',
        category: 'energy',
        useCase: 'Drought-tolerant cereal essential across North Africa and WANA beef feedlots and sheep flocks.',
        nutritionalRole: 'Rapidly fermentable rumen energy grain alongside green-chop or spring hay production.',
      },
      {
        name: 'Wheat',
        botanical: 'Triticum aestivum / durum',
        category: 'energy',
        useCase: 'Dual-role cereal supplying milling energy byproducts (bran) and physically effective straw.',
        nutritionalRole: 'Starch energy base and structural NDF fiber anchor for balanced total mixed rations.',
      },
      {
        name: 'Faba Bean (Field Bean)',
        botanical: 'Vicia faba',
        category: 'protein',
        useCase: 'Regional Mediterranean protein-rich grain legume reducing dependence on imported protein meals.',
        nutritionalRole: '26–30% crude protein nitrogen source rich in lysine, pairing naturally with barley, maize, and triticale.',
      },
      {
        name: 'Soybean',
        botanical: 'Glycine max',
        category: 'protein',
        useCase: 'High-concentration vegetable protein and amino-acid standard in intensive dairy, beef, and poultry diets.',
        nutritionalRole: 'Elevates PDIE/Metabolizable Protein supply to unlock the energy potential of cereal silages.',
      },
      {
        name: 'Rapeseed / Canola',
        botanical: 'Brassica napus',
        category: 'protein',
        useCase: 'Agronomic rotational break crop enhancing soil structure and supplying high-quality oilseed protein meal.',
        nutritionalRole: 'Balanced methionine/cysteine protein profile complementing cereal-heavy fattening rations.',
      },
      {
        name: 'Ryegrass (Ray-Grass)',
        botanical: 'Lolium multiflorum / perenne',
        category: 'forage',
        useCase: 'Fast-growing cool-season grass managed for intensive grazing, haylage, or early-spring silage.',
        nutritionalRole: 'High soluble sugars and rapid NDF digestibility; requires monitoring of Potassium (K) uptake in transition cows.',
      },
      {
        name: 'Alfalfa',
        botanical: 'Medicago sativa',
        category: 'forage',
        useCase: 'Perennial nitrogen-fixing legume critical for high-yield dairy cattle, young stock, and equines.',
        nutritionalRole: 'Concentrated forage protein, natural Calcium (Ca) reserve, and strong rumen pH buffering capacity.',
      },
      {
        name: 'Oats',
        botanical: 'Avena sativa',
        category: 'forage',
        useCase: 'Primary conserved hay and vetch-oat forage backbone for ruminants and equines.',
        nutritionalRole: 'Palatable structural forage balancing energy density and voluntary rumen fill across seasons.',
      },
    ],
    balanceTitle: 'Ration Equilibrium: Energy–Protein Synergy & Mineral Correction',
    balanceSubtitle:
      'Agronomic crop diversity only creates biological performance when farm-grown energy crops, protein legumes, and macro-minerals are synchronized inside the ration.',
    proteinEnergyCard: {
      title: 'Protein–Energy Synchronization (UFL/NE vs. PDI/MP)',
      summary:
        'Rumen microbes require fermentable energy and degradable nitrogen to arrive simultaneously.',
      points: [
        'Pair starch- and sugar-rich energy crops (maize silage, barley, sorghum, triticale, ryegrass) with high-protein legumes and oilseeds (faba bean, soybean, alfalfa, rapeseed meal).',
        'Excess rapid energy without sufficient PDIN/MP limits growth and depresses intake; excess soluble protein without fermentable starch wastes nitrogen and taxes liver metabolism.',
        'FilaliNutri tracks PDIN–PDIE alignment and net energy ratios across every forage harvest change.',
      ],
    },
    mineralCorrectionCard: {
      title: 'Correcting Calcium (Ca) & Potassium (K) Imbalances',
      summary:
        'Cereal-dominated and intensively fertilized forage rotations frequently introduce severe Ca and K imbalances unless corrected systematically.',
      points: [
        'Calcium (Ca) Deficiency Correction: Maize silage, sorghum, triticale, and cereal grains are inherently low in Calcium; balancing with calcic legumes (alfalfa, faba bean) and calibrated mineral buffers restores target Ca:P ratios (1.5:1–2:1) and protects bone mineralization and milk yield.',
        'Potassium (K) Deficiency & Excess Control: Heavily cut forages on sandy soils can suffer K depletion, depressing yield—whereas lush ryegrass or slurry-fertilized cuts accumulate excess K (>2.5% DM), triggering hypocalcemia and hypomagnesemia unless balanced via DCAD formulation in dry cows and heat-stress electrolyte adjustments.',
      ],
    },
    galleryTitle: 'Cereal Basins, Rotational Crops & Forage Parcels',
    gallerySubtitle:
      'Field views spanning rain-fed Mediterranean cereal valleys, oilseed break crops, mechanized baling, and silvopastoral landscapes.',
    plainsCaption: 'Expansive green cereal and winter forage plains beneath mountain ridges.',
    ridgeCaption: 'Multi-parcel cereal and forage production basins integrated into regional topography.',
    rapeseedCaption: 'Flowering brassica (rapeseed) canopy in rotational protein-oilseed cropping.',
    harvestCaption: 'Large-scale mechanized cereal straw and forage baling operations.',
    tillageCaption: 'Precision soil preparation and mechanized mineral spreading across forage parcels.',
    pastoralCaption: 'Silvopastoral meadow supporting semi-extensive grazing and natural biodiversity.',
  },
  sciencePage: {
    kicker: 'Scientific Foundation & Technology',
    title: 'Methodological Rigor & Resilient Software Architecture.',
    lead:
      'Designed for institutional scrutiny by agricultural researchers, enterprise managers, and technology evaluators—combining established nutritional science with pragmatic offline-first engineering.',
    chapters: [
      {
        index: '01',
        title: 'Dual Nutritional Calculation Frameworks',
        summary:
          'FilaliNutri structures ration evaluation around both the French INRAE system (UFL, UFV, PDIN, PDIE, Fill Units) and the American Net Energy system (NEm, NEg, NEl, Metabolizable Protein).',
        points: [
          'Allows regional agronomists and international consultants to work in their preferred scientific unit system.',
          'Separates animal maintenance, growth, gestation, and lactation requirements explicitly.',
          'Evaluates associative effects between forage fiber and rapidly fermentable concentrates.',
        ],
      },
      {
        index: '02',
        title: 'Multi-Species Biological Modeling',
        summary:
          'Dedicated physiological profiles adapt calculation constraints across ruminants, hindgut fermenters, lagomorphs, and poultry.',
        points: [
          'Rumen fill and fiber-floor enforcement for cattle, sheep, goats, and camels.',
          'Starch ceiling and UFC/MADC energy-protein balance for equines.',
          'Digestible fiber floors for rabbits and ideal amino-acid profiles for poultry.',
        ],
      },
      {
        index: '03',
        title: 'Climatic & Production Parameter Integration',
        summary:
          'Laboratory tables alone fail under field heat stress or variable housing. FilaliNutri incorporates environmental modifiers into intake and requirement modeling.',
        points: [
          'Temperature-Humidity Index (THI) awareness for arid and Mediterranean summers.',
          'Adjustment factors for grazing activity vs. zero-grazing confinement barns.',
          'Dry matter variability tracking for fresh green chop and bunker silages.',
        ],
      },
      {
        index: '04',
        title: 'Agricultural Data Analysis & Decision Support',
        summary:
          'Transforms routine farm records into coherent technical indicators without overwhelming operators with unverified black-box predictions.',
        points: [
          'Longitudinal feed conversion and ration cost trends per animal group.',
          'Early detection of forage inventory deficits before seasonal transitions.',
          'Transparent calculation auditability suitable for engineering review.',
        ],
      },
    ],
    architectureTitle: 'Software Engineering Direction',
    architectureOffline:
      'Offline-First Core: Farms and rural stations frequently operate in low-connectivity zones. FilaliNutri prioritizes local data integrity and responsive offline calculation so daily ration and herd decisions never stall.',
    architectureCloud:
      'Future Cloud & IoT Possibilities: Modular architecture prepared for optional multi-site cloud synchronization, bulk-tank milk meters, automated weather stations, and RFID/sensor telemetry as farm infrastructure matures.',
    modelingTitle: 'Biometric & Morphological Decision Modeling',
    modelingBody:
      'FilaliNutri represents livestock not as static inventory numbers, but as structured biological models integrating weight curves, growth stages, body condition, and thermal energy balance.',
    modelingCaption: '3D anatomical wireframe representation illustrating structured biometric livestock modeling.',
    disclaimerBox:
      'Scientific Attribution & Independence: All references to INRAE and NASEM/NRC Net Energy frameworks denote established public scientific literature and calculation methodologies implemented within FilaliNutri. No institutional endorsement, certification, or proprietary affiliation is claimed. Proprietary internal algorithm structures remain confidential.',
  },
  internationalPage: {
    kicker: 'International Vision',
    title: 'Advancing Science-Based Agriculture Across Africa, MENA & GCC, and Global Target Markets.',
    lead:
      'Agricultural enterprises from North Africa and the Gulf Cooperation Council to Europe, North America, China, and Australia share core imperatives: feed efficiency, water stewardship, and climate-resilient livestock production.',
    corridors: [
      {
        region: 'North Africa & Maghreb',
        climateContext: 'Mediterranean to semi-arid rain-fed cereal and irrigated forage basins.',
        strategicNeed:
          'Improving dairy and small-ruminant feed autonomy through scientific forage-to-concentrate balancing and agricultural by-product valorization.',
      },
      {
        region: 'Sub-Saharan Africa',
        climateContext: 'Tropical, Sahelian, and highland mixed crop-livestock corridors.',
        strategicNeed:
          'Accessible offline-first herd management, One Health biosurveillance, and structured nutrition support for emerging commercial farms and cooperatives.',
      },
      {
        region: 'MENA & GCC',
        climateContext: 'Collective Gulf Cooperation Council (Saudi Arabia, UAE, Qatar, Kuwait, Bahrain & Oman) and wider MENA arid-to-Mediterranean ecologies.',
        strategicNeed:
          'High-precision ration balancing, heat-stress intake calibration, imported forage control, camelid and small-ruminant efficiency, and food-security analytics.',
      },
      {
        region: 'Europe & North America',
        climateContext: 'Intensive temperate oceanic, continental, and Mediterranean livestock belts across FR, DE, ES, NL, BE, US & CA.',
        strategicNeed:
          'Complementary INRAE and NASEM decision support prioritizing nitrogen efficiency, forage protein autonomy, and auditable ration economics.',
      },
      {
        region: 'China & Australia',
        climateContext: 'High-contrast continental environments from intensive modernizing barns to arid interior and temperate coastal pastoral systems.',
        strategicNeed:
          'Climate-aware forage variability management, dry-season supplementation planning, and species-specific nutritional tracking at scale.',
      },
    ],
    positioningTitle: 'Prepared for International Institutions & Research Ecosystems',
    positioningBody:
      'FilaliNutri is structured for dialogue with agricultural technology incubators, development agencies, research hubs, and commercial agribusinesses seeking grounded, scientifically credible solutions rather than superficial apps.',
    integrityStatement:
      'Integrity Notice: FilaliNutri operates independently and does not claim physical branch offices, government contracts, or formal partnerships unless officially established and announced.',
    landscapeCaption: 'Precision olive and arid-to-irrigated plantation geometry across the WANA agricultural corridor.',
  },
  founderPage: {
    kicker: 'Founder & Chief Architect',
    name: 'Adem Filali',
    role: 'Agricultural Engineer | Founder of FilaliNutri',
    verifiedBio:
      'Adem Filali is an agricultural engineer specializing in animal and forage production. His professional interests include livestock nutrition, agricultural management, animal health, biosurveillance, One Health and agricultural technology. Through FilaliNutri, he aims to make science-based agricultural decision support more accessible to professional agricultural businesses across Africa and the wider WANA region.',
    domainsTitle: 'Core Engineering & Scientific Domains',
    domains: [
      {
        title: 'Animal & Forage Production',
        detail: 'Field-level engineering across dairy cattle, beef, small ruminants, and integrated forage crop systems.',
      },
      {
        title: 'Scientific Livestock Nutrition',
        detail: 'Applied ration formulation using INRAE and Net Energy evaluation systems across diverse feed ingredients.',
      },
      {
        title: 'Biosurveillance & One Health',
        detail: 'Connecting herd preventive health, clinical monitoring, and environmental hygiene to sustainable food systems.',
      },
      {
        title: 'Agricultural Data & Cooperation',
        detail: 'Translating farm data into structured decision support for international agribusiness and research exchange.',
      },
    ],
    engagementTitle: 'Field Practice & Scientific Exchange',
    engagementBody:
      'FilaliNutri reflects years of direct observation in dairy barns, feedlots, veterinary diagnostics, and academic seminars—ensuring every software module respects the practical realities of agricultural work.',
    linksTitle: 'Official Profiles & Portfolios',
    galleryCaptions: {
      corporate: 'Adem Filali outside a modern agricultural institutional facility.',
      barn: 'Field assessment inside a structured commercial dairy barn.',
      freestall: 'Clinical and nutritional inspection inside a free-stall cattle barn.',
    },
  },
  contactPage: {
    kicker: 'Contact & Inquiries',
    title: 'Direct Dialogue With FilaliNutri.',
    lead:
      'For platform demonstrations, institutional discussions, research collaboration, or enterprise inquiries, connect directly with founder Adem Filali.',
    directChannelsTitle: 'Verified Direct Channels',
    emailLabel: 'Official Email',
    whatsappLabel: 'WhatsApp Direct',
    whatsappAction: 'Message on WhatsApp',
    wechatLabel: 'WeChat Contact',
    wechatNote: 'Add via WeChat ID / phone number: +21624853788 (manual contact; no automated QR verification).',
    linkedinLabel: 'LinkedIn',
    portfolioLabel: 'Official Portfolios',
    formTitle: 'Prepare an Institutional or Demo Inquiry',
    formNotice:
      'Zero-Cost Static Architecture Notice: This website runs as a fast static web application without a paid third-party form backend. Submitting below opens a pre-formatted inquiry directly in your email client or WhatsApp, or copies the structured message to your clipboard.',
    fields: {
      fullName: 'Full Name',
      organization: 'Organization / Institution',
      email: 'Email Address',
      country: 'Country / Region',
      subject: 'Subject',
      message: 'Message / Operational Context',
    },
    placeholders: {
      fullName: 'e.g., Dr. Karim Mansour',
      organization: 'e.g., Agricultural Investment Group / Research Center',
      email: 'name@organization.com',
      country: 'e.g., Tunisia, Morocco, France, Australia',
      subject: 'Platform Demonstration / Institutional Inquiry',
      message: 'Share your species focus, herd or farm scale, and objectives...',
    },
    submitEmailBtn: 'Open Pre-Filled Email',
    submitWhatsappBtn: 'Send via WhatsApp',
    copySummaryBtn: 'Copy Inquiry Text',
    copiedConfirm: 'Inquiry copied to clipboard',
    validationError: 'Please provide your name, a valid email address, and a brief message before dispatching.',
    dispatchedMessage: 'Your structured inquiry is ready in your selected channel.',
  },
  footer: {
    positioning: 'International Agricultural Technology & Intelligent Farm Management.',
    navigationTitle: 'Company',
    solutionsTitle: 'Platform & Science',
    connectTitle: 'Direct Contact',
    languagesTitle: 'Languages',
    copyright: '© 2026 FILALINUTRI — Founded by Adem Filali, Agricultural Engineer.',
    nonEndorsement:
      'Scientific references (INRAE, NASEM/NRC Net Energy) denote integrated methodologies and imply no institutional endorsement.',
  },
};
