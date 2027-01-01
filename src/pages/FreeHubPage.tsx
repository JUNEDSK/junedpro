import React, { useState, useEffect, useMemo } from 'react';
import {
  ExternalLink,
  Copy,
  Check,
  QrCode,
  HeartHandshake,
  Mail,
  ArrowUpRight,
  GitBranch,
  Github,
  Code2,
  Globe2,
  Search,
  X,
  Download,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { AdSlot } from '../components/AdSlot';
import {
  SUPPORT_CONFIG,
  FREE_RESOURCE_CARDS,
  SAAS_PROJECTS,
  OTHER_FREE_TOOLS,
  FreeResourceCard,
  PublicSaasProject,
} from '../data/freeHub';

const BADGE_ACCENT: Record<FreeResourceCard['accent'] | PublicSaasProject['accent'], string> = {
  sky: 'border-sky-500/30 bg-sky-500/10 text-sky-700',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700',
  violet: 'border-violet-500/30 bg-violet-500/10 text-violet-700',
  amber: 'border-amber-500/30 bg-amber-500/10 text-amber-800',
};

const CopyButton: React.FC<{
  value: string;
  label?: string;
  className?: string;
}> = ({ value, label = 'Copy', className = '' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-zinc-900 transition-all hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700 ${className}`}
      aria-label={`Copy ${label}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-600" />
          <span className="text-emerald-700">Copied!</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
};

interface FreeHubPageProps {
  onNavigateHome: () => void;
  onNavigateAbout?: () => void;
  onNavigatePrivacy?: () => void;
  onNavigateContact?: () => void;
}

export const FreeHubPage: React.FC<FreeHubPageProps> = ({
  onNavigateHome,
  onNavigateAbout,
  onNavigatePrivacy,
  onNavigateContact,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedAmount, setSelectedAmount] = useState<number>(20);
  const [showQr, setShowQr] = useState<boolean>(false);
  const [popupResource, setPopupResource] = useState<{
    title: string;
    type: 'zip' | 'doc';
    url: string;
    isExternal: boolean;
  } | null>(null);
  const [countdown, setCountdown] = useState<number>(10);
  const [actionTriggered, setActionTriggered] = useState<boolean>(false);
  const [redirectBlocked, setRedirectBlocked] = useState<boolean>(false);

  const triggerResourceAction = (res: {
    title: string;
    type: 'zip' | 'doc';
    url: string;
    isExternal: boolean;
  }) => {
    setActionTriggered(true);
    if (res.type === 'zip' && !res.isExternal) {
      const link = document.createElement('a');
      link.href = res.url;
      link.setAttribute('download', '');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      const win = window.open(res.url, '_blank', 'noopener,noreferrer');
      if (!win) {
        setRedirectBlocked(true);
      }
    }
  };

  const openResourcePopup = (
    e: React.MouseEvent,
    res: { title: string; type: 'zip' | 'doc'; url: string; isExternal: boolean }
  ) => {
    e.preventDefault();
    setCountdown(10);
    setActionTriggered(false);
    setRedirectBlocked(false);
    setPopupResource(res);
  };

  useEffect(() => {
    if (!popupResource || actionTriggered) return;
    if (countdown <= 0) {
      triggerResourceAction(popupResource);
      return;
    }
    const timer = window.setTimeout(() => {
      setCountdown((c) => c - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [popupResource, countdown, actionTriggered]);

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return FREE_RESOURCE_CARDS;
    return FREE_RESOURCE_CARDS.filter(
      (card) =>
        card.title.toLowerCase().includes(q) ||
        card.keyword.toLowerCase().includes(q) ||
        (card.badgeText ?? '').toLowerCase().includes(q) ||
        card.categoryLabel.toLowerCase().includes(q) ||
        card.summary.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  useEffect(() => {
    // Cloudflare Web Analytics is enabled from the Cloudflare dashboard (no hardcoded beacon token).
    // Note: static social/link-preview crawlers read index.html OG tags unless prerendered later.
    const previousTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDescription = metaDesc?.getAttribute('content') ?? null;

    document.title = 'Free AI Guides, Tools & Setup | @junedpro.dev';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Free AI guides, open-source SaaS tools (AI Video Studio & juned.pro Hunter), and @junedpro.dev resources.'
      );
    }

    window.scrollTo(0, 0);

    return () => {
      document.title = previousTitle;
      if (metaDesc && previousDescription !== null) {
        metaDesc.setAttribute('content', previousDescription);
      }
    };
  }, []);

  const hasUpiId = SUPPORT_CONFIG.upiId.trim().length > 0;
  const hasStaticQr = SUPPORT_CONFIG.staticQrImagePath.trim().length > 0;
  const upiUri = hasUpiId
    ? `upi://pay?pa=${encodeURIComponent(SUPPORT_CONFIG.upiId.trim())}&pn=${encodeURIComponent(
      SUPPORT_CONFIG.payeeName
    )}&am=${selectedAmount}&cu=INR&tn=${encodeURIComponent('Support junedpro.dev')}`
    : '';

  return (
    <div className="relative overflow-x-hidden pb-16">
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[640px] -translate-x-1/2 rounded-full opacity-20 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(52,211,153,0.3) 50%, transparent 80%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        {/* Title & Subtitle */}
        <header className="mx-auto max-w-6xl text-left">
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            Free AI Setup Guides &amp; Tools
          </h1>
          <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-lg">
            All @junedpro.dev Free Guides, Open-Source SaaS Repos &amp; AI Workflows
          </p>
        </header>

        {/* 1. THREE RESOURCE CARDS IN 1 ROW (#guides) — macOS Browser Frame Style */}
        <section id="guides" className="mx-auto mt-8 max-w-6xl scroll-mt-24">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white sm:text-2xl">
              Featured Free Guides
            </h2>

            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search guides, keywords, topics..."
                aria-label="Search free guides"
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-9 pl-10 text-xs text-zinc-900 placeholder-zinc-400 shadow-xs transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-slate-600/80 dark:bg-[#161e2e] dark:text-white dark:placeholder-slate-400 dark:focus:border-[#38bdf8] dark:focus:ring-[#38bdf8]/25 sm:text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-md p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {filteredGuides.length === 0 ? (
            <div className="glass-card rounded-2xl p-8 text-center">
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                No guides matched &quot;{searchQuery}&quot;.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-3 cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 hover:border-sky-400 dark:border-[#27272a] dark:bg-zinc-900 dark:text-zinc-200"
              >
                Show All Guides
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredGuides.map((card) => (
              <article
                key={card.id}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/95 bg-gradient-to-b from-white via-white to-slate-50/95 text-zinc-900 shadow-[0_14px_32px_-14px_rgba(15,23,42,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:shadow-xl dark:border-[#38bdf8]/40 dark:shadow-[0_24px_56px_-16px_rgba(0,0,0,0.85)]"
              >
                {/* Browser Preview Frame + Image */}
                <div className="border-b border-slate-200/90 bg-slate-100/90">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-3.5 py-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-rose-400" />
                      <span className="h-2 w-2 rounded-full bg-amber-400" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    </div>
                    <span className="truncate rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-600">
                      {card.hostLabel}
                    </span>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold tracking-wide uppercase ${
                        card.badgeTone === 'gold'
                          ? 'border-amber-400/80 bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 text-amber-950 shadow-sm shadow-amber-500/25'
                          : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          card.badgeTone === 'gold' ? 'bg-amber-700' : 'bg-emerald-500'
                        }`}
                      />
                      {card.badgeText ?? card.keyword}
                    </span>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                    <img
                      src={card.previewImage}
                      alt={`${card.title} preview`}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Crisp White Card Body */}
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${BADGE_ACCENT[card.accent]}`}
                        >
                          <Code2 className="h-3 w-3" />
                          {card.categoryLabel}
                        </span>
                        <span className="rounded-md border border-slate-200 bg-slate-100/90 px-2 py-0.5 text-[10px] font-medium text-zinc-700">
                          {card.keyword}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-zinc-500">
                        <Globe2 className="h-3 w-3 text-zinc-400" />
                        {card.regionLabel}
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-bold tracking-tight text-zinc-950 transition-colors group-hover:text-sky-600 sm:text-lg">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-zinc-600">
                      {card.summary}
                    </p>
                  </div>

                  {/* Action Row */}
                  <div className="mt-4 flex items-center gap-2 border-t border-slate-200/80 pt-3">
                    <a
                      href={card.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) =>
                        openResourcePopup(e, {
                          title: card.title,
                          type: 'doc',
                          url: card.url,
                          isExternal: true,
                        })
                      }
                      className={`cta-sheen inline-flex flex-1 items-center justify-between gap-1.5 whitespace-nowrap rounded-xl border border-transparent bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] ${
                        card.downloadUrl ? 'px-3' : 'px-3.5'
                      } py-2.5 text-xs font-bold text-zinc-950 shadow-md shadow-sky-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg`}
                    >
                      <span>Setup Guide</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                    {card.downloadUrl && (
                      <a
                        href={card.downloadUrl}
                        onClick={(e) =>
                          openResourcePopup(e, {
                            title: card.title,
                            type: 'zip',
                            url: card.downloadUrl!,
                            isExternal: card.downloadUrl!.startsWith('http'),
                          })
                        }
                        {...(card.downloadUrl.startsWith('http')
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : { download: true })}
                        className="inline-flex flex-1 items-center justify-between gap-1.5 whitespace-nowrap rounded-xl border border-amber-400/70 bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 px-3 py-2.5 text-xs font-bold text-amber-950 shadow-md shadow-amber-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                      >
                        <span>{card.downloadLabel ?? 'Download Zip'}</span>
                        <Download className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    )}
                    <CopyButton
                      value={card.url}
                      label={card.downloadUrl ? 'Copy' : 'Copy Link'}
                      className={card.downloadUrl ? 'shrink-0 whitespace-nowrap !px-2.5' : 'shrink-0 whitespace-nowrap'}
                    />
                  </div>
                </div>
              </article>
              ))}
            </div>
          )}
        </section>

        {/* 3. FEATURED PERSONAL SAAS / PUBLIC OPEN-SOURCE REPO CARDS (#saas) */}
        <section id="saas" className="mx-auto mt-10 max-w-6xl scroll-mt-32">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white sm:text-2xl">
                Built by Juned · Open-Source SaaS Builds
              </h2>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 sm:text-sm">
                Full-stack local AI tools you can clone, self-host, or customize.
              </p>
            </div>
            <a
              href={SUPPORT_CONFIG.githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-sky-400 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-200 dark:hover:border-[#38bdf8]/50"
            >
              <Github className="h-3.5 w-3.5" />
              <span>More Repos on GitHub</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SAAS_PROJECTS.map((repo) => (
              <article
                key={repo.id}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/95 bg-gradient-to-b from-white via-white to-slate-50/95 text-zinc-900 shadow-[0_14px_32px_-14px_rgba(15,23,42,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:shadow-xl dark:border-[#38bdf8]/45 dark:shadow-[0_24px_56px_-16px_rgba(0,0,0,0.85)]"
              >
                {/* Browser Preview Frame + Screenshot */}
                <div className="border-b border-slate-200/90 bg-slate-100/90">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-3.5 py-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-rose-400" />
                      <span className="h-2 w-2 rounded-full bg-amber-400" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    </div>
                    <span className="truncate rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-600">
                      {repo.hostLabel}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] font-bold tracking-wide text-emerald-700 uppercase">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                      OPEN SOURCE
                    </span>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                    <img
                      src={repo.previewImage}
                      alt={`${repo.title} dashboard preview`}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Crisp White Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10.5px] font-semibold ${BADGE_ACCENT[repo.accent]}`}
                        >
                          <Code2 className="h-3 w-3" />
                          {repo.stackBadge}
                        </span>
                        <span className="rounded-md border border-slate-200 bg-slate-100/90 px-2 py-0.5 text-[10.5px] font-medium text-zinc-700">
                          {repo.categoryLabel}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500">
                        <GitBranch className="h-3 w-3 text-zinc-400" />
                        {repo.regionLabel}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold tracking-tight text-zinc-950 transition-colors group-hover:text-sky-600 sm:text-xl">
                      {repo.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                      {repo.description}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {repo.techBadges.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Dual Action Row */}
                  <div className="mt-5 flex items-center gap-2 border-t border-slate-200/80 pt-3.5">
                    <a
                      href={repo.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-sheen inline-flex flex-1 items-center justify-between rounded-xl bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] px-4 py-2.5 text-xs font-bold text-zinc-950 shadow-md shadow-sky-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      <span>View Public Repo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <CopyButton value={repo.repoUrl} label="Copy Repo URL" />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-4 text-center text-xs text-zinc-600 dark:text-zinc-400">
            Need a custom build or automation?{' '}
            <a
              href={SUPPORT_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sky-600 underline underline-offset-4 hover:text-sky-500 dark:text-[#38bdf8]"
            >
              DM &quot;BUILD&quot; on @junedpro.dev
            </a>
            .
          </p>
        </section>

        {/* 4. "OTHER FREE STUFF & TOOLS" PILL ROW */}
        <section id="tools" className="mx-auto mt-10 max-w-6xl scroll-mt-32">
          <h2 className="mb-3 font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
            Other Free Stuff &amp; Tools
          </h2>
          <div className="flex flex-wrap gap-2">
            {OTHER_FREE_TOOLS.map((tool) => (
              <a
                key={tool.url + tool.label}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-sky-400/60 hover:text-sky-700 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-[#38bdf8]/50 dark:hover:text-[#38bdf8]"
              >
                <span>{tool.label}</span>
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
            ))}
          </div>
        </section>

        {/* TOP AD SLOT */}
        <div className="mx-auto max-w-6xl">
          <AdSlot id="free-top-banner" />
        </div>

        {/* 5. COMMUNITY SUPPORT (UPI BUTTONS + QR TOGGLE) & COLLAB CARD (#support) */}
        <section id="support" className="mx-auto max-w-6xl scroll-mt-32">
          <div className="rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-emerald-50/90 via-white to-sky-50/80 p-6 shadow-lg dark:border-[#34d399]/35 dark:from-[#0f221e] dark:via-[#11131a] dark:to-[#111c2b] sm:p-8">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-emerald-700 uppercase dark:text-[#34d399]">
              <HeartHandshake className="h-4 w-4" />
              <span>Community Support</span>
            </div>

            <h2 className="mt-2 text-2xl font-extrabold text-zinc-900 dark:text-white sm:text-3xl">
              Help Keep This Platform Free &amp; Grow Together
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-base">
              Every guide, prompt, and workflow here is shared free for the tech community. If any
              of these resources saved you time or helped you build something, a small voluntary
              contribution - even ₹10, ₹20, ₹50, or ₹100 - helps cover hosting, domain, and tool
              costs so I can keep maintaining this free platform. Completely optional; sharing this
              with a dev friend helps just as much!
            </p>

            {/* Amount Selector Pills */}
            <div
              className="mt-5 flex flex-wrap gap-2"
              role="group"
              aria-label="Select support amount"
            >
              {SUPPORT_CONFIG.defaultAmounts.map((amt) => {
                const active = selectedAmount === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setSelectedAmount(amt)}
                    className={`cursor-pointer rounded-xl px-4 py-2 font-mono text-xs font-bold transition-all sm:text-sm ${active
                      ? 'bg-gradient-to-r from-[#38bdf8] to-[#34d399] text-zinc-950 shadow-sm'
                      : 'border border-slate-200 bg-white text-zinc-700 hover:border-emerald-400 dark:border-[#27272a] dark:bg-zinc-900 dark:text-zinc-200'
                      }`}
                  >
                    ₹{amt}
                  </button>
                );
              })}
            </div>

            {/* UPI Actions */}
            {hasUpiId ? (
              <div className="mt-5 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={upiUri}
                    className="cta-sheen inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] px-5 py-2.5 text-sm font-bold text-zinc-950 shadow-md"
                  >
                    <span>Pay ₹{selectedAmount} via UPI App</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setShowQr((prev) => !prev)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-sky-400 dark:border-[#27272a] dark:bg-zinc-900 dark:text-zinc-200"
                  >
                    <QrCode className="h-4 w-4" />
                    <span>{showQr ? 'Hide QR Code' : 'Show QR Code'}</span>
                  </button>
                </div>

                {showQr && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-5 text-center dark:border-[#27272a] dark:bg-zinc-950/70">
                    {hasStaticQr ? (
                      <img
                        src={SUPPORT_CONFIG.staticQrImagePath}
                        alt="UPI QR code for supporting junedpro.dev"
                        className="mx-auto h-48 w-48 rounded-lg bg-white object-contain p-2"
                      />
                    ) : (
                      <div className="inline-block rounded-lg bg-white p-3 shadow-xs">
                        <QRCodeSVG value={upiUri} size={176} includeMargin />
                      </div>
                    )}

                    <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                      <code className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                        {SUPPORT_CONFIG.upiId}
                      </code>
                      <CopyButton value={SUPPORT_CONFIG.upiId} label="Copy UPI ID" className="py-1.5" />
                    </div>
                  </div>
                )}

                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Works with Google Pay, PhonePe, Paytm, and BHIM. On Instagram/in-app browsers or
                  desktop, scan the QR or copy the UPI ID if the button doesn&apos;t open your app.
                </p>
              </div>
            ) : hasStaticQr ? (
              <div className="mt-5 space-y-4">
                <button
                  type="button"
                  onClick={() => setShowQr((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-sky-400 dark:border-[#27272a] dark:bg-zinc-900 dark:text-zinc-200"
                >
                  <QrCode className="h-4 w-4" />
                  <span>{showQr ? 'Hide QR Code' : 'Show QR Code'}</span>
                </button>
                {showQr && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-5 text-center dark:border-[#27272a] dark:bg-zinc-950/70">
                    <img
                      src={SUPPORT_CONFIG.staticQrImagePath}
                      alt="UPI QR code for supporting junedpro.dev"
                      className="mx-auto h-48 w-48 rounded-lg bg-white object-contain p-2"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-slate-200/80 bg-white/80 p-4 text-xs leading-relaxed text-zinc-700 dark:border-[#27272a] dark:bg-zinc-950/70 dark:text-zinc-300 sm:text-sm">
                UPI handle coming soon. If you&apos;d like to offer community support in the
                meantime, DM <strong>&quot;SUPPORT&quot;</strong> on{' '}
                <a
                  href={SUPPORT_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-sky-600 underline dark:text-[#38bdf8]"
                >
                  @junedpro.dev
                </a>{' '}
                or email below.
              </div>
            )}

            {/* Collab & Volunteer Row */}
            <div className="mt-7 border-t border-slate-200/80 pt-6 dark:border-[#27272a]/80">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                Want to Collaborate or Volunteer?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                Building something cool, want to collab on a Reel or open-source workflow, or want
                to volunteer to test guides and help fellow devs? Connect over email and let&apos;s
                grow together.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${SUPPORT_CONFIG.collabEmail}?subject=${encodeURIComponent(
                    'Collab / Volunteer — @junedpro.dev'
                  )}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-xs font-bold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:border-[#34d399]/35 dark:text-[#34d399]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email to Collab</span>
                </a>
                <CopyButton
                  value={SUPPORT_CONFIG.collabEmail}
                  label={SUPPORT_CONFIG.collabEmail}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 6. FOOTER CTA & DISCLAIMER */}
        <footer className="mx-auto mt-10 max-w-6xl border-t border-slate-200 pt-8 dark:border-[#27272a]">
          <div className="glass-card flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
            <div>
              <div className="text-sm font-bold text-zinc-900 dark:text-white">
                Juned Shaikh (@junedpro.dev)
              </div>
              <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                Need a custom website, web app, or AI automation for your business?
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                className="rounded-lg bg-gradient-to-r from-[#38bdf8] to-[#34d399] px-3.5 py-2 text-xs font-bold text-zinc-950"
              >
                View Portfolio
              </a>
              <a
                href={SUPPORT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 dark:border-[#27272a] dark:bg-zinc-900 dark:text-zinc-200"
              >
                Follow @junedpro.dev
              </a>
              <a
                href={SUPPORT_CONFIG.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 dark:border-[#27272a] dark:bg-zinc-900 dark:text-zinc-200"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-600 dark:text-zinc-400">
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

          <p className="mt-3 text-center text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
            Disclaimer: Free-tier allowances, model rosters, rate limits, pricing, and open-source
            requirements change frequently. Always verify directly on each official provider or
            repository page.
          </p>
        </footer>
      </div>

      {/* Post-Download / Guide Support Popup */}
      {popupResource && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-support-title"
          onClick={() => setPopupResource(null)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 text-zinc-900 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 dark:text-white sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPopupResource(null)}
              aria-label="Close popup"
              className="absolute top-3.5 right-3.5 rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-200"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3 pr-7">
              {actionTriggered ? (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-500">
                  <Check className="h-5 w-5" />
                </div>
              ) : (
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
                  <svg className="h-10 w-10 -rotate-90" viewBox="0 0 36 36">
                    <circle
                      cx="18"
                      cy="18"
                      r="15"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="text-slate-200 dark:text-zinc-800"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="15"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={94.25}
                      strokeDashoffset={94.25 * (1 - countdown / 10)}
                      className="text-emerald-500 transition-all duration-700 ease-linear"
                    />
                  </svg>
                  <span className="absolute font-mono text-xs font-bold text-zinc-900 dark:text-white">
                    {countdown}
                  </span>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {actionTriggered
                    ? popupResource.type === 'zip'
                      ? 'Download Ready 🎉'
                      : redirectBlocked
                        ? 'Your Guide is Ready ✨'
                        : 'Guide Opened ✨'
                    : popupResource.type === 'zip'
                      ? 'Your file is downloading…'
                      : 'You will be redirected to the info page…'}
                </p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {actionTriggered
                    ? popupResource.type === 'zip'
                      ? 'If it did not start automatically, tap the button below.'
                      : redirectBlocked
                        ? 'Browser blocked auto-redirect — tap below to open.'
                        : 'Need it again? Tap the button below.'
                    : `Starting automatically in ${countdown}s`}
                </p>
              </div>
            </div>

            {actionTriggered && (
              <a
                href={popupResource.url}
                {...(popupResource.type === 'zip' && !popupResource.isExternal
                  ? { download: true }
                  : { target: '_blank', rel: 'noopener noreferrer' })}
                onClick={() => setRedirectBlocked(false)}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-bold text-emerald-700 transition-colors hover:bg-emerald-500/25 dark:text-emerald-300"
              >
                {popupResource.type === 'zip' ? (
                  <>
                    <Download className="h-4 w-4" />
                    <span>Download File Now</span>
                  </>
                ) : (
                  <>
                    <ExternalLink className="h-4 w-4" />
                    <span>Open Guide Now</span>
                  </>
                )}
              </a>
            )}

            <h3
              id="download-support-title"
              className="mt-3 text-lg font-bold tracking-tight text-zinc-900 dark:text-white"
            >
              Thank You! Help Me Keep Growing 😊
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              Hope you love <span className="font-semibold text-zinc-800 dark:text-zinc-200">{popupResource.title}</span>! Even ₹10–₹50 helps me keep sharing free AI kits &amp; guides with you 🙏✨
            </p>

            {/* Amount Selector */}
            <div className="mt-4 grid grid-cols-4 gap-2">
              {SUPPORT_CONFIG.defaultAmounts.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setSelectedAmount(amt)}
                  className={`cursor-pointer rounded-xl border py-2 text-xs font-bold transition-all ${
                    selectedAmount === amt
                      ? 'border-amber-400 bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 text-amber-950 shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-zinc-700 hover:border-slate-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                  }`}
                >
                  ₹{amt}
                </button>
              ))}
            </div>

            {/* UPI Action + QR */}
            {hasUpiId && (
              <div className="mt-4 space-y-3">
                <a
                  href={upiUri}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] px-4 py-2.5 text-xs font-bold text-zinc-950 shadow-md shadow-sky-500/20 transition-transform hover:-translate-y-0.5"
                >
                  <HeartHandshake className="h-4 w-4" />
                  <span>Support ₹{selectedAmount} via UPI App</span>
                </a>

                <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50/90 p-3 dark:border-zinc-800 dark:bg-zinc-900/70">
                  {hasStaticQr ? (
                    <img
                      src={SUPPORT_CONFIG.staticQrImagePath}
                      alt="UPI QR code for supporting junedpro.dev"
                      className="h-32 w-32 rounded-lg bg-white p-1.5 object-contain"
                    />
                  ) : (
                    <div className="rounded-lg bg-white p-2">
                      <QRCodeSVG value={upiUri} size={116} includeMargin />
                    </div>
                  )}
                  <div className="mt-2.5 flex items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
                      {SUPPORT_CONFIG.upiId}
                    </span>
                    <CopyButton value={SUPPORT_CONFIG.upiId} label="Copy UPI" className="!px-2.5 !py-1.5 !text-[11px]" />
                  </div>
                </div>
              </div>
            )}

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5 dark:border-zinc-800/80">
              <a
                href={SUPPORT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-sky-600 transition-colors hover:text-sky-700 hover:underline dark:text-sky-400 dark:hover:text-sky-300"
              >
                Have a question? Message me
              </a>
              <button
                type="button"
                onClick={() => setPopupResource(null)}
                className="cursor-pointer rounded-lg px-2 py-1 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
              >
                Maybe later
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
