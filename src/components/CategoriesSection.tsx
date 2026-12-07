import { ArrowUpRight, Check, HardHat, Laptop, Leaf, PackageCheck } from 'lucide-react';
import { PROCUREMENT_CATEGORIES, type ProcurementCategoryItem } from '../data/companyData';
import type { ProcurementCategoryOption } from '../utils/rfq';

interface CategoriesSectionProps {
  onSelectCategoryForRfq: (category: ProcurementCategoryOption) => void;
}

function renderCategoryIcon(id: ProcurementCategoryItem['id']) {
  const props = {
    className: 'h-6 w-6 text-[#E5B23A]',
    strokeWidth: 1.75,
    'aria-hidden': true as const,
  };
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
  return (
    <section id="categories" className="bg-[#F3F6FA] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#155799]">
              Procurement Scope &amp; Categories
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B2C4D] sm:text-3xl lg:text-[34px]"
              style={{ textWrap: 'balance' }}
            >
              Four Core Categories Built for Corporate Operations &amp; Production
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-600">
            Every supply category is structured so companies receive goods and raw materials to exact
            work specifications, on time, and backed by orderly documentation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {PROCUREMENT_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 transition-colors duration-150 hover:border-[#155799]/40"
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B2C4D]">
                    {renderCategoryIcon(category.id)}
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#155799] tabular-nums">
                    Category {category.code}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-[#0B2C4D]">
                  {category.title}
                </h3>

                <p className="mt-2 text-sm font-semibold leading-snug text-[#155799]">
                  {category.benefitHeadline}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {category.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                  {category.itemsCovered.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#0B2C4D]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B23A]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-slate-100 pt-5">
                <p className="text-xs leading-relaxed text-slate-500">
                  {category.clientOutcome}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectCategoryForRfq(category.rfqCategory)}
                  className="mt-4 inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0B2C4D] px-4 py-2.5 font-display text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#155799] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C4D]"
                >
                  <span>Request Quote for This Category</span>
                  <ArrowUpRight className="h-4 w-4 text-[#E5B23A]" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
