import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import { CheckCircle2, ImagePlus, X } from 'lucide-react';
import { motion } from 'motion/react';
import { CUSTOM_CAKES_CONTENT } from '../data/siteContent';
import type { CustomCakeEnquiry } from '../types/bakery';
import { ResilientImage } from './ResilientImage';
import {
  handleIndianMobileKeyDown,
  sanitizeIndianMobileInput,
  validateIndianMobile,
} from '../utils/phoneValidation';

interface InspirationPreview {
  id: string;
  name: string;
  previewUrl: string;
}

const INITIAL_ENQUIRY: Omit<CustomCakeEnquiry, 'inspirationImages'> = {
  customerName: '',
  email: '',
  phone: '',
  occasion: CUSTOM_CAKES_CONTENT.occasionOptions[0],
  requestedSize: CUSTOM_CAKES_CONTENT.sizeOptions[1] ?? CUSTOM_CAKES_CONTENT.sizeOptions[0],
  preferredFlavour: CUSTOM_CAKES_CONTENT.flavourOptions[0],
  preferredFilling: CUSTOM_CAKES_CONTENT.fillingOptions[0],
  designDescription: '',
  requestedDate: '',
  approximateBudget: '',
  additionalInstructions: '',
};

export function CustomCakesSection() {
  const [form, setForm] = useState(INITIAL_ENQUIRY);
  const [inspirationImages, setInspirationImages] = useState<InspirationPreview[]>([]);
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedEnquiry, setSubmittedEnquiry] = useState<CustomCakeEnquiry | null>(
    null,
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const urlsRef = useRef<string[]>([]);

  useEffect(() => {
    urlsRef.current = inspirationImages.map((img) => img.previewUrl);
  }, [inspirationImages]);

  useEffect(() => {
    return () => {
      urlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const added: InspirationPreview[] = [];
    Array.from(files).forEach((file, idx) => {
      if (!file.type.startsWith('image/')) return;
      const previewUrl = URL.createObjectURL(file);
      added.push({
        id: `${Date.now()}-${idx}-${file.name}`,
        name: file.name,
        previewUrl,
      });
    });

    if (added.length > 0) {
      setInspirationImages((prev) => [...prev, ...added]);
    }
    e.target.value = '';
  };

  const handleRemoveImage = (id: string) => {
    setInspirationImages((prev) => {
      const target = prev.find((img) => img.id === id);
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((img) => img.id !== id);
    });
  };

  const phoneError = validateIndianMobile(form.phone);
  const showPhoneError =
    (form.phone.length > 0 && form.phone.length < 10) ||
    ((phoneTouched || submitAttempted) && phoneError !== null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);

    if (!form.customerName.trim() || !form.email.trim() || !form.requestedDate.trim()) {
      setErrorMsg(
        phoneError ??
          'Please fill in your name, email address, phone number, and requested date.',
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (phoneError) {
      setErrorMsg(phoneError);
      return;
    }

    setErrorMsg(null);
    setPhoneTouched(false);
    setSubmitAttempted(false);
    setSubmittedEnquiry({
      ...form,
      inspirationImages: [...inspirationImages],
    });
  };

  const handleResetAll = () => {
    inspirationImages.forEach((img) => URL.revokeObjectURL(img.previewUrl));
    setInspirationImages([]);
    setForm(INITIAL_ENQUIRY);
    setSubmittedEnquiry(null);
    setPhoneTouched(false);
    setSubmitAttempted(false);
    setErrorMsg(null);
  };

  return (
    <section
      id="custom-cakes"
      className="py-20 sm:py-28 bg-[#F2EAE0]/65 border-b border-[#E3D8CA]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="aspect-[3/4] max-h-[640px] w-full overflow-hidden bg-[#EAE0D2] mb-6">
              <ResilientImage
                src={CUSTOM_CAKES_CONTENT.portraitImage}
                fallbackSrc={CUSTOM_CAKES_CONTENT.portraitFallbackImage}
                alt={CUSTOM_CAKES_CONTENT.portraitImageAlt}
                fallbackTitle="Custom Cake Inspiration"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="pt-5 border-t border-[#D4C5B4] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#6D5547]">
              {CUSTOM_CAKES_CONTENT.highlights.map((item) => (
                <div key={item.title}>
                  <p className="font-semibold text-[#2C1E16]">{item.title}</p>
                  <p className="mt-0.5 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Quotation-Based Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B56E2E] mb-3">
              {CUSTOM_CAKES_CONTENT.eyebrow}
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-semibold leading-[1.08] tracking-tight text-[#2C1E16] mb-5"
              style={{ textWrap: 'balance' }}
            >
              {CUSTOM_CAKES_CONTENT.heading}
            </h2>
            <p className="text-base text-[#6D5547] leading-relaxed mb-8 max-w-[60ch]">
              {CUSTOM_CAKES_CONTENT.description}
            </p>

            {submittedEnquiry ? (
              <div className="bg-[#FAF6F0] border border-[#D4C5B4] p-6 sm:p-8 space-y-6">
                <div className="flex items-start gap-3.5 pb-5 border-b border-[#E3D8CA]">
                  <CheckCircle2
                    className="w-6 h-6 text-[#586A54] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#586A54] mb-1">
                      Quotation Enquiry Previewed
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#2C1E16]">
                      Thank you, {submittedEnquiry.customerName}
                    </h3>
                    <p className="text-sm text-[#6D5547] mt-1.5 leading-relaxed">
                      Your custom cake request is structured as a{' '}
                      <strong className="text-[#2C1E16] font-semibold">
                        quotation-based enquiry
                      </strong>
                      , not an instant purchase. Cake design feasibility, requested date
                      availability, and final pricing will require review and confirmation.
                    </p>
                    
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs">
                  <div>
                    <dt className="uppercase tracking-wider text-[#856B5C] font-semibold">
                      Contact
                    </dt>
                    <dd className="text-[#2C1E16] mt-0.5">
                      {submittedEnquiry.email} · {submittedEnquiry.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wider text-[#856B5C] font-semibold">
                      Occasion &amp; Date
                    </dt>
                    <dd className="text-[#2C1E16] mt-0.5">
                      {submittedEnquiry.occasion} · {submittedEnquiry.requestedDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wider text-[#856B5C] font-semibold">
                      Requested Size
                    </dt>
                    <dd className="text-[#2C1E16] mt-0.5">
                      {submittedEnquiry.requestedSize}
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wider text-[#856B5C] font-semibold">
                      Flavour &amp; Filling
                    </dt>
                    <dd className="text-[#2C1E16] mt-0.5">
                      {submittedEnquiry.preferredFlavour} /{' '}
                      {submittedEnquiry.preferredFilling}
                    </dd>
                  </div>
                  {submittedEnquiry.approximateBudget.trim() && (
                    <div>
                      <dt className="uppercase tracking-wider text-[#856B5C] font-semibold">
                        Approximate Budget
                      </dt>
                      <dd className="text-[#2C1E16] mt-0.5 tabular-nums">
                        ₹{submittedEnquiry.approximateBudget.replace(/^₹\s*/, '')}
                      </dd>
                    </div>
                  )}
                  {submittedEnquiry.designDescription.trim() && (
                    <div className="sm:col-span-2">
                      <dt className="uppercase tracking-wider text-[#856B5C] font-semibold">
                        Design Description
                      </dt>
                      <dd className="text-[#2C1E16] mt-0.5 leading-relaxed">
                        {submittedEnquiry.designDescription}
                      </dd>
                    </div>
                  )}
                  {submittedEnquiry.additionalInstructions.trim() && (
                    <div className="sm:col-span-2">
                      <dt className="uppercase tracking-wider text-[#856B5C] font-semibold">
                        Additional Instructions
                      </dt>
                      <dd className="text-[#2C1E16] mt-0.5 leading-relaxed">
                        {submittedEnquiry.additionalInstructions}
                      </dd>
                    </div>
                  )}
                </dl>

                {submittedEnquiry.inspirationImages.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-2.5">
                      Attached Inspiration Images ({submittedEnquiry.inspirationImages.length})
                    </p>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                      {submittedEnquiry.inspirationImages.map((img) => (
                        <div
                          key={img.id}
                          className="aspect-square overflow-hidden border border-[#D4C5B4] bg-[#F2EAE0]"
                        >
                          <img
                            src={img.previewUrl}
                            alt={img.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-[#E3D8CA] flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setSubmittedEnquiry(null)}
                    className="px-5 py-2.5 min-h-[44px] bg-[#2C1E16] text-[#FAF6F0] text-xs font-semibold hover:bg-[#B56E2E] transition-colors cursor-pointer"
                  >
                    Edit Enquiry Details
                  </button>
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="text-xs font-semibold text-[#6D5547] hover:text-[#2C1E16] underline underline-offset-4 cursor-pointer"
                  >
                    Start New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={handleSubmit}
                className="bg-[#FAF6F0] border border-[#D4C5B4] p-6 sm:p-8 space-y-5"
              >
                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3 bg-[#FBEAE7] border border-[#E5B8B0] text-xs font-medium text-[#7A271A]"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* Customer Contact */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="custom-cake-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="custom-cake-name"
                      type="text"
                      required
                      value={form.customerName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, customerName: e.target.value }))
                      }
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-[#D4C5B4] text-sm text-[#2C1E16] focus:outline-none focus:border-[#B56E2E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="custom-cake-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="custom-cake-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-[#D4C5B4] text-sm text-[#2C1E16] focus:outline-none focus:border-[#B56E2E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="custom-cake-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="custom-cake-phone"
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      autoComplete="tel-national"
                      required
                      value={form.phone}
                      onKeyDown={(e) => handleIndianMobileKeyDown(e, form.phone)}
                      onChange={(e) => {
                        setForm((prev) => ({
                          ...prev,
                          phone: sanitizeIndianMobileInput(e.target.value),
                        }));
                        if (errorMsg) setErrorMsg(null);
                      }}
                      onBlur={() => setPhoneTouched(true)}
                      aria-invalid={showPhoneError}
                      aria-describedby={showPhoneError ? 'custom-cake-phone-error' : undefined}
                      placeholder="9876543210"
                      className={`w-full px-3.5 py-2.5 min-h-[44px] bg-white border text-sm text-[#2C1E16] focus:outline-none ${
                        showPhoneError
                          ? 'border-[#7A271A] focus:border-[#7A271A]'
                          : 'border-[#D4C5B4] focus:border-[#B56E2E]'
                      }`}
                    />
                    {showPhoneError && phoneError && (
                      <p
                        id="custom-cake-phone-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#7A271A]"
                      >
                        {phoneError}
                      </p>
                    )}
                  </div>
                </div>

                {/* Occasion, Requested Cake Size, Requested Date */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="custom-cake-occasion"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                    >
                      Occasion
                    </label>
                    <select
                      id="custom-cake-occasion"
                      value={form.occasion}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, occasion: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-[#D4C5B4] text-sm text-[#2C1E16] focus:outline-none focus:border-[#B56E2E]"
                    >
                      {CUSTOM_CAKES_CONTENT.occasionOptions.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="custom-cake-size"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                    >
                      Requested Cake Size
                    </label>
                    <select
                      id="custom-cake-size"
                      value={form.requestedSize}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, requestedSize: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-[#D4C5B4] text-sm text-[#2C1E16] focus:outline-none focus:border-[#B56E2E]"
                    >
                      {CUSTOM_CAKES_CONTENT.sizeOptions.map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="custom-cake-date"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                    >
                      Requested Date *
                    </label>
                    <input
                      id="custom-cake-date"
                      type="date"
                      required
                      value={form.requestedDate}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, requestedDate: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-[#D4C5B4] text-sm text-[#2C1E16] focus:outline-none focus:border-[#B56E2E]"
                    />
                  </div>
                </div>

                {/* Preferred Flavour, Preferred Filling, Approximate Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="custom-cake-flavour"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                    >
                      Preferred Flavour
                    </label>
                    <select
                      id="custom-cake-flavour"
                      value={form.preferredFlavour}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          preferredFlavour: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-[#D4C5B4] text-sm text-[#2C1E16] focus:outline-none focus:border-[#B56E2E]"
                    >
                      {CUSTOM_CAKES_CONTENT.flavourOptions.map((flavour) => (
                        <option key={flavour} value={flavour}>
                          {flavour}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="custom-cake-filling"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                    >
                      Preferred Filling
                    </label>
                    <select
                      id="custom-cake-filling"
                      value={form.preferredFilling}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          preferredFilling: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-[#D4C5B4] text-sm text-[#2C1E16] focus:outline-none focus:border-[#B56E2E]"
                    >
                      {CUSTOM_CAKES_CONTENT.fillingOptions.map((filling) => (
                        <option key={filling} value={filling}>
                          {filling}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="custom-cake-budget"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                    >
                      Approximate Budget (INR)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-[#6D5547]">
                        ₹
                      </span>
                      <input
                        id="custom-cake-budget"
                        type="text"
                        value={form.approximateBudget}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            approximateBudget: e.target.value,
                          }))
                        }
                        placeholder="e.g. 1,500 – 2,500"
                        className="w-full pl-8 pr-3.5 py-2.5 min-h-[44px] bg-white border border-[#D4C5B4] text-sm text-[#2C1E16] focus:outline-none focus:border-[#B56E2E]"
                      />
                    </div>
                  </div>
                </div>

                {/* Design Description */}
                <div>
                  <label
                    htmlFor="custom-cake-design"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                  >
                    Design Description
                  </label>
                  <textarea
                    id="custom-cake-design"
                    rows={3}
                    value={form.designDescription}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        designDescription: e.target.value,
                      }))
                    }
                    placeholder="Describe colour palette, piping style, tiers, floral or topper preferences, and inscription wording..."
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D4C5B4] text-sm text-[#2C1E16] focus:outline-none focus:border-[#B56E2E]"
                  />
                </div>

                {/* Additional Instructions */}
                <div>
                  <label
                    htmlFor="custom-cake-instructions"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-1.5"
                  >
                    Additional Instructions
                  </label>
                  <textarea
                    id="custom-cake-instructions"
                    rows={2}
                    value={form.additionalInstructions}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        additionalInstructions: e.target.value,
                      }))
                    }
                    placeholder="Pickup vs. local delivery preference, dietary considerations, or timing notes..."
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D4C5B4] text-sm text-[#2C1E16] focus:outline-none focus:border-[#B56E2E]"
                  />
                </div>

                {/* Multiple Inspiration Image Uploads */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label
                      htmlFor="custom-cake-inspiration-upload"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547]"
                    >
                      Inspiration Images (Multiple Allowed)
                    </label>
                    {inspirationImages.length > 0 && (
                      <span className="text-xs text-[#6D5547] tabular-nums">
                        {inspirationImages.length}{' '}
                        {inspirationImages.length === 1 ? 'image' : 'images'} attached
                      </span>
                    )}
                  </div>

                  <input
                    ref={fileInputRef}
                    id="custom-cake-inspiration-upload"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="sr-only"
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-4 px-4 border border-dashed border-[#B59E8A] bg-white hover:bg-[#FAF6F0] hover:border-[#2C1E16] transition-colors flex items-center justify-center gap-2.5 text-sm font-medium text-[#2C1E16] cursor-pointer"
                  >
                    <ImagePlus className="w-4 h-4 text-[#B56E2E]" aria-hidden="true" />
                    <span>Upload Cake Inspiration Photos</span>
                  </button>

                  {inspirationImages.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
                      {inspirationImages.map((img) => (
                        <div
                          key={img.id}
                          className="relative group border border-[#D4C5B4] bg-white overflow-hidden"
                        >
                          <div className="aspect-square w-full bg-[#F2EAE0]">
                            <img
                              src={img.previewUrl}
                              alt={`Inspiration preview: ${img.name}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(img.id)}
                            aria-label={`Remove ${img.name}`}
                            className="absolute top-1.5 right-1.5 w-7 h-7 bg-[#2C1E16]/85 text-[#FAF6F0] hover:bg-[#945620] flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                          <p className="px-2 py-1 text-[11px] text-[#6D5547] truncate bg-white">
                            {img.name}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-[#E3D8CA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#6D5547] leading-relaxed">
                    Quotation enquiry only — final design, availability, and price require
                    confirmation.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3.5 min-h-[48px] bg-[#2C1E16] text-[#FAF6F0] text-sm font-semibold hover:bg-[#B56E2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Submit Custom Cake Enquiry
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
