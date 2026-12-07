import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, ShoppingBag, Trash2, X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/bakeryData';
import { formatCurrency } from '../data/siteContent';
import type {
  CartItem,
  CheckoutFormData,
  ConfirmedOrder,
  FulfilmentMethod,
} from '../types/bakery';
import { ResilientImage } from './ResilientImage';
import {
  handleIndianMobileKeyDown,
  sanitizeIndianMobileInput,
  validateIndianMobile,
} from '../utils/phoneValidation';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed';

const INITIAL_FORM: CheckoutFormData = {
  customerName: '',
  phone: '',
  fulfilment: 'pickup',
  deliveryAddress: '',
  deliveryNotes: '',
  preferredWindow: BRAND_CONFIG.pickupWindows[0],
  orderNotes: '',
};

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [form, setForm] = useState<CheckoutFormData>(INITIAL_FORM);
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('cart');
      setConfirmedOrder(null);
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );

  const isDelivery = form.fulfilment === 'delivery';
  const qualifiesFreeDelivery = subtotal >= BRAND_CONFIG.freeDeliveryThreshold;
  const deliveryFee =
    items.length === 0
      ? 0
      : isDelivery
        ? qualifiesFreeDelivery
          ? 0
          : BRAND_CONFIG.deliveryFee
        : 0;

  const total = subtotal + deliveryFee;
  const amountToFreeDelivery = Math.max(0, BRAND_CONFIG.freeDeliveryThreshold - subtotal);

  const handleFulfilmentChange = (method: FulfilmentMethod) => {
    setForm((prev) => ({ ...prev, fulfilment: method }));
    setErrorMsg(null);
  };

  const phoneError = validateIndianMobile(form.phone);
  const showPhoneError =
    (form.phone.length > 0 && form.phone.length < 10) ||
    ((phoneTouched || submitAttempted) && phoneError !== null);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);

    if (!form.customerName.trim()) {
      setErrorMsg('Please enter your name for the order summary.');
      return;
    }
    if (phoneError) {
      setErrorMsg(phoneError);
      return;
    }
    if (form.fulfilment === 'delivery' && !form.deliveryAddress.trim()) {
      setErrorMsg('Please enter a local delivery address.');
      return;
    }

    const orderNum = `CT-${Math.floor(1000 + Math.random() * 9000)}`;
    const snapshot: ConfirmedOrder = {
      orderNumber: orderNum,
      createdAt: new Date().toLocaleString(BRAND_CONFIG.currencyLocale, {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      items: [...items],
      subtotal,
      deliveryFee,
      total,
      details: { ...form },
    };

    setConfirmedOrder(snapshot);
    onClearCart();
    setStep('confirmed');
    setPhoneTouched(false);
    setSubmitAttempted(false);
    setErrorMsg(null);
  };

  const handleFinishConfirmed = () => {
    setConfirmedOrder(null);
    setForm(INITIAL_FORM);
    setPhoneTouched(false);
    setSubmitAttempted(false);
    setErrorMsg(null);
    setStep('cart');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart and Checkout"
      className="fixed inset-0 z-50 flex justify-end bg-[#2C1E16]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#FAF6F0] h-full shadow-2xl border-l border-[#E3D8CA] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E3D8CA] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setStep('cart');
                  setPhoneTouched(false);
                  setSubmitAttempted(false);
                  setErrorMsg(null);
                }}
                aria-label="Back to cart"
                className="w-9 h-9 flex items-center justify-center text-[#6D5547] hover:bg-[#F2EAE0] hover:text-[#2C1E16] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-xl font-semibold text-[#2C1E16]">
              {step === 'cart' && 'Your Bakery Bag'}
              {step === 'checkout' && 'Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="w-10 h-10 flex items-center justify-center text-[#6D5547] hover:bg-[#F2EAE0] hover:text-[#2C1E16] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <ShoppingBag
                    className="w-10 h-10 text-[#9D8576] mx-auto mb-3"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-xl font-semibold text-[#2C1E16] mb-2">
                    Your bag is currently empty
                  </h3>
                  <p className="text-sm text-[#6D5547] max-w-xs mx-auto mb-6 leading-relaxed">
                    Browse our indulgent brownies, cookies, and weight-selectable cakes or
                    add wholesome banana bread, oats, and granola.
                  </p>
                  <a
                    href="#menu"
                    onClick={onClose}
                    className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] bg-[#2C1E16] text-[#FAF6F0] text-sm font-medium hover:bg-[#B56E2E] transition-colors"
                  >
                    Explore the Menu
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Fulfilment preview bar inside cart */}
                  <div className="p-3.5 bg-[#F2EAE0] border border-[#E3D8CA] text-xs text-[#6D5547]">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-semibold text-[#2C1E16]">
                        Fulfilment Estimate
                      </span>
                      <div className="inline-flex bg-[#FAF6F0] p-0.5 border border-[#E3D8CA]">
                        <button
                          type="button"
                          onClick={() => handleFulfilmentChange('pickup')}
                          className={`px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                            form.fulfilment === 'pickup'
                              ? 'bg-[#2C1E16] text-[#FAF6F0]'
                              : 'text-[#6D5547] hover:text-[#2C1E16]'
                          }`}
                        >
                          Pickup
                        </button>
                        <button
                          type="button"
                          onClick={() => handleFulfilmentChange('delivery')}
                          className={`px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                            form.fulfilment === 'delivery'
                              ? 'bg-[#2C1E16] text-[#FAF6F0]'
                              : 'text-[#6D5547] hover:text-[#2C1E16]'
                          }`}
                        >
                          Delivery
                        </button>
                      </div>
                    </div>
                    {isDelivery ? (
                      qualifiesFreeDelivery ? (
                        <p className="text-[#586A54] font-medium">
                          Your order qualifies for complimentary local delivery.
                        </p>
                      ) : (
                        <p>
                          Add{' '}
                          <span className="font-semibold text-[#2C1E16] tabular-nums">
                            {formatCurrency(amountToFreeDelivery)}
                          </span>{' '}
                          more for complimentary local delivery (otherwise{' '}
                          {formatCurrency(BRAND_CONFIG.deliveryFee)}).
                        </p>
                      )
                    ) : (
                      <p>Local pickup is always free during scheduled baking windows.</p>
                    )}
                  </div>

                  {/* Cart Item Rows */}
                  <ul className="divide-y divide-[#E3D8CA]">
                    {items.map(({ cartKey, product, selectedSize, unitPrice, quantity }) => (
                      <li key={cartKey} className="py-4 flex gap-4">
                        <div className="w-20 h-20 overflow-hidden bg-[#F2EAE0] border border-[#E3D8CA] shrink-0">
                          <ResilientImage
                            src={product.image}
                            fallbackSrc={product.fallbackImage}
                            alt={product.name}
                            fallbackTitle={product.name}
                            category={product.category}
                            collection={product.collection}
                            className="w-full h-full object-cover object-center"
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="font-display text-base font-semibold text-[#2C1E16] truncate">
                                {product.name}
                              </h3>
                              <p className="text-xs text-[#6D5547]">
                                {selectedSize
                                  ? `${selectedSize} · ${formatCurrency(unitPrice)} each`
                                  : product.servingNote}
                              </p>
                            </div>
                            <p className="text-sm font-semibold text-[#2C1E16] tabular-nums shrink-0">
                              {formatCurrency(unitPrice * quantity)}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-3 mt-3">
                            <div className="inline-flex items-center border border-[#D4C5B4] bg-[#FAF6F0]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(cartKey, -1)}
                                aria-label={`Decrease quantity of ${product.name}`}
                                className="w-8 h-8 flex items-center justify-center text-sm font-semibold text-[#2C1E16] hover:bg-[#F2EAE0] cursor-pointer"
                              >
                                −
                              </button>
                              <span className="px-2.5 text-xs font-semibold text-[#2C1E16] tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(cartKey, 1)}
                                aria-label={`Increase quantity of ${product.name}`}
                                className="w-8 h-8 flex items-center justify-center text-sm font-semibold text-[#2C1E16] hover:bg-[#F2EAE0] cursor-pointer"
                              >
                                +
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(cartKey)}
                              aria-label={`Remove ${product.name} from bag`}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#6D5547] hover:text-[#945620] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form
              id="demo-checkout-form"
              noValidate
              onSubmit={handleCheckoutSubmit}
              className="space-y-5"
            >
              {/* Demonstration Transparency Notice */}
              <div className="p-3.5 bg-[#F2EAE0] border border-[#D4C5B4] text-xs text-[#6D5547] leading-relaxed">
                <p className="font-semibold text-[#2C1E16] mb-0.5">
                  Academic Project Demonstration
                </p>
                <p>
                  No payment is collected and no order is transmitted to a real bakery.
                  Submitting generates an instant local order confirmation.
                </p>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 bg-[#FBEAE7] border border-[#E5B8B0] text-xs font-medium text-[#7A271A]"
                >
                  {errorMsg}
                </div>
              )}

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={form.customerName}
                  onChange={(e) => {
                    setForm({ ...form, customerName: e.target.value });
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-[#D4C5B4] text-sm text-[#2C1E16] focus:outline-none focus:border-[#B56E2E]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                >
                  Phone Number *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  autoComplete="tel-national"
                  required
                  value={form.phone}
                  onKeyDown={(e) => handleIndianMobileKeyDown(e, form.phone)}
                  onChange={(e) => {
                    setForm({ ...form, phone: sanitizeIndianMobileInput(e.target.value) });
                    if (errorMsg) setErrorMsg(null);
                  }}
                  onBlur={() => setPhoneTouched(true)}
                  aria-invalid={showPhoneError}
                  aria-describedby={showPhoneError ? 'checkout-phone-error' : undefined}
                  placeholder="9876543210"
                  className={`w-full px-3.5 py-2.5 min-h-[44px] bg-white border text-sm text-[#2C1E16] focus:outline-none ${
                    showPhoneError
                      ? 'border-[#7A271A] focus:border-[#7A271A]'
                      : 'border-[#D4C5B4] focus:border-[#B56E2E]'
                  }`}
                />
                {showPhoneError && phoneError && (
                  <p
                    id="checkout-phone-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-[#7A271A]"
                  >
                    {phoneError}
                  </p>
                )}
              </div>

              {/* Fulfilment Selector */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5">
                  Fulfilment Method *
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleFulfilmentChange('pickup')}
                    className={`px-4 py-3 border text-left transition-colors cursor-pointer ${
                      form.fulfilment === 'pickup'
                        ? 'border-[#2C1E16] bg-[#F2EAE0] text-[#2C1E16]'
                        : 'border-[#D4C5B4] bg-white text-[#6D5547] hover:border-[#7B5E4B]'
                    }`}
                  >
                    <p className="text-sm font-semibold">Local Pickup</p>
                    <p className="text-xs mt-0.5 tabular-nums">Free</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleFulfilmentChange('delivery')}
                    className={`px-4 py-3 border text-left transition-colors cursor-pointer ${
                      form.fulfilment === 'delivery'
                        ? 'border-[#2C1E16] bg-[#F2EAE0] text-[#2C1E16]'
                        : 'border-[#D4C5B4] bg-white text-[#6D5547] hover:border-[#7B5E4B]'
                    }`}
                  >
                    <p className="text-sm font-semibold">Local Delivery</p>
                    <p className="text-xs mt-0.5 tabular-nums">
                      {qualifiesFreeDelivery
                        ? `Free (${formatCurrency(BRAND_CONFIG.freeDeliveryThreshold)}+)`
                        : formatCurrency(BRAND_CONFIG.deliveryFee)}
                    </p>
                  </button>
                </div>
              </div>

              {isDelivery && (
                <div className="space-y-4 p-4 bg-[#F2EAE0]/70 border border-[#E3D8CA]">
                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                    >
                      Delivery Address *
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      required={isDelivery}
                      value={form.deliveryAddress}
                      onChange={(e) =>
                        setForm({ ...form, deliveryAddress: e.target.value })
                      }
                      placeholder="House / Flat no., Street, Locality"
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-[#D4C5B4] text-sm text-[#2C1E16] focus:outline-none focus:border-[#B56E2E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-delivery-notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                    >
                      Drop-off Instructions (Optional)
                    </label>
                    <input
                      id="checkout-delivery-notes"
                      type="text"
                      value={form.deliveryNotes}
                      onChange={(e) =>
                        setForm({ ...form, deliveryNotes: e.target.value })
                      }
                      placeholder="Landmark, gate code, call upon arrival..."
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-[#D4C5B4] text-sm text-[#2C1E16] focus:outline-none focus:border-[#B56E2E]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="checkout-window"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                >
                  Preferred {isDelivery ? 'Delivery' : 'Pickup'} Window
                </label>
                <select
                  id="checkout-window"
                  value={form.preferredWindow}
                  onChange={(e) =>
                    setForm({ ...form, preferredWindow: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-[#D4C5B4] text-sm text-[#2C1E16] focus:outline-none focus:border-[#B56E2E]"
                >
                  {BRAND_CONFIG.pickupWindows.map((win) => (
                    <option key={win} value={win}>
                      {win}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="checkout-notes"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                >
                  Order Notes (Optional)
                </label>
                <textarea
                  id="checkout-notes"
                  rows={2}
                  value={form.orderNotes}
                  onChange={(e) => setForm({ ...form, orderNotes: e.target.value })}
                  placeholder="Cake message, gift note, or allergy reminders..."
                  className="w-full px-3.5 py-2 bg-white border border-[#D4C5B4] text-sm text-[#2C1E16] focus:outline-none focus:border-[#B56E2E]"
                />
              </div>

              {/* Pre-submit Order Summary */}
              <div className="p-4 bg-[#F2EAE0] border border-[#E3D8CA] space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#2C1E16]">
                  Order Summary ({items.reduce((s, i) => s + i.quantity, 0)} items)
                </h3>
                <ul className="space-y-1.5 text-xs text-[#6D5547]">
                  {items.map(({ cartKey, product, selectedSize, unitPrice, quantity }) => (
                    <li key={cartKey} className="flex justify-between gap-3">
                      <span className="truncate">
                        {quantity}× {product.name}
                        {selectedSize ? ` (${selectedSize})` : ''}
                      </span>
                      <span className="tabular-nums text-[#2C1E16] font-medium shrink-0">
                        {formatCurrency(unitPrice * quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2.5 border-t border-[#D4C5B4] space-y-1 text-xs">
                  <div className="flex justify-between text-[#6D5547]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#6D5547]">
                    <span>{isDelivery ? 'Local Delivery' : 'Local Pickup'}</span>
                    <span className="tabular-nums">
                      {deliveryFee === 0 ? 'Free' : formatCurrency(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold text-[#2C1E16] pt-1">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">{formatCurrency(total)}</span>
                  </div>
                </div>
              </div>
            </form>
          )}

          {step === 'confirmed' && confirmedOrder && (
            <div className="space-y-6 py-2">
              <div className="text-center pb-5 border-b border-[#E3D8CA]">
                <CheckCircle2
                  className="w-11 h-11 text-[#586A54] mx-auto mb-3"
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold uppercase tracking-wider text-[#586A54] mb-1">
                  Simulated Order #{confirmedOrder.orderNumber}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#2C1E16]">
                  Thank you, {confirmedOrder.details.customerName}
                </h3>
                <p className="text-xs text-[#6D5547] mt-1.5 leading-relaxed">
                  Your demonstration summary was generated locally ({confirmedOrder.createdAt}).
                  No payment was processed and no order was sent to a real bakery.
                </p>
              </div>

              <div className="p-4 bg-[#F2EAE0] border border-[#E3D8CA] space-y-3 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6D5547]">
                    Fulfilment Details
                  </p>
                  <p className="font-medium text-[#2C1E16] mt-1">
                    {confirmedOrder.details.fulfilment === 'delivery'
                      ? 'Local Delivery'
                      : 'Local Pickup'}
                  </p>
                  <p className="text-xs text-[#6D5547] mt-0.5">
                    Window: {confirmedOrder.details.preferredWindow}
                  </p>
                  <p className="text-xs text-[#6D5547]">
                    Contact: {confirmedOrder.details.phone}
                  </p>
                  {confirmedOrder.details.fulfilment === 'delivery' && (
                    <p className="text-xs text-[#2C1E16] mt-1">
                      Address: {confirmedOrder.details.deliveryAddress}
                      {confirmedOrder.details.deliveryNotes
                        ? ` (${confirmedOrder.details.deliveryNotes})`
                        : ''}
                    </p>
                  )}
                  {confirmedOrder.details.orderNotes && (
                    <p className="text-xs text-[#6D5547] mt-1">
                      Note: {confirmedOrder.details.orderNotes}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6D5547]">
                  Itemized Summary
                </h4>
                <ul className="divide-y divide-[#E3D8CA] border-t border-b border-[#E3D8CA]">
                  {confirmedOrder.items.map(
                    ({ cartKey, product, selectedSize, unitPrice, quantity }) => (
                      <li
                        key={cartKey}
                        className="py-2.5 flex items-center justify-between gap-3 text-sm"
                      >
                        <div>
                          <p className="font-medium text-[#2C1E16]">
                            {quantity}× {product.name}
                            {selectedSize ? ` (${selectedSize})` : ''}
                          </p>
                          <p className="text-xs text-[#6D5547]">
                            {selectedSize
                              ? `${formatCurrency(unitPrice)} each`
                              : product.servingNote}
                          </p>
                        </div>
                        <span className="font-semibold text-[#2C1E16] tabular-nums">
                          {formatCurrency(unitPrice * quantity)}
                        </span>
                      </li>
                    ),
                  )}
                </ul>

                <div className="space-y-1 text-sm pt-1">
                  <div className="flex justify-between text-[#6D5547]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">
                      {formatCurrency(confirmedOrder.subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6D5547]">
                    <span>
                      {confirmedOrder.details.fulfilment === 'delivery'
                        ? 'Local Delivery'
                        : 'Local Pickup'}
                    </span>
                    <span className="tabular-nums">
                      {confirmedOrder.deliveryFee === 0
                        ? 'Free'
                        : formatCurrency(confirmedOrder.deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-[#2C1E16] pt-2 border-t border-[#E3D8CA]">
                    <span>Demo Total</span>
                    <span className="tabular-nums">
                      {formatCurrency(confirmedOrder.total)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {step === 'cart' && items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E3D8CA] bg-[#F2EAE0]/65 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6D5547]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#2C1E16]">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#6D5547]">
                <span>{isDelivery ? 'Local Delivery' : 'Local Pickup'}</span>
                <span className="tabular-nums font-medium text-[#2C1E16]">
                  {deliveryFee === 0 ? 'Free' : formatCurrency(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#2C1E16] pt-2 border-t border-[#D4C5B4]">
                <span>Total</span>
                <span className="tabular-nums">{formatCurrency(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep('checkout')}
              className="w-full py-3.5 min-h-[48px] bg-[#B56E2E] text-[#FAF6F0] text-sm font-semibold hover:bg-[#945620] transition-colors cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}

        {step === 'checkout' && (
          <div className="px-6 py-5 border-t border-[#E3D8CA] bg-[#F2EAE0]/65">
            <button
              type="submit"
              form="demo-checkout-form"
              className="w-full py-3.5 min-h-[48px] bg-[#2C1E16] text-[#FAF6F0] text-sm font-semibold hover:bg-[#B56E2E] transition-colors cursor-pointer"
            >
              Place Order · {formatCurrency(total)}
            </button>
          </div>
        )}

        {step === 'confirmed' && (
          <div className="px-6 py-5 border-t border-[#E3D8CA] bg-[#F2EAE0]/65">
            <button
              type="button"
              onClick={handleFinishConfirmed}
              className="w-full py-3.5 min-h-[48px] bg-[#2C1E16] text-[#FAF6F0] text-sm font-semibold hover:bg-[#B56E2E] transition-colors cursor-pointer"
            >
              Return to Storefront
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
