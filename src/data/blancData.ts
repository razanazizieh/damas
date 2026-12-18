import damascusHeroCourtyard from '../assets/images/damascus_hero_courtyard_1795018990152.jpg';
import damascusPhilosophyStone from '../assets/images/damascus_philosophy_stone_1795018991877.jpg';
import damascusFullDesignFeast from '../assets/images/damascus_full_design_feast_1795018991761.jpg';
import damascusScenographySilk from '../assets/images/damascus_scenography_silk_1795018992601.jpg';
import damascusSoireeTapers from '../assets/images/damascus_soiree_tapers_1795018993433.jpg';
import damascusQuoteJasmine from '../assets/images/damascus_quote_jasmine_1795018994145.jpg';
import quoteBannerDamascusSilk from '../assets/images/quote_banner_damascus_silk_1795017352229.jpg';
import philosophyDamascusArches from '../assets/images/philosophy_damascus_arches_1795017352719.jpg';
import damascusCourtyardPortrait from '../assets/images/damascus_courtyard_portrait_1795016592398.jpg';
import offeringFullDesign from '../assets/images/offering_full_design_1795017352912.jpg';
import offeringIntimateEvenings from '../assets/images/offering_intimate_soirees_1795017354000.jpg';
import portfolioQaymariyaCourtyard from '../assets/images/portfolio_qaymariya_courtyard_1795017357766.jpg';
import portfolioJasmineBloudan from '../assets/images/portfolio_jasmine_bloudan_1795017355210.jpg';
import portfolioDarAlNoor from '../assets/images/portfolio_dar_al_noor_1795017356259.jpg';
import portfolioBaradaTerrace from '../assets/images/portfolio_barada_terrace_1795017356308.jpg';
import portfolioUmayyadGallery from '../assets/images/portfolio_umayyad_gallery_1795017356331.jpg';
import portfolioGhoutaOrchard from '../assets/images/portfolio_ghouta_orangerie_1795017357996.jpg';
import swatchDamasceneSilk from '../assets/images/swatch_damascene_silk_1795017358717.jpg';
import swatchQalamounLimestone from '../assets/images/swatch_qalamoun_limestone_1795017359600.jpg';
import swatchJasmineCitrus from '../assets/images/swatch_jasmine_citrus_1795017359745.jpg';
import swatchBeeswaxGlass from '../assets/images/swatch_beeswax_glass_1795017360444.jpg';

export type PageId =
  | 'home'
  | 'portfolio'
  | 'services'
  | 'studio'
  | 'atelier'
  | 'privacy'
  | 'terms'
  | 'not-found';

export type EventNature =
  | 'Courtyard Wedding'
  | 'Private Evening'
  | 'Cultural Gathering';

export type PortfolioCategory =
  | 'All Stories'
  | 'Weddings'
  | 'Private Evenings'
  | 'Cultural Gatherings';

export interface PortfolioStory {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Stories'>;
  eventNature: EventNature;
  location: string;
  season: string;
  guestCount: string;
  aspect: 'portrait' | 'landscape';
  leadImage: string;
  leadAlt: string;
  gallery: {
    src: string;
    alt: string;
    caption: string;
  }[];
  palette: {
    name: string;
    hex: string;
  }[];
  floralNotes: string;
  atmosphereNotes: string;
  editorialIntro: string;
}

export interface ServicePillar {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  eventNature: EventNature;
  summary: string;
  image: string;
  alt: string;
  timeline: string;
  idealFor: string;
  studioDeliverables: string[];
}

export const STUDIO_IMAGERY = {
  hero: damascusHeroCourtyard,
  philosophyEditorial: damascusPhilosophyStone,
  damascusCourtyard: damascusCourtyardPortrait,
  cinematicBanner: damascusQuoteJasmine,
};

export const HOME_TRIPTYCH = [
  {
    id: 'complete-design',
    label: 'COMPLETE DESIGN',
    description:
      'Complete creative direction, from courtyard sketch to final taper.',
    image: damascusFullDesignFeast,
    alt: 'Open-air celebration table inside an Old Damascus pale Qalamoun limestone courtyard dressed in raw Damascene silk, hand-blown glass vessels, beeswax tapers, and bitter orange trees',
  },
  {
    id: 'scenography',
    label: 'SCENOGRAPHY',
    description:
      'Raw silk drapery and botanical architecture that shape the stone.',
    image: damascusScenographySilk,
    alt: 'Sculptural raw ivory Damascene silk drapery beside carved pale limestone arches, white jasmine blossoms, and a calm still water basin',
  },
  {
    id: 'intimate-evenings',
    label: 'INTIMATE EVENINGS',
    description: 'Unhurried courtyard suppers lit by beeswax and still water.',
    image: damascusSoireeTapers,
    alt: 'Intimate Damascus terrace supper at amber twilight with hand-dipped beeswax tapers inside hand-blown Bab Sharqi glass hurricanes, raw silk runner, and white jasmine',
  },
];

export const PORTFOLIO_STORIES: PortfolioStory[] = [
  {
    id: 'al-qaymariya-courtyard',
    title: 'Al-Qaymariya Courtyard, Old Damascus',
    category: 'Weddings',
    eventNature: 'Courtyard Wedding',
    location: 'Old Damascus Courtyard',
    season: 'May',
    guestCount: '90 Guests Courtyard Celebration',
    aspect: 'portrait',
    leadImage: portfolioQaymariyaCourtyard,
    leadAlt:
      'Sun-drenched Old Damascus white limestone courtyard celebration with draped raw Damascene silk under colonnade arches and bitter orange trees',
    gallery: [
      {
        src: portfolioQaymariyaCourtyard,
        alt: 'Old Damascus Qaymariya courtyard celebration framed by pale limestone colonnades, raw ivory silk drapery, and bitter orange trees',
        caption:
          'Arrival inside the sunlit Qalamoun stone courtyard framed by raw Damascene silk canopies, white jasmine, and bitter orange trees beside the fountain.',
      },
      {
        src: offeringFullDesign,
        alt: 'Long hand-loomed silk dining table under bitter orange trees and arched Qalamoun limestone colonnades at golden dusk',
        caption:
          'Long courtyard table dressed in raw Damascene silk, white floral runners, and glowing beeswax tapers as dusk settled.',
      },
      {
        src: philosophyDamascusArches,
        alt: 'Carved white Qalamoun limestone arch framing a minimalist stone table with white jasmine and bitter oranges',
        caption:
          'Architectural welcome setting beneath carved pale stone arches with freshly gathered bitter oranges and jasmine stems.',
      },
      {
        src: swatchBeeswaxGlass,
        alt: 'Honeyed beeswax taper candles glowing inside hand-blown Bab Sharqi glass vessels on pale stone',
        caption:
          'Late-night candlelight echoing across pale limestone in hand-blown Bab Sharqi glass.',
      },
    ],
    palette: [
      { name: 'Damascus Ink', hex: '#3A2E26' },
      { name: 'Jasmine Ivory', hex: '#FEFCF8' },
      { name: 'Qalamoun Sand', hex: '#F8F3EA' },
      { name: 'Cypress Leaf', hex: '#3F5A4A' },
    ],
    floralNotes:
      'Fragrant white Damascene jasmine, bitter orange branches, ivory garden roses, and olive stems arranged in low carved limestone bowls.',
    atmosphereNotes:
      'An intimate candlelit wedding beneath bitter orange trees, white limestone arches, and draped raw Damascene silk—accompanied by solo oud and acoustic cello across a still water basin.',
    editorialIntro:
      'An intimate candlelit courtyard wedding beneath bitter orange trees, pale Qalamoun arches, and draped raw Damascene silk.',
  },
  {
    id: 'jasmine-pavilion-bloudan',
    title: 'The Jasmine Pavilion, Bloudan Highlands',
    category: 'Weddings',
    eventNature: 'Courtyard Wedding',
    location: 'Bloudan Highlands',
    season: 'July',
    guestCount: '130 Guests Twilight Reception',
    aspect: 'portrait',
    leadImage: portfolioJasmineBloudan,
    leadAlt:
      'Minimalist limestone pavilion in the Bloudan highlands draped in raw ivory Damascene silk with suspended white jasmine at twilight',
    gallery: [
      {
        src: portfolioJasmineBloudan,
        alt: 'Open-air Bloudan stone pavilion overlooking highland ridges wrapped in translucent ivory Damascene silk and floating white jasmine',
        caption:
          'Open-air mountain pavilion framed by translucent silk drapery and suspended botanical clouds stirring in cool Bloudan twilight.',
      },
      {
        src: quoteBannerDamascusSilk,
        alt: 'Translucent ivory raw Damascene silk and scattered white jasmine catching warm beeswax candle glow against pale stone',
        caption:
          'Dusk illumination softening raw silk drapery and fallen jasmine petals along the Qalamoun limestone plinths.',
      },
      {
        src: swatchJasmineCitrus,
        alt: 'Fresh white Damascene jasmine star blossoms and bitter orange leaves on pale honed stone',
        caption:
          'Freshly gathered mountain jasmine and citrus sprigs prepared for suite florals and table keepsakes.',
      },
    ],
    palette: [
      { name: 'Highland Ivory', hex: '#FEFCF8' },
      { name: 'Limestone Sand', hex: '#F8F3EA' },
      { name: 'Orchard Cypress', hex: '#3F5A4A' },
      { name: 'Walnut Ink', hex: '#3A2E26' },
    ],
    floralNotes:
      'Cascading white Damascene jasmine vines, ivory orchids, highland olive branches, and bitter orange sprigs sculpted in open-air canopies.',
    atmosphereNotes:
      'Cool summer highland air carried the scent of mountain pine and white jasmine across beeswax-lit silk tables as golden dusk settled over the valley.',
    editorialIntro:
      'A twilight highland celebration in Bloudan framing open mountain air with billowing raw Damascene silk and white jasmine.',
  },
  {
    id: 'dar-al-noor-house',
    title: 'Dar Al-Noor Courtyard, Al-Malki',
    category: 'Private Evenings',
    eventNature: 'Private Evening',
    location: 'Al-Malki, Damascus',
    season: 'September',
    guestCount: '42 Guests Architectural Dinner',
    aspect: 'portrait',
    leadImage: portfolioDarAlNoor,
    leadAlt:
      'Minimalist Al-Malki Damascus architectural dinner gathering around a pale honed Qalamoun limestone table with beeswax tapers and sunlit lattice shadows',
    gallery: [
      {
        src: portfolioDarAlNoor,
        alt: 'Contemporary Al-Malki dining room with honed limestone table, beeswax candles, white florals, and sunlit courtyard arches',
        caption:
          'Honed Qalamoun limestone dining table bathed in late-afternoon lattice shadows inside the whitewashed Al-Malki courtyard.',
      },
      {
        src: swatchQalamounLimestone,
        alt: 'Carved honed Qalamoun limestone slabs catching warm afternoon sunlight',
        caption:
          'Carved pale Qalamoun stone display plinths anchoring floral vessels and minimal stoneware.',
      },
      {
        src: swatchBeeswaxGlass,
        alt: 'Hand-dipped beeswax taper candles glowing softly inside hand-blown Bab Sharqi glass',
        caption:
          'Seated supper lit solely by tall hand-dipped beeswax tapers inside hand-blown Bab Sharqi glass.',
      },
    ],
    palette: [
      { name: 'Limestone Ivory', hex: '#FEFCF8' },
      { name: 'Aghabani Sand', hex: '#F8F3EA' },
      { name: 'Warm Ink', hex: '#3A2E26' },
      { name: 'Cypress Shade', hex: '#3F5A4A' },
    ],
    floralNotes:
      'Sculptural white anemones, fragrant jasmine vines, bitter orange sprigs, and olive stems arranged in honed Qalamoun limestone bowls.',
    atmosphereNotes:
      'Designed with architectural restraint: quiet courtyard acoustics, cotton paper menu cards, and a five-course seasonal supper shared around pale carved stone.',
    editorialIntro:
      'A contemporary Al-Malki architectural supper uniting warm Qalamoun limestone, beeswax tapers, and botanical stillness.',
  },
  {
    id: 'barada-stone-terrace',
    title: 'Barada Stone Terrace, Rabweh',
    category: 'Private Evenings',
    eventNature: 'Private Evening',
    location: 'Rabweh, Damascus',
    season: 'May',
    guestCount: '38 Guests Valley Terrace Supper',
    aspect: 'portrait',
    leadImage: portfolioBaradaTerrace,
    leadAlt:
      'Golden-hour Qalamoun limestone terrace supper in Rabweh overlooking Barada valley hills dressed in raw Damascene silk and warm beeswax tapers',
    gallery: [
      {
        src: portfolioBaradaTerrace,
        alt: 'Limestone terrace supper overlooking green Rabweh hills at sunset with raw silk runner and stoneware plates',
        caption:
          'Golden-hour stone table overlooking the Barada valley dressed in raw Damascene silk and matte stoneware.',
      },
      {
        src: offeringIntimateEvenings,
        alt: 'Intimate twilight terrace dining above illuminated Damascus hillside with glowing beeswax candles',
        caption:
          'Twilight deepening across Rabweh hills as tall beeswax tapers illuminated the limestone terrace.',
      },
      {
        src: swatchDamasceneSilk,
        alt: 'Draped raw ivory Damascene silk with delicate tone-on-tone Aghabani embroidery',
        caption:
          'Tone-on-tone embroidered Aghabani silk runners layered across pale terrace stone for evening dining.',
      },
    ],
    palette: [
      { name: 'Silk Ivory', hex: '#FEFCF8' },
      { name: 'Walnut Ink', hex: '#3A2E26' },
      { name: 'Barada Sand', hex: '#F8F3EA' },
      { name: 'Valley Cypress', hex: '#3F5A4A' },
    ],
    floralNotes:
      'White Damascene jasmine, sweet peas, foraged Rabweh olive sprigs, and bitter orange blossoms in stoneware and Bab Sharqi blown glass.',
    atmosphereNotes:
      'Unhurried evening stillness overlooking the Barada valley: sunlit courtyard stone underfoot, hand-thrown ceramics, and a candlelit tasting supper shared past midnight.',
    editorialIntro:
      'A golden-hour terrace supper in Rabweh overlooking the Barada valley, dressed in raw Damascene silk.',
  },
  {
    id: 'umayyad-light-gallery',
    title: 'Umayyad Light Gallery, Central Damascus',
    category: 'Cultural Gatherings',
    eventNature: 'Cultural Gathering',
    location: 'Central Damascus',
    season: 'October',
    guestCount: '65 Guests Private Gallery Evening',
    aspect: 'landscape',
    leadImage: portfolioUmayyadGallery,
    leadAlt:
      'Bright white Qalamoun limestone Damascus gallery space with carved stone plinths, white floral clouds, and tall ivory silk drapery',
    gallery: [
      {
        src: portfolioUmayyadGallery,
        alt: 'Sunlit white limestone exhibition hall with carved stone pedestals, cascading white florals, and floor-to-ceiling raw silk drapery',
        caption:
          'Carved Qalamoun stone plinths and flowing ivory Damascene silk framing a contemporary textile and sculpture gathering.',
      },
      {
        src: damascusScenographySilk,
        alt: 'Sculptural raw ivory Damascene silk drapery and white jasmine arrangement beside a still limestone water basin',
        caption:
          'Courtyard still water basin reflecting pale stone geometry and cascading jasmine prior to private guest arrivals.',
      },
      {
        src: swatchQalamounLimestone,
        alt: 'Close architectural detail of honed Qalamoun limestone block in warm sunlight',
        caption:
          'Material continuity uniting gallery architecture and custom stone display pedestals.',
      },
    ],
    palette: [
      { name: 'Chalk Ivory', hex: '#FEFCF8' },
      { name: 'Qalamoun Sand', hex: '#F8F3EA' },
      { name: 'Cypress Shade', hex: '#3F5A4A' },
      { name: 'Gallery Ink', hex: '#3A2E26' },
    ],
    floralNotes:
      'Architectural clouds of white jasmine vines, ivory roses, and bitter orange branches anchored on rough-hewn Qalamoun limestone plinths.',
    atmosphereNotes:
      'Conceived as a calm architectural sanctuary in Central Damascus: quiet acoustics, subtle bitter orange blossom notes, and chilled botanical infusions.',
    editorialIntro:
      'Spatial scenography and warm hospitality for a contemporary Damascus art and textile gathering.',
  },
  {
    id: 'orchard-of-ghouta',
    title: 'Orchard of Ghouta, East Ghouta',
    category: 'Weddings',
    eventNature: 'Courtyard Wedding',
    location: 'East Ghouta, Damascus',
    season: 'October',
    guestCount: '110 Guests Orchard Pavilion',
    aspect: 'portrait',
    leadImage: portfolioGhoutaOrchard,
    leadAlt:
      'Warm golden twilight gathering inside a stone pavilion surrounded by East Ghouta olive and bitter orange groves',
    gallery: [
      {
        src: portfolioGhoutaOrchard,
        alt: 'Sunlit limestone orchard pavilion filled with warm beeswax candlelight beneath hanging olive branches and raw ivory silk',
        caption:
          'Limestone orchard pavilion framed by East Ghouta olive groves and bitter orange trees bathed in amber twilight.',
      },
      {
        src: offeringFullDesign,
        alt: 'Long courtyard table draped in raw Damascene silk under bitter orange trees',
        caption:
          'Afternoon welcome gathering transitioning seamlessly into the candlelit orchard feast.',
      },
      {
        src: swatchJasmineCitrus,
        alt: 'Fresh white jasmine and glossy bitter orange leaves on pale limestone',
        caption:
          'Citrus blossom and olive leaf details carried across table settings and cotton menu cards.',
      },
    ],
    palette: [
      { name: 'Orchard Ink', hex: '#3A2E26' },
      { name: 'Citrus Ivory', hex: '#FEFCF8' },
      { name: 'Olive Cypress', hex: '#3F5A4A' },
      { name: 'Silk Sand', hex: '#F8F3EA' },
    ],
    floralNotes:
      'Bitter orange blossoms, trailing Damascene jasmine vines, white garden roses, and olive branches woven across pale stone arches.',
    atmosphereNotes:
      'Warm twilight framed by East Ghouta orchards met hundreds of glowing beeswax tapers in Bab Sharqi glass, creating a quiet sanctuary scented with citrus leaves.',
    editorialIntro:
      'An autumnal East Ghouta orchard gathering immersed in olive branches, bitter orange blossoms, and warm beeswax tapers.',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'complete-design',
    number: '01',
    shortTitle: 'Complete Design',
    title: 'Complete Design',
    eventNature: 'Courtyard Wedding',
    summary:
      'Complete creative direction, courtyard venue curation, guest hospitality, and unhurried multi-day planning across Damascus and Bloudan.',
    image: offeringFullDesign,
    alt: 'Contemporary open-air courtyard gathering in Old Damascus under bitter orange trees and sunlit white Qalamoun limestone arches',
    timeline: '8 to 16 Months Prior',
    idealFor:
      'Multi-day courtyard weddings, highland estates in Bloudan, and private destination gatherings.',
    studioDeliverables: [
      'Private courtyard scouting and architectural floorplans',
      'Comprehensive aesthetic and sensory direction guide',
      'Custom raw silk, limestone and tableware curation',
      'Multi-day guest hospitality and welcoming schedules',
      'Full production scheduling and artisan coordination',
    ],
  },
  {
    id: 'floral-scenography',
    number: '02',
    shortTitle: 'Floral & Scenography',
    title: 'Floral & Scenography',
    eventNature: 'Courtyard Wedding',
    summary:
      'Architectural floral installations, draped raw Damascene silk, still water styling, and warm beeswax lighting design.',
    image: damascusScenographySilk,
    alt: 'Raw ivory Damascene silk drapery and cascading white jasmine beside carved Qalamoun limestone arches and a still water basin',
    timeline: '3 to 9 Months Prior',
    idealFor:
      'Hosts seeking spatial transformation, courtyard silk canopies, and botanical architecture.',
    studioDeliverables: [
      'Suspended or sculptural white jasmine architecture',
      'Draped raw Damascene silk and hand-loomed Aghabani',
      'Curated beeswax taper and Bab Sharqi glass lighting',
      'Custom cotton menu, place card and wax-seal paper goods',
      'On-site styling and twilight lighting transition',
    ],
  },
  {
    id: 'intimate-evenings',
    number: '03',
    shortTitle: 'Intimate Evenings',
    title: 'Intimate Evenings',
    eventNature: 'Private Evening',
    summary:
      'Intimate gatherings, milestone candlelit suppers, and contemporary cultural evenings shaped for warm Damascene hospitality.',
    image: offeringIntimateEvenings,
    alt: 'Intimate candlelit evening supper on a warm pale Qalamoun limestone terrace overlooking Damascus hills at golden twilight',
    timeline: '6 Weeks to 4 Months Prior',
    idealFor:
      'Private hosts, contemporary design houses, art galleries, and family milestone suppers.',
    studioDeliverables: [
      'Spatial concept and courtyard architectural styling',
      'Custom Qalamoun stone, walnut and raw silk tables',
      'Tailored tablescape and beeswax dining illumination',
      'Curated acoustic, floral and botanical scenting',
      'Quiet guest arrival and evening hospitality flow',
    ],
  },
];

export interface MaterialLibraryItem {
  id: string;
  name: string;
  origin: string;
  detail: string;
  image: string;
  alt: string;
}

export const ATELIER_MATERIALS: MaterialLibraryItem[] = [
  {
    id: 'raw-damascene-silk',
    name: 'Raw Damascene Silk & Aghabani',
    origin: 'Old Damascus Silk Guild',
    detail:
      'Hand-loomed ivory silk with subtle tone-on-tone botanical embroidery that catches twilight.',
    image: swatchDamasceneSilk,
    alt: 'Macro study of draped hand-loomed ivory Damascene silk with subtle tone-on-tone Aghabani botanical embroidery in golden sunlight',
  },
  {
    id: 'carved-qalamoun-limestone',
    name: 'Carved Qalamoun Limestone',
    origin: 'Qalamoun Quarries',
    detail:
      'Honed pale local stone surfaces that hold afternoon warmth and soften ambient candlelight.',
    image: swatchQalamounLimestone,
    alt: 'Close-up editorial photograph of carved honed pale Qalamoun limestone with dappled afternoon sunlight shadows',
  },
  {
    id: 'white-jasmine-citrus',
    name: 'White Jasmine & Citrus Blossom',
    origin: 'Ghouta Gardens',
    detail:
      'Sculptural, unforced stems of Damascene jasmine and bitter orange branches.',
    image: swatchJasmineCitrus,
    alt: 'Macro fine-art photograph of fresh white Damascene jasmine star blossoms and bitter orange leaves resting on honed pale stone',
  },
  {
    id: 'beeswax-blown-glass',
    name: 'Hand-Dipped Beeswax & Blown Glass',
    origin: 'Bab Sharqi Glassworks',
    detail:
      'Artisanal honeyed tapers and delicate hand-blown Bab Sharqi glass vessels casting an amber glow.',
    image: swatchBeeswaxGlass,
    alt: 'Macro close-up of warm honey-toned hand-dipped beeswax taper candles glowing inside delicate hand-blown Bab Sharqi glass vessels on pale stone',
  },
];

export const CONSULTATION_SLOTS = [
  '10:30',
  '12:00',
  '14:30',
  '16:30',
  '18:00',
];
