import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useMediaQuery } from '../hooks/useMediaQuery';
import {
  buildDayMatrix,
  formatLocalizedDate,
  formatLocalizedNumber,
  formatLocalizedYear,
  getDaysInMonth,
  MONTH_GRID_ROWS,
  parseDateValue,
} from '../lib/date';
import { LUXURY_EASE } from '../lib/motion';

interface DatePickerProps {
  id: string;
  labelId?: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  required?: boolean;
  ariaInvalid?: boolean;
  ariaDescribedBy?: string;
}

type PickerView = 'months' | 'days';

export function DatePicker({
  id,
  labelId,
  value,
  placeholder,
  onChange,
  required = false,
  ariaInvalid = false,
  ariaDescribedBy,
}: DatePickerProps) {
  const { lang, isRtl, t } = useLanguage();
  const dp = t.atelier.datePicker;
  const prefersReducedMotion = useReducedMotion();
  const isMobileSheet = useMediaQuery('(max-width: 639px)');

  const today = useMemo(() => new Date(), []);
  const todayYear = today.getFullYear();
  const todayMonth = today.getMonth();
  const todayDate = today.getDate();

  const parsed = useMemo(() => parseDateValue(value), [value]);

  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    if (!parsed) return;
    const localized = formatLocalizedDate(parsed, lang);
    if (localized !== value) {
      onChangeRef.current(localized);
    }
  }, [lang, parsed, value]);

  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<PickerView>('months');
  const [viewYear, setViewYear] = useState<number>(todayYear);
  const [viewMonth, setViewMonth] = useState<number>(todayMonth);
  const [focusedMonth, setFocusedMonth] = useState<number>(todayMonth);
  const [focusedDay, setFocusedDay] = useState<number>(todayDate);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const monthButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dayButtonRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const dialogId = `${id}-dialog`;
  const valueId = `${id}-value`;
  const headerId = `${id}-header`;

  const isMonthDisabled = (year: number, month: number): boolean =>
    year < todayYear || (year === todayYear && month < todayMonth);

  const isDayDisabled = (year: number, month: number, day: number): boolean =>
    year < todayYear ||
    (year === todayYear &&
      (month < todayMonth || (month === todayMonth && day < todayDate)));

  const clampMonthForYear = (year: number, month: number): number => {
    if (year <= todayYear && month < todayMonth) return todayMonth;
    return Math.max(0, Math.min(11, month));
  };

  const clampDayForMonth = (
    year: number,
    month: number,
    day: number
  ): number => {
    const maxDay = getDaysInMonth(year, month);
    const minDay = year === todayYear && month === todayMonth ? todayDate : 1;
    return Math.max(minDay, Math.min(maxDay, day));
  };

  const focusMonthCell = (monthIdx: number) => {
    window.requestAnimationFrame(() => {
      monthButtonRefs.current[monthIdx]?.focus();
    });
  };

  const focusDayCell = (dayNum: number) => {
    window.requestAnimationFrame(() => {
      dayButtonRefs.current[dayNum]?.focus();
    });
  };

  const openPicker = () => {
    let initialYear = todayYear;
    let initialMonth = todayMonth;
    let initialDay = todayDate;

    if (parsed && (parsed.kind === 'month' || parsed.kind === 'day')) {
      if (!isMonthDisabled(parsed.year, parsed.month)) {
        initialYear = parsed.year;
        initialMonth = parsed.month;
        if (parsed.kind === 'day') {
          initialDay = clampDayForMonth(parsed.year, parsed.month, parsed.day);
        } else {
          initialDay = clampDayForMonth(parsed.year, parsed.month, 1);
        }
      }
    }

    setView('months');
    setViewYear(initialYear);
    setViewMonth(initialMonth);
    setFocusedMonth(initialMonth);
    setFocusedDay(initialDay);
    setIsOpen(true);
    focusMonthCell(initialMonth);
  };

  const closePicker = (returnFocus: boolean) => {
    setIsOpen(false);
    if (returnFocus) {
      window.requestAnimationFrame(() => {
        triggerRef.current?.focus();
      });
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  const handleSelectMonth = (monthIdx: number) => {
    if (isMonthDisabled(viewYear, monthIdx)) return;
    onChange(
      formatLocalizedDate(
        { kind: 'month', year: viewYear, month: monthIdx },
        lang
      )
    );
    closePicker(true);
  };

  const handleSelectDay = (dayNum: number) => {
    if (isDayDisabled(viewYear, viewMonth, dayNum)) return;
    onChange(
      formatLocalizedDate(
        { kind: 'day', year: viewYear, month: viewMonth, day: dayNum },
        lang
      )
    );
    closePicker(true);
  };

  const handleSelectFlexible = () => {
    onChange(formatLocalizedDate({ kind: 'flexible' }, lang));
    closePicker(true);
  };

  const handleClear = () => {
    onChange('');
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const switchToDayView = () => {
    const targetYear = viewYear;
    const targetMonth = clampMonthForYear(viewYear, focusedMonth);
    let targetDay = clampDayForMonth(targetYear, targetMonth, 1);

    if (
      parsed?.kind === 'day' &&
      !isDayDisabled(parsed.year, parsed.month, parsed.day) &&
      parsed.year === targetYear &&
      parsed.month === targetMonth
    ) {
      targetDay = parsed.day;
    }

    dialogRef.current?.focus({ preventScroll: true });
    setViewYear(targetYear);
    setViewMonth(targetMonth);
    setFocusedDay(targetDay);
    setView('days');
    focusDayCell(targetDay);
  };

  const switchToMonthView = () => {
    const targetMonth = clampMonthForYear(viewYear, viewMonth);
    dialogRef.current?.focus({ preventScroll: true });
    setFocusedMonth(targetMonth);
    setView('months');
    focusMonthCell(targetMonth);
  };

  const canGoPrevYear = viewYear > todayYear;
  const canGoPrevMonth =
    viewYear > todayYear || (viewYear === todayYear && viewMonth > todayMonth);

  const goYear = (delta: number) => {
    const nextYear = viewYear + delta;
    if (nextYear < todayYear) return;
    const nextFocused = clampMonthForYear(nextYear, focusedMonth);
    setViewYear(nextYear);
    setViewMonth(nextFocused);
    setFocusedMonth(nextFocused);
  };

  const goMonth = (delta: number) => {
    const target = new Date(viewYear, viewMonth + delta, 1);
    const nextYear = target.getFullYear();
    const nextMonth = target.getMonth();
    if (isMonthDisabled(nextYear, nextMonth)) return;
    const nextFocused = clampDayForMonth(nextYear, nextMonth, focusedDay);
    setViewYear(nextYear);
    setViewMonth(nextMonth);
    setFocusedDay(nextFocused);
  };

  const handleTriggerKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (
      e.key === 'Enter' ||
      e.key === ' ' ||
      e.key === 'ArrowDown' ||
      e.key === 'ArrowUp'
    ) {
      e.preventDefault();
      if (!isOpen) {
        openPicker();
      } else {
        focusMonthCell(focusedMonth);
      }
      return;
    }

    if (e.key === 'Escape' && isOpen) {
      e.preventDefault();
      e.stopPropagation();
      closePicker(true);
    }
  };

  const handleContainerKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape' && isOpen) {
      e.preventDefault();
      e.stopPropagation();
      closePicker(true);
    }
  };

  const handleMonthKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    monthIdx: number
  ) => {
    let targetYear = viewYear;
    let targetMonth = monthIdx;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const step = isRtl ? -1 : 1;
      targetMonth = monthIdx + step;
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const step = isRtl ? 1 : -1;
      targetMonth = monthIdx + step;
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      targetMonth = monthIdx + 3;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      targetMonth = monthIdx - 3;
    } else if (e.key === 'Home') {
      e.preventDefault();
      targetMonth = viewYear === todayYear ? todayMonth : 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      targetMonth = 11;
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      if (!canGoPrevYear) return;
      targetYear = viewYear - 1;
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      targetYear = viewYear + 1;
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSelectMonth(monthIdx);
      return;
    } else {
      return;
    }

    if (targetMonth < 0) {
      if (targetYear > todayYear) {
        targetYear -= 1;
        targetMonth += 12;
      } else {
        targetMonth = todayMonth;
      }
    } else if (targetMonth > 11) {
      targetYear += 1;
      targetMonth -= 12;
    }

    if (isMonthDisabled(targetYear, targetMonth)) {
      if (targetYear < todayYear) {
        targetYear = todayYear;
      }
      targetMonth = todayMonth;
    }

    setViewYear(targetYear);
    setViewMonth(targetMonth);
    setFocusedMonth(targetMonth);
    focusMonthCell(targetMonth);
  };

  const handleDayKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    dayNum: number
  ) => {
    const totalDays = getDaysInMonth(viewYear, viewMonth);
    let nextDate: Date | null = null;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextDate = new Date(viewYear, viewMonth, dayNum + (isRtl ? -1 : 1));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      nextDate = new Date(viewYear, viewMonth, dayNum + (isRtl ? 1 : -1));
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      nextDate = new Date(viewYear, viewMonth, dayNum + 7);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      nextDate = new Date(viewYear, viewMonth, dayNum - 7);
    } else if (e.key === 'Home') {
      e.preventDefault();
      const targetDay = clampDayForMonth(viewYear, viewMonth, 1);
      setFocusedDay(targetDay);
      focusDayCell(targetDay);
      return;
    } else if (e.key === 'End') {
      e.preventDefault();
      setFocusedDay(totalDays);
      focusDayCell(totalDays);
      return;
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      if (!canGoPrevMonth) return;
      const prevTarget = new Date(viewYear, viewMonth - 1, dayNum);
      const prevYear = prevTarget.getFullYear();
      const prevMonth = prevTarget.getMonth();
      const clamped = clampDayForMonth(prevYear, prevMonth, dayNum);
      setViewYear(prevYear);
      setViewMonth(prevMonth);
      setFocusedDay(clamped);
      focusDayCell(clamped);
      return;
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      const nextTarget = new Date(viewYear, viewMonth + 1, 1);
      const nextYear = nextTarget.getFullYear();
      const nextMonth = nextTarget.getMonth();
      const clamped = clampDayForMonth(nextYear, nextMonth, dayNum);
      setViewYear(nextYear);
      setViewMonth(nextMonth);
      setFocusedDay(clamped);
      focusDayCell(clamped);
      return;
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSelectDay(dayNum);
      return;
    } else {
      return;
    }

    if (!nextDate) return;
    const ny = nextDate.getFullYear();
    const nm = nextDate.getMonth();
    const nd = nextDate.getDate();

    if (isDayDisabled(ny, nm, nd)) {
      return;
    }

    setViewYear(ny);
    setViewMonth(nm);
    setFocusedDay(nd);
    focusDayCell(nd);
  };

  const dayRows = useMemo(
    () => buildDayMatrix(viewYear, viewMonth, isRtl),
    [viewYear, viewMonth, isRtl]
  );

  const monthRows = MONTH_GRID_ROWS;

  const triggerBaseClass = isRtl
    ? 'damas-field h-[56px] w-full appearance-none border-0 border-b bg-transparent font-arabic text-[18px] font-medium leading-[1.6] tracking-normal'
    : 'damas-field h-[56px] w-full appearance-none border-0 border-b bg-transparent font-serif text-[18px] font-medium leading-[1.4] tracking-normal';

  const hasSelection = Boolean(value);

  const triggerClass = `${triggerBaseClass} cursor-pointer ${
    ariaInvalid || isOpen ? 'border-[#2B211B]' : 'border-[#2B211B]/25'
  } ${hasSelection ? 'text-[#2B211B]' : 'text-[#2B211B]/65'} ${
    hasSelection
      ? isRtl
        ? 'pl-[76px] pr-0'
        : 'pr-[76px] pl-0'
      : isRtl
        ? 'pl-8 pr-0'
        : 'pr-8 pl-0'
  }`;

  const textLinkClass = `inline-flex min-h-[44px] sm:min-h-[36px] cursor-pointer items-center border-0 bg-transparent px-2 py-1 not-italic no-underline font-semibold tracking-normal text-[#2B211B] transition-colors duration-500 hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
    isRtl
      ? 'font-arabic text-[15px] leading-[1.65]'
      : 'font-serif text-[15px] leading-[1.45]'
  }`;

  const popupAnimation = prefersReducedMotion
    ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 1, y: 0 } }
    : isMobileSheet
      ? { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 24 } }
      : { initial: { opacity: 0, y: -6 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -6 } };

  const popupClass = isMobileSheet
    ? 'fixed inset-x-0 bottom-0 z-50 w-full rounded-t-[12px] rounded-b-none border-0 bg-[#FFFFFF] px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-[0_-12px_40px_rgba(43,33,27,0.14)] outline-none'
    : 'absolute start-0 top-full z-30 mt-2 w-[348px] max-w-[calc(100vw-3rem)] rounded-[4px] border-0 bg-[#FFFFFF] p-5 shadow-[0_14px_40px_rgba(43,33,27,0.12)] outline-none';

  const displayValue = parsed ? formatLocalizedDate(parsed, lang) : value;

  return (
    <div
      ref={containerRef}
      className="relative mt-1"
      onKeyDown={handleContainerKeyDown}
      onBlur={() => {
        window.requestAnimationFrame(() => {
          if (
            containerRef.current &&
            !containerRef.current.contains(document.activeElement)
          ) {
            setIsOpen(false);
          }
        });
      }}
    >
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={isOpen ? dialogId : undefined}
        aria-labelledby={labelId ? `${labelId} ${valueId}` : undefined}
        aria-required={required ? 'true' : undefined}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedBy}
        onClick={() => {
          if (isOpen) {
            closePicker(false);
          } else {
            openPicker();
          }
        }}
        onKeyDown={handleTriggerKeyDown}
        className={`flex items-center justify-between text-start ${triggerClass}`}
      >
        <span id={valueId} className="truncate">
          {displayValue || placeholder}
        </span>
      </button>

      {hasSelection && (
        <button
          type="button"
          aria-label={dp.clearAria}
          onClick={handleClear}
          className={`absolute top-1/2 inline-flex h-[44px] sm:h-[36px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2px] border-0 bg-transparent px-1.5 text-[#2B211B]/72 transition-colors duration-300 hover:text-[#2B211B] focus-visible:outline-2 focus-visible:outline-offset-[2px] focus-visible:outline-[#8A6A3A] ${
            isRtl
              ? 'left-6 font-arabic text-[13px] font-normal leading-none'
              : 'right-6 font-serif text-[14px] font-medium leading-none'
          }`}
        >
          {dp.clearLabel}
        </button>
      )}

      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#8A6A3A] ${
          isRtl ? 'left-0' : 'right-0'
        }`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
        >
          <rect
            x="2"
            y="3.25"
            width="12"
            height="10.75"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M5.25 1.75V4.25M10.75 1.75V4.25M2.25 6.75H13.75"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <AnimatePresence>
        {isOpen && (
          <>
            {isMobileSheet && (
              <motion.div
                aria-hidden="true"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.18,
                  ease: LUXURY_EASE,
                }}
                onClick={() => closePicker(true)}
                className="fixed inset-0 z-40 bg-[#2B211B]/25"
              />
            )}

            <motion.div
              ref={dialogRef}
              id={dialogId}
              role="dialog"
              aria-modal={isMobileSheet ? 'true' : undefined}
              aria-label={dp.dialogAria}
              tabIndex={-1}
              initial={popupAnimation.initial}
              animate={popupAnimation.animate}
              exit={popupAnimation.exit}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.18,
                ease: LUXURY_EASE,
              }}
              className={popupClass}
            >
              <AnimatePresence mode="wait" initial={false}>
                {view === 'months' ? (
                  <motion.div
                    key="months-view"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 4 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: -4 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.16,
                      ease: LUXURY_EASE,
                    }}
                  >
                  <div className="mb-4 flex items-center justify-between">
                    <button
                      type="button"
                      disabled={!canGoPrevYear}
                      aria-label={dp.prevYearAria}
                      onClick={() => goYear(-1)}
                      className={`inline-flex h-[44px] w-[44px] sm:h-[36px] sm:w-[36px] items-center justify-center rounded-[2px] border-0 bg-transparent text-[#2B211B] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[2px] focus-visible:outline-[#8A6A3A] ${
                        canGoPrevYear
                          ? 'cursor-pointer hover:bg-[#F1EADF]'
                          : 'cursor-not-allowed opacity-30'
                      }`}
                    >
                      <svg
                        aria-hidden="true"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className={isRtl ? 'rotate-180' : undefined}
                      >
                        <path
                          d="M9.75 3.5L5.25 8L9.75 12.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <span
                      id={headerId}
                      aria-live="polite"
                      className={
                        isRtl
                          ? 'font-arabic text-[18px] font-normal leading-none tracking-normal text-[#2B211B]'
                          : 'font-serif text-[19px] font-medium leading-none tabular-nums tracking-normal text-[#2B211B]'
                      }
                    >
                      {formatLocalizedYear(viewYear, lang)}
                    </span>

                    <button
                      type="button"
                      aria-label={dp.nextYearAria}
                      onClick={() => goYear(1)}
                      className="inline-flex h-[44px] w-[44px] sm:h-[36px] sm:w-[36px] cursor-pointer items-center justify-center rounded-[2px] border-0 bg-transparent text-[#2B211B] transition-colors duration-150 hover:bg-[#F1EADF] focus-visible:outline-2 focus-visible:outline-offset-[2px] focus-visible:outline-[#8A6A3A]"
                    >
                      <svg
                        aria-hidden="true"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className={isRtl ? 'rotate-180' : undefined}
                      >
                        <path
                          d="M6.25 3.5L10.75 8L6.25 12.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>

                  <div
                    role="grid"
                    aria-label={dp.monthsGridAria}
                    aria-labelledby={headerId}
                    className="space-y-1.5"
                  >
                    {monthRows.map((row, rIdx) => (
                      <div
                        key={rIdx}
                        role="row"
                        className="grid grid-cols-3 gap-1.5"
                      >
                        {row.map((monthIdx) => {
                          const disabled = isMonthDisabled(viewYear, monthIdx);
                          const isSelected =
                            (parsed?.kind === 'month' ||
                              parsed?.kind === 'day') &&
                            parsed.year === viewYear &&
                            parsed.month === monthIdx;
                          const isCurrent =
                            viewYear === todayYear && monthIdx === todayMonth;
                          const isTabStop = monthIdx === focusedMonth;
                          const monthLabel = dp.months[monthIdx];
                          const fullMonthLabel = formatLocalizedDate(
                            { kind: 'month', year: viewYear, month: monthIdx },
                            lang
                          );

                          return (
                            <button
                              key={monthIdx}
                              ref={(el) => {
                                monthButtonRefs.current[monthIdx] = el;
                              }}
                              type="button"
                              role="gridcell"
                              tabIndex={isTabStop ? 0 : -1}
                              disabled={disabled}
                              aria-disabled={disabled ? 'true' : undefined}
                              aria-selected={isSelected}
                              aria-label={
                                isCurrent
                                  ? `${fullMonthLabel}, ${dp.todayLabel}`
                                  : fullMonthLabel
                              }
                              onClick={() => handleSelectMonth(monthIdx)}
                              onKeyDown={(e) => handleMonthKeyDown(e, monthIdx)}
                              onFocus={() => setFocusedMonth(monthIdx)}
                              className={`relative flex min-h-[44px] w-full items-center justify-center rounded-[2px] border-0 px-2 py-2.5 text-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#8A6A3A] ${
                                isRtl
                                  ? 'font-arabic text-[15px] leading-[1.45] tracking-normal'
                                  : 'font-serif text-[16px] leading-[1.3] tracking-normal'
                              } ${
                                disabled
                                  ? 'cursor-not-allowed bg-transparent font-medium text-[#2B211B]/30'
                                  : isSelected
                                    ? 'cursor-pointer bg-[#F1EADF] font-semibold text-[#2B211B]'
                                    : 'cursor-pointer bg-transparent font-medium text-[#2B211B]/90 hover:bg-[#F1EADF] hover:text-[#2B211B]'
                              }`}
                            >
                              <span>{monthLabel}</span>
                              {isCurrent && (
                                <span
                                  aria-hidden="true"
                                  className="absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#8A6A3A]"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleSelectFlexible}
                      aria-pressed={parsed?.kind === 'flexible'}
                      className={`${textLinkClass} ${
                        parsed?.kind === 'flexible'
                          ? 'rounded-[2px] bg-[#F1EADF]'
                          : ''
                      }`}
                    >
                      {dp.flexibleLabel}
                    </button>

                    <button
                      type="button"
                      onClick={switchToDayView}
                      className={textLinkClass}
                    >
                      {dp.specificDateLabel}
                    </button>
                  </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="days-view"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 4 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: -4 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.16,
                      ease: LUXURY_EASE,
                    }}
                  >
                  <div className="mb-3 flex items-center justify-between">
                    <button
                      type="button"
                      disabled={!canGoPrevMonth}
                      aria-label={dp.prevMonthAria}
                      onClick={() => goMonth(-1)}
                      className={`inline-flex h-[44px] w-[44px] sm:h-[36px] sm:w-[36px] items-center justify-center rounded-[2px] border-0 bg-transparent text-[#2B211B] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[2px] focus-visible:outline-[#8A6A3A] ${
                        canGoPrevMonth
                          ? 'cursor-pointer hover:bg-[#F1EADF]'
                          : 'cursor-not-allowed opacity-30'
                      }`}
                    >
                      <svg
                        aria-hidden="true"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className={isRtl ? 'rotate-180' : undefined}
                      >
                        <path
                          d="M9.75 3.5L5.25 8L9.75 12.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <span
                      id={headerId}
                      aria-live="polite"
                      className={
                        isRtl
                          ? 'font-arabic text-[18px] font-normal leading-none tracking-normal text-[#2B211B]'
                          : 'font-serif text-[19px] font-medium leading-none tracking-normal text-[#2B211B]'
                      }
                    >
                      {formatLocalizedDate(
                        { kind: 'month', year: viewYear, month: viewMonth },
                        lang
                      )}
                    </span>

                    <button
                      type="button"
                      aria-label={dp.nextMonthAria}
                      onClick={() => goMonth(1)}
                      className="inline-flex h-[44px] w-[44px] sm:h-[36px] sm:w-[36px] cursor-pointer items-center justify-center rounded-[2px] border-0 bg-transparent text-[#2B211B] transition-colors duration-150 hover:bg-[#F1EADF] focus-visible:outline-2 focus-visible:outline-offset-[2px] focus-visible:outline-[#8A6A3A]"
                    >
                      <svg
                        aria-hidden="true"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className={isRtl ? 'rotate-180' : undefined}
                      >
                        <path
                          d="M6.25 3.5L10.75 8L6.25 12.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>

                  <div
                    role="grid"
                    aria-label={dp.daysGridAria}
                    aria-labelledby={headerId}
                  >
                    <div role="row" className="mb-1 grid grid-cols-7 gap-1">
                      {dp.weekdaysShort.map((shortLabel, idx) => (
                        <div
                          key={shortLabel}
                          role="columnheader"
                          aria-label={dp.weekdaysFull[idx]}
                          className={`flex h-8 items-center justify-center text-center text-[#2B211B]/65 ${
                            isRtl
                              ? 'font-arabic text-[13px] font-normal'
                              : 'font-serif text-[13px] font-medium'
                          }`}
                        >
                          {shortLabel}
                        </div>
                      ))}
                    </div>

                    <div className="space-y-1">
                      {dayRows.map((row, rIdx) => (
                        <div
                          key={rIdx}
                          role="row"
                          className="grid grid-cols-7 gap-1"
                        >
                          {row.map((dayNum, cIdx) => {
                            if (dayNum === null) {
                              return (
                                <div
                                  key={`empty-${rIdx}-${cIdx}`}
                                  aria-hidden="true"
                                  className="min-h-[44px] sm:min-h-[38px]"
                                />
                              );
                            }

                            const disabled = isDayDisabled(
                              viewYear,
                              viewMonth,
                              dayNum
                            );
                            const isSelected =
                              parsed?.kind === 'day' &&
                              parsed.year === viewYear &&
                              parsed.month === viewMonth &&
                              parsed.day === dayNum;
                            const isToday =
                              viewYear === todayYear &&
                              viewMonth === todayMonth &&
                              dayNum === todayDate;
                            const isTabStop = dayNum === focusedDay;
                            const dayDisplay = formatLocalizedNumber(
                              dayNum,
                              lang
                            );
                            const fullLabel = formatLocalizedDate(
                              {
                                kind: 'day',
                                year: viewYear,
                                month: viewMonth,
                                day: dayNum,
                              },
                              lang
                            );

                            return (
                              <button
                                key={dayNum}
                                ref={(el) => {
                                  dayButtonRefs.current[dayNum] = el;
                                }}
                                type="button"
                                role="gridcell"
                                tabIndex={isTabStop ? 0 : -1}
                                disabled={disabled}
                                aria-disabled={disabled ? 'true' : undefined}
                                aria-selected={isSelected}
                                aria-label={
                                  isToday
                                    ? `${fullLabel}, ${dp.todayLabel}`
                                    : fullLabel
                                }
                                onClick={() => handleSelectDay(dayNum)}
                                onKeyDown={(e) => handleDayKeyDown(e, dayNum)}
                                onFocus={() => setFocusedDay(dayNum)}
                                className={`relative flex min-h-[44px] sm:min-h-[38px] w-full items-center justify-center rounded-[2px] border-0 p-0 text-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#8A6A3A] ${
                                  isRtl
                                    ? 'font-arabic text-[15px] leading-none'
                                    : 'font-serif text-[16px] leading-none tabular-nums'
                                } ${
                                  disabled
                                    ? 'cursor-not-allowed bg-transparent font-medium text-[#2B211B]/30'
                                    : isSelected
                                      ? 'cursor-pointer bg-[#F1EADF] font-semibold text-[#2B211B]'
                                      : 'cursor-pointer bg-transparent font-medium text-[#2B211B]/90 hover:bg-[#F1EADF] hover:text-[#2B211B]'
                                }`}
                              >
                                <span>{dayDisplay}</span>
                                {isToday && (
                                  <span
                                    aria-hidden="true"
                                    className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#8A6A3A]"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-start pt-1">
                    <button
                      type="button"
                      onClick={switchToMonthView}
                      className={textLinkClass}
                    >
                      {dp.backToMonthsLabel}
                    </button>
                  </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
