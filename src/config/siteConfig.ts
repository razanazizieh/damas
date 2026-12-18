import heroUjiMatchaImg from '../assets/images/hero_uji_matcha_1794596483029.jpg';
import heroVelvetCortadoImg from '../assets/images/hero_velvet_cortado_1794596483262.jpg';
import menuHibiscusMatchaImg from '../assets/images/menu_hibiscus_matcha_1794596484121.jpg';
import menuUsuchaBowlImg from '../assets/images/menu_usucha_bowl_1794596484417.jpg';
import menuCaramelEspressoImg from '../assets/images/menu_caramel_espresso_1794596484921.jpg';
import menuYuzuEspressoImg from '../assets/images/menu_yuzu_espresso_1794596485475.jpg';
import menuColdBrewImg from '../assets/images/menu_cold_brew_tonic_1794600158163.jpg';
import menuPastryImg from '../assets/images/menu_artisanal_pastry_1794600158906.jpg';
import craftWhiskingImg from '../assets/images/craft_whisking_atelier_1794596484995.jpg';
import spaceMorrowBarImg from '../assets/images/space_morrow_bar_1794596486170.jpg';

export type AppView = 'home' | 'menu' | 'story' | 'reserve';

export type HomeMenuCategory = 'All' | 'Ceremonial Matcha' | 'Espresso Bar' | 'Seasonal Creations';

export type FullMenuCategory =
  | 'All'
  | 'Ceremonial Matcha'
  | 'Espresso Bar'
  | 'Cold Brews'
  | 'Artisanal Pastries';

export interface CatalogItem {
  id: string;
  name: string;
  category: Exclude<FullMenuCategory, 'All'>;
  homeCategory: Exclude<HomeMenuCategory, 'All'>;
  origin: string;
  notes: string[];
  description: string;
  volume: string;
  temperature: 'Iced' | 'Warm' | 'Iced or Warm' | 'Freshly Baked';
  price: number;
  image: string;
  accentColor: 'matcha' | 'hibiscus' | 'terracotta' | 'espresso';
  milkOptions: string[];
  optionLabel: string;
  sweetnessOptions: string[];
  ingredientsSummary: string;
  featuredOnHome?: boolean;
  recommendedPairingId: string;
  pairingNote: string;
}

export interface HeroDeckCard {
  id: string;
  title: string;
  subtitle: string;
  badgeLabel: string;
  image: string;
  alt: string;
  tastingNotes: string[];
  ingredientsNote: string;
  craftDetails: string;
  origin: string;
  drinkId: string;
  accentHex: string;
}

export interface FlavorMood {
  id: 'morning-glow' | 'velvet-calm' | 'afternoon-spark';
  label: string;
  kicker: string;
  headline: string;
  summary: string;
  drinkId: string;
  drinkName: string;
  image: string;
  glowColor: string;
  accentColor: string;
  cadence: string;
  tastingBreakdown: {
    name: string;
    role: string;
    measure: string;
  }[];
  sensoryNotes: string[];
}

export interface BrewingGuide {
  id: string;
  title: string;
  method: string;
  durationSeconds: number;
  ratio: string;
  temperature: string;
  summary: string;
  steps: string[];
  image: string;
}

export interface CafeLocation {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  hours: string;
  seatingNote: string;
  seatingZones: string[];
}

/**
 * ============================================================================
 * CENTRALIZED TEMPLATE CONFIGURATION (`siteConfig`)
 * Edit any brand string, palette token, menu item, location, or opening hour
 * below to customize the entire Trellis Coffee House experience without touching layouts.
 * ============================================================================
 */
export const siteConfig = {
  brand: {
    name: 'Trellis',
    tagline: 'Specialty Coffee & Matcha House',
    description:
      'Small-lot espresso pulled over toasted almond creams, stone-milled Kyoto matcha, and raw wildflower honey poured daily in San Francisco.',
    email: 'hello@trelliscoffee.com',
    originRegion: 'Uji, Kyoto · San Francisco, CA',
    copyrightYear: '2026',
  },

  palette: {
    oatMilk: '#F6F0E6',
    suedeSoft: '#EDE2D0',
    suede: '#C2834A',
    suedeDeep: '#965D2D',
    sageSoft: '#E5ECE7',
    sage: '#5C8272',
    sageDeep: '#2D5344',
    creamCard: '#FCF9F3',
    warmBorder: '#DCD0BE',
    matcha: '#28664E',
    hibiscus: '#C84358',
    hibiscusDeep: '#9E2B3E',
    espressoInk: '#0F1D19',
  },

  navigation: [
    { id: 'home' as AppView, label: 'Home' },
    { id: 'menu' as AppView, label: 'Full Menu' },
    { id: 'story' as AppView, label: 'Our Story' },
    { id: 'reserve' as AppView, label: 'Reserve' },
  ],

  hero: {
    kicker: 'Trellis Coffee House · Valencia St & Hayes Valley',
    headlineLine1: 'Roasted Warmth,',
    headlineLine2: 'Ceremonial Leaf.',
    subcopy:
      'Small-lot espresso pulled to golden crema alongside stone-milled Uji tencha, layered with toasted almond sweetness, raw California wildflower honey, and fresh botanicals.',
    primaryCta: 'Explore Full Menu',
    secondaryCta: 'Reserve Tasting Seat',
    metrics: [
      { value: '18°C', label: 'Cold-whisked Uji' },
      { value: 'Raw Nectar', label: 'Wildflower honey' },
      { value: '9 Bar', label: 'Washed espresso' },
    ],
    deckCards: [
      {
        id: 'deck-velvet',
        title: 'Velvet Microfoam Cortado',
        subtitle: 'Huila Washed Caturra',
        badgeLabel: 'Velvet Microfoam',
        image: heroVelvetCortadoImg,
        alt: 'Artisanal iced espresso latte topped with velvet microfoam on travertine stone',
        tastingNotes: ['Roasted Hazelnut', 'Cacao Nib', 'Wildflower Honey'],
        ingredientsNote:
          'Double 9-bar ristretto poured over hand-cut ice, finished with cold-aerated milk and a touch of warm raw honey.',
        craftDetails: '20g Washed Caturra · 180ml Cold Oat or Jersey Milk',
        origin: 'Huila, Colombia · 1,850m',
        drinkId: 'velvet-cortado',
        accentHex: '#C2834A',
      },
      {
        id: 'deck-matcha',
        title: 'Uji Samidori Cloud',
        subtitle: 'First-Harvest Kyoto Tencha',
        badgeLabel: 'First-Harvest Uji',
        image: heroUjiMatchaImg,
        alt: 'Iced first-harvest Uji ceremonial matcha cascading into oat milk in a fluted glass',
        tastingNotes: ['Sweet Umami', 'Steamed Pistachio', 'Silky Oat'],
        ingredientsNote:
          'Stone-milled first-harvest Samidori cultivar cold-whisked in 18°C spring water over silky oat milk and subtle raw nectar.',
        craftDetails: '3.2g Shirakawa Matcha · 18°C Spring Water · Barista Oat',
        origin: 'Shirakawa, Uji · Single Estate',
        drinkId: 'uji-cloud-oat',
        accentHex: '#28664E',
      },
      {
        id: 'deck-hibiscus',
        title: 'Hibiscus Matcha Cloud',
        subtitle: 'Oaxaca Hibiscus & Uji Tencha',
        badgeLabel: 'Seasonal Harvest',
        image: menuHibiscusMatchaImg,
        alt: 'Iced raspberry hibiscus matcha cloud layered with crimson botanical foam',
        tastingNotes: ['Tart Raspberry', 'Floral Hibiscus', 'Crisp Matcha'],
        ingredientsNote:
          'Vibrant emerald Uji matcha layered beneath cold-aerated Oregon raspberry and hibiscus blossom honey foam.',
        craftDetails: '2.8g Uji Matcha · Oaxaca Hibiscus · Wild Raspberry',
        origin: 'Kyoto & Willamette Valley',
        drinkId: 'hibiscus-matcha-cloud',
        accentHex: '#C84358',
      },
    ] as HeroDeckCard[],
  },

  menu: {
    homeCategories: [
      'All',
      'Ceremonial Matcha',
      'Espresso Bar',
      'Seasonal Creations',
    ] as HomeMenuCategory[],
    fullCategories: [
      'All',
      'Ceremonial Matcha',
      'Espresso Bar',
      'Cold Brews',
      'Artisanal Pastries',
    ] as FullMenuCategory[],
    items: [
      {
        id: 'uji-cloud-oat',
        name: 'Uji Samidori Iced Latte',
        category: 'Ceremonial Matcha',
        homeCategory: 'Ceremonial Matcha',
        origin: 'Kyoto Prefecture · First Harvest',
        notes: ['Sweet Umami', 'Steamed Pistachio', 'Silky Oat'],
        description:
          'Stone-milled first-harvest Samidori cultivar cold-whisked in 18°C spring water and poured gently over textured oat milk.',
        volume: '280 ml',
        temperature: 'Iced',
        price: 7.5,
        image: heroUjiMatchaImg,
        accentColor: 'matcha',
        milkOptions: ['Barista Oat', 'Jersey Whole', 'House Almond'],
        optionLabel: 'Milk & Base Selection',
        sweetnessOptions: ['Unsweetened', 'Raw Honey', 'House Standard'],
        ingredientsSummary:
          'First-harvest Uji Samidori matcha, 18°C spring water, barista oat milk, hint of raw wildflower honey.',
        featuredOnHome: true,
        recommendedPairingId: 'uji-matcha-croissant',
        pairingNote: 'Cultured Normandie butter softens chilled pistachio umami',
      },
      {
        id: 'stone-milled-usucha',
        name: 'Pure Stone-Milled Usucha',
        category: 'Ceremonial Matcha',
        homeCategory: 'Ceremonial Matcha',
        origin: 'Uji Shirakawa · Single Estate',
        notes: ['Jade Microfoam', 'Velvet Broth', 'Clean Finish'],
        description:
          'Whisked to order in a handcrafted stoneware chawan at 74°C with zero added sugar so natural shade-grown sweetness shines.',
        volume: '140 ml',
        temperature: 'Warm',
        price: 6.75,
        image: menuUsuchaBowlImg,
        accentColor: 'matcha',
        milkOptions: ['Soft Spring Water', 'Splash of Oat'],
        optionLabel: 'Preparation',
        sweetnessOptions: ['Unsweetened', 'Drop of Raw Honey'],
        ingredientsSummary:
          '100% single-estate Shirakawa Uji tencha milled on granite wheels, soft spring water.',
        featuredOnHome: true,
        recommendedPairingId: 'honey-cardamom-bun',
        pairingNote: 'Toasted wildflower glaze balances crisp stone-milled green tea',
      },
      {
        id: 'hibiscus-matcha-cloud',
        name: 'Raspberry Hibiscus Matcha Cloud',
        category: 'Ceremonial Matcha',
        homeCategory: 'Seasonal Creations',
        origin: 'Uji Tencha · Oaxaca Hibiscus',
        notes: ['Tart Raspberry', 'Floral Hibiscus', 'Crisp Matcha'],
        description:
          'Vibrant ceremonial matcha layered over chilled spring water and crowned with whipped organic raspberry-hibiscus honey foam.',
        volume: '280 ml',
        temperature: 'Iced',
        price: 8.25,
        image: menuHibiscusMatchaImg,
        accentColor: 'hibiscus',
        milkOptions: ['Botanical Oat Foam', 'Sweet Cream Foam'],
        optionLabel: 'Cloud Foam Style',
        sweetnessOptions: ['Unsweetened', 'Raw Honey', 'House Standard'],
        ingredientsSummary:
          'Cold-whisked Uji matcha, cold-steeped Oaxaca hibiscus, Oregon raspberry puree, floral honey.',
        featuredOnHome: true,
        recommendedPairingId: 'uji-matcha-croissant',
        pairingNote: 'Crisp laminated honeycomb cuts bright raspberry-hibiscus tartness',
      },
      {
        id: 'velvet-cortado',
        name: 'Velvet Microfoam Iced Latte',
        category: 'Espresso Bar',
        homeCategory: 'Espresso Bar',
        origin: 'Huila Colombia · Washed Caturra',
        notes: ['Roasted Hazelnut', 'Cacao Nib', 'Sweet Cream'],
        description:
          'Double ristretto pulled at 9 bars over hand-cut ice, finished with cold-aerated velvet microfoam and toasted wildflower honey.',
        volume: '220 ml',
        temperature: 'Iced',
        price: 6.5,
        image: heroVelvetCortadoImg,
        accentColor: 'espresso',
        milkOptions: ['Jersey Whole', 'Barista Oat', 'House Almond'],
        optionLabel: 'Milk Selection',
        sweetnessOptions: ['Unsweetened', 'Raw Honey', 'House Standard'],
        ingredientsSummary:
          'Washed Colombian espresso, chilled milk, microfoam cap, warm orange-blossom honey.',
        featuredOnHome: true,
        recommendedPairingId: 'honey-cardamom-bun',
        pairingNote: 'Mortared green cardamom mirrors Huila hazelnut and cacao',
      },
      {
        id: 'salted-caramel-flat-white',
        name: 'Toasted Salted Caramel Flat White',
        category: 'Espresso Bar',
        homeCategory: 'Espresso Bar',
        origin: 'Yirgacheffe & Antioquia Blend',
        notes: ['Burnt Sugar', 'Flaky Sea Salt', 'Milk Chocolate'],
        description:
          'House-burnt Demerara caramel and amber honey folded into velvety steamed microfoam and double espresso with Maldon sea salt.',
        volume: '200 ml',
        temperature: 'Iced or Warm',
        price: 7.0,
        image: menuCaramelEspressoImg,
        accentColor: 'terracotta',
        milkOptions: ['Jersey Whole', 'Barista Oat', 'House Almond'],
        optionLabel: 'Milk Selection',
        sweetnessOptions: ['Light Caramel', 'House Standard', 'Extra Honey'],
        ingredientsSummary:
          'Single-origin double espresso, copper-burnt Demerara caramel, steamed milk, Maldon sea salt.',
        featuredOnHome: true,
        recommendedPairingId: 'uji-matcha-croissant',
        pairingNote: 'Vibrant Uji matcha dust balances copper-burnt caramel richness',
      },
      {
        id: 'yuzu-espresso-tonic',
        name: 'Yuzu Blossom Espresso Fizz',
        category: 'Cold Brews',
        homeCategory: 'Seasonal Creations',
        origin: 'Kochi Yuzu · Kenyan SL28',
        notes: ['Bright Yuzu', 'Sparkling Citrus', 'Blackberry'],
        description:
          'Cold-pressed Kochi yuzu honey reduction and crisp botanical tonic topped with a delicate double shot of bright Kenyan espresso.',
        volume: '300 ml',
        temperature: 'Iced',
        price: 7.75,
        image: menuYuzuEspressoImg,
        accentColor: 'terracotta',
        milkOptions: ['Botanical Tonic', 'Sparkling Mineral Water'],
        optionLabel: 'Sparkling Base',
        sweetnessOptions: ['Unsweetened', 'Raw Honey', 'House Standard'],
        ingredientsSummary:
          'Kenyan SL28 espresso, cold-pressed Kochi yuzu juice, wildflower honey syrup, sparkling tonic.',
        featuredOnHome: true,
        recommendedPairingId: 'honey-cardamom-bun',
        pairingNote: 'Warm brown-butter brioche cushions sparkling Kochi yuzu citrus',
      },
      {
        id: 'kyoto-slow-drip-cold-brew',
        name: '18-Hour Kyoto Slow-Drip Reserve',
        category: 'Cold Brews',
        homeCategory: 'Espresso Bar',
        origin: 'Kirinyaga Kenya · Natural Lot',
        notes: ['Blood Orange', 'Amber Honey', 'Cacao Nibs'],
        description:
          'Single-drop cold extraction brewed one drop per second over eighteen hours, served over a hand-carved crystal ice sphere with orange zest.',
        volume: '240 ml',
        temperature: 'Iced',
        price: 6.75,
        image: menuColdBrewImg,
        accentColor: 'terracotta',
        milkOptions: ['Served Black', 'Splash of Oat Cream'],
        optionLabel: 'Serving Style',
        sweetnessOptions: ['Unsweetened', 'Orange-Blossom Honey'],
        ingredientsSummary:
          'Slow-drip Kenyan natural coffee, hand-cut crystal ice sphere, fresh Valencia orange oil.',
        recommendedPairingId: 'uji-matcha-croissant',
        pairingNote: 'Flaky cultured butter softens slow-drip blood orange and cacao',
      },
      {
        id: 'honey-cardamom-cold-brew',
        name: 'Wildflower Honey & Cardamom Cold Brew',
        category: 'Cold Brews',
        homeCategory: 'Seasonal Creations',
        origin: 'Guji Ethiopia · Washed Heirloom',
        notes: ['Green Cardamom', 'Bergamot', 'Amber Nectar'],
        description:
          'Crisp Guji cold brew steeped with crushed green cardamom pods and finished with silky raw orange-blossom honey cold foam.',
        volume: '280 ml',
        temperature: 'Iced',
        price: 7.25,
        image: menuColdBrewImg,
        accentColor: 'matcha',
        milkOptions: ['Honey Oat Cold Foam', 'Served Clear'],
        optionLabel: 'Finish',
        sweetnessOptions: ['Light Honey', 'House Standard'],
        ingredientsSummary:
          'Guji Ethiopian cold brew, green cardamom infusion, unfiltered wildflower honey.',
        recommendedPairingId: 'honey-cardamom-bun',
        pairingNote: 'Double wildflower honey and cardamom bridge cup and morning bun',
      },
      {
        id: 'uji-matcha-croissant',
        name: 'Uji Matcha Cultured Butter Croissant',
        category: 'Artisanal Pastries',
        homeCategory: 'Ceremonial Matcha',
        origin: 'House Laminate · Normandie Butter',
        notes: ['Crisp Honeycomb', 'Emerald Matcha', 'Cultured Cream'],
        description:
          '72-hour laminated sourdough pastry baked to an amber shatter and dusted generously with stone-milled Uji Samidori matcha.',
        volume: '115 g',
        temperature: 'Freshly Baked',
        price: 5.75,
        image: menuPastryImg,
        accentColor: 'matcha',
        milkOptions: ['Warmed in Stone Oven', 'Room Temperature'],
        optionLabel: 'Preparation',
        sweetnessOptions: ['Standard Matcha Dust', 'Extra Honey Drizzle'],
        ingredientsSummary:
          'Organic stone-ground flour, cultured Normandie butter, first-harvest Uji matcha.',
        recommendedPairingId: 'stone-milled-usucha',
        pairingNote: 'Unsweetened warm Uji usucha cleanses rich cultured Normandie butter',
      },
      {
        id: 'honey-cardamom-bun',
        name: 'Toasted Honey & Cardamom Morning Bun',
        category: 'Artisanal Pastries',
        homeCategory: 'Espresso Bar',
        origin: 'House Bakery · Raw Wildflower Glaze',
        notes: ['Brown Butter', 'Crushed Cardamom', 'Toasted Honey'],
        description:
          'Spiraled brioche laminated with brown butter and freshly mortared green cardamom, glazed warm from the oven with wildflower honey.',
        volume: '130 g',
        temperature: 'Freshly Baked',
        price: 5.5,
        image: menuPastryImg,
        accentColor: 'terracotta',
        milkOptions: ['Warmed in Stone Oven', 'Room Temperature'],
        optionLabel: 'Preparation',
        sweetnessOptions: ['House Honey Glaze', 'Light Glaze'],
        ingredientsSummary:
          'Sourdough brioche, brown butter, freshly ground green cardamom, raw California wildflower honey.',
        recommendedPairingId: 'velvet-cortado',
        pairingNote: '9-bar Colombian ristretto lifts toasted honey and warm cardamom spice',
      },
    ] as CatalogItem[],
  },

  flavorMoods: [
    {
      id: 'morning-glow',
      label: 'Morning Glow',
      kicker: 'First Light · Crisp Emerald & Floral Honey',
      headline: 'Uji Samidori Iced Latte & Orange-Blossom Nectar',
      summary:
        'Gentle morning warmth in a fluted glass. Cold-whisked first-harvest Uji matcha meets creamy oat milk and a delicate ribbon of raw California orange-blossom honey.',
      drinkId: 'uji-cloud-oat',
      drinkName: 'Uji Samidori Iced Latte',
      image: heroUjiMatchaImg,
      glowColor: 'rgba(40, 102, 78, 0.44)',
      accentColor: '#28664E',
      cadence: 'Silky texture · Bright jade finish',
      tastingBreakdown: [
        { name: 'Shirakawa First-Harvest Tencha', role: 'Sweet vegetal umami', measure: '3.2 g' },
        { name: 'California Orange-Blossom Honey', role: 'Warm floral sweetness', measure: '8 ml' },
        { name: 'Steamed Barista Oat Milk', role: 'Velvety rounded body', measure: '180 ml' },
      ],
      sensoryNotes: ['Sweet Umami', 'Orange Blossom', 'Pistachio Cream'],
    },
    {
      id: 'velvet-calm',
      label: 'Velvet Calm',
      kicker: 'Midday Warmth · Toasted Almond & Microfoam',
      headline: 'Toasted Salted Caramel Flat White',
      summary:
        'Rich, comforting espresso sweetness without heaviness. Toasted Demerara caramel and flaky Maldon sea salt melt seamlessly into double single-origin espresso.',
      drinkId: 'salted-caramel-flat-white',
      drinkName: 'Toasted Salted Caramel Flat White',
      image: menuCaramelEspressoImg,
      glowColor: 'rgba(194, 131, 74, 0.42)',
      accentColor: '#C2834A',
      cadence: 'Warm & enveloping · Toasted almond notes',
      tastingBreakdown: [
        {
          name: 'Washed Yirgacheffe & Huila Blend',
          role: 'Milk chocolate & toasted almond base',
          measure: '38 g',
        },
        {
          name: 'Copper-Burnt Demerara & Honey',
          role: 'Deep toasted sweetness',
          measure: '12 ml',
        },
        { name: 'Maldon Flaky Sea Salt', role: 'Clean mineral contrast', measure: 'Pinch' },
      ],
      sensoryNotes: ['Burnt Sugar', 'Toasted Almond', 'Velvet Milk'],
    },
    {
      id: 'afternoon-spark',
      label: 'Afternoon Spark',
      kicker: 'Golden Hour · Bright Citrus & Hibiscus Lift',
      headline: 'Raspberry Hibiscus Matcha Cloud',
      summary:
        'Lively tartness balanced by natural berry sweetness. Cold-steeped Oaxaca hibiscus and Oregon raspberry foam crown crisp ceremonial matcha over crystal ice.',
      drinkId: 'hibiscus-matcha-cloud',
      drinkName: 'Raspberry Hibiscus Matcha Cloud',
      image: menuHibiscusMatchaImg,
      glowColor: 'rgba(200, 67, 88, 0.42)',
      accentColor: '#C84358',
      cadence: 'Crisp & buoyant · Berry-floral foam',
      tastingBreakdown: [
        { name: 'Cold-Whisked Uji Matcha', role: 'Clean emerald structure', measure: '2.8 g' },
        { name: 'Oaxaca Hibiscus Reduction', role: 'Ruby floral tartness', measure: '35 ml' },
        { name: 'Wild Oregon Raspberry Cloud', role: 'Airy natural berry finish', measure: '40 g' },
      ],
      sensoryNotes: ['Tart Raspberry', 'Floral Hibiscus', 'Crisp Matcha'],
    },
  ] as FlavorMood[],

  assets: {
    whisking: craftWhiskingImg,
    space: spaceMorrowBarImg,
    pastry: menuPastryImg,
    coldBrew: menuColdBrewImg,
  },

  story: {
    heroKicker: 'Our Story · Kyoto Tea Gardens to San Francisco',
    heroTitle: 'Roasted Warmth, Botanical Craft.',
    heroLead:
      'Trellis began as a neighborhood coffee house with one simple conviction: treating small-lot single-origin espresso and first-harvest Kyoto tencha with equal patience—pulled or whisked to order in sunlit wooden spaces.',
    pillars: [
      {
        index: '01',
        title: 'Shirakawa Tencha Farmers',
        location: 'Uji, Kyoto Prefecture',
        description:
          'We partner directly with third-generation tea growers in Shirakawa who shade their Samidori and Okumidori cultivars beneath reed screens for 28 days every spring before milling on slow granite wheels.',
        metric: '40g milled per hour',
        image: craftWhiskingImg,
      },
      {
        index: '02',
        title: 'Ethical High-Altitude Roasters',
        location: 'Huila, Yirgacheffe & Kirinyaga',
        description:
          'Every espresso and slow-drip lot is traced to smallholder washing stations paid 45% above specialty benchmark, roasted light-medium in small drum batches to preserve honey-like floral acidity.',
        metric: '14 days rest off-roast',
        image: menuColdBrewImg,
      },
      {
        index: '03',
        title: 'Unfiltered California Apiaries',
        location: 'Ojai & Sonoma Valley',
        description:
          'Instead of refined cane syrups, our bar leans on raw wildflower, orange-blossom, and buckwheat honeys—warmed gently below 38°C so natural pollen aromatics stay intact.',
        metric: 'Zero refined syrups',
        image: menuPastryImg,
      },
    ],
    brewingGuides: [
      {
        id: 'cold-whisk',
        title: '18°C Cold-Whisked Uji Matcha',
        method: 'Chilled Bamboo Whisk',
        durationSeconds: 25,
        ratio: '3.2g Matcha : 65ml Spring Water',
        temperature: '18°C (64°F)',
        summary:
          'Whisking in cool soft mineral water prevents astringent tannins from releasing while whipping a dense emerald crema rich in sweet amino acids.',
        steps: [
          'Sift 3.2g first-harvest Samidori matcha through a fine mesh into a chilled stoneware bowl.',
          'Pour 65ml of soft spring water at 18°C gently down the inner wall of the bowl.',
          'Whisk briskly in a tight W-motion using an 80-prong bamboo chasen for 25 seconds until glossy microfoam forms.',
          'Pour slowly over crystal ice and textured barista oat milk sweetened with 8ml orange-blossom honey.',
        ],
        image: craftWhiskingImg,
      },
      {
        id: 'warm-usucha',
        title: '74°C Traditional Ceremonial Usucha',
        method: 'Stoneware Chawan',
        durationSeconds: 20,
        ratio: '2.4g Matcha : 75ml Soft Water',
        temperature: '74°C (165°F)',
        summary:
          'A quiet morning ritual designed to showcase pure stone-milled cultivar character without milk or sweeteners.',
        steps: [
          'Pre-warm a handmade stoneware chawan with hot water, then wipe completely dry with linen.',
          'Add 2.4g sifted Shirakawa tencha and 75ml water cooled to 74°C.',
          'Suspend your wrist and whisk rapidly for 20 seconds, finishing with one slow spiral across the surface to smooth larger bubbles.',
        ],
        image: menuUsuchaBowlImg,
      },
      {
        id: 'kyoto-drip',
        title: '18-Hour Kyoto Slow-Drip Cold Brew',
        method: 'Gravity Glass Tower',
        durationSeconds: 45,
        ratio: '65g Coarse Roast : 750ml Ice Water',
        temperature: '4°C (39°F)',
        summary:
          'Ice water drips one drop per second through a medium-coarse Kenyan bed, capturing syrupy berry clarity without oxidation.',
        steps: [
          'Dampen 65g medium-coarse Kenyan SL28 grounds evenly with 40ml cold spring water.',
          'Calibrate the glass valve to 45 drops per minute over an ice-chilled upper chamber.',
          'Rest the finished concentrate 12 hours in glass before pouring over a clear ice sphere with expressed orange peel.',
        ],
        image: menuColdBrewImg,
      },
    ] as BrewingGuide[],
  },

  locations: [
    {
      id: 'valencia',
      name: 'Valencia Flagship',
      neighborhood: 'Mission District · San Francisco',
      address: '418 Valencia Street, San Francisco, CA',
      hours: 'Mon–Fri 07:30–17:00 · Sat–Sun 08:00–18:00',
      seatingNote: '6-seat travertine tasting bar, sunlit oak courtyard & quiet study tables',
      seatingZones: ['Stone Tasting Bar', 'Sunlit Courtyard', 'Quiet Window Table'],
    },
    {
      id: 'hayes',
      name: 'Hayes Valley Tea Annex',
      neighborhood: 'Hayes Valley · San Francisco',
      address: '312 Linden Street, San Francisco, CA',
      hours: 'Daily 08:00–17:30',
      seatingNote: 'Intimate 8-seat matcha counter & garden bench',
      seatingZones: ['Matcha Counter', 'Linden Alley Bench'],
    },
  ] as CafeLocation[],

  openingHoursSummary: [
    'Mon – Fri · 07:30 – 17:00',
    'Sat – Sun · 08:00 – 18:00',
  ],

  spaceSchedule: [
    {
      id: 'morning',
      label: 'Morning Pour',
      days: 'Monday – Friday',
      hours: '07:30 – 11:30',
      focus: 'Fast espresso counter, warm usucha bowls & honey-glazed pastries',
      note: 'Walk-ins welcome · Sunlit courtyard open',
    },
    {
      id: 'afternoon',
      label: 'Afternoon Tea Bar',
      days: 'Monday – Friday',
      hours: '11:30 – 17:00',
      focus: 'Cold-whisked matcha clouds, citrus espresso tonics & study tables',
      note: 'Tasting counter reservations open hourly',
    },
    {
      id: 'weekend',
      label: 'Weekend Tasting',
      days: 'Saturday – Sunday',
      hours: '08:00 – 18:00',
      focus: 'Guided 3-course Uji cultivar & single-origin espresso flights',
      note: 'Limited 6-seat stone bar · Reserve ahead',
    },
  ],

  reservationSlots: ['09:30', '11:00', '13:30', '15:00', '16:30'],
};
