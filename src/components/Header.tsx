import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_INFO } from '../data/site';

export type AppRoute =
  | { page: 'home' }
  | { page: 'process' }
  | { page: 'commissions' }
  | { page: 'case-study'; slug: string }
  | { page: 'studio' };

interface HeaderProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenInquiry: () => void;
}

const NAV_ITEMS: Array<{ label: string; target: AppRoute; match: AppRoute['page'][] }> = [
  { label: 'Home', target: { page: 'home' }, match: ['home'] },
  { label: 'Process', target: { page: 'process' }, match: ['process'] },
  { label: 'Commissions', target: { page: 'commissions' }, match: ['commissions', 'case-study'] },
  { label: 'Studio', target: { page: 'studio' }, match: ['studio'] },
];

export function Header({ route, onNavigate, onOpenInquiry }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (target: AppRoute) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#fafbfc]/95 backdrop-blur-md border-b border-[#d6dfe8]">
      <div className="max-w-[1440px] mx-auto h-16 px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNav({ page: 'home' });
          }}
          className="font-serif text-[23px] font-medium tracking-tight text-[#06325b] hover:text-[#005ca9] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2.5"
        >
          <img
            src={SITE_INFO.logoMark}
            alt=""
            className="h-7 w-auto object-contain shrink-0"
            aria-hidden="true"
          />
          <span>{SITE_INFO.brandShort}</span>
        </a>

        {/* Zone 2: Four concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13.5px] font-medium tracking-[0.01em]"
        >
          {NAV_ITEMS.map((item) => {
            const active = item.match.includes(route.page);
            return (
              <a
                key={item.label}
                href={
                  item.target.page === 'home'
                    ? '#/'
                    : `#/${item.target.page}`
                }
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.target);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-[#06325b]'
                    : 'text-[#4a5a6b] hover:text-[#06325b]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#005ca9] origin-left transition-transform duration-200 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="px-5 py-2 text-[13px] font-medium text-white bg-[#06325b] hover:bg-[#005ca9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Inquire
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#06325b] hover:text-[#005ca9] transition-colors shrink-0"
        >
          {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.6} /> : <Menu className="w-5 h-5" strokeWidth={1.6} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#fafbfc] border-t border-[#d6dfe8] px-5 py-6">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#d6dfe8]">
            {NAV_ITEMS.map((item) => {
              const active = item.match.includes(route.page);
              return (
                <a
                  key={item.label}
                  href={item.target.page === 'home' ? '#/' : `#/${item.target.page}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.target);
                  }}
                  className={`py-3.5 text-lg font-serif transition-colors ${
                    active ? 'text-[#005ca9] font-medium' : 'text-[#06325b]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenInquiry();
            }}
            className="mt-5 w-full py-3 text-[13.5px] font-medium text-white bg-[#06325b] hover:bg-[#005ca9] transition-colors"
          >
            Inquire About a Commission
          </button>
        </div>
      )}
    </header>
  );
}
