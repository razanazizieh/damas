import { type CSSProperties, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  hoverZoom?: boolean;
  paused?: boolean;
  style?: CSSProperties;
  width?: number;
  height?: number;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  priority = false,
  hoverZoom = true,
  paused = false,
  style,
  width = 896,
  height = 1200,
}: EditorialImageProps) {
  const { isRtl, t } = useLanguage();
  const [hasError, setHasError] = useState(false);

  const isDecorative = alt === '';

  if (hasError) {
    return (
      <div
        role={isDecorative ? undefined : 'img'}
        aria-label={isDecorative ? undefined : alt}
        aria-hidden={isDecorative ? true : undefined}
        className={`flex flex-col items-center justify-center bg-[var(--sand)] p-8 text-center opacity-100 ${className}`}
      >
        <span
          className={`${
            isRtl
              ? 'font-arabic-logo overflow-visible py-[6px] text-[27px] leading-[1.65]'
              : 'font-script text-3xl leading-none'
          } font-normal tracking-normal text-[var(--ink)]`}
        >
          {t.brandMark}
        </span>
        {!isDecorative && (
          <span
            className={
              isRtl
                ? 'mt-2 max-w-xs font-arabic text-[18px] font-normal leading-[1.75] tracking-normal text-[#2B211B]'
                : 'mt-2 max-w-xs font-serif text-[17px] font-normal leading-[1.52] tracking-normal text-[#2B211B]'
            }
          >
            {alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      aria-hidden={isDecorative ? true : undefined}
      data-paused={paused ? 'true' : undefined}
      referrerPolicy="no-referrer"
      loading={priority ? undefined : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      onError={() => setHasError(true)}
      style={style}
      className={`damas-film-grade block h-full w-full object-cover opacity-100 ${
        hoverZoom ? 'editorial-hover-img' : ''
      } ${className}`}
    />
  );
}
