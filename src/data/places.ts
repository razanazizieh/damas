import damascusCourtyardPortrait from '../assets/images/damascus_courtyard_portrait_1795016592398.jpg';
import philosophyCourtyardDoor from '../assets/images/philosophy_place_moment_1796564838946.jpg';
import damascusQuoteJasmine from '../assets/images/damascus_quote_jasmine_1795018994145.jpg';
import damasHouseDaylightCream from '../assets/images/damas_house_daylight_cream_1795603462882.jpg';
import damasModernRooftopTerrace from '../assets/images/damascus_rooftop_golden_hour.webp';
import damasModernStoneGallery from '../assets/images/damas_modern_stone_gallery_1795603463574.jpg';
import damasOrchardDinner from '../assets/images/damascene_orchard_terrace_1796489919112.jpg';
import damasPalaceBanquet from '../assets/images/palace_hall_damascus_1796831025733.jpg';
import philosophyDamascusArches from '../assets/images/philosophy_damascus_arches_1795017352719.jpg';
import swatchQalamounLimestone from '../assets/images/swatch_qalamoun_limestone_1795017359600.jpg';
import craftEmptyHall from '../assets/images/modern_gallery_florals_1796490426571.jpg';
import craftStudioWorkbench from '../assets/images/modern_atelier_craft_1796490257127.jpg';
import type {
  PlaceItem,
  PreferredVenueOption,
  VenueCapacityFilter,
} from './types';

export const DAMAS_IMAGERY = {
  hero: `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_40fbdr40fbdr40fb_22a62fb1.jpg`,
  philosophyEditorial: philosophyCourtyardDoor,
  damascusCourtyard: damascusCourtyardPortrait,
  cinematicBanner: damascusQuoteJasmine,
  servicesProcessBanner: philosophyDamascusArches,
  aboutClosingBanner: swatchQalamounLimestone,
  detailsFlorals: craftEmptyHall,
  detailsTable: craftStudioWorkbench,
} as const;

export const CAPACITY_FILTERS: VenueCapacityFilter[] = [
  'all',
  '80',
  '150',
  '300',
];

export const PREFERRED_VENUE_OPTIONS: PreferredVenueOption[] = [
  'The Palace Hall',
  'The Glass Atrium',
  'The Damascene House',
  'The Rooftop Terrace',
  'The Orchard Garden',
  'The Stone Gallery',
  'Not sure yet',
];

export const PLACES: PlaceItem[] = [
  {
    id: 'palace-hall',
    name: 'The Palace Hall',
    maxGuests: 60,
    image: damasPalaceBanquet,
    copy: {
      en: {
        name: 'The Palace Hall',
        atmosphere: 'Grand, formal, stone arches',
        capacity: 'Up to 60 guests',
        alt: 'Grand unpeopled historic Damascene palace hall with rounded ablaq stone arches of cream limestone and basalt, carved cedarwood coffered ceiling, traditional timber mashrabiya lattice windows casting afternoon sunlight onto pale stone paving, and sheer ivory silk draped inside an archway',
        specs: {
          seatedVsStanding: '48 seated · 60 reception',
          layout: 'Vaulted limestone hall + adjacent anteroom',
          technical:
            'Dedicated three-phase power, concealed warm lighting rigging in stone niches, indoor acoustics suited to chamber ensemble until 23:30.',
          suitedFor:
            'Intimate private dinners, diplomatic luncheons, formal family milestones',
        },
      },
      ar: {
        name: 'قاعة القصر',
        atmosphere: 'هيبة رسمية، أقواس حجرية شاهقة',
        capacity: 'حتى ٦٠ ضيفاً',
        alt: 'قاعة قصر دمشقي عريق خالية من الأشخاص بأقواس حجرية أبلق من الحجر الكلسي الفاتح والبازلت، وسقف خشبي مزخرف ونوافذ مشربية دمشقية تنفذ منها شمس الظهيرة على بلاط حجري مصقول مع ستائر حرير عاجية منسدلة',
        specs: {
          seatedVsStanding: '٤٨ جلوس · ٦٠ استقبال',
          layout: 'قاعة حجرية مقببة مع صالون استقبال مجاور',
          technical:
            'تغذية كهربائية ثلاثية مستقلة، نقاط تعليق خفية للإضاءة الدافئة في الحنايا الحجرية، وعزل صوتي داخلي يلائم العزف الحي حتى ١١:٣٠ مساءً.',
          suitedFor:
            'مآدب العشاء الخاصة، غداءات دبلوماسية، مناسبات عائلية رسمية',
        },
      },
    },
  },
  {
    id: 'caravanserai-courtyard',
    name: 'The Glass Atrium',
    maxGuests: 300,
    image: `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_fcx6t1fcx6t1fcx6_3a26f379.jpg`,
    copy: {
      en: {
        name: 'The Glass Atrium',
        atmosphere: 'Floor-to-ceiling glass and city light',
        capacity: 'Up to 300 guests',
        alt: 'Sunlit limestone and tall glass hall set with ivory round banquet tables',
        specs: {
          seatedVsStanding: '220 seated · 300 reception',
          layout: 'Double-height glazed pavilion + shaded stone loggia',
          technical:
            'Full architectural trussing allowance, distributed speech reinforcement for panels, dual back-of-house catering bays until 00:00.',
          suitedFor:
            'Institutional galas, cultural forums, flagship brand unveilings',
        },
      },
      ar: {
        name: 'البهو الزجاجي',
        atmosphere: 'زجاج ممتد من الأرض حتى السقف وضوء المدينة',
        capacity: 'حتى ٣٠٠ ضيف',
        alt: 'قاعة من الحجر الكلسي والزجاج العالي مجهزة بموائد كتان عاجية مستديرة',
        specs: {
          seatedVsStanding: '٢٢٠ جلوس · ٣٠٠ استقبال',
          layout: 'بهو زجاجي مزدوج الارتفاع مع رواق حجري مظلّل',
          technical:
            'جاهزية كاملة لتعليق الإضاءة، منظومة صوت موزعة للندوات والخطابات، وممرّات خدمة مزدوجة للضيافة حتى منتصف الليل.',
          suitedFor:
            'الاحتفالات المؤسسية، المنتديات الثقافية، إطلاق العلامات الكبرى',
        },
      },
    },
  },
  {
    id: 'damascene-house',
    name: 'The Damascene House',
    maxGuests: 80,
    image: damasHouseDaylightCream,
    copy: {
      en: {
        name: 'The Damascene House',
        atmosphere: 'Intimate, fountain and jasmine',
        capacity: 'Up to 80 guests',
        alt: 'Sunlit stone courtyard with sheer ivory silk beside an octagonal marble fountain',
        specs: {
          seatedVsStanding: '60 seated · 80 reception',
          layout: 'Covered iwans + open courtyard',
          technical:
            'Concealed garden power drops, warm perimeter lantern & arch washes, acoustic music curfew at 23:00.',
          suitedFor:
            'Private family celebrations, heirloom dinners, quiet salon launches',
        },
      },
      ar: {
        name: 'البيت الدمشقي',
        atmosphere: 'ألفة ونافورة وياسمين',
        capacity: 'حتى ٨٠ ضيفاً',
        alt: 'فناء بيت دمشقي مشمس بستائر حرير عاجية حول بحرة رخامية مثمنة بالياسمين',
        specs: {
          seatedVsStanding: '٦٠ جلوس · ٨٠ استقبال',
          layout: 'إيوانات مسقوفة مع صحن دار مفتوح',
          technical:
            'نقاط تغذية كهربائية مخفية في الأحواض، إضاءة دافئة للأقواس والفوانيس، ومراعاة السكينة الصوتية بعد ١١:٠٠ مساءً.',
          suitedFor:
            'احتفالات العائلة الخاصة، مآدب العشاء الحميمية، إطلاقات الصالون الهادئة',
        },
      },
    },
  },
  {
    id: 'rooftop-terrace',
    name: 'The Rooftop Terrace',
    maxGuests: 120,
    image: damasModernRooftopTerrace,
    copy: {
      en: {
        name: 'The Rooftop Terrace',
        atmosphere: 'City and mountain views',
        capacity: 'Up to 120 guests',
        alt: 'Empty stone rooftop terrace at golden hour above Old Damascus, with warm sunlight along the pale limestone paving, a low sandstone parapet, potted olive trees in terracotta pots, domes and slender minarets beyond, and Mount Qasioun in soft haze beneath a honey-gold and warm peach sky',
        specs: {
          seatedVsStanding: '85 seated · 120 reception',
          layout: 'Open-air limestone deck + sheltered bar loggia',
          technical:
            'Weather-sealed perimeter power, low-glare architectural pin-spotting, directional sound tuned for evening breeze until 23:30.',
          suitedFor:
            'Sunset brand launches, milestone suppers, cocktail receptions',
        },
      },
      ar: {
        name: 'شرفة السطح',
        atmosphere: 'إطلالة على المدينة والجبل',
        capacity: 'حتى ١٢٠ ضيفاً',
        alt: 'شرفة سطح حجرية خالية عند الساعة الذهبية فوق دمشق القديمة، يغمرها ضوء دافئ على البلاط الحجري الفاتح مع سور رملي منخفض وأشجار زيتون في أوانٍ فخارية، وتطل على قباب ومآذن المدينة القديمة وجبل قاسيون في ضباب لطيف تحت سماء ذهبية بلون العسل والخوخ الدافئ',
        specs: {
          seatedVsStanding: '٨٥ جلوس · ١٢٠ استقبال',
          layout: 'شرفة حجرية مفتوحة مع بار وركن مظلّل',
          technical:
            'تمديدات كهربائية محمية للعوامل الجوية، إضاءة موضعية خافتة لا تحجب الأفق، وتوزيع صوتي موجّه حتى ١١:٣٠ مساءً.',
          suitedFor:
            'إطلاق العلامات عند الغروب، عشاوات المناسبات الخاصة، حفلات الاستقبال',
        },
      },
    },
  },
  {
    id: 'orchard-garden',
    name: 'The Orchard Garden',
    maxGuests: 150,
    image: damasOrchardDinner,
    copy: {
      en: {
        name: 'The Orchard Garden',
        atmosphere: 'Olive and citrus trees, lantern light',
        capacity: 'Up to 150 guests',
        alt: 'Sunlit pale limestone orchard terrace with olive and bitter-orange trees beside a still stone reflecting basin, draped sheer ivory silk beneath overhead beams, perforated brass lanterns, and rounded stone garden arches',
        specs: {
          seatedVsStanding: '110 seated · 150 reception',
          layout: 'Shaded olive grove + paved limestone terrace',
          technical:
            'Discreet tree-canopy warm uplighting, silent generator backup, acoustic ensemble & ambient audio until 23:30.',
          suitedFor:
            'Long-table garden suppers, spring family gatherings, botanical showcases',
        },
      },
      ar: {
        name: 'بستان الغوطة',
        atmosphere: 'أشجار زيتون ونارنج على ضوء الفوانيس',
        capacity: 'حتى ١٥٠ ضيفاً',
        alt: 'شرفة بستان حجرية دمشقية مشمسة من الحجر الكلسي الشاحب بين أشجار الزيتون والنارنج، تتوسطها بركة ماء حجرية هادئة وقماش حريري عاجي منسدل وفوانيس نحاسية مخرمة أمام أقواس حجرية مطلة على البستان',
        specs: {
          seatedVsStanding: '١١٠ جلوس · ١٥٠ استقبال',
          layout: 'ظلال أشجار الزيتون والنارنج مع مصطبة حجرية مرصوفة',
          technical:
            'إنارة خفية بين أغصان الأشجار، مولد كهربائي صامت احتياطي، وعزف موسيقي هادئ حتى ١١:٣٠ مساءً.',
          suitedFor:
            'موائد العشاء الطويلة في الحديقة، لقاءات الربيع العائلية، العروض النباتية والعطرية',
        },
      },
    },
  },
  {
    id: 'stone-gallery',
    name: 'The Stone Gallery',
    maxGuests: 100,
    image: damasModernStoneGallery,
    copy: {
      en: {
        name: 'The Stone Gallery',
        atmosphere: 'Quiet, art and conversation',
        capacity: 'Up to 100 guests',
        alt: 'Minimalist pale sandstone gallery with tall glass windows and a stone plinth',
        specs: {
          seatedVsStanding: '65 seated · 100 reception',
          layout: 'Single-level sandstone nave + private preparation wing',
          technical:
            'Gallery-grade track spotlighting (2700K), flush floor power boxes for plinths, crisp room acoustics with flexible evening hours.',
          suitedFor:
            'Perfume & fashion presentations, craft salons, press previews',
        },
      },
      ar: {
        name: 'الرواق الحجري',
        atmosphere: 'هدوء للفن والحوار',
        capacity: 'حتى ١٠٠ ضيف',
        alt: 'رواق حجري رملي بسيط بنوافذ زجاجية طويلة وقاعدة حجرية وسط ضوء الشمس',
        specs: {
          seatedVsStanding: '٦٥ جلوس · ١٠٠ استقبال',
          layout: 'رواق حجري بمستوى واحد مع جناح تحضير خاص',
          technical:
            'كشافات عرض فنية بدرجة لون ٢٧٠٠ كلفن، مخارج أرضية مدمجة للمنصات، ونقاء صوتي داخلي بساعات مسائية مرنة.',
          suitedFor:
            'عروض العطور والأزياء، صالونات الحِرف، المعاينات الصحفية',
        },
      },
    },
  },
];
