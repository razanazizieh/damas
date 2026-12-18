import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, Clock } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SkeletonImage } from './Skeleton';
import { BrewingGuidesSection } from './BrewingGuidesSection';

interface OurStoryViewProps {
  onGoToMenu: () => void;
  onGoToReserve: () => void;
}

export const OurStoryView: React.FC<OurStoryViewProps> = ({
  onGoToMenu,
  onGoToReserve,
}) => {
  const [activeGuideId, setActiveGuideId] = useState(siteConfig.story.brewingGuides[0].id);
  const activeGuide =
    siteConfig.story.brewingGuides.find((g) => g.id === activeGuideId) ??
    siteConfig.story.brewingGuides[0];

  const [secondsLeft, setSecondsLeft] = useState(activeGuide.durationSeconds);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    setSecondsLeft(activeGuide.durationSeconds);
    setIsRunning(false);
  }, [activeGuide]);

  useEffect(() => {
    if (!isRunning) return;
    if (secondsLeft <= 0) {
      setIsRunning(false);
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning, secondsLeft]);

  const progress =
    ((activeGuide.durationSeconds - secondsLeft) / activeGuide.durationSeconds) * 100;

  return (
    <section className="pt-28 pb-24 sm:pt-36 sm:pb-32 bg-[#F6F0E6] min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-24 sm:space-y-28">
        {/* Editorial Story Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#28664E]">
              {siteConfig.story.heroKicker}
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl font-semibold tracking-tight text-[#0F1D19] leading-[1.04] [text-wrap:balance]">
              {siteConfig.story.heroTitle}
            </h1>
            <p className="text-base sm:text-[17px] leading-[1.7] text-[#0F1D19]/76 max-w-[54ch]">
              {siteConfig.story.heroLead}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={onGoToMenu}
                className="px-6 py-3 rounded-full bg-[#0F1D19] text-[#F6F0E6] text-sm font-medium hover:bg-[#28664E] transition-colors cursor-pointer"
              >
                Explore Full Menu
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={onGoToReserve}
                className="px-6 py-3 rounded-full bg-[#FCF9F3] border border-[#DCD0BE] text-sm font-medium text-[#0F1D19] hover:border-[#28664E] hover:text-[#28664E] transition-colors cursor-pointer"
              >
                Visit Our Café
              </motion.button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-[28px] overflow-hidden border border-[#DCD0BE] shadow-[0_24px_56px_-20px_rgba(15,29,25,0.2)] bg-[#EDE2D0]">
              <SkeletonImage
                src={siteConfig.assets.space}
                alt={`${siteConfig.brand.name} sunlit timber and stone coffee bar interior`}
              />
            </div>
          </div>
        </motion.div>

        {/* Sourcing Pillars & Gallery Cards */}
        <div className="space-y-10">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-[#965D2D]">
              Direct Trade &amp; Ecological Harvest
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#0F1D19]">
              Three Origins Behind Every Cup
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {siteConfig.story.pillars.map((pillar, index) => (
              <motion.article
                key={pillar.index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -6 }}
                transition={{
                  opacity: { duration: 0.45, delay: index * 0.08 },
                  y: { type: 'spring', stiffness: 220, damping: 22 },
                }}
                className="rounded-[28px] bg-[#FCF9F3] border border-[#DCD0BE] p-5 flex flex-col justify-between shadow-[0_14px_34px_-16px_rgba(15,29,25,0.1)]"
              >
                <div>
                  <div className="aspect-[4/3] rounded-[20px] overflow-hidden mb-5 bg-[#EDE2D0]">
                    <SkeletonImage src={pillar.image} alt={pillar.title} />
                  </div>
                  <p className="text-xs font-semibold text-[#28664E] mb-1.5">
                    {pillar.index}. {pillar.location}
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold text-[#0F1D19] mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#0F1D19]/74 leading-relaxed mb-4">
                    {pillar.description}
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#965D2D] tabular-nums pt-2">
                  {pillar.metric}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Interactive Step-by-Step Brewing Guides (Matcha & Espresso SVGs) */}
        <BrewingGuidesSection />

        {/* Interactive Brewing Guides + Live Whisk Timer */}
        <div className="rounded-[32px] bg-[#FCF9F3] border border-[#DCD0BE] p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_-24px_rgba(15,29,25,0.12)]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-semibold tracking-wide text-[#28664E]">
                Home &amp; Bar Rituals · Extraction Timer
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F1D19]">
                Craft at Your Own Counter
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Select brewing guide"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-[#EDE2D0] border border-[#DCD0BE] self-start lg:self-auto"
            >
              {siteConfig.story.brewingGuides.map((guide) => {
                const isSelected = guide.id === activeGuideId;
                return (
                  <button
                    key={guide.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveGuideId(guide.id)}
                    className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-full whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      isSelected
                        ? 'text-[#F6F0E6] font-semibold'
                        : 'text-[#0F1D19]/70 hover:text-[#0F1D19]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="story-guide-indicator"
                        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                        className="absolute inset-0 rounded-full bg-[#28664E] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{guide.method}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeGuide.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ type: 'spring', stiffness: 240, damping: 24 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <div className="lg:col-span-5 space-y-5">
                <div className="aspect-[4/3] rounded-[22px] overflow-hidden bg-[#EDE2D0] border border-[#DCD0BE]">
                  <SkeletonImage src={activeGuide.image} alt={activeGuide.title} />
                </div>

                {/* Interactive Whisk / Steep Timer */}
                <div className="p-5 rounded-2xl bg-[#F6F0E6] border border-[#DCD0BE] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#28664E]">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      Ritual Timer
                    </span>
                    <span className="font-editorial text-2xl font-semibold text-[#0F1D19] tabular-nums">
                      {secondsLeft}s
                    </span>
                  </div>

                  <div className="h-1.5 rounded-full bg-[#DCD0BE] overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#28664E] via-[#C2834A] to-[#C84358]"
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        if (secondsLeft === 0) setSecondsLeft(activeGuide.durationSeconds);
                        setIsRunning((prev) => !prev);
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#0F1D19] text-[#F6F0E6] text-xs font-medium hover:bg-[#28664E] transition-colors cursor-pointer"
                    >
                      {isRunning ? (
                        <>
                          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{secondsLeft === 0 ? 'Restart Timer' : 'Start Timer'}</span>
                        </>
                      )}
                    </motion.button>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => {
                        setIsRunning(false);
                        setSecondsLeft(activeGuide.durationSeconds);
                      }}
                      className="p-2.5 rounded-full bg-[#FCF9F3] border border-[#DCD0BE] text-[#0F1D19]/75 hover:text-[#0F1D19] cursor-pointer"
                      aria-label="Reset timer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F1D19]">
                    {activeGuide.title}
                  </h3>
                  <p className="text-sm text-[#0F1D19]/74 leading-relaxed">
                    {activeGuide.summary}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-[#EDE2D0]">
                  <div>
                    <p className="text-xs text-[#0F1D19]/62">Target Ratio</p>
                    <p className="text-sm font-semibold text-[#0F1D19] tabular-nums mt-0.5">
                      {activeGuide.ratio}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#0F1D19]/62">Water Temperature</p>
                    <p className="text-sm font-semibold text-[#0F1D19] tabular-nums mt-0.5">
                      {activeGuide.temperature}
                    </p>
                  </div>
                </div>

                <ol className="space-y-3">
                  {activeGuide.steps.map((step, i) => (
                    <li
                      key={step}
                      className="flex gap-4 p-4 rounded-2xl bg-[#F6F0E6] border border-[#DCD0BE]/80 text-sm text-[#0F1D19]/85 leading-relaxed"
                    >
                      <span className="font-editorial text-lg font-semibold text-[#28664E] tabular-nums shrink-0">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
