import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Plus, Check } from 'lucide-react';
import {
  siteConfig,
  type CatalogItem,
  type HomeMenuCategory,
} from '../config/siteConfig';
import { ItemCustomizerModal } from './ItemCustomizerModal';
import { SkeletonImage } from './Skeleton';

interface MenuSectionProps {
  onAddToOrder: (drink: CatalogItem, milk: string, sweetness: string) => void;
  onViewFullMenu: () => void;
}

const ACCENT_LINE: Record<CatalogItem['accentColor'], string> = {
  matcha: 'text-[#28664E]',
  hibiscus: 'text-[#9E2B3E]',
  terracotta: 'text-[#965D2D]',
  espresso: 'text-[#0F1D19]',
};

const CATEGORY_ACTIVE_PILL: Record<HomeMenuCategory, string> = {
  All: 'bg-[#28664E] shadow-[0_6px_16px_-4px_rgba(40,102,78,0.42)]',
  'Ceremonial Matcha': 'bg-[#28664E] shadow-[0_6px_16px_-4px_rgba(40,102,78,0.42)]',
  'Espresso Bar': 'bg-[#965D2D] shadow-[0_6px_16px_-4px_rgba(150,93,45,0.4)]',
  'Seasonal Creations': 'bg-[#9E2B3E] shadow-[0_6px_16px_-4px_rgba(158,43,62,0.42)]',
};

interface ParallaxCardImageProps {
  src: string;
  alt: string;
}

const ParallaxCardImage: React.FC<ParallaxCardImageProps> = ({ src, alt }) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <div ref={frameRef} className="w-full h-full overflow-hidden">
      <motion.div style={{ y, scale: 1.1 }} className="w-full h-full">
        <SkeletonImage
          src={src}
          alt={alt}
          fallbackLabel={alt}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
      </motion.div>
    </div>
  );
};

export const MenuSection: React.FC<MenuSectionProps> = ({
  onAddToOrder,
  onViewFullMenu,
}) => {
  const [activeCategory, setActiveCategory] = useState<HomeMenuCategory>('All');
  const [selectedDrink, setSelectedDrink] = useState<CatalogItem | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const featuredItems = siteConfig.menu.items.filter((item) => item.featuredOnHome);
  const filteredDrinks =
    activeCategory === 'All'
      ? featuredItems
      : featuredItems.filter((item) => item.homeCategory === activeCategory);

  const handleQuickAdd = (drink: CatalogItem) => {
    onAddToOrder(drink, drink.milkOptions[0], drink.sweetnessOptions[0]);
    setJustAddedId(drink.id);
    window.setTimeout(() => {
      setJustAddedId((prev) => (prev === drink.id ? null : prev));
    }, 1200);
  };

  return (
    <section
      id="menu"
      className="scroll-mt-24 py-24 sm:py-32 bg-[#EDE2D0]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header & Wrapping Botanical Filter Tabs (Zero Horizontal Scroll) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-16"
        >
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-[#965D2D]">
              Daily Pourings · Whisked &amp; Pulled to Order
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-[#0F1D19] [text-wrap:balance]">
              The Signature Menu
            </h2>
            <p className="text-sm sm:text-base text-[#0F1D19]/75 leading-relaxed">
              Each cup balances vibrant cultivar character with raw wildflower honey and toasted
              almond warmth. Select any pouring to customize or browse the full menu.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter signature menu by category"
            className="flex flex-wrap items-center gap-1 p-1.5 rounded-2xl md:rounded-full bg-[#FCF9F3] border border-[#DCD0BE] shadow-[0_8px_22px_-12px_rgba(15,29,25,0.12)] self-start lg:self-end shrink-0"
          >
            {siteConfig.menu.homeCategories.map((category) => {
              const isActive = activeCategory === category;
              const isHibiscusCategory = category === 'Seasonal Creations';
              return (
                <motion.button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-xl md:rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C84358] ${
                    isActive
                      ? 'text-[#F6F0E6] font-semibold'
                      : isHibiscusCategory
                        ? 'text-[#0F1D19]/75 hover:text-[#9E2B3E]'
                        : 'text-[#0F1D19]/75 hover:text-[#28664E]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className={`absolute inset-0 rounded-xl md:rounded-full ${CATEGORY_ACTIVE_PILL[category]}`}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Smooth PopLayout Morphing Drink Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredDrinks.map((drink) => {
              const isAdded = justAddedId === drink.id;
              const isHibiscusAccent = drink.accentColor === 'hibiscus';
              const isTerracottaAccent = drink.accentColor === 'terracotta';

              return (
                <motion.article
                  key={drink.id}
                  layout="position"
                  initial={{ opacity: 0, scale: 0.94, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -8 }}
                  whileHover={{ y: -5 }}
                  transition={{
                    layout: { type: 'spring', stiffness: 280, damping: 26 },
                    opacity: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
                    scale: { type: 'spring', stiffness: 280, damping: 24 },
                    y: { type: 'spring', stiffness: 260, damping: 22 },
                  }}
                  className={`group flex flex-col justify-between p-3.5 sm:p-4 rounded-[24px] bg-[#FCF9F3] border border-[#DCD0BE] shadow-[0_12px_30px_-16px_rgba(15,29,25,0.12)] hover:shadow-[0_24px_50px_-18px_rgba(15,29,25,0.2)] transition-all duration-200 ${
                    isHibiscusAccent
                      ? 'hover:border-[#C84358]/65'
                      : isTerracottaAccent
                        ? 'hover:border-[#C2834A]/75'
                        : 'hover:border-[#28664E]/65'
                  }`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedDrink(drink)}
                      className="relative block w-full aspect-[4/3] rounded-[16px] overflow-hidden bg-[#E6DAC7] ring-1 ring-inset ring-[#0F1D19]/6 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C84358]"
                      aria-label={`Customize ${drink.name}`}
                    >
                      <ParallaxCardImage src={drink.image} alt={drink.name} />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1D19]/18 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </button>

                    <div className="px-1.5 pt-4">
                      <p
                        className={`text-[11px] font-semibold tracking-[0.04em] ${ACCENT_LINE[drink.accentColor]} mb-1.5`}
                      >
                        {drink.homeCategory} · {drink.origin}
                      </p>

                      <div className="flex items-baseline justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedDrink(drink)}
                          className={`text-left font-editorial text-[21px] sm:text-[22px] font-semibold leading-[1.18] tracking-[-0.015em] text-[#0F1D19] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C84358] rounded-sm ${
                            isHibiscusAccent
                              ? 'group-hover:text-[#9E2B3E]'
                              : isTerracottaAccent
                                ? 'group-hover:text-[#965D2D]'
                                : 'group-hover:text-[#28664E]'
                          }`}
                        >
                          {drink.name}
                        </button>
                        <span className="text-[15px] sm:text-base font-semibold text-[#0F1D19] tabular-nums shrink-0">
                          ${drink.price.toFixed(2)}
                        </span>
                      </div>

                      <p className="text-[13.5px] text-[#0F1D19]/72 leading-[1.6] mt-2">
                        {drink.description}
                      </p>

                      <p className="text-xs font-medium text-[#0F1D19]/58 mt-3">
                        {drink.notes.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="mx-1.5 mt-4 pt-3.5 border-t border-[#DCD0BE] flex items-center justify-between gap-2.5">
                    <span className="text-xs font-medium text-[#0F1D19]/60 tabular-nums truncate">
                      {drink.volume} · {drink.temperature}
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => setSelectedDrink(drink)}
                        className="px-3 py-1.5 rounded-full bg-[#F6F0E6] border border-[#DCD0BE] text-xs font-medium text-[#0F1D19]/80 hover:border-[#0F1D19]/45 hover:text-[#0F1D19] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C84358]"
                      >
                        Customize
                      </motion.button>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.93 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                        onClick={() => handleQuickAdd(drink)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C84358] ${
                          isAdded
                            ? 'bg-[#28664E] text-[#F6F0E6]'
                            : isHibiscusAccent
                              ? 'bg-[#0F1D19] text-[#F6F0E6] hover:bg-[#9E2B3E]'
                              : 'bg-[#0F1D19] text-[#F6F0E6] hover:bg-[#28664E]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                            <span>Add</span>
                          </>
                        )}
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Link CTA into Dedicated Full Menu View */}
        <div className="mt-12 flex justify-center">
          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={onViewFullMenu}
            className="px-7 py-3.5 rounded-full bg-[#FCF9F3] border border-[#DCD0BE] text-sm font-medium text-[#0F1D19] hover:border-[#9E2B3E] hover:text-[#9E2B3E] transition-colors shadow-[0_10px_24px_-12px_rgba(15,29,25,0.12)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C84358]"
          >
            Browse Full Menu &amp; Pastries ({siteConfig.menu.items.length} Items)
          </motion.button>
        </div>
      </div>

      <ItemCustomizerModal
        item={selectedDrink}
        onClose={() => setSelectedDrink(null)}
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
