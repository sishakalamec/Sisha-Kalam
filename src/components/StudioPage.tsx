import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FOUNDERS, SERVICES, SITE_INFO, STUDIO_ARCHIVE_SLIDES } from '../data/site';
import { getSyncedArchiveIndex } from '../utils/commissions';
import { BlueprintPlate } from './BlueprintPlate';
import { SafeImage } from './SafeImage';
import type { AppRoute } from './Header';

interface StudioPageProps {
  onNavigate: (route: AppRoute) => void;
  onOpenInquiry: () => void;
}

export function StudioPage({ onNavigate, onOpenInquiry }: StudioPageProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const archiveColumnRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const updateFromScroll = () => {
      const container = archiveColumnRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const totalScrollable = Math.max(1, rect.height - window.innerHeight * 0.6);
      const traveled = Math.max(0, -rect.top + window.innerHeight * 0.25);
      const ratio = Math.max(0, Math.min(1, traveled / totalScrollable));
      setScrollProgress(ratio);

      // Find the slide whose center sits closest to the viewport reading band
      const viewportAnchor = window.innerHeight * 0.42;
      let closestIdx = getSyncedArchiveIndex(ratio, STUDIO_ARCHIVE_SLIDES.length);
      let closestDist = Number.POSITIVE_INFINITY;

      slideRefs.current.forEach((node, idx) => {
        if (!node) return;
        const r = node.getBoundingClientRect();
        const center = r.top + r.height * 0.5;
        const dist = Math.abs(center - viewportAnchor);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveSlideIndex(closestIdx);
    };

    updateFromScroll();
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    window.addEventListener('resize', updateFromScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateFromScroll);
      window.removeEventListener('resize', updateFromScroll);
    };
  }, []);

  const jumpToSlide = (idx: number) => {
    setActiveSlideIndex(idx);
    const target = slideRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const activeSlide = STUDIO_ARCHIVE_SLIDES[activeSlideIndex];

  return (
    <div className="bg-[#fafbfc]">
      {/* Split-Screen Studio & Synced Scrolling Photo Archive */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT PANE: Sticky Editorial Studio Narrative + Synced Archive Tracker */}
          <div className="lg:col-span-5 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:flex lg:flex-col lg:justify-between py-12 lg:py-14 lg:pr-4 overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <img
                  src={SITE_INFO.logoMark}
                  alt="Sisha Kalam emblem"
                  className="h-10 w-auto object-contain"
                />
                <div className="text-[12px] leading-tight text-[#4a5a6b]">
                  <p className="font-medium text-[#06325b]">{SITE_INFO.devanagari}</p>
                  <p>{SITE_INFO.established}</p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#005ca9]">
                  The Studio · Bhaktapur
                </p>
                <h1 className="font-serif text-[clamp(2.2rem,3.6vw,3.35rem)] font-normal leading-[1.07] text-[#06325b]">
                  Thoughtful engineering grounded in Bhaktapur.
                </h1>
                <p className="text-[14.5px] sm:text-[15px] leading-[1.7] text-[#4a5a6b]">
                  Founded in 2021 A.D. at Sallaghari, Suryabinayak-5, {SITE_INFO.companyName} unites
                  architectural sensitivity with seismic engineering discipline for families and
                  institutions across Nepal.
                </p>
              </div>

              {/* Synced Active Plate Readout */}
              <div className="pt-5 border-t border-[#d6dfe8] space-y-3" data-testid="synced-archive-readout">
                <div className="flex items-center justify-between text-[12px] font-mono tabular-nums">
                  <span className="text-[#005ca9] font-medium">
                    Archive Plate {activeSlide.number} / 0{STUDIO_ARCHIVE_SLIDES.length}
                  </span>
                  <span className="text-[#4a5a6b]">{activeSlide.year}</span>
                </div>

                {/* Scroll Progress Hairline */}
                <div className="h-[2px] w-full bg-[#d6dfe8]" aria-hidden="true">
                  <div
                    className="h-full bg-[#005ca9] origin-left transition-transform duration-150"
                    style={{ transform: `scaleX(${Math.max(0.08, scrollProgress)})` }}
                  />
                </div>

                <div className="space-y-1">
                  <h2 className="font-serif text-[24px] text-[#06325b] leading-snug">
                    {activeSlide.title}
                  </h2>
                  <p className="text-[12.5px] text-[#4a5a6b]">
                    {activeSlide.discipline} <span aria-hidden="true" className="mx-1.5">·</span> {activeSlide.location}
                  </p>
                  <p className="text-[13.5px] leading-relaxed text-[#2a3745] pt-1">
                    {activeSlide.caption}
                  </p>
                </div>

                {/* Clickable Synced Chapter Index */}
                <nav
                  aria-label="Photo archive index"
                  className="pt-2 grid grid-cols-2 gap-x-4 gap-y-1.5"
                >
                  {STUDIO_ARCHIVE_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeSlideIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => jumpToSlide(idx)}
                        aria-current={isActive ? 'true' : undefined}
                        className={`text-left py-1 text-[12.5px] truncate transition-colors cursor-pointer ${
                          isActive
                            ? 'text-[#005ca9] font-medium underline underline-offset-4'
                            : 'text-[#4a5a6b] hover:text-[#06325b]'
                        }`}
                      >
                        <span className="font-mono text-[11px] mr-1.5 tabular-nums">
                          {slide.number}
                        </span>
                        {slide.title}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            <div className="pt-8 lg:pt-6 flex flex-wrap items-center gap-5 border-t border-[#d6dfe8] mt-8 lg:mt-4">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium text-white bg-[#06325b] hover:bg-[#005ca9] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Inquire</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'commissions' })}
                className="text-[13px] font-medium text-[#06325b] hover:text-[#005ca9] border-b border-[#06325b]/35 pb-0.5 cursor-pointer whitespace-nowrap"
              >
                View Case Studies
              </button>
            </div>
          </div>

          {/* RIGHT PANE: Scrolling Full-Height Photo Archive */}
          <div
            ref={archiveColumnRef}
            className="lg:col-span-7 py-4 lg:py-14 space-y-12 lg:space-y-16"
            aria-label="Synchronized studio photo archive"
          >
            {STUDIO_ARCHIVE_SLIDES.map((slide, idx) => {
              const isActive = idx === activeSlideIndex;
              return (
                <figure
                  key={slide.id}
                  id={slide.id}
                  ref={(el) => {
                    slideRefs.current[idx] = el;
                  }}
                  onClick={() => jumpToSlide(idx)}
                  className="group cursor-pointer"
                >
                  <div
                    className={`overflow-hidden bg-[#f2f5f9] transition-opacity duration-300 ${
                      idx === 0 ? 'aspect-[3/4] sm:aspect-[4/3]' : 'aspect-[4/3]'
                    } ${isActive ? 'opacity-100' : 'opacity-85 group-hover:opacity-100'}`}
                  >
                    {slide.useBlueprint ? (
                      <BlueprintPlate variant={slide.blueprintVariant ?? 'elevation'} />
                    ) : (
                      slide.image && (
                        <SafeImage
                          src={slide.image}
                          alt={slide.imageAlt}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      )
                    )}
                  </div>
                  <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-[13px] text-[#4a5a6b]">
                    <span className="font-serif italic text-[15px] text-[#06325b]">
                      Plate {slide.number} — {slide.title}
                    </span>
                    <span>
                      {slide.location} <span aria-hidden="true" className="mx-1.5">·</span>{' '}
                      <span className="font-mono text-[12px] tabular-nums">{slide.year}</span>
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founders & Principals */}
      <section className="bg-[#f2f5f9] border-t border-b border-[#d6dfe8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24">
          <div className="max-w-2xl mb-14 space-y-2.5">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#005ca9]">
              Leadership
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.1] text-[#06325b]">
              Founding Engineers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 border-t border-[#d6dfe8] pt-10">
            {FOUNDERS.map((founder) => (
              <div key={founder.name} className="space-y-3">
                <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#005ca9]">
                  {founder.role}
                </p>
                <h3 className="font-serif text-[30px] sm:text-[34px] font-normal text-[#06325b] leading-tight">
                  {founder.name}
                </h3>
                <p className="text-[13.5px] font-medium text-[#131b24]">{founder.focus}</p>
                <p className="text-[14.5px] leading-[1.72] text-[#4a5a6b] max-w-prose">
                  {founder.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Address, Services & Contact Ledger */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#005ca9]">
              Scope of Practice
            </p>
            <h2 className="font-serif text-[32px] font-normal text-[#06325b] leading-tight">
              Services Offered
            </h2>
            <ul className="border-t border-[#d6dfe8] divide-y divide-[#d6dfe8]">
              {SERVICES.map((service) => (
                <li
                  key={service.number}
                  className="py-3.5 flex items-baseline justify-between gap-4 text-[15px]"
                >
                  <span className="text-[#06325b] font-medium">
                    <span className="font-mono text-[12px] text-[#005ca9] mr-3 tabular-nums">
                      {service.number}
                    </span>
                    {service.title}
                  </span>
                  <span className="hidden sm:inline text-[12.5px] text-[#4a5a6b]">
                    {service.shortScope}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#005ca9]">
              Office &amp; Direct Lines
            </p>
            <h2 className="font-serif text-[32px] font-normal text-[#06325b] leading-tight">
              Visit Sallaghari, Bhaktapur
            </h2>
            <dl className="border-t border-[#d6dfe8] divide-y divide-[#d6dfe8] text-[14.5px]">
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[#4a5a6b]">Registered Name</dt>
                <dd className="sm:col-span-2 text-[#06325b] font-medium">{SITE_INFO.companyName}</dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[#4a5a6b]">Location</dt>
                <dd className="sm:col-span-2 text-[#131b24]">{SITE_INFO.location}</dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[#4a5a6b]">Telephone</dt>
                <dd className="sm:col-span-2 font-mono text-[13.5px] tabular-nums space-y-1">
                  {SITE_INFO.phones.map((phone) => (
                    <div key={phone}>
                      <a
                        href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                        className="text-[#06325b] hover:text-[#005ca9] transition-colors"
                      >
                        {phone}
                      </a>
                    </div>
                  ))}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[#4a5a6b]">Email</dt>
                <dd className="sm:col-span-2 break-all">
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="text-[#005ca9] hover:underline underline-offset-4"
                  >
                    {SITE_INFO.email}
                  </a>
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[#4a5a6b]">Hours</dt>
                <dd className="sm:col-span-2 text-[#131b24]">{SITE_INFO.officeHours}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
