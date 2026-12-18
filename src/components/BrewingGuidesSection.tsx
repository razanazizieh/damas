import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';

type BrewMethodId = 'matcha' | 'espresso';

interface BrewStep {
  number: string;
  title: string;
  parameter: string;
  instruction: string;
  caption: string;
}

interface BrewMethodGuide {
  id: BrewMethodId;
  label: string;
  kicker: string;
  headline: string;
  accentHex: string;
  pillClass: string;
  steps: BrewStep[];
}

const BREWING_METHODS: BrewMethodGuide[] = [
  {
    id: 'matcha',
    label: 'Matcha Preparation',
    kicker: 'Uji Samidori · Stoneware Chawan & 80-Prong Chasen',
    headline: 'Cold-Whisked Ceremonial Matcha',
    accentHex: '#28664E',
    pillClass: 'bg-[#28664E] shadow-[0_6px_16px_-4px_rgba(40,102,78,0.42)]',
    steps: [
      {
        number: '01',
        title: 'Sift Stone-Milled Tencha',
        parameter: '3.2 g · Fine Mesh',
        instruction:
          'Press first-harvest Uji Samidori through a fine stainless sieve into a pre-chilled stoneware chawan so zero static clumps resist the whisk.',
        caption: 'Breaking electrostatic clumps opens surface area before water contact.',
      },
      {
        number: '02',
        title: 'Pour Soft Mineral Water',
        parameter: '65 ml · 18°C / 64°F',
        instruction:
          'Stream chilled soft water down the inner ceramic wall. Cool or warm-soft temperatures unlock sweet L-theanine umami without bitter catechins.',
        caption: 'Low mineral hardness keeps vibrant jade brightness intact.',
      },
      {
        number: '03',
        title: 'Suspend & Whisk in W-Motion',
        parameter: '25s · 80-Prong Bamboo',
        instruction:
          'Lift your wrist slightly off the bowl floor and briskly sweep an 80-prong bamboo chasen back and forth in tight W strokes until glossy microfoam crowns the top.',
        caption: 'Finish with one slow spiral across the center to pop larger air bubbles.',
      },
      {
        number: '04',
        title: 'Cascade Over Ice & Honey',
        parameter: '180 ml Oat · 8 ml Nectar',
        instruction:
          'Slowly ribbon the dense emerald crema over textured barista oat milk lightly kissed with raw orange-blossom honey so distinct botanical layers remain.',
        caption: 'Served immediately while microfoam holds suspended aromatics.',
      },
    ],
  },
  {
    id: 'espresso',
    label: 'Espresso Preparation',
    kicker: 'Washed Colombian Caturra · Declining 9-Bar Profile',
    headline: 'Sweetness-First Single-Origin Espresso',
    accentHex: '#C2834A',
    pillClass: 'bg-[#965D2D] shadow-[0_6px_16px_-4px_rgba(150,93,45,0.42)]',
    steps: [
      {
        number: '01',
        title: 'Dose & Distribute Fresh Grind',
        parameter: '20.0 g · Precision Basket',
        instruction:
          'Grind medium-fine coffee rested fourteen days off-roast into a warm bottomless portafilter and gently stir with fine needles to erase density pockets.',
        caption: 'Uniform particle distribution prevents high-pressure channeling.',
      },
      {
        number: '02',
        title: 'Level Compression Tamp',
        parameter: '18 kg Force · Flat Bed',
        instruction:
          'Seat a calibrated flat tamper straight down onto the coffee bed until the resistance stops cleanly, polishing a level puck edge to edge.',
        caption: 'Consistent compression ensures even saturation across the screen.',
      },
      {
        number: '03',
        title: 'Pre-Infuse & Ramp to 9 Bar',
        parameter: '6s Bloom · 93°C / 9 Bar',
        instruction:
          'Saturate the puck softly at 3 bar until dark honey beads coalesce across the naked basket, then glide cleanly into full 9-bar pressure.',
        caption: 'Gentle wetting preserves delicate stone-fruit & cacao aromatics.',
      },
      {
        number: '04',
        title: 'Pull Tiger-Striped Crema',
        parameter: '38 g Yield · 31 Seconds',
        instruction:
          'Cut the extraction right as the coalesced stream lightens to warm hazelnut honey, capturing syrupy caramel body without dry bitterness.',
        caption: '1:1.9 brew ratio tuned for natural chocolate sweetness.',
      },
    ],
  },
];

interface MatchaSvgStageProps {
  stepIndex: number;
  reduceMotion: boolean;
}

const MatchaSvgStage: React.FC<MatchaSvgStageProps> = ({ stepIndex, reduceMotion }) => {
  return (
    <svg
      viewBox="0 0 380 280"
      fill="none"
      className="w-full h-full max-h-[290px]"
      role="img"
      aria-label={`Animated diagram for Matcha preparation step ${stepIndex + 1}`}
    >
      {/* Ambient Radial Aura Inside Midnight Sage Schematic Stage */}
      <defs>
        <radialGradient id="matchaGlowGrad" cx="50%" cy="62%" r="45%">
          <stop offset="0%" stopColor="#28664E" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#0F1D19" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="matchaLiquidGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8AD1B0" />
          <stop offset="100%" stopColor="#28664E" />
        </linearGradient>
      </defs>

      <rect width="380" height="280" fill="transparent" />
      <circle cx="190" cy="175" r="118" fill="url(#matchaGlowGrad)" />

      {/* Counter Horizon */}
      <line
        x1="48"
        y1="238"
        x2="332"
        y2="238"
        stroke="#F6F0E6"
        strokeOpacity="0.18"
        strokeWidth="1.2"
      />

      {/* Steps 1–3: Ceramic Chawan Bowl | Step 4: Tall Fluted Glass */}
      {stepIndex < 3 ? (
        <g>
          {/* Chawan Inner Liquid Fill (Steps 2 & 3) */}
          <motion.path
            d="M110 176 Q190 183 270 176 L256 220 Q190 228 124 220 Z"
            fill="url(#matchaLiquidGrad)"
            initial={false}
            animate={{
              opacity: stepIndex >= 1 ? 0.88 : 0,
              scaleY: stepIndex >= 1 ? 1 : 0.2,
            }}
            style={{ transformOrigin: '190px 220px' }}
            transition={{ duration: reduceMotion ? 0.1 : 0.65, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Step 1: Sifted Matcha Mound + Sieve + Falling Emerald Dust */}
          <motion.path
            d="M158 220 Q190 198 222 220 Z"
            fill="#8AD1B0"
            initial={false}
            animate={{
              opacity: stepIndex === 0 ? 0.92 : stepIndex === 1 ? 0.25 : 0,
              scale: stepIndex === 0 ? 1 : 0.7,
            }}
            style={{ transformOrigin: '190px 220px' }}
            transition={{ duration: 0.4 }}
          />

          {stepIndex === 0 && (
            <g>
              {/* Fine Mesh Sieve Above Chawan */}
              <motion.g
                animate={reduceMotion ? {} : { x: [-4, 4, -4] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path
                  d="M138 96 H242 L232 114 Q190 120 148 114 Z"
                  stroke="#E4B384"
                  strokeWidth="1.6"
                  fill="#F6F0E6"
                  fillOpacity="0.06"
                />
                <line x1="242" y1="98" x2="294" y2="88" stroke="#E4B384" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M156 105 H224" stroke="#E4B384" strokeOpacity="0.5" strokeDasharray="3 3" />
              </motion.g>

              {/* Sifting Emerald Powder Grains */}
              {[168, 179, 190, 201, 212].map((cx, i) => (
                <motion.circle
                  key={cx}
                  cx={cx}
                  cy={122}
                  r="2.1"
                  fill="#8AD1B0"
                  initial={{ y: 0, opacity: 0 }}
                  animate={
                    reduceMotion
                      ? { y: 48, opacity: 0.85 }
                      : {
                          y: [0, 74],
                          opacity: [0, 1, 0],
                        }
                  }
                  transition={{
                    duration: 1.35,
                    delay: i * 0.22,
                    repeat: Infinity,
                    ease: 'easeIn',
                  }}
                />
              ))}
            </g>
          )}

          {/* Step 2: Kettle Spout & Animated Water Stream */}
          {stepIndex === 1 && (
            <g>
              {/* Minimalist Gooseneck Spout Silhouette */}
              <motion.path
                d="M312 62 C282 58 268 88 250 96 L242 92 C256 76 274 42 314 48"
                stroke="#F6F0E6"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
              />
              {/* Flowing 18°C Water Arc */}
              <motion.path
                d="M244 96 Q206 116 196 184"
                stroke="#A8D8CE"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reduceMotion ? 0.1 : 0.7 }}
              />
              {!reduceMotion && (
                <motion.path
                  d="M244 96 Q206 116 196 184"
                  stroke="#F6F0E6"
                  strokeWidth="1.5"
                  strokeDasharray="6 10"
                  strokeLinecap="round"
                  fill="none"
                  animate={{ strokeDashoffset: [0, -32] }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                />
              )}
              <text x="242" y="138" fill="#A8D8CE" fontSize="11" fontWeight="600">
                18°C Soft Water
              </text>
            </g>
          )}

          {/* Step 3: 80-Prong Bamboo Chasen + W-Motion Trajectory + Microfoam */}
          {stepIndex === 2 && (
            <g>
              {/* W-Motion Dotted Guide Track */}
              <motion.path
                d="M126 164 L156 196 L190 162 L224 196 L254 164"
                stroke="#E4B384"
                strokeOpacity="0.65"
                strokeWidth="1.4"
                strokeDasharray="4 4"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6 }}
              />

              {/* Oscillating Bamboo Whisk */}
              <motion.g
                animate={
                  reduceMotion
                    ? { x: 0, y: 0 }
                    : {
                        x: [-34, -14, 14, 34, 0, -34],
                        y: [0, 8, -4, 8, -2, 0],
                        rotate: [-5, 3, -3, 5, 0, -5],
                      }
                }
                style={{ transformOrigin: '190px 100px' }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Whisk Handle */}
                <rect x="180" y="64" width="20" height="44" rx="4" stroke="#E4B384" strokeWidth="1.8" fill="#C2834A" fillOpacity="0.38" />
                <line x1="180" y1="78" x2="200" y2="78" stroke="#F6F0E6" strokeOpacity="0.55" strokeWidth="1.2" />
                {/* Whisk Prongs */}
                {[-16, -9, -3, 3, 9, 16].map((offset) => (
                  <path
                    key={offset}
                    d={`M${190 + offset * 0.5} 108 Q${190 + offset * 1.4} 142 ${190 + offset} 174`}
                    stroke="#E4B384"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                    fill="none"
                  />
                ))}
              </motion.g>

              {/* Rising Jade Microfoam Bubbles */}
              {[136, 158, 182, 206, 228, 246].map((cx, i) => (
                <motion.circle
                  key={cx}
                  cx={cx}
                  cy={174 + (i % 2) * 4}
                  r={3 + (i % 3)}
                  fill="#8AD1B0"
                  animate={
                    reduceMotion
                      ? { opacity: 0.7 }
                      : {
                          scale: [0.6, 1.15, 0.7],
                          opacity: [0.35, 0.9, 0.35],
                        }
                  }
                  transition={{ duration: 1.4, delay: i * 0.16, repeat: Infinity }}
                />
              ))}
            </g>
          )}

          {/* Stoneware Chawan Bowl Outline */}
          <path
            d="M96 154 H284 L264 218 Q258 232 234 234 H146 Q122 232 116 218 Z"
            stroke="#F6F0E6"
            strokeWidth="2.2"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Chawan Foot Ring */}
          <path d="M148 234 V238 H232 V234" stroke="#F6F0E6" strokeWidth="2" />
        </g>
      ) : (
        /* Step 4: Tall Iced Glass Layering Oat Milk, Honey Ribbon & Jade Matcha Cloud */
        <g>
          {/* Oat Milk Base Layer */}
          <motion.path
            d="M142 152 H238 L230 226 Q228 232 220 232 H160 Q152 232 150 226 Z"
            fill="#F6F0E6"
            fillOpacity="0.9"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.94 }}
            transition={{ duration: 0.45 }}
          />
          {/* Wildflower Honey Ribbon */}
          <motion.path
            d="M150 214 Q175 204 190 216 T231 212 L230 226 Q228 232 220 232 H160 Q152 232 150 226 Z"
            fill="#C84358"
            fillOpacity="0.45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          />
          {/* Matcha Cascading Top Layer */}
          <motion.path
            d="M137 96 H243 L238 156 Q214 166 190 156 Q164 148 142 156 Z"
            fill="url(#matchaLiquidGrad)"
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 0.95 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          />
          {/* Translucent Ice Cubes */}
          <rect x="158" y="122" width="24" height="24" rx="4" transform="rotate(-12 158 122)" stroke="#F6F0E6" strokeOpacity="0.55" strokeWidth="1.2" fill="#F6F0E6" fillOpacity="0.14" />
          <rect x="196" y="132" width="24" height="24" rx="4" transform="rotate(14 196 132)" stroke="#F6F0E6" strokeOpacity="0.55" strokeWidth="1.2" fill="#F6F0E6" fillOpacity="0.14" />
          {/* Fluted Glass Wall */}
          <path
            d="M134 86 H246 L232 228 Q230 236 220 236 H160 Q150 236 148 228 Z"
            stroke="#F6F0E6"
            strokeWidth="2.2"
            strokeLinejoin="round"
            fill="none"
          />
        </g>
      )}
    </svg>
  );
};

interface EspressoSvgStageProps {
  stepIndex: number;
  reduceMotion: boolean;
}

const EspressoSvgStage: React.FC<EspressoSvgStageProps> = ({ stepIndex, reduceMotion }) => {
  return (
    <svg
      viewBox="0 0 380 280"
      fill="none"
      className="w-full h-full max-h-[290px]"
      role="img"
      aria-label={`Animated diagram for Espresso preparation step ${stepIndex + 1}`}
    >
      <defs>
        <radialGradient id="espressoGlowGrad" cx="50%" cy="60%" r="46%">
          <stop offset="0%" stopColor="#C2834A" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#0F1D19" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cremaPullGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E4B384" />
          <stop offset="45%" stopColor="#C2834A" />
          <stop offset="100%" stopColor="#4A2D18" />
        </linearGradient>
      </defs>

      <rect width="380" height="280" fill="transparent" />
      <circle cx="190" cy="170" r="118" fill="url(#espressoGlowGrad)" />

      {/* Counter Line */}
      <line
        x1="48"
        y1="238"
        x2="332"
        y2="238"
        stroke="#F6F0E6"
        strokeOpacity="0.18"
        strokeWidth="1.2"
      />

      {stepIndex < 2 ? (
        /* Steps 1 & 2: Portafilter Dose + Level Compression Tamp */
        <g>
          {/* Portafilter Basket & Handle */}
          <path
            d="M126 142 H242 L232 198 Q230 206 218 206 H150 Q138 206 136 198 Z"
            stroke="#F6F0E6"
            strokeWidth="2.2"
            fill="#F6F0E6"
            fillOpacity="0.06"
          />
          {/* Portafilter Handle */}
          <path
            d="M242 152 H318 Q326 152 326 160 V164 Q326 172 318 172 H238"
            stroke="#E4B384"
            strokeWidth="2.2"
            fill="#C2834A"
            fillOpacity="0.28"
          />
          {/* Coffee Puck Inside Basket */}
          <motion.path
            d={
              stepIndex === 0
                ? 'M138 178 Q184 156 230 178 L226 202 H142 Z'
                : 'M139 178 H229 L226 202 H142 Z'
            }
            fill="#965D2D"
            initial={false}
            animate={{ y: stepIndex === 1 ? 6 : 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          />

          {/* Step 1: Falling Grounds Particles */}
          {stepIndex === 0 && (
            <g>
              <path d="M158 58 H210 L198 92 H170 Z" stroke="#E4B384" strokeWidth="1.6" fill="none" />
              {[172, 180, 188, 196].map((cx, idx) => (
                <motion.circle
                  key={cx}
                  cx={cx}
                  cy={98}
                  r="2.2"
                  fill="#E4B384"
                  initial={{ y: 0, opacity: 0 }}
                  animate={
                    reduceMotion
                      ? { y: 46, opacity: 0.85 }
                      : { y: [0, 70], opacity: [0, 1, 0] }
                  }
                  transition={{
                    duration: 1.15,
                    delay: idx * 0.2,
                    repeat: Infinity,
                  }}
                />
              ))}
              <text x="148" y="46" fill="#E4B384" fontSize="11" fontWeight="600">
                20.0g Precision Dose
              </text>
            </g>
          )}

          {/* Step 2: Descending Tamper + 18kg Compression Rings */}
          {stepIndex === 1 && (
            <g>
              <motion.g
                initial={{ y: -38 }}
                animate={reduceMotion ? { y: 0 } : { y: [-34, 0, -4, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <path
                  d="M168 62 C168 48 200 48 200 62 L192 126 H176 Z"
                  fill="#C2834A"
                  stroke="#F6F0E6"
                  strokeWidth="1.8"
                />
                <rect x="138" y="126" width="92" height="14" rx="3" fill="#E4B384" stroke="#F6F0E6" strokeWidth="1.8" />
              </motion.g>
              <text x="150" y="226" fill="#E4B384" fontSize="11" fontWeight="600">
                18kg Level Compression
              </text>
            </g>
          )}
        </g>
      ) : (
        /* Steps 3 & 4: Group Head Extraction, 9-Bar Gauge & Twin Espresso Stream into Demitasse */
        <g>
          {/* Machine Group Head + Locked Bottomless Portafilter */}
          <rect x="128" y="42" width="124" height="32" rx="6" stroke="#F6F0E6" strokeWidth="2" fill="#F6F0E6" fillOpacity="0.08" />
          <path d="M138 74 H242 L236 96 H144 Z" stroke="#E4B384" strokeWidth="2" fill="#C2834A" fillOpacity="0.32" />

          {/* 9-Bar Pressure Gauge (Upper Right) */}
          <g transform="translate(292, 74)">
            <circle cx="0" cy="0" r="24" stroke="#F6F0E6" strokeOpacity="0.3" strokeWidth="1.8" fill="#182B25" />
            <motion.path
              d="M-15 11 A 18 18 0 1 1 15 11"
              stroke="#EB7688"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0.2 }}
              animate={{ pathLength: stepIndex === 2 ? 0.55 : 0.92 }}
              transition={{ duration: 0.7 }}
            />
            <text x="0" y="4" textAnchor="middle" fill="#F6F0E6" fontSize="10" fontWeight="700">
              9 BAR
            </text>
          </g>

          {/* Extraction Stream (Beading Drops in Step 3 -> Coalesced Honey Stream in Step 4) */}
          {stepIndex === 2 ? (
            <g>
              {[168, 190, 212].map((cx, i) => (
                <motion.circle
                  key={cx}
                  cx={cx}
                  cy={102}
                  r="3"
                  fill="#E4B384"
                  initial={{ y: 0, opacity: 0 }}
                  animate={
                    reduceMotion
                      ? { y: 20, opacity: 0.9 }
                      : { y: [0, 32], opacity: [0.2, 1, 0.2] }
                  }
                  transition={{ duration: 1.1, delay: i * 0.25, repeat: Infinity }}
                />
              ))}
              <text x="190" y="156" textAnchor="middle" fill="#E4B384" fontSize="11" fontWeight="600">
                3-Bar Pre-Infusion Bloom
              </text>
            </g>
          ) : (
            <g>
              {/* Coalescing Golden-Honey Espresso Stream */}
              <motion.path
                d="M174 96 Q190 120 190 162 M206 96 Q190 120 190 162"
                stroke="#E4B384"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55 }}
              />
              {!reduceMotion && (
                <motion.line
                  x1="190"
                  y1="115"
                  x2="190"
                  y2="178"
                  stroke="#C2834A"
                  strokeWidth="4"
                  strokeDasharray="6 6"
                  animate={{ strokeDashoffset: [0, -24] }}
                  transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }}
                />
              )}
            </g>
          )}

          {/* Ceramic Demitasse Glass Cup & Rising Crema */}
          <motion.path
            d="M152 178 H228 L220 226 Q216 232 204 232 H176 Q164 232 160 226 Z"
            fill="url(#cremaPullGrad)"
            initial={false}
            animate={{
              opacity: stepIndex === 3 ? 0.96 : 0.28,
              scaleY: stepIndex === 3 ? 1 : 0.3,
            }}
            style={{ transformOrigin: '190px 232px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          />
          {stepIndex === 3 && (
            <motion.ellipse
              cx="190"
              cy="178"
              rx="38"
              ry="4.5"
              fill="#E4B384"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.95 }}
              transition={{ duration: 0.45, delay: 0.25 }}
            />
          )}
          <path
            d="M148 168 H232 L222 226 Q218 236 204 236 H176 Q162 236 158 226 Z"
            stroke="#F6F0E6"
            strokeWidth="2.2"
            fill="none"
          />
          <path
            d="M230 178 H244 Q252 178 252 192 Q252 206 240 206 H226"
            stroke="#F6F0E6"
            strokeWidth="2.2"
            fill="none"
          />
        </g>
      )}
    </svg>
  );
};

export const BrewingGuidesSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeMethodId, setActiveMethodId] = useState<BrewMethodId>('matcha');
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const activeGuide =
    BREWING_METHODS.find((m) => m.id === activeMethodId) ?? BREWING_METHODS[0];
  const currentStep = activeGuide.steps[activeStepIdx] ?? activeGuide.steps[0];

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % activeGuide.steps.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, activeGuide.steps.length]);

  const handleSelectMethod = (id: BrewMethodId) => {
    setActiveMethodId(id);
    setActiveStepIdx(0);
    setIsAutoPlaying(false);
  };

  return (
    <div id="brewing-guides" className="scroll-mt-24 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs font-semibold tracking-wide text-[#28664E]">
            Interactive Technique · Step-by-Step Visual Walkthrough
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#0F1D19] [text-wrap:balance]">
            Brewing Guides
          </h2>
          <p className="text-sm sm:text-base text-[#0F1D19]/74 leading-relaxed">
            Follow our step-by-step preparation diagrams for shade-grown Uji matcha and single-origin
            espresso pulled cleanly at home.
          </p>
        </div>

        {/* Matcha vs Espresso Method Switcher (Zero Horizontal Scroll) */}
        <div
          role="tablist"
          aria-label="Select brewing guide method"
          className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl md:rounded-full bg-[#EDE2D0] border border-[#DCD0BE] self-start lg:self-end shrink-0"
        >
          {BREWING_METHODS.map((method) => {
            const isSelected = method.id === activeMethodId;
            return (
              <motion.button
                key={method.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleSelectMethod(method.id)}
                className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-xl md:rounded-full whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isSelected
                    ? 'text-[#F6F0E6] font-semibold'
                    : 'text-[#0F1D19]/74 hover:text-[#0F1D19]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="brewing-guide-method-pill"
                    transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                    className={`absolute inset-0 rounded-xl md:rounded-full ${method.pillClass}`}
                  />
                )}
                <span className="relative z-10">{method.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive SVG + Step Selector Stage */}
      <div className="rounded-[32px] bg-[#FCF9F3] border border-[#DCD0BE] p-5 sm:p-8 lg:p-10 shadow-[0_24px_60px_-24px_rgba(15,29,25,0.12)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Midnight Sage Schematic SVG Stage + Playback Controls */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-[24px] bg-[#0F1D19] text-[#F6F0E6] p-5 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p
                  className="text-[11px] font-semibold tracking-wide"
                  style={{ color: activeMethodId === 'matcha' ? '#8AD1B0' : '#E4B384' }}
                >
                  {activeGuide.kicker}
                </p>
                <h3 className="font-editorial text-xl sm:text-2xl font-semibold mt-0.5">
                  {activeGuide.headline}
                </h3>
              </div>
              <span className="text-xs font-semibold tabular-nums text-[#F6F0E6]/72 shrink-0">
                Step {currentStep.number} / 0{activeGuide.steps.length}
              </span>
            </div>

            <div className="my-4 flex items-center justify-center min-h-[240px] sm:min-h-[270px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeMethodId}-${activeStepIdx}`}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className="w-full flex items-center justify-center"
                >
                  {activeMethodId === 'matcha' ? (
                    <MatchaSvgStage
                      stepIndex={activeStepIdx}
                      reduceMotion={Boolean(shouldReduceMotion)}
                    />
                  ) : (
                    <EspressoSvgStage
                      stepIndex={activeStepIdx}
                      reduceMotion={Boolean(shouldReduceMotion)}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="space-y-4 pt-2">
              <p className="text-xs text-[#F6F0E6]/78 leading-relaxed">
                {currentStep.caption}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/12">
                <div className="flex items-center gap-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setActiveStepIdx(
                        (prev) => (prev - 1 + activeGuide.steps.length) % activeGuide.steps.length
                      );
                    }}
                    className="p-2 rounded-full bg-[#182B25] hover:bg-[#223A32] text-[#F6F0E6] transition-colors cursor-pointer"
                    aria-label="Previous step"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setActiveStepIdx((prev) => (prev + 1) % activeGuide.steps.length);
                    }}
                    className="p-2 rounded-full bg-[#182B25] hover:bg-[#223A32] text-[#F6F0E6] transition-colors cursor-pointer"
                    aria-label="Next step"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </div>

                <div className="flex items-center gap-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsAutoPlaying((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E4B384] text-[#0F1D19] text-xs font-semibold hover:bg-[#F6F0E6] transition-colors cursor-pointer"
                  >
                    {isAutoPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause Steps</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Play Steps</span>
                      </>
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setActiveStepIdx(0);
                    }}
                    className="p-2 rounded-full bg-[#182B25] hover:bg-[#223A32] text-[#F6F0E6] transition-colors cursor-pointer"
                    aria-label="Reset walkthrough"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Step-by-Step Guide Cards */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-3">
            {activeGuide.steps.map((step, index) => {
              const isSelected = index === activeStepIdx;
              return (
                <motion.button
                  key={step.number}
                  type="button"
                  whileTap={{ scale: 0.99 }}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setActiveStepIdx(index);
                  }}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? activeMethodId === 'matcha'
                        ? 'bg-[#E5ECE7] border-[#28664E] shadow-[0_10px_24px_-12px_rgba(40,102,78,0.24)]'
                        : 'bg-[#EDE2D0] border-[#965D2D] shadow-[0_10px_24px_-12px_rgba(150,93,45,0.24)]'
                      : 'bg-[#F6F0E6] border-[#DCD0BE] hover:border-[#C2834A]/65'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-editorial text-xl font-semibold tabular-nums ${
                          isSelected
                            ? activeMethodId === 'matcha'
                              ? 'text-[#28664E]'
                              : 'text-[#965D2D]'
                            : 'text-[#0F1D19]/42'
                        }`}
                      >
                        {step.number}
                      </span>
                      <h4 className="font-editorial text-lg sm:text-xl font-semibold text-[#0F1D19]">
                        {step.title}
                      </h4>
                    </div>
                    <span className="text-[11px] font-semibold tabular-nums text-[#0F1D19]/62 shrink-0">
                      {step.parameter}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#0F1D19]/75 leading-relaxed mt-2 pl-8">
                    {step.instruction}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
