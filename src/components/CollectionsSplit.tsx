import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { INDULGENT_CATEGORIES, WHOLESOME_CATEGORIES } from '../data/products';
import { COLLECTIONS_CONTENT } from '../data/siteContent';
import type { CollectionType, ProductCategory } from '../types/bakery';
import { ResilientImage } from './ResilientImage';

interface CollectionsSplitProps {
  onSelectCollection: (collection: CollectionType) => void;
  onSelectCategory: (collection: CollectionType, category: ProductCategory) => void;
}

export function CollectionsSplit({
  onSelectCollection,
  onSelectCategory,
}: CollectionsSplitProps) {
  const { indulgent, wholesome } = COLLECTIONS_CONTENT;

  return (
    <div id="collections">
      {/* CHAPTER I: INDULGENT */}
      <section id="indulgent" className="bg-[#2C1E16] text-[#FAF6F0] py-20 sm:py-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5A96E] mb-3">
                {indulgent.eyebrow}
              </p>
              <h2
                className="font-display text-3xl sm:text-5xl font-semibold leading-[1.08] tracking-tight text-[#FAF6F0] mb-5"
                style={{ textWrap: 'balance' }}
              >
                {indulgent.heading}
              </h2>
              <p className="text-base text-[#D6C5B5] leading-relaxed mb-8">
                {indulgent.description}
              </p>

              <div className="border-t border-[#4B3629] divide-y divide-[#4B3629] mb-8">
                {INDULGENT_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onSelectCategory('indulgent', category)}
                    className="w-full py-3 flex items-center justify-between text-sm font-medium text-[#FAF6F0] hover:text-[#E5A96E] transition-colors group cursor-pointer"
                  >
                    <span>{category}</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#9D8576] group-hover:text-[#E5A96E] group-hover:translate-x-1 transition-all"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onSelectCollection('indulgent')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[48px] bg-[#B56E2E] text-[#FAF6F0] text-sm font-semibold hover:bg-[#C97D39] transition-colors cursor-pointer"
              >
                <span>{indulgent.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-end"
            >
              <div className="sm:col-span-7 aspect-[4/5] overflow-hidden bg-[#3D2B20]">
                <ResilientImage
                  src={indulgent.mainImage}
                  fallbackSrc={indulgent.mainFallbackImage}
                  alt={indulgent.mainImageAlt}
                  fallbackTitle="Indulgent Collection"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-5 space-y-5">
                <div className="aspect-[4/3] overflow-hidden bg-[#3D2B20]">
                  <ResilientImage
                    src={indulgent.secondaryImage}
                    fallbackSrc={indulgent.secondaryFallbackImage}
                    alt={indulgent.secondaryImageAlt}
                    fallbackTitle="Brownies & Cookies"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <p className="text-xs leading-relaxed text-[#C6B19E] border-t border-[#4B3629] pt-4">
                  {indulgent.captionNote}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CHAPTER II: WHOLESOME */}
      <section id="wholesome" className="bg-[#EEF2EB] text-[#2C1E16] py-20 sm:py-28 border-b border-[#D7E0D3]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 order-2 lg:order-1"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#DFE7DA] mb-5">
                <ResilientImage
                  src={wholesome.mainImage}
                  fallbackSrc={wholesome.mainFallbackImage}
                  alt={wholesome.mainImageAlt}
                  fallbackTitle="Wholesome Collection"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-[#CBD6C5] text-xs text-[#4C5C49]">
                {wholesome.highlights.map((item) => (
                  <div key={item.title}>
                    <p className="font-semibold text-[#2C1E16]">{item.title}</p>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 order-1 lg:order-2"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#586A54] mb-3">
                {wholesome.eyebrow}
              </p>
              <h2
                className="font-display text-3xl sm:text-5xl font-semibold leading-[1.08] tracking-tight text-[#2C1E16] mb-5"
                style={{ textWrap: 'balance' }}
              >
                {wholesome.heading}
              </h2>
              <p className="text-base text-[#4D5A4A] leading-relaxed mb-8">
                {wholesome.description}
              </p>

              <div className="border-t border-[#CBD6C5] divide-y divide-[#CBD6C5] mb-8">
                {WHOLESOME_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onSelectCategory('wholesome', category)}
                    className="w-full py-3 flex items-center justify-between text-sm font-medium text-[#2C1E16] hover:text-[#586A54] transition-colors group cursor-pointer"
                  >
                    <span>{category}</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#6B7B67] group-hover:text-[#586A54] group-hover:translate-x-1 transition-all"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onSelectCollection('wholesome')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[48px] bg-[#586A54] text-[#FAF6F0] text-sm font-semibold hover:bg-[#465643] transition-colors cursor-pointer"
              >
                <span>{wholesome.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
