export default function AboutSection() {
  return (
    <section id="about" className="border-b border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#155799]">
              About PT DomestiQ Hub Indonesia
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B2C4D] sm:text-3xl lg:text-[34px]"
              style={{ textWrap: 'balance' }}
            >
              One Procurement Partner to Keep Your Operations Running Smoothly
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <p className="text-base leading-relaxed text-slate-600 sm:text-[17px]">
              Across mid-to-large enterprises, procurement teams often lose valuable time managing
              fragmented suppliers for each type of requirement. Office IT hardware comes from one
              vendor, safety gear from another, while facility materials or industrial spice raw
              materials have to be sourced separately every purchasing cycle.
            </p>
            <p className="text-base leading-relaxed text-slate-600 sm:text-[17px]">
              <strong className="font-semibold text-[#0B2C4D]">PT DomestiQ Hub Indonesia</strong>{' '}
              serves as <em>One Partner</em> for <em>multi-category procurement</em>. We help
              purchasing and operational teams simplify cross-category supply through one clear
              coordination channel, verified legal standing, and a practical product E-Catalog built
              for internal review.
            </p>

            <div className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-sm font-bold text-[#0B2C4D]">
                  Routine Supply Focus
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Supports recurring operational items and raw materials on predictable delivery
                  schedules so business units stay properly stocked.
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-[#0B2C4D]">
                  Project Procurement Readiness
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Prepares multi-category items matching exact project specifications with complete
                  handover documentation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
