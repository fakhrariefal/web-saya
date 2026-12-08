import { useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, Lock, Mail, RotateCcw } from 'lucide-react';
import {
  buildWhatsAppRfqUrl,
  formatRfqReferenceId,
  validateRfqInput,
  WHATSAPP_DISPLAY,
  type ProcurementCategoryOption,
  type RfqValidationErrors,
} from '../utils/rfq';
import ScrollReveal from './ScrollReveal';

interface InquirySectionProps {
  selectedCategory: ProcurementCategoryOption;
  onCategoryChange: (category: ProcurementCategoryOption) => void;
}

const CATEGORY_OPTIONS: ProcurementCategoryOption[] = [
  'IT Equipment & Office Infrastructure',
  'Industrial Supplies & MRO',
  'Project Materials & Recurring Operations',
  'Spices & Industrial Raw Materials',
  'Multi-Category Procurement (Combined)',
];

export default function InquirySection({
  selectedCategory,
  onCategoryChange,
}: InquirySectionProps) {
  const [picAndCompany, setPicAndCompany] = useState('');
  const [contact, setContact] = useState('');
  const [summary, setSummary] = useState('');
  const [errors, setErrors] = useState<RfqValidationErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    referenceId: string;
    whatsappUrl: string;
    picAndCompany: string;
    contact: string;
    category: ProcurementCategoryOption;
    summary: string;
  } | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validateRfqInput({
      picAndCompany,
      contact,
      category: selectedCategory,
      summary,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const whatsappUrl = buildWhatsAppRfqUrl({
      picAndCompany,
      contact,
      category: selectedCategory,
      summary,
    });

    setSubmittedPayload({
      referenceId: formatRfqReferenceId(),
      whatsappUrl,
      picAndCompany: picAndCompany.trim(),
      contact: contact.trim(),
      category: selectedCategory,
      summary: summary.trim(),
    });
  };

  const handleReset = () => {
    setSubmittedPayload(null);
    setPicAndCompany('');
    setContact('');
    setSummary('');
    setErrors({});
  };

  return (
    <div id="contact" className="scroll-mt-24 lg:col-span-6">
      <ScrollReveal delayMs={120}>
        <div className="rounded-xl border border-slate-200 bg-[#F3F6FA]/50 p-6 sm:p-8">
        {!submittedPayload ? (
          <form onSubmit={handleSubmit} noValidate aria-label="Request Quotation Form">
            <div className="border-b border-slate-200 pb-4">
              <p className="text-xs font-semibold text-[#155799]">
                Request Quotation &amp; Contact
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#0B2C4D]">
                Submit a Request for Quotation (RFQ)
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Forward your item list or factory specs directly to PT DomestiQ Hub Indonesia&apos;s
                official WhatsApp Business.
              </p>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="rfq-pic-company"
                  className="block text-xs font-semibold text-[#0B2C4D] sm:text-sm"
                >
                  PIC &amp; Company Name
                </label>
                <input
                  id="rfq-pic-company"
                  name="picAndCompany"
                  type="text"
                  value={picAndCompany}
                  onChange={(e) => {
                    setPicAndCompany(e.target.value);
                    if (errors.picAndCompany) {
                      setErrors((prev) => ({ ...prev, picAndCompany: undefined }));
                    }
                  }}
                  placeholder="e.g., Hendra Wijaya — PT Mitra Manufaktur"
                  aria-invalid={Boolean(errors.picAndCompany)}
                  aria-describedby={errors.picAndCompany ? 'error-pic-company' : undefined}
                  className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0B2C4D] placeholder:text-slate-400 focus:border-[#155799] focus:outline-none focus:ring-2 focus:ring-[#155799]/20"
                />
                {errors.picAndCompany && (
                  <p id="error-pic-company" className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.picAndCompany}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="rfq-contact"
                  className="block text-xs font-semibold text-[#0B2C4D] sm:text-sm"
                >
                  WhatsApp Number / Business Email
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="rfq-contact"
                    name="contact"
                    type="text"
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      if (errors.contact) {
                        setErrors((prev) => ({ ...prev, contact: undefined }));
                      }
                    }}
                    placeholder="+62 812-3456-7890 or procurement@company.com"
                    aria-invalid={Boolean(errors.contact)}
                    aria-describedby={errors.contact ? 'error-contact' : undefined}
                    className="block w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-[#0B2C4D] placeholder:text-slate-400 focus:border-[#155799] focus:outline-none focus:ring-2 focus:ring-[#155799]/20"
                  />
                </div>
                {errors.contact && (
                  <p id="error-contact" className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.contact}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="rfq-category"
                  className="block text-xs font-semibold text-[#0B2C4D] sm:text-sm"
                >
                  Procurement Category
                </label>
                <select
                  id="rfq-category"
                  name="category"
                  value={selectedCategory}
                  onChange={(e) =>
                    onCategoryChange(e.target.value as ProcurementCategoryOption)
                  }
                  className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0B2C4D] focus:border-[#155799] focus:outline-none focus:ring-2 focus:ring-[#155799]/20"
                >
                  {CATEGORY_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="rfq-summary"
                  className="block text-xs font-semibold text-[#0B2C4D] sm:text-sm"
                >
                  Item List / Requirement Summary
                </label>
                <textarea
                  id="rfq-summary"
                  name="summary"
                  rows={4}
                  value={summary}
                  onChange={(e) => {
                    setSummary(e.target.value);
                    if (errors.summary) {
                      setErrors((prev) => ({ ...prev, summary: undefined }));
                    }
                  }}
                  placeholder="Describe required items, specifications, estimated quantities, delivery location, or target schedule..."
                  aria-invalid={Boolean(errors.summary)}
                  aria-describedby={errors.summary ? 'error-summary' : undefined}
                  className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0B2C4D] placeholder:text-slate-400 focus:border-[#155799] focus:outline-none focus:ring-2 focus:ring-[#155799]/20"
                />
                {errors.summary && (
                  <p id="error-summary" className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.summary}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Lock className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                <span>
                  WhatsApp:{' '}
                  <span className="whitespace-nowrap font-mono tabular-nums">
                    {WHATSAPP_DISPLAY}
                  </span>
                </span>
              </p>
              <button
                type="submit"
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-[#E5B23A] px-6 py-2.5 font-display text-sm font-bold text-[#0B2C4D] transition-colors duration-150 hover:bg-[#d8a42b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C4D]"
              >
                Submit Quotation Request
              </button>
            </div>
          </form>
        ) : (
          <div role="status" aria-live="polite" className="rounded-lg bg-white p-6">
            <div className="flex items-start gap-3 border-b border-slate-200 pb-5">
              <CheckCircle2
                className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-xs font-semibold text-[#155799] tabular-nums">
                  {submittedPayload.referenceId}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#0B2C4D]">
                  Quotation Draft Ready to Send
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Click the button below to open PT DomestiQ Hub Indonesia&apos;s official WhatsApp
                  Business with your pre-formatted RFQ message.
                </p>
              </div>
            </div>

            <dl className="divide-y divide-slate-200 border-b border-slate-200 text-sm">
              <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:justify-between">
                <dt className="font-medium text-slate-500">PIC &amp; Company</dt>
                <dd className="font-semibold text-[#0B2C4D]">
                  {submittedPayload.picAndCompany}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:justify-between">
                <dt className="font-medium text-slate-500">Business Contact</dt>
                <dd className="font-mono text-[#0B2C4D]">{submittedPayload.contact}</dd>
              </div>
              <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:justify-between">
                <dt className="font-medium text-slate-500">Procurement Category</dt>
                <dd className="font-semibold text-[#155799]">{submittedPayload.category}</dd>
              </div>
              <div className="py-3">
                <dt className="font-medium text-slate-500">Requirement Summary</dt>
                <dd className="mt-1 text-[#0B2C4D]">{submittedPayload.summary}</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={submittedPayload.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#E5B23A] px-6 py-2.5 font-display text-sm font-bold text-[#0B2C4D] transition-colors duration-150 hover:bg-[#d8a42b]"
              >
                <span>Send via Official WhatsApp</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-display text-sm font-semibold text-[#0B2C4D] transition-colors hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Create New Request</span>
              </button>
            </div>
          </div>
        )}
        </div>
      </ScrollReveal>
    </div>
  );
}
