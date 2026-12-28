// Curated authentic photography, wireframe technical models, and AF monogram supplied by Adem Filali.
// Redundant, casual selfie, and watermarked files have been strictly excluded.
// Paths resolve relative to Vite BASE_URL ('/') for root-domain production deployments.

const base = typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL ? import.meta.env.BASE_URL : '/';

export function assetPath(relativePath: string): string {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanRel = relativePath.replace(/^\/+/, '');
  return `${normalizedBase}${cleanRel}`;
}

export function toWebpUrl(src: string): string | null {
  if (!/\.(jpe?g)$/i.test(src)) return null;
  return src.replace(/\.(jpe?g)$/i, '.webp');
}

export const BRAND_ASSETS = {
  filaliLogo: assetPath('assets/aistudio/Logo_FilaliNutri_5bf52024.png'),
  filaliMarkLight: assetPath('assets/brand/filalinutri-mark-light.png'),
  filaliMarkDark: assetPath('assets/brand/filalinutri-mark-dark.png'),
  afLogo: assetPath('assets/aistudio/Logo_Adem_262b7dd6.png'),
};

export const PARTNER_ASSETS = {
  scbLogo: assetPath('assets/aistudio/Logo_de_SCB_1a56dd71.png'),
  scbLogoWebp: assetPath('assets/aistudio/Logo_de_SCB_1a56dd71.webp'),
};

export const HERO_MEDIA = {
  desktopWebp: assetPath('assets/hero/hero-sovereign-horizon-desktop.webp'),
  mobileWebp: assetPath('assets/hero/hero-sovereign-horizon-mobile.webp'),
  fallbackJpg: assetPath('assets/hero/hero-sovereign-horizon.jpg'),
};

export const CLIMATE_DATA = {
  koppenRasterPng: assetPath('assets/climate/koppen-1991-2020-0p25.png'),
};

export const SPECIES_MEDIA = {
  sheep: {
    webp: assetPath('assets/species/sheep.webp'),
    jpg: assetPath('assets/species/sheep.jpg'),
  },
  goats: {
    webp: assetPath('assets/species/goats.webp'),
    jpg: assetPath('assets/species/goats.jpg'),
  },
  rabbits: {
    webp: assetPath('assets/species/rabbits.webp'),
    jpg: assetPath('assets/species/rabbits.jpg'),
  },
  broilers: {
    webp: assetPath('assets/species/broilers.webp'),
    jpg: assetPath('assets/species/broilers.jpg'),
  },
  layingHens: {
    webp: assetPath('assets/species/laying-hens.webp'),
    jpg: assetPath('assets/species/laying-hens.jpg'),
  },
  camelids: {
    webp: assetPath('assets/species/camelids.webp'),
    jpg: assetPath('assets/species/camelids.jpg'),
  },
};

export const BEEF_MEDIA = {
  wide: {
    webp: assetPath('assets/aistudio/Cattle_Feeding_in_a_Modern_Barn_e45678e7.webp'),
    png: assetPath('assets/aistudio/Cattle_Feeding_in_a_Modern_Barn_e45678e7.png'),
  },
  line: {
    webp: assetPath('assets/aistudio/Cattle_Feeding_in_a_Modern_Barn__1__1e5824ee.webp'),
    png: assetPath('assets/aistudio/Cattle_Feeding_in_a_Modern_Barn__1__1e5824ee.png'),
  },
};

export const FOUNDER_3D_MEDIA = {
  webp: assetPath('assets/aistudio/image_2d862a49.webp'),
  png: assetPath('assets/aistudio/image_2d862a49.png'),
};

export const FIELD_PHOTOS = {
  // Primary luminous open-sided dairy facility with ventilation fans & multi-breed herd (4032x3024 source)
  heroBarnAlley: assetPath('assets/media/dairy-barn-ventilation-aisle.jpg'),
  // Secondary symmetrical cathedral-roof dairy barn alley
  dairyBarnCorridor: assetPath('assets/aistudio/IMG-20250818-WA0012_a41e6f43.jpg'),
  // 3D wireframe cattle geometry for biological modeling & farm intelligence
  digitalTwinStanding: assetPath('assets/aistudio/ad8fac17-f277-4386-bc36-5d580359e3d7_iwqQT-iPyo_67d8fc82.jpeg'),
  digitalTwinResting: assetPath('assets/aistudio/995c1463-2fe2-4203-9d6a-5016e89e1865_YgvOvJcVR_2d33e6b3.jpeg'),
  // Founder portraits — dignified engineering & institutional context
  founderCorporate: assetPath('assets/aistudio/IMG_20251201_131253_0e713c9a.jpg'),
  founderBarnLabCoat: assetPath('assets/aistudio/IMG-20250818-WA0013_c0e4283a.jpg'),
  founderFreestallInspection: assetPath('assets/aistudio/IMG_20250728_230038_aa616b47.jpg'),
  // Conceptual 3D wireframe engineering portrait complementing authentic founder photography
  founderDigitalTwin: assetPath('assets/aistudio/image_2d862a49.png'),
  // Livestock management, pasture, veterinary & traceability precision
  dairyCowPortrait: assetPath('assets/media/dairy-cow-ear-tag-portrait.jpg'),
  livestockPasture: assetPath('assets/aistudio/IMG_20251123_170441_d1bcc2e4.jpg'),
  ultrasoundScan: assetPath('assets/aistudio/IMG-20250718-WA0072_1dd036e6.jpg'),
  calfTraceability: assetPath('assets/aistudio/1797520527772_31afa7b7.jpg'),
  calfHousingFacility: assetPath('assets/aistudio/IMG_20260303_142117_eff1561d.jpg'),
  // Species diversity & raw feedstuffs
  beefGenetics: assetPath('assets/aistudio/Screenshot_20240506_000755_ca5ffe5a.jpg'),
  beefFeedingWide: assetPath('assets/aistudio/Cattle_Feeding_in_a_Modern_Barn_e45678e7.png'),
  beefFeedingLine: assetPath('assets/aistudio/Cattle_Feeding_in_a_Modern_Barn__1__1e5824ee.png'),
  equinesPaddock: assetPath('assets/aistudio/1797520527964_d5088192.jpg'),
  dairyForageFeeding: assetPath('assets/aistudio/Screenshot_20250806_215504_8ef5ed86.jpg'),
  cottonseedFeed: assetPath('assets/aistudio/IMG-20250214-WA0010_44927bec.jpg'),
  // Native 4:3 overhead maize silage particle macro (4032x3024 source)
  silageMacro: assetPath('assets/media/maize-silage-particle-macro.jpg'),
  // Agronomy, forage plains, brassica break crops & precision plantation
  tractorTillage: assetPath('assets/aistudio/1797520527297_b1284e9e.jpg'),
  mechanizedBaling: assetPath('assets/aistudio/FB_IMG_1724285257811_4dce2bd5.jpg'),
  northAfricanPlains: assetPath('assets/aistudio/FB_IMG_1740055447338_67eece29.jpg'),
  forageRidgeLandscape: assetPath('assets/aistudio/FB_IMG_1740055449385_2a465367.jpg'),
  rapeseedField: assetPath('assets/aistudio/FB_IMG_1742576933250_9b26b5fc.jpg'),
  silvopastoralMeadow: assetPath('assets/aistudio/IMG_20240303_212619_681_d2a5f1c9.jpg'),
  aerialPlantation: assetPath('assets/aistudio/FB_IMG_1694992093501_cc6c09e7.jpg'),
};

export const FIELD_VIDEOS = {
  fatteningBulls: assetPath('assets/aistudio/VID_20261218_083630_c2d27506.mp4'),
};

export const VERIFIED_CONTACT = {
  founderName: 'Adem Filali',
  email: 'filali.adem@ihec.ucar.tn',
  whatsappDisplay: '+216 24 853 788',
  whatsappUrl: 'https://wa.me/21624853788',
  wechatId: '+21624853788',
  linkedinUrl: 'https://www.linkedin.com/in/adem-filali-ing',
  portfolioEnUrl: 'https://ademfilali.github.io/en/',
  portfolioZhUrl: 'https://ademfilali.github.io/zh-hans/',
};
