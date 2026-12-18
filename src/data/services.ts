import designBlossomArch from '../assets/images/design_blossom_arch.webp';
import hospitalityGardenFoliage from '../assets/images/modern_hospitality_welcome_1796557437614.jpg';
import productionCurtainLadder from '../assets/images/damascene_production_staging_1796555865583.jpg';
import type {
  AlsoAvailableItem,
  BudgetRangeOption,
  Localized,
  ProcessStepItem,
  ServicePillarItem,
  ServiceScopeOption,
} from './types';

export const SERVICE_PILLARS: ServicePillarItem[] = [
  {
    id: 'design',
    eventNature: 'Brand launch',
    image: designBlossomArch,
    copy: {
      en: {
        number: '01',
        title: 'Design',
        alt: 'Hanging floral installation of white blossoms and trailing green branches suspended inside a pale stone archway lit by soft morning daylight from a side window',
        deliverables: [
          'Concept direction and architectural spatial layouts',
          'Place pairing, from courtyards to contemporary spaces',
          'Architectural florals with white jasmine and seasonal branches',
          'Table styling, drapery, and understated lighting composition',
          'Printed stationery, invitations, menus, and physical signage',
        ],
      },
      ar: {
        number: '٠١',
        title: 'التصميم',
        alt: 'تنسيق معلق من الأزهار البيضاء والأغصان الخضراء المتدلية داخل قوس حجري فاتح يغمره ضوء الصباح الناعم من نافذة جانبية',
        deliverables: [
          'الرؤية الإبداعية وتوزيع الفراغ المعماري',
          'اختيار المكان الملائم، من الأفنية التقليدية إلى الفضاءات المعاصرة',
          'تكوينات الأزهار بالياسمين الأبيض والأغصان الموسمية على امتداد الفضاء',
          'تنسيق الموائد والأقمشة والإضاءة الهادئة',
          'المطبوعات والدعوات وقوائم الطعام واللافتات',
        ],
      },
    },
  },
  {
    id: 'production',
    eventNature: 'Official event',
    image: productionCurtainLadder,
    copy: {
      en: {
        number: '02',
        title: 'Production',
        alt: 'Tall rounded pale limestone arches and carved wooden lattice windows in a sunlit hall where sheer ivory silk panels hang from timber beams and discreet brass architectural uplights wash the stone pilasters',
        deliverables: [
          'Place sourcing, site surveys, and suitability checks',
          'Permits coordination, scheduling, and logistics planning',
          'Technical staging, architectural lighting, and acoustic sound',
          'Trusted local suppliers and artisan fabrication alignment',
          'Dedicated on-the-day direction and discreet guest flow team',
        ],
      },
      ar: {
        number: '٠٢',
        title: 'التنفيذ',
        alt: 'قاعة دمشقية بأقواس من الحجر الكلسي الشاحب ونوافذ خشبية مشغولة، تنسدل فيها ألواح حرير عاجي شفافة من السقف الخشبي مع إنارة معمارية دافئة من وحدات نحاسية هادئة عند قواعد الأعمدة',
        deliverables: [
          'البحث عن الأماكن، ومعاينة المواقع، والتحقق من ملاءمتها',
          'تنظيم التصاريح والجدولة والخطة اللوجستية',
          'التجهيز التقني والإضاءة المعمارية والصوتيات المدروسة',
          'التنسيق مع الحرفيين والموردين المحليين الموثوقين',
          'إدارة اليوم الميدانية وتنظيم انسياب الضيوف بهدوء',
        ],
      },
    },
  },
  {
    id: 'hospitality',
    eventNature: 'Celebration',
    image: hospitalityGardenFoliage,
    copy: {
      en: {
        number: '03',
        title: 'Hospitality',
        alt: 'Monolithic honed travertine plinth in a sunlit modern limestone and black-framed glass lounge holding a brushed-brass tray with a clear glass carafe of botanical infusion, two matte-ivory stoneware cups, linen-wrapped parting favors, and fresh white jasmine',
        deliverables: [
          'Seasonal Syrian menus timed to how the evening unfolds',
          'Cardamom coffee, botanical infusions, and artisanal sweets',
          'Live acoustic ensembles and thoughtful pacing',
          'Warm host welcome and attentive concierge care throughout',
          'Wrapped parting favors and thoughtful guest send-offs',
        ],
      },
      ar: {
        number: '٠٣',
        title: 'الضيافة',
        alt: 'قاعدة ترافرتين حجرية مصقولة في صالة عصرية مضيئة من الحجر الكلسي والإطارات الزجاجية السوداء، تحمل صينية نحاسية وإبريقاً زجاجياً بمشروب نباتي وكوبين خزفيين وهدايا وداع ملفوفة بالكتان وياسمين أبيض',
        deliverables: [
          'قوائم طعام شامية موسمية تُقدَّم على إيقاع الحضور والأمسية',
          'قهوة بالهيل، ومشروبات نباتية، وحلويات يدوية دمشقية',
          'فرق موسيقية حية وإيقاع متوازن',
          'استقبال حافل واهتمام مستمر بكل ضيف',
          'تذكارات ملفوفة بعناية ووداع يليق بالمكان',
        ],
      },
    },
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    id: 'brief',
    copy: {
      en: {
        number: '01',
        title: 'Brief',
        description: 'Share your occasion, timing, and preferred scale.',
      },
      ar: {
        number: '٠١',
        title: 'الحجز',
        description: 'شاركنا طبيعة المناسبة، وموعدها، وحجمها التقديري.',
      },
    },
  },
  {
    id: 'venue',
    copy: {
      en: {
        number: '02',
        title: 'Place',
        description: 'We match the occasion to the right place.',
      },
      ar: {
        number: '٠٢',
        title: 'المكان',
        description: 'نصل المناسبة بالمكان الأنسب لها.',
      },
    },
  },
  {
    id: 'design',
    copy: {
      en: {
        number: '03',
        title: 'Design',
        description: 'Light, stone, florals, and pacing take shape together.',
      },
      ar: {
        number: '٠٣',
        title: 'التصميم',
        description: 'يتشكل الضوء والحجر والأزهار وإيقاع الأمسية معاً.',
      },
    },
  },
  {
    id: 'host',
    copy: {
      en: {
        number: '04',
        title: 'Host',
        description: 'Our team carries every arrival to the last farewell.',
      },
      ar: {
        number: '٠٤',
        title: 'الاستضافة',
        description: 'يحمل فريقنا تفاصيل الأمسية من أول وافد حتى الوداع الأخير.',
      },
    },
  },
];

export const ALSO_AVAILABLE: Localized<AlsoAvailableItem[]> = {
  en: [
    {
      title: 'Photo and film',
      description: 'Stills and short films that keep the occasion.',
    },
    {
      title: 'Guest experience design',
      description: 'Arrival, flow and welcome, planned as one journey.',
    },
    {
      title: 'Invitations and signage',
      description: 'Printed pieces made for the place and the occasion.',
    },
    {
      title: 'Music and live performance',
      description: 'Live sound, chosen for the room.',
    },
    {
      title: 'Gifts and favors',
      description: 'Small parting gifts, wrapped by hand.',
    },
  ],
  ar: [
    {
      title: 'التصوير الفوتوغرافي والسينمائي',
      description: 'لقطات ثابتة وأفلام قصيرة تحفظ روح المناسبة.',
    },
    {
      title: 'تصميم تجربة الضيوف',
      description: 'الوصول والانسياب والترحيب، مصاغةً كرحلة واحدة متصلة.',
    },
    {
      title: 'الدعوات واللافتات',
      description: 'مطبوعات مصممة خصيصاً على قياس المكان والمناسبة.',
    },
    {
      title: 'الموسيقى والأداء الحي',
      description: 'أداء موسيقي حي، مختار على قياس المكان.',
    },
    {
      title: 'الهدايا والتذكارات',
      description: 'تذكارات وداع صغيرة، ملفوفة يدوياً بعناية.',
    },
  ],
};

export const SERVICE_SCOPE_OPTIONS: ServiceScopeOption[] = [
  'Full Production',
  'Venue & Hosting Only',
  'Concept & Design Direction',
];

export const BUDGET_RANGE_OPTIONS: BudgetRangeOption[] = [
  'To be discussed',
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $35,000',
  '$35,000+',
];
