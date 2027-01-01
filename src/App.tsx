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
import { AboutPage, PrivacyPolicyPage, ContactPage, InfoNavHandlers } from './pages/InfoPages';
import { Currency, EstimatorServiceOption } from './data/siteData';

export type ThemeMode = 'light' | 'dark';
type AppRoute = '/' | '/free' | '/about' | '/privacy' | '/contact';

function normalizeRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/free') return '/free';
  if (normalized === '/about') return '/about';
  if (normalized === '/privacy') return '/privacy';
  if (normalized === '/contact') return '/contact';
  return '/';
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

  const route = normalizeRoute(pathname);
  const isFreeRoute = route === '/free';
  const isInfoRoute = route === '/about' || route === '/privacy' || route === '/contact';

  const navigateTo = (target: AppRoute) => {
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
      setPathname(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const infoNav: InfoNavHandlers = {
    onNavigateHome: () => navigateTo('/'),
    onNavigateFree: () => navigateTo('/free'),
    onNavigateAbout: () => navigateTo('/about'),
    onNavigatePrivacy: () => navigateTo('/privacy'),
    onNavigateContact: () => navigateTo('/contact'),
  };

  const handleNavigateHome = infoNav.onNavigateHome;
  const handleNavigateFree = infoNav.onNavigateFree;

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
        isInfoRoute={isInfoRoute}
        onNavigateHome={handleNavigateHome}
        onNavigateFree={handleNavigateFree}
        onNavigateAbout={infoNav.onNavigateAbout}
        onNavigatePrivacy={infoNav.onNavigatePrivacy}
        onNavigateContact={infoNav.onNavigateContact}
        activeInfoRoute={isInfoRoute ? route : undefined}
      />

      {route === '/free' ? (
        <main>
          <FreeHubPage
            onNavigateHome={handleNavigateHome}
            onNavigateAbout={infoNav.onNavigateAbout}
            onNavigatePrivacy={infoNav.onNavigatePrivacy}
            onNavigateContact={infoNav.onNavigateContact}
          />
        </main>
      ) : route === '/about' ? (
        <main>
          <AboutPage nav={infoNav} />
        </main>
      ) : route === '/privacy' ? (
        <main>
          <PrivacyPolicyPage nav={infoNav} />
        </main>
      ) : route === '/contact' ? (
        <main>
          <ContactPage nav={infoNav} />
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
          onNavigateAbout={infoNav.onNavigateAbout}
          onNavigatePrivacy={infoNav.onNavigatePrivacy}
          onNavigateContact={infoNav.onNavigateContact}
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
