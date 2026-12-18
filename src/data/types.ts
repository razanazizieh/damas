export type Language = 'en' | 'ar';

export interface Localized<T> {
  en: T;
  ar: T;
}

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

export type BriefOrigin = 'venues' | 'portfolio';

export type EventNature =
  | 'Brand launch'
  | 'Official event'
  | 'Celebration';

export type PreferredVenueOption =
  | 'The Palace Hall'
  | 'The Glass Atrium'
  | 'The Damascene House'
  | 'The Rooftop Terrace'
  | 'The Orchard Garden'
  | 'The Stone Gallery'
  | 'Not sure yet';

type VenueKey = Exclude<PreferredVenueOption, 'Not sure yet'>;

export type PortfolioCategory =
  | 'All'
  | 'Launches'
  | 'Official'
  | 'Celebrations';

export type ProjectCategory = Exclude<PortfolioCategory, 'All'>;

export type VenueCapacityFilter = 'all' | '80' | '150' | '300';

export type ServiceScopeOption =
  | 'Full Production'
  | 'Venue & Hosting Only'
  | 'Concept & Design Direction';

export type BudgetRangeOption =
  | 'To be discussed'
  | 'Under $5,000'
  | '$5,000 – $15,000'
  | '$15,000 – $35,000'
  | '$35,000+';

interface PlaceSpecsCopy {
  seatedVsStanding: string;
  layout: string;
  technical: string;
  suitedFor: string;
}

interface PlaceCopy {
  name: string;
  atmosphere: string;
  capacity: string;
  alt: string;
  specs: PlaceSpecsCopy;
}

export interface PlaceItem {
  id: string;
  name: VenueKey;
  maxGuests: number;
  image: string;
  copy: Localized<PlaceCopy>;
}

interface ProjectCopy {
  title: string;
  season: string;
  leadAlt: string;
  summary: string;
  guestCount: string;
  brief: string;
  direction: string;
  scope: string[];
}

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  eventNature: EventNature;
  venue: PreferredVenueOption;
  leadImage: string;
  leadObjectPosition?: string;
  copy: Localized<ProjectCopy>;
}

interface ServicePillarCopy {
  number: string;
  title: string;
  alt: string;
  deliverables: string[];
}

export interface ServicePillarItem {
  id: string;
  eventNature: EventNature;
  image: string;
  copy: Localized<ServicePillarCopy>;
}

interface ProcessStepCopy {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStepItem {
  id: string;
  copy: Localized<ProcessStepCopy>;
}

export interface AlsoAvailableItem {
  title: string;
  description: string;
}

interface FaqCopy {
  question: string;
  answer: string;
}

export interface FaqItem {
  id: string;
  copy: Localized<FaqCopy>;
}

interface PageMetaEntry {
  title: string;
  description: string;
}

interface SocialLinkItem {
  id: string;
  label: string;
  href: string;
}

interface LegalSection {
  eyebrow: string;
  heading: string;
  body: string;
}

export interface TranslationDictionary {
  brandMark: string;
  site: {
    alternateBrandMark: string;
    locality: string;
    countryCode: string;
    email: string;
    phone: string;
    whatsappHref: string;
  };
  nav: {
    skipToContent: string;
    menu: string;
    closeMenuAria: string;
    openMenuAria: string;
    homeAria: string;
    navPrimaryAria: string;
    langToggle: string;
    langToggleAria: string;
    startBriefAria: string;
    navDestinationAria: (label: string) => string;
    venues: string;
    portfolio: string;
    services: string;
    studio: string;
    atelier: string;
    atelierMobile?: string;
  };
  pageMeta: Record<PageId, PageMetaEntry>;
  home: {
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
    courtyardsEyebrow: string;
    courtyardsTitleBefore: string;
    courtyardsTitleAccent: string;
    carouselAriaLabel: string;
    carouselSlideAria: (index: number, total: number) => string;
    houseCardAria: (name: string, line: string) => string;
    seeAllPlaces: string;
    seeAllPlacesAria: string;
    selectedWorkEyebrow: string;
    selectedWorkTitleBefore: string;
    selectedWorkTitleAccent: string;
    seeAllWork: string;
    seeAllWorkAria: string;
    quoteLines: readonly [string, string];
    closingCta: string;
    closingCtaAria: string;
    threeKindsEyebrow: string;
    threeKinds: {
      category: ProjectCategory;
      title: string;
      description: string;
      ctaLabel: string;
      alt: string;
    }[];
  };
  venues: {
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    subtitle: string;
    inspectVenueCta: string;
    inspectVenueAria: (name: string) => string;
    closeDossier: string;
    closeDossierAria: string;
    prevPlaceLabel: string;
    nextPlaceLabel: string;
    specsCapacityLabel: string;
    specsLayoutLabel: string;
    specsTechnicalLabel: string;
    specsSuitedForLabel: string;
    requestVenueCta: string;
    requestVenueAria: (name: string) => string;
    closingHeadingBefore: string;
    closingHeadingAccent: string;
    closingHeadingSuffix: string;
    closingCta: string;
    closingCtaAria: string;
    capacityFilterLabel: string;
    capacityFilterAria: (label: string) => string;
    capacityFilters: Record<VenueCapacityFilter, string>;
  };
  portfolio: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    subtitle: string;
    briefLabel: string;
    directionLabel: string;
    scopeLabel: string;
    venueLabel: string;
    seasonLabel: string;
    guestsLabel: string;
    viewStudy: string;
    viewStudyAria: (title: string) => string;
    closeStudy: string;
    closeStudyAria: string;
    prevStudyLabel: string;
    nextStudyLabel: string;
    countLabel: (count: number) => string;
    metaSeparator: string;
    planSimilar: string;
    planSimilarAria: (title: string) => string;
    categoriesLabel: string;
    categoryTabAria: (categoryLabel: string) => string;
    closingEyebrow: string;
    closingHeading: string;
    closingCta: string;
    closingCtaAria: string;
    categories: Record<PortfolioCategory, string>;
    rowCategoryLabels: Record<ProjectCategory, string>;
  };
  services: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    subtitle: string;
    description: string;
    processBefore: string;
    processAccent: string;
    alsoAvailableLabel: string;
    closingHeadingBefore: string;
    closingHeadingAccent: string;
    closingHeadingSuffix: string;
    closingCta: string;
    closingCtaAria: string;
  };
  studio: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    subtitle: string;
    courtyardAlt: string;
    aboutEyebrow: string;
    aboutHeadingBefore: string;
    aboutHeadingAccent: string;
    aboutPara1: string;
    aboutPara2: string;
    reachLine: string;
    startBrief: string;
    closingBriefAria: string;
    howWeHostHeading: string;
    principles: { index: string; title: string; copy: string }[];
    detailsEyebrow: string;
    detailsHeadingBefore: string;
    detailsHeadingAccent: string;
    detailsBody: string;
    detailsFloralsAlt: string;
    detailsTableAlt: string;
    closingEyebrow: string;
    closingHeadingBefore: string;
    closingHeadingAccent: string;
    closingHeadingSuffix: string;
  };
  atelier: {
    backToPlaces: string;
    backToWork: string;
    returnHome: string;
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    introParagraph: string;
    addressLabel: string;
    addressValue: string;
    reachLabel: string;
    reachValue: string;
    directDeskLabel: string;
    hoursLabel: string;
    hoursValue: string;
    successHeading: string;
    successBody: string;
    sendAnotherBrief: string;
    referenceNote: (conceptTitle: string) => string;
    gatheringBriefLabel: string;
    honeypotLabel: string;
    formHeading: string;
    gatheringTypeTitle: string;
    preferredVenueTitle: string;
    preferredDateInputLabel: string;
    preferredDatePlaceholder: string;
    datePicker: {
      months: readonly string[];
      weekdaysShort: readonly string[];
      weekdaysFull: readonly string[];
      prevYearAria: string;
      nextYearAria: string;
      prevMonthAria: string;
      nextMonthAria: string;
      flexibleLabel: string;
      specificDateLabel: string;
      backToMonthsLabel: string;
      dialogAria: string;
      monthsGridAria: string;
      daysGridAria: string;
      todayLabel: string;
      clearLabel: string;
      clearAria: string;
    };
    estimatedGuestsInputLabel: string;
    estimatedGuestsPlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    notesTitle: string;
    errEventNature: string;
    errPreferredDate: string;
    errEstimatedGuests: string;
    errFullName: string;
    errContactRequired: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    notesPlaceholder: string;
    sendBrief: string;
    sendBriefAria: string;
    conceptStudyNote: string;
    replyNote: string;
    emailDeskAria: string;
    whatsappLabel: string;
    whatsappDeskLabel: string;
    whatsappPrefill: string;
    whatsappAria: string;
    serviceScopeLabel: string;
    serviceScopeOptions: Record<ServiceScopeOption, string>;
    budgetRangeLabel: string;
    budgetRangeOptions: Record<BudgetRangeOption, string>;
    gatheringTypes: Record<EventNature, string>;
    venueOptions: Record<PreferredVenueOption, string>;
    afterNoteBody: string;
    faqEyebrow: string;
    faqExpandSymbol: string;
    faqCollapseSymbol: string;
  };
  footer: {
    tagline: string;
    locationsTitle: string;
    reach: string;
    address: string;
    hours: string;
    emailAria: string;
    whatsappLabel: string;
    whatsappAria: string;
    socialTitle: string;
    socialLinks: SocialLinkItem[];
    socialLinkAria: (label: string) => string;
    copyright: string;
    studyNote: string;
    privacyLabel: string;
    termsLabel: string;
  };
  legal: {
    privacyEyebrow: string;
    privacyTitleBefore: string;
    privacyTitleAccent: string;
    privacySubtitle: string;
    privacyDescription: string;
    privacySections: LegalSection[];
    termsEyebrow: string;
    termsTitleBefore: string;
    termsTitleAccent: string;
    termsSubtitle: string;
    termsDescription: string;
    termsSections: LegalSection[];
    returnHome: string;
    returnHomeAria: string;
    notFoundEyebrow: string;
    notFoundTitleBefore: string;
    notFoundTitleAccent: string;
    notFoundBody: string;
  };
}
