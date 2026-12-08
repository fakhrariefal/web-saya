import { useState } from 'react';
import { ArrowRight, CheckCircle2, HardHat, Laptop, Leaf, PackageCheck } from 'lucide-react';
import { PROCUREMENT_CATEGORIES, type ProcurementCategoryItem } from '../data/companyData';
import type { ProcurementCategoryOption } from '../utils/rfq';
import { getStaggerDelayMs } from '../utils/scrollEffects';
import ScrollReveal from './ScrollReveal';

interface CategoriesSectionProps {
  onSelectCategoryForRfq: (category: ProcurementCategoryOption) => void;
}

function renderFallbackIcon(id: ProcurementCategoryItem['id']) {
  const props = { className: 'h-10 w-10 text-[#E5B23A]', 'aria-hidden': true as const };
  switch (id) {
    case 'it-office':
      return <Laptop {...props} />;
    case 'industrial-mro':
      return <HardHat {...props} />;
    case 'project-recurring':
      return <PackageCheck {...props} />;
    case 'spices-raw':
      return <Leaf {...props} />;
  }
}

export default function CategoriesSection({ onSelectCategoryForRfq }: CategoriesSectionProps) {
  const [cardViewById, setCardViewById] = useState<Record<string, 'scope' | 'benefit'>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const getActiveView = (id: string) => cardViewById[id] ?? 'scope';

  return (
    <section id="categories" className="bg-[#F3F6FA] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <ScrollReveal delayMs={0}>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#155799]">
                Procurement Scope &amp; Categories
              </p>
              <h2
                className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B2C4D] sm:text-3xl lg:text-[34px]"
                style={{ textWrap: 'balance' }}
              >
                Four Core Categories Built for Operations &amp; Production
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              Every supply category is structured so teams receive goods and factory raw materials to
              exact specifications, on time, and backed by orderly documentation.
            </p>
          </div>
        </ScrollReveal>

        {/* 2x2 Photo-Backed Category Grid */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {PROCUREMENT_CATEGORIES.map((category, idx) => {
            const activeView = getActiveView(category.id);
            const imgFailed = Boolean(failedImages[category.id]);

            return (
              <ScrollReveal
                key={category.id}
                delayMs={getStaggerDelayMs(idx, 140, 420)}
                className="h-full"
              >
                <article
                  className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-150 hover:border-[#155799]/40"
                >
                <div>
                  {/* 16:9 Product Photography Header with Zero-Broken-Image Fallback */}
                  <div className="relative h-52 w-full overflow-hidden bg-[#0B2C4D] sm:h-56">
                    {!imgFailed ? (
                      <img
                        src={category.imageUrl}
                        alt={category.imageAlt}
                        className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [category.id]: true }))
                        }
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#061A2E] to-[#0B2C4D] px-6 text-center">
                        {renderFallbackIcon(category.id)}
                        <span className="font-display text-sm font-semibold text-white">
                          {category.title}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-bold tracking-tight text-[#0B2C4D] sm:text-xl">
                        {category.title}
                      </h3>
                      <span className="shrink-0 pt-1 font-mono text-xs font-semibold text-[#155799] tabular-nums">
                        {category.code}
                      </span>
                    </div>

                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {category.benefitHeadline}
                    </p>

                    {/* Functional Segmented Switch: Scope & Items vs Client Benefit */}
                    <div
                      role="tablist"
                      aria-label={`${category.title} details`}
                      className="mt-4 inline-flex items-center gap-1 rounded-lg bg-[#F3F6FA] p-1"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeView === 'scope'}
                        onClick={() =>
                          setCardViewById((prev) => ({ ...prev, [category.id]: 'scope' }))
                        }
                        className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                          activeView === 'scope'
                            ? 'bg-white text-[#0B2C4D] shadow-xs'
                            : 'text-slate-600 hover:text-[#0B2C4D]'
                        }`}
                      >
                        Scope &amp; Items
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeView === 'benefit'}
                        onClick={() =>
                          setCardViewById((prev) => ({ ...prev, [category.id]: 'benefit' }))
                        }
                        className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                          activeView === 'benefit'
                            ? 'bg-white text-[#0B2C4D] shadow-xs'
                            : 'text-slate-600 hover:text-[#0B2C4D]'
                        }`}
                      >
                        Client Benefit
                      </button>
                    </div>

                    {activeView === 'scope' ? (
                      <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
                        {category.itemsCovered.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#0B2C4D] sm:text-[13px]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#155799]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="mt-4 rounded-lg border border-slate-200/80 bg-[#F3F6FA]/70 p-4">
                        <p className="text-sm leading-relaxed text-[#0B2C4D]">
                          {category.clientOutcome}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                          {category.description}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer Link Action */}
                <div className="border-t border-slate-100 px-6 py-4 sm:px-7">
                  <button
                    type="button"
                    onClick={() => onSelectCategoryForRfq(category.rfqCategory)}
                    className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap font-display text-sm font-bold text-[#155799] transition-colors hover:text-[#0B2C4D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#155799]"
                  >
                    <span>{category.shortActionLabel}</span>
                    <ArrowRight className="h-4 w-4 text-[#E5B23A]" aria-hidden="true" />
                  </button>
                </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
