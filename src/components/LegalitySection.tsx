import { useState } from 'react';
import { Check, Copy, ShieldCheck } from 'lucide-react';
import { LEGALITY_RECORDS } from '../data/companyData';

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
    <section id="legality" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Trust Narrative */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#155799]">
              Legal Standing &amp; B2B Trust
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B2C4D] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Verified Legal Entity for Smooth Vendor Onboarding
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              In corporate procurement, clear vendor identity and legal compliance are essential
              before partnerships begin. PT DomestiQ Hub Indonesia operates as a formally registered
              Indonesian legal entity with transparent corporate and tax records open for
              verification.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              All corporate registration details on the right are presented openly to simplify vendor
              onboarding, Purchase Order (PO) issuance, and invoicing compliance for domestic and
              international buyers.
            </p>

            <div className="mt-8 flex items-center gap-4 border-t border-slate-200 pt-6">
              <img
                src={`${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-11-23_103450_adf18c6a.png`}
                alt="DQH Monogram"
                className="h-11 w-auto shrink-0 object-contain"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-display text-sm font-bold text-[#0B2C4D]">
                  PT DomestiQ Hub Indonesia
                </p>
                <p className="text-xs text-slate-500">
                  Multi-Category Procurement Partner · Bekasi, West Java, Indonesia
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Official Legality Table */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#F3F6FA] px-6 py-4">
                <div>
                  <h3 className="font-display text-base font-bold text-[#0B2C4D]">
                    Official Corporate Legality Records
                  </h3>
                  <p className="text-xs text-slate-500">
                    Administrative details for B2B vendor verification
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0B2C4D]">
                  <ShieldCheck className="h-4 w-4 text-[#E5B23A]" aria-hidden="true" />
                  <span>Registered Legal Entity</span>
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
                      className="flex flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center sm:gap-6"
                    >
                      <dt className="shrink-0 text-xs font-semibold text-slate-500 sm:w-56">
                        {record.label}
                      </dt>
                      <dd className="flex flex-1 items-start justify-between gap-3 sm:items-center">
                        <span
                          className={`text-sm font-medium text-[#0B2C4D] ${
                            isMonospace ? 'font-mono font-semibold tabular-nums' : ''
                          }`}
                        >
                          {record.value}
                        </span>

                        {record.copyable && (
                          <button
                            type="button"
                            onClick={() => handleCopy(record.label, record.value)}
                            aria-label={`Copy ${record.label}`}
                            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-[#155799] hover:text-[#0B2C4D]"
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
