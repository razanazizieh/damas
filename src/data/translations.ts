import type {
  EventNature,
  GatheringMood,
  PageId,
  PortfolioCategory,
  PreferredVenueOption,
  VenueCapacityFilter,
} from './damasData';
import type { Language } from '../context/LanguageContext';

export interface BilingualValue<T = string> {
  en: T;
  ar: T;
}

export function toArabicNumerals(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
}

export const BRAND_MARK: BilingualValue = {
  en: 'Dāmas',
  ar: 'داماس',
};

export const NAV_LABELS: Record<
  Language,
  {
    skipToContent: string;
    menu: string;
    closeMenuAria: string;
    openMenuAria: string;
    homeAria: string;
    navPrimaryAria: string;
    navStartAria: string;
    navEndAria: string;
    navMobileAria: string;
    langToggle: string;
    langToggleAria: string;
    startBriefAria: string;
    navDestinationAria: (label: string) => string;
    home: string;
    venues: string;
    portfolio: string;
    services: string;
    studio: string;
    atelier: string;
    atelierMobile: string;
  }
> = {
  en: {
    skipToContent: 'Skip to main content',
    menu: 'Menu',
    closeMenuAria: 'Close navigation menu',
    openMenuAria: 'Open navigation menu',
    homeAria: 'Dāmas — Return to home page',
    navPrimaryAria: 'Primary navigation',
    navStartAria: 'Primary Navigation Start',
    navEndAria: 'Primary Navigation End',
    navMobileAria: 'Primary navigation links',
    langToggle: 'عربي',
    langToggleAria: 'عربي — Switch language to Arabic',
    startBriefAria: 'Plan a Gathering — Open gathering inquiry form',
    navDestinationAria: (label: string) => `${label} — Navigate to ${label}`,
    home: 'Home',
    venues: 'Places',
    portfolio: 'Our Work',
    services: 'What We Do',
    studio: 'About',
    atelier: 'Plan a Gathering',
    atelierMobile: 'Brief',
  },
  ar: {
    skipToContent: 'انتقل إلى المحتوى الرئيسي',
    menu: 'القائمة',
    closeMenuAria: 'القائمة — إغلاق قائمة التنقل',
    openMenuAria: 'القائمة — فتح قائمة التنقل',
    homeAria: 'داماس — العودة إلى الصفحة الرئيسية',
    navPrimaryAria: 'التنقل الرئيسي',
    navStartAria: 'القائمة الرئيسية الأولى',
    navEndAria: 'القائمة الرئيسية الثانية',
    navMobileAria: 'روابط التنقل الرئيسية',
    langToggle: 'EN',
    langToggleAria: 'EN — التبديل إلى اللغة الإنجليزية',
    startBriefAria: 'خطّط لمناسبة — فتح نموذج تخطيط المناسبة',
    navDestinationAria: (label: string) => `${label} — الانتقال إلى صفحة ${label}`,
    home: 'الرئيسية',
    venues: 'الأماكن',
    portfolio: 'أعمالنا',
    services: 'ما نقدمه',
    studio: 'عن الدار',
    atelier: 'خطّط لمناسبة',
    atelierMobile: 'حجز',
  },
};

export const HOME_COPY: Record<
  Language,
  {
    metaTitle: string;
    metaDescription: string;
    heroAlt: string;
    heroEyebrow: string;
    heroLineOneBefore: string;
    heroLineOneAccent: string;
    heroLineTwo: string;
    heroLineTwoAccent?: string;
    heroSubtext: string;
    heroCta: string;
    heroCtaAria: string;
    philosophyImageAlt: string;
    philosophyEyebrow: string;
    philosophyTitleBefore: string;
    philosophyTitleAccent: string;
    philosophyBody: string;
    philosophyCta: string;
    elementsEyebrow: string;
    elementsAriaLabel: string;
    elementTabAria: (label: string) => string;
    courtyardsEyebrow: string;
    courtyardsTitleBefore: string;
    courtyardsTitleAccent: string;
    courtyardsCta: string;
    courtyardsCtaAria: string;
    houseCardAria: (name: string, line: string) => string;
    trackCardAria: (label: string, description: string) => string;
    tracksCta: string;
    tracksCtaAria: string;
    marqueeAriaLabel: string;
    quoteNumeral: string;
    quoteAlt: string;
    quoteText: string;
    closingHeading: string;
    closingCta: string;
    closingCtaAria: string;
    elements: { id: string; label: string; note: string }[];
    featuredHouses: {
      id: string;
      name: string;
      architecturalLine: string;
    }[];
    services: {
      id: string;
      label: string;
      description: string;
      alt: string;
    }[];
    threeKindsEyebrow: string;
    seeOurWork: string;
    seeOurWorkAria: (title: string) => string;
    heroScrollCueAria: string;
    arrivalBandAlt: string;
    arrivalBandLine: string;
    threeKinds: {
      category: 'Launches' | 'Official' | 'Celebrations';
      title: string;
      description: string;
      alt: string;
    }[];
    eventsEyebrow: string;
    eventsTitleBefore: string;
    eventsTitleAccent: string;
    eventsSubtitle: string;
    eventsCta: string;
    eventsCtaAria: string;
    eventCardAria: (title: string, venue: string) => string;
  }
> = {
  en: {
    metaTitle: 'Home | Dāmas',
    metaDescription:
      'Historic Damascus venues, hosted for launches, official receptions and celebrations.',
    heroAlt:
      'Sun-drenched modern-classic Damascene room with pale sandstone walls and sheer ivory fabric floating gently over a monolithic stone plinth',
    heroEyebrow: 'DAMASCUS AND BEYOND',
    heroLineOneBefore: 'Occasions, ',
    heroLineOneAccent: 'Hosted',
    heroLineTwo: '',
    heroLineTwoAccent: '',
    heroSubtext:
      'Brand launches, official receptions and celebrations, hosted with care.',
    heroCta: 'Explore the Places',
    heroCtaAria: 'Explore the Places — View historic Damascus gathering places',
    philosophyImageAlt:
      'Carved pale Qalamoun limestone arch framing a honed stone table with white jasmine branches and bitter oranges',
    philosophyEyebrow: 'THE PHILOSOPHY',
    philosophyTitleBefore: 'Where Stillness Becomes ',
    philosophyTitleAccent: 'Celebration',
    philosophyBody:
      'Dāmas hosts brands, institutions and families in places chosen for their character, shaping each occasion around the atmosphere of the place: light, stone, still water and an unhurried welcome.',
    philosophyCta: 'Explore the Venues',
    elementsEyebrow: 'ELEMENTS OF THE COURTYARD',
    elementsAriaLabel: 'Elements of the courtyard',
    elementTabAria: (label: string) => `${label} — View element note`,
    courtyardsEyebrow: 'THE PLACES',
    courtyardsTitleBefore: 'Selected ',
    courtyardsTitleAccent: 'Places',
    courtyardsCta: 'Explore the Venues',
    courtyardsCtaAria: 'Explore the Venues — Browse all historic Damascus venues',
    houseCardAria: (name: string, line: string) =>
      `${name} — ${line} Explore in Places`,
    trackCardAria: (label: string, description: string) =>
      `${label} — ${description} Explore What We Do`,
    tracksCta: 'View Our Work',
    tracksCtaAria: 'View Our Work — Browse selected gatherings',
    marqueeAriaLabel: 'Architectural, floral, and table details from Damascus courtyards',
    quoteNumeral: '04',
    quoteAlt:
      'Sheer ivory fabric resting beside white jasmine blossoms on warm Qalamoun limestone and still water',
    quoteText:
      'You bring the occasion. We bring the place, the light and the welcome.',
    closingHeading: 'Have a place or an evening in mind?',
    closingCta: 'Plan a Gathering',
    closingCtaAria: 'Plan a Gathering — Open gathering inquiry form',
    elements: [
      {
        id: 'limestone',
        label: 'Limestone',
        note: 'Pale Qalamoun stone holding the warmth of late afternoon light.',
      },
      {
        id: 'water',
        label: 'Still water',
        note: 'A quiet limestone basin reflecting sky, arches, and candlelight.',
      },
      {
        id: 'jasmine',
        label: 'Jasmine',
        note: 'White Damascene blossoms releasing their scent as evening cools.',
      },
      {
        id: 'orange-blossom',
        label: 'Orange blossom',
        note: 'Bitter orange leaves and spring petals carried gently across the courtyard.',
      },
      {
        id: 'chamomile',
        label: 'Chamomile',
        note: 'Sun-dried golden stems gathered from the hills in early summer.',
      },
    ],
    featuredHouses: [
      {
        id: 'beit-al-yasmin',
        name: 'The Damascene House, Old Damascus',
        architecturalLine:
          'Vaulted limestone chambers opening onto a marble fountain court and climbing white jasmine.',
      },
      {
        id: 'dar-al-naranj',
        name: 'The Palace Hall, Qaymariyya',
        architecturalLine:
          'Tall carved arches framed by bitter orange trees, evening tapers, and still stone galleries.',
      },
    ],
    services: [
      {
        id: 'launches',
        label: 'Launches',
        description:
          'Product launches, brand evenings and press gatherings, set in places with a story.',
        alt: 'Close-up of a courtyard limestone table dressed in woven ivory linen, ceramic plates, glassware, jasmine sprigs, and lit beeswax tapers',
      },
      {
        id: 'official',
        label: 'Official',
        description:
          'Receptions, dinners and ceremonies, hosted with calm precision.',
        alt: 'Artisan hands arranging fresh white jasmine, chamomile, and bitter orange branches into a pale stoneware vessel before sunlit stone arches',
      },
      {
        id: 'celebrations',
        label: 'Celebrations',
        description:
          'Courtyard celebrations and family gatherings, from first sketch to last candle.',
        alt: 'Quiet twilight courtyard corner in pale carved stone illuminated by a pierced antique brass lantern beside climbing jasmine and citrus leaves',
      },
    ],
    threeKindsEyebrow: 'WHAT WE HOST',
    seeOurWork: 'See our work',
    seeOurWorkAria: (title: string) => `See our work — View ${title} in Our Work`,
    heroScrollCueAria: 'Scroll to philosophy section',
    arrivalBandAlt:
      'Woman in a flowing ivory dress seen from behind stepping through a carved antique Damascene wooden door into a sunlit ablaq courtyard',
    arrivalBandLine: 'Through carved wood into golden stillness',
    threeKinds: [
      {
        category: 'Launches',
        title: 'Launches',
        description: 'Brands introduced in places with a story of their own.',
        alt: 'Poised hands adjusting a fold of raw ivory silk beside a clear glass perfume bottle on a stone ledge lit through wooden mashrabiya',
      },
      {
        category: 'Official',
        title: 'Official',
        description: 'Receptions for institutions, hosted with protocol and warmth.',
        alt: 'Guests in formal attire seen from behind walking quietly along a historic Damascene ablaq-arched colonnade in warm light',
      },
      {
        category: 'Celebrations',
        title: 'Celebrations',
        description:
          'Family celebrations in places that are already beautiful.',
        alt: 'Warm candle bokeh, two stemmed glasses nearly touching, and white jasmine resting on a pale limestone courtyard table',
      },
    ],
    eventsEyebrow: 'Events',
    eventsTitleBefore: 'Modern ',
    eventsTitleAccent: 'Gatherings',
    eventsSubtitle:
      'Moments of welcome, light, and shared company across contemporary Damascus spaces.',
    eventsCta: 'Explore All Events',
    eventsCtaAria: 'Explore All Events — Browse all gatherings in Our Work',
    eventCardAria: (title: string, venue: string) =>
      `${title} — Hosted at ${venue}. View in Our Work`,
  },
  ar: {
    metaTitle: 'الرئيسية | داماس',
    metaDescription:
      'بيوت دمشقية عريقة، نهيئها للإطلاقات، والاستقبالات الرسمية، والاحتفالات الخاصة.',
    heroAlt:
      'قاعة دمشقية مشمسة بجدران من الحجر الرملي الشاحب وقماش حرير عاجي يطفو بخفة فوق قاعدة حجرية أحادية',
    heroEyebrow: 'دمشق وما يليها',
    heroLineOneBefore: 'مناسباتكم، ',
    heroLineOneAccent: 'بضيافتنا',
    heroLineTwo: '',
    heroLineTwoAccent: '',
    heroSubtext:
      'إطلاقات، استقبالات رسمية واحتفالات، بضيافة تليق بها.',
    heroCta: 'استكشف الأماكن',
    heroCtaAria: 'استكشف الأماكن — عرض أماكن اللقاء الدمشقية',
    philosophyImageAlt:
      'قوس من حجر القلمون الشاحب يطل على طاولة حجرية مصقولة مع أغصان الياسمين الأبيض وثمر النارنج',
    philosophyEyebrow: 'الفلسفة',
    philosophyTitleBefore: 'حيث يستحيل السكون ',
    philosophyTitleAccent: 'احتفاءً',
    philosophyBody:
      'تستضيف داماس العلامات التجارية والمؤسسات والعائلات في أمكنة اختيرت لخصوصيتها، لتصوغ كل مناسبة حول روح المكان: الضوء، والحجر، والماء الساكن، وترحيب لا يعجل.',
    philosophyCta: 'استكشف البيوت',
    elementsEyebrow: 'عناصر الدار',
    elementsAriaLabel: 'عناصر الدار',
    elementTabAria: (label: string) => `${label} — عرض نبذة العنصر`,
    courtyardsEyebrow: 'الأمكنة',
    courtyardsTitleBefore: 'أمكنة ',
    courtyardsTitleAccent: 'مختارة',
    courtyardsCta: 'استكشف البيوت',
    courtyardsCtaAria: 'استكشف البيوت — تصفح جميع البيوت الدمشقية التاريخية',
    houseCardAria: (name: string, line: string) =>
      `${name} — ${line} عرض في صفحة الأماكن`,
    trackCardAria: (label: string, description: string) =>
      `${label} — ${description} استكشف ما نقدمه`,
    tracksCta: 'شاهد أعمالنا',
    tracksCtaAria: 'شاهد أعمالنا — تصفح اللقاءات المختارة',
    marqueeAriaLabel: 'تفاصيل معمارية وزهرية ومائدية من أفنية دمشق',
    quoteNumeral: '٠٤',
    quoteAlt:
      'قماش عاجي منسدل بجانب أزهار الياسمين البيضاء على حجر القلمون الدافئ والماء الساكن',
    quoteText: 'لكم المناسبة، وعلينا المكان والضوء والضيافة.',
    closingHeading: 'هل في خاطرك مكان أو أمسية؟',
    closingCta: 'خطّط لمناسبة',
    closingCtaAria: 'خطّط لمناسبة — فتح نموذج تخطيط المناسبة',
    elements: [
      {
        id: 'limestone',
        label: 'حجر القلمون',
        note: 'حجر القلمون الشاحب وقد احتفظ بدفء شمس العصر.',
      },
      {
        id: 'water',
        label: 'الماء الساكن',
        note: 'بركة حجر هادئة تعكس السماء والأقواس وضوء الشموع.',
      },
      {
        id: 'jasmine',
        label: 'الياسمين',
        note: 'أزهار الياسمين الدمشقي البيضاء تنفث عبيرها حين يبرد المساء.',
      },
      {
        id: 'orange-blossom',
        label: 'زهر النارنج',
        note: 'أوراق النارنج المر وبراعم الربيع تعبر الفناء على مهل.',
      },
      {
        id: 'chamomile',
        label: 'البابونج',
        note: 'أزهار ذهبية مجففة تحت الشمس، قطفت من التلال في مطلع الصيف.',
      },
    ],
    featuredHouses: [
      {
        id: 'beit-al-yasmin',
        name: 'البيت الدمشقي، دمشق القديمة',
        architecturalLine:
          'أواوين حجرية مقببة تطل على بحرة رخام وياسمين أبيض متسلق.',
      },
      {
        id: 'dar-al-naranj',
        name: 'قاعة القصر، القيمرية',
        architecturalLine:
          'أقواس عالية منحوتة تحفها أشجار النارنج، وشموع المساء، وأروقة الحجر الساكنة.',
      },
    ],
    services: [
      {
        id: 'launches',
        label: 'إطلاقات',
        description:
          'إطلاقات العلامات التجارية وأمسيات الصحافة في أمكنة تحفظ حكايتها.',
        alt: 'لقطة قريبة لمائدة حجرية في الفناء مفروشة بالكتان العاجي وأطباق الخزف وأغصان الياسمين وشموع العسل',
      },
      {
        id: 'official',
        label: 'استقبالات رسمية',
        description: 'استقبالات ومآدب ومراسم تقام برصانة وهدوء.',
        alt: 'يدان تنسقان أغصان الياسمين الأبيض والبابونج وأوراق النارنج في إناء حجري أمام أقواس الفناء المضاءة',
      },
      {
        id: 'celebrations',
        label: 'احتفالات خاصة',
        description:
          'احتفالات الفناء ولقاءات العائلة، من أول تخطيط حتى آخر شمعة.',
        alt: 'زاوية حجرية هادئة عند الغسق مضاءة بفانوس نحاسي مخرم بجانب عرائش الياسمين وأوراق النارنج',
      },
    ],
    threeKindsEyebrow: 'ما نستضيفه',
    seeOurWork: 'شاهد أعمالنا',
    seeOurWorkAria: (title: string) => `شاهد أعمالنا — تصفح ${title} في أعمالنا`,
    heroScrollCueAria: 'الانتقال إلى قسم الفلسفة',
    arrivalBandAlt:
      'مشهد خلفي لامرأة بثوب عاجي تخطو عبر باب خشبي دمشقي منقوش نحو فناء مشمس بأقواس الأبلق',
    arrivalBandLine: 'عبر الخشب المنقوش إلى سكون الأصيل',
    threeKinds: [
      {
        category: 'Launches',
        title: 'إطلاقات',
        description: 'علامات تُقدَّم في أمكنة تحمل حكايتها الخاصة.',
        alt: 'يدان ترتبان ثنية حرير عاجي بجانب قارورة عطر زجاجية على حافة حجرية يضيئها ضوء المشربية',
      },
      {
        category: 'Official',
        title: 'استقبالات رسمية',
        description: 'استقبالات للمؤسسات، تُقام ببروتوكول رصين ودفء صادق.',
        alt: 'ضيوف بملابس رسمية من الخلف يسيرون بهدوء عبر رواق دمشقي بأقواس الأبلق وضوء الأصيل',
      },
      {
        category: 'Celebrations',
        title: 'احتفالات خاصة',
        description: 'احتفالات عائلية في أمكنة تفيض بالجمال بطبيعتها.',
        alt: 'وهج شموع خافت وكأسان من البلور مع أزهار الياسمين الأبيض على مائدة حجرية في الفناء',
      },
    ],
    eventsEyebrow: 'المناسبات',
    eventsTitleBefore: 'لقاءات ',
    eventsTitleAccent: 'معاصرة',
    eventsSubtitle:
      'لحظات من الترحيب والضوء واللقاء الحي في أمكنة دمشق المعاصرة.',
    eventsCta: 'تصفح جميع المناسبات',
    eventsCtaAria: 'تصفح جميع المناسبات — عرض جميع الأعمال في أعمالنا',
    eventCardAria: (title: string, venue: string) =>
      `${title} — أُقيمت في ${venue}. عرض في أعمالنا`,
  },
};

export const VENUES_COPY: Record<
  Language,
  {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter?: string;
    subtitle: string;
    description: string;
    footnote: string;
    requestVenueCta: string;
    requestVenueAria: (name: string, capacity: string) => string;
    closingNumeral: string;
    closingEyebrow: string;
    closingHeadingBefore: string;
    closingHeadingAccent: string;
    closingCta: string;
    closingCtaAria: string;
    capacityFilterLabel: string;
    capacityFilterAria: (label: string) => string;
    capacityFilters: Record<VenueCapacityFilter, string>;
    venues: Record<
      Exclude<PreferredVenueOption, 'Not sure yet'>,
      { name: string; atmosphere: string; capacity: string; alt: string }
    >;
  }
> = {
  en: {
    metaTitle: 'Venues | Dāmas',
    metaDescription:
      'The place sets the mood. Choose a historic Damascus palace, caravanserai, courtyard house, terrace, garden, or gallery atmosphere for your gathering.',
    eyebrow: 'Places & Atmosphere',
    titleBefore: 'Places ',
    titleAccent: 'to',
    titleAfter: ' Gather',
    subtitle: 'Courtyards, halls, rooftops and gardens.',
    description:
      'The place sets the mood. Choose an atmosphere, and we build the evening around it.',
    footnote: 'Venue names are illustrative concepts for this study.',
    requestVenueCta: 'Request this venue',
    requestVenueAria: (name: string, capacity: string) =>
      `Request this venue: ${name} (${capacity})`,
    closingNumeral: '01',
    closingEyebrow: 'Curated Sourcing',
    closingHeadingBefore: 'Looking for a place with a ',
    closingHeadingAccent: 'particular character',
    closingCta: 'Plan a Gathering',
    closingCtaAria: 'Plan a Gathering — Discuss a venue pairing with Dāmas',
    capacityFilterLabel: 'Filter venues by guest capacity',
    capacityFilterAria: (label: string) => `Filter venues: ${label}`,
    capacityFilters: {
      all: 'All',
      '80': 'Up to 80',
      '150': 'Up to 150',
      '300': 'Up to 300',
    },
    venues: {
      'The Palace Hall': {
        name: 'The Palace Hall',
        atmosphere: 'Grand, formal, stone arches',
        capacity: 'Up to 60 guests',
        alt: 'Grand historic Damascene palace hall with tall pointed ablaq arches, carved mashrabiya windows casting warm shadows, and a candlelit ivory linen banquet table with white jasmine and pale damask roses',
      },
      'The Glass Atrium': {
        name: 'The Glass Atrium',
        atmosphere: 'Floor-to-ceiling glass and city light',
        capacity: 'Up to 300 guests',
        alt: 'Sunlit limestone and tall glass architectural hall dressed with ivory round linen tables, white floral centerpieces, and dusk city skyline views',
      },
      'The Damascene House': {
        name: 'The Damascene House',
        atmosphere: 'Intimate, fountain and jasmine',
        capacity: 'Up to 80 guests',
        alt: 'Airy sunlit Old Damascus courtyard house bathed in warm cream daylight with sheer ivory silk drapes between pointed ablaq arches, a shimmering octagonal marble fountain, climbing jasmine, pale blush damask roses, and a linen dinner table',
      },
      'The Rooftop Terrace': {
        name: 'The Rooftop Terrace',
        atmosphere: 'City and mountain views',
        capacity: 'Up to 120 guests',
        alt: 'Sleek contemporary Damascus rooftop terrace with frameless glass railings, pale limestone flooring, low-profile wooden seating, slender brass tapers, ivory linen, white jasmine, and panoramic dusk views of Mount Qasioun and city lights',
      },
      'The Orchard Garden': {
        name: 'The Orchard Garden',
        atmosphere: 'Olive and citrus trees, lantern light',
        capacity: 'Up to 150 guests',
        alt: 'Candlelit long ivory linen dinner table beneath olive trees and a stone orchard pavilion draped in woven cloth, jasmine garlands, and glowing brass lanterns at dusk',
      },
      'The Stone Gallery': {
        name: 'The Stone Gallery',
        atmosphere: 'Quiet, art and conversation',
        capacity: 'Up to 100 guests',
        alt: 'Sun-drenched modern-classic Damascene architectural gallery with tall minimalist steel-and-glass windows, smooth pale sandstone walls, and a monolithic stone plinth displaying a single glass perfume bottle and raw ivory silk',
      },
    },
  },
  ar: {
    metaTitle: 'البيوت | داماس',
    metaDescription:
      'المكان يرسم المزاج. اختر من قصور دمشق التاريخية أو خاناتها أو بيوتها الدمشقية أو شرفاتها لإقامة أمسيتك.',
    eyebrow: 'الأمكنة والأجواء',
    titleBefore: 'أمكنة ',
    titleAccent: 'للقاء',
    titleAfter: '',
    subtitle: 'أفنية، وقاعات، وشرفات، وبساتين.',
    description:
      'المكان هو الذي يضع إيقاع الأمسية؛ اختر الأجواء التي تلائمك، ونحن نصوغ اللقاء حولها.',
    footnote: 'أسماء البيوت نماذج تصورية لهذه الدراسة.',
    requestVenueCta: 'اطلب هذا البيت',
    requestVenueAria: (name: string, capacity: string) =>
      `اطلب هذا البيت: ${name} (${capacity})`,
    closingNumeral: '٠١',
    closingEyebrow: 'اختيار البيوت',
    closingHeadingBefore: 'هل تبحث عن مكان يحمل ',
    closingHeadingAccent: 'طابعاً خاصاً',
    closingCta: 'خطّط لمناسبة',
    closingCtaAria: 'خطّط لمناسبة — ناقش اختيار المكان مع داماس',
    capacityFilterLabel: 'تصفية البيوت حسب السعة التقديرية',
    capacityFilterAria: (label: string) => `تصفية البيوت: ${label}`,
    capacityFilters: {
      all: 'الكل',
      '80': 'حتى ٨٠',
      '150': 'حتى ١٥٠',
      '300': 'حتى ٣٠٠',
    },
    venues: {
      'The Palace Hall': {
        name: 'قاعة القصر',
        atmosphere: 'هيبة رسمية، أقواس حجرية شاهقة',
        capacity: 'حتى ٦٠ ضيفاً',
        alt: 'قاعة قصر دمشقي بأقواس الأبلق العالية ونوافذ المشربية ومائدة كتان عاجي مضاءة بالشموع مع الياسمين والورد الدمشقي',
      },
      'The Glass Atrium': {
        name: 'البهو الزجاجي',
        atmosphere: 'زجاج ممتد من الأرض حتى السقف وضوء المدينة',
        capacity: 'حتى ٣٠٠ ضيف',
        alt: 'قاعة معمارية مشمسة من الحجر الكلسي والزجاج العالي مجهزة بموائد كتان عاجية مستديرة وأزهار بيضاء تطل على أفق المدينة عند الغسق',
      },
      'The Damascene House': {
        name: 'البيت الدمشقي',
        atmosphere: 'دفء حميم، بحرة وياسمين',
        capacity: 'حتى ٨٠ ضيفاً',
        alt: 'بيت دمشقي قديم يغمره ضوء النهار الكريمي الدافئ مع ستائر حرير عاجية بين أقواس الأبلق وبحرة مثمنة تتلألأ تحت الشمس وياسمين وورد دمشقي',
      },
      'The Rooftop Terrace': {
        name: 'شرفة السطح',
        atmosphere: 'إطلالة على المدينة والجبل',
        capacity: 'حتى ١٢٠ ضيفاً',
        alt: 'شرفة دمشقية معاصرة بحواجز زجاجية شفافة وأرضيات من الحجر الشاحب ومقاعد خشبية أنيقة وإطلالة بانورامية على جبل قاسيون وأضواء دمشق عند الغسق',
      },
      'The Orchard Garden': {
        name: 'بستان الغوطة',
        atmosphere: 'أشجار زيتون ونارنج على ضوء الفوانيس',
        capacity: 'حتى ١٥٠ ضيفاً',
        alt: 'مائدة عشاء كتانية مضاءة بالشموع تحت أشجار الزيتون وجناح حجري مزين بعرائش الياسمين والفوانيس النحاسية عند الغسق',
      },
      'The Stone Gallery': {
        name: 'الرواق الحجري',
        atmosphere: 'هدوء للفن والحوار',
        capacity: 'حتى ١٠٠ ضيف',
        alt: 'رواق معماري دمشقي معاصر غارق في ضوء الشمس مع نوافذ طويلة من الحديد والزجاج وجدران رملية ناعمة وقاعدة حجرية تعرض قارورة عطر وحريراً خاماً',
      },
    },
  },
};

export interface LocalizedStoryCopy {
  title: string;
  categoryLabel: string;
  location: string;
  season: string;
  format: string;
  leadAlt: string;
  editorialIntro: string;
  summary: string;
  floralNotes: string;
  atmosphereNotes: string;
  galleryAlts: string[];
  galleryCaptions: string[];
  paletteNames: string[];
}

export const PORTFOLIO_COPY: Record<
  Language,
  {
    metaTitle: string;
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    subtitle: string;
    description: string;
    footnote: string;
    closeStory: string;
    closeStoryAria: (title: string) => string;
    galleryThumbAria: (index: number, total: number, alt: string) => string;
    floralLabel: string;
    atmosphereLabel: string;
    paletteLabel: string;
    startBrief: string;
    startBriefWithTitleAria: (title: string) => string;
    planSimilar: string;
    planSimilarAria: (title: string) => string;
    categoriesLabel: string;
    categoryTabAria: (categoryLabel: string) => string;
    storyCardAria: (title: string, category: string, location: string) => string;
    closingNumeral: string;
    closingEyebrow: string;
    closingHeading: string;
    closingCta: string;
    closingCtaAria: string;
    categories: Record<PortfolioCategory, string>;
    rowCategoryLabels: Record<Exclude<PortfolioCategory, 'All'>, string>;
    stories: Record<string, LocalizedStoryCopy>;
  }
> = {
  en: {
    metaTitle: 'Our Work | Dāmas',
    eyebrow: 'Our Work',
    titleBefore: 'Selected ',
    titleAccent: 'Work',
    subtitle: 'Launches, receptions and celebrations we have hosted.',
    description:
      'Illustrative concepts across historic Damascus venues: launches, official receptions, and celebrations.',
    footnote: 'Editorial concept study. Projects shown are illustrative.',
    closeStory: 'Close Story',
    closeStoryAria: (title: string) => `Close Story: ${title}`,
    galleryThumbAria: (index: number, total: number, alt: string) =>
      `Photo ${index} of ${total}: ${alt}`,
    floralLabel: 'Floral Selection',
    atmosphereLabel: 'Atmosphere',
    paletteLabel: 'Tactile Palette',
    startBrief: 'Plan a Gathering',
    startBriefWithTitleAria: (title: string) =>
      `Plan a Gathering — Inquire about ${title}`,
    planSimilar: 'Plan something similar',
    planSimilarAria: (title: string) =>
      `Plan something similar — Open brief for ${title}`,
    categoriesLabel: 'Work Categories',
    categoryTabAria: (categoryLabel: string) =>
      `${categoryLabel} — Filter gatherings by ${categoryLabel}`,
    storyCardAria: (title: string, category: string, location: string) =>
      `${title} — ${category}, ${location}. View story`,
    closingNumeral: '01',
    closingEyebrow: 'Commission a Gathering',
    closingHeading: 'Have an occasion in mind?',
    closingCta: 'Plan a Gathering',
    closingCtaAria: 'Plan a Gathering — Open gathering inquiry form',
    categories: {
      All: 'All',
      Launches: 'Launches',
      Official: 'Official',
      Celebrations: 'Celebrations',
    },
    rowCategoryLabels: {
      Launches: 'Launch',
      Official: 'Official',
      Celebrations: 'Celebration',
    },
    stories: {},
  },
  ar: {
    metaTitle: 'أعمالنا | داماس',
    eyebrow: 'أعمالنا',
    titleBefore: 'أعمال ',
    titleAccent: 'مختارة',
    subtitle: 'إطلاقات، استقبالات واحتفالات استضفناها.',
    description:
      'تصورات إبداعية في بيوت دمشق التاريخية: إطلاقات علامات، واستقبالات رسمية، واحتفالات خاصة.',
    footnote: 'دراسة تحريرية؛ المشاريع المعروضة أمثلة تصورية.',
    closeStory: 'إغلاق القصة',
    closeStoryAria: (title: string) => `إغلاق القصة: ${title}`,
    galleryThumbAria: (index: number, total: number, alt: string) =>
      `صورة ${toArabicNumerals(index)} من ${toArabicNumerals(total)}: ${alt}`,
    floralLabel: 'الاختيارات النباتية',
    atmosphereLabel: 'الأجواء والمزاج',
    paletteLabel: 'لوحة المواد والألوان',
    startBrief: 'خطّط لمناسبة',
    startBriefWithTitleAria: (title: string) =>
      `خطّط لمناسبة — استفسر عن ${title}`,
    planSimilar: 'خطّط لمناسبة مشابهة',
    planSimilarAria: (title: string) =>
      `خطّط لمناسبة مشابهة — فتح نموذج لـ ${title}`,
    categoriesLabel: 'تصنيفات الأعمال',
    categoryTabAria: (categoryLabel: string) =>
      `${categoryLabel} — تصفية الأعمال حسب ${categoryLabel}`,
    storyCardAria: (title: string, category: string, location: string) =>
      `${title} — ${category}، ${location}. عرض القصة`,
    closingNumeral: '٠١',
    closingEyebrow: 'تخطيط الأمسية',
    closingHeading: 'هل في خاطرك مناسبة؟',
    closingCta: 'خطّط لمناسبة',
    closingCtaAria: 'خطّط لمناسبة — فتح نموذج تخطيط المناسبة',
    categories: {
      All: 'الكل',
      Launches: 'إطلاقات',
      Official: 'استقبالات رسمية',
      Celebrations: 'احتفالات خاصة',
    },
    rowCategoryLabels: {
      Launches: 'إطلاق',
      Official: 'رسمي',
      Celebrations: 'احتفال',
    },
    stories: {
      'launch-caravanserai-showcase': {
        title: 'عرض عطور ومنسوجات',
        categoryLabel: 'إطلاقات',
        location: 'رواق معماري دمشقي',
        season: 'الربيع',
        format: 'إطلاق علامة تجارية',
        leadAlt:
          'امرأة بوشاح عاجي متدفق تسير في ضوء الشمس الدافئ نحو مدخل حجري مقوس في دار دمشقية',
        editorialIntro:
          'عرض تقديمي لمنتج وعشاء صحفي متمهل داخل رواق معماري دمشقي يغمره ضوء الشمس.',
        summary: 'عرض هادئ للعطور والمنسوجات أمام جمهور مدعو.',
        floralNotes:
          'سيقان معمارية من الياسمين الأبيض، وأوراق النارنج الأخضر، وباقات بابونج رصينة.',
        atmosphereNotes:
          'معاينة نهارية للمنتج تتحول بانسياب هادئ إلى عشاء صحفي جالس في الفناء المجاور.',
        galleryAlts: [
          'امرأة بوشاح عاجي متدفق تتجه نحو بوابة حجرية مقوسة تحت شمس دمشق',
          'ستائر قماشية عاجية بجانب حوض ماء حجري ساكن وأزهار بيضاء',
          'سطوح مصقولة من حجر القلمون الشاحب في ضوء العصر الدافئ',
        ],
        galleryCaptions: [
          'قاعدة حجرية منحوتة وحرير خام يؤطران عرض العطور في سكون معماري مضاء بالشمس.',
          'حوض ماء عاكس يضع عتبة هادئة بين أروقة العرض وضيافة المساء.',
          'ركائز حجرية خاصة تحاكي الجدران الرملية والعمارة المحيطة.',
        ],
        paletteNames: ['عاج الطباشير', 'رمل الحجر', 'نحاس عتيق', 'حبر الجوز'],
      },
      'launch-terrace-collection': {
        title: 'إطلاق علامة على الشرفة',
        categoryLabel: 'إطلاقات',
        location: 'شرفة حجرية معاصرة',
        season: 'الخريف',
        format: 'أمسية صحافة وعملاء',
        leadAlt:
          'شرفة دمشقية معاصرة من الحجر الشاحب عند الساعة الذهبية مطلة على قباب دمشق وجبل قاسيون، تتوسطها ركائز حجرية منسدلة بالحرير العاجي وقوارير زجاجية عنبرية وياسمين أبيض وشموع عسل',
        editorialIntro:
          'أمسية علامة حميمية وعشاء لمقتنين على شرفة دمشقية معاصرة مطلة على قاسيون عند الغسق.',
        summary: 'عرض علامة فوق المدينة، يصوغه الضوء.',
        floralNotes:
          'أغصان ياسمين أبيض وبابونج وأغصان زيتون في أوان فخارية.',
        atmosphereNotes:
          'موسيقى حية متوازنة، ومشروبات ترحيب موسمية، وإطلالات صافية على جبل قاسيون وأفق الغسق.',
        galleryAlts: [
          'شرفة حجرية عند الساعة الذهبية مطلة على دمشق وجبل قاسيون مع ركائز حجرية والحرير العاجي والياسمين الأبيض',
          'مائدة حجرية طويلة مفروشة بالكتان المنسوج وشموع العسل تطل على التلال عند الغروب',
          'أغصان ياسمين أبيض مقطوفة حديثاً على حجر القلمون الشاحب',
        ],
        galleryCaptions: [
          'عشاء غروب على شرفة معاصرة من الحجر الشاحب تطل على جبل قاسيون وأضواء دمشق.',
          'انتقال المساء على ضوء الشموع الطويلة والكتان المنسوج مع حلول الشفق.',
          'كتيبات عرض مطبوعة ترافقها أغصان ياسمين مقطوفة حديثاً على حافة الحجر.',
        ],
        paletteNames: ['عاج الكتان', 'حبر الجوز', 'رمل الشرفة', 'نحاس عتيق'],
      },
      'official-palace-hall-dinner': {
        title: 'استقبال في قاعة القصر',
        categoryLabel: 'استقبالات رسمية',
        location: 'قاعة استقبال قصر قديم',
        season: 'الخريف',
        format: 'عشاء رسمي',
        leadAlt:
          'مائدة مأدبة رسمية طويلة مفروشة بالكتان العاجي مع الياسمين والورد الدمشقي وشموع العسل تحت أقواس الأبلق ونوافذ المشربية',
        editorialIntro:
          'استقبال مؤسسي رسمي وعشاء جالس صيغ بتناسب هادئ وحجر شاحب.',
        summary: 'استقبال رسمي يُقام ببروتوكول رصين ودفء صادق.',
        floralNotes:
          'أزهار شقائق النعمان البيضاء المنخفضة، وأغصان زهر النارنج، وأوراق الزيتون.',
        atmosphereNotes:
          'ترتيب وصول موافق للبروتوكول، وصوت نقي للكلمات الترحيبية، وضيافة شامية أصيلة.',
        galleryAlts: [
          'مائدة عشاء رسمية طويلة مضاءة بالشموع تحت أقواس الأبلق ونوافذ المشربية الخشبية المنحوتة',
          'سطوح حجر القلمون المصقولة في ضوء العصر الدافئ',
          'شموع عسل متوهجة داخل أوان زجاجية شفافة',
        ],
        galleryCaptions: [
          'مائدة عشاء واحدة ممتدة معدة للوفود والمضيفين المؤسسيين.',
          'حجر القلمون الشاحب يؤطر بطاقات الجلوس المطبوعة والتنسيقات الزهرية الرصينة.',
          'ضوء شموع مدروس وخدمة هادئة غير متكلفة طوال الأمسية الرسمية.',
        ],
        paletteNames: ['عاج الكلس', 'رمل دافئ', 'حبر الجوز', 'نحاس عتيق'],
      },
      'official-courtyard-symposium': {
        title: 'حفل عشاء مؤسسي',
        categoryLabel: 'استقبالات رسمية',
        location: 'الفناء المقبب المركزي',
        season: 'الربيع',
        format: 'مراسم مؤسسية',
        leadAlt:
          'مائدة عشاء طويلة مفروشة بالكتان العاجي ومضاءة بالشموع بجانب بحرة مثمنة تحت أقواس الأبلق وأشجار النارنج عند الغسق',
        editorialIntro:
          'استقبال مؤسسي وعشاء مراسم تحت سماء مفتوحة وأروقة حجرية.',
        summary: 'مناسبة مؤسسية صيغت على قياس المكان وروحه.',
        floralNotes:
          'زهر النارنج العطري، وعرائش الياسمين الأبيض، وأغصان الزيتون.',
        atmosphereNotes:
          'تجهيزات تقنية مهندسة ومخفية داخل نسب الحجر التاريخي، تحفظ سكون الفناء.',
        galleryAlts: [
          'مائدة مأدبة طويلة مضاءة بالشموع تحت أروقة الأبلق الحجرية وأشجار النارنج',
          'أقواس حجرية منحوتة وبحرة ترحيب مع ستائر عاجية شفافة وياسمين أبيض',
          'شموع عسل متوهجة في أوان زجاجية على الحجر الشاحب',
        ],
        galleryCaptions: [
          'موائد طويلة تحت الأروقة المقوسة مهيأة لاستقبال الشركاء والضيوف.',
          'بهو استقبال تحت الأقواس للترحيب والقهوة الهيلية ومشروبات الحمضيات.',
          'إضاءة مسائية خافتة تمتد عبر الأروقة وموائد العشاء.',
        ],
        paletteNames: ['عاج الفناء', 'رمل القلمون', 'حبر عميق', 'برونز دافئ'],
      },
      'celebration-courtyard-house': {
        title: 'احتفال عائلي',
        categoryLabel: 'احتفالات خاصة',
        location: 'دار دمشقية قديمة',
        season: 'الربيع',
        format: 'احتفال فناء',
        leadAlt:
          'فناء دار دمشقية عريقة مضاء بضوء النهار ومهيأ لاحتفال عائلي حول بحرة رخامية مثمنة تطفو فيها أزهار الياسمين ومائدتي احتفال بالكتان العاجي وفوانيس نحاسية وأشجار النارنج',
        editorialIntro:
          'احتفال عائلي حميمي في دار دمشقية تحوطها جدران الياسمين وأشجار النارنج والماء الساكن.',
        summary: 'احتفال عائلي حميمي حول بحرة الماء.',
        floralNotes:
          'ياسمين أبيض متسلق، وبابونج، وزهر نارنج، وورود حديقة عاجية.',
        atmosphereNotes:
          'احتفاء متمهل في الفناء يتدرج من قهوة العصر حتى العشاء تحت وهج الفوانيس الدافئ.',
        galleryAlts: [
          'دار دمشقية قديمة مهيأة لاحتفال ربيعي حول بحرة رخامية مثمنة بالياسمين الأبيض ومائدة كتان عاجية',
          'مائدة مسائية في الفناء مفروشة بالكتان العاجي وأطباق الخزف وأغصان الياسمين وشموع العسل',
          'غصن زهر نارنج طازج على الحجر الشاحب',
        ],
        galleryCaptions: [
          'ترحيب دافئ ومائدة مشتركة حول بحرة هادئة وياسمين متسلق.',
          'تنسيق المائدة بالكتان المنسوج والخزف والشموع الطويلة عند هبوط المساء.',
          'زهر نارنج وياسمين مقطوفان حديثاً للموائد وتذكارات العائلة.',
        ],
        paletteNames: ['عاج الياسمين', 'رمل القلمون', 'حبر الجوز', 'نحاس عتيق'],
      },
      'celebration-orchard-evening': {
        title: 'احتفال في جناح البستان',
        categoryLabel: 'احتفالات خاصة',
        location: 'حديقة بستان ظليلة',
        season: 'الخريف',
        format: 'احتفال عائلة',
        leadAlt:
          'احتفال عند غسق الخريف تحت أشجار الزيتون مع فوانيس نحاسية مخرمة وقوس جناح حجري بالكتان العاجي ومائدة طويلة مفروشة بالكتان المنسوج وأطباق الخزف وإبريق ماء فخاري والرمان وعرائش الياسمين وشموع العسل',
        editorialIntro:
          'احتفال أجيال عائلي وسط أشجار الفاكهة الظليلة ونسيم المساء.',
        summary: 'احتفال تحت أشجار الزيتون وضوء خافت.',
        floralNotes:
          'عرائش ياسمين أبيض، وأزهار بابونج، وزهر نارنج، وأغصان زيتون.',
        atmosphereNotes:
          'مائدة شامية سخية، وفرقة موسيقية حية، وضوء فوانيس على ممرات البستان.',
        galleryAlts: [
          'مائدة مسائية في البستان مفروشة بالكتان العاجي مع أوانٍ فخارية وإبريق ماء ورمان وعرائش الياسمين وفوانيس نحاسية معلقة بأغصان الزيتون',
          'يدان تنسقان أغصان الياسمين الأبيض والبابونج وأوراق النارنج في إناء حجري',
          'أزهار بابونج طازجة تستريح على حجر القلمون الدافئ',
        ],
        galleryCaptions: [
          'جناح حجري مفتوح في البستان تحت عرائش الياسمين المتدلية والفوانيس النحاسية.',
          'أغصان الياسمين والبابونج المقطوفة حديثاً قبل حلول المساء.',
          'عناقيد بابونج صغيرة موضوعة بجانب مناديل الكتان وحلويات يدوية.',
        ],
        paletteNames: ['عاج الزهر', 'رمل دافئ', 'برونز دافئ', 'حبر الأرز'],
      },
      'launch-design-salon': {
        title: 'صالون التصميم والحِرف',
        categoryLabel: 'إطلاقات',
        location: 'رواق حجري رملي معاصر',
        season: 'الخريف',
        format: 'استقبال رواق معاصر',
        leadAlt:
          'ضيوف بأزياء الكتان الحيادي يتبادلون الحديث في استقبال مشمس داخل رواق دمشقي معاصر من الحجر الرملي والزجاج بجانب ركائز خزفية وصينية نحاسية بمشروبات الحمضيات المنعشة',
        editorialIntro:
          'صالون نهاري معاصر يجمع المصممين والمقتنين والصحافة في حوار هادئ يغمره ضوء النهار.',
        summary: 'صالون مشمس للحِرف والضيافة والحوار الحي.',
        floralNotes:
          'أغصان زيتون نحتية وسيقان ياسمين أبيض منسقة ببساطة في أوانٍ خزفية مطفأة.',
        atmosphereNotes:
          'استقبال نهاري واقف بإيقاع مريح للتعارف وتناول المشروبات المنعشة مع خلفية موسيقية هادئة.',
        galleryAlts: [
          'ضيوف يتبادلون الحديث داخل استقبال رواق دمشقي معاصر مشمس بجانب قطع خزفية ومشروبات حمضيات باردة',
          'رواق حجر دمشقي حديث بنوافذ حديدية طويلة وقاعدة حجرية مصقولة',
          'مائدة حجرية مشمسة بالحلويات الشامية وفناجين القهوة الخزفية على صينية نحاسية ومياه الحمضيات',
        ],
        galleryCaptions: [
          'مقتنون ومعماريون ومحررون يجتمعون في حوار مشمس بجانب الأعمال الخزفية المنحوتة.',
          'هندسة الرواق الهادئة تعود إلى بساطة الحجر الرملي الشاحب والضوء الطبيعي.',
          'قهوة هيلية ومشروبات حمضيات مبردة تُقدَّم بهدوء طوال فترة الظهيرة.',
        ],
        paletteNames: ['عاج الرواق', 'كريم الحجر الرملي', 'نحاس عتيق', 'حبر الجوز'],
      },
      'celebration-rooftop-supper': {
        title: 'عشاء شرفة في مناسبة خاصة',
        categoryLabel: 'احتفالات خاصة',
        location: 'شرفة حجرية حديثة في المدينة',
        season: 'الربيع',
        format: 'عشاء خاص لمناسبة',
        leadAlt:
          'عشاء حيوي عند الغسق على شرفة حجرية حديثة مطلة على أضواء دمشق، حيث يتحاور الضيوف حول مائدة بلوط مفروشة بالكتان مع شموع العسل وأطباق مقبلات خزفية وأكواب ماء بالنعناع والحمضيات',
        editorialIntro:
          'عشاء معاصر حميمي على الشرفة يحتفي بمناسبة خاصة تحت سماء المدينة المفتوحة.',
        summary: 'مائدة نابضة بالحياة على الشرفة مطلة على أفق الغسق.',
        floralNotes:
          'أوعية منخفضة من البابونج الأبيض وأغصان النعناع الطازج والياسمين الأبيض المقطوف.',
        atmosphereNotes:
          'مائدة شامية معاصرة تشاركية ترافقها مياه نباتية مبردة ونسيم المساء فوق السطوح.',
        galleryAlts: [
          'ضيوف يتشاركون العشاء عند الغسق على شرفة حجرية معاصرة مع أطباق خزفية وأكواب ماء بالحمضيات وشموع دافئة',
          'شرفة معاصرة بأرضيات حجرية شاحبة وزجاج شفاف وشموع نحاسية رفيعة تطل على جبل قاسيون',
          'تفصيل قريب لمائدة من الكتان العاجي المنسوج مع خزف وأغصان ياسمين وشموع العسل',
        ],
        galleryCaptions: [
          'أصدقاء وزملاء يتشاركون المائدة الموسمية والحديث الدافئ فوق أضواء المساء.',
          'الشرفة الحجرية المفتوحة مهيأة قبل وصول الضيوف بإطلالة صافية على جبل قاسيون.',
          'كتان عاجي منسوج وأطباق تشاركية خزفية وشموع عسل في أوانٍ زجاجية شفافة.',
        ],
        paletteNames: ['عاج الطباشير', 'رمل دافئ', 'نحاس عتيق', 'حبر الإسبريسو'],
      },
      'official-atrium-forum': {
        title: 'ملتقى ثقافي معاصر',
        categoryLabel: 'استقبالات رسمية',
        location: 'بهو حديث من الزجاج والحجر',
        season: 'الخريف',
        format: 'ملتقى مسائي ثقافي',
        leadAlt:
          'ضيوف بأزياء أنيقة يتحاورون بعفوية داخل بهو استقبال معاصر من الزجاج والحجر الكلسي في إضاءة الغسق الدافئة مع خدمة قهوة خزفية وموائد ضيافة كتانية',
        editorialIntro:
          'لقاء ثقافي مسائي يُقام بين الأعمدة الحجرية الطويلة والواجهات الزجاجية عند الغسق.',
        summary: 'حوار مدني معاصر يؤطره الزجاج والحجر وضوء المساء.',
        floralNotes:
          'سيقان ياسمين أبيض وأوراق نارنج خضراء في أوانٍ معمارية صافية.',
        atmosphereNotes:
          'انتقال سلس من الجلسة الحوارية المسائية إلى القهوة والحلويات والتعارف بين الضيوف.',
        galleryAlts: [
          'ضيوف يتبادلون الحديث في استقبال بهو ثقافي طويل من الحجر الكلسي والزجاج عند المساء',
          'قاعة معمارية مشمسة من الحجر الكلسي والزجاج العالي مجهزة بموائد كتان عاجية مستديرة',
          'شموع عسل النحل متوهجة داخل أوانٍ زجاجية شفافة',
        ],
        galleryCaptions: [
          'شركاء مؤسسيون وكتّاب وضيوف يلتقون في حوار مسائي غير متكلف.',
          'البهو الزجاجي قبل فتح الأبواب مهيأً للكلمات الجالسة وضيافة المساء.',
          'إضاءة معمارية دافئة تتوازن مع ضوء الشموع المنخفض على موائد الاستقبال.',
        ],
        paletteNames: ['عاج البهو', 'رمل الحجر', 'حبر عميق', 'برونز دافئ'],
      },
      'celebration-garden-soiree': {
        title: 'سهرة مسائية في الحديقة',
        categoryLabel: 'احتفالات خاصة',
        location: 'حديقة زيتون مسورة معاصرة',
        season: 'الربيع',
        format: 'لقاء مسائي في الحديقة',
        leadAlt:
          'ضيوف يرتدون الكتان الكريمي يتحاورون بهدوء عند الغسق في مجلس حديقة معاصر بين أشجار الزيتون والجدران الحجرية حول طاولة ترافرتين مع خدمة شاي نحاسية وأكواب ماء صافية وفوانيس حجرية متوهجة',
        editorialIntro:
          'سهرة حديقة مريحة عند الغسق حيث أطال الأصدقاء البقاء من توهج الفوانيس حتى ساعات الليل.',
        summary: 'رفقة مسائية متمهلة في حديقة من الحجر والزيتون.',
        floralNotes:
          'أغصان حمضيات عطرة وياسمين أبيض متسلق وبابونج بري.',
        atmosphereNotes:
          'جلسات منخفضة مريحة حول طاولات الترافرتين مع الشاي بالنعناع والقهوة الهيلية وعزف عود هادئ.',
        galleryAlts: [
          'سهرة حديقة معاصرة عند الغسق تحت أشجار الزيتون مع ضيوف جالسين حول طاولة ترافرتين مع خدمة الشاي النحاسية والفوانيس الحجرية',
          'مائدة بستان مسائية تحت أشجار الزيتون مع فوانيس نحاسية مخرمة وكتان منسوج',
          'غصن زهر نارنج طازج على الحجر الشاحب',
        ],
        galleryCaptions: [
          'شاي المساء وحديث غير متعجل تحت أغصان الزيتون وتوهج الفوانيس.',
          'مائدة البستان الطويلة التي سبقت السهرة تحت ستائر الكتان المنسوج.',
          'زهر نارنج ونعناع طازج يرافقان الشاي الساخن والقهوة الهيلية.',
        ],
        paletteNames: ['عاج الياسمين', 'رمل الترافرتين', 'نحاس عتيق', 'حبر الجوز'],
      },
    },
  },
};

export const SERVICES_COPY: Record<
  Language,
  {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    subtitle: string;
    description: string;
    startBrief: string;
    startBriefPillarAria: (pillarTitle: string) => string;
    processBefore: string;
    processAccent: string;
    alsoAvailableLabel: string;
    pillars: Record<
      string,
      {
        title: string;
        timeline: string;
        summary: string;
        deliverables: string[];
        alt: string;
      }
    >;
    steps: { number: string; title: string; description: string }[];
    alsoAvailable: string[];
    floralMood: {
      eyebrow: string;
      ariaLabel: string;
      options: {
        id: 'desert-rose' | 'olive-limestone' | 'cypress-dusk';
        label: string;
        note: string;
      }[];
    };
  }
> = {
  en: {
    metaTitle: 'What We Do | Dāmas',
    metaDescription:
      'Every gathering has three parts: design, production and hospitality. Historic Damascus venue sourcing, permits coordination, technical staging, and warm welcome.',
    eyebrow: 'What We Do',
    titleBefore: 'Design & ',
    titleAccent: 'Celebration',
    subtitle: 'From first sketch to the last guest.',
    description:
      'Every gathering has three parts: design, production and hospitality.',
    startBrief: 'Plan a Gathering',
    startBriefPillarAria: (pillarTitle: string) =>
      `Plan a Gathering — Inquire about ${pillarTitle}`,
    processBefore: 'How a brief becomes an ',
    processAccent: 'occasion',
    alsoAvailableLabel: 'Also available',
    pillars: {},
    steps: [],
    alsoAvailable: [],
    floralMood: {
      eyebrow: 'Floral Mood',
      ariaLabel: 'Floral Mood palette selector',
      options: [
        {
          id: 'desert-rose',
          label: 'Desert Rose',
          note: 'Blush damask rose, dried pomegranate, and warm travertine.',
        },
        {
          id: 'olive-limestone',
          label: 'Olive & Limestone',
          note: 'Silver olive boughs, chamomile, and honed Qalamoun limestone.',
        },
        {
          id: 'cypress-dusk',
          label: 'Cypress Dusk',
          note: 'Evening cypress, climbing white jasmine, and beeswax candlelight.',
        },
      ],
    },
  },
  ar: {
    metaTitle: 'ما نقدمه | داماس',
    metaDescription:
      'لكل مناسبة ثلاثة أركان: التصميم، والتنفيذ، والضيافة. اختيار البيوت الدمشقية، وتنسيق التصاريح، والإعداد التقني، والترحيب الشامي.',
    eyebrow: 'ما نقدمه',
    titleBefore: 'التصميم و',
    titleAccent: 'الاحتفاء',
    subtitle: 'من أول تخطيط حتى آخر ضيف.',
    description: 'لكل لقاء ثلاثة أركان: التصميم، والتنفيذ، والضيافة.',
    startBrief: 'خطّط لمناسبة',
    startBriefPillarAria: (pillarTitle: string) =>
      `خطّط لمناسبة — استفسر عن ${pillarTitle}`,
    processBefore: 'كيف يتحول الطلب إلى ',
    processAccent: 'مناسبة',
    alsoAvailableLabel: 'متاح أيضاً',
    pillars: {
      design: {
        title: 'التصميم',
        timeline: 'قبل ٨ إلى ١٦ شهراً',
        summary:
          'التصور، واختيار المكان، والتوجيه النباتي والمكاني، والتنسيق، والمطبوعات.',
        alt: 'مائدة عشاء طويلة مفروشة بالكتان العاجي ومضاءة بالشموع تحت أقواس الأبلق وأشجار النارنج وبحرة الحجر المثمنة',
        deliverables: [
          'الرؤية الإبداعية وتوزيع الفراغ المعماري',
          'اختيار المكان الملائم، من الأفنية التقليدية إلى الفضاءات المعاصرة',
          'تنسيقات الياسمين والبابونج والأغصان الموسمية',
          'تنسيق الموائد والأقمشة والإضاءة الهادئة',
          'المطبوعات والدعوات وقوائم الطعام واللافتات',
        ],
      },
      production: {
        title: 'التنفيذ',
        timeline: 'قبل ٣ إلى ٩ أشهر',
        summary:
          'التخطيط، وتأمين البيوت، والتصاريح، والتجهيز التقني، والموردون، والإضاءة والصوت، وفريق اليوم.',
        alt: 'أقمشة عاجية منسدلة وأزهار بيضاء بجانب أقواس حجرية منحوتة وماء ساكن',
        deliverables: [
          'البحث عن الأماكن، ومعاينة المواقع، والتحقق من ملاءمتها',
          'تنظيم التصاريح والجدولة والخطة اللوجستية',
          'التجهيز التقني والإضاءة المعمارية والصوتيات المدروسة',
          'التنسيق مع الحرفيين والموردين المحليين الموثوقين',
          'إدارة اليوم الميدانية وتنظيم انسياب الضيوف بهدوء',
        ],
      },
      hospitality: {
        title: 'الضيافة',
        timeline: 'قبل ٦ أسابيع إلى ٤ أشهر',
        summary: 'قوائم الطعام الشامية، والقهوة والحلويات، والموسيقى، والترحيب.',
        alt: 'طاولة حجرية مشمسة في فناء دمشقي مفروشة بالكتان العاجي وعليها حلويات شامية وفناجين قهوة على صينية نحاسية وياسمين أبيض وإبريق ماء بالحمضيات',
        deliverables: [
          'قوائم طعام شامية موسمية وخدمة مائدة متمهلة',
          'قهوة بالهيل، ومشروبات نباتية، وحلويات يدوية دمشقية',
          'فرق موسيقية حية وإيقاع متوازن',
          'استقبال حافل واهتمام مستمر بكل ضيف',
          'تذكارات ملفوفة بعناية ووداع يليق بالبيت',
        ],
      },
    },
    steps: [
      {
        number: '٠١',
        title: 'الحجز',
        description: 'شاركنا طبيعة المناسبة، وموعدها، وحجمها التقديري.',
      },
      {
        number: '٠٢',
        title: 'البيت',
        description: 'نصل المناسبة بالمكان الأنسب لها.',
      },
      {
        number: '٠٣',
        title: 'التصميم',
        description: 'يتشكل الضوء والحجر والأزهار وإيقاع الأمسية معاً.',
      },
      {
        number: '٠٤',
        title: 'الاستضافة',
        description: 'يحمل فريقنا تفاصيل الأمسية من أول وافد حتى الوداع الأخير.',
      },
    ],
    alsoAvailable: [
      'التصوير الفوتوغرافي والسينمائي',
      'تصميم تجربة الضيوف',
      'الدعوات واللافتات',
      'الموسيقى والأداء الحي',
      'الهدايا والتذكارات',
    ],
    floralMood: {
      eyebrow: 'المزاج النباتي',
      ariaLabel: 'اختيار لوحة المزاج النباتي',
      options: [
        {
          id: 'desert-rose',
          label: 'ورد الصحراء',
          note: 'الورد الدمشقي الشاحب، والرمان المجفف، والحجر الدافئ.',
        },
        {
          id: 'olive-limestone',
          label: 'الزيتون وحجر القلمون',
          note: 'أغصان الزيتون الفضية، والبابونج، وحجر القلمون المصقول.',
        },
        {
          id: 'cypress-dusk',
          label: 'سرو الغسق',
          note: 'سرو المساء، والياسمين الأبيض المتسلق، وضوء شموع العسل.',
        },
      ],
    },
  },
};

export const STUDIO_COPY: Record<
  Language,
  {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    subtitle: string;
    description: string;
    courtyardAlt: string;
    aboutEyebrow: string;
    aboutHeadingBefore: string;
    aboutHeadingAccent: string;
    aboutPara1: string;
    aboutPara2: string;
    reachLine: string;
    startBrief: string;
    aboutBriefAria: string;
    closingBriefAria: string;
    howWeHostHeading: string;
    principles: { index: string; title: string; copy: string }[];
    materialsEyebrow: string;
    materialsHeadingBefore: string;
    materialsHeadingAccent: string;
    materialsAriaLabel: string;
    materialTabAria: (name: string) => string;
    materials: Record<string, { name: string; detail: string; alt: string }>;
    detailsEyebrow: string;
    detailsHeadingBefore: string;
    detailsHeadingAccent: string;
    detailsBody: string;
    detailsFloralsCaption: string;
    detailsTableCaption: string;
    detailsFloralsAlt: string;
    detailsTableAlt: string;
    closingNumeral: string;
    closingEyebrow: string;
    closingHeadingBefore: string;
    closingHeadingAccent: string;
  }
> = {
  en: {
    metaTitle: 'About | Dāmas',
    metaDescription:
      'Damascus holds palaces, caravanserais and courtyard houses that no set designer could invent. Dāmas hosts gatherings in them.',
    eyebrow: 'About',
    titleBefore: 'The House of ',
    titleAccent: 'Dāmas',
    subtitle: 'We begin in Damascus, and host wherever a place has something to say.',
    description:
      'Every place holds its own quiet memory of light, stone, and welcome.',
    courtyardAlt:
      'Sunlit pale limestone courtyard in Damascus with a still water basin, bitter orange tree, white jasmine, and stone arches',
    aboutEyebrow: 'Our Story',
    aboutHeadingBefore: 'Why ',
    aboutHeadingAccent: 'Damascus',
    aboutPara1:
      'Dāmas began with a question: what if the atmosphere agencies search the world for were already here? Damascus holds courtyards, rooftops and lanes that no set designer could invent. We host gatherings in them.',
    aboutPara2:
      'Guided by the calm geometry of the courtyard—the fasha, pale Qalamoun limestone warmed by afternoon sun, still water basins, bitter orange trees, and white jasmine—we host launches, official receptions, and celebrations around the place itself.',
    reachLine: 'Damascus and beyond',
    startBrief: 'Plan a Gathering',
    aboutBriefAria: 'Plan a Gathering — Discuss hosting a gathering in Damascus',
    closingBriefAria: 'Plan a Gathering — Begin a conversation with Dāmas',
    howWeHostHeading: 'How we host',
    principles: [
      {
        index: '01',
        title: 'Start with the place',
        copy: 'Every occasion begins with a place, a palace, a gallery or a rooftop, whose light and stone already set the tone.',
      },
      {
        index: '02',
        title: 'Build the occasion around it',
        copy: 'We align permits, technical staging, florals, and pacing with the architecture rather than masking its character.',
      },
      {
        index: '03',
        title: 'Welcome every guest like family',
        copy: 'From coffee on arrival to the final farewell, hospitality remains warm, attentive and unhurried.',
      },
    ],
    materialsEyebrow: 'Material Library',
    materialsHeadingBefore: 'Four materials of the ',
    materialsHeadingAccent: 'courtyard',
    materialsAriaLabel: 'Four materials of the courtyard',
    materialTabAria: (name: string) => `${name} — Preview courtyard material`,
    materials: {},
    detailsEyebrow: 'In the details',
    detailsHeadingBefore: 'The quiet ',
    detailsHeadingAccent: 'craft',
    detailsBody:
      'Before the doors open, each occasion takes shape through unhurried gestures—dawn-cut jasmine in stoneware, woven ivory linen, ceramic tableware, and beeswax tapers set directly against pale limestone.',
    detailsFloralsCaption: 'White jasmine and chamomile in stoneware',
    detailsTableCaption: 'Woven ivory linen, ceramics, and beeswax on limestone',
    detailsFloralsAlt:
      'Hands arranging white jasmine stems and chamomile into a stoneware vessel beneath sunlit courtyard arches',
    detailsTableAlt:
      'Courtyard limestone table detail with woven ivory linen, ceramic plates, white jasmine sprigs, and tapered beeswax candles',
    closingNumeral: '04',
    closingEyebrow: 'Damascus and beyond',
    closingHeadingBefore: 'Have a venue or gathering in mind? ',
    closingHeadingAccent: 'Begin a conversation',
  },
  ar: {
    metaTitle: 'عن الدار | داماس',
    metaDescription:
      'تحتضن دمشق قصوراً وخانات وبيوتاً لا يقدر مصمم ديكور على ابتكارها. داماس تستضيف المناسبات داخلها.',
    eyebrow: 'عن الدار',
    titleBefore: 'دار ',
    titleAccent: 'داماس',
    subtitle: 'نبدأ من دمشق، ونستضيف حيثما كان للمكان ما يقوله.',
    description: 'لكل مكان ذاكرته الهادئة من الضوء والحجر والترحيب.',
    courtyardAlt:
      'فناء دمشقي مشمس من حجر القلمون الشاحب مع بحرة ماء ساكنة وشجرة نارنج وياسمين أبيض وأقواس حجرية',
    aboutEyebrow: 'قصتنا',
    aboutHeadingBefore: 'لماذا ',
    aboutHeadingAccent: 'دمشق',
    aboutPara1:
      'بدأت داماس بسؤال بسيط: ماذا لو كانت الأجواء التي تبحث عنها وكالات الفعاليات حول العالم موجودة هنا بالفعل؟ تحتضن دمشق أفنيةً وشرفاتٍ وأزقّةً لا يقدر أي مصمم على ابتكارها؛ ونحن نستضيف اللقاءات داخلها.',
    aboutPara2:
      'نسترشد بهندسة الفسحة الهادئة، وحجر القلمون الشاحب الدافئ، وبرك الماء الساكن، وأشجار النارنج، والياسمين الأبيض؛ لنقيم الإطلاقات والاستقبالات الرسمية والاحتفالات حول روح المكان نفسه.',
    reachLine: 'دمشق وما يليها',
    startBrief: 'خطّط لمناسبة',
    aboutBriefAria: 'خطّط لمناسبة — ناقش استضافة مناسبة في دمشق',
    closingBriefAria: 'خطّط لمناسبة — ابدأ حواراً مع داماس',
    howWeHostHeading: 'كيف نستضيف',
    principles: [
      {
        index: '٠١',
        title: 'نبدأ بالمكان',
        copy: 'كل مناسبة تبدأ بمكان، قصر أو رواق أو شرفة، يضع ضوؤه وحجره المزاج العام منذ اللحظة الأولى.',
      },
      {
        index: '٠٢',
        title: 'نبني المناسبة حوله',
        copy: 'نوائم التصاريح والتجهيزات التقنية والأزهار وإيقاع الوقت مع العمارة، لا أن نغطي ملامحها.',
      },
      {
        index: '٠٣',
        title: 'نرحب بكل ضيف كأهل الدار',
        copy: 'من القهوة عند الوصول حتى الوداع الأخير، تبقى الضيافة دافئة، منتبهة، وغير متعجلة.',
      },
    ],
    materialsEyebrow: 'مكتبة المواد',
    materialsHeadingBefore: 'أربع خامات من ',
    materialsHeadingAccent: 'الفناء',
    materialsAriaLabel: 'أربع خامات من الفناء',
    materialTabAria: (name: string) => `${name} — معاينة خامة الفناء`,
    materials: {
      'white-jasmine': {
        name: 'الياسمين الأبيض',
        detail:
          'عرائش وأغصان مقطوفة باليد، تترك لتتنفس في هواء المساء.',
        alt: 'أزهار الياسمين الأبيض الطازجة على حجر القلمون الشاحب في ضوء العصر الدافئ',
      },
      chamomile: {
        name: 'البابونج',
        detail: 'أزهار صغيرة صادقة للموائد والعتبات، بعطر ناعم ومشمس.',
        alt: 'أزهار البابونج البيضاء والذهبية على الحجر الكلسي الشاحب مع ظلال لطيفة',
      },
      'orange-blossom': {
        name: 'زهر النارنج',
        detail: 'أغصان عطرية من أشجار الفناء، توضع على الحجر الشاحب.',
        alt: 'أزهار النارنج البيضاء العطرة وأوراق الحمضيات الخضراء على حجر القلمون',
      },
      'qalamoun-limestone': {
        name: 'حجر القلمون',
        detail: 'حجر كلسي مصقول يختزن دفء شمس الظهيرة.',
        alt: 'كتل حجر القلمون المصقول تتلقى ضوء شمس العصر الدافئ',
      },
    },
    detailsEyebrow: 'في التفاصيل',
    detailsHeadingBefore: 'الحرفة ',
    detailsHeadingAccent: 'الهادئة',
    detailsBody:
      'قبل أن تُفتح الأبواب، تتشكّل كل مناسبة عبر لمسات متأنية—أغصان ياسمين مقطوفة فجراً في أوانٍ حجرية، وكتان عاجي منسوج، وخزف، وشموع عسل النحل على حجر القلمون الشاحب.',
    detailsFloralsCaption: 'تنسيق الياسمين الأبيض والبابونج في إناء حجري',
    detailsTableCaption: 'كتان عاجي منسوج وخزف وشموع العسل على الحجر',
    detailsFloralsAlt:
      'يدان تنسقان أغصان الياسمين الأبيض والبابونج في إناء حجري أمام أقواس الفناء المضاءة',
    detailsTableAlt:
      'تفصيل مائدة حجرية في الفناء بالكتان العاجي وأطباق الخزف وأغصان الياسمين وشموع العسل',
    closingNumeral: '٠٤',
    closingEyebrow: 'دمشق وما يليها',
    closingHeadingBefore: 'هل في ذهنك بيت أو أمسية قادمة؟ ',
    closingHeadingAccent: 'ابدأ الحوار معنا',
  },
};

export const ATELIER_COPY: Record<
  Language,
  {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    description: string;
    addressLabel: string;
    addressValue: string;
    reachLabel: string;
    reachValue: string;
    directDeskLabel: string;
    hoursLabel: string;
    hoursValue: string;
    briefReceivedEyebrow: string;
    confirmedTitle: string;
    confirmedGreeting: (name: string) => string;
    confirmedBody: string;
    summaryPreparedFor: (name: string, email: string) => string;
    returnHomeLink: string;
    exploreVenuesLink: string;
    whoIsItFor: string;
    typeOfGathering: string;
    moodLabel: string;
    preferredVenueLabel: string;
    preferredDateLabel: string;
    estimatedScaleLabel: string;
    budgetRangeLabel: string;
    referenceLabel: string;
    submitAnotherBrief: string;
    gatheringBriefLabel: string;
    formHeading: string;
    gatheringTypeTitle: string;
    preferredVenueTitle: string;
    dateGuestsTitle: string;
    preferredDateInputLabel: string;
    preferredDatePlaceholder: string;
    estimatedGuestsInputLabel: string;
    estimatedGuestsPlaceholder: string;
    nameContactTitle: string;
    contactLabel: string;
    contactPlaceholder: string;
    notesTitle: string;
    errDate: string;
    errGuests: string;
    errContact: string;
    stepOfFive: (step: number) => string;
    stepOfSix: (step: number) => string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    step4Title: string;
    step5Title: string;
    step6Title: string;
    orgNameLabel: string;
    orgNamePlaceholder: string;
    estimatedBudgetLabel: string;
    backLabel: string;
    backAria: string;
    continueLabel: string;
    continueAria: string;
    prevLabel: string;
    prevMonthAria: string;
    nextLabel: string;
    nextMonthAria: string;
    preferredHourLabel: string;
    guestCountLabel: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    sendBrief: string;
    sendBriefAria: string;
    conceptStudyNote: string;
    replyNote: string;
    submitAnotherBriefAria: string;
    emailDeskAria: string;
    stepAccordionAria: (
      num: string,
      title: string,
      summary?: string
    ) => string;
    directFormLineLabel: string;
    whatsappLabel: string;
    whatsappAria: string;
    dateAria: (
      dateStr: string,
      isSelected: boolean,
      isSelectable: boolean
    ) => string;
    timeSlotAria: (slotLabel: string) => string;
    guestRangeAria: (label: string) => string;
    errOrg: string;
    errSchedule: string;
    errName: string;
    errEmail: string;
    weekdays: string[];
    hostTypes: Record<'Private' | 'Organization' | 'Agency', string>;
    gatheringTypes: Record<EventNature, string>;
    moodOptions: Record<GatheringMood, string>;
    venueOptions: Record<PreferredVenueOption, string>;
    budgetRanges: Record<'Open to discuss' | 'Moderate' | 'Premium', string>;
    guestRanges: Record<string, string>;
    afterNoteNumeral: string;
    afterNoteEyebrow: string;
    afterNoteHeading: string;
    afterNoteBody: string;
    afterNoteCta: string;
    afterNoteCtaAria: string;
    faqEyebrow: string;
    faqItems: { question: string; answer: string }[];
  }
> = {
  en: {
    metaTitle: 'Plan a Gathering | Dāmas',
    metaDescription:
      'Plan a gathering with Dāmas in Damascus. Share your gathering type, venue, timing, and notes—we reply within two working days.',
    eyebrow: 'The Brief',
    titleBefore: 'Plan a ',
    titleAccent: 'Gathering',
    description:
      'Share the essentials of your gathering. We will reply within two working days.',
    addressLabel: 'Address',
    addressValue: 'Al-Malki, Damascus',
    reachLabel: 'Reach',
    reachValue: 'Damascus and beyond',
    directDeskLabel: 'Direct Desk',
    hoursLabel: 'Hours',
    hoursValue: 'Tuesday – Saturday, 10:00 – 18:30 EET',
    briefReceivedEyebrow: 'Brief Received',
    confirmedTitle:
      'Your brief has been received by our desk in Al-Malki, Damascus. We will reply within two working days.',
    confirmedGreeting: (name) => `Thank you, ${name}.`,
    confirmedBody:
      'Your brief has been received by our desk in Al-Malki, Damascus. We will reply within two working days.',
    summaryPreparedFor: (name, contact) =>
      `Summary prepared for ${name} (${contact}).`,
    returnHomeLink: 'Return home',
    exploreVenuesLink: 'Explore the Venues',
    whoIsItFor: 'Who Is It For',
    typeOfGathering: 'Gathering Type',
    moodLabel: 'Mood',
    preferredVenueLabel: 'Preferred Venue',
    preferredDateLabel: 'Preferred Date',
    estimatedScaleLabel: 'Estimated Guests',
    budgetRangeLabel: 'Estimated Budget Range',
    referenceLabel: 'Reference',
    submitAnotherBrief: 'Plan another evening',
    gatheringBriefLabel: 'Gathering Brief',
    formHeading: 'Tell us about your gathering',
    gatheringTypeTitle: 'Gathering type',
    preferredVenueTitle: 'Preferred venue',
    dateGuestsTitle: 'Date & estimated guests',
    preferredDateInputLabel: 'Preferred date',
    preferredDatePlaceholder: 'October 2026',
    estimatedGuestsInputLabel: 'Estimated guests',
    estimatedGuestsPlaceholder: '80 guests',
    nameContactTitle: 'Your name & contact',
    contactLabel: 'Contact (email or WhatsApp)',
    contactPlaceholder: 'Email or WhatsApp',
    notesTitle: 'Notes on the occasion',
    errDate: 'Please share a preferred date or season.',
    errGuests: 'Please enter an estimated guest count.',
    errContact: 'Please share an email address or WhatsApp number.',
    stepOfFive: (step) => `${step} of 5`,
    stepOfSix: (step) => `${step} of 6`,
    step1Title: 'Type of gathering',
    step2Title: 'Who is it for?',
    step3Title: 'Mood',
    step4Title: 'Preferred venue',
    step5Title: 'Date and time',
    step6Title: 'Guests & details',
    orgNameLabel: 'Organization name',
    orgNamePlaceholder: 'Company, agency, or institution',
    estimatedBudgetLabel: 'Estimated budget range',
    backLabel: 'Back',
    backAria: 'Back — Return to previous step',
    continueLabel: 'Continue',
    continueAria: 'Continue — Proceed to next step',
    prevLabel: 'Prev',
    prevMonthAria: 'Prev — Show previous month',
    nextLabel: 'Next',
    nextMonthAria: 'Next — Show next month',
    preferredHourLabel: 'Preferred Conversation Hour (EET)',
    guestCountLabel: 'Estimated Guest Count',
    fullNameLabel: 'Your name',
    fullNamePlaceholder: 'Your full name',
    emailLabel: 'Email Address',
    emailPlaceholder: 'you@domain.com',
    notesLabel: 'Notes on the occasion',
    notesPlaceholder: 'Atmosphere, pacing, or quiet details',
    sendBrief: 'Send the Brief',
    sendBriefAria: 'Send the Brief — Submit gathering inquiry',
    conceptStudyNote: 'Concept study. Submissions are not monitored.',
    replyNote: 'We reply within two working days.',
    submitAnotherBriefAria: 'Plan another evening — Prepare another gathering inquiry',
    emailDeskAria: 'Email Dāmas at hello@damas.studio',
    stepAccordionAria: (num, title, summary) =>
      summary ? `Step ${num}: ${title}, selected ${summary}` : `Step ${num}: ${title}`,
    directFormLineLabel: 'Direct desk:',
    whatsappLabel: 'WhatsApp',
    whatsappAria: 'Message Dāmas on WhatsApp (+963 11 334 8920)',
    dateAria: (dateStr, isSelected, isSelectable) => {
      if (!isSelectable) return `${dateStr} — Unavailable`;
      if (isSelected) return `${dateStr} — Selected date`;
      return `${dateStr} — Select preferred date`;
    },
    timeSlotAria: (slotLabel) =>
      `${slotLabel} — Select preferred conversation hour EET`,
    guestRangeAria: (label) => `${label} — Select estimated guest count`,
    errOrg: 'Please enter your organization name.',
    errSchedule: 'Please select both a preferred date and time.',
    errName: 'Please enter your name.',
    errEmail: 'Please provide a valid email address.',
    weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    hostTypes: {
      Private: 'Private',
      Organization: 'Organization',
      Agency: 'Agency',
    },
    gatheringTypes: {
      'Brand launch': 'Brand Launch',
      'Official event': 'Official Reception',
      Celebration: 'Private Celebration',
    },
    moodOptions: {
      Formal: 'Formal',
      'Warm and intimate': 'Warm and intimate',
      Contemporary: 'Contemporary',
      Festive: 'Festive',
    },
    venueOptions: {
      'The Palace Hall': 'The Palace Hall',
      'The Glass Atrium': 'The Glass Atrium',
      'The Damascene House': 'The Damascene House',
      'The Rooftop Terrace': 'The Rooftop Terrace',
      'The Orchard Garden': 'The Orchard Garden',
      'The Stone Gallery': 'The Stone Gallery',
      'Not sure yet': 'Undecided',
    },
    budgetRanges: {
      'Open to discuss': 'Open to discuss',
      Moderate: 'Moderate',
      Premium: 'Premium',
    },
    guestRanges: {
      'Under 30 Guests': 'Under 30 Guests',
      '40 – 80 Guests': '40 – 80 Guests',
      '80 – 150 Guests': '80 – 150 Guests',
      '150+ Guests': '150+ Guests',
    },
    afterNoteNumeral: '01',
    afterNoteEyebrow: 'Two Working Days',
    afterNoteHeading: 'What follows your brief',
    afterNoteBody:
      'Every brief is read by our team and matched to places, dates and production timelines.',
    afterNoteCta: 'Explore the Venues',
    afterNoteCtaAria: 'Explore the Venues — Browse historic Damascus places while you wait',
    faqEyebrow: 'QUESTIONS',
    faqItems: [
      {
        question: 'How far ahead should we plan?',
        answer:
          'Launches and official receptions usually need four to six weeks. Smaller celebrations can often be arranged in less time.',
      },
      {
        question: 'Do you host outside Damascus?',
        answer:
          'Yes. We are based in Damascus and host in other cities on request. Mention the city in your brief.',
      },
      {
        question: 'How is pricing set?',
        answer:
          'Each occasion is quoted individually, based on the place, scale, design and production. We share a clear estimate after the first call.',
      },
      {
        question: 'Can you host a small event?',
        answer:
          'Yes. We host intimate occasions as well as large ones.',
      },
    ],
  },
  ar: {
    metaTitle: 'خطّط لمناسبة | داماس',
    metaDescription:
      'حدثنا عن مناسبتك القادمة في دمشق؛ سنعود إليك بالرد خلال يومي عمل.',
    eyebrow: 'الموجز',
    titleBefore: 'خطّط ',
    titleAccent: 'لمناسبة',
    description: 'شاركنا ملامح اللقاء الذي تطمح إليه؛ وسنرد خلال يومي عمل.',
    addressLabel: 'العنوان',
    addressValue: 'المالكي، دمشق',
    reachLabel: 'النطاق',
    reachValue: 'دمشق وما يليها',
    directDeskLabel: 'التواصل المباشر',
    hoursLabel: 'ساعات العمل',
    hoursValue: 'الثلاثاء – السبت، ١٠:٠٠ – ١٨:٣٠ بتوقيت دمشق',
    briefReceivedEyebrow: 'تم استلام الطلب',
    confirmedTitle:
      'وصلت تفاصيل أمسيتك إلى مكتبنا في المالكي، دمشق. سنتواصل معك خلال يومَي عمل.',
    confirmedGreeting: (name) => `شكراً لك، ${name}.`,
    confirmedBody:
      'وصلت تفاصيل أمسيتك إلى مكتبنا في المالكي، دمشق. سنتواصل معك خلال يومَي عمل.',
    summaryPreparedFor: (name, contact) => `ملخص أعد لـ ${name} (${contact}).`,
    returnHomeLink: 'العودة إلى الرئيسية',
    exploreVenuesLink: 'استكشف البيوت',
    whoIsItFor: 'الجهة الداعية',
    typeOfGathering: 'طبيعة اللقاء',
    moodLabel: 'المزاج العام',
    preferredVenueLabel: 'البيت المفضل',
    preferredDateLabel: 'التاريخ المقترح',
    estimatedScaleLabel: 'العدد التقديري',
    budgetRangeLabel: 'نطاق الميزانية التقديري',
    referenceLabel: 'المرجع',
    submitAnotherBrief: 'إرسال طلب آخر',
    gatheringBriefLabel: 'موجز المناسبة',
    formHeading: 'حدثنا عن مناسبتك',
    gatheringTypeTitle: 'طبيعة اللقاء',
    preferredVenueTitle: 'البيت المفضل',
    dateGuestsTitle: 'التاريخ والعدد التقديري',
    preferredDateInputLabel: 'التاريخ المقترح',
    preferredDatePlaceholder: 'تشرين الأول ٢٠٢٦',
    estimatedGuestsInputLabel: 'العدد التقديري للضيوف',
    estimatedGuestsPlaceholder: '٨٠ ضيفاً',
    nameContactTitle: 'الاسم ووسيلة التواصل',
    contactLabel: 'التواصل (البريد الإلكتروني أو واتساب)',
    contactPlaceholder: 'البريد أو واتساب',
    notesTitle: 'ملاحظات حول المناسبة',
    errDate: 'يرجى تحديد التاريخ أو الموسم المقترح.',
    errGuests: 'يرجى كتابة العدد التقديري للضيوف.',
    errContact: 'يرجى كتابة البريد الإلكتروني أو رقم الواتساب.',
    stepOfFive: (step) => `${toArabicNumerals(step)} من ٥`,
    stepOfSix: (step) => `${toArabicNumerals(step)} من ٦`,
    step1Title: 'طبيعة المناسبة',
    step2Title: 'لمن هذا اللقاء؟',
    step3Title: 'المزاج العام',
    step4Title: 'البيت المفضل',
    step5Title: 'التاريخ والوقت',
    step6Title: 'الضيوف والتفاصيل',
    orgNameLabel: 'اسم المؤسسة أو العلامة',
    orgNamePlaceholder: 'اسم الشركة أو المؤسسة',
    estimatedBudgetLabel: 'نطاق الميزانية التقديري',
    backLabel: 'رجوع',
    backAria: 'رجوع — العودة إلى الخطوة السابقة',
    continueLabel: 'متابعة',
    continueAria: 'متابعة — الانتقال إلى الخطوة التالية',
    prevLabel: 'السابق',
    prevMonthAria: 'السابق — عرض الشهر السابق',
    nextLabel: 'التالي',
    nextMonthAria: 'التالي — عرض الشهر التالي',
    preferredHourLabel: 'ساعة الحوار المفضلة (توقيت دمشق)',
    guestCountLabel: 'العدد التقديري للضيوف',
    fullNameLabel: 'الاسم الكامل',
    fullNamePlaceholder: 'اسمك الكامل',
    emailLabel: 'البريد الإلكتروني',
    emailPlaceholder: 'you@domain.com',
    notesLabel: 'ملاحظات حول المناسبة',
    notesPlaceholder: 'تفاصيل الأجواء أو الإيقاع أو أي ملاحظات',
    sendBrief: 'أرسل الطلب',
    sendBriefAria: 'أرسل الطلب — إرسال موجز المناسبة إلى داماس',
    conceptStudyNote: 'دراسة تصوّرية. الطلبات المرسلة غير خاضعة للمتابعة.',
    replyNote: 'نرد خلال يومي عمل.',
    submitAnotherBriefAria: 'إرسال طلب آخر — إعداد طلب مناسبة جديد',
    emailDeskAria: 'أرسل بريداً إلكترونياً إلى hello@damas.studio',
    stepAccordionAria: (num, title, summary) =>
      summary ? `الخطوة ${num}: ${title}، الاختيار الحالي ${summary}` : `الخطوة ${num}: ${title}`,
    directFormLineLabel: 'تواصل مباشر:',
    whatsappLabel: 'واتساب',
    whatsappAria: 'راسل داماس عبر واتساب (+963 11 334 8920)',
    dateAria: (dateStr, isSelected, isSelectable) => {
      if (!isSelectable) return `${dateStr} — غير متاح`;
      if (isSelected) return `${dateStr} — التاريخ المحدد`;
      return `${dateStr} — اختر هذا التاريخ`;
    },
    timeSlotAria: (slotLabel) =>
      `${slotLabel} — اختر ساعة الحوار المفضلة بتوقيت دمشق`,
    guestRangeAria: (label) => `${label} — اختر العدد التقديري للضيوف`,
    errOrg: 'يرجى إدخال اسم المؤسسة أو الجهة.',
    errSchedule: 'يرجى اختيار التاريخ والساعة المفضلين.',
    errName: 'يرجى إدخال الاسم الكامل.',
    errEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
    weekdays: [
      'الإثنين',
      'الثلاثاء',
      'الأربعاء',
      'الخميس',
      'الجمعة',
      'السبت',
      'الأحد',
    ],
    hostTypes: {
      Private: 'دعوة خاصة',
      Organization: 'مؤسسة / علامة',
      Agency: 'وكالة تنظيم',
    },
    gatheringTypes: {
      'Brand launch': 'إطلاق علامة',
      'Official event': 'استقبال رسمي',
      Celebration: 'احتفال خاص',
    },
    moodOptions: {
      Formal: 'رسمي رصين',
      'Warm and intimate': 'دافئ وحميم',
      Contemporary: 'معاصر وهادئ',
      Festive: 'احتفالي بهيج',
    },
    venueOptions: {
      'The Palace Hall': 'قاعة القصر',
      'The Glass Atrium': 'البهو الزجاجي',
      'The Damascene House': 'البيت الدمشقي',
      'The Rooftop Terrace': 'شرفة السطح',
      'The Orchard Garden': 'بستان الغوطة',
      'The Stone Gallery': 'الرواق الحجري',
      'Not sure yet': 'لم أحدد بعد',
    },
    budgetRanges: {
      'Open to discuss': 'مفتوح للنقاش',
      Moderate: 'متوسط',
      Premium: 'متكامل وفاخر',
    },
    guestRanges: {
      'Under 30 Guests': 'أقل من ٣٠ ضيفاً',
      '40 – 80 Guests': '٤٠ – ٨٠ ضيفاً',
      '80 – 150 Guests': '٨٠ – ١٥٠ ضيفاً',
      '150+ Guests': 'أكثر من ١٥٠ ضيفاً',
    },
    afterNoteNumeral: '٠١',
    afterNoteEyebrow: 'خلال يومي عمل',
    afterNoteHeading: 'ما الذي يلي إرسال الطلب؟',
    afterNoteBody:
      'يقرأ فريقنا كل طلب بعناية، ثم يوائمه مع الأمكنة والمواعيد والجداول الزمنية للتنفيذ.',
    afterNoteCta: 'استكشف البيوت',
    afterNoteCtaAria: 'استكشف البيوت — تصفح البيوت الدمشقية التاريخية',
    faqEyebrow: 'أسئلة شائعة',
    faqItems: [
      {
        question: 'كم من الوقت المسبق يُفضّل للتخطيط؟',
        answer:
          'تحتاج الإطلاقات والاستقبالات الرسمية عادةً إلى أربعة إلى ستة أسابيع، بينما يمكن غالباً ترتيب الاحتفالات الصغيرة في وقت أقصر.',
      },
      {
        question: 'هل تستضيفون مناسبات خارج دمشق؟',
        answer:
          'نعم. مقرّنا في دمشق ونستضيف في مدن أخرى عند الطلب؛ اذكر المدينة في طلبك.',
      },
      {
        question: 'كيف تُحدّد التكلفة؟',
        answer:
          'تُقدَّر كل مناسبة على حدة استناداً إلى المكان والحجم والتصميم والتنفيذ، ونشارككم عرضاً واضحاً بعد الاتصال الأول.',
      },
      {
        question: 'هل تستضيفون فعاليات صغيرة محدودة العدد؟',
        answer:
          'نعم، نستضيف المناسبات الحميمة كما نستضيف المناسبات الكبيرة.',
      },
    ],
  },
};

export const FOOTER_COPY: Record<
  Language,
  {
    eyebrow: string;
    tagline: string;
    navTitle: string;
    footerNavAria: string;
    navItemAria: (label: string) => string;
    locationsTitle: string;
    reach: string;
    address: string;
    hours: string;
    emailAria: string;
    whatsappLabel: string;
    whatsappAria: string;
    socialTitle: string;
    socialLinkAria: (label: string) => string;
    copyright: string;
    legalNavAria: string;
    privacy: string;
    privacyAria: string;
    terms: string;
    termsAria: string;
    studyNote: string;
    siteMap: {
      eyebrow: string;
      ariaLabel: string;
      groups: {
        id: 'studio' | 'services' | 'journeys';
        index: string;
        title: string;
        links: {
          label: string;
          page: PageId;
          sectionId?: string;
        }[];
      }[];
    };
  }
> = {
  en: {
    eyebrow: 'A HOUSE FOR GATHERINGS',
    tagline: 'Hosted occasions, based in Damascus.',
    navTitle: 'Navigation',
    footerNavAria: 'Footer navigation',
    navItemAria: (label: string) => `${label} — Go to ${label}`,
    locationsTitle: 'Contact',
    reach: 'Damascus and beyond',
    address: 'Al-Malki, Damascus',
    hours: 'Tuesday – Saturday, 10:00 – 18:30 EET',
    emailAria: 'Email Dāmas at hello@damas.studio',
    whatsappLabel: 'WhatsApp',
    whatsappAria: 'Message Dāmas on WhatsApp (+963 11 334 8920)',
    socialTitle: 'Social',
    socialLinkAria: (label: string) => `${label} (opens in a new tab)`,
    copyright: '© 2026 DĀMAS',
    legalNavAria: 'Legal policies',
    privacy: 'Privacy Policy',
    privacyAria: 'Privacy Policy — Read how Dāmas protects your brief',
    terms: 'Terms of Service',
    termsAria: 'Terms of Service — Review terms of collaboration',
    studyNote: 'Editorial concept study. Projects shown are illustrative.',
    siteMap: {
      eyebrow: 'Site Map',
      ariaLabel: 'Site Map organized by Studio, Services, and Journeys',
      groups: [
        {
          id: 'studio',
          index: '01',
          title: 'Studio',
          links: [
            { label: 'Home', page: 'home' },
            { label: 'About Dāmas', page: 'studio', sectionId: 'who-we-are' },
            {
              label: 'How We Host',
              page: 'studio',
              sectionId: 'how-we-host-heading',
            },
            {
              label: 'Craft & Details',
              page: 'studio',
              sectionId: 'in-the-details-heading',
            },
            { label: 'Privacy Policy', page: 'privacy' },
            { label: 'Terms of Service', page: 'terms' },
          ],
        },
        {
          id: 'services',
          index: '02',
          title: 'Services',
          links: [
            { label: 'What We Do', page: 'services' },
            {
              label: '01 Design',
              page: 'services',
              sectionId: 'service-pillar-design',
            },
            {
              label: '02 Production',
              page: 'services',
              sectionId: 'service-pillar-production',
            },
            {
              label: '03 Hospitality',
              page: 'services',
              sectionId: 'service-pillar-hospitality',
            },
            {
              label: 'Brief to Evening',
              page: 'services',
              sectionId: 'brief-process-heading',
            },
          ],
        },
        {
          id: 'journeys',
          index: '03',
          title: 'Journeys',
          links: [
            { label: 'Places', page: 'venues' },
            { label: 'Our Work', page: 'portfolio' },
            { label: 'Plan a Gathering', page: 'atelier' },
          ],
        },
      ],
    },
  },
  ar: {
    eyebrow: 'دار للمناسبات الخاصة',
    tagline: 'مناسبات بضيافة، مقرنا في دمشق.',
    navTitle: 'التنقل',
    footerNavAria: 'روابط التذييل',
    navItemAria: (label: string) => `${label} — الانتقال إلى ${label}`,
    locationsTitle: 'التواصل',
    reach: 'دمشق وما يليها',
    address: 'المالكي، دمشق',
    hours: 'الثلاثاء – السبت، ١٠:٠٠ – ١٨:٣٠ بتوقيت دمشق',
    emailAria: 'أرسل بريداً إلكترونياً إلى hello@damas.studio',
    whatsappLabel: 'واتساب',
    whatsappAria: 'راسل داماس عبر واتساب (+963 11 334 8920)',
    socialTitle: 'التواصل الاجتماعي',
    socialLinkAria: (label: string) => `${label} (يفتح في نافذة جديدة)`,
    copyright: '© ٢٠٢٦ داماس',
    legalNavAria: 'السياسات والشروط',
    privacy: 'سياسة الخصوصية',
    privacyAria: 'سياسة الخصوصية — تعرف على التزام داماس بحماية البيانات',
    terms: 'شروط التعاون',
    termsAria: 'شروط التعاون — مراجعة أطر العمل والتعاون',
    studyNote: 'دراسة تحريرية؛ المشاريع المعروضة أمثلة تصورية.',
    siteMap: {
      eyebrow: 'خريطة الموقع',
      ariaLabel: 'خريطة الموقع مقسمة إلى الدار والخدمات والمسارات',
      groups: [
        {
          id: 'studio',
          index: '٠١',
          title: 'الدار',
          links: [
            { label: 'الرئيسية', page: 'home' },
            { label: 'عن الدار', page: 'studio', sectionId: 'who-we-are' },
            {
              label: 'كيف نستضيف',
              page: 'studio',
              sectionId: 'how-we-host-heading',
            },
            {
              label: 'تفاصيل الصنعة',
              page: 'studio',
              sectionId: 'in-the-details-heading',
            },
            { label: 'سياسة الخصوصية', page: 'privacy' },
            { label: 'شروط التعاون', page: 'terms' },
          ],
        },
        {
          id: 'services',
          index: '٠٢',
          title: 'الخدمات',
          links: [
            { label: 'ما نقدمه', page: 'services' },
            {
              label: '٠١ التصميم',
              page: 'services',
              sectionId: 'service-pillar-design',
            },
            {
              label: '٠٢ التنفيذ',
              page: 'services',
              sectionId: 'service-pillar-production',
            },
            {
              label: '٠٣ الضيافة',
              page: 'services',
              sectionId: 'service-pillar-hospitality',
            },
            {
              label: 'رحلة التخطيط',
              page: 'services',
              sectionId: 'brief-process-heading',
            },
          ],
        },
        {
          id: 'journeys',
          index: '٠٣',
          title: 'المسارات',
          links: [
            { label: 'الأماكن', page: 'venues' },
            { label: 'أعمالنا', page: 'portfolio' },
            { label: 'خطّط لمناسبة', page: 'atelier' },
          ],
        },
      ],
    },
  },
};

export const LEGAL_COPY: Record<
  Language,
  {
    privacyMetaTitle: string;
    privacyMetaDescription: string;
    privacyEyebrow: string;
    privacyTitleBefore: string;
    privacyTitleAccent: string;
    privacySubtitle: string;
    privacyDescription: string;
    privacySections: { eyebrow: string; heading: string; body: string }[];
    privacyCta: string;
    privacyCtaAria: string;
    termsMetaTitle: string;
    termsMetaDescription: string;
    termsEyebrow: string;
    termsTitleBefore: string;
    termsTitleAccent: string;
    termsSubtitle: string;
    termsDescription: string;
    termsSections: { eyebrow: string; heading: string; body: string }[];
    returnHome: string;
    returnHomeAria: string;
    seeVenues: string;
    seeVenuesAria: string;
    notFoundMetaTitle: string;
    notFoundMetaDescription: string;
    notFoundEyebrow: string;
    notFoundTitleBefore: string;
    notFoundTitleAccent: string;
    notFoundBody: string;
    closingNumeral: string;
    closingEyebrow: string;
    closingHeading: string;
    closingBody: string;
  }
> = {
  en: {
    privacyMetaTitle: 'Privacy Policy | Dāmas',
    privacyMetaDescription:
      'Read how Dāmas protects briefs and correspondence shared by private hosts, organizations, and agencies.',
    privacyEyebrow: 'Discretion',
    privacyTitleBefore: 'Privacy & ',
    privacyTitleAccent: 'Discretion',
    privacySubtitle: 'Across every brief and conversation.',
    privacyDescription:
      'Effective 2026 — How Dāmas holds information shared by private hosts, institutions, brands, and agencies.',
    privacySections: [
      {
        eyebrow: 'Discretion & Stewardship',
        heading: 'Brief & Correspondence Details',
        body: 'When you submit a brief or write to Dāmas, we collect only the details you choose to share—such as your name, organization or agency name if applicable, email address, preferred venue, date, guest scale, and notes. We treat every inquiry with complete discretion.',
      },
      {
        eyebrow: 'Purpose of Use',
        heading: 'How Information Is Held',
        body: 'Your details are used solely to review venue suitability, check availability, prepare your proposal, and communicate directly regarding your launch, official reception, or celebration. Dāmas never sells, rents, or distributes personal information.',
      },
      {
        eyebrow: 'Retention & Rights',
        heading: 'Access, Correction & Removal',
        body: 'You may request access to, correction of, or deletion of any correspondence held by Dāmas at any time by writing to hello@damas.studio.',
      },
    ],
    privacyCta: 'Plan a Gathering',
    privacyCtaAria: 'Plan a Gathering — Open gathering inquiry form',
    termsMetaTitle: 'Terms of Service | Dāmas',
    termsMetaDescription:
      'Review the terms governing briefs, venue sourcing, production proposals, and hospitality with Dāmas.',
    termsEyebrow: 'Understandings',
    termsTitleBefore: 'Terms of ',
    termsTitleAccent: 'Collaboration',
    termsSubtitle: 'Clear understandings for thoughtful work together.',
    termsDescription:
      'Effective 2026 — Principles governing briefs, venue hosting, production, and hospitality.',
    termsSections: [
      {
        eyebrow: 'Briefs & Agreements',
        heading: 'Scope of Venues, Design & Production',
        body: 'Dāmas prepares tailored proposals following an initial brief and venue review in Damascus. Submitting a brief notes your preferred atmosphere and date and does not bind either party until a formal written agreement is signed.',
      },
      {
        eyebrow: 'Creative Work',
        heading: 'Concepts, Layouts & Proposals',
        body: 'All gathering concepts, venue hosting layouts, botanical studies, and printed stationery designs prepared during proposals remain the creative work of Dāmas unless otherwise agreed in writing.',
      },
      {
        eyebrow: 'Illustrative Concept Study',
        heading: 'Presentation Note',
        body: 'This website serves as an editorial concept study illustrating Dāmas across launches, official receptions, and celebrations. Venues and projects shown are illustrative concepts.',
      },
    ],
    returnHome: 'Return home',
    returnHomeAria: 'Return home — Go to Dāmas opening page',
    seeVenues: 'See the venues',
    seeVenuesAria: 'See the venues — Explore historic Damascus places',
    notFoundMetaTitle: 'Not Found | Dāmas',
    notFoundMetaDescription:
      'The Dāmas page you requested could not be found. Return home to explore launches, official receptions, and celebrations in Damascus and beyond.',
    notFoundEyebrow: '404',
    notFoundTitleBefore: 'Page ',
    notFoundTitleAccent: 'not found',
    notFoundBody:
      'The page you are looking for has moved or does not exist.',
    closingNumeral: '04',
    closingEyebrow: 'Damascus Desk',
    closingHeading: 'Questions held in confidence.',
    closingBody:
      'Write directly to hello@damas.studio regarding private briefs, institutional protocols, or venue collaborations.',
  },
  ar: {
    privacyMetaTitle: 'سياسة الخصوصية | داماس',
    privacyMetaDescription:
      'اطلع على التزام داماس بحماية تفاصيل الحجوزات والمراسلات الخاصة بالضيوف والمؤسسات والوكالات.',
    privacyEyebrow: 'الكتمان والأمانة',
    privacyTitleBefore: 'الخصوصية و',
    privacyTitleAccent: 'الأمانة',
    privacySubtitle: 'في كل موجز وحوار.',
    privacyDescription:
      'ساري لعام ٢٠٢٦ — كيف تصون داماس البيانات التي يشاركها المضيفون والمؤسسات والوكالات.',
    privacySections: [
      {
        eyebrow: 'الكتمان والأمانة',
        heading: 'تفاصيل الحجز والمراسلة',
        body: 'عند إرسال طلب أو مراسلة داماس، لا نجمع إلا التفاصيل التي تختار مشاركتها—مثل اسمك، أو اسم المؤسسة أو الوكالة، وبريدك الإلكتروني، والبيت المفضل، والتاريخ، والعدد التقديري، وملاحظاتك. نعامل كل استفسار بكتمان تام.',
      },
      {
        eyebrow: 'غاية الاستخدام',
        heading: 'كيفية حفظ المعلومات',
        body: 'تستخدم تفاصيلك حصراً لمراجعة ملاءمة المكان، والتحقق من التوافر، وإعداد التصور، والتواصل المباشر بشأن إطلاقك أو استقبالك الرسمي أو احتفالك. لا تبيع داماس البيانات ولا تشاركها أبداً.',
      },
      {
        eyebrow: 'الحقوق والمراجعة',
        heading: 'الاطلاع والتعديل والحذف',
        body: 'يمكنك طلب الاطلاع على أي مراسلة لدى داماس أو تعديلها أو حذفها في أي وقت عبر الكتابة إلى hello@damas.studio.',
      },
    ],
    privacyCta: 'خطّط لمناسبة',
    privacyCtaAria: 'خطّط لمناسبة — فتح نموذج تخطيط المناسبة',
    termsMetaTitle: 'شروط التعاون | داماس',
    termsMetaDescription:
      'راجع الأطر المنظمة للحجوزات واختيار البيوت ومقترحات التنفيذ والضيافة مع داماس.',
    termsEyebrow: 'أطر العمل',
    termsTitleBefore: 'شروط ',
    termsTitleAccent: 'التعاون',
    termsSubtitle: 'تفاهمات واضحة لعمل متقن معاً.',
    termsDescription:
      'ساري لعام ٢٠٢٦ — المبادئ الحاكمة للحجوزات، واستضافة البيوت، والتنفيذ، والضيافة.',
    termsSections: [
      {
        eyebrow: 'الحجوزات والاتفاقات',
        heading: 'نطاق البيوت والتصميم والتنفيذ',
        body: 'تعد داماس مقترحات مفصلة بعد مراجعة الموجز الأولي ومعاينة البيوت في دمشق. إرسال الموجز يسجل رغبتك ولا يرتب التزاماً على أي طرف حتى توقيع اتفاق مكتوب.',
      },
      {
        eyebrow: 'العمل الإبداعي',
        heading: 'التصورات والمخططات والمقترحات',
        body: 'تبقى جميع تصورات اللقاءات، ومخططات استضافة البيوت، والدراسات النباتية، وتصاميم المطبوعات المعدة ضمن المقترحات ملكاً إبداعياً لداماس ما لم يتفق كتابة على غير ذلك.',
      },
      {
        eyebrow: 'دراسة تحريرية تصورية',
        heading: 'ملاحظة العرض',
        body: 'يقدم هذا الموقع دراسة تحريرية تصورية لدار داماس عبر الإطلاقات والاستقبالات الرسمية والاحتفالات؛ والمشاريع والبيوت المعروضة أمثلة تصورية.',
      },
    ],
    returnHome: 'العودة إلى الرئيسية',
    returnHomeAria: 'العودة إلى الرئيسية — الانتقال إلى الصفحة الافتتاحية',
    seeVenues: 'شاهد البيوت',
    seeVenuesAria: 'شاهد البيوت — استكشاف البيوت الدمشقية التاريخية',
    notFoundMetaTitle: 'الصفحة غير موجودة | داماس',
    notFoundMetaDescription:
      'تعذر العثور على الصفحة المطلوبة. عد إلى الرئيسية لاستكشاف داماس في دمشق وما يليها.',
    notFoundEyebrow: '٤٠٤',
    notFoundTitleBefore: 'الصفحة ',
    notFoundTitleAccent: 'غير موجودة',
    notFoundBody:
      'الصفحة التي تبحث عنها قد نُقلت أو لم تعد موجودة.',
    closingNumeral: '٠٤',
    closingEyebrow: 'مكتب دمشق',
    closingHeading: 'كل تواصل يُحفظ بكتمان.',
    closingBody:
      'راسلنا مباشرة على hello@damas.studio لأي استفسار حول الخصوصية أو الأطر التعاقدية أو التعاون في البيوت التاريخية.',
  },
};

export const PAGE_META: Record<
  Language,
  Record<PageId, { title: string; description: string }>
> = {
  en: {
    home: {
      title: 'Dāmas — Historic Courtyard Venues & Private Gatherings in Damascus',
      description:
        'Dāmas hosts brand launches, official receptions, and intimate celebrations inside historic Damascus palaces, caravanserais, and courtyard houses.',
    },
    venues: {
      title: 'Venues | Dāmas — Historic Palaces & Courtyards in Damascus',
      description:
        'Explore historic Damascus palaces, caravanserais, courtyard houses, terraces, gardens, and stone galleries curated for private gatherings.',
    },
    portfolio: {
      title: 'Our Work | Dāmas — Selected Gatherings in Damascus',
      description:
        'Browse selected launches, official receptions, and private celebrations designed by Dāmas across historic stone courtyards and halls in Damascus.',
    },
    services: {
      title: 'What We Do | Dāmas — Design, Production & Hospitality',
      description:
        'Discover how Dāmas shapes every gathering through spatial design, historic venue permits, technical staging, and unhurried Damascene hospitality.',
    },
    studio: {
      title: 'About | Dāmas — A House for Gatherings in Damascus',
      description:
        'Meet Dāmas, a house for gatherings rooted in Qalamoun limestone, still water, and white jasmine across historic palaces and courtyards of Damascus.',
    },
    atelier: {
      title: 'Plan a Gathering | Dāmas — Historic Gatherings in Damascus',
      description:
        'Share your event date, preferred historic Damascus venue, atmosphere, and guest scale with Dāmas to receive a tailored gathering reply in two days.',
    },
    privacy: {
      title: 'Privacy | Dāmas — Client Discretion & Correspondence',
      description:
        'Read how Dāmas holds client briefs, venue preferences, and private correspondence with strict discretion for hosts, brands, and institutions.',
    },
    terms: {
      title: 'Terms | Dāmas — Briefs, Curation & Hospitality Terms',
      description:
        'Review the terms governing gathering briefs, historic venue curation, creative concepts, production proposals, and hospitality with Dāmas.',
    },
    'not-found': {
      title: 'Page Not Found | Dāmas',
      description:
        'The Dāmas page you requested could not be found. Return to the opening page to explore historic Damascus venues, our work, and gathering briefs.',
    },
  },
  ar: {
    home: {
      title: 'داماس — بيوتٌ دمشقيّة عريقة للمناسبات الخاصة',
      description:
        'داماس دار للمناسبات في دمشق؛ نهيئ القصور التاريخية والخانات والبيوت الدمشقية لإطلاقات العلامات والاستقبالات الرسمية والاحتفالات الخاصة.',
    },
    venues: {
      title: 'البيوت | داماس — قصور وبيوت دمشقيّة تاريخيّة',
      description:
        'استكشف قصور دمشق التاريخية وخاناتها وبيوتها الدمشقية وشرفاتها وبساتينها التي يضع حجرها وماؤها الساكن إيقاع أمسيتك الخاصة.',
    },
    portfolio: {
      title: 'أعمالنا | داماس — مناسبات مختارة في دمشق',
      description:
        'تصفح نماذج مختارة لإطلاقات العلامات والاستقبالات الرسمية والاحتفالات العائلية التي صاغتها داماس داخل الأفنية والقاعات الحجرية الدمشقية.',
    },
    services: {
      title: 'ما نقدمه | داماس — التصميم والتنفيذ والضيافة',
      description:
        'اكتشف أركان الضيافة لدى داماس من التصميم المكاني والنباتي إلى تأمين البيوت والتصاريح والتجهيز التقني والترحيب الشامي المتأني.',
    },
    studio: {
      title: 'عن الدار | داماس — بيتٌ للقاءات في دمشق',
      description:
        'تعرف على دار داماس المستلهمة من حجر القلمون الشاحب والماء الساكن والياسمين الأبيض في قصور دمشق القديمة وبيوتها التاريخية.',
    },
    atelier: {
      title: 'خطّط لمناسبة | داماس',
      description:
        'شارك داماس طبيعة مناسبتك وموعدها وبيتك الدمشقي المفضل وعدد الضيوف التقديري، وسنعود إليك بالرد خلال يومي عمل.',
    },
    privacy: {
      title: 'الخصوصية | داماس — سرية الحجوزات والمراسلات',
      description:
        'اطلع على التزام داماس بحماية تفاصيل الحجوزات والمراسلات وبيانات المضيفين والعلامات والمؤسسات بكتمان تام.',
    },
    terms: {
      title: 'الشروط | داماس — شروط الحجز والتنسيق والضيافة',
      description:
        'راجع المبادئ المنظمة لموجزات الحجز واختيار البيوت الدمشقية والتصورات الإبداعية ومقترحات التنفيذ والضيافة مع داماس.',
    },
    'not-found': {
      title: 'الصفحة غير موجودة | داماس',
      description:
        'تعذر العثور على الصفحة المطلوبة؛ عد إلى الصفحة الرئيسية لاستكشاف البيوت الدمشقية التاريخية وأعمال داماس وبدء حجز جديد.',
    },
  },
};

export function getPageIdLabel(page: PageId, lang: Language): string {
  const labels = NAV_LABELS[lang];
  switch (page) {
    case 'home':
      return labels.home;
    case 'venues':
      return labels.venues;
    case 'portfolio':
      return labels.portfolio;
    case 'services':
      return labels.services;
    case 'studio':
      return labels.studio;
    case 'atelier':
      return labels.atelier;
    default:
      return labels.home;
  }
}
