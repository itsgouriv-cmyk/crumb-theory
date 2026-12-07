import { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import { formatCurrency } from '../data/siteContent';
import type { CartItem, Product } from '../types/bakery';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: Product | null;
  cartItems: CartItem[];
  onClose: () => void;
  onAddToCart: (
    product: Product,
    quantity?: number,
    selectedSize?: string,
    unitPrice?: number,
  ) => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
}

export function ProductModal({
  product,
  cartItems,
  onClose,
  onAddToCart,
  onUpdateQuantity,
}: ProductModalProps) {
  const [selectedWeight, setSelectedWeight] = useState<string | undefined>(undefined);

  useEffect(() => {
    setSelectedWeight(product?.sizeOptions?.[0]?.weight);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeOption = product.sizeOptions?.length
    ? product.sizeOptions.find((opt) => opt.weight === selectedWeight) ??
      product.sizeOptions[0]
    : null;

  const activePrice = activeOption ? activeOption.price : product.price;
  const cartKey = activeOption
    ? `${product.id}__${activeOption.weight}`
    : product.id;
  const cartQuantity =
    cartItems.find((item) => item.cartKey === cartKey)?.quantity ?? 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="fixed inset-0 z-50 bg-[#2C1E16]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF6F0] border border-[#E3D8CA] max-w-3xl w-full overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-[4/3] md:aspect-auto bg-[#F2EAE0]">
          <ResilientImage
            src={product.image}
            fallbackSrc={product.fallbackImage}
            alt={product.name}
            fallbackTitle={product.name}
            category={product.category}
            collection={product.collection}
            showPathHint
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-4 mb-2">
              <p className="text-xs font-medium text-[#6D5547]">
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
              </p>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="w-9 h-9 -mt-1 -mr-1 flex items-center justify-center text-[#6D5547] hover:bg-[#F2EAE0] hover:text-[#2C1E16] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="font-display text-2xl font-semibold text-[#2C1E16] mb-2">
              {product.name}
            </h3>

            <p className="text-lg font-semibold text-[#2C1E16] tabular-nums mb-4">
              {formatCurrency(activePrice)}{' '}
              <span className="text-xs font-normal text-[#6D5547]">
                · {product.servingNote}
              </span>
            </p>

            {product.sizeOptions && activeOption && (
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-2">
                  Select Cake Weight
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {product.sizeOptions.map((option) => {
                    const isSelected = option.weight === activeOption.weight;
                    return (
                      <button
                        key={option.weight}
                        type="button"
                        onClick={() => setSelectedWeight(option.weight)}
                        className={`px-2.5 py-2 text-left border transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#2C1E16] bg-[#2C1E16] text-[#FAF6F0]'
                            : 'border-[#D4C5B4] bg-white text-[#2C1E16] hover:border-[#2C1E16]'
                        }`}
                      >
                        <p className="text-xs font-semibold tabular-nums">
                          {option.weight}
                        </p>
                        <p
                          className={`text-[11px] tabular-nums ${
                            isSelected ? 'text-[#E9D7C2]' : 'text-[#6D5547]'
                          }`}
                        >
                          {formatCurrency(option.price)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <p className="text-sm text-[#6D5547] leading-relaxed mb-5">
              {product.fullDescription}
            </p>

           
          </div>

          <div className="pt-4 border-t border-[#E3D8CA] flex items-center justify-between gap-3">
            {cartQuantity === 0 ? (
              <button
                type="button"
                onClick={() =>
                  onAddToCart(product, 1, activeOption?.weight, activePrice)
                }
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[#2C1E16] text-[#FAF6F0] text-sm font-semibold hover:bg-[#B56E2E] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>
                  Add {activeOption ? `${activeOption.weight} ` : ''}to Bag ·{' '}
                  {formatCurrency(activePrice)}
                </span>
              </button>
            ) : (
              <div className="w-full flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#6D5547]">
                  In your bag {activeOption ? `(${activeOption.weight})` : ''}
                </span>
                <div className="inline-flex items-center border border-[#2C1E16] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(cartKey, -1)}
                    aria-label={`Decrease quantity of ${product.name}`}
                    className="w-10 h-10 flex items-center justify-center text-base font-semibold text-[#2C1E16] hover:bg-[#F2EAE0] cursor-pointer"
                  >
                    −
                  </button>
                  <span className="px-4 text-sm font-semibold text-[#2C1E16] tabular-nums">
                    {cartQuantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(cartKey, 1)}
                    aria-label={`Increase quantity of ${product.name}`}
                    className="w-10 h-10 flex items-center justify-center text-base font-semibold text-[#2C1E16] hover:bg-[#F2EAE0] cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
