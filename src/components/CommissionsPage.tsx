import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COMMISSIONS, COMMISSION_FILTERS, type Commission } from '../data/commissions';
import { filterCommissions, type CommissionFilter } from '../utils/commissions';
import { BlueprintPlate } from './BlueprintPlate';
import { SafeImage } from './SafeImage';
import type { AppRoute } from './Header';

interface CommissionsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function CommissionsPage({ onNavigate }: CommissionsPageProps) {
  const [filter, setFilter] = useState<CommissionFilter>('All');
  const filtered = filterCommissions(COMMISSIONS, filter);
  const [hoveredSlug, setHoveredSlug] = useState<string>(COMMISSIONS[0].slug);

  // Ensure the gliding preview always resolves to a visible item in the filtered list
  const activeCommission: Commission =
    filtered.find((item) => item.slug === hoveredSlug) ?? filtered[0] ?? COMMISSIONS[0];

  const handleFilterChange = (nextFilter: CommissionFilter) => {
    setFilter(nextFilter);
    const nextList = filterCommissions(COMMISSIONS, nextFilter);
    if (nextList.length > 0 && !nextList.some((c) => c.slug === hoveredSlug)) {
      setHoveredSlug(nextList[0].slug);
    }
  };

  return (
    <div className="bg-[#fafbfc] min-h-[82vh]">
      {/* Page Intro & Typology Filter */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-10 border-b border-[#d6dfe8]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-3.5">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#005ca9]">
              Index of Commissions · 01–07
            </p>
            <h1 className="font-serif text-[clamp(2.4rem,4.6vw,4.1rem)] font-normal leading-[1.06] text-[#06325b]">
              Seven documented works across Nepal
            </h1>
            <p className="text-[15.5px] leading-[1.68] text-[#4a5a6b]">
              Hover or focus any entry in the index to glide between architectural photographs and
              structural plates. Select any row to open its full monograph case study.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter commissions by typology"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#f2f5f9] border border-[#d6dfe8]"
          >
            {COMMISSION_FILTERS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleFilterChange(option)}
                  className={`px-3.5 py-1.5 text-[12.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#06325b] text-white'
                      : 'text-[#4a5a6b] hover:text-[#06325b]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Split Index + Sticky Hover-Gliding Image Frame */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Editorial Index Rows */}
          <div className="lg:col-span-7">
            <div className="hidden sm:grid grid-cols-12 gap-4 pb-3 border-b border-[#06325b]/25 text-[11.5px] font-sans font-medium tracking-[0.06em] uppercase text-[#4a5a6b]">
              <span className="col-span-2 sm:col-span-1">No.</span>
              <span className="col-span-6">Commission</span>
              <span className="col-span-3">District</span>
              <span className="col-span-2 text-right">Year</span>
            </div>

            <div className="divide-y divide-[#d6dfe8] border-b border-[#d6dfe8]">
              {filtered.map((item) => {
                const isActive = item.slug === activeCommission.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onMouseEnter={() => setHoveredSlug(item.slug)}
                    onFocus={() => setHoveredSlug(item.slug)}
                    onClick={() => onNavigate({ page: 'case-study', slug: item.slug })}
                    className={`w-full text-left py-5 sm:py-6 transition-colors cursor-pointer group ${
                      isActive ? 'bg-[#eaf2fa]/65 px-3 -mx-3' : 'hover:bg-[#f2f5f9]/70 px-3 -mx-3'
                    }`}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                      <span
                        className={`sm:col-span-1 font-mono text-[12.5px] tabular-nums transition-colors ${
                          isActive ? 'text-[#005ca9] font-medium' : 'text-[#4a5a6b]'
                        }`}
                      >
                        {item.code}
                      </span>

                      <div className="sm:col-span-6 space-y-1">
                        <h2
                          className={`inline-flex items-baseline gap-1.5 font-serif text-[23px] sm:text-[25px] font-normal leading-tight transition-transform duration-200 ${
                            isActive
                              ? 'text-[#06325b] translate-x-1'
                              : 'text-[#131b24] group-hover:text-[#06325b]'
                          }`}
                        >
                          <span>{item.title}</span>
                          <ArrowUpRight
                            className={`w-3.5 h-3.5 shrink-0 translate-y-[1px] transition-opacity ${
                              isActive ? 'opacity-100 text-[#005ca9]' : 'opacity-0 group-hover:opacity-70 text-[#4a5a6b]'
                            }`}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </h2>
                        <p className="text-[12.5px] text-[#4a5a6b]">
                          {item.typology} <span aria-hidden="true" className="mx-1.5">·</span> {item.areaSqft}
                        </p>
                      </div>

                      <span className="sm:col-span-3 text-[13.5px] text-[#4a5a6b]">
                        {item.district}
                      </span>

                      <span className="sm:col-span-2 sm:text-right font-mono text-[13px] text-[#4a5a6b] tabular-nums">
                        {item.year}
                      </span>
                    </div>

                    {/* Mobile-only inline preview thumbnail so touch users immediately see each photo */}
                    <div className="mt-4 lg:hidden aspect-[4/3] overflow-hidden bg-[#f2f5f9]">
                      {item.useBlueprintCover ? (
                        <BlueprintPlate variant={item.blueprintVariant ?? 'elevation'} />
                      ) : (
                        item.coverImage && (
                          <SafeImage
                            src={item.coverImage}
                            alt={item.coverAlt}
                            className="w-full h-full object-cover"
                          />
                        )
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {filtered.length === 0 && (
              <p className="py-12 text-[15px] text-[#4a5a6b]">
                No commissions match this typology filter.
              </p>
            )}
          </div>

          {/* Right: Desktop Sticky Hover-Gliding Preview Frame */}
          <aside
            aria-label="Commission preview"
            className="hidden lg:block lg:col-span-5 sticky top-24"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#06325b] border border-[#d6dfe8]">
              {COMMISSIONS.map((item) => {
                const isActive = item.slug === activeCommission.slug;
                return (
                  <div
                    key={item.slug}
                    data-preview-slug={item.slug}
                    data-active={isActive ? 'true' : 'false'}
                    aria-hidden={!isActive}
                    className={`glide-media absolute inset-0 ${
                      isActive
                        ? 'opacity-100 scale-100 translate-y-0 z-10'
                        : 'opacity-0 scale-[1.035] translate-y-1.5 z-0 pointer-events-none'
                    }`}
                  >
                    {item.useBlueprintCover ? (
                      <BlueprintPlate variant={item.blueprintVariant ?? 'elevation'} />
                    ) : (
                      item.coverImage && (
                        <SafeImage
                          src={item.coverImage}
                          alt={item.coverAlt}
                          className="w-full h-full object-cover"
                        />
                      )
                    )}
                  </div>
                );
              })}
            </div>

            {/* Live Caption beneath gliding preview */}
            <div className="mt-4 pt-4 border-t border-[#d6dfe8] flex items-start justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <p className="text-[12px] font-mono text-[#005ca9] tabular-nums">
                  {activeCommission.code} · {activeCommission.location}
                </p>
                <p className="font-serif text-[22px] text-[#06325b] leading-snug">
                  {activeCommission.title}
                </p>
                <p className="text-[13.5px] text-[#4a5a6b] leading-relaxed">
                  {activeCommission.structuralSystem}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'case-study', slug: activeCommission.slug })}
                className="shrink-0 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#06325b] hover:text-[#005ca9] border-b border-[#06325b]/35 pb-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>Read</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
