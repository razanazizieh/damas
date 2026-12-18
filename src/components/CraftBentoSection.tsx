import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CRAFT_ASSETS } from '../data/menuData';
import { siteConfig } from '../config/siteConfig';
import {
  StoneMillIcon,
  BambooWhiskIcon,
  EspressoCurveIcon,
  BotanicalDropIcon,
} from './Icons';

export const CraftBentoSection: React.FC = () => {
  const whiskCardRef = useRef<HTMLDivElement>(null);
  const [craftImgError, setCraftImgError] = useState(false);
  const [craftImgLoaded, setCraftImgLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: whiskCardRef,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);

  return (
    <section
      id="craft"
      className="scroll-mt-24 py-24 sm:py-32 bg-[#E5ECE7]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14 sm:mb-16"
        >
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#2D5344]">
              Coffee Craft · Origin to Glass
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-[#0F1D19] [text-wrap:balance]">
              Unhurried Extraction,
              <br />
              <span className="italic font-medium text-[#28664E]">Naturally Sweetened.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#0F1D19]/75 leading-relaxed">
            Every morning at {siteConfig.brand.name} begins with chilled stoneware bowls, hand-split bamboo whisks,
            toasted almond &amp; wildflower honey infusions, and small-lot coffee rested fourteen days off-roast.
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid with Midnight Sage & Toasted Almond Contrast */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7">
          {/* Card 1: Cold-Whisking Ritual Photography Card (7 cols) */}
          <motion.div
            ref={whiskCardRef}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            whileHover={{ y: -5 }}
            transition={{
              opacity: { duration: 0.5 },
              y: { type: 'spring', stiffness: 220, damping: 22 },
            }}
            className="md:col-span-7 relative rounded-[28px] overflow-hidden border border-[#1E352D] bg-[#0F1D19] min-h-[360px] sm:min-h-[420px] flex flex-col justify-end shadow-[0_20px_48px_-20px_rgba(15,29,25,0.28)]"
          >
            <div className="absolute inset-0 overflow-hidden">
              {!craftImgError ? (
                <>
                  {!craftImgLoaded && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 skeleton-shimmer pointer-events-none"
                    />
                  )}
                  <motion.img
                    style={{ y: imgY, scale: 1.14 }}
                    src={CRAFT_ASSETS.whisking}
                    alt="Artisanal barista cold-whisking emerald Uji matcha in a matte black ceramic bowl"
                    referrerPolicy="no-referrer"
                    onLoad={() => setCraftImgLoaded(true)}
                    onError={() => setCraftImgError(true)}
                    className={`w-full h-full object-cover transition-opacity duration-500 ${
                      craftImgLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </>
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0F1D19] to-[#28664E]/60" />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0F1D19]/94 via-[#0F1D19]/42 to-transparent"
              />
            </div>

            <div className="relative z-10 p-7 sm:p-9 text-[#F6F0E6] space-y-3 max-w-lg">
              <div className="text-[#E4B384]">
                <BambooWhiskIcon className="w-7 h-7" />
              </div>
              <p className="text-xs font-medium tracking-wide text-[#E4B384]">
                01. The Cold-Whisking Ritual
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold leading-snug">
                80-Prong Bamboo Precision at 18°C
              </h3>
              <p className="text-sm text-[#F6F0E6]/82 leading-relaxed">
                Whisking first-harvest Samidori in chilled soft water unlocks natural L-theanine
                sweetness and jade luminescence—never scorching delicate tea catechins.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Deep Midnight Sage Cultivar Card (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            whileHover={{ y: -5 }}
            transition={{
              opacity: { duration: 0.5, delay: 0.08 },
              y: { type: 'spring', stiffness: 220, damping: 22, delay: 0.06 },
            }}
            className="md:col-span-5 rounded-[28px] bg-[#153328] text-[#F6F0E6] border border-[#285343] p-7 sm:p-9 flex flex-col justify-between gap-8 shadow-[0_22px_48px_-18px_rgba(15,29,25,0.28)]"
          >
            <div className="space-y-4">
              <div className="text-[#8AD1B0]">
                <StoneMillIcon className="w-8 h-8" />
              </div>
              <p className="text-xs font-semibold tracking-wide text-[#8AD1B0]">
                02. Uji Cultivar Sourcing
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F6F0E6] leading-snug">
                Granite-Milled 40g per Hour
              </h3>
              <p className="text-sm text-[#F6F0E6]/82 leading-relaxed">
                Our shade-grown leaves are harvested once each May in Shirakawa, Uji, then ground on
                slow-turning granite wheels in climate-controlled dark rooms and nitrogen-sealed for
                flight.
              </p>
            </div>

            <div className="pt-4 grid grid-cols-2 gap-4">
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#E4B384] tabular-nums">
                  5–10 μm
                </p>
                <p className="text-xs text-[#F6F0E6]/72 mt-0.5">Particle fineness</p>
              </div>
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#E4B384] tabular-nums">
                  100%
                </p>
                <p className="text-xs text-[#F6F0E6]/72 mt-0.5">Single-estate tencha</p>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Ivory Porcelain Toasted Almond Espresso Card (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            whileHover={{ y: -5 }}
            transition={{
              opacity: { duration: 0.5, delay: 0.14 },
              y: { type: 'spring', stiffness: 220, damping: 22, delay: 0.1 },
            }}
            className="md:col-span-5 rounded-[28px] bg-[#FCF9F3] border border-[#C9D6CE] p-7 sm:p-9 flex flex-col justify-between gap-7 shadow-[0_18px_40px_-18px_rgba(15,29,25,0.12)]"
          >
            <div className="space-y-4">
              <div className="text-[#C2834A]">
                <EspressoCurveIcon className="w-8 h-8" />
              </div>
              <p className="text-xs font-semibold tracking-wide text-[#965D2D]">
                03. Single-Origin Espresso
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F1D19] leading-snug">
                Sweetness Before Bitterness
              </h3>
              <p className="text-sm text-[#0F1D19]/75 leading-relaxed">
                We pull high-elevation washed Colombian Caturra and Kenyan SL28 through custom
                declining-pressure profiles—highlighting toasted almond, cacao nib, and stone
                fruit.
              </p>
            </div>

            <p className="text-xs font-semibold text-[#965D2D] pt-2 tabular-nums">
              20g dose · 38g yield · 31s extraction
            </p>
          </motion.div>

          {/* Card 4: Toasted Almond Warmth & Botanical Infusions (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            whileHover={{ y: -5 }}
            transition={{
              opacity: { duration: 0.5, delay: 0.2 },
              y: { type: 'spring', stiffness: 220, damping: 22, delay: 0.14 },
            }}
            className="md:col-span-7 rounded-[28px] bg-[#F6F0E6] border border-[#D4C7B4] p-7 sm:p-9 flex flex-col justify-between gap-7 shadow-[0_16px_38px_-18px_rgba(15,29,25,0.1)]"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
              <div className="space-y-4 max-w-md">
                <div className="text-[#C84358]">
                  <BotanicalDropIcon className="w-8 h-8" />
                </div>
                <p className="text-xs font-semibold tracking-wide text-[#9E2B3E]">
                  04. Toasted Almond &amp; Botanical Infusions
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F1D19] leading-snug">
                  Wildflower Nectar &amp; Roasted Demerara
                </h3>
                <p className="text-sm text-[#0F1D19]/75 leading-relaxed">
                  Zero artificial syrups ever touch our espresso bar. Every morning we press fresh
                  house almond cream, steep dried Oaxaca hibiscus with Oregon raspberries, and toast
                  raw Demerara caramel.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
              <div>
                <p className="text-sm font-semibold text-[#0F1D19]">Toasted Almond Cream</p>
                <p className="text-xs text-[#0F1D19]/64 mt-0.5">House-pressed Valencia almonds</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F1D19]">Oaxaca Hibiscus</p>
                <p className="text-xs text-[#0F1D19]/64 mt-0.5">Cold-steeped 14 hours</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F1D19]">Raw Demerara</p>
                <p className="text-xs text-[#0F1D19]/64 mt-0.5">Copper-toasted caramel</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
