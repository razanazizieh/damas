import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import {
  type EventNature,
  type PageId,
  type PreferredVenueOption,
} from '../data/damasData';
import { ATELIER_COPY } from '../data/translations';
import { PageHero } from './PageHero';
import { Reveal } from './Reveal';

interface AtelierPageProps {
  initialEventNature?: EventNature;
  initialConceptContext?: string;
  initialVenue?: PreferredVenueOption;
  onNavigate?: (page: PageId) => void;
}

const GATHERING_TYPES: EventNature[] = [
  'Brand launch',
  'Official event',
  'Celebration',
];

const VENUE_OPTIONS: PreferredVenueOption[] = [
  'The Palace Hall',
  'The Glass Atrium',
  'The Damascene House',
  'The Rooftop Terrace',
  'The Orchard Garden',
  'The Stone Gallery',
  'Not sure yet',
];

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ValidationErrors {
  eventNature?: string;
  estimatedGuests?: string;
  fullName?: string;
  contact?: string;
}

function normalizeDigits(value: string): string {
  return value.replace(/[٠-٩]/g, (d) =>
    String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))
  );
}

export function AtelierPage({
  initialEventNature = 'Brand launch',
  initialConceptContext = '',
  initialVenue = 'Not sure yet',
  onNavigate: _onNavigate,
}: AtelierPageProps) {
  const { lang, isRtl } = useLanguage();
  const copy = ATELIER_COPY[lang];
  const prefersReducedMotion = useReducedMotion();

  const accentClass = isRtl
    ? 'font-arabic-accent tracking-normal'
    : 'font-normal italic';

  const introParagraph = isRtl
    ? 'شاركنا ملامح اللقاء الذي تطمح إليه.'
    : 'Share the essentials of your gathering.';

  const eyebrowLabelClass = isRtl
    ? 'font-arabic text-[15px] font-semibold leading-[1.68] tracking-normal text-[#2B211B]/80'
    : 'font-serif text-[13px] font-semibold leading-[1.5] tracking-[0.18em] uppercase text-[#2B211B]/80';

  const fieldLabelClass = isRtl
    ? 'block font-arabic text-[16px] font-medium leading-[1.6] tracking-normal text-[#2B211B]/85'
    : 'block font-serif text-[16px] font-medium leading-[1.5] tracking-normal text-[#2B211B]/85';

  const baseFieldClass = isRtl
    ? 'h-[56px] w-full appearance-none rounded-none border-0 border-b bg-transparent px-0 font-arabic text-[17px] font-medium leading-[1.6] tracking-normal text-[#2B211B] shadow-none ring-0 transition-colors duration-300 placeholder:text-[#2B211B]/60 focus:border-[#2B211B] focus:ring-0 focus:outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B]'
    : 'h-[56px] w-full appearance-none rounded-none border-0 border-b bg-transparent px-0 font-serif text-[20px] font-medium leading-[1.4] tracking-normal text-[#2B211B] shadow-none ring-0 transition-colors duration-300 placeholder:text-[#2B211B]/60 focus:border-[#2B211B] focus:ring-0 focus:outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B]';

  const getInputClass = (hasError?: boolean) =>
    `${baseFieldClass} ${
      hasError ? 'border-[#2B211B]' : 'border-[#2B211B]/45'
    }`;

  const textareaClass = isRtl
    ? 'min-h-[56px] w-full appearance-none rounded-none border-0 border-b border-[#2B211B]/45 bg-transparent px-0 py-3 font-arabic text-[17px] font-medium leading-[1.6] tracking-normal text-[#2B211B] shadow-none ring-0 transition-colors duration-300 placeholder:text-[#2B211B]/60 focus:border-[#2B211B] focus:ring-0 focus:outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B]'
    : 'min-h-[56px] w-full appearance-none rounded-none border-0 border-b border-[#2B211B]/45 bg-transparent px-0 py-3 font-serif text-[20px] font-medium leading-[1.4] tracking-normal text-[#2B211B] shadow-none ring-0 transition-colors duration-300 placeholder:text-[#2B211B]/60 focus:border-[#2B211B] focus:ring-0 focus:outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B]';

  const getSelectClass = (hasError?: boolean) =>
    `${getInputClass(hasError)} cursor-pointer ${
      isRtl ? 'pl-8 pr-0' : 'pr-8 pl-0'
    }`;

  const errorTextClass = isRtl
    ? 'mt-2 font-arabic text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/85'
    : 'mt-2 font-serif text-[16px] font-medium leading-[1.5] tracking-normal text-[#2B211B]/85';

  const [eventNature, setEventNature] =
    useState<EventNature>(initialEventNature);
  const [preferredVenue, setPreferredVenue] =
    useState<PreferredVenueOption>(initialVenue);
  const [preferredDate, setPreferredDate] = useState('');
  const [estimatedGuests, setEstimatedGuests] = useState('');
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [visionNotes, setVisionNotes] = useState(
    initialConceptContext
      ? isRtl
        ? `مرجع: ${initialConceptContext}.`
        : `Reference: ${initialConceptContext}.`
      : ''
  );
  const [company, setCompany] = useState('');

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [faqForceVisible, setFaqForceVisible] = useState(false);
  const [faqItemsVisible, setFaqItemsVisible] = useState<
    Record<number, boolean>
  >({});
  const confirmedHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const faqSectionRef = useRef<HTMLDivElement | null>(null);
  const faqItemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const checkFaqViewport = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const sectionEl = faqSectionRef.current;
      if (sectionEl) {
        const rect = sectionEl.getBoundingClientRect();
        if (rect.top < vh && rect.bottom > 0) {
          setFaqForceVisible(true);
        }
      }

      const visibleNow: number[] = [];
      faqItemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh && rect.bottom > 0) {
          visibleNow.push(idx);
        }
      });

      if (visibleNow.length > 0) {
        setFaqItemsVisible((prev) => {
          const next = { ...prev };
          let changed = false;
          for (const idx of visibleNow) {
            if (!next[idx]) {
              next[idx] = true;
              changed = true;
            }
          }
          return changed ? next : prev;
        });
      }
    };

    checkFaqViewport();
    const rafId = window.requestAnimationFrame(checkFaqViewport);
    const fallbackTimer = window.setTimeout(() => {
      setFaqForceVisible(true);
    }, 1500);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fallbackTimer);
    };
  }, [lang]);

  useEffect(() => {
    setEventNature(initialEventNature);
  }, [initialEventNature]);

  useEffect(() => {
    setPreferredVenue(initialVenue);
  }, [initialVenue]);

  useEffect(() => {
    if (initialConceptContext) {
      setVisionNotes(
        isRtl
          ? `مرجع: ${initialConceptContext}.`
          : `Reference: ${initialConceptContext}.`
      );
    }
  }, [initialConceptContext, isRtl]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (company.trim() !== '') {
      return;
    }

    const trimmedGuests = normalizeDigits(estimatedGuests.trim());
    const trimmedName = fullName.trim();
    const trimmedContact = contact.trim();
    const contactDigits = normalizeDigits(trimmedContact).replace(/\D/g, '');
    const nextErrors: ValidationErrors = {};

    if (!eventNature) {
      nextErrors.eventNature = isRtl
        ? 'يرجى اختيار طبيعة اللقاء'
        : 'Please choose a gathering type';
    }
    if (!trimmedGuests || !/^\d+$/.test(trimmedGuests) || Number(trimmedGuests) <= 0) {
      nextErrors.estimatedGuests = isRtl
        ? 'يرجى إدخال عدد الضيوف رقماً'
        : 'Please enter a number of guests';
    }
    if (!trimmedName) {
      nextErrors.fullName = isRtl
        ? 'يرجى إضافة اسمك'
        : 'Please add your name';
    }
    if (!trimmedContact || (!trimmedContact.includes('@') && contactDigits.length < 8)) {
      nextErrors.contact = isRtl
        ? 'يرجى إضافة بريد إلكتروني صحيح أو رقم واتساب'
        : 'Please add a valid email or WhatsApp number';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstId = nextErrors.eventNature
        ? 'brief-gathering-type'
        : nextErrors.estimatedGuests
          ? 'brief-estimated-guests'
          : nextErrors.fullName
            ? 'brief-full-name'
            : 'brief-contact';
      window.requestAnimationFrame(() => {
        document.getElementById(firstId)?.focus();
      });
      return;
    }

    setErrors({});
    setIsSubmitted(true);

    window.requestAnimationFrame(() => {
      confirmedHeadingRef.current?.focus({ preventScroll: true });
    });
  };

  const handleResetBrief = () => {
    setEventNature(initialEventNature);
    setPreferredVenue(initialVenue);
    setPreferredDate('');
    setEstimatedGuests('');
    setFullName('');
    setContact('');
    setVisionNotes('');
    setCompany('');
    setErrors({});
    setIsSubmitted(false);
  };

  const detailValueClass = isRtl
    ? 'mt-1.5 font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
    : 'mt-1.5 font-serif text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/90 md:text-[18px]';

  return (
    <div>
      <PageHero
        eyebrow={copy.eyebrow}
        title={
          <>
            {copy.titleBefore}
            <span
              className={`${accentClass} ${
                isRtl ? 'leading-[1.6]' : 'leading-[1.15]'
              } text-[#2B211B]`}
            >
              {copy.titleAccent}
            </span>
          </>
        }
        description={introParagraph}
        footnote={copy.replyNote}
      />

      <section className="bg-[#FBF8F3] py-[96px] md:py-[144px]">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-14">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Al-Malki Studio Details */}
            <aside className="order-2 space-y-8 text-start md:order-1 lg:col-span-5">
              <Reveal variant="stagger" staggerMs={100} className="space-y-8">
                <div>
                  <p className={eyebrowLabelClass}>{copy.addressLabel}</p>
                  <p className={detailValueClass}>{copy.addressValue}</p>
                </div>

                <div>
                  <p className={eyebrowLabelClass}>{copy.reachLabel}</p>
                  <p className={detailValueClass}>{copy.reachValue}</p>
                </div>

                <div>
                  <p className={eyebrowLabelClass}>{copy.directDeskLabel}</p>
                  <div className="mt-1.5 flex flex-col items-start gap-1">
                    <a
                      href="mailto:hello@damas.studio"
                      dir="ltr"
                      aria-label={copy.emailDeskAria}
                      className={`inline-flex min-h-[38px] items-center font-serif not-italic font-semibold text-[#2B211B] no-underline transition-colors duration-300 hover:text-[#2B211B]/75 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B] ${
                        isRtl
                          ? 'text-[17px] leading-[1.75]'
                          : 'text-[17px] leading-[1.6]'
                      }`}
                    >
                      hello@damas.studio
                    </a>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                      <span
                        dir="ltr"
                        className={`font-serif font-medium text-[#2B211B]/90 ${
                          isRtl
                            ? 'text-[16px] leading-[1.75] md:text-[18px]'
                            : 'text-[16px] leading-[1.6] md:text-[18px]'
                        }`}
                      >
                        +963 11 334 8920
                      </span>
                      <a
                        href="https://wa.me/963113348920"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={copy.whatsappAria}
                        className={`inline-flex min-h-[38px] items-center not-italic font-semibold text-[#2B211B] no-underline transition-colors duration-300 hover:text-[#2B211B]/75 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B] ${
                          isRtl
                            ? 'font-arabic text-[17px] leading-[1.75]'
                            : 'font-serif text-[17px] leading-[1.6]'
                        }`}
                      >
                        {copy.whatsappLabel}
                      </a>
                    </div>
                  </div>
                </div>

                <div>
                  <p className={eyebrowLabelClass}>{copy.hoursLabel}</p>
                  <p className={detailValueClass}>{copy.hoursValue}</p>
                </div>

                <div className="pt-6">
                  <p
                    className={
                      isRtl
                        ? 'max-w-[38ch] font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                        : 'max-w-[38ch] font-serif text-[16px] font-medium italic leading-[1.65] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                    }
                  >
                    {copy.afterNoteBody}
                  </p>
                </div>
              </Reveal>
            </aside>

            {/* Right Column: Brief Panel */}
            <div aria-live="polite" className="order-1 text-start md:order-2 lg:col-span-7">
              <Reveal variant="text" delay={0.1}>
                <div className="rounded-none bg-[#FFFFFF] p-8 shadow-[0_20px_60px_rgba(43,33,27,0.06)] sm:p-[56px]">
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      key="confirmed-brief"
                      initial={
                        prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }
                      }
                      animate={{ opacity: 1 }}
                      exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.6, ease: LUXURY_EASE }}
                      className="mx-auto max-w-md py-8 text-center sm:py-12"
                    >
                      <h2
                        ref={confirmedHeadingRef}
                        tabIndex={-1}
                        className={
                          isRtl
                            ? 'font-arabic text-[30px] font-normal leading-[1.35] tracking-normal text-[#2B211B] sm:text-[34px]'
                            : 'font-serif text-[36px] font-normal leading-[1.2] tracking-normal text-[#2B211B]'
                        }
                      >
                        {isRtl ? 'شكراً لك.' : 'Thank you.'}
                      </h2>

                      <p
                        className={
                          isRtl
                            ? 'mt-4 font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                            : 'mt-4 font-serif text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                        }
                      >
                        {isRtl
                          ? 'لقد استلمنا تفاصيل مناسبتك وسنرد عليك خلال يومَي عمل.'
                          : 'We have received your brief and will reply within two working days.'}
                      </p>

                      <div className="mt-8">
                        <button
                          type="button"
                          onClick={handleResetBrief}
                          className={`inline-flex min-h-[44px] cursor-pointer items-center border-0 bg-transparent px-0 py-1 font-semibold text-[#2B211B] underline decoration-[#2B211B]/45 underline-offset-4 transition-colors duration-300 hover:text-[#2B211B]/75 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B] ${
                            isRtl
                              ? 'font-arabic text-[17px] leading-[1.7]'
                              : 'font-serif text-[17px] leading-[1.5]'
                          }`}
                        >
                          {isRtl ? 'أرسل طلباً آخر' : 'Send another brief'}
                        </button>
                      </div>

                      <p
                        className={
                          isRtl
                            ? 'mt-4 font-arabic text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/80'
                            : 'mt-4 font-serif text-[16px] font-medium italic leading-[1.55] tracking-normal text-[#2B211B]/80'
                        }
                      >
                        {copy.conceptStudyNote}
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="open-brief-form"
                      initial={
                        prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }
                      }
                      animate={{ opacity: 1 }}
                      exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      onSubmit={handleSubmit}
                      noValidate
                      aria-label={copy.gatheringBriefLabel}
                      className="relative space-y-8 text-start"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                      >
                        <label htmlFor="brief-company">Company</label>
                        <input
                          id="brief-company"
                          name="company"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                        />
                      </div>
                      <h2
                        className={
                          isRtl
                            ? 'font-arabic text-[26px] font-normal leading-[1.45] tracking-normal text-[#2B211B]'
                            : 'font-serif text-[30px] font-normal leading-[1.25] tracking-normal text-[#2B211B]'
                        }
                      >
                        {copy.formHeading}
                      </h2>

                      {/* Gathering type & Preferred venue */}
                      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="brief-gathering-type"
                              className={fieldLabelClass}
                            >
                              {copy.gatheringTypeTitle}
                            </label>
                            <div className="relative mt-1">
                              <select
                                id="brief-gathering-type"
                                required
                                aria-invalid={Boolean(errors.eventNature)}
                                value={eventNature}
                                onChange={(e) => {
                                  setEventNature(e.target.value as EventNature);
                                  if (errors.eventNature) {
                                    setErrors((prev) => ({
                                      ...prev,
                                      eventNature: undefined,
                                    }));
                                  }
                                }}
                                className={getSelectClass(
                                  Boolean(errors.eventNature)
                                )}
                              >
                                {GATHERING_TYPES.map((gathering) => (
                                  <option
                                    key={gathering}
                                    value={gathering}
                                    className="bg-[#FFFFFF] text-[#2B211B]"
                                  >
                                    {copy.gatheringTypes[gathering]}
                                  </option>
                                ))}
                              </select>
                              <span
                                aria-hidden="true"
                                className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#2B211B]/85 ${
                                  isRtl ? 'left-0' : 'right-0'
                                }`}
                              >
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 16 16"
                                  fill="none"
                                >
                                  <path
                                    d="M3.5 6L8 10.5L12.5 6"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </span>
                            </div>
                            {errors.eventNature && (
                              <p role="alert" className={errorTextClass}>
                                {errors.eventNature}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="brief-preferred-venue"
                              className={fieldLabelClass}
                            >
                              {copy.preferredVenueTitle}
                            </label>
                            <div className="relative mt-1">
                              <select
                                id="brief-preferred-venue"
                                value={preferredVenue}
                                onChange={(e) =>
                                  setPreferredVenue(
                                    e.target.value as PreferredVenueOption
                                  )
                                }
                                className={getSelectClass(false)}
                              >
                                {VENUE_OPTIONS.map((venueOption) => (
                                  <option
                                    key={venueOption}
                                    value={venueOption}
                                    className="bg-[#FFFFFF] text-[#2B211B]"
                                  >
                                    {copy.venueOptions[venueOption]}
                                  </option>
                                ))}
                              </select>
                              <span
                                aria-hidden="true"
                                className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#2B211B]/85 ${
                                  isRtl ? 'left-0' : 'right-0'
                                }`}
                              >
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 16 16"
                                  fill="none"
                                >
                                  <path
                                    d="M3.5 6L8 10.5L12.5 6"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </span>
                            </div>
                          </div>
                      </div>

                      {/* Preferred date & Estimated guests */}
                      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="brief-preferred-date"
                              className={fieldLabelClass}
                            >
                              {copy.preferredDateInputLabel}
                            </label>
                            <input
                              id="brief-preferred-date"
                              type="text"
                              value={preferredDate}
                              onChange={(e) => setPreferredDate(e.target.value)}
                              placeholder={copy.preferredDatePlaceholder}
                              className={`mt-1 ${getInputClass(false)}`}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="brief-estimated-guests"
                              className={fieldLabelClass}
                            >
                              {copy.estimatedGuestsInputLabel}
                            </label>
                            <input
                              id="brief-estimated-guests"
                              type="text"
                              inputMode="numeric"
                              required
                              aria-invalid={Boolean(errors.estimatedGuests)}
                              value={estimatedGuests}
                              onChange={(e) => {
                                setEstimatedGuests(e.target.value);
                                if (errors.estimatedGuests) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    estimatedGuests: undefined,
                                  }));
                                }
                              }}
                              placeholder={copy.estimatedGuestsPlaceholder}
                              className={`mt-1 ${getInputClass(
                                Boolean(errors.estimatedGuests)
                              )}`}
                            />
                            {errors.estimatedGuests && (
                              <p role="alert" className={errorTextClass}>
                                {errors.estimatedGuests}
                              </p>
                            )}
                          </div>
                      </div>

                      {/* Your name & Contact */}
                      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="brief-full-name"
                              className={fieldLabelClass}
                            >
                              {copy.fullNameLabel}
                            </label>
                            <input
                              id="brief-full-name"
                              type="text"
                              required
                              autoComplete="name"
                              aria-invalid={Boolean(errors.fullName)}
                              value={fullName}
                              onChange={(e) => {
                                setFullName(e.target.value);
                                if (errors.fullName) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    fullName: undefined,
                                  }));
                                }
                              }}
                              placeholder={copy.fullNamePlaceholder}
                              className={`mt-1 ${getInputClass(
                                Boolean(errors.fullName)
                              )}`}
                            />
                            {errors.fullName && (
                              <p role="alert" className={errorTextClass}>
                                {errors.fullName}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="brief-contact"
                              className={fieldLabelClass}
                            >
                              {copy.contactLabel}
                            </label>
                            <input
                              id="brief-contact"
                              type="text"
                              required
                              aria-invalid={Boolean(errors.contact)}
                              value={contact}
                              onChange={(e) => {
                                setContact(e.target.value);
                                if (errors.contact) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    contact: undefined,
                                  }));
                                }
                              }}
                              placeholder={copy.contactPlaceholder}
                              className={`mt-1 ${getInputClass(
                                Boolean(errors.contact)
                              )}`}
                            />
                            {errors.contact && (
                              <p role="alert" className={errorTextClass}>
                                {errors.contact}
                              </p>
                            )}
                          </div>
                      </div>

                      {/* Notes on the evening */}
                      <div>
                          <label
                            htmlFor="brief-notes"
                            className={fieldLabelClass}
                          >
                            {copy.notesTitle}
                          </label>
                          <textarea
                            id="brief-notes"
                            rows={2}
                            value={visionNotes}
                            onChange={(e) => setVisionNotes(e.target.value)}
                            placeholder={copy.notesPlaceholder}
                            className={`mt-1 resize-none ${textareaClass}`}
                          />
                      </div>

                      {/* Primary Submit Button (#2B211B background, #FBF8F3 ivory text) */}
                      <div className="pt-2">
                        <button
                          type="submit"
                          aria-label={copy.sendBriefAria}
                          className={`inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-none border-0 bg-[#2B211B] px-8 py-3.5 text-[#FBF8F3]/95 transition-colors duration-300 hover:bg-[#2B211B]/90 hover:text-[#FBF8F3] focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B] ${
                            isRtl
                              ? 'font-arabic text-[17px] leading-[1.6] font-medium'
                              : 'font-serif text-[17px] leading-[1.4] font-medium tracking-[0.02em]'
                          }`}
                        >
                          {copy.sendBrief}
                        </button>
                        <p
                          className={
                            isRtl
                              ? 'mt-3 font-arabic text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/80'
                              : 'mt-3 font-serif text-[16px] font-medium italic leading-[1.55] tracking-normal text-[#2B211B]/80'
                          }
                        >
                          {copy.conceptStudyNote}
                        </p>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
                </div>
              </Reveal>
            </div>
          </div>

          {/* 4-item FAQ accordion directly underneath (96px below the panel, zero borders/boxes) */}
          <div ref={faqSectionRef} className="mt-[96px] max-w-3xl text-start">
            <Reveal variant="text" delay={0} immediate={faqForceVisible}>
              <p className={`${eyebrowLabelClass} mb-7`}>{copy.faqEyebrow}</p>
            </Reveal>

            <div className="space-y-[28px]">
              {copy.faqItems.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                const isItemForced =
                  faqForceVisible || Boolean(faqItemsVisible[idx]);
                return (
                  <div
                    key={item.question}
                    ref={(el) => {
                      faqItemRefs.current[idx] = el;
                    }}
                  >
                    <Reveal
                      variant="text"
                      delay={isItemForced ? 0 : idx * 0.1}
                      immediate={isItemForced}
                    >
                    <h3>
                      <button
                        type="button"
                        id={`faq-question-${idx}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${idx}`}
                        onClick={() =>
                          setOpenFaqIndex((prev) =>
                            prev === idx ? null : idx
                          )
                        }
                        className={`flex min-h-[44px] w-full cursor-pointer items-baseline justify-between gap-6 border-0 bg-transparent px-0 py-1 text-start font-normal not-italic tracking-normal transition-colors duration-300 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#2B211B] ${
                          isRtl
                            ? 'font-arabic text-[20px] leading-[1.6]'
                            : 'font-serif text-[24px] leading-[1.35]'
                        } ${
                          isOpen
                            ? 'text-[#2B211B]'
                            : 'text-[#2B211B]/88 hover:text-[#2B211B]'
                        }`}
                      >
                        <span>{item.question}</span>
                        <span
                          aria-hidden="true"
                          className="shrink-0 font-serif text-[24px] font-normal leading-none text-[#2B211B]"
                        >
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-answer-${idx}`}
                      role="region"
                      aria-labelledby={`faq-question-${idx}`}
                      className={`grid transition-[grid-template-rows] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p
                          className={`max-w-[640px] pt-3 pb-1 transition-[opacity,transform] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                            isOpen
                              ? 'translate-y-0 opacity-100'
                              : '-translate-y-1.5 opacity-0'
                          } ${
                            isRtl
                              ? 'font-arabic text-[16px] font-medium leading-[1.75] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                              : 'font-serif text-[16px] font-medium leading-[1.7] tracking-normal text-[#2B211B]/90 md:text-[18px]'
                          }`}
                        >
                          {item.answer}
                        </p>
                      </div>
                    </div>
                    </Reveal>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
