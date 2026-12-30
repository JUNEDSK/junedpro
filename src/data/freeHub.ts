// ============================================================================
// /free RESOURCE HUB & GUIDE CONFIGURATION
// ============================================================================

export const SUPPORT_CONFIG = {
  upiId: 'js.juned7@oksbi',
  payeeName: 'Juned Shaikh',
  staticQrImagePath: '/upi-qr.png',
  collabEmail: 'hello.junedpro@gmail.com',
  instagramUrl: 'https://www.instagram.com/junedpro.dev/',
  githubProfileUrl: 'https://github.com/JUNEDSK',
  saasRepoUrl: 'https://github.com/JUNEDSK/Ai-Video-editor',
  hunterRepoUrl: 'https://github.com/JUNEDSK/junedpro-hunter',
  defaultAmounts: [10, 20, 50, 100] as const,
};

export interface FreeResourceCard {
  id: string;
  keyword: 'LIMIT' | 'VOXEL' | 'HORROR' | 'EXPLAINER' | 'ROUTE' | 'MOTION' | 'PLUGINS' | 'OMNIVOICE' | 'FREEFALL' | 'AGENT' | 'FREE' | 'REEL' | 'JOB' | 'GAME';
  badgeText?: string;
  badgeTone?: 'gold';
  title: string;
  summary: string;
  url: string;
  downloadUrl?: string;
  downloadLabel?: string;
  hostLabel: string;
  categoryLabel: string;
  regionLabel: string;
  previewImage: string;
  accent: 'sky' | 'emerald' | 'violet' | 'amber';
}

export const FREE_RESOURCE_CARDS: FreeResourceCard[] = [
  {
    id: 'antigravity-token-fix',
    keyword: 'LIMIT',
    badgeText: 'TOKEN LIMIT FIX',
    title: 'Google Antigravity Token Limit Fix',
    summary:
      'Connect 87+ free AI providers & 1,300+ model endpoints into Google Antigravity via FreeLLMAPI + GV Extension with smart auto-routing & failover.',
    url: 'https://docs.google.com/document/d/1wLufteIsFDMoKibPQZYQnXbGxV9D2QLBilylQyR_sP8/edit?usp=sharing',
    hostLabel: 'docs.google.com',
    categoryLabel: 'FreeLLMAPI + GV',
    regionLabel: '87+ Free Providers',
    previewImage: '/free-previews/antigravity-token-fix.jpg',
    accent: 'sky',
  },
  {
    id: 'voxel-romantic-reel',
    keyword: 'VOXEL',
    badgeText: 'VIRAL 3D VOXEL',
    badgeTone: 'gold',
    title: 'Viral 3D Voxel Song Reels Guide',
    summary:
      'Create trending Roblox/Minecraft-style 3D Voxel song Reels locally with Remotion, Three.js, beat-synced 3D lyrics & cinematic lighting.',
    url: 'https://docs.google.com/document/d/1V1f-OlwF75hUyB6KbTjx2ejVDB3CCzzREEfuwFELdaU/edit?usp=sharing',
    downloadUrl: '/downloads/voxel-romantic-reel-kit.zip',
    downloadLabel: 'Download Zip',
    hostLabel: 'docs.google.com',
    categoryLabel: '3D Voxel Reels',
    regionLabel: '9:16 · No Blender',
    previewImage: '/free-previews/voxel-romantic-reel.jpg',
    accent: 'amber',
  },
  {
    id: 'hindi-horror-3d-reel',
    keyword: 'HORROR',
    badgeText: 'VIRAL HORROR',
    badgeTone: 'gold',
    title: 'Hindi Horror 3D Reel Setup Guide',
    summary:
      'Create viral 9:16 3D Hindi horror Reels & Shorts locally with Three.js, locked character faces, auto Hindi captions & horror SFX — no Blender needed.',
    url: 'https://docs.google.com/document/d/1sLshlWoSyQw0-mWlSI2z02upAjSEAVkcUxBD49TsgL0/edit?usp=sharing',
    downloadUrl: '/downloads/hindi-horror-3d.zip',
    downloadLabel: 'Download Zip',
    hostLabel: 'docs.google.com',
    categoryLabel: '3D Horror Reels',
    regionLabel: '9:16 · No Blender',
    previewImage: '/free-previews/hindi-horror-3d.jpg',
    accent: 'amber',
  },
  {
    id: 'viral-explainer-reels',
    keyword: 'EXPLAINER',
    badgeText: 'VIRAL 2D & 3D',
    badgeTone: 'gold',
    title: 'Viral 2D & 3D Explainer Reels Guide',
    summary:
      'Create million-view "What If" & "How It Works" 9:16 Reels locally with Canvas, Three.js, Blender 4, Whisper captions & FFmpeg.',
    url: 'https://docs.google.com/document/d/1wdgPEDpkSst_5iCqWIub9J2yh_T3tzJNowV1qK90D3Q/edit?usp=sharing',
    downloadUrl: '/downloads/why-it-works-shorts-free-v1.0.zip',
    downloadLabel: 'Download Zip',
    hostLabel: 'docs.google.com',
    categoryLabel: '2D & 3D Explainers',
    regionLabel: '9:16 · Local AI',
    previewImage: '/free-previews/explainer-reels.jpg',
    accent: 'amber',
  },
  {
    id: 'claude-token-routing-guide',
    keyword: 'ROUTE',
    title: 'Claude Code Free Token Routing & Compression',
    summary:
      'Route Claude Code CLI through free-tier AI providers with FreeLLMAPI & OmniRoute: auto-failover, caching, and built-in token compression.',
    url: 'https://docs.google.com/document/d/1X-bUPGZqy3wg9oOkoxPh9T2u_dOaP7h_pnF2sqVAbng/edit?usp=sharing',
    hostLabel: 'docs.google.com',
    categoryLabel: 'Token Routing',
    regionLabel: '2 Free Gateways',
    previewImage: '/free-previews/route-guide.jpg',
    accent: 'sky',
  },
  {
    id: 'motion-repos-guide',
    keyword: 'MOTION',
    title: '7 Free GitHub Repos for Pro AI Animations',
    summary:
      'Generate 99 film styles, 150+ promo shots, 3D Blender scenes, Manim graphs, pixel VFX, beat-sync & web physics from your terminal.',
    url: 'https://docs.google.com/document/d/119tBhX0ZyObyXbEzKIcA8aRs8YAJ8uomIMjs_lb73kQ/edit?usp=sharing',
    hostLabel: 'docs.google.com',
    categoryLabel: 'AI Motion & 3D',
    regionLabel: '7 Open-Source Repos',
    previewImage: '/free-previews/motion-repos.jpg',
    accent: 'amber',
  },
  {
    id: 'antigravity-power-pack',
    keyword: 'PLUGINS',
    title: 'Antigravity Power Pack: 4 AI Plugins',
    summary:
      'Unlock the full Google Antigravity workflow with 4 essential plugins: Get Shit Done (GSD), Roo Code, Ralph Loop, and CodeRabbit.',
    url: 'https://docs.google.com/document/d/1us8x90uhUgveH6emrToL5cPtj_pjoyUN8EtgLUTwMbc/edit?usp=sharing',
    hostLabel: 'docs.google.com',
    categoryLabel: 'IDE Plugins',
    regionLabel: '4 Essential Tools',
    previewImage: '/free-previews/antigravity-plugins.jpg',
    accent: 'emerald',
  },
  {
    id: 'omnivoice-guide',
    keyword: 'OMNIVOICE',
    title: 'OmniVoice: Free AI Voice Cloning',
    summary:
      'Free open-source alternative to ElevenLabs. 3-second voice cloning across 600+ languages (Hindi, Hinglish, English) with zero credit limits.',
    url: 'https://docs.google.com/document/d/1fH1t3OXo7mEbacrEpZHxpFS1lr-SHqSU0DwAWprIXBw/edit?usp=sharing',
    hostLabel: 'docs.google.com',
    categoryLabel: 'AI Voice & TTS',
    regionLabel: '600+ Languages · $0',
    previewImage: '/free-previews/omnivoice-guide.jpg',
    accent: 'violet',
  },
  {
    id: 'freefall-guide',
    keyword: 'FREEFALL',
    title: 'Freefall: Free AI Desktop Control',
    summary:
      'Free open-source alternative to ChatGPT Skydive ($100+/mo). Voice-to-action screen control with Gemini, Claude, OpenAI, or local Ollama.',
    url: 'https://docs.google.com/document/d/1MaBaihXTe9VBVn714j0pI81YYRUlojPKEmptjD0EVc4/edit?usp=sharing',
    hostLabel: 'docs.google.com',
    categoryLabel: 'Voice AI Agent',
    regionLabel: 'MIT · Mac / Win / Linux',
    previewImage: '/free-previews/freefall-guide.jpg',
    accent: 'sky',
  },
  {
    id: 'agency-agents-guide',
    keyword: 'AGENT',
    title: 'Agency Agents: Free AI Office Team',
    summary:
      'Free MIT-licensed collection of specialized AI agent personas across ~19 divisions for Engineering, UI/UX, Marketing, Sales & Product workflows.',
    url: 'https://docs.google.com/document/d/1LNBzZeYIVkgqP1_1WGy_NNT4Y-HoiWUNzxe0cyHLQ_Y/edit?usp=sharing',
    hostLabel: 'docs.google.com',
    categoryLabel: 'AI Agents',
    regionLabel: 'MIT · 19 Divisions',
    previewImage: '/free-previews/agency-agents.jpg',
    accent: 'emerald',
  },
  {
    id: 'claude-desktop-free',
    keyword: 'FREE',
    title: 'Claude Desktop Free Gateway Guide',
    summary:
      'Enable Developer Mode and connect a free third-party gateway (FreeModel, OpenRouter, OmniRoute) with no card needed.',
    url: 'https://docs.google.com/document/d/1lh8ZW7rTxcV46jVbvW0z5YnVaBX140HbtQSzuCZz7PI/edit?tab=t.0#heading=h.qhzvxotxrl90',
    hostLabel: 'docs.google.com',
    categoryLabel: 'AI Setup',
    regionLabel: 'macOS / Win / Linux',
    previewImage: '/free-previews/claude-guide.svg',
    accent: 'sky',
  },
  {
    id: 'faceless-reel-guide',
    keyword: 'REEL',
    title: 'Antigravity Faceless Reel Guide',
    summary:
      '5-step 9:16 faceless Reel workflow using Google Antigravity, HyperFrames, Whisper, edge-tts & FFmpeg, with copy-paste prompts.',
    url: 'https://docs.google.com/document/d/1IWXARH__o1HdTtoPlk_4Vil5tONPwh8USk1_Z8s84M8/edit?usp=sharing',
    hostLabel: 'docs.google.com',
    categoryLabel: '9:16 Video',
    regionLabel: 'Prompts Included',
    previewImage: '/free-previews/reel-guide.jpg',
    accent: 'emerald',
  },
  {
    id: 'career-ops-guide',
    keyword: 'JOB',
    title: 'Career-Ops AI Job Agent Guide',
    summary:
      'Best Local open-source AI job scanner, 1-5 CV scoring, tailored PDF drafts & form answers on Claude Code or Antigravity CLI.',
    url: 'https://docs.google.com/document/d/1jec5gtluavdt1_wqIAK8i0JBppOlrp7V78FHFqIZRME/edit?usp=drivesdk&ouid=110760108806280393223',
    hostLabel: 'docs.google.com',
    categoryLabel: 'Job Agent',
    regionLabel: 'Local CLI',
    previewImage: '/free-previews/job-guide.svg',
    accent: 'violet',
  },
  {
    id: 'browser-game-guide',
    keyword: 'GAME',
    title: 'Build a Browser Game With 1 Prompt',
    summary:
      'Build a playable HTML5 Canvas game in 1 prompt with Antigravity or Claude, then upload to CrazyGames, Playgama, or Poki for ad revenue share.',
    url: 'https://docs.google.com/document/d/1eYUYXS56ZPjsL3ort0Sph4uaj3L2THUqD6TJ7PhRBis/edit?usp=sharing',
    hostLabel: 'docs.google.com',
    categoryLabel: 'HTML5 Game',
    regionLabel: '0 App Store Fees',
    previewImage: '/free-previews/game-guide.svg',
    accent: 'amber',
  },
];

export interface PublicSaasProject {
  id: string;
  title: string;
  repoUrl: string;
  hostLabel: string;
  stackBadge: string;
  categoryLabel: string;
  regionLabel: string;
  description: string;
  previewImage: string;
  techBadges: string[];
  accent: 'sky' | 'emerald';
}

export const SAAS_PROJECTS: PublicSaasProject[] = [
  {
    id: 'ai-video-studio',
    title: 'AI Video Studio',
    repoUrl: 'https://github.com/JUNEDSK/Ai-Video-editor',
    hostLabel: 'github.com/JUNEDSK/Ai-Video-editor',
    stackBadge: 'React 19 · FastAPI · FFmpeg',
    categoryLabel: 'Open-Source SaaS',
    regionLabel: 'Public Repo',
    description:
      'Local-first AI video automation and editing studio: generate scripts, synthesize previewable edge-tts voiceovers, transcribe faster-whisper captions, and render 9:16 Reels/Shorts.',
    previewImage: '/free-previews/ai-video-studio.svg',
    techBadges: [
      'React 19',
      'Vite',
      'Tailwind CSS',
      'FastAPI',
      'FFmpeg',
      'MoviePy',
      'faster-whisper',
      'edge-tts',
      'Google Gemini API',
      'YouTube & IG APIs',
    ],
    accent: 'sky',
  },
  {
    id: 'junedpro-hunter',
    title: 'juned.pro Hunter',
    repoUrl: 'https://github.com/JUNEDSK/junedpro-hunter',
    hostLabel: 'github.com/JUNEDSK/junedpro-hunter',
    stackBadge: 'FastAPI · React · Gemini',
    categoryLabel: 'Open-Source SaaS',
    regionLabel: 'Public Repo',
    description:
      'Self-hosted outbound and content engine: local lead discovery, Gemini website audits with live Tailwind demo previews (/demo/slug), human-approved outreach, and IG Carousel Studio.',
    previewImage: '/free-previews/junedpro-hunter.svg',
    techBadges: [
      'Python 3.10+',
      'FastAPI',
      'React',
      'Tailwind CSS',
      'Google Gemini',
      'Cloudflare Pages',
      'Instagram Graph API',
      'Career-Ops',
    ],
    accent: 'emerald',
  },
];

export const OTHER_FREE_TOOLS = [
  { label: 'Claude Desktop', url: 'https://claude.com/download' },
  { label: 'FreeModel (1M Free)', url: 'https://freemodel.in' },
  { label: 'OpenRouter Free Models', url: 'https://openrouter.ai/collections/free-models' },
  { label: 'OmniRoute (npm)', url: 'https://www.npmjs.com/package/omniroute' },
  { label: 'Career-Ops (GitHub)', url: 'https://github.com/career-ops-hq/career-ops' },
  { label: 'Free Claude Code', url: 'https://github.com/Alishahryar1/free-claude-code' },
  { label: 'Claude Token Efficient', url: 'https://github.com/drona23/claude-token-efficient' },
  { label: 'AI Video Studio (Mine)', url: 'https://github.com/JUNEDSK/Ai-Video-editor' },
  { label: 'juned.pro Hunter (Mine)', url: 'https://github.com/JUNEDSK/junedpro-hunter' },
  { label: 'Speechma (Free TTS)', url: 'https://speechma.com' },
];
