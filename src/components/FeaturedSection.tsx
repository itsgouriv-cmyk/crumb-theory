import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { BESTSELLERS_CONTENT, formatCurrency } from '../data/siteContent';
import type { CartItem, Product } from '../types/bakery';
import { ResilientImage } from './ResilientImage';

interface FeaturedSectionProps {
  products: Product[];
  cartItems: CartItem[];
  onAddToCart: (
    product: Product,
    quantity?: number,
    selectedSize?: string,
    unitPrice?: number,
  ) => void;
  onSelectProduct: (product: Product) => void;
}

export function FeaturedSection({
  products,
  cartItems,
  onAddToCart,
  onSelectProduct,
}: FeaturedSectionProps) {
  const bestsellers = products.filter((p) => p.featured).slice(0, 4);
  const [pendingQty, setPendingQty] = useState<Record<string, number>>({});
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const getSelectedQty = (id: string) => pendingQty[id] ?? 1;

  const adjustPending = (id: string, delta: number) => {
    setPendingQty((prev) => ({
      ...prev,
      [id]: Math.max(1, Math.min(12, (prev[id] ?? 1) + delta)),
    }));
  };

  const getActiveOption = (product: Product) => {
    if (!product.sizeOptions?.length) return null;
    const chosenWeight = selectedSizes[product.id] ?? product.sizeOptions[0].weight;
    return (
      product.sizeOptions.find((opt) => opt.weight === chosenWeight) ??
      product.sizeOptions[0]
    );
  };

  const getInBagQty = (id: string) =>
    cartItems
      .filter((item) => item.product.id === id)
      .reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section id="bestsellers" className="py-20 sm:py-28 bg-[#FAF6F0]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-12 border-b border-[#E3D8CA]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B56E2E] mb-2.5">
              {BESTSELLERS_CONTENT.eyebrow}
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-semibold text-[#2C1E16] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {BESTSELLERS_CONTENT.heading}
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <p className="text-sm text-[#6D5547] max-w-xs hidden sm:block leading-relaxed">
              {BESTSELLERS_CONTENT.description}
            </p>
            <a
              href="#menu"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2C1E16] hover:text-[#B56E2E] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{BESTSELLERS_CONTENT.viewAllLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Large Portrait Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12">
          {bestsellers.map((product, index) => {
            const qty = getSelectedQty(product.id);
            const inBag = getInBagQty(product.id);
            const activeOption = getActiveOption(product);
            const activePrice = activeOption ? activeOption.price : product.price;

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative block w-full aspect-[3/4] overflow-hidden bg-[#F2EAE0] mb-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B56E2E]"
                  >
                    <ResilientImage
                      src={product.image}
                      fallbackSrc={product.fallbackImage}
                      alt={product.name}
                      fallbackTitle={product.name}
                      category={product.category}
                      collection={product.collection}
                      showPathHint
                      className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />
                  </button>

                  <div className="flex items-center justify-between gap-2 text-xs text-[#6D5547] mb-1.5">
                    <span>
                      <span
                        className={
                          product.collection === 'wholesome'
                            ? 'text-[#586A54] font-semibold'
                            : 'text-[#945620] font-semibold'
                        }
                      >
                        {product.collection === 'indulgent' ? 'Indulgent' : 'Wholesome'}
                      </span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span>{product.subGroup || product.category}</span>
                    </span>
                    {inBag > 0 && (
                      <span className="font-semibold text-[#2C1E16] tabular-nums">
                        {inBag} in bag
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="font-display text-xl font-semibold text-[#2C1E16] group-hover:text-[#B56E2E] transition-colors">
                        {product.name}
                      </h3>
                    </button>
                    <span className="text-base font-semibold text-[#2C1E16] tabular-nums shrink-0">
                      {formatCurrency(activePrice)}
                    </span>
                  </div>

                  <p className="text-sm text-[#6D5547] leading-relaxed mb-2 line-clamp-2">
                    {product.shortDescription}
                  </p>
                  <p className="text-xs text-[#856B5C] mb-4">{product.servingNote}</p>

                  {product.sizeOptions && activeOption && (
                    <div className="mb-4" aria-label={`Select weight for ${product.name}`}>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5">
                        Select Weight
                      </p>
                      <div className="grid grid-cols-4 gap-1.5">
                        {product.sizeOptions.map((option) => {
                          const isSelected = option.weight === activeOption.weight;
                          return (
                            <button
                              key={option.weight}
                              type="button"
                              onClick={() =>
                                setSelectedSizes((prev) => ({
                                  ...prev,
                                  [product.id]: option.weight,
                                }))
                              }
                              className={`py-1.5 text-[11px] font-semibold border transition-colors cursor-pointer tabular-nums ${
                                isSelected
                                  ? 'border-[#2C1E16] bg-[#2C1E16] text-[#FAF6F0]'
                                  : 'border-[#D4C5B4] bg-[#FAF6F0] text-[#6D5547] hover:border-[#2C1E16] hover:text-[#2C1E16]'
                              }`}
                            >
                              {option.weight}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Inline Quantity Selector + Add to Cart */}
                <div className="pt-3 border-t border-[#E3D8CA] flex items-center gap-2.5">
                  <div
                    className="inline-flex items-center border border-[#D4C5B4] bg-[#FAF6F0] h-10 shrink-0"
                    aria-label={`Select quantity for ${product.name}`}
                  >
                    <button
                      type="button"
                      onClick={() => adjustPending(product.id, -1)}
                      aria-label={`Decrease quantity for ${product.name}`}
                      className="w-8 h-full flex items-center justify-center text-sm font-medium text-[#2C1E16] hover:bg-[#F2EAE0] transition-colors cursor-pointer"
                    >
                      −
                    </button>
                    <span className="w-7 text-center text-xs font-semibold text-[#2C1E16] tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustPending(product.id, 1)}
                      aria-label={`Increase quantity for ${product.name}`}
                      className="w-8 h-full flex items-center justify-center text-sm font-medium text-[#2C1E16] hover:bg-[#F2EAE0] transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(
                        product,
                        qty,
                        activeOption?.weight,
                        activePrice,
                      );
                      setPendingQty((prev) => ({ ...prev, [product.id]: 1 }));
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 px-4 bg-[#2C1E16] text-[#FAF6F0] text-xs font-semibold tracking-wide hover:bg-[#B56E2E] active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B56E2E]"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add · {formatCurrency(activePrice * qty)}</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
