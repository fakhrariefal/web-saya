import { useState } from 'react';
import heroWarehouseImg from '../assets/images/hero_procurement_hub_1796686348995.jpg';
import { WORKFLOW_STAGES } from '../data/companyData';
import { getStaggerDelayMs } from '../utils/scrollEffects';
import ParallaxBackdrop from './ParallaxBackdrop';
import ScrollReveal from './ScrollReveal';

export default function WorkflowSection() {
  const [activeStep, setActiveStep] = useState<string>(WORKFLOW_STAGES[0].step);

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#061A2E] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Cross-Device GPU Parallax Backdrop + Deep Navy Scrim for Contrast */}
      <ParallaxBackdrop
        imageUrl={heroWarehouseImg}
        speed={0.14}
        maxOffset={68}
        anchor="center"
        className="opacity-30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#061A2E]/90 via-[#061A2E]/86 to-[#061A2E]/94"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        <ScrollReveal delayMs={0}>
          <div className="flex flex-col justify-between gap-4 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-[#E5B23A]">
                How It Works
              </p>
              <h2
                className="mt-2 font-display text-2xl font-bold tracking-[0.005em] text-white sm:text-3xl lg:text-[34px]"
                style={{ textWrap: 'balance' }}
              >
                Four Clear Steps from Request to BAST Handover
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              A structured workflow so your purchasing, site operations, and finance teams have
              clarity at every stage.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STAGES.map((stage, idx) => {
            const isSelected = stage.step === activeStep;
            return (
              <ScrollReveal
                key={stage.step}
                delayMs={getStaggerDelayMs(idx, 140, 420)}
                className="h-full"
              >
                <button
                  type="button"
                  onClick={() => setActiveStep(stage.step)}
                  className={`flex h-full w-full cursor-pointer flex-col justify-between rounded-xl border p-6 text-left backdrop-blur-[2px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B23A] ${
                    isSelected
                      ? 'border-[#E5B23A]/85 bg-[#0B2C4D]/90'
                      : 'border-white/15 bg-[#0B2C4D]/65 hover:border-white/35 hover:bg-[#0B2C4D]/85'
                  }`}
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#E5B23A] tabular-nums">
                      Step {Number(stage.step)}
                    </span>

                    <h3 className="mt-2.5 font-display text-base font-bold tracking-[0.01em] text-white sm:text-lg">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {stage.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-3.5">
                    <p className="font-mono text-xs font-medium text-[#E5B23A]">
                      {stage.deliverable}
                    </p>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
