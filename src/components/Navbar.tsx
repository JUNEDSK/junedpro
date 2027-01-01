import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Sparkles, ArrowUpRight, HeartHandshake } from 'lucide-react';
import { Logo } from './Logo';
import type { ThemeMode } from '../App';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenInquiryModal: (mode: 'concept' | 'call') => void;
  isFreeRoute?: boolean;
  isInfoRoute?: boolean;
  activeInfoRoute?: '/about' | '/privacy' | '/contact';
  onNavigateHome?: () => void;
  onNavigateFree?: () => void;
  onNavigateAbout?: () => void;
  onNavigatePrivacy?: () => void;
  onNavigateContact?: () => void;
}

const NAV_LINKS = [
  { id: 'why-choose-me', label: 'Why Me', href: '#why-choose-me' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'pricing', label: 'Pricing', href: '#pricing' },
  { id: 'services-extra', label: 'Services', href: '#services-extra' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'credentials', label: 'Credentials', href: '#credentials' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

const FREE_NAV_LINKS = [
  { id: 'guides', label: 'Guides', href: '#guides' },
  { id: 'saas', label: 'My SaaS', href: '#saas' },
  { id: 'tools', label: 'Tools', href: '#tools' },
  { id: 'support', label: 'Support', href: '#support' },
];

const INFO_NAV_LINKS = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'free', label: 'Free Guides', href: '/free' },
  { id: 'about', label: 'About Us', href: '/about' },
  { id: 'privacy', label: 'Privacy Policy', href: '/privacy' },
  { id: 'contact', label: 'Contact Us', href: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenInquiryModal,
  isFreeRoute = false,
  isInfoRoute = false,
  activeInfoRoute,
  onNavigateHome,
  onNavigateFree,
  onNavigateAbout,
  onNavigatePrivacy,
  onNavigateContact,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);

      // Scroll-spy: highlight the section currently in view
      if (isInfoRoute) return;
      const scrollMarker = window.scrollY + 140;
      const linksToWatch = isFreeRoute ? FREE_NAV_LINKS : NAV_LINKS;
      let current = '';

      for (const link of linksToWatch) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollMarker) {
          current = link.id;
        }
      }

      // If scrolled to the very bottom, highlight last section
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = isFreeRoute ? 'support' : 'contact';
      }

      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isFreeRoute, isInfoRoute]);

  const handleInfoNavClick = (e: React.MouseEvent, id: string) => {
    const map: Record<string, (() => void) | undefined> = {
      home: onNavigateHome,
      free: onNavigateFree,
      about: onNavigateAbout,
      privacy: onNavigatePrivacy,
      contact: onNavigateContact,
    };
    const handler = map[id];
    if (handler) {
      e.preventDefault();
      handler();
    }
  };

  const isDark = theme === 'dark';

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/90 bg-white/90 shadow-sm shadow-slate-900/5 backdrop-blur-xl dark:border-[#27272a]/90 dark:bg-[#09090b]/90 dark:shadow-lg dark:shadow-black/40'
          : 'border-b border-transparent bg-white/70 backdrop-blur-md dark:bg-[#09090b]/65'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Minimal Brand Logo */}
        <Logo
          showAvailability={false}
          href={isFreeRoute || isInfoRoute ? '/' : '#top'}
          onNavigate={
            (isFreeRoute || isInfoRoute) && onNavigateHome
              ? (e) => {
                  e.preventDefault();
                  onNavigateHome();
                }
              : undefined
          }
        />

        {/* Center: Clean Single-Line Navigation Links with Scroll-Spy & Hover Pill */}
        <nav
          className="hidden items-center gap-1 lg:flex xl:gap-1.5"
          aria-label={
            isInfoRoute
              ? 'Site information navigation'
              : isFreeRoute
                ? 'Free resource navigation'
                : 'Primary navigation'
          }
          onMouseLeave={() => setHoveredSection(null)}
        >
          {(isInfoRoute ? INFO_NAV_LINKS : isFreeRoute ? FREE_NAV_LINKS : NAV_LINKS).map((link) => {
            const isActive = isInfoRoute
              ? activeInfoRoute === link.href
              : activeSection === link.id;
            const isHovered = hoveredSection === link.id;
            const showHighlight = isHovered || (hoveredSection === null && isActive);

            return (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHoveredSection(link.id)}
                onClick={(e) => {
                  if (isInfoRoute) {
                    handleInfoNavClick(e, link.id);
                  } else {
                    setActiveSection(link.id);
                  }
                }}
                className={`relative rounded-lg px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors xl:px-3 xl:text-[13px] ${
                  isActive || isHovered
                    ? 'text-sky-700 dark:text-[#38bdf8]'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {showHighlight && (
                  <motion.span
                    layoutId="navHighlightPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg border border-sky-400/35 bg-sky-500/10 dark:border-[#38bdf8]/35 dark:bg-[#38bdf8]/12"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right: Theme Toggle + CTA */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-zinc-700 transition-all hover:border-sky-400/60 hover:bg-slate-50 hover:text-zinc-950 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-[#38bdf8]/50 dark:hover:text-white"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-sky-600" />
            )}
          </button>

          {isFreeRoute ? (
            <a
              href="#support"
              onClick={() => setActiveSection('support')}
              className="cta-sheen group inline-flex h-9 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] px-4 text-xs font-bold tracking-wide text-zinc-950 shadow-md shadow-sky-500/20 ring-1 ring-inset ring-white/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-400/30 active:translate-y-0"
            >
              <HeartHandshake className="h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110" />
              <span>Help Me Grow</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenInquiryModal('call')}
              className="cta-sheen group inline-flex h-9 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] px-4 text-xs font-bold tracking-wide text-zinc-950 shadow-md shadow-sky-500/20 ring-1 ring-inset ring-white/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-400/30 active:translate-y-0"
            >
              <Sparkles className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
              <span>Get a Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          )}
        </div>

        {/* Mobile Controls: Theme Toggle + Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-zinc-700 transition-colors hover:text-zinc-950 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-300 dark:hover:text-white md:hidden"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-sky-600" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-zinc-700 transition-colors hover:text-zinc-950 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-300 dark:hover:text-white"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-slate-200 bg-white/95 backdrop-blur-xl dark:border-[#27272a] dark:bg-[#09090b]/95 lg:hidden"
          >
            <div className="space-y-1 px-4 pt-3 pb-5">
              {(isInfoRoute ? INFO_NAV_LINKS : isFreeRoute ? FREE_NAV_LINKS : NAV_LINKS).map((link) => {
                const isActive = isInfoRoute
                  ? activeInfoRoute === link.href
                  : activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      if (isInfoRoute) {
                        handleInfoNavClick(e, link.id);
                      } else {
                        setActiveSection(link.id);
                      }
                      setMobileMenuOpen(false);
                    }}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-sky-500/10 text-sky-700 dark:bg-[#38bdf8]/15 dark:text-[#38bdf8]'
                        : 'text-zinc-700 hover:bg-slate-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-[#111114] dark:hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <div className="mt-4 border-t border-slate-200 pt-4 dark:border-[#27272a]">
                {isFreeRoute ? (
                  <a
                    href="#support"
                    onClick={() => {
                      setActiveSection('support');
                      setMobileMenuOpen(false);
                    }}
                    className="cta-sheen group inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] px-4 text-sm font-bold text-zinc-950 shadow-md shadow-sky-500/20"
                  >
                    <HeartHandshake className="h-4 w-4" />
                    <span>Help Me Grow</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenInquiryModal('call');
                    }}
                    className="cta-sheen group inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] px-4 text-sm font-bold text-zinc-950 shadow-md shadow-sky-500/20"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Get a Quote</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
