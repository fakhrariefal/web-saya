import { useState } from 'react';
import { ArrowRight, BookOpen, HardHat, Laptop, Leaf, PackageCheck, ShieldCheck } from 'lucide-react';
import heroWarehouseImg from '../assets/images/hero_procurement_hub_1796686348995.jpg';
import { ECATALOG_URL } from '../utils/rfq';

interface HeroSectionProps {
  onConsultClick: () => void;
}

const HERO_BAR_CATEGORIES = [
  {
    title: 'IT & Office Infrastructure',
    subtitle: 'Laptops, servers, networking & printers',
    icon: 'it' as const,
  },
  {
    title: 'Industrial Supplies & MRO',
    subtitle: 'PPE safety gear, tools & spare parts',
    icon: 'mro' as const,
  },
  {
    title: 'Project & Recurring Ops',
    subtitle: 'Electrical, facility & consumables',
    icon: 'project' as const,
  },
  {
    title: 'Spices & Raw Materials',
    subtitle: 'Sorted dried spices & factory powders',
    icon: 'spices' as const,
  },
];

export default function HeroSection({ onConsultClick }: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="top" className="relative bg-white pb-8 sm:pb-12">
      {/* Full-Bleed Dark Warehouse Photographic Hero with Fixed Background on Desktop */}
      <div className="relative overflow-hidden bg-[#061A2E] text-white">
        {!heroImgFailed && (
          <>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-center bg-scroll lg:bg-fixed"
              style={{ backgroundImage: `url(${heroWarehouseImg})` }}
            />
            <img
              src={heroWarehouseImg}
              alt="PT DomestiQ Hub Indonesia logistics and multi-category procurement distribution hub"
              className="sr-only"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
            />
          </>
        )}

        {/* Measured Contrast Scrim keeping DQH Navy Palette & WCAG AA Legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#061A2E]/94 via-[#0B2C4D]/84 to-[#061A2E]/68"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1200px] px-6 pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-2.5 text-xs font-semibold tracking-tight text-slate-200 sm:text-sm">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#E5B23A]" aria-hidden="true" />
              <span>Verified Indonesian Corporate Entity · Bekasi, West Java</span>
            </div>

            <h1
              className="font-display font-extrabold tracking-tight text-white"
              style={{
                fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)',
                lineHeight: 1.07,
                textWrap: 'balance',
              }}
            >
              Multi-Category Procurement. One Partner.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-[17px]">
              Integrated procurement solutions for corporate operational and production needs.
              Streamline corporate IT infrastructure, industrial MRO &amp; safety supplies, project
              materials, and factory spice raw materials through one official partner with predictable
              delivery schedules.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onConsultClick}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg bg-[#E5B23A] px-6 py-3 font-display text-sm font-bold text-[#0B2C4D] transition-colors duration-150 hover:bg-[#d8a42b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Request a Quotation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={ECATALOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-white/30 bg-white/95 px-6 py-3 font-display text-sm font-semibold text-[#0B2C4D] transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B23A]"
              >
                <BookOpen className="h-4 w-4 text-[#155799]" aria-hidden="true" />
                <span>Open B2B E-Catalog</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping 4-Category Quick Strip */}
      <div className="relative z-10 mx-auto -mt-10 max-w-[1200px] px-6 sm:-mt-12">
        <div className="grid grid-cols-1 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {HERO_BAR_CATEGORIES.map((item, idx) => (
            <a
              key={item.title}
              href="#categories"
              className={`group flex items-start gap-3.5 px-5 py-4 transition-colors hover:bg-[#F3F6FA] sm:px-6 sm:py-5 ${
                idx < 2 ? 'sm:border-b sm:border-slate-200 lg:border-b-0' : ''
              } ${idx % 2 === 1 ? 'sm:border-l sm:border-slate-200 lg:border-l-0' : ''}`}
            >
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#0B2C4D]/8 text-[#155799] transition-colors group-hover:bg-[#0B2C4D] group-hover:text-[#E5B23A]">
                {item.icon === 'it' && <Laptop className="h-4 w-4" aria-hidden="true" />}
                {item.icon === 'mro' && <HardHat className="h-4 w-4" aria-hidden="true" />}
                {item.icon === 'project' && <PackageCheck className="h-4 w-4" aria-hidden="true" />}
                {item.icon === 'spices' && <Leaf className="h-4 w-4" aria-hidden="true" />}
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-[#0B2C4D]">{item.title}</p>
                <p className="mt-0.5 text-xs leading-snug text-slate-600">{item.subtitle}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
