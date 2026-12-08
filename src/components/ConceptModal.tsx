import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, CalendarCheck, MessageCircle, Mail, ArrowRight } from 'lucide-react';
import {
  EstimatorServiceOption,
  SERVICE_DROPDOWN_OPTIONS,
  SITE_META,
} from '../data/siteData';

interface ConceptModalProps {
  isOpen: boolean;
  initialMode: 'concept' | 'call';
  defaultService?: EstimatorServiceOption;
  onClose: () => void;
}

export const ConceptModal: React.FC<ConceptModalProps> = ({
  isOpen,
  initialMode,
  defaultService = 'Landing Page',
  onClose,
}) => {
  const [mode, setMode] = useState<'concept' | 'call'>(initialMode);
  const [businessNiche, setBusinessNiche] = useState('');
  const [contactName, setContactName] = useState('');
  const [service, setService] = useState<EstimatorServiceOption>(defaultService);
  const [channel, setChannel] = useState<'whatsapp' | 'email'>('whatsapp');

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, isOpen]);

  useEffect(() => {
    if (defaultService) setService(defaultService);
  }, [defaultService]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanBusiness = businessNiche.trim() || 'My Business';
    const cleanName = contactName.trim() || 'Prospective Client';

    const message =
      mode === 'concept'
        ? [
            `Hi Juned! I visited juned.pro and would like to claim a Free Homepage Concept (48–72 hr turnaround).`,
            ``,
            `• Name: ${cleanName}`,
            `• Business Name / Niche: ${cleanBusiness}`,
            `• Interested In: ${service}`,
          ].join('\n')
        : [
            `Hi Juned! I visited juned.pro and would like to Book a Free Demo / Strategy Call.`,
            ``,
            `• Name: ${cleanName}`,
            `• Business / Project Scope: ${cleanBusiness}`,
            `• Service Needed: ${service}`,
          ].join('\n');

    if (channel === 'whatsapp') {
      const waUrl = `https://wa.me/${SITE_META.whatsappNumberRaw}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } else {
      const subject =
        mode === 'concept'
          ? `Free Homepage Concept Request: ${cleanBusiness}`
          : `Strategy Call / Demo Booking: ${cleanBusiness}`;
      window.location.href = `mailto:${SITE_META.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-sm dark:bg-black/75"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22 }}
            className="glass-card relative z-10 w-full max-w-lg rounded-2xl p-6 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 cursor-pointer rounded-lg border border-slate-200 bg-white p-1.5 text-zinc-500 transition-colors hover:text-zinc-900 dark:border-[#27272a] dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Mode Switcher */}
            <div className="mb-5 inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-[#27272a] dark:bg-zinc-950">
              <button
                type="button"
                onClick={() => setMode('concept')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  mode === 'concept'
                    ? 'bg-gradient-to-r from-[#38bdf8] to-[#34d399] text-zinc-950'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Free Homepage Concept</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('call')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  mode === 'call'
                    ? 'bg-gradient-to-r from-[#38bdf8] to-[#34d399] text-zinc-950'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                <CalendarCheck className="h-3.5 w-3.5" />
                <span>Book Demo / Strategy Call</span>
              </button>
            </div>

            <h3 id="modal-title" className="text-xl font-bold text-zinc-900 dark:text-white">
              {mode === 'concept'
                ? 'Get a Custom Homepage Concept in 48–72 Hrs'
                : 'Book a Free 1-on-1 Demo & Strategy Call'}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {mode === 'concept'
                ? 'Tell me your business name or niche with no upfront commitment. Choose WhatsApp or Email to send directly to Juned.'
                : 'Share your scope below and connect immediately via WhatsApp or Email to lock in a discovery call.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="modal-name"
                  className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Your Name
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="e.g. Alex Carter"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-sky-500 focus:outline-none dark:border-[#27272a] dark:bg-zinc-950 dark:text-white dark:placeholder-zinc-600 dark:focus:border-[#38bdf8]"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-business"
                  className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Business Name &amp; Niche *
                </label>
                <input
                  id="modal-business"
                  type="text"
                  required
                  value={businessNiche}
                  onChange={(e) => setBusinessNiche(e.target.value)}
                  placeholder="e.g. Aura Skincare (D2C Cosmetics / Dubai Real Estate)"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-sky-500 focus:outline-none dark:border-[#27272a] dark:bg-zinc-950 dark:text-white dark:placeholder-zinc-600 dark:focus:border-[#38bdf8]"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-service"
                  className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Project Type
                </label>
                <select
                  id="modal-service"
                  value={service}
                  onChange={(e) => setService(e.target.value as EstimatorServiceOption)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-sky-500 focus:outline-none dark:border-[#27272a] dark:bg-zinc-950 dark:text-white dark:focus:border-[#38bdf8]"
                >
                  {SERVICE_DROPDOWN_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Preferred Channel
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setChannel('whatsapp')}
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                      channel === 'whatsapp'
                        ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:border-[#34d399]/60 dark:text-[#34d399]'
                        : 'border-slate-200 bg-slate-50 text-zinc-600 hover:text-zinc-950 dark:border-[#27272a] dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setChannel('email')}
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                      channel === 'email'
                        ? 'border-sky-500/60 bg-sky-500/15 text-sky-700 dark:border-[#38bdf8]/60 dark:text-[#38bdf8]'
                        : 'border-slate-200 bg-slate-50 text-zinc-600 hover:text-zinc-950 dark:border-[#27272a] dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                    }`}
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email</span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#38bdf8] to-[#34d399] px-5 py-3 text-sm font-bold text-zinc-950 shadow-lg shadow-[#38bdf8]/20 transition-all hover:brightness-110"
              >
                <span>
                  {channel === 'whatsapp'
                    ? 'Continue on WhatsApp'
                    : 'Open Pre-Filled Email'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
