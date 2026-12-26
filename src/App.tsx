import { useCallback, useEffect, useState } from 'react';
import { COMMISSIONS } from './data/commissions';
import { findCommissionBySlug } from './utils/commissions';
import { Header, type AppRoute } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { ProcessPage } from './components/ProcessPage';
import { CommissionsPage } from './components/CommissionsPage';
import { CaseStudyPage } from './components/CaseStudyPage';
import { StudioPage } from './components/StudioPage';
import { InquiryModal } from './components/InquiryModal';

function parseHashRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { page: 'home' };
  if (cleaned === 'process') return { page: 'process' };
  if (cleaned === 'commissions') return { page: 'commissions' };
  if (cleaned === 'studio') return { page: 'studio' };
  if (cleaned.startsWith('commissions/')) {
    const slug = cleaned.slice('commissions/'.length);
    if (findCommissionBySlug(COMMISSIONS, slug)) {
      return { page: 'case-study', slug };
    }
    return { page: 'commissions' };
  }
  return { page: 'home' };
}

function toHash(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'process':
      return '#/process';
    case 'commissions':
      return '#/commissions';
    case 'studio':
      return '#/studio';
    case 'case-study':
      return `#/commissions/${route.slug}`;
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute(window.location.hash));
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryService, setInquiryService] = useState<string | undefined>(undefined);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const nextHash = toHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openInquiry = useCallback((preselectedService?: string) => {
    setInquiryService(preselectedService);
    setInquiryOpen(true);
  }, []);

  const activeCaseStudy =
    route.page === 'case-study'
      ? findCommissionBySlug(COMMISSIONS, route.slug) ?? COMMISSIONS[0]
      : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#fafbfc] text-[#131b24]">
      <Header route={route} onNavigate={navigate} onOpenInquiry={() => openInquiry()} />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage onNavigate={navigate} onOpenInquiry={openInquiry} />
        )}
        {route.page === 'process' && (
          <ProcessPage onNavigate={navigate} onOpenInquiry={openInquiry} />
        )}
        {route.page === 'commissions' && <CommissionsPage onNavigate={navigate} />}
        {route.page === 'case-study' && activeCaseStudy && (
          <CaseStudyPage
            commission={activeCaseStudy}
            onNavigate={navigate}
            onOpenInquiry={openInquiry}
          />
        )}
        {route.page === 'studio' && (
          <StudioPage onNavigate={navigate} onOpenInquiry={() => openInquiry()} />
        )}
      </main>

      <Footer onNavigate={navigate} onOpenInquiry={() => openInquiry()} />

      <InquiryModal
        isOpen={inquiryOpen}
        initialService={inquiryService}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
