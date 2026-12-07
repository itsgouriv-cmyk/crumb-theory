
import { useEffect, useState } from 'react';
import type { CollectionType } from '../types/bakery';

const imageFiles = import.meta.glob('../assets/images/**/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

function resolveImage(src: string): string {
  const requested = src
    .split('/')
    .pop()
    ?.replace(/\.[^.]+$/, '')
    .replace(/_\d{10,}$/, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean) ?? [];

  if (!requested.length) return src;

  const matches = Object.entries(imageFiles)
    .map(([path, url]) => {
      const filename = path
        .split('/')
        .pop()!
        .replace(/\.[^.]+$/, '')
        .replace(/_\d{10,}$/, '')
        .toLowerCase();

      const tokens = filename.split(/[^a-z0-9]+/).filter(Boolean);
      const matched = requested.filter(token => tokens.includes(token)).length;

      return { url, matched, extra: tokens.length - matched };
    })
    .filter(item => item.matched === requested.length)
    .sort((a, b) => a.extra - b.extra);

  return matches[0]?.url || src;
}

interface ResilientImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  category?: string;
  collection?: CollectionType;
  showPathHint?: boolean;
}

export function ResilientImage({
  src,
  fallbackSrc,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  category,
  collection,
  showPathHint = false,
}: ResilientImageProps) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'error'>('primary');

  useEffect(() => {
    setStage('primary');
  }, [src, fallbackSrc]);

  if (stage === 'error') {
    const isWholesome = collection === 'wholesome';
    const bgGradient = isWholesome
      ? 'from-[#EDF1EA] via-[#E4EBE0] to-[#D8E2D2]'
      : 'from-[#F4ECE2] via-[#ECE0D1] to-[#E1D1BC]';
    const frameBorder = isWholesome ? 'border-[#C5D1BE]' : 'border-[#D8C7B2]';
    const accentText = isWholesome ? 'text-[#586A54]' : 'text-[#945620]';

    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${bgGradient} p-5 text-center select-none`}
      >
        <div
          className={`w-full h-full border ${frameBorder} flex flex-col items-center justify-center px-4 py-3`}
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className={`${accentText} mb-2 opacity-75 shrink-0`}
          >
            <path
              d="M18 5C11.925 5 7 9.925 7 16c0 4.694 2.94 8.703 7.082 10.285L13.5 31h9l-.582-4.715C26.06 24.703 29 20.694 29 16c0-6.075-4.925-11-11-11Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="14" cy="14" r="1.25" fill="currentColor" />
            <circle cx="21" cy="17" r="1.25" fill="currentColor" />
            <circle cx="17" cy="20" r="1.25" fill="currentColor" />
          </svg>

          {category && (
            <span
              className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${accentText} mb-1`}
            >
              {category} · Photo Pending
            </span>
          )}

          <span className="font-display text-sm sm:text-base font-semibold text-[#2C1E16] line-clamp-2 leading-snug">
            {fallbackTitle || alt}
          </span>

          {showPathHint && (
            <span className="mt-2 font-mono text-[10px] text-[#7B5E4B]/80 truncate max-w-full">
              {src}
            </span>
          )}
        </div>
      </div>
    );
  }

  const originalSrc = stage === 'fallback' && fallbackSrc ? fallbackSrc : src;
  const activeSrc = resolveImage(originalSrc);

  return (
    <img
      src={activeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => {
        if (stage === 'primary' && fallbackSrc) {
          setStage('fallback');
        } else {
          setStage('error');
        }
      }}
      className={className}
      loading="lazy"
    />
  );
}
