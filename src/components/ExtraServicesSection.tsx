import React from 'react';
import { motion } from 'framer-motion';
import {
  Smartphone,
  Figma,
  Mail,
  Gauge,
  ArrowRight,
  Cpu,
  CheckCircle2,
  MousePointer2,
  Sparkles,
} from 'lucide-react';
import { Currency, EXTRA_SERVICES, EstimatorServiceOption } from '../data/siteData';
import { MobileAutoSlider } from './MobileAutoSlider';

interface ExtraServicesSectionProps {
  currency: Currency;
  onSelectService: (service: EstimatorServiceOption) => void;
}

const SERVICE_META: Record<
  string,
  { tag: string; accentOrb: string; ringBorder: string }
> = {
  'mobile-app': {
    tag: 'iOS & Android Apps',
    accentOrb: 'bg-sky-400/20 dark:bg-[#38bdf8]/15',
    ringBorder: 'border-sky-500/15 dark:border-[#38bdf8]/15',
  },
  'ui-ux-figma': {
    tag: 'Figma Design Systems',
    accentOrb: 'bg-violet-400/20 dark:bg-violet-500/15',
    ringBorder: 'border-violet-500/15 dark:border-violet-400/15',
  },
  'html-emails': {
    tag: 'Responsive Email Code',
    accentOrb: 'bg-amber-400/20 dark:bg-amber-500/15',
    ringBorder: 'border-amber-500/15 dark:border-amber-400/15',
  },
  'speed-wcag': {
    tag: 'Speed & WCAG AA',
    accentOrb: 'bg-emerald-400/20 dark:bg-[#34d399]/15',
    ringBorder: 'border-emerald-500/15 dark:border-[#34d399]/15',
  },
};

const ICON_MAP = {
  smartphone: Smartphone,
  figma: Figma,
  mail: Mail,
  gauge: Gauge,
};

const ServiceGraphic: React.FC<{ id: string }> = ({ id }) => {
  if (id === 'mobile-app') {
    return (
      <div className="relative mx-auto flex h-48 w-full max-w-[205px] items-center justify-center">
        {/* Tilted Smartphone Mockup */}
        <div className="relative w-[138px] rotate-3 rounded-[24px] border-2 border-slate-300/90 bg-white p-2 shadow-xl transition-all duration-500 group-hover:rotate-0 group-hover:scale-105 dark:border-zinc-700 dark:bg-[#111116] dark:shadow-black/80">
          <div className="mx-auto mb-1.5 h-1.5 w-10 rounded-full bg-slate-200 dark:bg-zinc-800" />
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-2 dark:border-zinc-800 dark:bg-[#09090d]">
            <div className="flex items-center justify-between">
              <span className="h-3 w-3 rounded bg-gradient-to-br from-[#38bdf8] to-[#34d399]" />
              <span className="h-1.5 w-12 rounded-full bg-slate-200 dark:bg-zinc-800" />
            </div>
            <div className="mt-2 rounded-lg bg-gradient-to-br from-sky-500/15 to-emerald-500/15 p-2">
              <div className="h-1.5 w-14 rounded bg-sky-500/60" />
              <div className="mt-1 h-1.5 w-10 rounded bg-slate-300 dark:bg-zinc-700" />
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <div className="rounded-md bg-emerald-500 py-1 text-center text-[7px] font-bold text-white">
                Play Store
              </div>
              <div className="rounded-md bg-zinc-900 py-1 text-center text-[7px] font-bold text-white dark:bg-zinc-800">
                App Store
              </div>
            </div>
          </div>
        </div>

        {/* Floating Notification Chip (like reference) */}
        <div className="absolute top-6 -right-1 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 shadow-lg transition-transform duration-500 group-hover:-translate-y-1 dark:border-zinc-700 dark:bg-zinc-900">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500 text-white">
            <CheckCircle2 className="h-3.5 w-3.5" />
          </span>
          <div className="leading-tight">
            <div className="font-mono text-[8px] font-semibold text-zinc-400 uppercase">
              React Native
            </div>
            <div className="text-[10px] font-bold text-zinc-900 dark:text-white">
              60 FPS Build
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'ui-ux-figma') {
    return (
      <div className="relative mx-auto flex h-48 w-full max-w-[205px] items-center justify-center">
        {/* Tilted Figma Artboard Card */}
        <div className="relative w-[166px] -rotate-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl transition-all duration-500 group-hover:rotate-0 group-hover:scale-105 dark:border-zinc-700 dark:bg-[#111116] dark:shadow-black/80">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[8px] font-semibold text-violet-600 dark:text-violet-400">
              Design_System.fig
            </span>
            <div className="flex gap-1">
              <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              <span className="h-2 w-2 rounded-full bg-[#34d399]" />
            </div>
          </div>
          <div className="space-y-2 rounded-xl border border-dashed border-violet-400/50 bg-violet-50/50 p-2.5 dark:bg-violet-500/5">
            <div className="h-2.5 w-20 rounded bg-zinc-800 dark:bg-zinc-200" />
            <div className="h-1.5 w-28 rounded bg-slate-300 dark:bg-zinc-700" />
            <div className="flex gap-1.5 pt-1">
              <div className="h-5 w-14 rounded-md bg-gradient-to-r from-violet-500 to-[#38bdf8]" />
              <div className="h-5 w-12 rounded-md border border-slate-300 dark:border-zinc-700" />
            </div>
          </div>
          <MousePointer2 className="absolute right-3 bottom-2 h-4 w-4 fill-violet-500 text-white drop-shadow" />
        </div>

        {/* Floating Chip */}
        <div className="absolute bottom-4 -left-1 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 shadow-lg transition-transform duration-500 group-hover:-translate-y-1 dark:border-zinc-700 dark:bg-zinc-900">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-500 text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div className="leading-tight">
            <div className="font-mono text-[8px] font-semibold text-zinc-400 uppercase">
              Interactive
            </div>
            <div className="text-[10px] font-bold text-zinc-900 dark:text-white">
              Figma Prototype
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'html-emails') {
    return (
      <div className="relative mx-auto flex h-48 w-full max-w-[205px] items-center justify-center">
        {/* Tilted Email Template Card */}
        <div className="relative w-[166px] rotate-2 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xl transition-all duration-500 group-hover:rotate-0 group-hover:scale-105 dark:border-zinc-700 dark:bg-[#111116] dark:shadow-black/80">
          <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-1.5 dark:border-zinc-800">
            <span className="font-mono text-[8px] text-zinc-400">campaign.html</span>
            <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-amber-600 dark:text-amber-400">
              Dark/Light
            </span>
          </div>
          <div className="rounded-lg bg-gradient-to-r from-sky-500/15 via-indigo-500/15 to-emerald-500/15 p-2.5 text-center">
            <div className="mx-auto h-2 w-16 rounded bg-zinc-800 dark:bg-zinc-200" />
            <div className="mx-auto mt-1.5 h-1.5 w-24 rounded bg-slate-300 dark:bg-zinc-700" />
            <div className="mx-auto mt-2.5 inline-block rounded-md bg-gradient-to-r from-[#38bdf8] to-[#34d399] px-3 py-1 text-[8px] font-bold text-zinc-950">
              Shop Offer →
            </div>
          </div>
        </div>

        {/* Floating Chip */}
        <div className="absolute top-4 -right-1 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 shadow-lg transition-transform duration-500 group-hover:-translate-y-1 dark:border-zinc-700 dark:bg-zinc-900">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-500 text-white">
            <Mail className="h-3.5 w-3.5" />
          </span>
          <div className="leading-tight">
            <div className="font-mono text-[8px] font-semibold text-zinc-400 uppercase">
              Inbox Tested
            </div>
            <div className="text-[10px] font-bold text-zinc-900 dark:text-white">
              Gmail &amp; Outlook
            </div>
          </div>
        </div>
      </div>
    );
  }

  // speed-wcag
  return (
    <div className="relative mx-auto flex h-48 w-full max-w-[205px] items-center justify-center">
      {/* Tilted Lighthouse / PageSpeed Card */}
      <div className="relative w-[166px] -rotate-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl transition-all duration-500 group-hover:rotate-0 group-hover:scale-105 dark:border-zinc-700 dark:bg-[#111116] dark:shadow-black/80">
        <div className="flex items-center gap-3">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
            <svg className="h-12 w-12 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
              <circle
                cx="24"
                cy="24"
                r="20"
                stroke="currentColor"
                className="text-slate-200 dark:text-zinc-800"
                strokeWidth="4"
                fill="none"
              />
              <circle
                cx="24"
                cy="24"
                r="20"
                stroke="#34d399"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="125.6"
                strokeDashoffset="4"
                fill="none"
              />
            </svg>
            <span className="absolute font-mono text-xs font-extrabold text-zinc-900 dark:text-white">
              99
            </span>
          </div>
          <div>
            <div className="text-[10px] font-bold text-zinc-900 dark:text-white">
              Core Web Vitals
            </div>
            <div className="font-mono text-[8.5px] text-emerald-600 dark:text-[#34d399]">
              LCP 0.6s • CLS 0.0
            </div>
          </div>
        </div>

        <div className="mt-3 space-y-1.5">
          <div className="flex items-center justify-between text-[8px] text-zinc-500">
            <span>WCAG AA</span>
            <span className="font-mono font-bold text-emerald-600 dark:text-[#34d399]">100%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-800">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-[#38bdf8] to-[#34d399]" />
          </div>
        </div>
      </div>

      {/* Floating Chip */}
      <div className="absolute bottom-4 -right-1 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 shadow-lg transition-transform duration-500 group-hover:-translate-y-1 dark:border-zinc-700 dark:bg-zinc-900">
        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500 text-white">
          <Gauge className="h-3.5 w-3.5" />
        </span>
        <div className="leading-tight">
          <div className="font-mono text-[8px] font-semibold text-zinc-400 uppercase">
            Audit Score
          </div>
          <div className="text-[10px] font-bold text-zinc-900 dark:text-white">
            Sub-Second Load
          </div>
        </div>
      </div>
    </div>
  );
};

export const ExtraServicesSection: React.FC<ExtraServicesSectionProps> = ({
  currency,
  onSelectService,
}) => {
  return (
    <section
      id="services-extra"
      className="relative border-t border-slate-200 py-10 dark:border-zinc-800 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-[#38bdf8]">
            <Cpu className="h-3.5 w-3.5" />
            <span>Mobile &amp; Specialized Capabilities</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            End-to-End Digital Craft Beyond Standard Websites
          </h2>
          <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
            Need a cross-platform mobile app, interactive Figma prototype, or sub-second Core Web
            Vitals rescue? Tap directly into 9+ years of specialist frontend execution.
          </p>
        </motion.div>

        {(() => {
          const renderServiceCard = (
            service: (typeof EXTRA_SERVICES)[number],
            idx: number,
            isDesktopGrid: boolean
          ) => {
            const Icon = ICON_MAP[service.iconName];
            const meta = SERVICE_META[service.id] ?? {
              tag: 'Specialist Service',
              accentOrb: 'bg-sky-400/20',
              ringBorder: 'border-sky-500/15',
            };
            const startingPrice =
              currency === 'USD' ? service.priceTagUSD : service.priceTagINR;

            return (
              <motion.div
                key={service.id}
                initial={isDesktopGrid ? { opacity: 0, y: 18 } : false}
                whileInView={isDesktopGrid ? { opacity: 1, y: 0 } : undefined}
                viewport={isDesktopGrid ? { once: true, amount: 0.15 } : undefined}
                transition={isDesktopGrid ? { duration: 0.4, delay: idx * 0.06 } : undefined}
                className="glass-card group relative h-full overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/60 dark:hover:border-[#38bdf8]/45 sm:rounded-3xl sm:p-7"
              >
                <div
                  className={`pointer-events-none absolute -top-12 -right-12 h-56 w-56 rounded-full border ${meta.ringBorder}`}
                />
                <div
                  className={`pointer-events-none absolute top-2 right-2 h-40 w-40 rounded-full border ${meta.ringBorder}`}
                />
                <div
                  className={`pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full blur-3xl ${meta.accentOrb}`}
                />

                <div className="relative grid grid-cols-1 items-center gap-5 sm:grid-cols-12 sm:gap-6">
                  <div className="flex flex-col justify-between sm:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-zinc-700 uppercase shadow-2xs dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-300">
                          <Icon className="h-3 w-3 text-sky-600 dark:text-[#38bdf8]" />
                          <span>{meta.tag}</span>
                        </span>

                        {startingPrice && (
                          <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-emerald-700 dark:border-[#34d399]/35 dark:text-[#34d399]">
                            {startingPrice}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3.5 text-lg font-extrabold tracking-tight text-zinc-900 dark:text-white sm:mt-4 sm:text-xl">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:mt-2.5 sm:text-sm">
                        {service.description}
                      </p>

                      {service.priceNote && (
                        <p className="mt-2 font-mono text-[10.5px] text-zinc-500">
                          {service.priceNote}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 sm:mt-5">
                      <button
                        type="button"
                        onClick={() =>
                          onSelectService(
                            (service.estimatorServiceValue ||
                              'Multi-Page Site') as EstimatorServiceOption
                          )
                        }
                        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-zinc-900 shadow-sm transition-all duration-300 hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-[#38bdf8]/60 dark:hover:bg-[#38bdf8]/10 dark:hover:text-white"
                      >
                        <span>Request Scope &amp; Timeline</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>

                  <div className="sm:col-span-5">
                    <ServiceGraphic id={service.id} />
                  </div>
                </div>
              </motion.div>
            );
          };

          return (
            <>
              <div className="mt-6">
                <MobileAutoSlider label="Specialized capabilities slider">
                  {EXTRA_SERVICES.map((service, idx) => renderServiceCard(service, idx, false))}
                </MobileAutoSlider>
              </div>
              <div className="mt-10 hidden grid-cols-1 gap-6 md:grid lg:grid-cols-2">
                {EXTRA_SERVICES.map((service, idx) => renderServiceCard(service, idx, true))}
              </div>
            </>
          );
        })()}
      </div>
    </section>
  );
};
