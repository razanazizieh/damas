import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Plus, Check } from 'lucide-react';
import { FLAVOR_MOODS, SIGNATURE_DRINKS, type FlavorMood, type DrinkItem } from '../data/menuData';
import { siteConfig } from '../config/siteConfig';
import { SkeletonImage } from './Skeleton';

interface FlavorMoodSectionProps {
  onAddToOrder: (drink: DrinkItem, milk: string, sweetness: string) => void;
}

export const FlavorMoodSection: React.FC<FlavorMoodSectionProps> = ({ onAddToOrder }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeMoodId, setActiveMoodId] = useState<FlavorMood['id']>('morning-glow');
  const [addedDrinkId, setAddedDrinkId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  const activeMood =
    FLAVOR_MOODS.find((mood) => mood.id === activeMoodId) ?? FLAVOR_MOODS[0];

  const handleOrderFeatured = () => {
    const matched = SIGNATURE_DRINKS.find((d) => d.id === activeMood.drinkId);
    if (!matched) return;
    onAddToOrder(matched, matched.milkOptions[0], 'House Standard');
    setAddedDrinkId(matched.id);
    window.setTimeout(() => {
      setAddedDrinkId((prev) => (prev === matched.id ? null : prev));
    }, 1300);
  };

  const isAdded = addedDrinkId === activeMood.drinkId;

  const lightAccent =
    activeMood.accentColor === '#28664E'
      ? '#8AD1B0'
      : activeMood.accentColor === '#C2834A'
        ? '#E4B384'
        : '#EB7688';

  return (
    <section
      ref={sectionRef}
      id="flavors"
      className="scroll-mt-24 relative py-24 sm:py-32 bg-[#0F1D19] text-[#F6F0E6] overflow-hidden"
    >
      {/* Dramatic Ambient Midnight Sage & Toasted Almond Spotlight Glow */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: activeMood.glowColor }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[560px] rounded-full blur-[135px] opacity-95"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header + Wrapping Botanical Mood & Flavor Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14"
        >
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-[#E4B384]">
              The Flavor &amp; Mood Bar · Sensory Pairing
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-[#F6F0E6] [text-wrap:balance]">
              Pour by Atmosphere
            </h2>
            <p className="text-sm sm:text-base text-[#F6F0E6]/75 leading-relaxed">
              Choose the tempo of your day. Each {siteConfig.brand.name} pairing balances toasted
              almond sweetness, stone-milled tencha, and washed single-origin espresso.
            </p>
          </div>

          {/* Wrapping Mood & Flavor Tabs (Zero Horizontal Scroll) */}
          <div
            role="tablist"
            aria-label="Mood and flavor selector"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-[#182B25] border border-[#2D5344]/60 backdrop-blur-md self-start lg:self-auto"
          >
            {FLAVOR_MOODS.map((mood) => {
              const isSelected = mood.id === activeMoodId;
              return (
                <motion.button
                  key={mood.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  onClick={() => setActiveMoodId(mood.id)}
                  className={`relative px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C84358] ${
                    isSelected
                      ? 'text-[#F6F0E6] font-semibold'
                      : 'text-[#F6F0E6]/75 hover:text-[#F6F0E6]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="flavor-mood-indicator"
                      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                      style={{ backgroundColor: mood.accentColor }}
                      className="absolute inset-0 rounded-full shadow-md"
                    />
                  )}
                  <span className="relative z-10">{mood.label}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Elevated Midnight Sage Glass Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="rounded-[32px] bg-[#182B25]/92 backdrop-blur-xl border border-white/12 p-6 sm:p-9 lg:p-11 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.65)]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMood.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Visual Drink Frame with Smooth Scroll Parallax & SkeletonImage */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] rounded-[22px] overflow-hidden bg-[#0F1D19] border border-white/14">
                  <motion.div style={{ y: photoY, scale: 1.1 }} className="w-full h-full">
                    <SkeletonImage
                      src={activeMood.image}
                      alt={activeMood.drinkName}
                      fallbackLabel={activeMood.drinkName}
                    />
                  </motion.div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0F1D19]/88 to-transparent"
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[#F6F0E6]">
                    <span className="text-xs font-medium">{activeMood.drinkName}</span>
                    <span className="text-xs font-medium opacity-80">{activeMood.cadence}</span>
                  </div>
                </div>
              </div>

              {/* Tasting Notes Breakdown */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2.5">
                  <p
                    className="text-xs font-semibold tracking-wide"
                    style={{ color: lightAccent }}
                  >
                    {activeMood.kicker}
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-4xl font-semibold text-[#F6F0E6] leading-tight [text-wrap:balance]">
                    {activeMood.headline}
                  </h3>
                  <p className="text-sm sm:text-base text-[#F6F0E6]/75 leading-relaxed max-w-[54ch]">
                    {activeMood.summary}
                  </p>
                </div>

                {/* Tasting Composition Breakdown List */}
                <div className="space-y-2">
                  {activeMood.tastingBreakdown.map((item) => (
                    <div
                      key={item.name}
                      className="py-3 px-4 rounded-2xl bg-[#223A32]/90 border border-white/8 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#F6F0E6]">{item.name}</p>
                        <p className="text-xs text-[#F6F0E6]/65">{item.role}</p>
                      </div>
                      <span className="text-sm font-semibold text-[#E4B384] tabular-nums shrink-0">
                        {item.measure}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer Row: Sensory Notes + Order Button */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <p className="text-xs font-medium text-[#F6F0E6]/62">
                    {activeMood.sensoryNotes.join(' · ')}
                  </p>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    onClick={handleOrderFeatured}
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#66B892] ${
                      isAdded
                        ? 'bg-[#28664E] text-[#F6F0E6]'
                        : 'bg-[#F6F0E6] text-[#0F1D19] hover:bg-[#E4B384] hover:text-[#0F1D19]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Added to Pickup Tray</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" aria-hidden="true" />
                        <span>Add {activeMood.drinkName}</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
