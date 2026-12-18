import { useRef, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useDialogA11y } from '../hooks/useDialogA11y';
import { formatOrdinal } from '../lib/format';
import { LUXURY_EASE } from '../lib/motion';

interface EditorialDialogProps {
  isOpen: boolean;
  itemKey: string;
  itemIndex: number;
  totalCount: number;
  eyebrowSuffix: string;
  titleId: string;
  liveTitle: string;
  closeLabel: string;
  closeAriaLabel: string;
  prevLabel: string;
  nextLabel: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  children: ReactNode;
}

export function EditorialDialog({
  isOpen,
  itemKey,
  itemIndex,
  totalCount,
  eyebrowSuffix,
  titleId,
  liveTitle,
  closeLabel,
  closeAriaLabel,
  prevLabel,
  nextLabel,
  onClose,
  onPrev,
  onNext,
  children,
}: EditorialDialogProps) {
  const { lang, isRtl } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useDialogA11y({
    isOpen,
    isRtl,
    totalCount,
    dialogRef,
    initialFocusRef: closeButtonRef,
    onClose,
    onPrev,
    onNext,
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="editorial-dialog-backdrop"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.35, ease: LUXURY_EASE }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B211B]/85 p-0 backdrop-blur-xs sm:p-4 md:p-6"
        >
          <motion.div
            ref={dialogRef}
            key="editorial-dialog-shell"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 12, scale: 0.99 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.99 }
            }
            transition={{ duration: 0.38, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="damas-modal-scroll relative h-[100dvh] max-h-[100dvh] w-full overflow-y-auto bg-[#FBF8F3] px-6 pt-0 pb-6 text-start text-[#2B211B] shadow-2xl outline-none sm:h-auto sm:max-h-[92svh] sm:max-w-5xl sm:px-10 sm:pb-7 md:px-12 md:pb-7"
          >
            <div className="sr-only" aria-live="polite" aria-atomic="true">
              {liveTitle}
            </div>

            <div className="sticky top-0 z-20 -mx-6 flex items-center justify-between gap-4 bg-[#FBF8F3]/95 px-6 pt-4 pb-3 backdrop-blur-xs sm:-mx-10 sm:px-10 sm:pt-5 sm:pb-3 md:-mx-12 md:px-12 md:pt-5 md:pb-3">
              <p
                className={
                  isRtl
                    ? 'font-arabic text-[15px] font-semibold leading-[1.6] tracking-normal text-[#8A6A3A]'
                    : 'font-serif text-[12.5px] font-semibold leading-[1.6] tracking-[0.22em] uppercase text-[#8A6A3A]'
                }
              >
                <span className="tabular-nums">
                  {formatOrdinal(itemIndex, lang)}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{eyebrowSuffix}</span>
              </p>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={closeAriaLabel}
                className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-end whitespace-nowrap rounded-none border-0 bg-transparent px-0 py-0 font-semibold tracking-normal text-[#2B211B] shadow-none outline-none ring-0 transition-colors duration-300 hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
                  isRtl
                    ? 'font-arabic text-[16px] leading-[1.6]'
                    : 'font-serif text-[15px] leading-[1.5]'
                }`}
              >
                {closeLabel}
              </button>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={itemKey}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.28,
                  ease: LUXURY_EASE,
                }}
                className="mt-2 md:mt-2.5"
              >
                {children}
              </motion.div>
            </AnimatePresence>

            {totalCount > 1 && (
              <div className="mt-5 flex items-center justify-end gap-6 md:mt-3">
                <button
                  type="button"
                  onClick={onPrev}
                  className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap border-0 bg-transparent px-1 py-1 font-semibold text-[#2B211B]/80 transition-colors duration-300 hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
                    isRtl
                      ? 'font-arabic text-[16px]'
                      : 'font-serif text-[16px]'
                  }`}
                >
                  {prevLabel}
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap border-0 bg-transparent px-1 py-1 font-semibold text-[#2B211B]/80 transition-colors duration-300 hover:text-[#8A6A3A] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8A6A3A] ${
                    isRtl
                      ? 'font-arabic text-[16px]'
                      : 'font-serif text-[16px]'
                  }`}
                >
                  {nextLabel}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
