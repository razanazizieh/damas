import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X, Sparkles } from 'lucide-react';
import { siteConfig, type CatalogItem } from '../config/siteConfig';

interface ItemCustomizerModalProps {
  item: CatalogItem | null;
  onClose: () => void;
  onConfirm: (item: CatalogItem, option: string, sweetness: string) => void;
  onSelectItem?: (nextItem: CatalogItem) => void;
}

export const ItemCustomizerModal: React.FC<ItemCustomizerModalProps> = ({
  item,
  onClose,
  onConfirm,
  onSelectItem,
}) => {
  const [selectedOption, setSelectedOption] = useState('');
  const [sweetness, setSweetness] = useState('');
  const [includePairing, setIncludePairing] = useState(false);

  const pairedItem = item
    ? siteConfig.menu.items.find((entry) => entry.id === item.recommendedPairingId) ?? null
    : null;

  useEffect(() => {
    if (item) {
      setSelectedOption(item.milkOptions[0] ?? '');
      setSweetness(item.sweetnessOptions[item.sweetnessOptions.length - 1] ?? 'House Standard');
      setIncludePairing(false);
    }
  }, [item]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item) return;
    onConfirm(
      item,
      selectedOption || item.milkOptions[0],
      sweetness || item.sweetnessOptions[0]
    );
    if (includePairing && pairedItem) {
      onConfirm(
        pairedItem,
        pairedItem.milkOptions[0] ?? 'House Standard',
        pairedItem.sweetnessOptions[0] ?? 'House Standard'
      );
    }
    onClose();
  };

  const totalPrice = item ? item.price + (includePairing && pairedItem ? pairedItem.price : 0) : 0;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F1D19]/55 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="customizer-title"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[28px] bg-[#FCF9F3] border border-[#DCD0BE] p-6 sm:p-7 shadow-[0_32px_80px_-20px_rgba(15,29,25,0.36)]"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-semibold text-[#28664E] mb-1">{item.origin}</p>
                <h3
                  id="customizer-title"
                  className="font-editorial text-2xl font-semibold text-[#0F1D19]"
                >
                  {item.name}
                </h3>
                <p className="text-xs text-[#0F1D19]/65 mt-1">{item.ingredientsSummary}</p>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                className="p-2 rounded-full text-[#0F1D19]/60 hover:text-[#0F1D19] hover:bg-[#0F1D19]/8 transition-colors cursor-pointer"
                aria-label="Close customization dialog"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <p className="text-xs font-medium text-[#0F1D19]/72 mb-2.5">{item.optionLabel}</p>
                <div className="grid grid-cols-1 gap-2">
                  {item.milkOptions.map((option) => (
                    <motion.button
                      key={option}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedOption(option)}
                      className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                        selectedOption === option
                          ? 'bg-[#28664E] text-[#F6F0E6] border-[#28664E]'
                          : 'bg-[#F6F0E6] text-[#0F1D19] border-[#DCD0BE] hover:border-[#C2834A]'
                      }`}
                    >
                      <span>{option}</span>
                      {selectedOption === option && <Check className="w-4 h-4 text-[#F6F0E6]" />}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#0F1D19]/72 mb-2.5">
                  Sweetness &amp; Finish
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {item.sweetnessOptions.map((level) => (
                    <motion.button
                      key={level}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSweetness(level)}
                      className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                        sweetness === level
                          ? 'bg-[#9E2B3E] text-[#F6F0E6] border-[#9E2B3E]'
                          : 'bg-[#F6F0E6] text-[#0F1D19]/80 border-[#DCD0BE] hover:border-[#C84358]'
                      }`}
                    >
                      {level}
                    </motion.button>
                  ))}
                </div>
              </div>

              {pairedItem && item && (
                <div className="p-3.5 rounded-2xl bg-[#E5ECE7]/80 border border-[#CBD9CF] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#28664E]">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      Recommended Pairing
                    </span>
                    {onSelectItem && (
                      <button
                        type="button"
                        onClick={() => onSelectItem(pairedItem)}
                        className="text-[11px] font-semibold text-[#9E2B3E] hover:text-[#0F1D19] transition-colors cursor-pointer"
                      >
                        Customize Pairing
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0F1D19] truncate">
                        {pairedItem.name}
                      </p>
                      <p className="text-[11px] text-[#0F1D19]/65 leading-snug mt-0.5">
                        {item.pairingNote}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIncludePairing((prev) => !prev)}
                      className={`shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        includePairing
                          ? 'bg-[#28664E] text-[#F6F0E6] border-[#28664E]'
                          : 'bg-[#FCF9F3] text-[#0F1D19] border-[#DCD0BE] hover:border-[#28664E]'
                      }`}
                    >
                      {includePairing ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Paired</span>
                        </>
                      ) : (
                        <span>+ ${pairedItem.price.toFixed(2)}</span>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="pt-2 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#0F1D19]/62">
                    {includePairing && pairedItem
                      ? `2 items (${item.volume} + ${pairedItem.volume})`
                      : `Serving (${item.volume})`}
                  </p>
                  <p className="text-lg font-semibold text-[#0F1D19] tabular-nums">
                    ${totalPrice.toFixed(2)}
                  </p>
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 rounded-full bg-[#0F1D19] text-[#F6F0E6] text-sm font-medium hover:bg-[#28664E] transition-colors cursor-pointer"
                >
                  {includePairing ? 'Add Both to Order' : 'Add to Order'}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
