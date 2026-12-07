import { ArrowRight, BookOpen, CheckCircle2, FileText, HardHat, Laptop, Leaf, PackageCheck } from 'lucide-react';
import { ECATALOG_URL } from '../utils/rfq';

interface HeroSectionProps {
  onConsultClick: () => void;
}

const HERO_CATEGORIES = [
  {
    code: '01',
    title: 'IT Equipment & Office Infrastructure',
    subtitle: 'Enterprise laptops, servers, networking, printers & office gear',
    icon: 'it' as const,
  },
  {
    code: '02',
    title: 'Industrial Supplies & MRO',
    subtitle: 'Safety PPE gear, maintenance tools, spare parts & plant utilities',
    icon: 'mro' as const,
  },
  {
    code: '03',
    title: 'Project Materials & Recurring Operations',
    subtitle: 'Electrical components, facility materials & scheduled consumables',
    icon: 'project' as const,
  },
  {
    code: '04',
    title: 'Spices & Industrial Raw Materials',
    subtitle: 'Dried spices & spice powders supplied for factory raw materials',
    icon: 'spices' as const,
  },
];

export default function HeroSection({ onConsultClick }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-white to-[#F3F6FA]"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-12 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Positioning & Primary Actions */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-3">
              <span className="hidden h-[2px] w-8 bg-[#E5B23A] sm:inline-block" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-tight text-[#155799] sm:text-sm">
                PT DomestiQ Hub Indonesia · One Stop Procurement Partner
              </span>
            </div>

            <h1
              className="font-display font-extrabold tracking-tight text-[#0B2C4D]"
              style={{
                fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              Multi-Category Procurement. One Partner.
            </h1>

            <p className="mt-5 font-display text-lg font-semibold text-[#155799] sm:text-xl">
              Integrated procurement solutions for corporate operational and production needs.
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
              Simplify procurement across corporate IT infrastructure, industrial &amp; MRO
              supplies, project materials, as well as dried spices and spice powders for factory raw
              materials through a single official partner. Streamlined coordination and dependable
              delivery schedules.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onConsultClick}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg bg-[#E5B23A] px-6 py-3 font-display text-sm font-bold text-[#0B2C4D] transition-colors duration-150 hover:bg-[#d8a42b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C4D]"
              >
                <span>Request a Quotation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={ECATALOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#0B2C4D]/25 bg-white px-6 py-3 font-display text-sm font-semibold text-[#0B2C4D] transition-colors duration-150 hover:border-[#0B2C4D] hover:bg-[#F3F6FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155799]"
              >
                <BookOpen className="h-4 w-4 text-[#155799]" aria-hidden="true" />
                <span>Open B2B E-Catalog</span>
              </a>
            </div>
          </div>

          {/* Right Column: Structured Multi-Category Overview Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between bg-[#0B2C4D] px-6 py-4 text-white">
                <div>
                  <p className="font-display text-sm font-bold tracking-[0.01em]">
                    Core Procurement Scope
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Routine operations &amp; B2B project supply
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold whitespace-nowrap shrink-0 text-[#E5B23A] tabular-nums">
                  4 Categories
                </span>
              </div>

              <div className="divide-y divide-slate-200">
                {HERO_CATEGORIES.map((item) => (
                  <a
                    key={item.code}
                    href="#categories"
                    className="group flex items-start gap-3.5 px-6 py-3.5 transition-colors hover:bg-[#F3F6FA]/70"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B2C4D]/6 text-[#155799] transition-colors group-hover:bg-[#0B2C4D] group-hover:text-[#E5B23A]">
                      {item.icon === 'it' && <Laptop className="h-4 w-4" aria-hidden="true" />}
                      {item.icon === 'mro' && <HardHat className="h-4 w-4" aria-hidden="true" />}
                      {item.icon === 'project' && (
                        <PackageCheck className="h-4 w-4" aria-hidden="true" />
                      )}
                      {item.icon === 'spices' && <Leaf className="h-4 w-4" aria-hidden="true" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display text-sm font-bold text-[#0B2C4D]">
                          {item.title}
                        </p>
                        <span className="font-mono text-[11px] font-medium text-slate-400 tabular-nums">
                          {item.code}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {item.subtitle}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-[#F3F6FA] px-6 py-3.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#0B2C4D]">
                  <FileText className="h-4 w-4 shrink-0 text-[#155799]" aria-hidden="true" />
                  <span>Export custom PDF brochures via E-Catalog</span>
                </div>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E5B23A]" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Proof Strip */}
        <div className="mt-12 grid w-full grid-cols-1 gap-5 border-t border-slate-200 pt-7 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-slate-200">
          <div className="sm:pr-6">
            <p className="font-mono text-lg font-semibold whitespace-nowrap text-[#0B2C4D] tabular-nums sm:text-xl">
              4 Core Categories
            </p>
            <p className="mt-1 text-sm leading-snug text-slate-600">
              IT Infrastructure, MRO, Projects &amp; Industrial Spices
            </p>
          </div>
          <div className="sm:px-6">
            <p className="font-mono text-lg font-semibold whitespace-nowrap text-[#0B2C4D] tabular-nums sm:text-xl">
              1 Official Partner
            </p>
            <p className="mt-1 text-sm leading-snug text-slate-600">
              Centralized coordination from quotation to handover
            </p>
          </div>
          <div className="sm:pl-6">
            <p className="font-mono text-lg font-semibold whitespace-nowrap text-[#0B2C4D] tabular-nums sm:text-xl">
              B2B E-Catalog
            </p>
            <p className="mt-1 text-sm leading-snug text-slate-600">
              Browse products &amp; export custom PDF brochures automatically
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
