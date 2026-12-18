import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { RotateCw, Plus, Check } from 'lucide-react';
import { siteConfig, type CatalogItem } from '../config/siteConfig';
import { SkeletonImage } from './Skeleton';

interface HeroSectionProps {
  onExploreMenu: () => void;
  onOpenReserve: () => void;
  onAddToOrder: (drink: CatalogItem, milk: string, sweetness: string) => void;
}

const REST_TRANSFORMS = [
  { x: -34, y: 18, rotate: -9, scale: 0.94 },
  { x: 0, y: 0, rotate: 0, scale: 1 },
  { x: 36, y: 22, rotate: 9, scale: 0.94 },
];

const FAN_TRANSFORMS = [
  { x: -116, y: 18, rotate: -15, scale: 0.96 },
  { x: 0, y: -14, rotate: 0, scale: 1.02 },
  { x: 116, y: 18, rotate: 15, scale: 0.96 },
];

const AUTONOMOUS_LOOPS = [
  {
    xWave: [0, -18, 0],
    yWave: [-7, 9, -7],
    rotWave: [0, -3.5, 0],
    duration: 6.8,
    delay: 0,
    sheenDelay: 1.2,
  },
  {
    xWave: [0, 0, 0],
    yWave: [6, -10, 6],
    rotWave: [-0.8, 0.8, -0.8],
    duration: 7.4,
    delay: 0.4,
    sheenDelay: 3.4,
  },
  {
    xWave: [0, 18, 0],
    yWave: [-5, 8, -5],
    rotWave: [0, 3.5, 0],
    duration: 7.0,
    delay: 0.8,
    sheenDelay: 5.6,
  },
];

const METRIC_BLOOM_COLORS = ['#28664E', '#C84358', '#965D2D'];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreMenu,
  onOpenReserve,
  onAddToOrder,
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const deckStageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [isDeckHovered, setIsDeckHovered] = useState(false);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [spotlightCardId, setSpotlightCardId] = useState<string | null>(null);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [addedCardId, setAddedCardId] = useState<string | null>(null);
  const [hasDealt, setHasDealt] = useState(false);

  // Magnetic primary CTA tracking
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const smoothMagX = useSpring(magX, { stiffness: 220, damping: 22 });
  const smoothMagY = useSpring(magY, { stiffness: 220, damping: 22 });

  // 3D Stage mouse-tilt parallax tracking
  const stageRotateX = useMotionValue(0);
  const stageRotateY = useMotionValue(0);
  const smoothStageRotateX = useSpring(stageRotateX, { stiffness: 180, damping: 24 });
  const smoothStageRotateY = useSpring(stageRotateY, { stiffness: 180, damping: 24 });

  const handleBtnMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    magX.set((e.clientX - (rect.left + rect.width / 2)) * 0.22);
    magY.set((e.clientY - (rect.top + rect.height / 2)) * 0.22);
  };

  const handleBtnLeave = () => {
    magX.set(0);
    magY.set(0);
  };

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!deckStageRef.current) return;
    const rect = deckStageRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    stageRotateY.set(normX * 10);
    stageRotateX.set(-normY * 8);
  };

  const handleStageLeave = () => {
    setIsDeckHovered(false);
    setHoveredCardId(null);
    stageRotateX.set(0);
    stageRotateY.set(0);
  };

  const toggleFlip = (cardId: string) => {
    setSpotlightCardId(cardId);
    setFlippedCards((prev) => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  const handleQuickAddFromCard = (e: React.MouseEvent, drinkId: string, cardId: string) => {
    e.stopPropagation();
    const matched = siteConfig.menu.items.find((d) => d.id === drinkId);
    if (!matched) return;
    onAddToOrder(matched, matched.milkOptions[0], matched.sweetnessOptions[0]);
    setAddedCardId(cardId);
    window.setTimeout(() => {
      setAddedCardId((prev) => (prev === cardId ? null : prev));
    }, 1200);
  };

  // Determine the currently blooming botanical accent color across the Hero
  const activeCardId = hoveredCardId ?? spotlightCardId ?? siteConfig.hero.deckCards[1].id;
  const activeCard =
    siteConfig.hero.deckCards.find((c) => c.id === activeCardId) ?? siteConfig.hero.deckCards[1];
  const bloomingHex = activeCard.accentHex;
  const bloomingTextHex = bloomingHex === '#C2834A' ? '#965D2D' : bloomingHex;

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.04 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 240, damping: 22 },
    },
  };

  return (
    <section
      id="top"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32 overflow-hidden bg-[#F6F0E6]"
    >
      {/* Crisp Daylight Coffee House Botanical & Toasted Almond Halo Field */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Top-left Midnight Sage & Matcha Ambient Bloom */}
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.24, 0.36, 0.24],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full bg-radial from-[#5C8272]/28 via-[#28664E]/10 to-transparent blur-3xl"
        />

        {/* Center-Right Hibiscus Blossom Rose Bloom */}
        <motion.div
          animate={{
            scale: [1.05, 0.96, 1.05],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{ duration: 10.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
          className="absolute top-12 right-[8%] w-[440px] h-[440px] rounded-full bg-radial from-[#C84358]/22 via-[#C84358]/6 to-transparent blur-3xl"
        />

        {/* Lower Toasted Almond Roast Warmth Glow */}
        <motion.div
          animate={{
            scale: [0.98, 1.1, 0.98],
            opacity: [0.26, 0.38, 0.26],
          }}
          transition={{ duration: 11.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          className="absolute -bottom-24 left-[32%] w-[460px] h-[400px] rounded-full bg-radial from-[#C2834A]/28 via-[#C2834A]/8 to-transparent blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Asymmetric Left Editorial Copy */}
          <motion.div
            className="lg:col-span-6 space-y-7"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Clean Editorial Kicker */}
            <motion.p
              variants={itemVariants}
              className="text-xs sm:text-sm font-semibold tracking-wide text-[#28664E]"
            >
              {siteConfig.hero.kicker}
            </motion.p>

            {/* Bold Masked Baseline Typography with Reactive Blooming Color Accent */}
            <h1 className="font-editorial text-[clamp(3.15rem,5.9vw,5.35rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-[#0F1D19] [text-wrap:balance]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  {siteConfig.hero.headlineLine1}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block italic font-medium transition-colors duration-500"
                  style={{ color: bloomingTextHex }}
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  {siteConfig.hero.headlineLine2}
                </motion.span>
              </span>
            </h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-[17px] leading-[1.68] text-[#0F1D19]/78 max-w-[48ch]"
            >
              {siteConfig.hero.subcopy}
            </motion.p>

            {/* Magnetic Midnight-Sage Primary CTA */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <motion.button
                ref={btnRef}
                type="button"
                onClick={onExploreMenu}
                onPointerMove={handleBtnMove}
                onPointerLeave={handleBtnLeave}
                style={{ x: smoothMagX, y: smoothMagY }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="group/cta relative overflow-hidden px-7 py-3.5 rounded-full bg-[#0F1D19] text-[#F6F0E6] text-sm font-semibold tracking-wide shadow-[0_18px_38px_-10px_rgba(15,29,25,0.42)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C84358]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#28664E] via-[#965D2D] to-[#9E2B3E] opacity-0 group-hover/cta:opacity-100 transition-opacity duration-300"
                />
                <span className="relative z-10">{siteConfig.hero.primaryCta}</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={onOpenReserve}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="px-6 py-3.5 rounded-full bg-[#FCF9F3] border border-[#DCD0BE] text-sm font-semibold text-[#0F1D19] hover:border-[#C84358] hover:text-[#9E2B3E] transition-colors duration-200 shadow-[0_10px_24px_-12px_rgba(15,29,25,0.12)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C84358]"
              >
                {siteConfig.hero.secondaryCta}
              </motion.button>
            </motion.div>

            {/* Unboxed Chromatic Metrics Strip */}
            <motion.div
              variants={itemVariants}
              className="pt-4 grid grid-cols-3 gap-6 max-w-md"
            >
              {siteConfig.hero.metrics.map((metric, idx) => (
                <div key={metric.value} className="space-y-1">
                  <p
                    className="font-editorial text-2xl sm:text-[28px] font-semibold tabular-nums leading-none"
                    style={{ color: METRIC_BLOOM_COLORS[idx % METRIC_BLOOM_COLORS.length] }}
                  >
                    {metric.value}
                  </p>
                  <p className="text-xs font-medium text-[#0F1D19]/70">{metric.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Asymmetric Right Interactive 3D-Tilt & Color-Blooming Playing-Card Fan Deck */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <motion.div
              ref={deckStageRef}
              onMouseEnter={() => setIsDeckHovered(true)}
              onPointerMove={handleStageMove}
              onMouseLeave={handleStageLeave}
              style={{
                rotateX: smoothStageRotateX,
                rotateY: smoothStageRotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative w-full max-w-[500px] h-[440px] sm:h-[490px] flex items-center justify-center [perspective:1400px]"
            >
              {/* Subtle Breathing Botanical Radial Glow (Sage -> Matcha -> Hibiscus) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                {/* Sage Radial Lobe */}
                <motion.div
                  initial={{ scale: 0.94, opacity: 0.45 }}
                  animate={
                    shouldReduceMotion
                      ? { scale: 1, opacity: 0.45 }
                      : {
                          scale: [0.92, 1.1, 0.98, 0.92],
                          opacity: [0.75, 0.28, 0.45, 0.75],
                          x: [-14, 8, -6, -14],
                          y: [-10, 6, -4, -10],
                        }
                  }
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    background:
                      'radial-gradient(circle, rgba(92, 130, 114, 0.52) 0%, rgba(92, 130, 114, 0.18) 45%, transparent 72%)',
                  }}
                  className="absolute w-[400px] h-[420px] rounded-full blur-[48px]"
                />

                {/* Matcha Radial Lobe */}
                <motion.div
                  initial={{ scale: 1, opacity: 0.42 }}
                  animate={
                    shouldReduceMotion
                      ? { scale: 1, opacity: 0.42 }
                      : {
                          scale: [1.04, 0.92, 1.12, 1.04],
                          opacity: [0.28, 0.85, 0.35, 0.28],
                          x: [10, -12, 6, 10],
                          y: [8, -8, 10, 8],
                        }
                  }
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    background:
                      'radial-gradient(circle, rgba(40, 102, 78, 0.5) 0%, rgba(40, 102, 78, 0.18) 45%, transparent 72%)',
                  }}
                  className="absolute w-[390px] h-[410px] rounded-full blur-[50px]"
                />

                {/* Hibiscus Radial Lobe */}
                <motion.div
                  initial={{ scale: 0.98, opacity: 0.38 }}
                  animate={
                    shouldReduceMotion
                      ? { scale: 1, opacity: 0.38 }
                      : {
                          scale: [0.96, 1.04, 1.11, 0.96],
                          opacity: [0.26, 0.3, 0.84, 0.26],
                          x: [4, 12, -10, 4],
                          y: [12, -6, -8, 12],
                        }
                  }
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    background:
                      'radial-gradient(circle, rgba(200, 67, 88, 0.44) 0%, rgba(200, 67, 88, 0.14) 46%, transparent 72%)',
                  }}
                  className="absolute w-[380px] h-[400px] rounded-full blur-[52px]"
                />

                {/* Reactive Card-Focus Tint Core */}
                <motion.div
                  animate={{
                    scale: isDeckHovered ? 1.16 : 0.98,
                    opacity: isDeckHovered ? 0.46 : 0.18,
                    background: `radial-gradient(circle, ${bloomingHex} 0%, transparent 70%)`,
                  }}
                  transition={{
                    background: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                    scale: { type: 'spring', stiffness: 180, damping: 22 },
                    opacity: { duration: 0.5 },
                  }}
                  className="absolute w-[290px] h-[310px] rounded-full blur-[60px]"
                />
              </div>

              {siteConfig.hero.deckCards.map((card, index) => {
                const rest = REST_TRANSFORMS[index];
                const fanned = FAN_TRANSFORMS[index];
                const loop = AUTONOMOUS_LOOPS[index];
                const isCardHovered = hoveredCardId === card.id;
                const isSpotlight = spotlightCardId === card.id;
                const isFlipped = Boolean(flippedCards[card.id]);
                const isAdded = addedCardId === card.id;

                const anyFlipped = Object.values(flippedCards).some(Boolean);
                const isInteractiveOverride = isDeckHovered || anyFlipped || Boolean(spotlightCardId);
                const target = isInteractiveOverride ? fanned : rest;

                const zIndex =
                  isCardHovered || isFlipped ? 40 : isSpotlight ? 32 : index === 1 ? 20 : 10 + index;

                const entranceDelay = shouldReduceMotion ? 0 : 0.12 + index * 0.13;
                const initialRotate = (index - 1) * 16 - 8;

                return (
                  <motion.div
                    key={card.id}
                    initial={
                      shouldReduceMotion
                        ? {
                            opacity: 1,
                            x: rest.x,
                            y: rest.y,
                            rotate: rest.rotate,
                            scale: rest.scale,
                          }
                        : {
                            opacity: 0,
                            y: 190,
                            x: (index - 1) * 14,
                            rotate: initialRotate,
                            scale: 0.82,
                          }
                    }
                    animate={{
                      opacity: 1,
                      x: target.x,
                      y: isCardHovered || isSpotlight ? target.y - 22 : target.y,
                      rotate: isCardHovered || isSpotlight ? target.rotate * 0.3 : target.rotate,
                      scale: isCardHovered || isSpotlight ? 1.05 : target.scale,
                      zIndex,
                    }}
                    transition={
                      hasDealt || shouldReduceMotion
                        ? {
                            type: 'spring',
                            stiffness: 250,
                            damping: 20,
                            mass: 0.9,
                          }
                        : {
                            type: 'spring',
                            stiffness: 215,
                            damping: 14,
                            mass: 0.92,
                            delay: entranceDelay,
                            opacity: { duration: 0.34, delay: entranceDelay, ease: 'easeOut' },
                          }
                    }
                    onAnimationComplete={() => {
                      if (index === siteConfig.hero.deckCards.length - 1 && !hasDealt) {
                        setHasDealt(true);
                      }
                    }}
                    onMouseEnter={() => {
                      setHoveredCardId(card.id);
                      setSpotlightCardId(card.id);
                    }}
                    onMouseLeave={() =>
                      setHoveredCardId((prev) => (prev === card.id ? null : prev))
                    }
                    onClick={() => toggleFlip(card.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleFlip(card.id);
                      }
                    }}
                    aria-label={`${card.title} card — click to ${isFlipped ? 'view photo' : 'reveal tasting notes and ingredients'}`}
                    className="absolute w-[225px] sm:w-[260px] h-[330px] sm:h-[378px] cursor-pointer [perspective:1200px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#28664E] rounded-[26px]"
                  >
                    {/* Autonomous Organic Ambient Loop */}
                    <motion.div
                      animate={
                        isInteractiveOverride
                          ? { x: 0, y: 0, rotate: 0 }
                          : {
                              x: loop.xWave,
                              y: loop.yWave,
                              rotate: loop.rotWave,
                            }
                      }
                      transition={
                        isInteractiveOverride
                          ? { type: 'spring', stiffness: 220, damping: 22 }
                          : {
                              duration: loop.duration,
                              delay: loop.delay,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }
                      }
                      className="w-full h-full"
                    >
                      {/* 3D Flip Container */}
                      <motion.div
                        animate={{ rotateY: isFlipped ? 180 : 0 }}
                        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                        style={{ transformStyle: 'preserve-3d' }}
                        className="relative w-full h-full"
                      >
                        {/* Front Face */}
                        <div
                          style={{
                            backfaceVisibility: 'hidden',
                            boxShadow:
                              isCardHovered || isSpotlight
                                ? `0 28px 60px -14px ${card.accentHex}55, 0 18px 36px -14px rgba(15,29,25,0.28)`
                                : '0 24px 50px -14px rgba(15,29,25,0.24)',
                          }}
                          className="absolute inset-0 rounded-[26px] overflow-hidden bg-[#FCF9F3] border-2 border-[#FCF9F3] transition-shadow duration-300"
                        >
                          <SkeletonImage
                            src={card.image}
                            alt={card.alt}
                            fallbackLabel={card.title}
                            fallbackClassName="w-full h-full flex items-center justify-center p-6 bg-gradient-to-br from-[#F6F0E6] to-[#28664E]/20 text-center"
                          />

                          {/* Soft Passing Light Reflection Sheen */}
                          <motion.div
                            aria-hidden="true"
                            initial={{ x: '-140%' }}
                            animate={{ x: ['-140%', '220%'] }}
                            transition={{
                              duration: 2.6,
                              delay: loop.sheenDelay,
                              repeat: Infinity,
                              repeatDelay: 5.5,
                              ease: [0.25, 0.1, 0.25, 1],
                            }}
                            className="pointer-events-none absolute inset-y-0 -left-1/2 w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                          />

                          <div
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0F1D19]/90 via-[#0F1D19]/40 to-transparent"
                          />

                          {/* Frosted Glass Tasting-Note Badge */}
                          <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FCF9F3]/92 backdrop-blur-md border border-[#DCD0BE] shadow-sm">
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: card.accentHex }}
                              aria-hidden="true"
                            />
                            <span className="text-[11px] font-semibold tracking-wide text-[#0F1D19]">
                              {card.badgeLabel}
                            </span>
                          </div>

                          <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#0F1D19]/62 backdrop-blur-md text-[#F6F0E6] flex items-center justify-center">
                            <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                          </div>

                          <div className="absolute inset-x-0 bottom-0 p-4 text-[#F6F0E6]">
                            <p
                              className="text-[11px] font-semibold tracking-wide"
                              style={{ color: card.accentHex === '#C84358' ? '#F59EAE' : '#E4B384' }}
                            >
                              {card.subtitle}
                            </p>
                            <p className="font-editorial text-lg sm:text-xl font-semibold leading-tight mt-0.5">
                              {card.title}
                            </p>
                          </div>
                        </div>

                        {/* Back Face: Tasting Notes & Ingredients */}
                        <div
                          style={{
                            backfaceVisibility: 'hidden',
                            transform: 'rotateY(180deg)',
                            boxShadow: `0 28px 60px -14px ${card.accentHex}45, 0 18px 36px -14px rgba(15,29,25,0.22)`,
                          }}
                          className="absolute inset-0 rounded-[26px] bg-[#FCF9F3] border border-[#DCD0BE] p-5 sm:p-6 flex flex-col justify-between text-[#0F1D19]"
                        >
                          <div className="space-y-3.5">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className="font-editorial text-sm font-semibold"
                                style={{ color: card.accentHex }}
                              >
                                {siteConfig.brand.name} Tasting Card
                              </span>
                              <RotateCw
                                className="w-3.5 h-3.5 text-[#0F1D19]/45"
                                aria-hidden="true"
                              />
                            </div>

                            <div>
                              <h3 className="font-editorial text-xl font-semibold text-[#0F1D19] leading-snug">
                                {card.title}
                              </h3>
                              <p className="text-xs text-[#0F1D19]/60 mt-0.5">{card.origin}</p>
                            </div>

                            <div className="pt-2">
                              <p className="text-[11px] font-semibold text-[#0F1D19]/55 mb-1">
                                Tasting Notes
                              </p>
                              <p className="text-xs font-medium text-[#0F1D19]">
                                {card.tastingNotes.join(' · ')}
                              </p>
                            </div>

                            <div className="pt-1 space-y-1.5">
                              <p
                                className="text-[11px] font-semibold"
                                style={{ color: card.accentHex }}
                              >
                                Ingredients &amp; Craft
                              </p>
                              <p className="text-xs leading-relaxed text-[#0F1D19]/80">
                                {card.ingredientsNote}
                              </p>
                            </div>
                          </div>

                          <div className="pt-2 space-y-2.5">
                            <p className="text-[11px] font-medium text-[#0F1D19]/65 tabular-nums">
                              {card.craftDetails}
                            </p>
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.96 }}
                              onClick={(e) => handleQuickAddFromCard(e, card.drinkId, card.id)}
                              style={
                                !isAdded ? { backgroundColor: '#0F1D19' } : { backgroundColor: card.accentHex }
                              }
                              className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full text-xs font-medium text-[#F6F0E6] transition-colors cursor-pointer"
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Added to Tray</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Add This Pour</span>
                                </>
                              )}
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Interactive Blooming Color Aura Switcher Pills */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              {siteConfig.hero.deckCards.map((card) => {
                const isSelected = activeCard.id === card.id;
                return (
                  <motion.button
                    key={card.id}
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      setSpotlightCardId((prev) => (prev === card.id ? null : card.id));
                    }}
                    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#FCF9F3] text-[#0F1D19] shadow-[0_8px_20px_-8px_rgba(15,29,25,0.16)] border border-[#DCD0BE]'
                        : 'text-[#0F1D19]/68 hover:text-[#0F1D19] bg-[#EDE2D0]/85 border border-transparent'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0 transition-transform duration-200"
                      style={{
                        backgroundColor: card.accentHex,
                        transform: isSelected ? 'scale(1.15)' : 'scale(1)',
                      }}
                      aria-hidden="true"
                    />
                    <span>{card.badgeLabel}</span>
                  </motion.button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-[#0F1D19]/58 mt-2.5 text-center">
              Hover stack to tilt &amp; fan · Click any card to flip tasting notes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
