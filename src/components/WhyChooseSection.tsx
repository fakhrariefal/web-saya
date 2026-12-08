import { BookOpen, Handshake, MessageSquare, Repeat, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_REASONS, type WhyChooseReason } from '../data/companyData';
import { getStaggerDelayMs } from '../utils/scrollEffects';
import ScrollReveal from './ScrollReveal';

function renderReasonIcon(iconName: WhyChooseReason['iconName']) {
  const props = {
    className: 'h-6 w-6 text-[#E5B23A]',
    strokeWidth: 1.75,
    'aria-hidden': true as const,
  };

  switch (iconName) {
    case 'handshake':
      return <Handshake {...props} />;
    case 'message':
      return <MessageSquare {...props} />;
    case 'bookopen':
      return <BookOpen {...props} />;
    case 'repeat':
      return <Repeat {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
  }
}

export default function WhyChooseSection() {
  return (
    <section
      id="advantages"
      className="border-t border-slate-200/80 bg-[#F3F6FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <ScrollReveal delayMs={0}>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#155799]">
                Partnership Advantages
              </p>
              <h2
                className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B2C4D] sm:text-3xl lg:text-[34px]"
                style={{ textWrap: 'balance' }}
              >
                Why Companies Work with PT DomestiQ Hub Indonesia
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              Five practical reasons corporate procurement teams consolidate routine supply, factory
              raw materials, and project sourcing through one partner.
            </p>
          </div>
        </ScrollReveal>

        {/* Asymmetric 5-Card Grid (2 top wide + 3 bottom) */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {WHY_CHOOSE_REASONS.map((reason, idx) => (
            <ScrollReveal
              key={reason.id}
              delayMs={getStaggerDelayMs(idx, 120, 480)}
              className={`h-full ${reason.spanClass}`}
            >
              <article
                className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 transition-colors duration-150 hover:border-[#155799]/40 sm:p-8"
              >
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B2C4D]">
                    {renderReasonIcon(reason.iconName)}
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                    {reason.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-bold tracking-tight text-[#0B2C4D] sm:text-xl">
                  {reason.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                  {reason.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-xs font-medium text-[#155799]">{reason.benefitNote}</p>
              </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
