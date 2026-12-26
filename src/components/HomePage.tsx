import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { COMMISSIONS } from '../data/commissions';
import { SERVICES, SITE_INFO } from '../data/site';
import { getFeaturedCommissions } from '../utils/commissions';
import { SafeImage } from './SafeImage';
import type { AppRoute } from './Header';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
  onOpenInquiry: (preselectedService?: string) => void;
}

export function HomePage({ onNavigate, onOpenInquiry }: HomePageProps) {
  const featured = getFeaturedCommissions(COMMISSIONS);
  const lead = featured[0] ?? COMMISSIONS[0];
  const secondary = featured.slice(1, 3);

  return (
    <div className="bg-[#fafbfc]">
      {/* 1. Full-Bleed Architectural Hero */}
      <section className="relative w-full min-h-[78vh] lg:min-h-[84vh] flex items-end overflow-hidden bg-[#06325b]">
        <div className="absolute inset-0">
          <SafeImage
            src="./src/assets/images/nepal_hero_bhaktapur_villa_1798269480568.jpg"
            alt="Contemporary brick and concrete residence nestled on terraced hills of Bhaktapur, Nepal with misty Himalayan peaks behind"
            className="w-full h-full object-cover object-center"
          />
          {/* Measured gradient scrim ensuring > 4.5:1 contrast on hero typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#041d34]/92 via-[#041d34]/56 to-[#041d34]/18"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#041d34]/55 via-transparent to-transparent"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-14 sm:pb-20 pt-32">
          <div className="max-w-3xl space-y-5">
            <p className="font-sans text-[12.5px] font-medium tracking-[0.05em] text-[#e1effc] flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>{SITE_INFO.location}</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#7bb8f5]">·</span>
              <span className="whitespace-nowrap">{SITE_INFO.established}</span>
            </p>
            <h1 className="font-serif text-[clamp(2.6rem,5.4vw,4.75rem)] font-normal leading-[1.03] tracking-[-0.015em] text-white">
              Precision in pencil, permanence in structure.
            </h1>
            <p className="text-[15.5px] sm:text-[17px] leading-[1.65] text-white/85 max-w-xl">
              {SITE_INFO.companyName} designs, models, estimates, and supervises resilient homes,
              commercial buildings, and heritage retrofits across Nepal.
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'commissions' })}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-[13.5px] font-medium text-[#06325b] bg-white hover:bg-[#eaf2fa] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>View Commissions</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'process' })}
                className="inline-flex items-center gap-2 py-2 text-[13.5px] font-medium text-white/95 border-b border-white/50 hover:border-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Six-Phase Process</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Studio Manifesto & Authentic Crest */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28 border-b border-[#d6dfe8]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 flex flex-col items-start space-y-6">
            <div className="bg-white border border-[#d6dfe8] p-6 sm:p-8 w-full max-w-md">
              <img
                src={SITE_INFO.logoFull}
                alt="Sisha Kalam Engineers' Consultancy Pvt. Ltd. full emblem established 2021 A.D."
                className="w-full h-auto object-contain"
              />
            </div>
            <p className="text-[12.5px] font-sans text-[#4a5a6b]">
              Led by <span className="text-[#06325b] font-medium">Er. Purnima Vaidhya</span> (Founder) &amp;{' '}
              <span className="text-[#06325b] font-medium">Er. Amir Kushma</span> (Co-Founder)
            </p>
          </div>

          <div className="lg:col-span-7 space-y-7">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#005ca9]">
              Practice Manifesto
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-normal leading-[1.12] text-[#06325b]">
              Engineering conceived for Kathmandu Valley’s terrain, climate, and seismic memory.
            </h2>
            <p className="drop-cap text-[15.5px] sm:text-[16.5px] leading-[1.78] text-[#2a3745] max-w-[66ch]">
              Named after the Nepali word for the lead pencil — <em>Sisha Kalam</em> — our
              Bhaktapur consultancy bridges clear hand-drawn architectural intuition with rigorous
              finite-element structural computation. Every line drawn at our Sallaghari studio is
              verified against local municipal bylaws, NBC 105 seismic detailing, realistic market
              quantities, and disciplined site supervision.
            </p>

            {/* Restrained single-row operational facts */}
            <div className="pt-6 border-t border-[#d6dfe8] grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <p className="font-mono text-[22px] sm:text-[26px] font-medium text-[#06325b] tabular-nums">
                  2021
                </p>
                <p className="mt-1 text-[13px] text-[#4a5a6b]">Established in Bhaktapur</p>
              </div>
              <div>
                <p className="font-mono text-[22px] sm:text-[26px] font-medium text-[#06325b] tabular-nums">
                  06
                </p>
                <p className="mt-1 text-[13px] text-[#4a5a6b]">Core Engineering Disciplines</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[22px] sm:text-[26px] font-medium text-[#06325b] tabular-nums">
                  07
                </p>
                <p className="mt-1 text-[13px] text-[#4a5a6b]">Documented Case Studies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three-Tier Editorial Selected Commissions */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28 border-b border-[#d6dfe8]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div className="space-y-2.5">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#005ca9]">
              Selected Commissions
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.1] text-[#06325b]">
              Built work across Nepal
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'commissions' })}
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#06325b] hover:text-[#005ca9] border-b border-[#06325b]/35 hover:border-[#005ca9] pb-1 transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            <span>Browse Full Index (7)</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        {/* Dominant Lead Case Study */}
        <article className="group mb-16 lg:mb-20">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'case-study', slug: lead.slug })}
            className="block w-full text-left cursor-pointer"
          >
            <div className="relative aspect-[16/9] lg:aspect-[21/10] overflow-hidden bg-[#f2f5f9]">
              {lead.coverImage && (
                <SafeImage
                  src={lead.coverImage}
                  alt={lead.coverAlt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              )}
            </div>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
              <div className="md:col-span-7 space-y-1.5">
                <p className="text-[12.5px] text-[#4a5a6b]">
                  <span className="font-mono text-[#005ca9] tabular-nums">{lead.code}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{lead.typology}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{lead.location}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span className="tabular-nums">{lead.year}</span>
                </p>
                <h3 className="font-serif text-[28px] sm:text-[36px] font-normal leading-tight text-[#06325b] group-hover:text-[#005ca9] transition-colors">
                  {lead.title}
                </h3>
              </div>
              <p className="md:col-span-5 text-[14.5px] leading-relaxed text-[#4a5a6b]">
                {lead.summary}
              </p>
            </div>
          </button>
        </article>

        {/* Secondary Editorial Pair */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-14 pt-12 border-t border-[#d6dfe8]">
          {secondary.map((item) => (
            <article key={item.slug} className="group">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'case-study', slug: item.slug })}
                className="block w-full text-left cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#f2f5f9]">
                  {item.coverImage && (
                    <SafeImage
                      src={item.coverImage}
                      alt={item.coverAlt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  )}
                </div>
                <div className="mt-5 space-y-2">
                  <p className="text-[12.5px] text-[#4a5a6b]">
                    <span className="font-mono text-[#005ca9] tabular-nums">{item.code}</span>
                    <span aria-hidden="true" className="mx-2">·</span>
                    <span>{item.typology}</span>
                    <span aria-hidden="true" className="mx-2">·</span>
                    <span>{item.location}</span>
                    <span aria-hidden="true" className="mx-2">·</span>
                    <span className="tabular-nums">{item.year}</span>
                  </p>
                  <h3 className="font-serif text-[26px] sm:text-[30px] font-normal leading-tight text-[#06325b] group-hover:text-[#005ca9] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-[#4a5a6b] max-w-prose">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Six Engineering Services Directory */}
      <section className="bg-[#f2f5f9] border-b border-[#d6dfe8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-12">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#005ca9]">
                Services Offered
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.1] text-[#06325b]">
                Six disciplines under one roof
              </h2>
            </div>
            <div className="lg:col-span-7 flex items-end">
              <p className="text-[15.5px] leading-[1.7] text-[#4a5a6b] max-w-2xl">
                From initial plot measurement and seismic structural analysis to municipal
                approvals, itemized estimates, interiors, and hands-on site supervision, our
                Bhaktapur team guides commissions seamlessly from sketch to handover.
              </p>
            </div>
          </div>

          <div className="border-t border-[#d6dfe8]">
            {SERVICES.map((service) => (
              <div
                key={service.number}
                className="py-7 sm:py-8 border-b border-[#d6dfe8] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline group"
              >
                <span className="md:col-span-1 font-mono text-[13px] text-[#005ca9] tabular-nums">
                  {service.number}.
                </span>
                <div className="md:col-span-4 space-y-1">
                  <h3 className="font-serif text-[24px] sm:text-[26px] font-normal text-[#06325b] leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-[12.5px] text-[#4a5a6b]">{service.shortScope}</p>
                </div>
                <p className="md:col-span-5 text-[14.5px] leading-relaxed text-[#2a3745]">
                  {service.description}
                </p>
                <div className="md:col-span-2 md:text-right">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(service.title)}
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-[#06325b] hover:text-[#005ca9] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Discuss</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Quiet Editorial Closing Invitation */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#005ca9]">
              Start a Commission
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.3rem)] font-normal leading-[1.08] text-[#06325b]">
              Planning a residence, commercial build, or retrofit in Nepal?
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#4a5a6b] max-w-xl">
              Visit us at Sallaghari, Suryabinayak-5, Bhaktapur or share your site location and
              brief for an initial engineering consultation with our founding team.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenInquiry()}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-[13.5px] font-medium text-white bg-[#06325b] hover:bg-[#005ca9] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Schedule a Consultation</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'studio' })}
                className="text-[13.5px] font-medium text-[#06325b] hover:text-[#005ca9] border-b border-[#06325b]/35 hover:border-[#005ca9] pb-1 transition-colors cursor-pointer whitespace-nowrap"
              >
                Meet the Studio
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden bg-[#f2f5f9]">
              <SafeImage
                src="./src/assets/images/nepal_bhaktapur_heritage_retrofit_1798269481957.jpg"
                alt="Restored historic Newari brick building and courtyard in Bhaktapur, Nepal"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-2.5 font-serif italic text-[13.5px] text-[#4a5a6b]">
              Traditional brickwork and modern conservation steel — Bhaktapur heritage precinct.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
