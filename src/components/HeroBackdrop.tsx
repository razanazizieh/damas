import type { MotionValue } from 'motion/react';
import { motion } from 'motion/react';
import { DAMAS_IMAGERY } from '../data/places';
import { EditorialImage } from './EditorialImage';

interface HeroBackdropProps {
  alt: string;
  paused: boolean;
  parallaxY?: MotionValue<string>;
}

export function HeroBackdrop({ alt, paused, parallaxY }: HeroBackdropProps) {
  return (
    <div
      aria-hidden={alt === '' ? true : undefined}
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#1A1410]"
    >
      <motion.div
        style={parallaxY ? { y: parallaxY } : undefined}
        className="h-full w-full will-change-transform motion-reduce:transform-none"
      >
        <div className="h-full w-full scale-[1.03] will-change-transform">
          <EditorialImage
            src={DAMAS_IMAGERY.hero}
            alt={alt}
            width={1376}
            height={768}
            hoverZoom={false}
            paused={paused}
            className="hero-living-scale h-full w-full object-cover object-center brightness-[0.82] contrast-[1.06] saturate-[0.88]"
            priority
          />
        </div>
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1A1410]/45 via-[#1A1410]/40 to-[#1A1410]/65"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,15,11,0.42)_0%,transparent_70%)]"
      />
    </div>
  );
}
