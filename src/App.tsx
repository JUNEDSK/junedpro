import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WhyChooseMeSection } from './components/WhyChooseMeSection';
import { BrandTrustBar } from './components/BrandTrustBar';
import { PortfolioSection } from './components/PortfolioSection';
import { PricingSection } from './components/PricingSection';
import { ExtraServicesSection } from './components/ExtraServicesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CredentialsSection } from './components/CredentialsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { ConceptModal } from './components/ConceptModal';
import { FloatingChatWidget } from './components/FloatingChatWidget';
import { FreeHubPage } from './pages/FreeHubPage';
import { Currency, EstimatorServiceOption } from './data/siteData';

export type ThemeMode = 'light' | 'dark';

function isFreePath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/free';
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('juned-theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

function getInitialCurrency(): Currency {
  try {
    const saved = localStorage.getItem('juned-currency');
    if (saved === 'USD' || saved === 'INR') return saved;
  } catch {
    // Ignore storage access errors
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const lang = navigator.language || '';
    if (
      tz === 'Asia/Kolkata' ||
      tz === 'Asia/Calcutta' ||
      lang.toLowerCase().endsWith('-in')
    ) {
      return 'INR';
    }
  } catch {
    // Ignore Intl access errors
  }
  return 'USD';
}

export function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [currency, setCurrency] = useState<Currency>(getInitialCurrency);
  const [selectedService, setSelectedService] =
    useState<EstimatorServiceOption>('Multi-Page Site');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'concept' | 'call'>('concept');
  const [modalDefaultService, setModalDefaultService] =
    useState<EstimatorServiceOption>('Landing Page');

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const isFreeRoute = isFreePath(pathname);

  const handleNavigateHome = () => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
      setPathname('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateFree = () => {
    if (window.location.pathname !== '/free') {
      window.history.pushState({}, '', '/free');
      setPathname('/free');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('juned-theme', theme);
    } catch {
      // Ignore storage access errors
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#09090b' : '#f8fafc');
    }
  }, [theme]);

  const handleCurrencyChange = (nextCurrency: Currency) => {
    setCurrency(nextCurrency);
    try {
      localStorage.setItem('juned-currency', nextCurrency);
    } catch {
      // Ignore storage access errors
    }
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleOpenInquiryModal = (
    mode: 'concept' | 'call',
    service: EstimatorServiceOption = 'Landing Page'
  ) => {
    setModalMode(mode);
    setModalDefaultService(service);
    setModalOpen(true);
  };

  const handleSelectPackageForEstimator = (service: EstimatorServiceOption) => {
    setSelectedService(service);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-zinc-900 transition-colors duration-300 dark:bg-[#09090b] dark:text-zinc-100">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenInquiryModal={(mode) => handleOpenInquiryModal(mode)}
        isFreeRoute={isFreeRoute}
        onNavigateHome={handleNavigateHome}
      />

      {isFreeRoute ? (
        <main>
          <FreeHubPage onNavigateHome={handleNavigateHome} />
        </main>
      ) : (
        <main>
        <HeroSection
          onOpenConceptModal={() => handleOpenInquiryModal('concept', 'Landing Page')}
        />

        <BrandTrustBar />

        <WhyChooseMeSection
          onOpenConceptModal={() => handleOpenInquiryModal('concept', 'Landing Page')}
        />

        <PortfolioSection />

        <PricingSection
          currency={currency}
          onCurrencyChange={handleCurrencyChange}
          onSelectPackage={handleSelectPackageForEstimator}
          onBookStrategyCall={() =>
            handleOpenInquiryModal('call', 'Custom CRM/Web App')
          }
        />

        <ExtraServicesSection
          currency={currency}
          onSelectService={handleSelectPackageForEstimator}
        />

        <ExperienceSection />

        <CredentialsSection />

        <TestimonialsSection />

        <ContactSection
          currency={currency}
          onCurrencyChange={handleCurrencyChange}
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          onNavigateFree={handleNavigateFree}
        />
      </main>
      )}

      <ConceptModal
        isOpen={modalOpen}
        initialMode={modalMode}
        defaultService={modalDefaultService}
        onClose={() => setModalOpen(false)}
      />

      <FloatingChatWidget
        onOpenQuoteModal={() => handleOpenInquiryModal('call', 'Multi-Page Site')}
      />
    </div>
  );
}

export default App;
