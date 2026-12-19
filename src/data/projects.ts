import modernAtriumForum from '../assets/images/modern_atrium_forum_1795784645178.jpg';
import modernGallerySalon from '../assets/images/modern_gallery_salon_1795784643436.jpg';
import modernGardenSoiree from '../assets/images/modern_garden_soiree_1795784645902.jpg';
import modernRooftopSupper from '../assets/images/modern_rooftop_supper_1795784644175.jpg';
import rooftopBrandLaunch from '../assets/images/rooftop_launch_evening_1795784037291.jpg';
import type {
  EventNature,
  PortfolioCategory,
  ProjectCategory,
  ProjectItem,
} from './types';

export const PROJECT_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Launches',
  'Official',
  'Celebrations',
];

export const GATHERING_TYPES: EventNature[] = [
  'Brand launch',
  'Official event',
  'Celebration',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'launch-terrace-collection',
    category: 'Launches',
    eventNature: 'Brand launch',
    venue: 'The Rooftop Terrace',
    leadImage: rooftopBrandLaunch,
    copy: {
      en: {
        title: 'Rooftop Brand Launch',
        season: 'Autumn',
        leadAlt:
          'Limestone rooftop terrace at sunset with draped plinths, amber vessels, and jasmine',
        summary: 'A brand presentation above the city, shaped by the light.',
        guestCount: '90 guests',
        brief:
          'A regional lifestyle label commissioned a sunset unveiling tuned to autumn dusk over Mount Qasioun. The brief prioritized effortless mingling, product discovery, and a seamless shift from daylight into candlelit evening.',
        direction:
          'Low sand-toned limestone tables framed draped silk runs and seasonal white jasmine arrangements along the parapet. Concealed amber washes rose gradually at dusk alongside curated acoustic sets and passed Levantine small plates.',
        scope: [
          'Terrace Scenography',
          'Seasonal Florals',
          'Dusk Lighting Cue',
          'Guest Flow',
        ],
      },
      ar: {
        title: 'إطلاق علامة على الشرفة',
        season: 'الخريف',
        leadAlt:
          'شرفة حجرية عند الغروب مطلة على دمشق مع حرير عاجي وقوارير عنبرية وياسمين',
        summary: 'عرض علامة فوق المدينة، يصوغه الضوء.',
        guestCount: '٩٠ ضيفاً',
        brief:
          'كلّفتنا علامة إقليمية بتنظيم حفل إطلاق عند الغروب ينسجم مع ألوان الخريف وإطلالة جبل قاسيون. ركّز المطلوب على سلاسة الترحيب وإبراز المعروضات مع انتقال ناعم من ضوء النهار إلى وهج الشموع.',
        direction:
          'امتدّت طاولات الحجر الرملي المنخفضة بمفارش الكتان وياسمين الخريف على طول الشرفة المطلة. تصاعدت الإضاءة العنبرية الخفية عند الغسق بمصاحبة موسيقى هادئة ومقبلات شامية منتقاة.',
        scope: [
          'سينوغرافيا الشرفة',
          'تنسيق الأزهار',
          'تدرج إنارة الغسق',
          'إدارة حركة الضيوف',
        ],
      },
    },
  },
  {
    id: 'official-courtyard-symposium',
    category: 'Official',
    eventNature: 'Official event',
    venue: 'The Glass Atrium',
    leadImage: `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_fcx6t1fcx6t1fcx6_3a26f379.jpg`,
    copy: {
      en: {
        title: 'Institutional Gala',
        season: 'Spring',
        leadAlt:
          'Sunlit limestone and tall glass hall set with ivory round banquet tables',
        summary: 'An institutional event shaped around the room.',
        guestCount: '240 guests',
        brief:
          'An international cultural institution required a formal spring dinner balancing diplomatic protocol with genuine Damascene warmth. Seating sightlines, clear speech acoustics, and dignified service pacing were essential.',
        direction:
          'Circular ivory linen tables radiated symmetrically across the pale stone floor beneath warm architectural uplighting on the glass bays. Hand-poured amber tapers, sculptural jasmine runners, and synchronized service kept the 240-guest room poised.',
        scope: [
          'Protocol Seating',
          'Speech Acoustics',
          'Table Scenography',
          'Full Production',
        ],
      },
      ar: {
        title: 'حفل مؤسسي',
        season: 'الربيع',
        leadAlt:
          'مائدة كتان عاجي مضاءة بالشموع بجانب بحرة مثمنة تحت أقواس الأبلق والنارنج',
        summary: 'مناسبة مؤسسية صُمّمت حول القاعة.',
        guestCount: '٢٤٠ ضيفاً',
        brief:
          'احتاجت مؤسسة ثقافية دولية إلى عشاء ربيعي رسمي يوازن بين البروتوكول الدبلوماسي ودفء الضيافة الدمشقية. كان الوضوح البصري والسمعي وانسيابية الخدمة من الأولويات الأساسية للمساء.',
        direction:
          'توزّعت موائد الكتان العاجي الدائرية بتناظر فوق الحجر الكلسي تحت إنارة معمارية دافئة على الواجهات الزجاجية. وحافظت شموع العسل وتنسيقات الياسمين والخدمة المتزامنة على رصانة القاعة وهدوئها.',
        scope: [
          'تخطيط البروتوكول',
          'المنظومة الصوتية',
          'تنسيق الموائد',
          'الإنتاج الكامل',
        ],
      },
    },
  },
  {
    id: 'launch-design-salon',
    category: 'Launches',
    eventNature: 'Brand launch',
    venue: 'The Stone Gallery',
    leadImage: modernGallerySalon,
    copy: {
      en: {
        title: 'Design & Craft Salon',
        season: 'Autumn',
        leadAlt:
          'Guests conversing inside a sunlit sandstone gallery beside ceramic pedestals and citrus drinks',
        summary: 'A sunlit salon of craft, hospitality and live conversation.',
        guestCount: '75 guests',
        brief:
          'Ceramicists, architects, and patrons gathered for a daytime design salon introducing a limited Damascus craft edition. The host wanted an open studio atmosphere encouraging conversation around the objects themselves.',
        direction:
          'Sandstone pedestals showcased stoneware vessels bathed in crisp natural daylight through the tall gallery bays. Guests moved between artisan tables with cardamom coffee, cold citrus infusions, and a moderated afternoon dialogue.',
        scope: [
          'Exhibition Layout',
          'Spatial Styling',
          'Daylight Curation',
          'Artisan Hospitality',
        ],
      },
      ar: {
        title: 'صالون التصميم والحِرف',
        season: 'الخريف',
        leadAlt:
          'ضيوف يتحاورون في استقبال رواق دمشقي مشمس بجانب قطع خزفية ومشروبات حمضيات',
        summary: 'صالون مشمس للحِرف والضيافة والحوار الحي.',
        guestCount: '٧٥ ضيفاً',
        brief:
          'التقى خزفيون ومعماريون ومقتنون في صالون نهاري لتقديم إصدار محدود من الحِرف الدمشقية. أراد الداعي أجواءً تشبه الاستوديو المفتوح لتشجيع الحوار المباشر حول القطع الفنية.',
        direction:
          'احتضنت قواعد الحجر الرملي أواني الخزف وسط ضوء النهار الطبيعي المتسلل عبر النوافذ الطويلة. تنقّل الضيوف بين طاولات الحرفيين مع القهوة العربية ومشروبات الحمضيات وحوار ظهيرة ميسّر.',
        scope: [
          'تخطيط العرض',
          'التنسيق الجمالي',
          'توجيه الضوء الطبيعي',
          'ضيافة الصالون',
        ],
      },
    },
  },
  {
    id: 'celebration-rooftop-supper',
    category: 'Celebrations',
    eventNature: 'Celebration',
    venue: 'The Rooftop Terrace',
    leadImage: modernRooftopSupper,
    copy: {
      en: {
        title: 'Milestone Rooftop Supper',
        season: 'Spring',
        leadAlt:
          'Guests dining at twilight on a modern limestone rooftop overlooking city lights',
        summary: 'A lively rooftop table overlooking the dusk skyline.',
        guestCount: '80 guests',
        brief:
          'A family hosted an intimate spring milestone dinner above the city for close friends and visiting relatives. They wanted the table to feel generous and celebratory without formal stiffness.',
        direction:
          'Two long timber-and-travertine tables dressed in raw linen ran parallel to the city lights under hand-blown glass lanterns. Warm string-trio melodies and shared seasonal dishes carried conversation softly past midnight.',
        scope: [
          'Long-Table Design',
          'Lantern Lighting',
          'Live Ensemble',
          'Private Hospitality',
        ],
      },
      ar: {
        title: 'عشاء شرفة في مناسبة خاصة',
        season: 'الربيع',
        leadAlt:
          'ضيوف يتعشون عند الغسق على شرفة حجرية حديثة مطلة على أضواء المدينة',
        summary: 'مائدة نابضة بالحياة على الشرفة مطلة على أفق الغسق.',
        guestCount: '٨٠ ضيفاً',
        brief:
          'استضافت عائلة عشاءً احتفالياً حميماً فوق المدينة للأصدقاء المقربين والأقارب الزائرين. أرادت العائلة مائدة عامرة تنبض بالفرح والترحيب دون رسمية متكلّفة.',
        direction:
          'امتدّت مائدتان طويلتان من الخشب والترافرتين بالكتان الطبيعي بمحاذاة أضواء المدينة تحت فوانيس الزجاج المنفوخ. ورافقت الألحان الوترية الدافئة والأطباق الموسمية المشتركة الأحاديث حتى منتصف الليل.',
        scope: [
          'تصميم المائدة الطويلة',
          'إنارة الفوانيس',
          'فرقة موسيقية حية',
          'الضيافة الخاصة',
        ],
      },
    },
  },
  {
    id: 'official-atrium-forum',
    category: 'Official',
    eventNature: 'Official event',
    venue: 'The Glass Atrium',
    leadImage: modernAtriumForum,
    copy: {
      en: {
        title: 'Contemporary Cultural Forum',
        season: 'Autumn',
        leadAlt:
          'Guests conversing inside a tall limestone and glass atrium under dusk architectural light',
        summary: 'Modern civic dialogue framed by glass, stone and evening light.',
        guestCount: '180 guests',
        brief:
          'A civic foundation convened regional writers, curators, and institutional partners for an autumn symposium and evening reception. Moving gracefully from panel dialogue to informal conversation required disciplined spatial zoning.',
        direction:
          'A sculpted acoustic backdrop and warm directional wash anchored the speaking stage without interrupting the atrium sightlines. Following the talk, dimmable perimeter warmth opened the adjoining stone loggia as evening atmosphere unfolded.',
        scope: [
          'Stage & Audio Design',
          'Spatial Zoning',
          'Architectural Lighting',
          'Institutional Hosting',
        ],
      },
      ar: {
        title: 'ملتقى ثقافي معاصر',
        season: 'الخريف',
        leadAlt:
          'ضيوف يتحاورون داخل بهو معاصر من الزجاج والحجر الكلسي في إضاءة الغسق',
        summary: 'حوار مدني معاصر يؤطره الزجاج والحجر وضوء المساء.',
        guestCount: '١٨٠ ضيفاً',
        brief:
          'جمعت مؤسسة مدنية كتّاباً وقيّمين فنيين وشركاء مؤسسيين في ملتقى واستقبال خريفي. تطلّب الانتقال السلس من الجلسة الحوارية إلى الاستقبال تقسيماً دقيقاً للفضاء.',
        direction:
          'ارتكزت المنصة على خلفية صوتية هادئة وإضاءة موجّهة حافظت على امتداد البصر في البهو الزجاجي. وعقب الحوار، انفتح الرواق الحجري المجاور بإنارة خافتة لحوارات هادئة بين الضيوف.',
        scope: [
          'تصميم المنصة والصوت',
          'توزيع المساحات',
          'الإضاءة المعمارية',
          'الاستضافة المؤسسية',
        ],
      },
    },
  },
  {
    id: 'celebration-garden-soiree',
    category: 'Celebrations',
    eventNature: 'Celebration',
    venue: 'The Orchard Garden',
    leadImage: modernGardenSoiree,
    copy: {
      en: {
        title: 'Evening Garden Gathering',
        season: 'Spring',
        leadAlt:
          'Guests conversing at twilight in an olive garden around a travertine table',
        summary: 'Evening atmosphere unfolding in a stone-and-olive garden.',
        guestCount: '110 guests',
        brief:
          'Hosts wished to welcome three generations under ancient olive trees for an anniversary supper after dark. Natural fragrance, comfortable garden seating, and gentle lighting were paramount.',
        direction:
          'Brass courtyard lanterns hung low among citrus branches above travertine tables scattered with olive sprigs and warm amber tapers. Discreet canopy uplighting and dusk hospitality carried the night in serenity.',
        scope: [
          'Garden Architecture',
          'Brass & Amber Glow',
          'Acoustic Curation',
          'Service Choreography',
        ],
      },
      ar: {
        title: 'سهرة مسائية في الحديقة',
        season: 'الربيع',
        leadAlt:
          'ضيوف يتحاورون عند الغسق في حديقة زيتون حول طاولة ترافرتين وفوانيس مضاءة',
        summary: 'أمسية تنسج أجواءها بعد الغروب في حديقة من الحجر والزيتون.',
        guestCount: '١١٠ ضيوف',
        brief:
          'رغب المضيفون في استقبال ثلاثة أجيال تحت أشجار الزيتون المعمرة لعشاء ذكرى ربيعي هادئ. كان العبير الطبيعي وراحة الجلوس والإنارة اللطيفة في صلب التصميم.',
        direction:
          'تدلّت الفوانيس النحاسية بين أغصان النارنج فوق طاولات الترافرتين المزدانة بأغصان الزيتون وشموع العسل. ومنحت الإنارة الخفية بين الشجر وخدمة الشاي والحلويات السهرةَ طابعاً هادئاً.',
        scope: [
          'هندسة الحديقة',
          'فوانيس النحاس والشمع',
          'الإعداد الصوتي',
          'إيقاع الخدمة',
        ],
      },
    },
  },
];
