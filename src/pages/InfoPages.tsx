import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  Mail,
  Copy,
  Check,
  Send,
  ExternalLink,
  Info,
  Instagram,
  Github,
  Linkedin,
  Download,
  Code2,
  BookOpen,
} from 'lucide-react';
import { SITE_META } from '../data/siteData';
import { SUPPORT_CONFIG } from '../data/freeHub';
import { Logo } from '../components/Logo';

export interface InfoNavHandlers {
  onNavigateHome: () => void;
  onNavigateFree: () => void;
  onNavigateAbout: () => void;
  onNavigatePrivacy: () => void;
  onNavigateContact: () => void;
}

const LAST_UPDATED = 'January 2, 2027';

function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const prevTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') ?? null;

    document.title = title;
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    window.scrollTo(0, 0);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc !== null) {
        metaDesc.setAttribute('content', prevDesc);
      }
    };
  }, [title, description]);
}

const InfoPageShell: React.FC<{
  badge: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  active: 'about' | 'privacy' | 'contact';
  nav: InfoNavHandlers;
  children: React.ReactNode;
}> = ({ badge, title, subtitle, icon, active, nav, children }) => {
  const handleLink = (e: React.MouseEvent, fn: () => void) => {
    e.preventDefault();
    fn();
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-hidden">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[320px] w-[620px] -translate-x-1/2 rounded-full opacity-20 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(52,211,153,0.3) 50%, transparent 80%)',
        }}
      />

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <a
          href="/"
          onClick={(e) => handleLink(e, nav.onNavigateHome)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-sky-400 hover:text-sky-700 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-[#38bdf8]/50 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </a>

        <header className="mt-6 border-b border-slate-200 pb-6 dark:border-zinc-800">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-[#38bdf8]">
            {icon}
            <span>{badge}</span>
          </div>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            {subtitle}
          </p>
        </header>

        <div className="mt-8 space-y-6">{children}</div>
      </div>

      {/* Shared Footer */}
      <footer className="mt-12 border-t border-slate-200/80 bg-white py-10 dark:border-[#27272a]/80 dark:bg-[#09090b]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <Logo showAvailability={false} />
            <p className="mt-2 text-xs text-zinc-500">
              Led by {SITE_META.ownerName} • {SITE_META.ownerTitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-600 dark:text-zinc-400">
            <a
              href="/"
              onClick={(e) => handleLink(e, nav.onNavigateHome)}
              className="hover:text-zinc-950 dark:hover:text-white"
            >
              Home
            </a>
            <a
              href="/free"
              onClick={(e) => handleLink(e, nav.onNavigateFree)}
              className="font-semibold text-sky-600 hover:text-sky-700 dark:text-[#38bdf8] dark:hover:text-[#34d399]"
            >
              Free AI &amp; Web Apps
            </a>
            <a
              href="/about"
              onClick={(e) => handleLink(e, nav.onNavigateAbout)}
              className={
                active === 'about'
                  ? 'font-semibold text-zinc-950 dark:text-white'
                  : 'hover:text-zinc-950 dark:hover:text-white'
              }
            >
              About Us
            </a>
            <a
              href="/privacy"
              onClick={(e) => handleLink(e, nav.onNavigatePrivacy)}
              className={
                active === 'privacy'
                  ? 'font-semibold text-zinc-950 dark:text-white'
                  : 'hover:text-zinc-950 dark:hover:text-white'
              }
            >
              Privacy Policy
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLink(e, nav.onNavigateContact)}
              className={
                active === 'contact'
                  ? 'font-semibold text-zinc-950 dark:text-white'
                  : 'hover:text-zinc-950 dark:hover:text-white'
              }
            >
              Contact Us
            </a>
          </div>

          <div className="font-mono text-[11px] text-zinc-500">
            © {new Date().getFullYear()} {SITE_META.brandName}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

// ============================================================================
// ABOUT US (/about)
// ============================================================================
export const AboutPage: React.FC<{ nav: InfoNavHandlers }> = ({ nav }) => {
  usePageMeta(
    'About Us | juned.pro — Juned Shaikh',
    'Learn about juned.pro, built by Senior Frontend Engineer Juned Shaikh: web development portfolio, free AI setup guides, open-source repositories, and downloadable starter kits.'
  );

  return (
    <InfoPageShell
      badge="About JunedPro"
      title="About Us"
      subtitle="Built and maintained directly by Juned Shaikh — combining enterprise frontend engineering with practical, free AI workflows and open-source starter kits."
      icon={<Info className="h-3.5 w-3.5" />}
      active="about"
      nav={nav}
    >
      <section className="glass-card rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">Our Purpose</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          <strong>juned.pro</strong> is the personal portfolio and resource hub of{' '}
          <strong>{SITE_META.ownerName}</strong> ({SITE_META.ownerTitle}), with 9+ years of
          experience building production websites, D2C e-commerce storefronts, and custom web
          applications for clients across India, the UAE, the US, and the UK.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          Alongside client engineering work, this site publishes free setup guides, open-source
          project links, and downloadable starter bundles on the{' '}
          <a
            href="/free"
            onClick={(e) => {
              e.preventDefault();
              nav.onNavigateFree();
            }}
            className="font-semibold text-sky-600 underline-offset-2 hover:underline dark:text-[#38bdf8]"
          >
            /free Resource Hub
          </a>{' '}
          so developers, creators, and students can build AI workflows and websites locally without
          unnecessary friction.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="glass-card rounded-2xl p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-[#38bdf8]">
            <BookOpen className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-sm font-bold text-zinc-900 dark:text-white">
            Free Setup Guides
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            Step-by-step documentation and prompts covering AI gateways, plugin setups, and video
            automation workflows, linked directly via Google Docs.
          </p>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <Download className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-sm font-bold text-zinc-900 dark:text-white">
            Static File Downloads
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            Curated starter kits and skill bundles delivered as static <code>.zip</code> downloads
            directly from this site.
          </p>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-[#34d399]">
            <Code2 className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-sm font-bold text-zinc-900 dark:text-white">
            Open-Source &amp; Client Builds
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            Public GitHub repositories you can inspect and self-host, alongside custom frontend and
            full-stack web projects.
          </p>
        </div>
      </div>

      <section className="glass-card rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
          File Handling Transparency (Uploads &amp; Conversions)
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          At this time, <strong>juned.pro is a static web application</strong> hosted on Cloudflare
          Pages. It does <strong>not</strong> include server-side file upload or online file
          conversion tools, and it does not ask you to upload personal documents to this website.
          Interactions on this site consist of browsing portfolio work and guides, opening external
          documentation or GitHub repositories, downloading static <code>.zip</code> starter kits,
          and launching your own email or messaging app when you choose to reach out.
        </p>
      </section>

      <section className="glass-card rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">Get in Touch</h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          Have feedback on a guide, found a broken link, or want to collaborate on a project?
          Reach out directly on our{' '}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              nav.onNavigateContact();
            }}
            className="font-semibold text-sky-600 underline-offset-2 hover:underline dark:text-[#38bdf8]"
          >
            Contact Us page
          </a>{' '}
          or email{' '}
          <a
            href={`mailto:${SITE_META.email}`}
            className="font-semibold text-sky-600 underline-offset-2 hover:underline dark:text-[#38bdf8]"
          >
            {SITE_META.email}
          </a>
          .
        </p>
      </section>
    </InfoPageShell>
  );
};

// ============================================================================
// PRIVACY POLICY (/privacy)
// ============================================================================
export const PrivacyPolicyPage: React.FC<{ nav: InfoNavHandlers }> = ({ nav }) => {
  usePageMeta(
    'Privacy Policy | juned.pro',
    'Privacy Policy for juned.pro covering browser storage, downloads, external links, analytics, Google AdSense advertising cookies, and how to manage your privacy choices.'
  );

  return (
    <InfoPageShell
      badge="Legal & Transparency"
      title="Privacy Policy"
      subtitle={`Last updated: ${LAST_UPDATED}. This policy explains how juned.pro actually handles information based on the live website implementation.`}
      icon={<ShieldCheck className="h-3.5 w-3.5" />}
      active="privacy"
      nav={nav}
    >
      <section className="glass-card space-y-3 rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">1. Who We Are</h2>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          This Privacy Policy applies to <strong>juned.pro</strong> (including{' '}
          <code>junedpro.pages.dev</code> and the <code>/free</code> resource hub), operated by{' '}
          <strong>{SITE_META.ownerName}</strong>. For any privacy questions, contact{' '}
          <a
            href={`mailto:${SITE_META.email}`}
            className="font-semibold text-sky-600 underline-offset-2 hover:underline dark:text-[#38bdf8]"
          >
            {SITE_META.email}
          </a>
          .
        </p>
      </section>

      <section className="glass-card space-y-3 rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
          2. Personal Information &amp; Contact Forms
        </h2>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          juned.pro does not require account registration and does not maintain a backend database of
          visitor accounts or form submissions.
        </p>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          When you use the Project Estimator, Inquiry Modal, or Contact Us form, the text you enter
          is formatted strictly inside your browser to open your own email client (via{' '}
          <code>mailto:</code>) or WhatsApp (via <code>wa.me</code>). Nothing is transmitted to or
          stored on a juned.pro database unless you choose to send that message through your email
          or messaging provider.
        </p>
      </section>

      <section className="glass-card space-y-3 rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
          3. Files, Uploads &amp; Downloads
        </h2>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          This website currently serves <strong>static downloadable starter kits</strong> (such as{' '}
          <code>.zip</code> bundles listed on <code>/free</code>) hosted directly as static assets
          on Cloudflare Pages.
        </p>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          juned.pro does <strong>not</strong> currently include server-side file upload or file
          conversion features. No user files are uploaded to, processed on, or stored on a juned.pro
          server through this website. If you later run any downloaded open-source script or local
          AI kit on your own computer, processing happens locally on your own machine under the
          terms of whichever third-party tools or APIs you choose to connect.
        </p>
      </section>

      <section className="glass-card space-y-3 rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
          4. Local Browser Storage &amp; Preferences
        </h2>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          The website stores two simple preference values in your browser&apos;s{' '}
          <code>localStorage</code> to improve your experience. These values stay on your device:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-zinc-600 dark:text-zinc-300">
          <li>
            <code>juned-theme</code> — remembers whether you selected light or dark mode.
          </li>
          <li>
            <code>juned-currency</code> — remembers your preferred display currency (<code>USD</code>{' '}
            or <code>INR</code>) in the pricing and estimator sections.
          </li>
        </ul>
      </section>

      <section className="glass-card space-y-3 rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
          5. Analytics &amp; Hosting Logs
        </h2>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          There is no Google Analytics or similar third-party behavioral tracking script embedded in
          this site&apos;s application source code.
        </p>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          This site is hosted on <strong>Cloudflare Pages</strong>, which may process standard
          network/security logs (such as IP address, browser type, requested URL, and timestamp) to
          deliver and protect the site. If Cloudflare Web Analytics is enabled in the hosting
          dashboard, it provides aggregate, cookieless usage metrics without tracking individuals
          across websites.
        </p>
      </section>

      <section className="glass-card space-y-3 rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
          6. Google AdSense &amp; Advertising Cookies
        </h2>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          This website includes the Google AdSense script (
          <code>pagead2.googlesyndication.com</code>) for site verification and potential future
          advertising.
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          <li>
            Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s
            prior visits to this website or other websites.
          </li>
          <li>
            Google&apos;s use of advertising cookies enables it and its partners to serve ads to
            users based on their visit to this site and/or other sites on the Internet.
          </li>
          <li>
            Users may opt out of personalized advertising by visiting{' '}
            <a
              href="https://adssettings.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-sky-600 underline-offset-2 hover:underline dark:text-[#38bdf8]"
            >
              <span>Google Ads Settings</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            .
          </li>
          <li>
            You can also learn more about how Google uses cookies in advertising at{' '}
            <a
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sky-600 underline-offset-2 hover:underline dark:text-[#38bdf8]"
            >
              policies.google.com/technologies/ads
            </a>{' '}
            or opt out of some third-party vendors&apos; uses of cookies for personalized
            advertising at{' '}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sky-600 underline-offset-2 hover:underline dark:text-[#38bdf8]"
            >
              aboutads.info/choices
            </a>
            .
          </li>
        </ul>
      </section>

      <section className="glass-card space-y-3 rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
          7. Third-Party Services &amp; External Links
        </h2>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          juned.pro uses or links to the following external services, each governed by its own
          privacy policy:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-zinc-600 dark:text-zinc-300">
          <li>
            <strong>Cloudflare Pages</strong> — website hosting and static asset delivery.
          </li>
          <li>
            <strong>Google Fonts</strong> — web fonts loaded from <code>fonts.googleapis.com</code>{' '}
            and <code>fonts.gstatic.com</code>.
          </li>
          <li>
            <strong>Google AdSense</strong> — verification and advertising services (as described in
            Section 6).
          </li>
          <li>
            <strong>External Resources</strong> — Google Docs setup guides, GitHub repositories,
            Instagram, LinkedIn, WhatsApp, and optional voluntary UPI payment links (
            <code>upi://pay</code>) handled entirely by your own UPI app.
          </li>
        </ul>
      </section>

      <section className="glass-card space-y-3 rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
          8. Your Privacy Choices
        </h2>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          Depending on your browser and location, you can control your data directly by:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-zinc-600 dark:text-zinc-300">
          <li>Blocking or deleting cookies in your browser settings.</li>
          <li>
            Clearing site data / <code>localStorage</code> to remove saved theme and currency
            preferences.
          </li>
          <li>
            Managing personalized advertising preferences through{' '}
            <a
              href="https://adssettings.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sky-600 underline-offset-2 hover:underline dark:text-[#38bdf8]"
            >
              Google Ads Settings
            </a>
            .
          </li>
          <li>
            Emailing{' '}
            <a
              href={`mailto:${SITE_META.email}`}
              className="font-semibold text-sky-600 underline-offset-2 hover:underline dark:text-[#38bdf8]"
            >
              {SITE_META.email}
            </a>{' '}
            with any questions, concerns, or requests regarding information you sent us directly by
            email.
          </li>
        </ul>
        <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
          We may update this Privacy Policy from time to time as features or third-party services
          change. Any updates will be reflected by the &ldquo;Last updated&rdquo; date above.
        </p>
      </section>
    </InfoPageShell>
  );
};

// ============================================================================
// CONTACT US (/contact)
// ============================================================================
export const ContactPage: React.FC<{ nav: InfoNavHandlers }> = ({ nav }) => {
  usePageMeta(
    'Contact Us | juned.pro',
    'Contact Juned Shaikh at juned.pro via email or direct message for questions about guides, website feedback, collaborations, or project inquiries.'
  );

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('General Question / Feedback');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_META.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and message before continuing.');
      return;
    }
    setError('');
    const body = [`Name: ${name.trim()}`, '', message.trim()].join('\n');
    const mailUrl = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
      `[juned.pro] ${subject}`
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailUrl;
  };

  return (
    <InfoPageShell
      badge="Direct Support"
      title="Contact Us"
      subtitle="Questions about a free guide, broken link, privacy inquiry, or web project? Reach out directly using email or the form below."
      icon={<Mail className="h-3.5 w-3.5" />}
      active="contact"
      nav={nav}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="glass-card flex flex-col justify-between gap-4 rounded-2xl p-6">
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-[#38bdf8]">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-base font-bold text-zinc-900 dark:text-white">Email</h2>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              Best for feedback, collaborations, privacy requests, and project inquiries.
            </p>
            <a
              href={`mailto:${SITE_META.email}`}
              className="mt-3 block break-all font-mono text-sm font-semibold text-sky-600 hover:underline dark:text-[#38bdf8]"
            >
              {SITE_META.email}
            </a>
          </div>
          <div className="flex items-center gap-2 border-t border-slate-200/70 pt-3 dark:border-zinc-800">
            <a
              href={`mailto:${SITE_META.email}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] px-3.5 py-2 text-xs font-bold text-zinc-950"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Send Email</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-sky-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="glass-card flex flex-col justify-between gap-4 rounded-2xl p-6">
          <div>
            <h2 className="text-base font-bold text-zinc-900 dark:text-white">
              Official Profiles
            </h2>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              Follow updates, open-source releases, or send a direct message.
            </p>
            <div className="mt-4 space-y-2.5">
              <a
                href={SUPPORT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-sky-400 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200"
              >
                <span className="inline-flex items-center gap-2">
                  <Instagram className="h-4 w-4 text-sky-600 dark:text-[#38bdf8]" />
                  Instagram (@junedpro.dev)
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
              </a>
              <a
                href={SUPPORT_CONFIG.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-sky-400 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="h-4 w-4 text-sky-600 dark:text-[#38bdf8]" />
                  GitHub (JUNEDSK)
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
              </a>
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-sky-400 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200"
              >
                <span className="inline-flex items-center gap-2">
                  <Linkedin className="h-4 w-4 text-sky-600 dark:text-[#38bdf8]" />
                  LinkedIn (Juned Shaikh)
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">Send a Message</h2>
        <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
          This form formats your message in your browser and opens your email app addressed to{' '}
          <code>{SITE_META.email}</code>. No data is stored on our server.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-slate-200"
            >
              Your Name *
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="Your name"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-[#1e2638] dark:text-white dark:placeholder-slate-400 dark:focus:border-[#38bdf8]"
            />
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-slate-200"
            >
              Topic
            </label>
            <select
              id="contact-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-[#1e2638] dark:text-white dark:focus:border-[#38bdf8]"
            >
              <option value="General Question / Feedback">General Question / Feedback</option>
              <option value="Guide or Download Issue">Guide or Download Issue</option>
              <option value="Collaboration / Open Source">Collaboration / Open Source</option>
              <option value="Privacy Inquiry">Privacy Inquiry</option>
              <option value="Web / App Project Inquiry">Web / App Project Inquiry</option>
            </select>
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-slate-200"
          >
            Message *
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (error) setError('');
            }}
            placeholder="Write your question, feedback, or project details..."
            className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-[#1e2638] dark:text-white dark:placeholder-slate-400 dark:focus:border-[#38bdf8]"
          />
        </div>

        {error && (
          <p className="mt-2.5 text-xs font-medium text-rose-600 dark:text-rose-400">{error}</p>
        )}

        <button
          type="submit"
          className="cta-sheen mt-5 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] px-5 py-2.5 text-sm font-bold text-zinc-950 shadow-md shadow-[#38bdf8]/20 transition-all hover:brightness-110"
        >
          <Send className="h-4 w-4" />
          <span>Open Email Draft</span>
        </button>
      </form>
    </InfoPageShell>
  );
};
