import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BAKERY_INFO, HERO_CONTENT } from '../data/siteContent';
import type { CollectionType } from '../types/bakery';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onSelectCollection: (collection: CollectionType) => void;
}

export function HeroSection({ onSelectCollection }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative w-full min-h-[78vh] lg:min-h-[86vh] flex items-end overflow-hidden bg-[#2C1E16]"
    >
      {/* Full-bleed Background Photography */}
      <motion.div
        initial={{ scale: 1.04 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <ResilientImage
          src={HERO_CONTENT.image}
          fallbackSrc={HERO_CONTENT.fallbackImage}
          alt={HERO_CONTENT.imageAlt}
          fallbackTitle={BAKERY_INFO.name}
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Measured Espresso Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1D120C]/90 via-[#1D120C]/45 to-[#1D120C]/20"
      />

      {/* Editorial Foreground Content */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-8 pt-24 pb-12 sm:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-[#E9D7C2] mb-4">
              {HERO_CONTENT.eyebrow}
            </p>

            <h1
              className="font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.02] tracking-[-0.025em] font-semibold text-[#FAF6F0] mb-6"
              style={{ textWrap: 'balance' }}
            >
              {HERO_CONTENT.headline}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#F2EAE0]/90 max-w-[52ch] mb-8">
              {HERO_CONTENT.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#bestsellers"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 min-h-[48px] bg-[#FAF6F0] text-[#2C1E16] text-sm font-semibold hover:bg-[#E9D7C2] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0]"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onSelectCollection('indulgent')}
                className="px-5 py-3.5 min-h-[48px] border border-[#FAF6F0]/45 text-[#FAF6F0] text-sm font-medium hover:bg-[#FAF6F0]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0]"
              >
                {HERO_CONTENT.indulgentCta}
              </button>

              <button
                type="button"
                onClick={() => onSelectCollection('wholesome')}
                className="px-5 py-3.5 min-h-[48px] border border-[#FAF6F0]/45 text-[#FAF6F0] text-sm font-medium hover:bg-[#FAF6F0]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0]"
              >
                {HERO_CONTENT.wholesomeCta}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:text-right text-xs sm:text-sm text-[#E9D7C2]/90 space-y-1.5 border-t lg:border-t-0 pt-5 lg:pt-0 border-[#FAF6F0]/20"
          >
            {HERO_CONTENT.sideNotes.map((note, idx) => (
              <p
                key={note}
                className={
                  idx === 0
                    ? 'font-medium text-[#FAF6F0]'
                    : idx === HERO_CONTENT.sideNotes.length - 1
                      ? 'text-[#D6C5B5]'
                      : ''
                }
              >
                {note}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
