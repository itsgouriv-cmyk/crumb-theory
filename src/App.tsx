import { useEffect, useState } from 'react';
import { PRODUCTS } from './data/bakeryData';
import type { CartItem, CollectionType, Product, ProductCategory } from './types/bakery';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedSection } from './components/FeaturedSection';
import { CollectionsSplit } from './components/CollectionsSplit';
import { ProductCatalog } from './components/ProductCatalog';
import { CustomCakesSection } from './components/CustomCakesSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';

const CART_STORAGE_KEY = 'crumb_theory_cart_v1';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (Array.isArray(parsed)) {
          return parsed.filter(
            (item): item is CartItem =>
              Boolean(item) &&
              typeof item === 'object' &&
              typeof (item as CartItem).cartKey === 'string' &&
              typeof (item as CartItem).unitPrice === 'number' &&
              Number.isFinite((item as CartItem).unitPrice) &&
              typeof (item as CartItem).quantity === 'number' &&
              (item as CartItem).quantity > 0 &&
              Boolean((item as CartItem).product?.id),
          );
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCollection, setActiveCollection] = useState<'all' | CollectionType>('all');
  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toastInfo, setToastInfo] = useState<{ name: string; quantity: number } | null>(
    null,
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage write errors
    }
  }, [cartItems]);

  useEffect(() => {
    if (!toastInfo) return;
    const timer = window.setTimeout(() => setToastInfo(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastInfo]);

  const handleAddToCart = (
    product: Product,
    quantity = 1,
    selectedSize?: string,
    unitPrice?: number,
  ) => {
    const resolvedSize = selectedSize ?? product.sizeOptions?.[0]?.weight;
    const resolvedPrice =
      unitPrice ??
      (resolvedSize
        ? product.sizeOptions?.find((opt) => opt.weight === resolvedSize)?.price
        : undefined) ??
      product.price;

    if (!Number.isFinite(resolvedPrice)) {
      return;
    }

    const cartKey = resolvedSize ? `${product.id}__${resolvedSize}` : product.id;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [
        ...prev,
        {
          cartKey,
          product,
          selectedSize: resolvedSize,
          unitPrice: resolvedPrice,
          quantity,
        },
      ];
    });

    setToastInfo({
      name: resolvedSize ? `${product.name} (${resolvedSize})` : product.name,
      quantity,
    });
  };

  const handleUpdateQuantity = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const scrollToMenu = () => {
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCollectionAndScroll = (collection: CollectionType) => {
    setActiveCollection(collection);
    setActiveCategory('all');
    scrollToMenu();
  };

  const handleSelectCategoryAndScroll = (
    collection: CollectionType,
    category: ProductCategory,
  ) => {
    setActiveCollection(collection);
    setActiveCategory(category);
    scrollToMenu();
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#2C1E16]">
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <HeroSection onSelectCollection={handleSelectCollectionAndScroll} />

        <FeaturedSection
          products={PRODUCTS}
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
          onSelectProduct={setSelectedProduct}
        />

        <CollectionsSplit
          onSelectCollection={handleSelectCollectionAndScroll}
          onSelectCategory={handleSelectCategoryAndScroll}
        />

        <CustomCakesSection />

        <ProductCatalog
          products={PRODUCTS}
          cartItems={cartItems}
          activeCollection={activeCollection}
          activeCategory={activeCategory}
          onCollectionChange={setActiveCollection}
          onCategoryChange={setActiveCategory}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
          onSelectProduct={setSelectedProduct}
        />

        <GallerySection />

        <TestimonialsSection />

        <AboutSection />

        <FaqSection />

        <ContactSection />
      </main>

      <Footer />

      {/* Quick Add Notification Bar */}
      {toastInfo && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 max-w-sm bg-[#2C1E16] text-[#FAF6F0] px-4 py-3 shadow-xl border border-[#4B3629] flex items-center justify-between gap-4"
        >
          <span className="text-xs sm:text-sm truncate">
            Added {toastInfo.quantity > 1 ? `${toastInfo.quantity}× ` : ''}
            <strong className="font-semibold">{toastInfo.name}</strong>
          </span>
          <button
            type="button"
            onClick={() => {
              setToastInfo(null);
              setIsCartOpen(true);
            }}
            className="text-xs font-semibold text-[#E5A96E] hover:text-[#FAF6F0] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Bag ({cartCount})
          </button>
        </div>
      )}

      <ProductModal
        product={selectedProduct}
        cartItems={cartItems}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onUpdateQuantity={handleUpdateQuantity}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
