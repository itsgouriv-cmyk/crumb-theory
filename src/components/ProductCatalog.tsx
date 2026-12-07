import { useMemo, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { INDULGENT_CATEGORIES, WHOLESOME_CATEGORIES } from '../data/products';
import { formatCurrency, MENU_SECTION_CONTENT } from '../data/siteContent';
import type { CartItem, CollectionType, Product, ProductCategory } from '../types/bakery';
import { ResilientImage } from './ResilientImage';

interface ProductCatalogProps {
  products: Product[];
  cartItems: CartItem[];
  activeCollection: 'all' | CollectionType;
  activeCategory: 'all' | ProductCategory;
  onCollectionChange: (collection: 'all' | CollectionType) => void;
  onCategoryChange: (category: 'all' | ProductCategory) => void;
  onAddToCart: (
    product: Product,
    quantity?: number,
    selectedSize?: string,
    unitPrice?: number,
  ) => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onSelectProduct: (product: Product) => void;
}

export function ProductCatalog({
  products,
  cartItems,
  activeCollection,
  activeCategory,
  onCollectionChange,
  onCategoryChange,
  onAddToCart,
  onUpdateQuantity,
  onSelectProduct,
}: ProductCatalogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [cupcakeSubFilter, setCupcakeSubFilter] = useState<'all' | 'Cupcakes' | 'Muffins'>('all');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const availableCategories = useMemo(() => {
    if (activeCollection === 'indulgent') return INDULGENT_CATEGORIES;
    if (activeCollection === 'wholesome') return WHOLESOME_CATEGORIES;
    return [...INDULGENT_CATEGORIES, ...WHOLESOME_CATEGORIES];
  }, [activeCollection]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      if (activeCollection !== 'all' && product.collection !== activeCollection) {
        return false;
      }
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (
        activeCategory === 'Cupcakes & Muffins' &&
        cupcakeSubFilter !== 'all' &&
        product.subGroup !== cupcakeSubFilter
      ) {
        return false;
      }
      if (query) {
        const matches =
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          (product.subGroup?.toLowerCase().includes(query) ?? false) ||
          product.shortDescription.toLowerCase().includes(query) ||
          product.ingredientsPlaceholder.toLowerCase().includes(query);
        if (!matches) return false;
      }
      return true;
    });
  }, [products, activeCollection, activeCategory, cupcakeSubFilter, searchQuery]);

  const getActiveOption = (product: Product) => {
    if (!product.sizeOptions?.length) return null;
    const chosen = selectedSizes[product.id] ?? product.sizeOptions[0].weight;
    return product.sizeOptions.find((opt) => opt.weight === chosen) ?? product.sizeOptions[0];
  };

  const getCartQuantity = (cartKey: string) =>
    cartItems.find((item) => item.cartKey === cartKey)?.quantity ?? 0;

  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#FAF6F0] border-b border-[#E3D8CA]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6D5547] mb-2">
              {MENU_SECTION_CONTENT.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#2C1E16] tracking-tight">
              {MENU_SECTION_CONTENT.heading}
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-[#6D5547] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={MENU_SECTION_CONTENT.searchPlaceholder}
              aria-label="Search bakery menu"
              className="w-full pl-10 pr-9 py-2.5 min-h-[44px] bg-transparent border-b border-[#CBBBA7] text-sm text-[#2C1E16] placeholder:text-[#8E7667] focus:outline-none focus:border-[#B56E2E]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 text-[#6D5547] hover:text-[#2C1E16] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E3D8CA]">
          <div role="tablist" aria-label="Filter by collection" className="flex items-center gap-6">
            {(
              [
                { id: 'all', label: 'All Bakes' },
                { id: 'indulgent', label: 'Indulgent' },
                { id: 'wholesome', label: 'Wholesome' },
              ] as const
            ).map((tab) => {
              const isActive = activeCollection === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => {
                    onCollectionChange(tab.id);
                    onCategoryChange('all');
                    setCupcakeSubFilter('all');
                  }}
                  className={`pb-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#2C1E16] text-[#2C1E16]'
                      : 'border-transparent text-[#6D5547] hover:text-[#2C1E16]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="pb-3.5 text-xs sm:text-sm text-[#6D5547] tabular-nums">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        <div className="py-6 mb-6 space-y-3">
          <div className="flex flex-wrap items-center gap-2" aria-label="Filter by category">
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                setCupcakeSubFilter('all');
              }}
              className={`px-3.5 py-1.5 min-h-[36px] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#2C1E16] text-[#FAF6F0]'
                  : 'bg-[#F2EAE0] text-[#6D5547] hover:text-[#2C1E16]'
              }`}
            >
              All Categories
            </button>

            {availableCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    onCategoryChange(category);
                    if (category !== 'Cupcakes & Muffins') {
                      setCupcakeSubFilter('all');
                    }
                  }}
                  className={`px-3.5 py-1.5 min-h-[36px] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#2C1E16] text-[#FAF6F0]'
                      : 'bg-[#F2EAE0] text-[#6D5547] hover:text-[#2C1E16]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {activeCategory === 'Cupcakes & Muffins' && (
            <div className="flex items-center gap-3 text-xs pt-1">
              <span className="text-[#856B5C] font-medium">Sub-category:</span>
              {(['all', 'Cupcakes', 'Muffins'] as const).map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setCupcakeSubFilter(sub)}
                  className={`underline-offset-4 cursor-pointer transition-colors ${
                    cupcakeSubFilter === sub
                      ? 'font-semibold text-[#2C1E16] underline'
                      : 'text-[#6D5547] hover:text-[#2C1E16]'
                  }`}
                >
                  {sub === 'all' ? 'All Cupcakes & Muffins' : sub}
                </button>
              ))}
            </div>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center border-t border-b border-[#E3D8CA]">
            <h3 className="font-display text-2xl font-semibold text-[#2C1E16] mb-2">
              {MENU_SECTION_CONTENT.emptyHeading}
            </h3>
            <p className="text-sm text-[#6D5547] mb-6">
              {MENU_SECTION_CONTENT.emptyDescription}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onCollectionChange('all');
                onCategoryChange('all');
                setCupcakeSubFilter('all');
              }}
              className="px-6 py-3 min-h-[44px] bg-[#2C1E16] text-[#FAF6F0] text-sm font-medium hover:bg-[#B56E2E] transition-colors cursor-pointer"
            >
              {MENU_SECTION_CONTENT.resetLabel}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {filteredProducts.map((product) => {
              const activeOption = getActiveOption(product);
              const activePrice = activeOption ? activeOption.price : product.price;
              const cartKey = activeOption
                ? `${product.id}__${activeOption.weight}`
                : product.id;
              const qty = getCartQuantity(cartKey);

              return (
                <article key={product.id} className="group flex flex-col justify-between">
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F2EAE0] mb-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B56E2E]"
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

                    <div className="flex items-center justify-between gap-2 text-xs text-[#6D5547] mb-1">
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
                        <span>
                          {product.subGroup
                            ? `${product.category} (${product.subGroup})`
                            : product.category}
                        </span>
                      </span>
                      <span className="text-[#856B5C] text-right">{product.servingNote}</span>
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

                    <p className="text-sm text-[#6D5547] leading-relaxed line-clamp-2 mb-4">
                      {product.shortDescription}
                    </p>

                    {product.sizeOptions && activeOption && (
                      <div className="mb-4" aria-label={`Select cake weight for ${product.name}`}>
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
                                className={`py-1.5 text-xs font-semibold border transition-colors cursor-pointer tabular-nums ${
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

                  <div className="pt-3 border-t border-[#E3D8CA] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-xs font-medium text-[#6D5547] hover:text-[#2C1E16] underline underline-offset-4 transition-colors cursor-pointer"
                    >
                      Notes &amp; Details
                    </button>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() =>
                          onAddToCart(
                            product,
                            1,
                            activeOption?.weight,
                            activePrice,
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] bg-[#2C1E16] text-[#FAF6F0] text-xs font-semibold hover:bg-[#B56E2E] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {activeOption
                            ? `Add ${activeOption.weight}`
                            : 'Add to Bag'}
                        </span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center border border-[#2C1E16] bg-[#FAF6F0]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(cartKey, -1)}
                          aria-label={`Decrease quantity of ${product.name}${activeOption ? ` (${activeOption.weight})` : ''}`}
                          className="w-8 h-9 flex items-center justify-center text-sm font-semibold text-[#2C1E16] hover:bg-[#F2EAE0] cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-[#2C1E16] tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(cartKey, 1)}
                          aria-label={`Increase quantity of ${product.name}${activeOption ? ` (${activeOption.weight})` : ''}`}
                          className="w-8 h-9 flex items-center justify-center text-sm font-semibold text-[#2C1E16] hover:bg-[#F2EAE0] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
