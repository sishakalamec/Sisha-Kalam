import { SITE_INFO } from '../data/site';
import type { AppRoute } from './Header';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onOpenInquiry: () => void;
}

export function Footer({ onNavigate, onOpenInquiry }: FooterProps) {
  return (
    <footer className="bg-[#06325b] text-white border-t border-[#0a4378]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-white/15">
          {/* Identity column */}
          <div className="md:col-span-5 space-y-5">
            <div className="space-y-1.5">
              <p className="font-serif text-2xl sm:text-[26px] leading-tight text-white">
                {SITE_INFO.companyName}
              </p>
              <p className="text-[13px] text-[#b9d4ee]">
                {SITE_INFO.established}
              </p>
            </div>
            <p className="text-[14px] leading-relaxed text-white/75 max-w-sm">
              Architectural clarity paired with seismic structural discipline across all Nepal.
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-sans text-[12px] font-medium tracking-[0.08em] uppercase text-[#7bb8f5]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-[14px] text-white/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'home' })}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'process' })}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Six-Phase Process
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'commissions' })}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Commissions Index
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'studio' })}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Studio &amp; Archive
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Schedule a Consultation
                </button>
              </li>
            </ul>
          </div>

          {/* Contact column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-sans text-[12px] font-medium tracking-[0.08em] uppercase text-[#7bb8f5]">
              Bhaktapur Studio
            </h3>
            <address className="not-italic space-y-3 text-[14px] text-white/85 leading-relaxed">
              <p>{SITE_INFO.location}</p>
              <div className="space-y-1 font-mono text-[13px] tabular-nums">
                {SITE_INFO.phones.map((phone) => (
                  <p key={phone}>
                    <a
                      href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                      className="hover:text-[#7bb8f5] transition-colors"
                    >
                      {phone}
                    </a>
                  </p>
                ))}
              </div>
              <p className="break-all">
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="hover:text-[#7bb8f5] transition-colors underline underline-offset-4 decoration-white/30"
                >
                  {SITE_INFO.email}
                </a>
              </p>
              <p className="text-[12.5px] text-white/60 pt-1">{SITE_INFO.officeHours}</p>
            </address>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12.5px] text-white/65">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.companyName} All rights reserved.
          </p>
          <p>Founded by Er. Purnima Vaidhya &amp; Er. Amir Kushma</p>
        </div>
      </div>
    </footer>
  );
}
