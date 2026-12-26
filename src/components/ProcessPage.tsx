import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PROCESS_PHASES } from '../data/site';
import { BlueprintPlate } from './BlueprintPlate';
import { SafeImage } from './SafeImage';
import type { AppRoute } from './Header';

interface ProcessPageProps {
  onNavigate: (route: AppRoute) => void;
  onOpenInquiry: (preselectedService?: string) => void;
}

export function ProcessPage({ onNavigate, onOpenInquiry }: ProcessPageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentPhase = PROCESS_PHASES[activeIndex];
  const progressPercent = ((activeIndex + 1) / PROCESS_PHASES.length) * 100;

  return (
    <div className="bg-[#fafbfc]">
      {/* Page Editorial Header */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-8 border-b border-[#d6dfe8]">
        <div className="max-w-3xl space-y-3">
          <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#005ca9]">
            Methodology · Six Phases
          </p>
          <h1 className="font-serif text-[clamp(2.25rem,4.2vw,3.65rem)] font-normal leading-[1.06] text-[#06325b]">
            From bare ground in Nepal to enduring built form.
          </h1>
          <p className="text-[15px] sm:text-[15.5px] leading-[1.65] text-[#4a5a6b] max-w-2xl">
            Every architectural and structural commission follows a transparent six-phase sequence—giving
            homeowners, institutions, and contractors clear milestones, verified seismic calculations,
            and predictable budgets at each step.
          </p>
        </div>

        {/* Interactive Horizontal Six-Phase Timeline Rail */}
        <div className="mt-8 pt-6 border-t border-[#d6dfe8]">
          <div className="relative mb-5 h-[2px] w-full bg-[#d6dfe8]" aria-hidden="true">
            <div
              className="h-full bg-[#005ca9] transition-transform duration-300 origin-left"
              style={{ transform: `scaleX(${progressPercent / 100})` }}
            />
          </div>

          <div
            role="tablist"
            aria-label="Six-phase engineering timeline"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {PROCESS_PHASES.map((phase, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={phase.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left py-2 px-3 transition-colors cursor-pointer border-b-2 ${
                    isActive
                      ? 'border-[#06325b] bg-[#eaf2fa]/70 text-[#06325b]'
                      : 'border-transparent hover:bg-[#f2f5f9] text-[#4a5a6b] hover:text-[#06325b]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11.5px] tabular-nums">
                    <span className={isActive ? 'text-[#005ca9] font-medium' : 'text-[#4a5a6b]'}>
                      {phase.number}
                    </span>
                    <span className="text-[11px] text-[#4a5a6b] whitespace-nowrap">
                      {phase.duration}
                    </span>
                  </div>
                  <p className="mt-1 font-serif text-[18px] leading-snug line-clamp-2">
                    {phase.stageLabel}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Phase Detail Stage */}
      <section
        role="tabpanel"
        aria-label={`Phase ${currentPhase.number}: ${currentPhase.title}`}
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 border-b border-[#d6dfe8]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#4a5a6b]">
                <span className="font-mono text-[#005ca9] font-medium tabular-nums">
                  Phase {currentPhase.number} of 06
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentPhase.duration}</span>
                <span aria-hidden="true">·</span>
                <span>{currentPhase.codeRef}</span>
              </div>

              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-normal leading-[1.1] text-[#06325b]">
                {currentPhase.title}
              </h2>

              <p className="text-[16px] leading-[1.7] text-[#131b24] font-medium max-w-[60ch]">
                {currentPhase.summary}
              </p>

              <p className="text-[15px] leading-[1.75] text-[#4a5a6b] max-w-[62ch]">
                {currentPhase.description}
              </p>
            </div>

            <div className="space-y-6">
              <div className="pt-6 border-t border-[#d6dfe8]">
                <h3 className="font-sans text-[12px] font-medium tracking-[0.06em] uppercase text-[#005ca9] mb-4">
                  Issued Deliverables
                </h3>
                <ul className="space-y-2.5">
                  {currentPhase.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14.5px] text-[#2a3745] leading-snug"
                    >
                      <Check
                        className="w-4 h-4 text-[#005ca9] mt-0.5 shrink-0"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenInquiry(currentPhase.title)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-medium text-white bg-[#06325b] hover:bg-[#005ca9] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Discuss This Phase</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % PROCESS_PHASES.length)}
                  className="text-[13.5px] font-medium text-[#06325b] hover:text-[#005ca9] border-b border-[#06325b]/35 hover:border-[#005ca9] pb-1 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {activeIndex < PROCESS_PHASES.length - 1
                    ? `Next: Phase ${PROCESS_PHASES[activeIndex + 1].number}`
                    : 'Return to Phase 01'}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[420px] overflow-hidden bg-[#f2f5f9]">
              {currentPhase.useBlueprint ? (
                <BlueprintPlate variant={currentPhase.blueprintVariant ?? 'framing'} />
              ) : (
                currentPhase.image && (
                  <SafeImage
                    src={currentPhase.image}
                    alt={currentPhase.imageAlt}
                    className="w-full h-full object-cover"
                  />
                )
              )}
            </div>
            <p className="mt-3 font-serif italic text-[13.5px] text-[#4a5a6b]">
              {currentPhase.caption}
            </p>
          </div>
        </div>
      </section>

      {/* Complete Vertical Chronological Overview */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#005ca9]">
              Complete Sequence
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] font-normal text-[#06325b]">
              All six engineering phases at a glance
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'commissions' })}
            className="text-[13.5px] font-medium text-[#06325b] hover:text-[#005ca9] border-b border-[#06325b]/35 pb-1 cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            See Applied Case Studies
          </button>
        </div>

        <ol className="border-t border-[#d6dfe8]">
          {PROCESS_PHASES.map((phase, idx) => {
            const isActive = idx === activeIndex;
            return (
              <li key={phase.number} className="border-b border-[#d6dfe8]">
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full text-left py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline transition-colors cursor-pointer ${
                    isActive ? 'bg-[#eaf2fa]/50 px-3 -mx-3' : 'hover:bg-[#f2f5f9]/70 px-3 -mx-3'
                  }`}
                >
                  <span className="md:col-span-1 font-mono text-[13px] text-[#005ca9] tabular-nums">
                    {phase.number}.
                  </span>
                  <div className="md:col-span-4 space-y-1">
                    <p className="font-serif text-[24px] text-[#06325b] leading-snug">
                      {phase.title}
                    </p>
                    <p className="text-[12.5px] text-[#4a5a6b] tabular-nums">{phase.duration}</p>
                  </div>
                  <p className="md:col-span-5 text-[14.5px] leading-relaxed text-[#4a5a6b]">
                    {phase.summary}
                  </p>
                  <p className="md:col-span-2 md:text-right font-mono text-[11.5px] text-[#06325b]">
                    {isActive ? 'Viewing' : 'Inspect →'}
                  </p>
                </button>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
