import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { SERVICES, SITE_INFO } from '../data/site';
import {
  formatInquiryReference,
  validateInquiryForm,
  type InquiryFormValues,
  type InquiryValidationErrors,
} from '../utils/commissions';

interface InquiryModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export function InquiryModal({ isOpen, initialService, onClose }: InquiryModalProps) {
  const [values, setValues] = useState<InquiryFormValues>({
    fullName: '',
    contact: '',
    service: initialService || SERVICES[0].title,
    location: '',
    message: '',
  });
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSubmittedRef(null);
      setErrors({});
      setValues((prev) => ({
        ...prev,
        service: initialService || prev.service || SERVICES[0].title,
      }));
    }
  }, [isOpen, initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedValue(text);
      window.setTimeout(() => setCopiedValue(null), 1800);
    } catch {
      setCopiedValue(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateInquiryForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setSubmittedRef(formatInquiryReference());
  };

  const mailtoHref = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
    `[Inquiry ${submittedRef ?? ''}] ${values.service}`,
  )}&body=${encodeURIComponent(
    `Name: ${values.fullName}\nContact: ${values.contact}\nSite Location: ${values.location || 'Nepal'}\nService: ${values.service}\n\n${values.message}`,
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-dialog-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#041d34]/55 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over panel */}
      <div className="relative z-10 w-full max-w-lg bg-[#fafbfc] h-full overflow-y-auto shadow-2xl border-l border-[#d6dfe8] flex flex-col justify-between p-6 sm:p-9">
        <div>
          <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#d6dfe8]">
            <div className="space-y-1">
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#005ca9]">
                New Commission Inquiry
              </p>
              <h2
                id="inquiry-dialog-title"
                className="font-serif text-[32px] font-normal text-[#06325b] leading-tight"
              >
                Speak with our engineers
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close inquiry panel"
              className="inline-flex items-center justify-center w-10 h-10 text-[#06325b] hover:bg-[#eaf2fa] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>

          {submittedRef ? (
            <div className="py-10 space-y-6">
              <div className="inline-flex items-center gap-2 text-[#005ca9] font-mono text-[13px] tabular-nums">
                <Check className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                <span>Reference {submittedRef}</span>
              </div>
              <h3 className="font-serif text-[28px] text-[#06325b] leading-snug">
                Thank you, {values.fullName}. Your brief is ready for our studio.
              </h3>
              <p className="text-[14.5px] leading-relaxed text-[#4a5a6b]">
                This static portfolio prepares your inquiry locally without sending data to a third
                party. Send it directly to our Bhaktapur email client below or reach Er. Purnima
                Vaidhya and Er. Amir Kushma by phone.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-[13.5px] font-medium text-white bg-[#06325b] hover:bg-[#005ca9] transition-colors"
                >
                  Open in Email Client
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setValues({
                      fullName: '',
                      contact: '',
                      service: SERVICES[0].title,
                      location: '',
                      message: '',
                    });
                  }}
                  className="px-5 py-2.5 text-[13.5px] font-medium text-[#06325b] border border-[#d6dfe8] hover:border-[#06325b] transition-colors cursor-pointer"
                >
                  New Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="py-7 space-y-5">
              <div>
                <label
                  htmlFor="inq-name"
                  className="block text-[12.5px] font-medium text-[#06325b] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="inq-name"
                  type="text"
                  value={values.fullName}
                  onChange={(e) => setValues({ ...values, fullName: e.target.value })}
                  placeholder="e.g. Rajesh Shrestha"
                  className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#d6dfe8] focus:border-[#005ca9] focus:outline-none"
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1.5 text-[12.5px] text-[#9b1c1c]">
                    Error: {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="inq-contact"
                  className="block text-[12.5px] font-medium text-[#06325b] mb-1.5"
                >
                  Phone Number or Email *
                </label>
                <input
                  id="inq-contact"
                  type="text"
                  value={values.contact}
                  onChange={(e) => setValues({ ...values, contact: e.target.value })}
                  placeholder="+977-98XXXXXXXX or email@example.com"
                  className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#d6dfe8] focus:border-[#005ca9] focus:outline-none"
                />
                {errors.contact && (
                  <p role="alert" className="mt-1.5 text-[12.5px] text-[#9b1c1c]">
                    Error: {errors.contact}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="inq-service"
                  className="block text-[12.5px] font-medium text-[#06325b] mb-1.5"
                >
                  Service Required *
                </label>
                <select
                  id="inq-service"
                  value={values.service}
                  onChange={(e) => setValues({ ...values, service: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#d6dfe8] focus:border-[#005ca9] focus:outline-none"
                >
                  {SERVICES.map((service) => (
                    <option key={service.number} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                  {initialService && !SERVICES.some((s) => s.title === initialService) && (
                    <option value={initialService}>{initialService}</option>
                  )}
                </select>
                {errors.service && (
                  <p role="alert" className="mt-1.5 text-[12.5px] text-[#9b1c1c]">
                    Error: {errors.service}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="inq-location"
                  className="block text-[12.5px] font-medium text-[#06325b] mb-1.5"
                >
                  Site Location (Optional)
                </label>
                <input
                  id="inq-location"
                  type="text"
                  value={values.location}
                  onChange={(e) => setValues({ ...values, location: e.target.value })}
                  placeholder="e.g. Suryabinayak-5, Bhaktapur"
                  className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#d6dfe8] focus:border-[#005ca9] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inq-message"
                  className="block text-[12.5px] font-medium text-[#06325b] mb-1.5"
                >
                  Project Brief *
                </label>
                <textarea
                  id="inq-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => setValues({ ...values, message: e.target.value })}
                  placeholder="Tell us about your plot size, number of stories, timeline, or retrofit needs..."
                  className="w-full px-3.5 py-2.5 text-[14.5px] bg-white border border-[#d6dfe8] focus:border-[#005ca9] focus:outline-none resize-y"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-[12.5px] text-[#9b1c1c]">
                    Error: {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 text-[13.5px] font-medium text-white bg-[#06325b] hover:bg-[#005ca9] transition-colors cursor-pointer"
              >
                Prepare Consultation Brief
              </button>
            </form>
          )}
        </div>

        {/* Direct Studio Contact Strip */}
        <div className="pt-6 border-t border-[#d6dfe8] space-y-2.5 text-[13px] text-[#4a5a6b]">
          <p className="font-medium text-[#06325b]">{SITE_INFO.location}</p>
          <div className="space-y-1.5 font-mono text-[12.5px] tabular-nums">
            {SITE_INFO.phones.map((phone) => (
              <div key={phone} className="flex items-center justify-between gap-2">
                <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="hover:text-[#005ca9]">
                  {phone}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(phone)}
                  aria-label={`Copy phone number ${phone}`}
                  className="inline-flex items-center gap-1 text-[11.5px] text-[#4a5a6b] hover:text-[#005ca9] cursor-pointer"
                >
                  {copiedValue === phone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#005ca9]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            ))}
            <div className="flex items-center justify-between gap-2 pt-1">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="truncate text-[#005ca9] hover:underline"
              >
                {SITE_INFO.email}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(SITE_INFO.email)}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 text-[11.5px] text-[#4a5a6b] hover:text-[#005ca9] cursor-pointer shrink-0"
              >
                {copiedValue === SITE_INFO.email ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#005ca9]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
