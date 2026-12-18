import React from 'react';
import { siteConfig } from '../config/siteConfig';

interface BrandWordmarkProps {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'dark' | 'light';
}

export const BrandWordmark: React.FC<BrandWordmarkProps> = ({
  size = 'sm',
  tone = 'dark',
}) => {
  const textSize =
    size === 'lg'
      ? 'text-[38px] sm:text-[50px]'
      : size === 'md'
        ? 'text-[25px] sm:text-[31px]'
        : 'text-[20px] sm:text-[23px]';

  const markSize =
    size === 'lg'
      ? 'w-10 h-10'
      : size === 'md'
        ? 'w-8 h-8'
        : 'w-7 h-7';

  const textColor = tone === 'light' ? 'text-[#F6F0E6]' : 'text-[#0F1D19]';
  const sageLeaf = tone === 'light' ? '#66B892' : '#28664E';
  const almondRoast = tone === 'light' ? '#E4B384' : '#C2834A';
  const berryDrop = tone === 'light' ? '#EB7688' : '#C84358';
  const ringStroke = tone === 'light' ? 'rgba(246,240,230,0.22)' : 'rgba(15,29,25,0.14)';

  return (
    <span className={`group/logo inline-flex items-center gap-2.5 select-none ${textColor}`}>
      {/* Coffee Bean & Botanical Sage Emblem */}
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className={`${markSize} shrink-0 transition-transform duration-300 ease-out group-hover/logo:rotate-6 group-hover/logo:scale-105`}
        aria-hidden="true"
      >
        <circle cx="18" cy="18" r="16.5" stroke={ringStroke} strokeWidth="1" />

        {/* Left Toasted Almond Coffee Bean Arc */}
        <path
          d="M17.1 28.8C10.5 27.3 6.8 21.7 7.6 14.2C12.7 15.1 16.2 19.6 17.1 28.8Z"
          fill={almondRoast}
        />

        {/* Right Midnight-Sage Botanical Leaf Arc */}
        <path
          d="M18.9 28.8C25.5 27.3 29.2 21.7 28.4 14.2C23.3 15.1 19.8 19.6 18.9 28.8Z"
          fill={sageLeaf}
        />

        {/* Warm Hibiscus Nectar / Pour Drop */}
        <path
          d="M18 6.8C20.1 10.4 21.4 13.1 21.4 15.2C21.4 17.2 19.9 18.8 18 18.8C16.1 18.8 14.6 17.2 14.6 15.2C14.6 13.1 15.9 10.4 18 6.8Z"
          fill={berryDrop}
        />
      </svg>

      {/* Modern Coffee House Typographic Lockup */}
      <span className="inline-flex items-baseline gap-1.5">
        <span
          style={{ fontOpticalSizing: 'auto' }}
          className={`font-editorial font-semibold tracking-[-0.03em] leading-none ${textSize}`}
        >
          {siteConfig.brand.name}
        </span>
        {size !== 'sm' && (
          <span
            className={`hidden sm:inline-block text-[9px] font-semibold uppercase tracking-[0.22em] leading-none ${
              tone === 'light' ? 'text-[#E4B384]/80' : 'text-[#965D2D]/80'
            }`}
          >
            COFFEE HOUSE
          </span>
        )}
      </span>
    </span>
  );
};
