import { CalendarCheck2, ClipboardCheck } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function AboutSection() {
  return (
    <section id="about" className="border-b border-slate-200/80 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Narrative + Tabular Metrics Strip */}
          <ScrollReveal className="lg:col-span-6" delayMs={0}>
            <p className="text-sm font-semibold text-[#155799]">
              About PT DomestiQ Hub Indonesia
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B2C4D] sm:text-3xl lg:text-[34px]"
              style={{ textWrap: 'balance' }}
            >
              One Procurement Partner to Keep Operations Running Smoothly
            </h2>

            <p className="mt-4 text-[15px] leading-relaxed text-slate-600 sm:text-base">
              Procurement teams lose valuable cycles coordinating fragmented suppliers—IT hardware
              from one vendor, K3 safety gear from another, and project or spice raw materials from
              separate traders.{' '}
              <strong className="font-semibold text-[#0B2C4D]">PT DomestiQ Hub Indonesia</strong>{' '}
              consolidates multi-category sourcing through one official coordination channel,
              verified legal standing, and an interactive B2B E-Catalog built for internal review.
            </p>

            <div className="mt-8 grid grid-cols-3 divide-x divide-slate-200 border-t border-slate-200 pt-6">
              <div className="pr-4">
                <p className="font-mono text-2xl font-bold text-[#0B2C4D] tabular-nums">4</p>
                <p className="mt-1 text-xs leading-snug text-slate-500">Core Supply Categories</p>
              </div>
              <div className="px-4">
                <p className="font-mono text-2xl font-bold text-[#0B2C4D] tabular-nums">1</p>
                <p className="mt-1 text-xs leading-snug text-slate-500">Official Vendor Channel</p>
              </div>
              <div className="pl-4">
                <p className="font-mono text-2xl font-bold text-[#0B2C4D] tabular-nums">BAST</p>
                <p className="mt-1 text-xs leading-snug text-slate-500">Complete Handover Docs</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Two Equal Readiness Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
            <ScrollReveal delayMs={130} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2C4D]/8 text-[#155799]">
                    <CalendarCheck2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold text-[#0B2C4D]">
                    Routine Supply Focus
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Supports recurring operational consumables and factory spice raw materials on
                    predictable delivery schedules so business units stay properly stocked.
                  </p>
                </div>
              </article>
            </ScrollReveal>

            <ScrollReveal delayMs={260} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2C4D]/8 text-[#155799]">
                    <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold text-[#0B2C4D]">
                    Project Readiness
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Prepares multi-category items matching exact technical specifications with
                    complete delivery notes, BAST handover certificates, and formal invoicing.
                  </p>
                </div>
              </article>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
