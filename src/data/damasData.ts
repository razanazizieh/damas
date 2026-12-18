import damascusPhilosophyStone from '../assets/images/damascus_philosophy_stone_1795018991877.jpg';
import damasHouseDaylightCream from '../assets/images/damas_house_daylight_cream_1795603462882.jpg';
import damasPalaceBanquet from '../assets/images/damas_palace_banquet_1795538472148.jpg';
import damasCaravanseraiFeast from '../assets/images/damas_caravanserai_feast_1795538472665.jpg';
import damasOrchardDinner from '../assets/images/damas_orchard_dinner_1795538473551.jpg';
import damasModernStoneGallery from '../assets/images/damas_modern_stone_gallery_1795603463574.jpg';
import damasModernRooftopTerrace from '../assets/images/damas_modern_rooftop_terrace_1795603462463.jpg';
import damascusScenographySilk from '../assets/images/damascus_scenography_silk_1795018992601.jpg';
import damascusQuoteJasmine from '../assets/images/damascus_quote_jasmine_1795018994145.jpg';
import trackTableCloseup from '../assets/images/track_table_closeup_1795257931630.jpg';
import trackHandsFlorals from '../assets/images/track_hands_florals_1795257931676.jpg';
import trackLanternCorner from '../assets/images/track_lantern_corner_1795257931171.jpg';
import philosophyDamascusArches from '../assets/images/philosophy_damascus_arches_1795017352719.jpg';
import damascusCourtyardPortrait from '../assets/images/damascus_courtyard_portrait_1795016592398.jpg';
import hospitalityTableWelcome from '../assets/images/hospitality_table_welcome_1795696477125.jpg';
import portfolioBaradaTerrace from '../assets/images/portfolio_barada_terrace_1795017356308.jpg';
import materialWhiteJasmine from '../assets/images/material_jasmine_citrus_1795016594045.jpg';
import swatchChamomile from '../assets/images/swatch_chamomile_1795093687857.jpg';
import swatchQalamounLimestone from '../assets/images/swatch_qalamoun_limestone_1795017359600.jpg';
import swatchJasmineCitrus from '../assets/images/swatch_jasmine_citrus_1795017359745.jpg';
import swatchBeeswaxGlass from '../assets/images/swatch_beeswax_glass_1795017360444.jpg';
import rooftopBrandLaunch from '../assets/images/rooftop_launch_evening_1795784037291.jpg';
import familyCourtyardCelebration from '../assets/images/old_house_fountain_celebration_1795784239890.jpg';
import familyCourtyardCelebrationWide from '../assets/images/family_courtyard_celebration_1795868998956.jpg';
import orchardPavilionCelebration from '../assets/images/orchard_pavilion_celebration_1795784371450.jpg';
import modernGallerySalon from '../assets/images/modern_gallery_salon_1795784643436.jpg';
import modernRooftopSupper from '../assets/images/modern_rooftop_supper_1795784644175.jpg';
import modernAtriumForum from '../assets/images/modern_atrium_forum_1795784645178.jpg';
import modernGardenSoiree from '../assets/images/modern_garden_soiree_1795784645902.jpg';

export type PageId =
  | 'home'
  | 'venues'
  | 'portfolio'
  | 'services'
  | 'studio'
  | 'atelier'
  | 'privacy'
  | 'terms'
  | 'not-found';

export type EventNature =
  | 'Brand launch'
  | 'Official event'
  | 'Celebration';

export type GatheringMood =
  | 'Formal'
  | 'Warm and intimate'
  | 'Contemporary'
  | 'Festive';

export type PreferredVenueOption =
  | 'The Palace Hall'
  | 'The Glass Atrium'
  | 'The Damascene House'
  | 'The Rooftop Terrace'
  | 'The Orchard Garden'
  | 'The Stone Gallery'
  | 'Not sure yet';

export type PortfolioCategory = 'All' | 'Launches' | 'Official' | 'Celebrations';

export type VenueCapacityFilter = 'all' | '80' | '150' | '300';

export interface VenueCardItem {
  id: string;
  name: Exclude<PreferredVenueOption, 'Not sure yet'>;
  atmosphere: string;
  capacity: string;
  maxGuests: number;
  image: string;
  alt: string;
}

export interface PortfolioStory {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  eventNature: EventNature;
  mood: GatheringMood;
  venue: PreferredVenueOption;
  location: string;
  season: string;
  format: string;
  aspect: 'portrait' | 'landscape';
  leadImage: string;
  leadAlt: string;
  leadObjectPosition?: string;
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
  summary: string;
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
  deliverables: string[];
}

export const DAMAS_IMAGERY = {
  hero: '/assets/aistudio/Gemini_Generated_Image_40fbdr40fbdr40fb_22a62fb1.jpg',
  philosophyEditorial: damascusPhilosophyStone,
  damascusCourtyard: damascusCourtyardPortrait,
  cinematicBanner: damascusQuoteJasmine,
  servicesProcessBanner: philosophyDamascusArches,
  aboutClosingBanner: swatchQalamounLimestone,
  detailsFlorals: trackHandsFlorals,
  detailsTable: trackTableCloseup,
};

export interface AmbientMarqueeItem {
  id: string;
  image: string;
  altEn: string;
  altAr: string;
}

export const AMBIENT_MARQUEE_ITEMS: AmbientMarqueeItem[] = [
  {
    id: 'marquee-table',
    image: trackTableCloseup,
    altEn:
      'Courtyard limestone table dressed in woven ivory linen, stoneware plates, jasmine sprigs, and tapered beeswax candles',
    altAr:
      'مائدة حجرية في الفناء مفروشة بالكتان العاجي وأطباق الخزف وأغصان الياسمين وشموع العسل',
  },
  {
    id: 'marquee-hands',
    image: trackHandsFlorals,
    altEn:
      'Florist hands arranging fresh white jasmine stems, chamomile, and bitter orange branches into a pale stoneware vessel',
    altAr:
      'يدان تنسقان أغصان الياسمين الأبيض والبابونج وأوراق النارنج في إناء حجري شاحب',
  },
  {
    id: 'marquee-lantern',
    image: trackLanternCorner,
    altEn:
      'Pierced antique brass lantern beside climbing jasmine and citrus foliage along pale carved courtyard stone',
    altAr:
      'فانوس نحاسي مخرم بجانب عرائش الياسمين وأوراق الحمضيات على جدار حجري شاحب',
  },
  {
    id: 'marquee-arches',
    image: philosophyDamascusArches,
    altEn:
      'Vaulted pale limestone arches framing a honed stone table and understated white blooms in late-afternoon sun',
    altAr:
      'أقواس من الحجر الكلسي الشاحب تطل على طاولة حجرية مصقولة وأزهار بيضاء في ضوء الأصيل',
  },
  {
    id: 'marquee-basin',
    image: damascusScenographySilk,
    altEn:
      'Still limestone water basin bordered by sheer ivory cloth drapery and white blossoms under carved arches',
    altAr:
      'بحرة ماء ساكنة من الحجر تحفها ستائر عاجية شفافة وأزهار بيضاء تحت الأقواس المنحوتة',
  },
  {
    id: 'marquee-candles',
    image: swatchBeeswaxGlass,
    altEn:
      'Beeswax taper candles glowing warmly inside clear glass vessels set on pale courtyard stone',
    altAr:
      'شموع عسل النحل متوهجة داخل أوان زجاجية شفافة على حجر الفناء الشاحب',
  },
  {
    id: 'marquee-chamomile',
    image: swatchChamomile,
    altEn:
      'Fresh white and golden chamomile blossoms resting on warm pale limestone with dappled courtyard light',
    altAr:
      'أزهار البابونج الطازجة على حجر القلمون الدافئ تحت ظلال الفناء اللطيفة',
  },
  {
    id: 'marquee-stone',
    image: swatchQalamounLimestone,
    altEn:
      'Carved honed Qalamoun limestone masonry catching warm afternoon sunlight in the courtyard',
    altAr:
      'كتل حجر القلمون المصقول تتلقى ضوء شمس العصر الدافئ في الفناء',
  },
];

export const HOME_SERVICES = [
  {
    id: 'launches',
    label: 'Launches',
    description:
      'Product launches, brand evenings and press gatherings, set in places with a story.',
    image: trackTableCloseup,
    alt: 'Close-up of a courtyard limestone table dressed in woven ivory linen, ceramic plates, glassware, jasmine sprigs, and lit beeswax tapers',
  },
  {
    id: 'official',
    label: 'Official',
    description:
      'Receptions, dinners and ceremonies, hosted with calm precision.',
    image: trackHandsFlorals,
    alt: 'Artisan hands arranging fresh white jasmine, chamomile, and bitter orange branches into a pale stoneware vessel before sunlit stone arches',
  },
  {
    id: 'celebrations',
    label: 'Celebrations',
    description:
      'Courtyard celebrations and family gatherings, from first sketch to last candle.',
    image: trackLanternCorner,
    alt: 'Quiet twilight courtyard corner in pale carved stone illuminated by a pierced antique brass lantern beside climbing jasmine and citrus leaves',
  },
];

export const VENUES_LIST: VenueCardItem[] = [
  {
    id: 'palace-hall',
    name: 'The Palace Hall',
    atmosphere: 'Grand, formal, stone arches',
    capacity: 'Up to 60 guests',
    maxGuests: 60,
    image: damasPalaceBanquet,
    alt: 'Grand historic Damascene palace hall with tall pointed ablaq arches, carved mashrabiya windows casting warm shadows, and a candlelit ivory linen banquet table with white jasmine and pale damask roses',
  },
  {
    id: 'caravanserai-courtyard',
    name: 'The Glass Atrium',
    atmosphere: 'Floor-to-ceiling glass and city light',
    capacity: 'Up to 300 guests',
    maxGuests: 300,
    image: '/assets/aistudio/Gemini_Generated_Image_fcx6t1fcx6t1fcx6_3a26f379.jpg',
    alt: 'Sunlit limestone and tall glass architectural hall dressed with ivory round linen tables, white floral centerpieces, and dusk city skyline views',
  },
  {
    id: 'damascene-house',
    name: 'The Damascene House',
    atmosphere: 'Intimate, fountain and jasmine',
    capacity: 'Up to 80 guests',
    maxGuests: 80,
    image: damasHouseDaylightCream,
    alt: 'Airy sunlit Old Damascus courtyard house bathed in warm cream daylight with sheer ivory silk drapes between pointed ablaq arches, a shimmering octagonal marble fountain, climbing jasmine, pale blush damask roses, and a linen dinner table',
  },
  {
    id: 'rooftop-terrace',
    name: 'The Rooftop Terrace',
    atmosphere: 'City and mountain views',
    capacity: 'Up to 120 guests',
    maxGuests: 120,
    image: damasModernRooftopTerrace,
    alt: 'Sleek contemporary Damascus rooftop terrace with frameless glass railings, pale limestone flooring, low-profile wooden seating, slender brass tapers, ivory linen, white jasmine, and panoramic dusk views of Mount Qasioun and city lights',
  },
  {
    id: 'orchard-garden',
    name: 'The Orchard Garden',
    atmosphere: 'Olive and citrus trees, lantern light',
    capacity: 'Up to 150 guests',
    maxGuests: 150,
    image: damasOrchardDinner,
    alt: 'Candlelit long ivory linen dinner table beneath olive trees and a stone orchard pavilion draped in woven cloth, jasmine garlands, and glowing brass lanterns at dusk',
  },
  {
    id: 'stone-gallery',
    name: 'The Stone Gallery',
    atmosphere: 'Quiet, art and conversation',
    capacity: 'Up to 100 guests',
    maxGuests: 100,
    image: damasModernStoneGallery,
    alt: 'Sun-drenched modern-classic Damascene architectural gallery with tall minimalist steel-and-glass windows, smooth pale sandstone walls, and a monolithic stone plinth displaying a single glass perfume bottle and raw ivory silk',
  },
];

export const PORTFOLIO_STORIES: PortfolioStory[] = [
  {
    id: 'launch-caravanserai-showcase',
    title: 'Perfume & Textile Presentation',
    category: 'Launches',
    eventNature: 'Brand launch',
    mood: 'Contemporary',
    venue: 'The Stone Gallery',
    location: 'Historic caravanserai hall',
    season: 'Spring',
    format: 'Brand launch',
    aspect: 'portrait',
    leadImage:
      '/assets/aistudio/Gemini_Generated_Image_m830tcm830tcm830_b5a5b8ae.jpg',
    leadAlt:
      'Woman in a flowing ivory veil walking through warm sunlight toward an arched Damascene doorway framed by pale stone and raw silk',
    leadObjectPosition: '70% 50%',
    gallery: [
      {
        src: '/assets/aistudio/Gemini_Generated_Image_m830tcm830tcm830_b5a5b8ae.jpg',
        alt: 'Woman in a flowing ivory veil walking toward a sunlit arched stone doorway',
        caption:
          'Arrival through an arched stone threshold framed by drifting ivory silk and late-afternoon sun.',
      },
      {
        src: damascusScenographySilk,
        alt: 'Ivory cloth drapery beside a still limestone water basin and white blossoms',
        caption:
          'Still water reflection basin setting a quiet threshold between exhibition bays and evening hospitality.',
      },
      {
        src: swatchQalamounLimestone,
        alt: 'Honed pale limestone surfaces in late-afternoon sunlight',
        caption:
          'Custom stone plinths echoing the pale sandstone and limestone architecture.',
      },
    ],
    palette: [
      { name: 'Chalk Ivory', hex: '#FBF8F3' },
      { name: 'Stone Sand', hex: '#F8F3EA' },
      { name: 'Aged Brass', hex: '#B8935A' },
      { name: 'Walnut Ink', hex: '#2B211B' },
    ],
    floralNotes:
      'Architectural stems of white jasmine, green bitter orange foliage, and restrained chamomile clusters.',
    atmosphereNotes:
      'Daylight product preview moving naturally into an unhurried seated press dinner in the adjoining courtyard.',
    editorialIntro:
      'A product presentation and seated press dinner hosted within a sun-drenched Damascene architectural gallery.',
    summary:
      'A quiet showcase of fragrance and cloth for an invited audience.',
  },
  {
    id: 'launch-terrace-collection',
    title: 'Rooftop Brand Launch',
    category: 'Launches',
    eventNature: 'Brand launch',
    mood: 'Contemporary',
    venue: 'The Rooftop Terrace',
    location: 'Contemporary limestone rooftop',
    season: 'Autumn',
    format: 'Press & client evening',
    aspect: 'portrait',
    leadImage: rooftopBrandLaunch,
    leadAlt:
      'Contemporary pale limestone rooftop terrace at golden hour overlooking Mount Qasioun and Damascus domes, styled with sculpted stone plinths draped in sheer ivory silk, amber glass vessels, white jasmine, and beeswax tapers',
    gallery: [
      {
        src: rooftopBrandLaunch,
        alt: 'Limestone rooftop terrace at golden hour overlooking Damascus domes and hills, with silk-draped stone plinths, amber vessels, and white jasmine',
        caption:
          'Sunset gathering on a contemporary limestone terrace overlooking Mount Qasioun and Damascus lights.',
      },
      {
        src: portfolioBaradaTerrace,
        alt: 'Long honed limestone table dressed in woven linen and beeswax tapers overlooking quiet twilight hills',
        caption:
          'Evening transition lit softly by tall tapers as guests arrived for quiet conversation.',
      },
      {
        src: materialWhiteJasmine,
        alt: 'Fresh white jasmine sprays on pale limestone',
        caption:
          'Printed lookbooks paired with freshly cut white jasmine along the stone ledge.',
      },
    ],
    palette: [
      { name: 'Linen Ivory', hex: '#FBF8F3' },
      { name: 'Walnut Ink', hex: '#2B211B' },
      { name: 'Terrace Sand', hex: '#F8F3EA' },
      { name: 'Aged Brass', hex: '#B8935A' },
    ],
    floralNotes:
      'White jasmine sprays, chamomile, and olive branches in stoneware vessels.',
    atmosphereNotes:
      'Balanced acoustic music, seasonal welcome drinks, and clear vantage points opening onto the dusk horizon.',
    editorialIntro:
      'An intimate brand evening and collector supper hosted on an open stone terrace at dusk.',
    summary: 'A brand presentation above the city, shaped by the light.',
  },
  {
    id: 'official-palace-hall-dinner',
    title: 'Palace Hall Reception',
    category: 'Official',
    eventNature: 'Official event',
    mood: 'Formal',
    venue: 'The Palace Hall',
    location: 'Old palace reception hall',
    season: 'Autumn',
    format: 'Official dinner',
    aspect: 'portrait',
    leadImage: damasPalaceBanquet,
    leadAlt:
      'Long formal banquet table dressed in ivory linen with white jasmine, pale damask roses, and tall beeswax tapers beneath tall pointed ablaq arches and mashrabiya windows',
    gallery: [
      {
        src: damasPalaceBanquet,
        alt: 'Long formal candlelit dining table prepared beneath pointed ablaq arches and carved mashrabiya latticework',
        caption:
          'One continuous dining table prepared for delegates and institutional hosts.',
      },
      {
        src: swatchQalamounLimestone,
        alt: 'Honed Qalamoun limestone surfaces in warm afternoon light',
        caption:
          'Pale stone framing printed place settings and understated floral compositions.',
      },
      {
        src: swatchBeeswaxGlass,
        alt: 'Beeswax taper candles glowing inside clear glass vessels',
        caption:
          'Measured candlelight and discreet service flow throughout the formal evening.',
      },
    ],
    palette: [
      { name: 'Limestone Ivory', hex: '#FBF8F3' },
      { name: 'Warm Sand', hex: '#F8F3EA' },
      { name: 'Walnut Ink', hex: '#2B211B' },
      { name: 'Aged Brass', hex: '#B8935A' },
    ],
    floralNotes:
      'Low white anemones, orange blossom branches, and olive foliage.',
    atmosphereNotes:
      'Protocol-ready arrival sequencing, clear acoustics for remarks, and regional hospitality.',
    editorialIntro:
      'A formal institutional reception and seated dinner hosted in calm proportions and pale stone.',
    summary: 'A formal reception hosted with protocol and warmth.',
  },
  {
    id: 'official-courtyard-symposium',
    title: 'Institutional Gala',
    category: 'Official',
    eventNature: 'Official event',
    mood: 'Formal',
    venue: 'The Glass Atrium',
    location: 'Central vaulted courtyard',
    season: 'Spring',
    format: 'Institutional ceremony',
    aspect: 'portrait',
    leadImage:
      '/assets/aistudio/Gemini_Generated_Image_fcx6t1fcx6t1fcx6_3a26f379.jpg',
    leadAlt:
      'Sunlit limestone and tall glass architectural hall dressed with ivory round linen tables, white floral centerpieces, and dusk city skyline views',
    gallery: [
      {
        src: '/assets/aistudio/Gemini_Generated_Image_fcx6t1fcx6t1fcx6_3a26f379.jpg',
        alt: 'Sunlit limestone and tall glass architectural hall dressed with ivory round linen tables and white floral centerpieces',
        caption:
          'Long tables beneath colonnade arches ready to welcome institutional partners and guests.',
      },
      {
        src: damascusScenographySilk,
        alt: 'Carved stone archways and welcome basin with sheer ivory drapery and white jasmine',
        caption:
          'Welcome foyer beneath stone arches for credential check-in, coffee, and citrus infusions.',
      },
      {
        src: swatchBeeswaxGlass,
        alt: 'Glowing beeswax tapers in clear glass vessels on limestone',
        caption:
          'Subtle evening lighting across arched loggias and dining tables.',
      },
    ],
    palette: [
      { name: 'Courtyard Ivory', hex: '#FBF8F3' },
      { name: 'Qalamoun Sand', hex: '#F8F3EA' },
      { name: 'Deep Ink', hex: '#2B211B' },
      { name: 'Warm Bronze', hex: '#4A3B30' },
    ],
    floralNotes:
      'Fragrant orange blossom, white jasmine vines, and olive branches.',
    atmosphereNotes:
      'Engineered technical staging hidden within historic stone proportions, preserving stillness across the court.',
    editorialIntro:
      'An institutional reception and ceremonial dinner hosted beneath open sky and stone colonnades.',
    summary: 'An institutional event shaped around the room.',
  },
  {
    id: 'celebration-courtyard-house',
    title: 'Family Celebration',
    category: 'Celebrations',
    eventNature: 'Celebration',
    mood: 'Warm and intimate',
    venue: 'The Damascene House',
    location: 'Historic courtyard house',
    season: 'Spring',
    format: 'Courtyard celebration',
    aspect: 'portrait',
    leadImage: familyCourtyardCelebrationWide,
    leadAlt:
      'Sunlit Old Damascus limestone courtyard dressed for a family celebration around an octagonal marble fountain with floating jasmine, long ivory-linen tables, brass lanterns, and bitter orange trees',
    gallery: [
      {
        src: familyCourtyardCelebration,
        alt: 'Old Damascus courtyard house dressed for a spring celebration around an octagonal marble fountain with floating white jasmine and an ivory-linen table',
        caption:
          'Warm welcome and shared table around a sunlit stone fountain and climbing jasmine.',
      },
      {
        src: trackTableCloseup,
        alt: 'Linen-draped courtyard table dressed with ceramic plates, glassware, jasmine sprigs, and beeswax candles',
        caption:
          'Evening table dressed in woven ivory linen, ceramic tableware, and tapered beeswax candles.',
      },
      {
        src: swatchJasmineCitrus,
        alt: 'Fresh orange blossom spray on pale stone',
        caption:
          'Freshly gathered orange blossom and jasmine prepared for tables and family keepsakes.',
      },
    ],
    palette: [
      { name: 'Jasmine Ivory', hex: '#FBF8F3' },
      { name: 'Qalamoun Sand', hex: '#F8F3EA' },
      { name: 'Walnut Ink', hex: '#2B211B' },
      { name: 'Aged Brass', hex: '#B8935A' },
    ],
    floralNotes:
      'Climbing white jasmine, chamomile, orange blossom, and ivory garden roses.',
    atmosphereNotes:
      'An unhurried courtyard celebration paced from afternoon coffee to dinner beneath warm lantern glow.',
    editorialIntro:
      'An intimate courtyard house celebration surrounded by jasmine walls, citrus trees, and still water.',
    summary: 'An intimate family celebration around a fountain.',
  },
  {
    id: 'celebration-orchard-evening',
    title: 'Orchard Pavilion Celebration',
    category: 'Celebrations',
    eventNature: 'Celebration',
    mood: 'Festive',
    venue: 'The Orchard Garden',
    location: 'Shaded orchard garden',
    season: 'Autumn',
    format: 'Family celebration',
    aspect: 'portrait',
    leadImage: orchardPavilionCelebration,
    leadAlt:
      'Autumn twilight celebration beneath olive trees with pierced antique brass lanterns, a sheer cream linen-draped stone pavilion arch, and a long ivory-linen table dressed with stoneware plates, low water tumblers, ceramic water pitcher, pomegranates, white jasmine garlands, and glowing beeswax tapers',
    gallery: [
      {
        src: orchardPavilionCelebration,
        alt: 'Orchard garden twilight table dressed in woven ivory linen with ceramic tableware, water pitcher, pomegranates, jasmine and chamomile garlands, and hanging brass lanterns beneath olive trees',
        caption:
          'An open stone pavilion in the orchard beneath suspended jasmine garlands and brass lanterns.',
      },
      {
        src: trackHandsFlorals,
        alt: 'Florist hands arranging fresh white jasmine stems, chamomile, and bitter orange branches into stoneware vessels',
        caption:
          'Hand-gathered jasmine and chamomile stems prepared just before twilight service.',
      },
      {
        src: swatchChamomile,
        alt: 'Fresh chamomile blossoms resting on warm pale limestone',
        caption:
          'Small chamomile clusters laid beside woven linen napkins and handmade sweets.',
      },
    ],
    palette: [
      { name: 'Blossom Ivory', hex: '#FBF8F3' },
      { name: 'Warm Sand', hex: '#F8F3EA' },
      { name: 'Warm Bronze', hex: '#4A3B30' },
      { name: 'Cedar Ink', hex: '#2B211B' },
    ],
    floralNotes:
      'White jasmine vines, chamomile blooms, orange blossom, and olive branches.',
    atmosphereNotes:
      'Generous Syrian table service, live acoustic ensembles, and lantern light across orchard paths.',
    editorialIntro:
      'A multi-generational family celebration hosted among shaded fruit trees and evening breeze.',
    summary: 'A celebration under olive trees and soft light.',
  },
  {
    id: 'launch-design-salon',
    title: 'Design & Craft Salon',
    category: 'Launches',
    eventNature: 'Brand launch',
    mood: 'Contemporary',
    venue: 'The Stone Gallery',
    location: 'Contemporary sandstone gallery',
    season: 'Autumn',
    format: 'Modern gallery reception',
    aspect: 'portrait',
    leadImage: modernGallerySalon,
    leadAlt:
      'Guests in neutral linen conversing naturally inside a sunlit modern pale-sandstone and glass Damascus gallery reception beside ceramic plinths and iced citrus botanical drinks on a brass tray',
    gallery: [
      {
        src: modernGallerySalon,
        alt: 'Guests mingling inside a sunlit contemporary sandstone gallery reception in Damascus with ceramic pedestals and iced citrus refreshments',
        caption:
          'Collectors, architects, and editors gathering in sunlit conversation beside sculpted ceramic works.',
      },
      {
        src: damasModernStoneGallery,
        alt: 'Modern-classic Damascus stone gallery with steel-framed windows and monolithic plinth',
        caption:
          'Quiet gallery geometry stripped back to pale sandstone, daylight, and measured spacing.',
      },
      {
        src: hospitalityTableWelcome,
        alt: 'Sunlit limestone table with Syrian sweets, porcelain coffee cups on a brass tray, and citrus water',
        caption:
          'Cardamom coffee and chilled citrus infusions served across stone ledges throughout the afternoon.',
      },
    ],
    palette: [
      { name: 'Gallery Ivory', hex: '#FBF8F3' },
      { name: 'Sandstone Cream', hex: '#F1EADF' },
      { name: 'Aged Brass', hex: '#B8935A' },
      { name: 'Walnut Ink', hex: '#2B211B' },
    ],
    floralNotes:
      'Sculptural olive branches and white jasmine stems arranged sparingly in matte ceramic vessels.',
    atmosphereNotes:
      'Standing daytime salon pacing with relaxed networking, unhurried refreshments, and acoustic background.',
    editorialIntro:
      'A contemporary daytime salon bringing designers, collectors, and press together in warm daylight.',
    summary: 'A sunlit salon of craft, hospitality and live conversation.',
  },
  {
    id: 'celebration-rooftop-supper',
    title: 'Milestone Rooftop Supper',
    category: 'Celebrations',
    eventNature: 'Celebration',
    mood: 'Contemporary',
    venue: 'The Rooftop Terrace',
    location: 'Modern limestone city rooftop',
    season: 'Spring',
    format: 'Private milestone dinner',
    aspect: 'portrait',
    leadImage: modernRooftopSupper,
    leadAlt:
      'Candid twilight milestone supper on a modern limestone rooftop terrace overlooking Damascus lights, with guests conversing around a linen-dressed oak table set with beeswax tapers, ceramic mezze plates, and clear tumblers of citrus-mint water',
    gallery: [
      {
        src: modernRooftopSupper,
        alt: 'Guests dining together at dusk on a contemporary limestone rooftop terrace with ceramic mezze plates, citrus water tumblers, and candlelit oak table',
        caption:
          'Friends and colleagues sharing seasonal mezze and warm conversation above the evening city.',
      },
      {
        src: damasModernRooftopTerrace,
        alt: 'Contemporary rooftop terrace with pale limestone floor, frameless glass, and slender brass tapers overlooking Mount Qasioun',
        caption:
          'Open limestone terrace prepared before twilight arrival overlooking Mount Qasioun.',
      },
      {
        src: trackTableCloseup,
        alt: 'Close-up of woven ivory linen table setting with stoneware, jasmine sprigs, and beeswax candles',
        caption:
          'Woven ivory linen, stoneware sharing platters, and beeswax tapers in clear glass.',
      },
    ],
    palette: [
      { name: 'Chalk Ivory', hex: '#FBF8F3' },
      { name: 'Warm Sand', hex: '#F8F3EA' },
      { name: 'Aged Brass', hex: '#B8935A' },
      { name: 'Espresso Ink', hex: '#2B211B' },
    ],
    floralNotes:
      'Low bowls of white chamomile, fresh mint sprigs, and cut white jasmine.',
    atmosphereNotes:
      'Family-style contemporary Syrian supper accompanied by chilled botanical waters and rooftop dusk breeze.',
    editorialIntro:
      'An intimate contemporary rooftop dinner celebrating a private milestone under open city skies.',
    summary: 'A lively rooftop table overlooking the dusk skyline.',
  },
  {
    id: 'official-atrium-forum',
    title: 'Contemporary Cultural Forum',
    category: 'Official',
    eventNature: 'Official event',
    mood: 'Formal',
    venue: 'The Glass Atrium',
    location: 'Modern glass & limestone atrium',
    season: 'Autumn',
    format: 'Cultural evening forum',
    aspect: 'portrait',
    leadImage: modernAtriumForum,
    leadAlt:
      'Tailored guests conversing naturally inside a modern tall glass-and-limestone atrium reception illuminated by warm dusk architectural light, with porcelain coffee service and linen hospitality tables',
    gallery: [
      {
        src: modernAtriumForum,
        alt: 'Evening guests mingling in natural conversation across a tall limestone and glass cultural atrium reception',
        caption:
          'Institutional partners, writers, and guests connecting in unhurried evening dialogue.',
      },
      {
        src: '/assets/aistudio/Gemini_Generated_Image_fcx6t1fcx6t1fcx6_3a26f379.jpg',
        alt: 'Sunlit limestone and tall glass architectural hall dressed with ivory round linen tables',
        caption:
          'The glass hall before doors opened, arranged for seated remarks and evening hospitality.',
      },
      {
        src: swatchBeeswaxGlass,
        alt: 'Beeswax taper candles glowing warmly inside clear glass vessels',
        caption:
          'Warm architectural uplighting balanced with low candlelight along reception tables.',
      },
    ],
    palette: [
      { name: 'Atrium Ivory', hex: '#FBF8F3' },
      { name: 'Stone Sand', hex: '#F1EADF' },
      { name: 'Deep Ink', hex: '#2B211B' },
      { name: 'Warm Bronze', hex: '#4A3B30' },
    ],
    floralNotes:
      'White jasmine stems and green bitter orange foliage in clean architectural urns.',
    atmosphereNotes:
      'Seamless transition from moderated evening remarks into standing coffee, sweets, and peer networking.',
    editorialIntro:
      'An evening cultural gathering hosted within tall limestone colonnades and floor-to-ceiling dusk glass.',
    summary: 'Modern civic dialogue framed by glass, stone and evening light.',
  },
  {
    id: 'celebration-garden-soiree',
    title: 'Evening Garden Gathering',
    category: 'Celebrations',
    eventNature: 'Celebration',
    mood: 'Warm and intimate',
    venue: 'The Orchard Garden',
    location: 'Contemporary walled olive garden',
    season: 'Spring',
    format: 'Evening garden gathering',
    aspect: 'portrait',
    leadImage: modernGardenSoiree,
    leadAlt:
      'Guests dressed in cream and oatmeal linen conversing softly at twilight in a modern stone-and-olive-tree garden lounge around a travertine table with brass tea service, clear water glasses, and glowing stone lanterns',
    gallery: [
      {
        src: modernGardenSoiree,
        alt: 'Twilight contemporary garden gathering under olive trees with guests seated around a travertine table with brass tea service and stone lanterns',
        caption:
          'Warm post-dinner tea and unhurried conversation beneath olive branches and glowing lanterns.',
      },
      {
        src: orchardPavilionCelebration,
        alt: 'Twilight orchard garden table beneath olive trees with pierced antique brass lanterns and woven linen',
        caption:
          'The long orchard dinner table set earlier in the evening beneath woven linen drapery.',
      },
      {
        src: swatchJasmineCitrus,
        alt: 'Fresh orange blossom spray on pale stone',
        caption:
          'Scented orange blossom and fresh mint paired with hot tea and cardamom coffee.',
      },
    ],
    palette: [
      { name: 'Jasmine Ivory', hex: '#FBF8F3' },
      { name: 'Travertine Sand', hex: '#F8F3EA' },
      { name: 'Aged Brass', hex: '#B8935A' },
      { name: 'Walnut Ink', hex: '#2B211B' },
    ],
    floralNotes:
      'Fragrant citrus branches, climbing white jasmine, and wild chamomile.',
    atmosphereNotes:
      'Low lounge seating around travertine tables with poured mint tea, cardamom coffee, and quiet acoustic oud.',
    editorialIntro:
      'A relaxed twilight garden soirée where friends lingered from dusk lantern glow well into the night.',
    summary: 'Unhurried evening company in a stone-and-olive garden.',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'design',
    number: '01',
    shortTitle: 'Design',
    title: 'Design',
    eventNature: 'Brand launch',
    summary:
      'Concept, venue, floral and spatial direction, styling, printed stationery.',
    image: damasCaravanseraiFeast,
    alt: 'Candlelit long ivory linen banquet table beneath pointed ablaq arches, bitter orange trees, and an octagonal stone fountain',
    timeline: '8 to 16 months prior',
    idealFor:
      'Brand launches, official galas, and private celebrations.',
    deliverables: [
      'Concept direction and architectural spatial layouts',
      'Venue pairing, from courtyards to contemporary spaces',
      'Floral direction with jasmine, chamomile, and seasonal branches',
      'Table styling, drapery, and understated lighting composition',
      'Printed stationery, invitations, menus, and physical signage',
    ],
  },
  {
    id: 'production',
    number: '02',
    shortTitle: 'Production',
    title: 'Production',
    eventNature: 'Official event',
    summary:
      'Planning, venue sourcing, permits coordination, technical staging, suppliers, lighting and sound, on-the-day team.',
    image: damascusScenographySilk,
    alt: 'Draped ivory fabric and white blossoms beside carved limestone arches and still water',
    timeline: '3 to 9 months prior',
    idealFor:
      'Launches, institutional receptions, ceremonies, and large-scale courtyard evenings.',
    deliverables: [
      'Venue sourcing, site surveys, and suitability checks',
      'Permits coordination, scheduling, and logistics planning',
      'Technical staging, architectural lighting, and acoustic sound',
      'Trusted local suppliers and artisan fabrication alignment',
      'Dedicated on-the-day direction and discreet guest flow team',
    ],
  },
  {
    id: 'hospitality',
    number: '03',
    shortTitle: 'Hospitality',
    title: 'Hospitality',
    eventNature: 'Celebration',
    summary: 'Syrian menus, coffee and sweets, music and welcome.',
    image: hospitalityTableWelcome,
    alt: 'Sunlit limestone courtyard table dressed in woven ivory linen with artisanal Syrian sweets, pistachios, two porcelain coffee cups on a brass tray, fresh white jasmine, and citrus water',
    timeline: '6 weeks to 4 months prior',
    idealFor:
      'Formal dinners, intimate evenings, and family celebrations.',
    deliverables: [
      'Seasonal Syrian menus and unhurried seated or standing service',
      'Cardamom coffee, botanical infusions, and artisanal sweets',
      'Live acoustic ensembles and thoughtful pacing',
      'Warm host welcome and attentive concierge care throughout',
      'Wrapped parting favors and thoughtful guest send-offs',
    ],
  },
];

export const BRIEF_PROCESS_STEPS = [
  {
    number: '01',
    title: 'Brief',
    description: 'Share your occasion, timing, and preferred scale.',
  },
  {
    number: '02',
    title: 'Venue',
    description: 'We match the occasion to the right place.',
  },
  {
    number: '03',
    title: 'Design',
    description: 'Light, stone, florals, and pacing take shape together.',
  },
  {
    number: '04',
    title: 'Host',
    description: 'Our team carries every arrival to the last farewell.',
  },
];

export const ALSO_AVAILABLE = [
  'Photo and film',
  'Guest experience design',
  'Invitations and signage',
  'Music and live performance',
  'Gifts and favors',
];

export interface MaterialLibraryItem {
  id: string;
  name: string;
  detail: string;
  image: string;
  alt: string;
}

export const HOUSE_MATERIALS: MaterialLibraryItem[] = [
  {
    id: 'white-jasmine',
    name: 'White Jasmine',
    detail:
      'Climbing stems and cut sprays, gathered by hand and left to breathe in the evening air.',
    image: materialWhiteJasmine,
    alt: 'Fresh white jasmine blossoms resting on pale honed Qalamoun limestone in warm afternoon light',
  },
  {
    id: 'chamomile',
    name: 'Chamomile',
    detail:
      'Small, honest blooms for tables and thresholds, with a soft, sunny scent.',
    image: swatchChamomile,
    alt: 'Fresh white and golden chamomile blossoms resting on warm pale limestone with gentle dappled shadows',
  },
  {
    id: 'orange-blossom',
    name: 'Orange Blossom',
    detail:
      'Fragrant branches from courtyard trees, set against pale limestone.',
    image: swatchJasmineCitrus,
    alt: 'Fragrant white orange blossom and green citrus leaves resting on pale limestone',
  },
  {
    id: 'qalamoun-limestone',
    name: 'Qalamoun Limestone',
    detail: 'Honed pale stone that holds the afternoon warmth.',
    image: swatchQalamounLimestone,
    alt: 'Carved honed Qalamoun limestone blocks catching warm afternoon sunlight',
  },
];

export const CONSULTATION_SLOTS = [
  '10:30',
  '12:00',
  '14:30',
  '16:30',
  '18:00',
];
