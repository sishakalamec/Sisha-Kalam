import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { COMMISSIONS, type Commission } from '../data/commissions';
import { getAdjacentCommissions } from '../utils/commissions';
import { BlueprintPlate } from './BlueprintPlate';
import { SafeImage } from './SafeImage';
import type { AppRoute } from './Header';

interface CaseStudyPageProps {
  commission: Commission;
  onNavigate: (route: AppRoute) => void;
  onOpenInquiry: (preselectedService?: string) => void;
}

export function CaseStudyPage({
  commission,
  onNavigate,
  onOpenInquiry,
}: CaseStudyPageProps) {
  const { previous, next } = getAdjacentCommissions(COMMISSIONS, commission.slug);

  return (
    <article className="bg-[#fafbfc]">
      {/* Breadcrumb Back Bar */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 pb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#d6dfe8]">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'commissions' })}
          className="inline-flex items-center gap-2 text-[13px] font-medium text-[#06325b] hover:text-[#005ca9] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          <span>Back to Commissions Index</span>
        </button>

        <p className="font-mono text-[12px] text-[#4a5a6b] tabular-nums">
          Case Study {commission.code} / 0{COMMISSIONS.length}
        </p>
      </div>

      {/* Editorial Title Block */}
      <header className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="max-w-4xl space-y-5">
          <p className="text-[13px] text-[#4a5a6b]">
            <span className="font-mono text-[#005ca9] font-medium tabular-nums">
              {commission.code}
            </span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{commission.typology}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{commission.location}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span className="tabular-nums">{commission.year}</span>
          </p>

          <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[1.03] text-[#06325b]">
            {commission.title}
          </h1>

          <p className="font-serif italic text-[21px] sm:text-[25px] leading-[1.35] text-[#4a5a6b] max-w-2xl">
            {commission.subtitle}
          </p>
        </div>
      </header>

      {/* Full-Bleed Primary Plate */}
      <figure className="w-full bg-[#06325b]">
        <div className="max-w-[1600px] mx-auto aspect-[16/9] max-h-[72vh] w-full overflow-hidden">
          {commission.useBlueprintCover ? (
            <BlueprintPlate variant={commission.blueprintVariant ?? 'elevation'} />
          ) : (
            commission.coverImage && (
              <SafeImage
                src={commission.coverImage}
                alt={commission.coverAlt}
                className="w-full h-full object-cover"
              />
            )
          )}
        </div>
      </figure>

      {/* Asymmetric Monograph Narrative + Accession-Style Spec Ledger */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24 border-b border-[#d6dfe8]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrative Reading Column */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-4">
              <h2 className="font-sans text-[12px] font-medium tracking-[0.06em] uppercase text-[#005ca9]">
                Project Overview
              </h2>
              <p className="drop-cap text-[16px] sm:text-[17px] leading-[1.82] text-[#2a3745] max-w-[66ch]">
                {commission.overview}
              </p>
            </div>

            <div className="space-y-3 pt-8 border-t border-[#d6dfe8]">
              <h2 className="font-serif text-[28px] font-normal text-[#06325b]">
                Site &amp; Engineering Challenge
              </h2>
              <p className="text-[15.5px] leading-[1.78] text-[#2a3745] max-w-[66ch]">
                {commission.challenge}
              </p>
            </div>

            <div className="space-y-3 pt-8 border-t border-[#d6dfe8]">
              <h2 className="font-serif text-[28px] font-normal text-[#06325b]">
                Structural &amp; Architectural Approach
              </h2>
              <p className="text-[15.5px] leading-[1.78] text-[#2a3745] max-w-[66ch]">
                {commission.structuralApproach}
              </p>
            </div>

            {/* Pull Quote separated by top/bottom hairlines */}
            <blockquote className="py-8 border-y border-[#d6dfe8]">
              <p className="font-serif italic text-[24px] sm:text-[28px] leading-[1.35] text-[#06325b] max-w-2xl">
                “{commission.pullQuote}”
              </p>
              <footer className="mt-4 text-[12.5px] font-sans text-[#4a5a6b]">
                {commission.leadEngineer} · Sisha Kalam Engineers&apos; Consultancy
              </footer>
            </blockquote>

            <div className="space-y-3">
              <h2 className="font-serif text-[28px] font-normal text-[#06325b]">
                Built Outcome
              </h2>
              <p className="text-[15.5px] leading-[1.78] text-[#2a3745] max-w-[66ch]">
                {commission.outcome}
              </p>
            </div>

            <div className="pt-8 border-t border-[#d6dfe8]">
              <h2 className="font-sans text-[12px] font-medium tracking-[0.06em] uppercase text-[#005ca9] mb-4">
                Scope &amp; Deliverables Issued
              </h2>
              <ul className="space-y-2.5">
                {commission.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[#2a3745]">
                    <Check
                      className="w-4 h-4 text-[#005ca9] mt-1 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Accession-Style Engineering Specification Ledger */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-[#f2f5f9] border border-[#d6dfe8] p-7 sm:p-9 space-y-6">
            <div className="space-y-1">
              <p className="font-sans text-[11.5px] font-medium tracking-[0.08em] uppercase text-[#005ca9]">
                Technical Specification
              </p>
              <h2 className="font-serif text-[26px] font-normal text-[#06325b]">
                Commission Record
              </h2>
            </div>

            <dl className="divide-y divide-[#d6dfe8] border-t border-b border-[#d6dfe8] text-[13.5px]">
              {commission.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 items-baseline"
                >
                  <dt className="sm:col-span-5 text-[#4a5a6b]">{spec.label}</dt>
                  <dd className="sm:col-span-7 text-[#06325b] font-medium sm:text-right font-mono text-[12.5px] tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="pt-1 space-y-3">
              <p className="text-[13px] leading-relaxed text-[#4a5a6b]">
                Planning a comparable {commission.typology.toLowerCase()} project in{' '}
                {commission.district} or elsewhere in Nepal?
              </p>
              <button
                type="button"
                onClick={() => onOpenInquiry(`Comparable to ${commission.title}`)}
                className="w-full py-3 text-[13.5px] font-medium text-white bg-[#06325b] hover:bg-[#005ca9] transition-colors cursor-pointer"
              >
                Request Similar Consultation
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* Documented Photographic & Blueprint Plates */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24 border-b border-[#d6dfe8]">
        <div className="mb-10 space-y-1.5">
          <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#005ca9]">
            Visual Archive
          </p>
          <h2 className="font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-normal text-[#06325b]">
            Plates &amp; Structural Drawings
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          {commission.plates.map((plate) => (
            <figure key={plate.caption}>
              <div className="aspect-[4/3] overflow-hidden bg-[#06325b] border border-[#d6dfe8]">
                {plate.useBlueprint ? (
                  <BlueprintPlate variant={plate.blueprintVariant ?? 'elevation'} />
                ) : (
                  plate.image && (
                    <SafeImage
                      src={plate.image}
                      alt={plate.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  )
                )}
              </div>
              <figcaption className="mt-3 font-serif italic text-[14px] text-[#4a5a6b] leading-snug">
                {plate.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Circular Previous / Next Case Study Footer Navigation */}
      <nav
        aria-label="Adjacent case studies"
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#d6dfe8]">
          {previous && (
            <button
              type="button"
              onClick={() => onNavigate({ page: 'case-study', slug: previous.slug })}
              className="text-left group pt-2 sm:pt-0 sm:pr-8 cursor-pointer space-y-2"
            >
              <span className="inline-flex items-center gap-2 text-[12px] font-mono text-[#005ca9] tabular-nums">
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Previous · {previous.code}</span>
              </span>
              <p className="font-serif text-[26px] sm:text-[30px] font-normal text-[#06325b] group-hover:text-[#005ca9] transition-colors leading-tight">
                {previous.title}
              </p>
              <p className="text-[13px] text-[#4a5a6b]">{previous.location}</p>
            </button>
          )}

          {next && (
            <button
              type="button"
              onClick={() => onNavigate({ page: 'case-study', slug: next.slug })}
              className="text-left sm:text-right group pt-8 sm:pt-0 sm:pl-8 cursor-pointer space-y-2"
            >
              <span className="inline-flex items-center gap-2 text-[12px] font-mono text-[#005ca9] tabular-nums sm:flex-row-reverse">
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Next · {next.code}</span>
              </span>
              <p className="font-serif text-[26px] sm:text-[30px] font-normal text-[#06325b] group-hover:text-[#005ca9] transition-colors leading-tight">
                {next.title}
              </p>
              <p className="text-[13px] text-[#4a5a6b]">{next.location}</p>
            </button>
          )}
        </div>
      </nav>
    </article>
  );
}
