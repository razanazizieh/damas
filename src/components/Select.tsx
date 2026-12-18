import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type RefCallback,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { LUXURY_EASE } from '../lib/motion';

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

interface SelectProps<T extends string = string> {
  id: string;
  labelId?: string;
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  fieldRef?: RefCallback<HTMLButtonElement | HTMLSelectElement>;
  required?: boolean;
  ariaInvalid?: boolean;
  ariaDescribedBy?: string;
}

export function Select<T extends string = string>({
  id,
  labelId,
  value,
  options,
  onChange,
  fieldRef,
  required = false,
  ariaInvalid = false,
  ariaDescribedBy,
}: SelectProps<T>) {
  const { isRtl } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const isCoarsePointer = useMediaQuery('(pointer: coarse)');

  const [isOpen, setIsOpen] = useState(false);
  const selectedIndex = options.findIndex((opt) => opt.value === value);
  const [activeIndex, setActiveIndex] = useState<number>(() =>
    selectedIndex >= 0 ? selectedIndex : 0
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const optionRefs = useRef<Array<HTMLLIElement | null>>([]);
  const searchBufferRef = useRef('');
  const searchTimeoutRef = useRef<number | null>(null);

  const listboxId = `${id}-listbox`;
  const valueId = `${id}-value`;
  const selectedOption =
    selectedIndex >= 0 ? options[selectedIndex] : options[0];

  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current !== null) {
        window.clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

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

  useEffect(() => {
    if (!isOpen || activeIndex < 0) return;
    optionRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [isOpen, activeIndex]);

  const assignTriggerRef = (node: HTMLButtonElement | null) => {
    buttonRef.current = node;
    fieldRef?.(node);
  };

  const assignNativeRef = (node: HTMLSelectElement | null) => {
    fieldRef?.(node);
  };

  const triggerBaseClass = isRtl
    ? 'damas-field h-[56px] w-full appearance-none border-0 border-b bg-transparent font-arabic text-[17px] font-medium leading-[1.6] tracking-normal text-[#2B211B]'
    : 'damas-field h-[56px] w-full appearance-none border-0 border-b bg-transparent font-serif text-[20px] font-medium leading-[1.4] tracking-normal text-[#2B211B]';

  const triggerClass = `${triggerBaseClass} cursor-pointer ${
    ariaInvalid || isOpen ? 'border-[#2B211B]' : 'border-[#2B211B]/25'
  } ${isRtl ? 'pl-8 pr-0' : 'pr-8 pl-0'}`;

  const chevronNode = (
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
        className={`transition-transform duration-[180ms] motion-reduce:transition-none ${
          isOpen ? 'rotate-180' : 'rotate-0'
        }`}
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
  );

  if (isCoarsePointer) {
    return (
      <div className="relative mt-1">
        <select
          ref={assignNativeRef}
          id={id}
          aria-labelledby={labelId}
          required={required}
          aria-required={required ? 'true' : undefined}
          aria-invalid={ariaInvalid}
          aria-describedby={ariaDescribedBy}
          value={value}
          onChange={(e) => onChange(e.target.value as T)}
          className={triggerClass}
        >
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="bg-[#FFFFFF] text-[#2B211B]"
            >
              {option.label}
            </option>
          ))}
        </select>
        {chevronNode}
      </div>
    );
  }

  const openMenuAt = (index: number) => {
    const safeIndex =
      index >= 0 && index < options.length
        ? index
        : selectedIndex >= 0
          ? selectedIndex
          : 0;
    setActiveIndex(safeIndex);
    setIsOpen(true);
  };

  const selectOptionAt = (index: number) => {
    const chosen = options[index];
    if (!chosen) return;
    onChange(chosen.value);
    setActiveIndex(index);
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  const handleTypeAhead = (char: string) => {
    if (options.length === 0) return;

    if (searchTimeoutRef.current !== null) {
      window.clearTimeout(searchTimeoutRef.current);
    }
    searchTimeoutRef.current = window.setTimeout(() => {
      searchBufferRef.current = '';
      searchTimeoutRef.current = null;
    }, 500);

    const lowerChar = char.toLowerCase();
    const nextBuffer = searchBufferRef.current + lowerChar;
    searchBufferRef.current = nextBuffer;

    const findMatch = (query: string, startIdx: number): number => {
      for (let offset = 0; offset < options.length; offset++) {
        const candidateIdx = (startIdx + offset) % options.length;
        if (
          options[candidateIdx].label.trim().toLowerCase().startsWith(query)
        ) {
          return candidateIdx;
        }
      }
      return -1;
    };

    const repeatedSingleChar =
      nextBuffer.length > 1 &&
      nextBuffer.split('').every((c) => c === nextBuffer[0]);

    let matchIndex = -1;
    if (repeatedSingleChar) {
      matchIndex = findMatch(lowerChar, (activeIndex + 1) % options.length);
    } else {
      const startFrom = isOpen ? activeIndex : 0;
      matchIndex = findMatch(nextBuffer, startFrom);
      if (matchIndex === -1 && nextBuffer.length > 1) {
        searchBufferRef.current = lowerChar;
        matchIndex = findMatch(lowerChar, (activeIndex + 1) % options.length);
      }
    }

    if (matchIndex !== -1) {
      if (!isOpen) {
        setIsOpen(true);
      }
      setActiveIndex(matchIndex);
    }
  };

  const handleButtonKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        openMenuAt(selectedIndex >= 0 ? selectedIndex : 0);
      } else {
        setActiveIndex((prev) => Math.min(options.length - 1, prev + 1));
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        openMenuAt(selectedIndex >= 0 ? selectedIndex : options.length - 1);
      } else if (e.altKey) {
        setIsOpen(false);
      } else {
        setActiveIndex((prev) => Math.max(0, prev - 1));
      }
      return;
    }

    if (e.key === 'Home') {
      e.preventDefault();
      if (!isOpen) {
        openMenuAt(0);
      } else {
        setActiveIndex(0);
      }
      return;
    }

    if (e.key === 'End') {
      e.preventDefault();
      const lastIndex = Math.max(0, options.length - 1);
      if (!isOpen) {
        openMenuAt(lastIndex);
      } else {
        setActiveIndex(lastIndex);
      }
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      if (!isOpen) {
        openMenuAt(selectedIndex >= 0 ? selectedIndex : 0);
      } else {
        selectOptionAt(activeIndex);
      }
      return;
    }

    if (e.key === ' ') {
      if (isOpen && searchBufferRef.current.length > 0) {
        e.preventDefault();
        handleTypeAhead(' ');
        return;
      }
      e.preventDefault();
      if (!isOpen) {
        openMenuAt(selectedIndex >= 0 ? selectedIndex : 0);
      } else {
        selectOptionAt(activeIndex);
      }
      return;
    }

    if (e.key === 'Escape') {
      if (isOpen) {
        e.preventDefault();
        e.stopPropagation();
        setIsOpen(false);
        buttonRef.current?.focus();
      }
      return;
    }

    if (e.key === 'Tab') {
      if (isOpen) {
        setIsOpen(false);
      }
      return;
    }

    if (
      e.key.length === 1 &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey
    ) {
      e.preventDefault();
      handleTypeAhead(e.key);
    }
  };

  const optionFontClass = isRtl
    ? 'font-arabic text-[17px] leading-[1.6] tracking-normal'
    : 'font-serif text-[17px] leading-[1.45] tracking-normal';

  return (
    <div
      ref={containerRef}
      className="relative mt-1"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={assignTriggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        aria-labelledby={labelId ? `${labelId} ${valueId}` : undefined}
        aria-activedescendant={
          isOpen && activeIndex >= 0 && options[activeIndex]
            ? `${id}-option-${activeIndex}`
            : undefined
        }
        aria-required={required ? 'true' : undefined}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedBy}
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
          } else {
            openMenuAt(selectedIndex >= 0 ? selectedIndex : 0);
          }
        }}
        onKeyDown={handleButtonKeyDown}
        className={`flex items-center justify-between text-start ${triggerClass}`}
      >
        <span id={valueId} className="truncate">
          {selectedOption?.label ?? ''}
        </span>
      </button>

      {chevronNode}

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            id={listboxId}
            role="listbox"
            aria-labelledby={labelId}
            tabIndex={-1}
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: -6 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: -6 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.18,
              ease: LUXURY_EASE,
            }}
            className="damas-select-listbox absolute start-0 top-full z-30 m-0 mt-2 max-h-[280px] w-full list-none overflow-y-auto rounded-[4px] border-0 bg-[#FFFFFF] p-[8px] shadow-[0_14px_40px_rgba(43,33,27,0.12)] outline-none"
          >
            {options.map((option, idx) => {
              const isSelected = option.value === value;
              const isActive = idx === activeIndex;
              return (
                <li
                  key={option.value}
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  id={`${id}-option-${idx}`}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => selectOptionAt(idx)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[2px] px-[16px] py-[12px] text-start transition-[background-color,color,transform] duration-150 active:scale-[0.99] motion-reduce:transition-none ${optionFontClass} ${
                    isActive ? 'bg-[#F1EADF]' : 'bg-transparent hover:bg-[#F1EADF]'
                  } ${
                    isSelected
                      ? 'font-semibold text-[#2B211B]'
                      : 'font-medium text-[#2B211B]/90'
                  }`}
                >
                  <span className="truncate">{option.label}</span>
                  {isSelected && (
                    <svg
                      aria-hidden="true"
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="shrink-0 text-[#8A6A3A]"
                    >
                      <path
                        d="M3 8.5L6.5 12L13 4.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
