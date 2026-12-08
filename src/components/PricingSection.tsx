import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Sparkles,
  ShieldCheck,
  ShoppingBag,
  ArrowUpRight,
  Layers3,
} from 'lucide-react';
import {
  BILLING_TRANSPARENCY_BANNER,
  Currency,
  EstimatorServiceOption,
  PRICING_TIERS,
} from '../data/siteData';
import { MobileAutoSlider } from './MobileAutoSlider';

interface PricingSectionProps {
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  onSelectPackage: (service: EstimatorServiceOption) => void;
  onBookStrategyCall: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  currency,
  onCurrencyChange,
  onSelectPackage,
  onBookStrategyCall,
}) => {
  const [ecomWithProducts, setEcomWithProducts] = useState(false);

  return (
    <section
      id="pricing"
      className="relative border-t border-slate-200 bg-slate-100/60 py-10 dark:border-zinc-800 dark:bg-[#0b0b0e]/70 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Prominent Currency Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-[#34d399]">
              <Layers3 className="h-3.5 w-3.5" />
              <span>Services &amp; Transparent Pricing</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              Clear Fixed-Scope Packages With Zero Hidden Agency Markups
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              Pricing adapts by region: US, UK &amp; Gulf clients see international USD rates, while
              Indian businesses get tailored mid-range INR packages.
            </p>
          </div>

          {/* Region & Currency Toggle Switch */}
          <div className="flex flex-col items-start gap-1.5 sm:items-end">
            <span className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
              Client Region &amp; Pricing
            </span>
            <div
              className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-[#27272a] dark:bg-[#111114]"
              role="group"
              aria-label="Select client region and pricing currency"
            >
              <button
                type="button"
                onClick={() => onCurrencyChange('USD')}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                  currency === 'USD'
                    ? 'bg-gradient-to-r from-[#38bdf8] to-[#34d399] text-zinc-950 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                US, UK &amp; Gulf ($ USD)
              </button>
              <button
                type="button"
                onClick={() => onCurrencyChange('INR')}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                  currency === 'INR'
                    ? 'bg-gradient-to-r from-[#38bdf8] to-[#34d399] text-zinc-950 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                India (₹ INR)
              </button>
            </div>
            <span className="font-mono text-[10px] text-emerald-600 dark:text-[#34d399]">
              {currency === 'INR'
                ? 'Mid-range India regional pricing active'
                : 'US, UK & Gulf international pricing active'}
            </span>
          </div>
        </motion.div>

        {/* Mobile (< 768px): Compact Auto-Rotating Slider + iPad/Desktop Grid */}
        {(() => {
          const renderTierCard = (
            tier: (typeof PRICING_TIERS)[number],
            index: number,
            isDesktopGrid: boolean
          ) => {
            const ecomVariant =
              tier.isEcommerce && tier.ecommerceVariants
                ? ecomWithProducts
                  ? tier.ecommerceVariants.withProducts
                  : tier.ecommerceVariants.withoutProducts
                : null;

            const displayPrice = ecomVariant
              ? currency === 'USD'
                ? ecomVariant.priceUSD
                : ecomVariant.priceINR
              : currency === 'USD'
                ? tier.priceUSD
                : tier.priceINR;

            const displayFeatures = ecomVariant ? ecomVariant.features : tier.features;
            const serviceTarget = (
              ecomVariant ? ecomVariant.estimatorServiceValue : tier.estimatorServiceValue
            ) as EstimatorServiceOption;

            return (
              <motion.div
                key={tier.id}
                initial={isDesktopGrid ? { opacity: 0, y: 20 } : false}
                whileInView={isDesktopGrid ? { opacity: 1, y: 0 } : undefined}
                viewport={isDesktopGrid ? { once: true, amount: 0.15 } : undefined}
                transition={isDesktopGrid ? { duration: 0.4, delay: index * 0.06 } : undefined}
                className={`relative flex h-full flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 sm:p-6 ${
                  tier.highlighted
                    ? 'border border-sky-400/80 bg-gradient-to-br from-sky-50 via-white to-emerald-50/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_20px_44px_-16px_rgba(14,165,233,0.22)] backdrop-blur-xl dark:border-[#38bdf8]/60 dark:from-[#162235]/95 dark:via-[#131722]/95 dark:to-[#102421]/95 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_22px_50px_-18px_rgba(56,189,248,0.22)]'
                    : 'glass-card hover:border-sky-400/50 dark:hover:border-[#38bdf8]/45'
                }`}
              >
                {tier.badge && (
                  <div className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#38bdf8] to-[#34d399] px-3 py-0.5 text-[10px] font-bold tracking-wider text-zinc-950 uppercase shadow-md">
                    <Sparkles className="h-3 w-3" />
                    <span>{tier.badge}</span>
                  </div>
                )}

                <div>
                  <h3 className="text-base font-bold tracking-tight text-zinc-900 dark:text-white xl:text-[15px] xl:whitespace-nowrap">
                    {tier.name}
                  </h3>
                  <p className="mt-2 min-h-[40px] text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {tier.subtitle}
                  </p>

                  {tier.isEcommerce && tier.ecommerceVariants && (
                    <div className="mt-3.5 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-[#27272a] dark:bg-zinc-950/90">
                      <div className="grid grid-cols-2 gap-1">
                        <button
                          type="button"
                          onClick={() => setEcomWithProducts(false)}
                          className={`cursor-pointer rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-all ${
                            !ecomWithProducts
                              ? 'bg-sky-500/15 text-sky-700 ring-1 ring-sky-500/40 dark:bg-[#38bdf8]/15 dark:text-[#38bdf8] dark:ring-[#38bdf8]/40'
                              : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                          }`}
                        >
                          Without Products
                        </button>
                        <button
                          type="button"
                          onClick={() => setEcomWithProducts(true)}
                          className={`cursor-pointer rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-all ${
                            ecomWithProducts
                              ? 'bg-emerald-500/15 text-emerald-700 ring-1 ring-emerald-500/40 dark:bg-[#34d399]/15 dark:text-[#34d399] dark:ring-[#34d399]/40'
                              : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                          }`}
                        >
                          With Products
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="mt-4 border-b border-slate-200 pb-4 dark:border-[#27272a]/80 sm:mt-5 sm:pb-5">
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`font-mono font-extrabold tracking-tight text-zinc-900 dark:text-white ${
                          tier.isCustom ? 'text-2xl' : 'text-3xl'
                        }`}
                      >
                        {displayPrice}
                      </span>
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                      {tier.isCustom
                        ? 'Custom Scope • Domain & hosting excluded'
                        : 'One-Time • Domain & hosting excluded'}
                    </p>
                    {tier.isEcommerce && (
                      <div className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-zinc-700 dark:border-[#27272a] dark:bg-zinc-900/70 dark:text-zinc-300">
                        <ShoppingBag className="h-3 w-3 text-sky-600 dark:text-[#38bdf8]" />
                        <span>
                          {ecomWithProducts
                            ? 'Up to 50 Products + Gateway Live'
                            : 'Storefront + Gateway Ready'}
                        </span>
                      </div>
                    )}
                  </div>

                  <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
                    {displayFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-[#34d399]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2 sm:mt-7">
                  {tier.isCustom ? (
                    <button
                      type="button"
                      onClick={onBookStrategyCall}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-sky-500/40 bg-sky-500/10 px-4 py-3 text-xs font-bold text-sky-700 transition-all hover:bg-sky-500 hover:text-white dark:border-[#38bdf8]/40 dark:bg-[#38bdf8]/10 dark:text-[#38bdf8] dark:hover:bg-[#38bdf8] dark:hover:text-zinc-950"
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectPackage(serviceTarget)}
                      className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition-all duration-300 ${
                        tier.highlighted
                          ? 'cta-sheen bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] text-zinc-950 shadow-md shadow-[#38bdf8]/25 ring-1 ring-inset ring-white/40 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-400/30'
                          : 'border border-slate-200 bg-zinc-900 text-white hover:-translate-y-0.5 hover:bg-zinc-800 dark:border-[#27272a] dark:bg-zinc-900 dark:hover:border-zinc-500'
                      }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </motion.div>
            );
          };

          return (
            <>
              <div className="mt-6">
                <MobileAutoSlider label="Pricing packages slider">
                  {PRICING_TIERS.map((tier, idx) => renderTierCard(tier, idx, false))}
                </MobileAutoSlider>
              </div>
              <div className="mt-10 hidden grid-cols-1 gap-5 md:grid md:grid-cols-2 xl:grid-cols-4">
                {PRICING_TIERS.map((tier, idx) => renderTierCard(tier, idx, true))}
              </div>
            </>
          );
        })()}

        {/* Billing Transparency Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mt-8 rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-50 via-white to-sky-50 p-5 shadow-xs dark:border-[#34d399]/30 dark:from-[#34d399]/[0.07] dark:via-[#111114] dark:to-[#38bdf8]/[0.07] sm:p-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:border-[#34d399]/30 dark:bg-[#34d399]/10 dark:text-[#34d399]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-sm">
              <span className="font-semibold text-zinc-900 dark:text-white">
                100% Ownership &amp; Zero Markup:
              </span>{' '}
              {BILLING_TRANSPARENCY_BANNER.replace('100% Ownership & Zero Markup: ', '')}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
