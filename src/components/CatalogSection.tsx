import { useState } from 'react';
import { CheckCircle2, ExternalLink, FileDown, Layers, MousePointerClick } from 'lucide-react';
import { ECATALOG_STEPS } from '../data/companyData';
import { ECATALOG_URL } from '../utils/rfq';

export default function CatalogSection() {
  const [activeStepId, setActiveStepId] = useState<'browse' | 'select' | 'export'>('browse');

  const activeStep =
    ECATALOG_STEPS.find((step) => step.id === activeStepId) ?? ECATALOG_STEPS[0];

  return (
    <section id="e-catalog" className="border-t border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Side: Practical Value & Direct CTA */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#155799]">
              Product Selection Support Tool
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B2C4D] sm:text-3xl lg:text-[34px]"
              style={{ textWrap: 'balance' }}
            >
              Interactive B2B E-Catalog to Prepare Requirements Faster
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              So your purchasing and technical teams never waste time asking for product sheets one
              by one, we provide an Interactive B2B E-Catalog as a practical tool to shortlist items
              and prepare quotation requests efficiently.
            </p>

            <div className="mt-7 divide-y divide-slate-200 border-t border-b border-slate-200">
              <div className="flex items-start gap-3.5 py-4">
                <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#E5B23A]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0B2C4D]">
                    Browse Products by Category
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Explore office IT hardware, MRO &amp; safety supplies, project materials, and
                    industrial spice commodities in clearly organized categories.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <MousePointerClick
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#E5B23A]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0B2C4D]">
                    Select Items Matching Your Specifications
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Mark the exact products and specifications needed by your operating units before
                    submitting a formal quotation request.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <FileDown className="mt-0.5 h-5 w-5 shrink-0 text-[#E5B23A]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0B2C4D]">
                    Export Custom PDF Brochures Automatically
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Generate a custom PDF brochure containing your selected items to streamline
                    internal discussions, budget approvals, or RFQ attachments.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={ECATALOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg bg-[#E5B23A] px-6 py-3 font-display text-sm font-bold text-[#0B2C4D] transition-colors duration-150 hover:bg-[#d8a42b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C4D]"
              >
                <span>Open Interactive E-Catalog</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-5 py-3 font-display text-sm font-semibold text-[#0B2C4D] transition-colors hover:border-[#0B2C4D] hover:bg-[#F3F6FA]"
              >
                Send Item List to Our Team
              </a>
            </div>
          </div>

          {/* Right Side: Interactive Step Guide Card */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F3F6FA]">
              <div className="flex items-center justify-between border-b border-slate-200 bg-[#0B2C4D] px-6 py-4 text-white">
                <div>
                  <p className="font-display text-sm font-bold">
                    How to Use the B2B E-Catalog
                  </p>
                  <p className="text-xs text-slate-300">
                    Select a step below to preview the workflow
                  </p>
                </div>
                <span className="font-mono text-xs font-medium whitespace-nowrap shrink-0 text-[#E5B23A] tabular-nums">
                  3 Steps
                </span>
              </div>

              <div className="border-b border-slate-200 bg-white p-2">
                <div
                  role="tablist"
                  aria-label="E-Catalog Usage Steps"
                  className="grid grid-cols-3 gap-1.5"
                >
                  {ECATALOG_STEPS.map((step) => {
                    const isActive = step.id === activeStep.id;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveStepId(step.id)}
                        className={`min-h-[40px] cursor-pointer rounded-md px-2.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                          isActive
                            ? 'bg-[#0B2C4D] text-white'
                            : 'text-slate-600 hover:bg-[#F3F6FA] hover:text-[#0B2C4D]'
                        }`}
                      >
                        {step.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <p className="font-mono text-xs font-semibold text-[#155799]">
                  {activeStep.stepNumber}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0B2C4D] sm:text-xl">
                  {activeStep.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {activeStep.description}
                </p>

                <div className="mt-5 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
                  {activeStep.sampleItems.map((item) => (
                    <div key={item} className="flex items-center gap-3 px-4 py-3 text-sm text-[#0B2C4D]">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#155799]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 border-t border-slate-200 pt-4">
                  <p className="text-xs font-semibold text-[#0B2C4D]">
                    Practical value:{' '}
                    <span className="font-normal text-slate-600">
                      {activeStep.practicalOutcome}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
