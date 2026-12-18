import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { PREFERRED_VENUE_OPTIONS } from '../data/places';
import { GATHERING_TYPES } from '../data/projects';
import {
  BUDGET_RANGE_OPTIONS,
  SERVICE_SCOPE_OPTIONS,
} from '../data/services';
import type {
  BudgetRangeOption,
  EventNature,
  PreferredVenueOption,
  ServiceScopeOption,
} from '../data/types';
import { normalizeDigits } from '../lib/format';
import { LUXURY_EASE } from '../lib/motion';
import { buildPath, shouldHandleClientNav } from '../lib/routing';
import {
  getBodyCopyClass,
  getEditorialLinkClass,
  getSectionHeadingClass,
} from '../lib/typography';
import { DatePicker } from './DatePicker';
import { Reveal } from './Reveal';
import { Select } from './Select';

interface BriefFormProps {
  initialEventNature?: EventNature;
  initialConceptContext?: string;
  initialVenue?: PreferredVenueOption;
  onReturnHome?: () => void;
}

interface ValidationErrors {
  eventNature?: string;
  preferredDate?: string;
  estimatedGuests?: string;
  fullName?: string;
  contact?: string;
}

export function BriefForm({
  initialEventNature = 'Brand launch',
  initialConceptContext = '',
  initialVenue = 'Not sure yet',
  onReturnHome,
}: BriefFormProps) {
  const { lang, isRtl, t } = useLanguage();
  const copy = t.atelier;
  const prefersReducedMotion = useReducedMotion();

  const fieldLabelClass = isRtl
    ? 'damas-field-label block font-arabic text-[16px] font-medium leading-[1.6] tracking-normal text-[#2B211B]/85'
    : 'damas-field-label block font-serif text-[16px] font-medium leading-[1.5] tracking-normal text-[#2B211B]/85';

  const baseFieldClass = isRtl
    ? 'damas-field h-[56px] w-full appearance-none border-0 border-b bg-transparent px-0 font-arabic text-[17px] font-medium leading-[1.6] tracking-normal text-[#2B211B] placeholder:text-[#2B211B]/65'
    : 'damas-field h-[56px] w-full appearance-none border-0 border-b bg-transparent px-0 font-serif text-[20px] font-medium leading-[1.4] tracking-normal text-[#2B211B] placeholder:text-[#2B211B]/65';

  const getInputClass = (hasError?: boolean) =>
    `${baseFieldClass} ${
      hasError ? 'border-[#2B211B]' : 'border-[#2B211B]/25'
    }`;

  const textareaClass = isRtl
    ? 'damas-field min-h-[56px] w-full appearance-none border-0 border-b border-[#2B211B]/25 bg-transparent px-0 py-3 font-arabic text-[17px] font-medium leading-[1.6] tracking-normal text-[#2B211B] placeholder:text-[#2B211B]/65'
    : 'damas-field min-h-[56px] w-full appearance-none border-0 border-b border-[#2B211B]/25 bg-transparent px-0 py-3 font-serif text-[20px] font-medium leading-[1.4] tracking-normal text-[#2B211B] placeholder:text-[#2B211B]/65';

  const errorTextClass = isRtl
    ? 'mt-2 font-arabic text-[16px] font-medium leading-[1.65] tracking-normal text-[#2B211B]/90'
    : 'mt-2 font-serif text-[16px] font-medium leading-[1.5] tracking-normal text-[#2B211B]/90';

  const [eventNature, setEventNature] =
    useState<EventNature>(initialEventNature);
  const [preferredVenue, setPreferredVenue] =
    useState<PreferredVenueOption>(initialVenue);
  const [preferredDate, setPreferredDate] = useState('');
  const [estimatedGuests, setEstimatedGuests] = useState('');
  const [serviceScope, setServiceScope] = useState<ServiceScopeOption>(
    SERVICE_SCOPE_OPTIONS[0]
  );
  const [budgetRange, setBudgetRange] = useState<BudgetRangeOption>(
    BUDGET_RANGE_OPTIONS[0]
  );
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [visionNotes, setVisionNotes] = useState(
    initialConceptContext ? copy.referenceNote(initialConceptContext) : ''
  );
  const [company, setCompany] = useState('');

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const confirmedStatusRef = useRef<HTMLDivElement | null>(null);
  const shouldFocusConfirmedRef = useRef(false);
  const shouldFocusFirstFieldRef = useRef(false);
  const setConfirmedStatusNode = (node: HTMLDivElement | null) => {
    confirmedStatusRef.current = node;
    if (node && shouldFocusConfirmedRef.current) {
      shouldFocusConfirmedRef.current = false;
      window.requestAnimationFrame(() => {
        node.focus({ preventScroll: true });
      });
    }
  };
  const setFirstFieldNode = (
    node: HTMLButtonElement | HTMLSelectElement | null
  ) => {
    if (node && shouldFocusFirstFieldRef.current) {
      shouldFocusFirstFieldRef.current = false;
      window.requestAnimationFrame(() => {
        node.focus();
      });
    }
  };

  useEffect(() => {
    setEventNature(initialEventNature);
  }, [initialEventNature]);

  useEffect(() => {
    setPreferredVenue(initialVenue);
  }, [initialVenue]);

  useEffect(() => {
    if (initialConceptContext) {
      setVisionNotes(copy.referenceNote(initialConceptContext));
    }
  }, [initialConceptContext, copy]);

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
      nextErrors.eventNature = copy.errEventNature;
    }
    if (!preferredDate.trim()) {
      nextErrors.preferredDate = copy.errPreferredDate;
    }
    if (
      !trimmedGuests ||
      !/^\d+$/.test(trimmedGuests) ||
      Number(trimmedGuests) <= 0
    ) {
      nextErrors.estimatedGuests = copy.errEstimatedGuests;
    }
    if (!trimmedName) {
      nextErrors.fullName = copy.errFullName;
    }
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    if (!trimmedContact || (!isValidEmail && contactDigits.length < 8)) {
      nextErrors.contact = copy.errContactRequired;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstId = nextErrors.eventNature
        ? 'brief-gathering-type'
        : nextErrors.preferredDate
          ? 'brief-preferred-date'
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
    shouldFocusConfirmedRef.current = true;
    setIsSubmitted(true);
  };

  const handleResetBrief = () => {
    setEventNature(initialEventNature);
    setPreferredVenue(initialVenue);
    setPreferredDate('');
    setEstimatedGuests('');
    setServiceScope(SERVICE_SCOPE_OPTIONS[0]);
    setBudgetRange(BUDGET_RANGE_OPTIONS[0]);
    setFullName('');
    setContact('');
    setVisionNotes('');
    setCompany('');
    setErrors({});
    shouldFocusFirstFieldRef.current = true;
    setIsSubmitted(false);
    window.requestAnimationFrame(() => {
      const firstField = document.getElementById('brief-gathering-type');
      if (firstField) {
        shouldFocusFirstFieldRef.current = false;
        firstField.focus();
      }
    });
  };

  return (
    <div>
      <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div
              ref={setConfirmedStatusNode}
              key="confirmed-brief"
              role="status"
              aria-live="polite"
              tabIndex={-1}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="mx-auto max-w-md py-8 text-center sm:py-12"
            >
              <h2 className={getSectionHeadingClass(isRtl)}>
                {copy.successHeading}
              </h2>

              <p className={`mt-4 ${getBodyCopyClass(isRtl)}`}>
                {copy.successBody}
              </p>

              <div className="mt-8 flex flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={handleResetBrief}
                  className={`${getEditorialLinkClass(isRtl)} justify-center py-1`}
                >
                  {copy.sendAnotherBrief}
                </button>
                <a
                  href={buildPath('home', lang)}
                  onClick={(e) => {
                    if (shouldHandleClientNav(e) && onReturnHome) {
                      e.preventDefault();
                      onReturnHome();
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === ' ' && onReturnHome) {
                      e.preventDefault();
                      onReturnHome();
                    }
                  }}
                  className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border-0 bg-transparent px-0 py-1 not-italic font-medium text-[#2B211B]/85 no-underline transition-colors duration-300 hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
                    isRtl
                      ? 'font-arabic text-[16px] leading-[1.7]'
                      : 'font-serif text-[16px] leading-[1.5]'
                  }`}
                >
                  {copy.returnHome}
                </a>
              </div>

              <p
                className={
                  isRtl
                    ? 'mt-4 font-arabic text-[16px] font-medium leading-[1.68] tracking-normal text-[#2B211B]/80'
                    : 'mt-4 font-serif text-[16px] font-medium italic leading-[1.58] tracking-normal text-[#2B211B]/80'
                }
              >
                {copy.conceptStudyNote}
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="open-brief-form"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              onSubmit={handleSubmit}
              noValidate
              aria-label={copy.gatheringBriefLabel}
              className="damas-brief-form relative space-y-8 text-start"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
              >
                <label htmlFor="brief-company">{copy.honeypotLabel}</label>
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
              <Reveal delay={40}>
                <h2
                  className={
                    isRtl
                      ? 'font-arabic text-[clamp(1.4rem,1.9vw,1.65rem)] font-normal leading-[1.52] tracking-normal text-[#2B211B]'
                      : 'font-serif text-[clamp(1.7rem,2.2vw,2.05rem)] font-normal leading-[1.22] tracking-normal text-[#2B211B]'
                  }
                >
                  {copy.formHeading}
                </h2>
              </Reveal>

              <Reveal delay={100}>
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="damas-field-group">
                  <label
                    id="brief-gathering-type-label"
                    htmlFor="brief-gathering-type"
                    className={fieldLabelClass}
                  >
                    {copy.gatheringTypeTitle}
                  </label>
                  <Select<EventNature>
                    id="brief-gathering-type"
                    labelId="brief-gathering-type-label"
                    fieldRef={setFirstFieldNode}
                    required
                    ariaInvalid={Boolean(errors.eventNature)}
                    ariaDescribedBy={
                      errors.eventNature
                        ? 'brief-gathering-type-error'
                        : undefined
                    }
                    value={eventNature}
                    options={GATHERING_TYPES.map((gathering) => ({
                      value: gathering,
                      label: copy.gatheringTypes[gathering],
                    }))}
                    onChange={(nextValue) => {
                      setEventNature(nextValue);
                      if (errors.eventNature) {
                        setErrors((prev) => ({
                          ...prev,
                          eventNature: undefined,
                        }));
                      }
                    }}
                  />
                  {errors.eventNature && (
                    <p
                      id="brief-gathering-type-error"
                      role="alert"
                      className={errorTextClass}
                    >
                      {errors.eventNature}
                    </p>
                  )}
                </div>

                <div className="damas-field-group">
                  <label
                    id="brief-preferred-venue-label"
                    htmlFor="brief-preferred-venue"
                    className={fieldLabelClass}
                  >
                    {copy.preferredVenueTitle}
                  </label>
                  <Select<PreferredVenueOption>
                    id="brief-preferred-venue"
                    labelId="brief-preferred-venue-label"
                    value={preferredVenue}
                    options={PREFERRED_VENUE_OPTIONS.map((venueOption) => ({
                      value: venueOption,
                      label: copy.venueOptions[venueOption],
                    }))}
                    onChange={setPreferredVenue}
                  />
                </div>
                </div>
              </Reveal>

              <Reveal delay={165}>
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="damas-field-group">
                  <label
                    id="brief-preferred-date-label"
                    htmlFor="brief-preferred-date"
                    className={fieldLabelClass}
                  >
                    {copy.preferredDateInputLabel}
                  </label>
                  <DatePicker
                    id="brief-preferred-date"
                    labelId="brief-preferred-date-label"
                    required
                    ariaInvalid={Boolean(errors.preferredDate)}
                    ariaDescribedBy={
                      errors.preferredDate
                        ? 'brief-preferred-date-error'
                        : undefined
                    }
                    value={preferredDate}
                    placeholder={copy.preferredDatePlaceholder}
                    onChange={(nextDate) => {
                      setPreferredDate(nextDate);
                      if (errors.preferredDate) {
                        setErrors((prev) => ({
                          ...prev,
                          preferredDate: undefined,
                        }));
                      }
                    }}
                  />
                  {errors.preferredDate && (
                    <p
                      id="brief-preferred-date-error"
                      role="alert"
                      className={errorTextClass}
                    >
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                <div className="damas-field-group">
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
                    aria-required="true"
                    aria-invalid={Boolean(errors.estimatedGuests)}
                    aria-describedby={
                      errors.estimatedGuests
                        ? 'brief-estimated-guests-error'
                        : undefined
                    }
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
                    <p
                      id="brief-estimated-guests-error"
                      role="alert"
                      className={errorTextClass}
                    >
                      {errors.estimatedGuests}
                    </p>
                  )}
                </div>
                </div>
              </Reveal>

              <Reveal delay={230}>
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="damas-field-group">
                  <label
                    id="brief-service-scope-label"
                    htmlFor="brief-service-scope"
                    className={fieldLabelClass}
                  >
                    {copy.serviceScopeLabel}
                  </label>
                  <Select<ServiceScopeOption>
                    id="brief-service-scope"
                    labelId="brief-service-scope-label"
                    value={serviceScope}
                    options={SERVICE_SCOPE_OPTIONS.map((scopeOption) => ({
                      value: scopeOption,
                      label: copy.serviceScopeOptions[scopeOption],
                    }))}
                    onChange={setServiceScope}
                  />
                </div>

                <div className="damas-field-group">
                  <label
                    id="brief-budget-range-label"
                    htmlFor="brief-budget-range"
                    className={fieldLabelClass}
                  >
                    {copy.budgetRangeLabel}
                  </label>
                  <Select<BudgetRangeOption>
                    id="brief-budget-range"
                    labelId="brief-budget-range-label"
                    value={budgetRange}
                    options={BUDGET_RANGE_OPTIONS.map((budgetOption) => ({
                      value: budgetOption,
                      label: copy.budgetRangeOptions[budgetOption],
                    }))}
                    onChange={setBudgetRange}
                  />
                </div>
                </div>
              </Reveal>

              <Reveal delay={295}>
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="damas-field-group">
                  <label htmlFor="brief-full-name" className={fieldLabelClass}>
                    {copy.fullNameLabel}
                  </label>
                  <input
                    id="brief-full-name"
                    type="text"
                    required
                    aria-required="true"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? 'brief-full-name-error' : undefined
                    }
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
                    className={`mt-1 ${getInputClass(Boolean(errors.fullName))}`}
                  />
                  {errors.fullName && (
                    <p
                      id="brief-full-name-error"
                      role="alert"
                      className={errorTextClass}
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="damas-field-group">
                  <label htmlFor="brief-contact" className={fieldLabelClass}>
                    {copy.contactLabel}
                  </label>
                  <input
                    id="brief-contact"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.contact)}
                    aria-describedby={
                      errors.contact ? 'brief-contact-error' : undefined
                    }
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
                    className={`mt-1 ${getInputClass(Boolean(errors.contact))}`}
                  />
                  {errors.contact && (
                    <p
                      id="brief-contact-error"
                      role="alert"
                      className={errorTextClass}
                    >
                      {errors.contact}
                    </p>
                  )}
                </div>
                </div>
              </Reveal>

              <Reveal delay={355}>
                <div className="damas-field-group">
                  <label htmlFor="brief-notes" className={fieldLabelClass}>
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
              </Reveal>

              <Reveal delay={410}>
                <div className="pt-2">
                  <button
                    type="submit"
                    aria-label={copy.sendBriefAria}
                    className={`inline-flex min-h-[48px] min-w-[44px] cursor-pointer items-center justify-center rounded-none border-0 bg-[#2B211B] px-8 py-3.5 text-[#FBF8F3] transition-all duration-300 hover:bg-[#3A2D24] hover:text-[#DFC496] active:scale-[0.985] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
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
                        ? 'mt-3 font-arabic text-[16px] font-medium leading-[1.68] tracking-normal text-[#2B211B]/80'
                        : 'mt-3 font-serif text-[16px] font-medium italic leading-[1.58] tracking-normal text-[#2B211B]/80'
                    }
                  >
                    {copy.conceptStudyNote}
                  </p>
                </div>
              </Reveal>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    );
}
