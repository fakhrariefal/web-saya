import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  HardHat,
  Laptop,
  Leaf,
  PackageCheck,
} from 'lucide-react';
import { ECATALOG_STEPS } from '../data/companyData';
import { ECATALOG_URL } from '../utils/rfq';
import ScrollReveal from './ScrollReveal';

function renderHighlightIcon(kind: 'it' | 'mro' | 'project' | 'spices' | 'check') {
  const props = { className: 'h-4 w-4 shrink-0 text-[#155799]', 'aria-hidden': true as const };
  switch (kind) {
    case 'it':
      return <Laptop {...props} />;
    case 'mro':
      return <HardHat {...props} />;
    case 'project':
      return <PackageCheck {...props} />;
    case 'spices':
      return <Leaf {...props} />;
    case 'check':
      return <CheckCircle2 {...props} />;
  }
}

export default function CatalogSection() {
  const [activeStepId, setActiveStepId] = useState<'browse' | 'select' | 'export'>('browse');

  const activeStep =
    ECATALOG_STEPS.find((step) => step.id === activeStepId) ?? ECATALOG_STEPS[0];

  return (
    <section id="e-catalog" className="border-t border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Side: Concise Value Proposition & CTAs */}
          <ScrollReveal className="lg:col-span-5" delayMs={0}>
            <p className="text-sm font-semibold text-[#155799]">
              Product Selection Support Tool
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B2C4D] sm:text-3xl lg:text-[34px]"
              style={{ textWrap: 'balance' }}
            >
              Interactive B2B E-Catalog to Prepare RFQs Faster
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600 sm:text-base">
              Eliminate back-and-forth requests for static price sheets. Browse categories,
              shortlist exact items across all four supply lines, and export a custom PDF brochure
              for internal budget approval.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={ECATALOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#E5B23A] px-5 py-2.5 font-display text-sm font-bold text-[#0B2C4D] transition-colors duration-150 hover:bg-[#d8a42b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C4D]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Open Interactive E-Catalog</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-display text-sm font-semibold text-[#0B2C4D] transition-colors hover:border-[#0B2C4D] hover:bg-[#F3F6FA]"
              >
                Send Item List
              </a>
            </div>
          </ScrollReveal>

          {/* Right Side: Interactive Step Guide Card with 2x2 Grid */}
          <ScrollReveal className="lg:col-span-7" delayMs={120}>
            <div className="rounded-xl border border-slate-200 bg-[#F3F6FA]/60 p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-base font-bold text-[#0B2C4D]">
                    How to Use the B2B E-Catalog
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Preview the 3-step self-service workflow
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="E-Catalog Usage Steps"
                  className="inline-flex items-center gap-1 self-start rounded-lg border border-slate-200 bg-white p-1 sm:self-auto"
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
                        className={`min-h-[34px] cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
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

              <div className="mt-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#155799]">
                  <span className="font-mono">{activeStep.stepNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStep.title}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {activeStep.description}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeStep.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#0B2C4D]"
                    >
                      {renderHighlightIcon(item.kind)}
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-xs text-slate-500">
                  <strong className="font-semibold text-[#0B2C4D]">Practical value:</strong>{' '}
                  {activeStep.practicalOutcome}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
