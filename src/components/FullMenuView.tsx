import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Plus, Check, X, Sparkles } from 'lucide-react';
import {
  siteConfig,
  type CatalogItem,
  type FullMenuCategory,
} from '../config/siteConfig';
import { ItemCustomizerModal } from './ItemCustomizerModal';
import { SkeletonImage } from './Skeleton';

interface FullMenuViewProps {
  onAddToOrder: (item: CatalogItem, option: string, sweetness: string) => void;
  onOpenOrder: () => void;
}

const ACCENT_LINE: Record<CatalogItem['accentColor'], string> = {
  matcha: 'text-[#28664E]',
  hibiscus: 'text-[#9E2B3E]',
  terracotta: 'text-[#965D2D]',
  espresso: 'text-[#0F1D19]',
};

const FULL_CATEGORY_ACTIVE_PILL: Record<FullMenuCategory, string> = {
  All: 'bg-[#28664E] shadow-[0_6px_16px_-4px_rgba(40,102,78,0.42)]',
  'Ceremonial Matcha': 'bg-[#28664E] shadow-[0_6px_16px_-4px_rgba(40,102,78,0.42)]',
  'Espresso Bar': 'bg-[#965D2D] shadow-[0_6px_16px_-4px_rgba(150,93,45,0.4)]',
  'Cold Brews': 'bg-[#9E2B3E] shadow-[0_6px_16px_-4px_rgba(158,43,62,0.42)]',
  'Artisanal Pastries': 'bg-[#9E2B3E] shadow-[0_6px_16px_-4px_rgba(158,43,62,0.42)]',
};

export const FullMenuView: React.FC<FullMenuViewProps> = ({
  onAddToOrder,
  onOpenOrder,
}) => {
  const [activeCategory, setActiveCategory] = useState<FullMenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [customizingItem, setCustomizingItem] = useState<CatalogItem | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const itemsById = useMemo(() => {
    const map = new Map<string, CatalogItem>();
    for (const entry of siteConfig.menu.items) {
      map.set(entry.id, entry);
    }
    return map;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return siteConfig.menu.items.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const searchable = [
        item.name,
        item.category,
        item.origin,
        item.description,
        ...item.notes,
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(q);
    });
  }, [activeCategory, searchQuery]);

  const handleQuickAdd = (item: CatalogItem) => {
    onAddToOrder(item, item.milkOptions[0], item.sweetnessOptions[0]);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((prev) => (prev === item.id ? null : prev));
    }, 1200);
  };

  return (
    <section className="pt-28 pb-24 sm:pt-36 sm:pb-32 bg-[#F6F0E6] min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* View Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 sm:mb-12"
        >
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#28664E]">
              {siteConfig.brand.name} Full Catalog · Brewed &amp; Baked Daily
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl font-semibold tracking-tight text-[#0F1D19] [text-wrap:balance]">
              Ceremonial Matcha, Espresso &amp; Morning Bakery
            </h1>
            <p className="text-sm sm:text-base text-[#0F1D19]/74 leading-relaxed max-w-xl">
              Search by tasting note, origin, or cultivar. Customize any pour or pastry and
              schedule pickup directly from your tray.
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenOrder}
            className="self-start lg:self-end px-6 py-3 rounded-full bg-[#FCF9F3] border border-[#DCD0BE] text-sm font-medium text-[#0F1D19] hover:border-[#9E2B3E] hover:text-[#9E2B3E] transition-colors cursor-pointer"
          >
            View Pickup Tray
          </motion.button>
        </motion.div>

        {/* Search Input + Wrapping Botanical Category Tabs (Zero Horizontal Scroll) */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-12">
          <div
            role="tablist"
            aria-label="Filter full menu by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-[#EDE2D0] border border-[#DCD0BE] self-start lg:self-auto"
          >
            {siteConfig.menu.fullCategories.map((category) => {
              const isActive = activeCategory === category;
              const isHibiscusCategory =
                category === 'Cold Brews' || category === 'Artisanal Pastries';
              return (
                <motion.button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C84358] ${
                    isActive
                      ? 'text-[#F6F0E6] font-semibold'
                      : isHibiscusCategory
                        ? 'text-[#0F1D19]/72 hover:text-[#9E2B3E]'
                        : 'text-[#0F1D19]/72 hover:text-[#28664E]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="fullmenu-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className={`absolute inset-0 rounded-full ${FULL_CATEGORY_ACTIVE_PILL[category]}`}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Search Bar with Hibiscus Focus Accent */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-[#28664E]/75 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Uji, honey, yuzu, pastry..."
              aria-label="Search full menu"
              className="w-full pl-11 pr-10 py-2.5 rounded-full bg-[#FCF9F3] border border-[#DCD0BE] text-sm text-[#0F1D19] placeholder:text-[#0F1D19]/45 focus:outline-none focus:border-[#C84358] focus:ring-2 focus:ring-[#C84358]/18 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#0F1D19]/50 hover:text-[#9E2B3E] transition-colors cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Results Grid or Empty State */}
        {filteredItems.length === 0 ? (
          <div className="rounded-[28px] bg-[#FCF9F3] border border-[#DCD0BE] p-12 text-center space-y-4">
            <p className="font-editorial text-2xl font-semibold text-[#0F1D19]">
              No matching drinks or pastries found
            </p>
            <p className="text-sm text-[#0F1D19]/65 max-w-md mx-auto">
              Nothing in {activeCategory} matched “{searchQuery}”. Try clearing your filter or
              searching for honey, matcha, espresso, or cardamom.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="px-6 py-2.5 rounded-full bg-[#0F1D19] text-[#F6F0E6] text-xs font-medium hover:bg-[#9E2B3E] transition-colors cursor-pointer"
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredItems.map((item) => {
                const isAdded = justAddedId === item.id;
                const isHibiscusAccent =
                  item.accentColor === 'hibiscus' ||
                  item.category === 'Cold Brews' ||
                  item.category === 'Artisanal Pastries';
                const pairedItem = itemsById.get(item.recommendedPairingId);

                return (
                  <motion.article
                    key={item.id}
                    layout="position"
                    initial={{ opacity: 0, scale: 0.94, y: 14 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92, y: -8 }}
                    whileHover={{ y: -6 }}
                    transition={{
                      layout: { type: 'spring', stiffness: 280, damping: 26 },
                      opacity: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
                      scale: { type: 'spring', stiffness: 280, damping: 24 },
                      y: { type: 'spring', stiffness: 260, damping: 22 },
                    }}
                    className={`group flex flex-col justify-between p-4 sm:p-5 rounded-[28px] bg-[#FCF9F3] border border-[#DCD0BE] shadow-[0_14px_34px_-16px_rgba(15,29,25,0.1)] hover:shadow-[0_26px_54px_-18px_rgba(15,29,25,0.2)] transition-all duration-200 ${
                      isHibiscusAccent
                        ? 'hover:border-[#C84358]/60'
                        : 'hover:border-[#28664E]/60'
                    }`}
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setCustomizingItem(item)}
                        className="relative block w-full aspect-[4/3] rounded-[20px] overflow-hidden bg-[#EDE2D0] mb-5 cursor-pointer"
                        aria-label={`Customize ${item.name}`}
                      >
                        <SkeletonImage
                          src={item.image}
                          alt={item.name}
                          fallbackLabel={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                        />
                      </button>

                      <p
                        className={`text-xs font-medium tracking-wide ${ACCENT_LINE[item.accentColor]} mb-1.5`}
                      >
                        {item.category} · {item.origin}
                      </p>

                      <div className="flex items-baseline justify-between gap-3 mb-2">
                        <button
                          type="button"
                          onClick={() => setCustomizingItem(item)}
                          className={`text-left font-editorial text-xl sm:text-[22px] font-semibold text-[#0F1D19] transition-colors cursor-pointer ${
                            isHibiscusAccent
                              ? 'group-hover:text-[#9E2B3E]'
                              : 'group-hover:text-[#28664E]'
                          }`}
                        >
                          {item.name}
                        </button>
                        <span className="text-base font-semibold text-[#0F1D19] tabular-nums shrink-0">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>

                      <p className="text-sm text-[#0F1D19]/72 leading-relaxed mb-5">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 space-y-3.5">
                      <p className="text-xs font-medium text-[#0F1D19]/60">
                        {item.notes.join(' · ')}
                      </p>

                      {pairedItem && (
                        <button
                          type="button"
                          onClick={() => setCustomizingItem(pairedItem)}
                          title={`Customize recommended pairing: ${pairedItem.name}`}
                          className={`w-full text-left px-3 py-2 rounded-xl border transition-colors cursor-pointer group/pair focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C84358] ${
                            isHibiscusAccent
                              ? 'bg-[#F6F0E6] border-[#DCD0BE] hover:border-[#C84358]/65 hover:bg-[#F9EFF1]'
                              : 'bg-[#E5ECE7]/75 border-[#CBD9CF] hover:border-[#28664E]/65 hover:bg-[#E5ECE7]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] ${
                                isHibiscusAccent ? 'text-[#9E2B3E]' : 'text-[#28664E]'
                              }`}
                            >
                              <Sparkles className="w-3 h-3 shrink-0" aria-hidden="true" />
                              Recommended Pairing
                            </span>
                            <span className="text-[11px] font-semibold text-[#0F1D19]/72 tabular-nums shrink-0">
                              ${pairedItem.price.toFixed(2)}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-[#0F1D19] mt-0.5 truncate">
                            {pairedItem.name}
                          </p>
                          <p className="text-[11px] text-[#0F1D19]/64 leading-snug mt-0.5 line-clamp-1">
                            {item.pairingNote}
                          </p>
                        </button>
                      )}

                      <div className="pt-2 border-t border-[#DCD0BE] flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-[#0F1D19]/60 tabular-nums">
                          {item.volume} · {item.temperature}
                        </span>

                        <div className="flex items-center gap-2">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.94 }}
                            onClick={() => setCustomizingItem(item)}
                            className="px-3 py-1.5 text-xs font-medium text-[#0F1D19]/75 hover:text-[#965D2D] transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-full"
                          >
                            Customize
                          </motion.button>
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.93 }}
                            onClick={() => handleQuickAdd(item)}
                            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                              isAdded
                                ? 'bg-[#28664E] text-[#F6F0E6]'
                                : isHibiscusAccent
                                  ? 'bg-[#0F1D19] text-[#F6F0E6] hover:bg-[#9E2B3E]'
                                  : 'bg-[#0F1D19] text-[#F6F0E6] hover:bg-[#28664E]'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Add</span>
                              </>
                            )}
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <ItemCustomizerModal
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
        onSelectItem={(nextItem) => setCustomizingItem(nextItem)}
        onConfirm={(item, option, sweetness) => {
          onAddToOrder(item, option, sweetness);
          setJustAddedId(item.id);
          window.setTimeout(() => {
            setJustAddedId((prev) => (prev === item.id ? null : prev));
          }, 1200);
        }}
      />
    </section>
  );
};
