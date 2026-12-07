import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CONTACT_CONTENT } from '../data/siteContent';
import {
  handleIndianMobileKeyDown,
  sanitizeIndianMobileInput,
  validateIndianMobile,
} from '../utils/phoneValidation';

interface SubmittedContactEnquiry {
  name: string;
  topic: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(CONTACT_CONTENT.inquiryTopics[0]);
  const [message, setMessage] = useState('');
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedEnquiry, setSubmittedEnquiry] =
    useState<SubmittedContactEnquiry | null>(null);

  const phoneError = validateIndianMobile(phone);
  const showPhoneError =
    (phone.length > 0 && phone.length < 10) ||
    ((phoneTouched || submitAttempted) && phoneError !== null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);

    if (!name.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (phoneError) {
      setErrorMsg(phoneError);
      return;
    }
    if (!message.trim()) {
      setErrorMsg('Please enter your enquiry details.');
      return;
    }

    setSubmittedEnquiry({
      name: name.trim(),
      topic,
    });
    setName('');
    setPhone('');
    setTopic(CONTACT_CONTENT.inquiryTopics[0]);
    setMessage('');
    setErrorMsg(null);
    setPhoneTouched(false);
    setSubmitAttempted(false);
  };

  const handleSubmitAnother = () => {
    setSubmittedEnquiry(null);
    setErrorMsg(null);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#F2EAE0]/40 border-b border-[#E3D8CA]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6D5547] mb-2">
              {CONTACT_CONTENT.eyebrow}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#2C1E16] tracking-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              {CONTACT_CONTENT.heading}
            </h2>
            <p className="text-base text-[#6D5547] leading-relaxed max-w-md">
              {CONTACT_CONTENT.subtitle}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#FAF6F0] border border-[#D4C5B4] p-6 sm:p-8">
              {submittedEnquiry ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3.5 pb-5 border-b border-[#E3D8CA]">
                    <CheckCircle2
                      className="w-6 h-6 text-[#586A54] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#2C1E16]">
                        Thank you! Your enquiry has been submitted.
                      </h3>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#856B5C] font-semibold">
                        Name
                      </dt>
                      <dd className="text-[#2C1E16] mt-0.5">{submittedEnquiry.name}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#856B5C] font-semibold">
                        Enquiry Type
                      </dt>
                      <dd className="text-[#2C1E16] mt-0.5">{submittedEnquiry.topic}</dd>
                    </div>
                  </dl>

                  <div className="pt-4 border-t border-[#E3D8CA]">
                    <button
                      type="button"
                      onClick={handleSubmitAnother}
                      className="px-5 py-2.5 min-h-[44px] bg-[#2C1E16] text-[#FAF6F0] text-xs font-semibold hover:bg-[#B56E2E] transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="space-y-5">
                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-3 bg-[#FBEAE7] border border-[#E5B8B0] text-xs font-medium text-[#7A271A]"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errorMsg) setErrorMsg(null);
                        }}
                        placeholder="Enter your name"
                        className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF6F0] border border-[#D4C5B4] text-sm text-[#2C1E16] placeholder:text-[#9D8576] focus:outline-none focus:border-[#B56E2E]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="numeric"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        autoComplete="tel-national"
                        required
                        value={phone}
                        onKeyDown={(e) => handleIndianMobileKeyDown(e, phone)}
                        onChange={(e) => {
                          setPhone(sanitizeIndianMobileInput(e.target.value));
                          if (errorMsg) setErrorMsg(null);
                        }}
                        onBlur={() => setPhoneTouched(true)}
                        aria-invalid={showPhoneError}
                        aria-describedby={showPhoneError ? 'contact-phone-error' : undefined}
                        placeholder="Enter your phone number"
                        className={`w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF6F0] border text-sm text-[#2C1E16] placeholder:text-[#9D8576] focus:outline-none ${
                          showPhoneError
                            ? 'border-[#7A271A] focus:border-[#7A271A]'
                            : 'border-[#D4C5B4] focus:border-[#B56E2E]'
                        }`}
                      />
                      {showPhoneError && phoneError && (
                        <p
                          id="contact-phone-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#7A271A]"
                        >
                          {phoneError}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-2"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF6F0] border border-[#D4C5B4] text-sm text-[#2C1E16] focus:outline-none focus:border-[#B56E2E]"
                    >
                      {CONTACT_CONTENT.inquiryTopics.map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#6D5547] mb-2"
                    >
                      Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      placeholder="Share your questions about our bakes, whole cake weights, custom cake ideas, pre-orders, or pickup and delivery..."
                      className="w-full px-3.5 py-2.5 bg-[#FAF6F0] border border-[#D4C5B4] text-sm text-[#2C1E16] placeholder:text-[#9D8576] focus:outline-none focus:border-[#B56E2E]"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#6D5547]">{CONTACT_CONTENT.demoNote}</p>
                    <button
                      type="submit"
                      className="px-6 py-3 min-h-[44px] bg-[#2C1E16] text-[#FAF6F0] text-sm font-semibold hover:bg-[#B56E2E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {CONTACT_CONTENT.submitLabel}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
