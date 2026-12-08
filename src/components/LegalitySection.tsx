import { useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, MessageSquare } from 'lucide-react';
import { LEGALITY_RECORDS } from '../data/companyData';
import { CORPORATE_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../utils/rfq';
import ScrollReveal from './ScrollReveal';

export default function LegalitySection() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === label ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore gracefully
    }
  };

  return (
    <div id="legality" className="scroll-mt-24 lg:col-span-6">
      <ScrollReveal delayMs={0}>
        <p className="text-sm font-semibold text-[#155799]">
          Legal Standing &amp; B2B Trust
        </p>
      <h2
        className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B2C4D] sm:text-3xl"
        style={{ textWrap: 'balance' }}
      >
        Verified Legal Entity for Smooth Vendor Onboarding
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
        All corporate registration and tax records are presented openly to simplify vendor
        registration, Purchase Order issuance, and finance compliance.
      </p>

      {/* Official Legality Table Card */}
      <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#F3F6FA]/70 px-5 py-3.5">
          <h3 className="font-display text-sm font-bold text-[#0B2C4D]">
            Official Corporate Legality Records
          </h3>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#155799]">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            <span>Registered Entity</span>
          </div>
        </div>

        <dl className="divide-y divide-slate-200">
          {LEGALITY_RECORDS.map((record) => {
            const isCopied = copiedField === record.label;
            const isMonospace =
              record.label.includes('SK') || record.label.includes('NPWP');

            return (
              <div
                key={record.label}
                className="flex flex-col justify-between gap-1.5 px-5 py-3.5 sm:flex-row sm:items-center sm:gap-4"
              >
                <dt className="shrink-0 text-xs font-medium text-slate-500 sm:w-36">
                  {record.label}
                </dt>
                <dd className="flex flex-1 items-start justify-between gap-2.5 sm:items-center sm:justify-end">
                  <span
                    className={`text-xs font-semibold text-[#0B2C4D] sm:text-right ${
                      isMonospace
                        ? 'font-mono tabular-nums sm:whitespace-nowrap'
                        : 'sm:text-[13px]'
                    }`}
                  >
                    {record.value}
                  </span>

                  {record.copyable && (
                    <button
                      type="button"
                      onClick={() => handleCopy(record.label, record.value)}
                      aria-label={`Copy ${record.label}`}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-600 transition-colors hover:border-[#155799] hover:text-[#0B2C4D]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>

        <div className="flex items-center gap-3 border-t border-slate-200 bg-[#F3F6FA]/50 px-5 py-3">
          <img
            src={`${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-11-23_103450_adf18c6a.png`}
            alt="DQH Monogram"
            className="h-7 w-auto shrink-0 object-contain"
            referrerPolicy="no-referrer"
          />
          <p className="text-xs text-slate-500">
            <strong className="font-semibold text-[#0B2C4D]">PT DomestiQ Hub Indonesia</strong> ·
            Official Procurement Partner
          </p>
        </div>
      </div>

      {/* Side-by-Side Quick Contact Cards */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-3.5 transition-colors hover:border-[#155799]/50 hover:bg-[#F3F6FA]/60"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B2C4D]/8 text-[#155799] group-hover:bg-[#0B2C4D] group-hover:text-[#E5B23A]">
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-500">WhatsApp Business</p>
            <p className="whitespace-nowrap font-mono text-xs font-bold text-[#0B2C4D] tabular-nums sm:text-[13px]">
              {WHATSAPP_DISPLAY}
            </p>
          </div>
        </a>

        <a
          href={`mailto:${CORPORATE_EMAIL}`}
          className="group flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-3.5 transition-colors hover:border-[#155799]/50 hover:bg-[#F3F6FA]/60"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B2C4D]/8 text-[#155799] group-hover:bg-[#0B2C4D] group-hover:text-[#E5B23A]">
            <Mail className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-500">Official Email</p>
            <p className="break-all text-xs font-bold text-[#0B2C4D] sm:whitespace-nowrap sm:text-[13px]">
              {CORPORATE_EMAIL}
            </p>
          </div>
        </a>
      </div>
      </ScrollReveal>
    </div>
  );
}
