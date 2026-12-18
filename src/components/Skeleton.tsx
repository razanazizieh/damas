import React, { useState } from 'react';
import { motion } from 'motion/react';

interface SkeletonBlockProps {
  className?: string;
}

export const SkeletonBlock: React.FC<SkeletonBlockProps> = ({ className = '' }) => (
  <div aria-hidden="true" className={`skeleton-shimmer ${className}`} />
);

interface SkeletonImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackClassName?: string;
  style?: React.CSSProperties;
}

export const SkeletonImage: React.FC<SkeletonImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  fallbackClassName = 'w-full h-full flex items-center justify-center p-6 bg-gradient-to-br from-[#EDE2D0] to-[#28664E]/15',
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={fallbackClassName}>
        <span className="font-editorial text-lg text-[#0F1D19] text-center">
          {fallbackLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 skeleton-shimmer z-10 pointer-events-none"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`${className} transition-opacity duration-500 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};

export const HeroAndMenuSkeleton: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      aria-label="Loading Trellis coffee house experience"
      className="pt-28 pb-24 sm:pt-36 lg:pt-40 bg-[#F6F0E6]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-24">
        {/* Hero Skeleton Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SkeletonBlock className="h-4 w-56 rounded-full" />
            <div className="space-y-3">
              <SkeletonBlock className="h-12 sm:h-16 w-4/5 rounded-2xl" />
              <SkeletonBlock className="h-12 sm:h-16 w-3/5 rounded-2xl" />
            </div>
            <div className="space-y-2.5 max-w-md pt-1">
              <SkeletonBlock className="h-4 w-full rounded-full" />
              <SkeletonBlock className="h-4 w-11/12 rounded-full" />
              <SkeletonBlock className="h-4 w-2/3 rounded-full" />
            </div>
            <div className="flex items-center gap-4 pt-2">
              <SkeletonBlock className="h-12 w-44 rounded-full" />
              <SkeletonBlock className="h-12 w-44 rounded-full" />
            </div>
            <div className="pt-4 grid grid-cols-3 gap-4 max-w-md">
              {[0, 1, 2].map((i) => (
                <div key={i} className="space-y-2">
                  <SkeletonBlock className="h-7 w-20 rounded-xl" />
                  <SkeletonBlock className="h-3 w-24 rounded-full" />
                </div>
              ))}
            </div>
          </div>

          {/* Stacked Playing-Card Deck Skeleton */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[460px] h-[420px] sm:h-[470px] flex items-center justify-center">
              <div className="absolute -translate-x-10 translate-y-4 -rotate-6 w-[220px] sm:w-[250px] h-[320px] sm:h-[365px] rounded-[26px] border border-[#DCD0BE] bg-[#FCF9F3] p-3">
                <SkeletonBlock className="w-full h-full rounded-[20px]" />
              </div>
              <div className="absolute translate-x-10 translate-y-5 rotate-6 w-[220px] sm:w-[250px] h-[320px] sm:h-[365px] rounded-[26px] border border-[#DCD0BE] bg-[#FCF9F3] p-3">
                <SkeletonBlock className="w-full h-full rounded-[20px]" />
              </div>
              <div className="relative z-10 w-[225px] sm:w-[260px] h-[330px] sm:h-[378px] rounded-[26px] border-2 border-[#FCF9F3] bg-[#FCF9F3] p-3 shadow-[0_24px_50px_-14px_rgba(15,29,25,0.16)]">
                <SkeletonBlock className="w-full h-full rounded-[20px]" />
              </div>
            </div>
          </div>
        </div>

        {/* Signature Menu Cards Skeleton */}
        <div className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <SkeletonBlock className="h-3.5 w-44 rounded-full" />
              <SkeletonBlock className="h-10 sm:h-12 w-72 rounded-2xl" />
            </div>
            <SkeletonBlock className="h-11 w-80 rounded-full" />
          </div>

          <MenuGridSkeleton count={3} />
        </div>
      </div>
    </motion.div>
  );
};

export const MenuGridSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
    {Array.from({ length: count }).map((_, idx) => (
      <div
        key={idx}
        className="p-4 sm:p-5 rounded-[28px] bg-[#FCF9F3] border border-[#DCD0BE] space-y-5 shadow-[0_14px_34px_-16px_rgba(15,29,25,0.08)]"
      >
        <SkeletonBlock className="w-full aspect-[4/3] rounded-[20px]" />
        <div className="space-y-2.5">
          <SkeletonBlock className="h-3 w-40 rounded-full" />
          <div className="flex items-center justify-between gap-4">
            <SkeletonBlock className="h-6 w-44 rounded-xl" />
            <SkeletonBlock className="h-5 w-14 rounded-full" />
          </div>
          <SkeletonBlock className="h-3.5 w-full rounded-full" />
          <SkeletonBlock className="h-3.5 w-5/6 rounded-full" />
        </div>
        <div className="pt-2 flex items-center justify-between">
          <SkeletonBlock className="h-3.5 w-24 rounded-full" />
          <div className="flex items-center gap-2">
            <SkeletonBlock className="h-8 w-20 rounded-full" />
            <SkeletonBlock className="h-8 w-16 rounded-full" />
          </div>
        </div>
      </div>
    ))}
  </div>
);
