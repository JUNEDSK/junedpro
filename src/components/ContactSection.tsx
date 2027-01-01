import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MessageCircle,
  Instagram,
  Linkedin,
  Copy,
  Check,
  Send,
  ArrowUpRight,
  Calculator,
} from 'lucide-react';
import {
  Currency,
  EstimatorServiceOption,
  SERVICE_DROPDOWN_OPTIONS,
  SITE_META,
} from '../data/siteData';
import { Logo } from './Logo';
import { MobileAutoSlider } from './MobileAutoSlider';

interface ContactSectionProps {
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  selectedService: EstimatorServiceOption;
  onServiceChange: (service: EstimatorServiceOption) => void;
  onNavigateFree?: () => void;
  onNavigateAbout?: () => void;
  onNavigatePrivacy?: () => void;
  onNavigateContact?: () => void;
}

const SERVICE_ESTIMATE_MAP: Record<
  EstimatorServiceOption,
  { usd: string; inr: string }
> = {
  'Landing Page': { usd: '$299', inr: '₹7,999' },
  'Multi-Page Site': { usd: '$599', inr: '₹14,999' },
  'E-Commerce Without Products': { usd: '$749', inr: '₹19,999' },
  'E-Commerce With Products': { usd: '$1,099', inr: '₹27,999' },
  'Custom CRM/Web App': { usd: 'Custom Scope (Call to Discuss)', inr: 'Custom Scope (Call to Discuss)' },
  'iOS/Android Mobile App': { usd: 'Starting $1,499', inr: 'Starting ₹39,999' },
};

export const ContactSection: React.FC<ContactSectionProps> = ({
  currency,
  onCurrencyChange,
  selectedService,
  onServiceChange,
  onNavigateFree,
  onNavigateAbout,
  onNavigatePrivacy,
  onNavigateContact,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [businessUrl, setBusinessUrl] = useState('');
  const [notes, setNotes] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${SITE_META.email}`;
    }
  };

  const estimatedPrice =
    currency === 'USD'
      ? SERVICE_ESTIMATE_MAP[selectedService].usd
      : SERVICE_ESTIMATE_MAP[selectedService].inr;

  const buildFormattedMessage = () => {
    const cleanName = name.trim() || 'Prospective Client';
    const cleanBusiness = businessUrl.trim() || 'Not provided yet';
    const cleanNotes = notes.trim() || 'Looking for timeline, homepage concept & next steps.';
    return [
      `Hi Juned, I visited juned.pro and would like to start a project inquiry.`,
      ``,
      `• Name: ${cleanName}`,
      `• Business / Website: ${cleanBusiness}`,
      `• Service Needed: ${selectedService}`,
      `• Budget Currency: ${currency} (Est. ${estimatedPrice}, Domain & hosting excluded)`,
      `• Project Notes: ${cleanNotes}`,
    ].join('\n');
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setNameError('Please enter your name so we can personalize your brief.');
      return;
    }
    setNameError('');
    const message = buildFormattedMessage();
    const waUrl = `https://wa.me/${SITE_META.whatsappNumberRaw}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleSendEmail = () => {
    if (!name.trim()) {
      setNameError('Please enter your name before sending via email.');
      return;
    }
    setNameError('');
    const message = buildFormattedMessage();
    const subject = `Project Inquiry via juned.pro: ${selectedService} (${name.trim()})`;
    const mailUrl = `mailto:${SITE_META.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    window.location.href = mailUrl;
  };

  return (
    <>
      <section
        id="contact"
        className="relative overflow-hidden border-t border-slate-200 bg-slate-100/80 py-10 dark:border-zinc-800 dark:bg-[#0d111a] sm:py-16"
      >
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[130px]"
          style={{
            background:
              'radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(52,211,153,0.3) 50%, transparent 80%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-[#34d399]">
              <Calculator className="h-3.5 w-3.5" />
              <span>Direct Consultation &amp; Estimator</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              Ready to Launch? Let&apos;s Build Something Exceptional.
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              Reach out directly via Email, WhatsApp, Instagram, or LinkedIn, or configure your
              project brief below to launch a pre-formatted message in one click.
            </p>
          </motion.div>

          <div className="mt-8 space-y-6 sm:mt-10">
            {/* Top Row: Mobile Slider + iPad/Desktop 4 Cards in 1 Row */}
            {(() => {
              const contactCards = [
                <div
                  key="email"
                  className="glass-card flex h-full flex-col justify-between gap-3 rounded-2xl p-5 transition-colors hover:border-sky-400/60 dark:hover:border-[#38bdf8]/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sky-600 dark:border-[#27272a] dark:bg-zinc-900 dark:text-[#38bdf8]">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] text-zinc-500 uppercase">Email</div>
                        <a
                          href={`mailto:${SITE_META.email}`}
                          className="block truncate text-sm font-semibold text-zinc-900 hover:text-sky-600 dark:text-white dark:hover:text-[#38bdf8]"
                        >
                          {SITE_META.email}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-slate-200/70 pt-3 dark:border-[#27272a]/70">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-slate-300 hover:text-zinc-950 dark:border-[#27272a] dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:text-white"
                      aria-label="Copy email address"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-[#34d399]" />
                          <span className="text-emerald-600 dark:text-[#34d399]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                    <a
                      href={`mailto:${SITE_META.email}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:text-sky-700 dark:text-[#38bdf8]"
                      aria-label="Send email"
                    >
                      <span>Email</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>,

                <a
                  key="whatsapp"
                  href={SITE_META.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card group flex h-full flex-col justify-between gap-3 rounded-2xl p-5 transition-all hover:border-emerald-500/60 dark:hover:border-[#34d399]/50"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:border-[#34d399]/30 dark:text-[#34d399]">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] text-zinc-500 uppercase">
                        WhatsApp Direct
                      </div>
                      <div className="truncate text-sm font-semibold text-zinc-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-[#34d399]">
                        {SITE_META.whatsappNumberDisplay}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-200/70 pt-3 dark:border-[#27272a]/70">
                    <span className="text-xs font-medium text-zinc-500">Instant Reply</span>
                    <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:border-[#34d399]/30 dark:text-[#34d399]">
                      <span>Chat Now</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </a>,

                <a
                  key="instagram"
                  href={SITE_META.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card group flex h-full flex-col justify-between gap-3 rounded-2xl p-5 transition-all hover:border-sky-400/60 dark:hover:border-[#38bdf8]/45"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sky-600 dark:border-[#27272a] dark:bg-zinc-900 dark:text-[#38bdf8]">
                      <Instagram className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] text-zinc-500 uppercase">Instagram</div>
                      <div className="truncate text-sm font-semibold text-zinc-900 group-hover:text-sky-600 dark:text-white dark:group-hover:text-[#38bdf8]">
                        {SITE_META.instagramHandle}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-200/70 pt-3 dark:border-[#27272a]/70">
                    <span className="text-xs font-medium text-zinc-500">Follow &amp; DM</span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-700 group-hover:text-sky-600 dark:text-zinc-300 dark:group-hover:text-[#38bdf8]">
                      <span>Open Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>,

                <a
                  key="linkedin"
                  href={SITE_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card group flex h-full flex-col justify-between gap-3 rounded-2xl p-5 transition-all hover:border-sky-400/60 dark:hover:border-[#38bdf8]/45"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sky-600 dark:border-[#27272a] dark:bg-zinc-900 dark:text-[#38bdf8]">
                      <Linkedin className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] text-zinc-500 uppercase">LinkedIn</div>
                      <div className="truncate text-sm font-semibold text-zinc-900 group-hover:text-sky-600 dark:text-white dark:group-hover:text-[#38bdf8]">
                        {SITE_META.linkedinLabel}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-200/70 pt-3 dark:border-[#27272a]/70">
                    <span className="text-xs font-medium text-zinc-500">Connect</span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-700 group-hover:text-sky-600 dark:text-zinc-300 dark:group-hover:text-[#38bdf8]">
                      <span>View Network</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>,
              ];

              return (
                <>
                  <MobileAutoSlider label="Direct contact options">
                    {contactCards}
                  </MobileAutoSlider>
                  <div className="hidden grid-cols-1 gap-4 md:grid md:grid-cols-2 lg:grid-cols-4">
                    {contactCards}
                  </div>
                </>
              );
            })()}

            {/* Full-Width Interactive Quick Project Estimator Form */}
            <div className="w-full">
              <form
                onSubmit={handleSendWhatsApp}
                className="rounded-2xl border border-slate-200/95 bg-white/95 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/80 dark:bg-gradient-to-b dark:from-[#171e2e] dark:to-[#111623] dark:shadow-[0_24px_60px_-16px_rgba(0,0,0,0.75)] sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-700/70">
                  <div>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                      Quick Project Estimator
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-600 dark:text-slate-300">
                      Formats a ready-to-send WhatsApp or Email brief in one click, 100% instant.
                    </p>
                  </div>
                  <div className="rounded-xl border border-sky-500/35 bg-sky-500/10 px-3.5 py-1.5 text-right dark:border-[#38bdf8]/40 dark:bg-[#38bdf8]/15">
                    <div className="font-mono text-[10px] text-zinc-600 uppercase dark:text-slate-300">
                      Est. Package
                    </div>
                    <div className="font-mono text-sm font-bold text-sky-700 dark:text-[#38bdf8]">
                      {estimatedPrice}
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="est-name"
                      className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-slate-200"
                    >
                      Your Name *
                    </label>
                    <input
                      id="est-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (nameError) setNameError('');
                      }}
                      placeholder="e.g. Sarah Jenkins"
                      aria-invalid={Boolean(nameError)}
                      className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none dark:bg-[#1e2638] dark:text-white dark:placeholder-slate-400 dark:focus:bg-[#252f45] ${
                        nameError
                          ? 'border-rose-500 focus:border-rose-500 dark:border-rose-400'
                          : 'border-slate-300 focus:border-sky-500 dark:border-slate-700 dark:focus:border-[#38bdf8]'
                      }`}
                    />
                    {nameError && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {nameError}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="est-business"
                      className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-slate-200"
                    >
                      Business / Website URL
                    </label>
                    <input
                      id="est-business"
                      type="text"
                      value={businessUrl}
                      onChange={(e) => setBusinessUrl(e.target.value)}
                      placeholder="e.g. Acme Dental / acme.com"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-[#1e2638] dark:text-white dark:placeholder-slate-400 dark:focus:border-[#38bdf8] dark:focus:bg-[#252f45]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="est-service"
                      className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-slate-200"
                    >
                      Service Needed
                    </label>
                    <select
                      id="est-service"
                      value={selectedService}
                      onChange={(e) =>
                        onServiceChange(e.target.value as EstimatorServiceOption)
                      }
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-[#1e2638] dark:text-white dark:focus:border-[#38bdf8] dark:focus:bg-[#252f45]"
                    >
                      {SERVICE_DROPDOWN_OPTIONS.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-white text-zinc-900 dark:bg-[#1e2638] dark:text-white"
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-slate-200">
                      Region &amp; Currency
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-300 bg-slate-100 p-1 dark:border-slate-700 dark:bg-[#1e2638]">
                      <button
                        type="button"
                        onClick={() => onCurrencyChange('USD')}
                        className={`cursor-pointer rounded-lg py-1.5 text-[11px] font-semibold transition-all ${
                          currency === 'USD'
                            ? 'bg-gradient-to-r from-[#38bdf8] to-[#34d399] text-zinc-950'
                            : 'text-zinc-600 hover:text-zinc-950 dark:text-slate-300 dark:hover:text-white'
                        }`}
                      >
                        US / UK / Gulf ($)
                      </button>
                      <button
                        type="button"
                        onClick={() => onCurrencyChange('INR')}
                        className={`cursor-pointer rounded-lg py-1.5 text-[11px] font-semibold transition-all ${
                          currency === 'INR'
                            ? 'bg-gradient-to-r from-[#38bdf8] to-[#34d399] text-zinc-950'
                            : 'text-zinc-600 hover:text-zinc-950 dark:text-slate-300 dark:hover:text-white'
                        }`}
                      >
                        India (₹)
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="est-notes"
                    className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-slate-200"
                  >
                    Brief Notes &amp; Goals
                  </label>
                  <textarea
                    id="est-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your target launch date, reference sites you like, or key features..."
                    className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-[#1e2638] dark:text-white dark:placeholder-slate-400 dark:focus:border-[#38bdf8] dark:focus:bg-[#252f45]"
                  />
                </div>

                <p className="mt-2.5 font-mono text-[11px] text-zinc-500">
                  * Prices exclude third-party domain &amp; hosting
                </p>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="submit"
                    className="cta-sheen inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] px-5 py-3 text-sm font-bold text-zinc-950 shadow-md shadow-[#38bdf8]/20 transition-all hover:brightness-110"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Brief via WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSendEmail}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition-all hover:border-slate-300 hover:bg-slate-50 dark:border-[#27272a] dark:bg-zinc-900 dark:text-white dark:hover:border-zinc-500 dark:hover:bg-zinc-800"
                  >
                    <Send className="h-4 w-4 text-sky-600 dark:text-[#38bdf8]" />
                    <span>Send Brief via Email</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-10 dark:border-[#27272a]/80 dark:bg-[#09090b]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <Logo showAvailability={false} />
            <p className="mt-2 text-xs text-zinc-500">
              Led by {SITE_META.ownerName} • {SITE_META.ownerTitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-600 dark:text-zinc-400">
            <a href="#work" className="hover:text-zinc-950 dark:hover:text-white">
              Work
            </a>
            <a href="#pricing" className="hover:text-zinc-950 dark:hover:text-white">
              Pricing
            </a>
            <a href="#experience" className="hover:text-zinc-950 dark:hover:text-white">
              Experience
            </a>
            <a href="#reviews" className="hover:text-zinc-950 dark:hover:text-white">
              Reviews
            </a>
            <a href="#contact" className="hover:text-zinc-950 dark:hover:text-white">
              Contact
            </a>
            <a
              href="/free"
              onClick={
                onNavigateFree
                  ? (e) => {
                      e.preventDefault();
                      onNavigateFree();
                    }
                  : undefined
              }
              className="font-semibold text-sky-600 hover:text-sky-700 dark:text-[#38bdf8] dark:hover:text-[#34d399]"
            >
              Free AI &amp; Web Apps
            </a>
            <a
              href="/about"
              onClick={
                onNavigateAbout
                  ? (e) => {
                      e.preventDefault();
                      onNavigateAbout();
                    }
                  : undefined
              }
              className="hover:text-zinc-950 dark:hover:text-white"
            >
              About Us
            </a>
            <a
              href="/privacy"
              onClick={
                onNavigatePrivacy
                  ? (e) => {
                      e.preventDefault();
                      onNavigatePrivacy();
                    }
                  : undefined
              }
              className="hover:text-zinc-950 dark:hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="/contact"
              onClick={
                onNavigateContact
                  ? (e) => {
                      e.preventDefault();
                      onNavigateContact();
                    }
                  : undefined
              }
              className="hover:text-zinc-950 dark:hover:text-white"
            >
              Contact Us
            </a>
          </div>

          <div className="font-mono text-[11px] text-zinc-500">
            © {new Date().getFullYear()} {SITE_META.brandName}. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
};
