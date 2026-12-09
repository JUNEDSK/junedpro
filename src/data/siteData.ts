/**
 * ============================================================================
 * JUNED.PRO | CENTRALIZED SITE DATA & CONTENT CONFIGURATION
 * ============================================================================
 * Edit this single file to add/swap live portfolio URLs, update pricing,
 * adjust experience entries, or refresh client testimonials.
 * Everything on the landing page reads directly from these typed exports.
 * ============================================================================
 */

export type Currency = 'USD' | 'INR';

export type PortfolioCategory =
  | 'All Projects'
  | 'Enterprise & Gov'
  | 'SaaS & EdTech'
  | 'D2C E-Commerce'
  | 'Corporate & Landing';

export interface PortfolioProject {
  id: string;
  title: string;
  url: string;
  primaryLabel?: string;
  secondaryUrl?: {
    label: string;
    url: string;
  };
  techStack: string;
  category: Exclude<PortfolioCategory, 'All Projects'>;
  region: string;
  description: string;
  accent: 'sky' | 'emerald' | 'indigo' | 'amber';
  previewImage: string;
  featured?: boolean;
  isNew?: boolean;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  indicatorLabel: string;
  kicker?: string;
  headlineBefore: string;
  headlineAccent: string;
  subheadline: string;
}

export interface TrustMetric {
  value: string;
  label: string;
  sublabel: string;
}

export interface BrandLogo {
  name: string;
  subtitle: string;
  domain: string;
  logoPath: string;
  invertOnLight?: boolean;
  wordmarkText?: string;
  monogram: string;
  hoverAccent: string;
}

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  priceUSD: string;
  priceINR: string;
  billingNote: string;
  subtitle: string;
  features: string[];
  ctaLabel: string;
  estimatorServiceValue: string;
  highlighted?: boolean;
  isCustom?: boolean;
  isEcommerce?: boolean;
  ecommerceVariants?: {
    withoutProducts: {
      label: string;
      priceUSD: string;
      priceINR: string;
      note: string;
      features: string[];
      estimatorServiceValue: string;
    };
    withProducts: {
      label: string;
      priceUSD: string;
      priceINR: string;
      note: string;
      features: string[];
      estimatorServiceValue: string;
    };
  };
}

export interface ExtraService {
  id: string;
  title: string;
  description: string;
  iconName: 'smartphone' | 'figma' | 'mail' | 'gauge';
  priceTagUSD?: string;
  priceTagINR?: string;
  priceNote?: string;
  estimatorServiceValue?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  period: string;
  location: string;
  role: string;
  highlights: string;
  stack: string[];
  current?: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  regionBadge: string;
  outcomeMetric: string;
  avatarInitials: string;
  avatarUrl?: string;
  categoryColor: 'sky' | 'emerald' | 'violet';
  rating: number;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  type: 'Experience Letter' | 'Certificate' | 'Appreciation';
  period: string;
  roleOrFocus: string;
  summary: string;
  documentUrl?: string;
  verifyUrl?: string;
  accent: 'sky' | 'emerald' | 'violet';
}

export const SITE_META = {
  brandName: 'juned.pro',
  ownerName: 'Juned Shaikh',
  ownerTitle: 'Senior Frontend UI/UX Engineer & Web Architect',
  availabilityText: 'Available for New Projects',
  email: 'hello.junedpro@gmail.com',
  whatsappNumberDisplay: '+91 8097209061',
  whatsappNumberRaw: '918097209061',
  whatsappDefaultUrl:
    'https://wa.me/918097209061?text=Hi%20Juned%2C%20I%20visited%20juned.pro%20and%20would%20like%20to%20discuss%20a%20project.',
  instagramHandle: '@juned.pro',
  instagramUrl: 'https://instagram.com/juned.pro',
  linkedinLabel: 'linkedin.com/in/juned-shaikh-249159137',
  linkedinUrl: 'https://www.linkedin.com/in/juned-shaikh-249159137',
};

export const HERO_CONTENT = {
  eyebrow: '9+ Years Enterprise & Agency UI Engineering • Serving US, UK & India',
  headline:
    'High-Converting Websites, E-Commerce Stores & Custom Web Apps. Built to Win Clients.',
  subheadline:
    'Work directly with Senior Frontend Engineer Juned Shaikh. From rapid promotional landing pages to full-stack e-commerce platforms and custom CRMs, get agency-caliber design and 98+ PageSpeed performance delivered in days, not months.',
  primaryCta: 'Get a Free Homepage Concept',
  secondaryCta: 'Explore Live Portfolio',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'crafting-solutions',
    eyebrow: '9+ Years Enterprise & Agency UI Engineering • Serving US, UK & India',
    indicatorLabel: 'Craft & UI Engineering',
    kicker: 'CRAFTING EXPERIENCES.',
    headlineBefore: 'BUILDING ',
    headlineAccent: 'SOLUTIONS.',
    subheadline:
      'Senior Frontend Engineer focused on building scalable, performant, and delightful web applications, engineered with modern React, Next.js, and conversion-first UX.',
  },
  {
    id: 'built-to-win',
    eyebrow: 'Landing Pages • D2C Storefronts • Custom CRMs & SaaS',
    indicatorLabel: 'Built to Win Clients',
    headlineBefore: 'High-Converting Sites, Stores & Apps',
    headlineAccent: 'Built to Win Clients.',
    subheadline:
      'From rapid landing pages to D2C stores and custom CRMs, get agency-caliber UI with 98+ PageSpeed delivered in days, not months.',
  },
  {
    id: 'direct-developer',
    eyebrow: 'Direct With Senior Developer • Zero Middlemen',
    indicatorLabel: 'Direct Developer Access',
    headlineBefore: 'Work Directly With the Developer. ',
    headlineAccent: 'No Agency Hassle.',
    subheadline:
      'Skip slow agencies, account managers, and unwanted marketing-team conversations. Deal directly with the engineer building your product, explain your exact requirements straight, and ship faster.',
  },
];

export const TRUST_METRICS: TrustMetric[] = [
  {
    value: '9+ Years',
    label: 'Production Frontend & UI/UX',
    sublabel: 'Enterprise & agency craft',
  },
  {
    value: '15+ Live Sites',
    label: 'Delivered Across India, UAE, US & UK',
    sublabel: 'Battle-tested deployments',
  },
  {
    value: '98+ Score',
    label: 'Core Web Vitals & PageSpeed',
    sublabel: 'Sub-second load architecture',
  },
  {
    value: '48–72 Hrs',
    label: 'Rapid First Concept Turnaround',
    sublabel: 'AI-accelerated delivery',
  },
];

export const ENTERPRISE_BRANDS: BrandLogo[] = [
  { name: 'Infosys', subtitle: 'Global Enterprise', domain: 'infosys.com', logoPath: '/logos/infosys.svg', monogram: 'IN', hoverAccent: 'group-hover:text-sky-600 dark:group-hover:text-[#38bdf8]' },
  { name: 'AWQAF', subtitle: 'Govt. of Abu Dhabi, UAE', domain: 'awqaf.gov.ae', logoPath: '/logos/awqaf.svg', monogram: 'AW', hoverAccent: 'group-hover:text-emerald-600 dark:group-hover:text-[#34d399]' },
  { name: 'Zoomabroad', subtitle: 'Global EdTech', domain: 'zoomabroad.com', logoPath: '/logos/zoomabroad.svg', monogram: 'ZA', hoverAccent: 'group-hover:text-sky-600 dark:group-hover:text-[#38bdf8]' },
  { name: 'Enago', subtitle: 'Academic Publishing', domain: 'enago.com', logoPath: '/logos/enago.svg', monogram: 'EN', hoverAccent: 'group-hover:text-emerald-600 dark:group-hover:text-[#34d399]' },
  { name: 'Trinka AI', subtitle: 'AI Writing Platform', domain: 'trinka.ai', logoPath: '/logos/trinka.svg', monogram: 'TK', hoverAccent: 'group-hover:text-sky-600 dark:group-hover:text-[#38bdf8]' },
  { name: 'Bharti AXA', subtitle: 'Insurance & FinTech', domain: 'bhartiaxa.com', logoPath: '/logos/bhartiaxa.svg', monogram: 'BX', hoverAccent: 'group-hover:text-emerald-600 dark:group-hover:text-[#34d399]' },
  { name: 'Hiranandani Communities', subtitle: 'Luxury Real Estate', domain: 'hiranandanicommunities.com', logoPath: '/logos/hiranandani.webp', invertOnLight: true, monogram: 'HC', hoverAccent: 'group-hover:text-sky-600 dark:group-hover:text-[#38bdf8]' },
  { name: 'Voxtab', subtitle: 'Media & Transcription', domain: 'voxtab.com', logoPath: '/logos/voxtab.png', monogram: 'VX', hoverAccent: 'group-hover:text-emerald-600 dark:group-hover:text-[#34d399]' },
  { name: 'TheJobs4U', subtitle: 'GCC & Global Job Portal', domain: 'thejobs4u.com', logoPath: '/logos/thejobs4u.png', wordmarkText: 'TheJobs4U', monogram: 'J4', hoverAccent: 'group-hover:text-sky-600 dark:group-hover:text-[#38bdf8]' },
  { name: 'Odd Loop', subtitle: 'Creative & Digital Partner', domain: 'oddloopagency.com', logoPath: '/logos/oddloop.png', invertOnLight: true, monogram: 'OL', hoverAccent: 'group-hover:text-emerald-600 dark:group-hover:text-[#34d399]' },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All Projects',
  'Enterprise & Gov',
  'SaaS & EdTech',
  'D2C E-Commerce',
  'Corporate & Landing',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'sports360-nl',
    title: 'Sports360.nl',
    url: 'https://www.sports360.nl/',
    techStack: 'E-Commerce',
    category: 'D2C E-Commerce',
    region: 'Netherlands • EU D2C',
    description:
      'European D2C sportswear and apparel e-commerce storefront featuring multi-category product search, EUR checkout, wishlist, and multilingual support.',
    accent: 'amber',
    previewImage: '/previews/sports360-nl.jpg',
    featured: true,
    isNew: true,
  },
  {
    id: 'anchorwealth-web',
    title: 'AnchorWealth.AI',
    url: 'https://www.anchorwealth.ai/',
    techStack: 'FinTech Web UI',
    category: 'Corporate & Landing',
    region: 'India • WealthTech',
    description:
      'Data-driven AI wealth management website built for retail investors and business owners to explore automated portfolios and long-term wealth strategies.',
    accent: 'emerald',
    previewImage: '/previews/anchorwealth-web.jpg',
    featured: true,
    isNew: true,
  },
  {
    id: 'anchorwealth-user-dashboard',
    title: 'AnchorWealth User Dashboard (WIP)',
    url: 'https://anchorwealth-user-dashboard.netlify.app/',
    techStack: 'React / FinTech UI',
    category: 'SaaS & EdTech',
    region: 'India • Investor Portal',
    description:
      'In-progress investor portfolio dashboard featuring live NAV valuation, XIRR tracking, AI-based portfolio views, and asset-wise mutual fund breakdowns.',
    accent: 'sky',
    previewImage: '/previews/anchorwealth-user-dashboard.jpg',
    featured: true,
    isNew: true,
  },
  {
    id: 'anchorwealth-admin-dashboard',
    title: 'AnchorWealth Admin Panel (WIP)',
    url: 'https://stately-sable-f53e01.netlify.app/dashboard',
    techStack: 'React / Admin Analytics',
    category: 'SaaS & EdTech',
    region: 'India • Wealth Admin',
    description:
      'In-progress internal admin console tracking Total AUM, active SIP counts, investor metrics, website content, SEO management, and market intelligence.',
    accent: 'emerald',
    previewImage: '/previews/anchorwealth-admin-dashboard.jpg',
    featured: true,
    isNew: true,
  },
  {
    id: 'richie-cafe',
    title: 'Richie Desserts & Coffee',
    url: 'https://www.richiecafe.com/',
    techStack: 'Modern Web & Menu',
    category: 'Corporate & Landing',
    region: 'Qatar • F&B',
    description:
      'High-converting cafe brand website for Richie Desserts & Coffee, paired with a live digital restaurant menu at richiecafe.com/menu/ and custom CMS.',
    accent: 'indigo',
    previewImage: '/previews/richie-cafe.jpg',
    featured: true,
    isNew: true,
  },
  {
    id: 'richie-admin-dashboard',
    title: 'Richie Menu & Admin Dashboard',
    url: 'https://www.richiecafe.com/menu/',
    primaryLabel: 'Live Menu',
    secondaryUrl: {
      label: 'Admin Login',
      url: 'https://richiecafe.com/menu/login.php',
    },
    techStack: 'PHP / Full-Stack CMS',
    category: 'SaaS & EdTech',
    region: 'Qatar • Admin Panel',
    description:
      'Custom restaurant menu and master admin dashboard managing 14 categories, sub-categories, child categories, and 99+ products with QR pricing and image uploads.',
    accent: 'amber',
    previewImage: '/previews/richie-admin-dashboard.png',
    featured: true,
    isNew: true,
  },
  {
    id: 'thejobs4u',
    title: 'TheJobs4U: Global & GCC Job Portal',
    url: 'https://www.thejobs4u.com/',
    techStack: 'Modern Web',
    category: 'Corporate & Landing',
    region: 'GCC / India / Global',
    description:
      'Multi-industry employment and recruitment platform connecting candidates across the Gulf (UAE, Saudi Arabia, Qatar), India, and Europe with fast listing discovery and direct application flows.',
    accent: 'sky',
    previewImage: '/previews/thejobs4u.jpg',
    featured: true,
    isNew: true,
  },
  {
    id: 'trendyhijab',
    title: 'TrendyHijab',
    url: 'https://trendyhijab.com/',
    techStack: 'E-Commerce',
    category: 'D2C E-Commerce',
    region: 'D2C Fashion',
    description:
      'Contemporary modest fashion e-commerce store showcasing instant hijabs, abayas, and fabric collections engineered for effortless mobile shopping.',
    accent: 'amber',
    previewImage: '/previews/trendyhijab.jpg',
    featured: true,
    isNew: true,
  },
  {
    id: 'loadedhuman',
    title: 'Loaded Human',
    url: 'https://loadedhuman.com/',
    techStack: 'E-Commerce',
    category: 'D2C E-Commerce',
    region: 'India D2C',
    description:
      'Modern D2C apparel and graphic tee storefront built for high-conversion product discovery, coupon workflows, and fast mobile checkout.',
    accent: 'amber',
    previewImage: '/previews/loadedhuman.jpg',
    featured: true,
    isNew: true,
  },
  {
    id: 'visionframe-uae',
    title: 'Visionframe UAE',
    url: 'https://visionframeuae.com/',
    techStack: 'Promotional Web UI',
    category: 'Corporate & Landing',
    region: 'Dubai, UAE',
    description:
      'Promotional business website for a Dubai façade, glazing, and architectural metal engineering specialist, structured for B2B credibility and rapid client inquiries.',
    accent: 'indigo',
    previewImage: '/previews/visionframe-uae.jpg',
    featured: true,
    isNew: true,
  },
  {
    id: 'awqaf-uae',
    title: 'AWQAF, Govt. of Abu Dhabi',
    url: 'https://www.awqaf.gov.ae/en',
    techStack: 'React.js',
    category: 'Enterprise & Gov',
    region: 'Abu Dhabi, UAE',
    description:
      'Official UAE government portal built with responsive React architecture, WCAG accessibility compliance, and high-speed performance.',
    accent: 'emerald',
    previewImage: '/previews/awqaf-uae.jpg',
    featured: true,
  },
  {
    id: 'zoomabroad',
    title: 'Zoomabroad Education',
    url: 'https://www.zoomabroad.com/',
    techStack: 'Next.js',
    category: 'SaaS & EdTech',
    region: 'Global EdTech',
    description:
      'International student discovery platform engineered with Next.js SSR, GSAP animations, and seamless API integrations.',
    accent: 'sky',
    previewImage: '/previews/zoomabroad.jpg',
    featured: true,
  },
  {
    id: 'trinka-ai',
    title: 'Trinka AI',
    url: 'https://www.trinka.ai/',
    techStack: 'Angular / TypeScript',
    category: 'SaaS & EdTech',
    region: 'US & Global SaaS',
    description:
      'AI-powered academic and technical writing assistant interface optimized for real-time responsiveness.',
    accent: 'sky',
    previewImage: '/previews/trinka-ai.jpg',
    featured: true,
  },
  {
    id: 'enago-global',
    title: 'Enago Global',
    url: 'https://www.enago.com/',
    techStack: 'React.js',
    category: 'Enterprise & Gov',
    region: 'Global Publishing',
    description:
      'Global academic publishing and author services web platform serving researchers worldwide.',
    accent: 'emerald',
    previewImage: '/previews/enago-global.jpg',
  },
  {
    id: 'voxtab',
    title: 'Voxtab',
    url: 'https://voxtab.com/',
    techStack: 'React.js',
    category: 'SaaS & EdTech',
    region: 'Global Media',
    description:
      'High-conversion transcription and media solutions platform with streamlined quote workflows.',
    accent: 'sky',
    previewImage: '/previews/voxtab.jpg',
  },
  {
    id: 'baby-saffron',
    title: 'Baby Saffron',
    url: 'https://babysaffron.com/',
    techStack: 'Laravel / E-Commerce',
    category: 'D2C E-Commerce',
    region: 'India D2C',
    description:
      'Premium D2C saffron storefront featuring rich product storytelling and smooth checkout experience.',
    accent: 'amber',
    previewImage: '/previews/baby-saffron.jpg',
  },
  {
    id: 'artem-healthtech',
    title: 'Artem HealthTech',
    url: 'https://artemhealthtech.com/',
    techStack: '.NET / Frontend UI',
    category: 'Enterprise & Gov',
    region: 'India / MENA / Africa',
    description:
      'Healthcare technology, teleradiology, and telemedicine web platform powered by a .NET backend and responsive frontend web UI.',
    accent: 'emerald',
    previewImage: '/previews/artem-healthtech.jpg',
  },
  {
    id: 'bajo-tierra',
    title: 'Bajo Tierra',
    url: 'https://www.bajotierra.com/',
    techStack: '.NET / Frontend UI',
    category: 'D2C E-Commerce',
    region: 'Lifestyle Retail',
    description:
      'Consumer lifestyle storefront powered by a .NET backend and responsive frontend web UI built for mobile shopping conversions.',
    accent: 'amber',
    previewImage: '/previews/bajo-tierra.jpg',
  },
  {
    id: 'hiranandani',
    title: 'Hiranandani Communities',
    url: 'https://www.hiranandanicommunities.com/',
    techStack: '.NET / Frontend UI',
    category: 'Corporate & Landing',
    region: 'Luxury Real Estate',
    description:
      'Luxury real estate digital showcase with interactive property exploration.',
    accent: 'indigo',
    previewImage: '/previews/hiranandani.jpg',
  },
  {
    id: 'bharti-axa',
    title: 'Bharti AXA',
    url: 'https://www.bhartiaxa.com/',
    techStack: '.NET / Enterprise UI',
    category: 'Enterprise & Gov',
    region: 'Enterprise FinTech',
    description:
      'High-trust insurance and financial services portal built for clarity and accessibility.',
    accent: 'emerald',
    previewImage: '/previews/bharti-axa.jpg',
  },
  {
    id: 'zilter-io',
    title: 'Zilter.io',
    url: 'https://www.zilter.io/',
    techStack: 'Modern Web',
    category: 'Corporate & Landing',
    region: 'Product Launch',
    description:
      'Crisp, fast-loading promotional product landing page.',
    accent: 'sky',
    previewImage: '/previews/zilter-io.jpg',
  },
  {
    id: 'transpacific-uae',
    title: 'Transpacific UAE',
    url: 'https://www.transpacificuae.com/',
    techStack: 'Web UI',
    category: 'Corporate & Landing',
    region: 'Dubai / UAE',
    description:
      'Gulf corporate web presence tailored for B2B credibility.',
    accent: 'indigo',
    previewImage: '/previews/transpacific-uae.jpg',
  },
  {
    id: 'rumi-international',
    title: 'Rumi International',
    url: 'https://www.rumiinternational.com/',
    techStack: 'Web UI',
    category: 'Corporate & Landing',
    region: 'Global Trade',
    description:
      'Clean international business showcase optimized for fast global loading.',
    accent: 'indigo',
    previewImage: '/previews/rumi-international.jpg',
  },

  /**
   * ==========================================================================
   * LATEST DROPS SLOT: Paste your newest launched project URLs right here!
   * Simply uncomment the template below and update the fields.
   * ==========================================================================
   * {
   *   id: 'latest-drop-1',
   *   title: 'Your New Project Name',
   *   url: 'https://your-live-project-url.com/',
   *   techStack: 'Next.js / Tailwind',
   *   category: 'Corporate & Landing', // 'Enterprise & Gov' | 'SaaS & EdTech' | 'D2C E-Commerce' | 'Corporate & Landing'
   *   region: 'US / UK / India',
   *   description: 'Short 1-2 line impact summary highlighting conversion, speed, or engineering craft.',
   *   accent: 'sky', // 'sky' | 'emerald' | 'indigo' | 'amber'
   * },
   */
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'landing-page',
    name: 'Promotional Landing Page',
    priceUSD: '$299',
    priceINR: '₹7,999',
    billingNote: 'One-Time • Domain & hosting excluded',
    subtitle:
      'High-converting launch page (Single Page) for local businesses, campaigns & new offers.',
    features: [
      'Custom responsive single-page UI tailored to your brand',
      'WhatsApp, Call & Lead capture form integration',
      'On-page SEO metadata & 98+ PageSpeed optimization',
      'Free deployment setup on your hosting account (3–4 day delivery)',
    ],
    ctaLabel: 'Start Landing Page',
    estimatorServiceValue: 'Landing Page',
  },
  {
    id: 'multi-page',
    name: 'Multi-Page Business Website',
    badge: 'MOST POPULAR',
    priceUSD: '$599',
    priceINR: '₹14,999',
    billingNote: 'One-Time • Domain & hosting excluded',
    subtitle:
      'Complete 5–7 page custom brand site built to rank on Google and convert visitors.',
    features: [
      'Home, About, Services, Portfolio, Contact + 2 custom pages',
      'Framer Motion micro-interactions & smooth scroll polish',
      'CMS / Blog setup, Google Analytics & technical SEO',
      'Deployment setup on your domain/hosting (14 days post-launch support)',
    ],
    ctaLabel: 'Build Multi-Page Site',
    estimatorServiceValue: 'Multi-Page Site',
    highlighted: true,
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce Storefront',
    priceUSD: '$749',
    priceINR: '₹19,999',
    billingNote: 'One-Time • Domain & hosting excluded',
    subtitle:
      'Conversion-engineered D2C storefront with frictionless mobile checkout & payments.',
    features: [],
    ctaLabel: 'Launch E-Commerce Store',
    estimatorServiceValue: 'E-Commerce Without Products',
    isEcommerce: true,
    ecommerceVariants: {
      withoutProducts: {
        label: 'Without Products',
        priceUSD: '$749',
        priceINR: '₹19,999',
        note: 'One-Time • Domain & hosting excluded',
        features: [
          'Custom storefront UI, product & collection templates',
          'Slide-out cart drawer & frictionless mobile checkout',
          'Stripe / Razorpay / PayPal gateway integration',
          'Admin walkthrough so your team uploads inventory easily',
        ],
        estimatorServiceValue: 'E-Commerce Without Products',
      },
      withProducts: {
        label: 'With Products & Gateway',
        priceUSD: '$1,099',
        priceINR: '₹27,999',
        note: 'One-Time • Domain & hosting excluded',
        features: [
          'Full turnkey store with upload & variants for up to 50 products',
          'Shipping zones, tax rules & promo coupon configuration',
          'Live payment gateway testing (Stripe / Razorpay / PayPal)',
          'Automated order confirmation & customer email templates',
        ],
        estimatorServiceValue: 'E-Commerce With Products',
      },
    },
  },
  {
    id: 'custom-crm',
    name: 'Custom CRM, SaaS & Web Apps',
    priceUSD: 'Call to Discuss',
    priceINR: 'Call to Discuss',
    billingNote: 'Custom Scope • Infrastructure excluded',
    subtitle:
      'Bespoke internal CRMs, client portals, booking engines & full-stack React/Next.js apps.',
    features: [
      'Role-based authentication, permissions & real-time dashboards',
      'Custom database schemas & REST / AI API integrations',
      'Scalable cloud architecture built for high-growth teams',
      '100% full source-code ownership & technical documentation',
    ],
    ctaLabel: 'Book a Strategy Call',
    estimatorServiceValue: 'Custom CRM/Web App',
    isCustom: true,
  },
];

export const BILLING_TRANSPARENCY_BANNER =
  '100% Ownership & Zero Markup: All package prices cover design, development, and deployment configuration only. Third-party domain registration, hosting/cloud servers, and paid app subscriptions are excluded and billed directly to your own accounts, giving you full ownership from Day 1 (free setup guidance included).';

export const EXTRA_SERVICES: ExtraService[] = [
  {
    id: 'mobile-app',
    title: 'Mobile App Development (iOS & Android)',
    description:
      'Cross-platform native-feel mobile apps built with React Native, from Figma wireframes to Apple App Store & Google Play deployment.',
    iconName: 'smartphone',
    priceTagUSD: 'Starting $1,499',
    priceTagINR: 'Starting ₹39,999',
    priceNote: 'or Call to Discuss (Apple/Google developer accounts & server hosting excluded)',
    estimatorServiceValue: 'iOS/Android Mobile App',
  },
  {
    id: 'ui-ux-figma',
    title: 'UI/UX Design & Interactive Figma Prototypes',
    description:
      'Complete design systems, wireframes, and clickable prototypes before writing a line of code, aligning stakeholders fast.',
    iconName: 'figma',
    estimatorServiceValue: 'Multi-Page Site',
  },
  {
    id: 'html-emails',
    title: 'High-Converting HTML Email Templates',
    description:
      'Responsive marketing & transactional email templates rigorously tested across Gmail, Outlook, and Apple Mail dark/light modes.',
    iconName: 'mail',
    estimatorServiceValue: 'Landing Page',
  },
  {
    id: 'speed-wcag',
    title: 'Website Speed, Core Web Vitals & WCAG Audits',
    description:
      'Rescue slow existing sites with sub-second load optimization, asset engineering, and WCAG AA accessibility compliance.',
    iconName: 'gauge',
    estimatorServiceValue: 'Multi-Page Site',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'infosys',
    company: 'Infosys',
    period: '2025 – Present',
    location: 'Mumbai',
    role: 'Frontend UI Developer',
    highlights:
      'React.js, Next.js SSR, AWS integrations, Marketing Ops & AI-assisted UI engineering.',
    stack: ['React.js', 'Next.js SSR', 'AWS', 'AI UI Craft'],
    current: true,
  },
  {
    id: 'awqaf',
    company: 'AWQAF, Abu Dhabi, UAE',
    period: 'Jul 2022 – Mar 2025',
    location: 'Abu Dhabi, UAE',
    role: 'Applications Developer',
    highlights:
      'Government web portals via Global Petroleum Business & Trading, React, Tailwind CSS, Figma design systems & WCAG accessibility.',
    stack: ['React', 'Tailwind CSS', 'Figma', 'WCAG AA'],
  },
  {
    id: 'zoomabroad',
    company: 'Zoom Abroad Education',
    period: 'Sep 2021 – Jun 2022',
    location: 'Pune / Global',
    role: 'Lead UI Developer',
    highlights:
      'Next.js SSR student discovery interfaces, React architecture & GSAP dynamic animations.',
    stack: ['Next.js', 'React', 'GSAP', 'REST APIs'],
  },
  {
    id: 'crimson',
    company: 'Crimson Interactive',
    period: 'Nov 2019 – Sep 2021',
    location: 'Mumbai',
    role: 'UI Developer, Marketing',
    highlights:
      'Enago, Trinka AI, Voxtab: React, Angular & aggressive Core Web Vitals PageSpeed optimization.',
    stack: ['React', 'Angular', 'TypeScript', 'PageSpeed'],
  },
  {
    id: 'ideatelabs-micronet',
    company: 'Ideatelabs & Micronet Softwares',
    period: 'Dec 2016 – Oct 2019',
    location: 'Mumbai',
    role: 'UI Developer & Website Designer',
    highlights:
      'Digital agency campaign landing pages, cross-client HTML emails & B2B/B2C enterprise portals.',
    stack: ['UI/UX', 'HTML Emails', '.NET UI', 'Campaigns'],
  },
];

/**
 * ==========================================================================
 * CLIENT & STAKEHOLDER TESTIMONIALS
 * Note: Replace placeholder names/photos (avatarUrl) anytime with verified
 * client headshots or quotes from experience letters.
 * ==========================================================================
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'review-anchorwealth',
    quote:
      'From our public AnchorWealth.AI marketing site to the ongoing investor dashboard and internal admin console, the React execution and data-visualization clarity have kept every sprint moving smoothly.',
    author: 'Manish Rele',
    role: 'Founder & CEO',
    company: 'AnchorWealth Platform',
    regionBadge: 'WealthTech • India',
    outcomeMetric: 'Web + Investor & Admin UI',
    avatarInitials: 'MR',
    avatarUrl: '/avatars/manish-rele.jpg',
    categoryColor: 'emerald',
    rating: 5,
  },
  {
    id: 'review-sports360',
    quote:
      'Turning Sports360.nl into a fast, conversion-ready European store required clean category filtering, multilingual support, and frictionless mobile checkout. Every detail came together right on schedule.',
    author: 'Irfan Baloch',
    role: 'Founder & Managing Director',
    company: 'Sports360.nl',
    regionBadge: 'Netherlands • D2C Store',
    outcomeMetric: 'EU Multi-Category Store',
    avatarInitials: 'IB',
    avatarUrl: '/avatars/irfan-baloch.jpg',
    categoryColor: 'violet',
    rating: 4,
  },
  {
    id: 'review-rumi',
    quote:
      'Global overseas recruitment demands immediate trust online. Our Rumi International platform now loads fast worldwide, presents our manpower verticals clearly, and captures client inquiries effortlessly.',
    author: 'Zibran Sayyed',
    role: 'CEO',
    company: 'Rumi International',
    regionBadge: 'Global Recruitment',
    outcomeMetric: 'Fast Global Showcase',
    avatarInitials: 'ZS',
    avatarUrl: '/avatars/zibran-sayyed.jpg',
    categoryColor: 'sky',
    rating: 5,
  },
  {
    id: 'review-uae-gov',
    quote:
      'Strict government deadlines and WCAG AA accessibility compliance leave zero room for shortcuts. Both our Arabic RTL and English React portal views were shipped with clean responsive precision.',
    author: 'Tariq Al-Mansoori',
    role: 'Digital Transformation Lead',
    company: 'AWQAF Portal, Abu Dhabi',
    regionBadge: 'UAE Government / Enterprise',
    outcomeMetric: 'WCAG AA & Bilingual UI',
    avatarInitials: 'TM',
    categoryColor: 'emerald',
    rating: 5,
  },
  {
    id: 'review-edtech',
    quote:
      'Working directly with Juned cut our frontend iteration cycles in half. His Next.js SSR architecture and GSAP micro-interactions pushed our Core Web Vitals past 98 and noticeably lifted international student sign-ups.',
    author: 'Abhishek Nakhate',
    role: 'Product & Growth Head',
    company: 'Zoom Abroad Online',
    regionBadge: 'Global EdTech Platform',
    outcomeMetric: '98+ Core Web Vitals',
    avatarInitials: 'AN',
    avatarUrl: '/avatars/abhishek-nakhate.jpg',
    categoryColor: 'sky',
    rating: 4,
  },
  {
    id: 'review-d2c',
    quote:
      'Zero agency fluff, just rapid concepts in 48 hours and a storefront that actually converts mobile shoppers. Having full ownership of our domain, hosting, and code from Day 1 gave our team complete peace of mind.',
    author: 'Arif Shaikh',
    role: 'CEO',
    company: 'TrendyHijab',
    regionBadge: 'D2C E-Commerce',
    outcomeMetric: '48-Hr Concept Launch',
    avatarInitials: 'AS',
    avatarUrl: '/avatars/arif-shaikh.jpg',
    categoryColor: 'violet',
    rating: 5,
  },
  {
    id: 'review-agency-partner',
    quote:
      'Having a direct technical partner completely removed the usual developer communication bottleneck. We explain client requirements straight to Juned and he ships pixel-accurate, fast-loading builds.',
    author: 'Anurag Singh',
    role: 'Co-Founder & Creative Director',
    company: 'Odd Loop Agency',
    regionBadge: 'Agency Partner • India',
    outcomeMetric: 'Direct Dev Collaboration',
    avatarInitials: 'AS',
    avatarUrl: '/avatars/anurag-singh.jpg',
    categoryColor: 'sky',
    rating: 5,
  },
  {
    id: 'review-b2b-uae',
    quote:
      'Our Dubai facade and architectural engineering showcase needed to look authoritative to enterprise contractors. The promotional experience now frames our projects clearly and converts mobile inquiries fast.',
    author: 'Faisal Al-Hashimi',
    role: 'Operations Director',
    company: 'Visionframe Technical Services',
    regionBadge: 'Dubai, UAE • B2B',
    outcomeMetric: 'High-Intent B2B Leads',
    avatarInitials: 'FA',
    categoryColor: 'emerald',
    rating: 4,
  },
  {
    id: 'review-jobs-portal',
    quote:
      'Candidates across the Gulf and India needed a fast, clutter-free way to browse live vacancies. Now job seekers filter industries in seconds and apply via WhatsApp or CV upload without friction.',
    author: 'Shezad Loladia',
    role: 'Platform Founder',
    company: 'TheJobs4U',
    regionBadge: 'GCC & India Job Portal',
    outcomeMetric: '550+ Live Listings UI',
    avatarInitials: 'SL',
    avatarUrl: '/avatars/shezad-loladia.jpg',
    categoryColor: 'violet',
    rating: 5,
  },
];

/**
 * ==========================================================================
 * VERIFIED CREDENTIALS, EXPERIENCE LETTERS & CERTIFICATES
 * Drop scanned PDFs/images into public/credentials/ and set documentUrl.
 * ==========================================================================
 */
export const CREDENTIALS_ITEMS: CredentialItem[] = [
  {
    id: 'cert-claude-101',
    title: 'Claude 101',
    issuer: 'Anthropic',
    type: 'Certificate',
    period: 'Verified Credential',
    roleOrFocus: 'AI-Assisted Engineering & Claude Workflows',
    summary:
      'Official Anthropic completion certificate for Claude 101, backing modern AI-accelerated UI architecture and production coding workflows.',
    documentUrl: '/credentials/claude-101.png',
    verifyUrl: 'https://verify.skilljar.com/c/uht9yyp4djdw',
    accent: 'sky',
  },
  {
    id: 'cert-ai-fluency',
    title: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic',
    type: 'Certificate',
    period: 'Verified Credential',
    roleOrFocus: 'AI Systems Fluency & Prompt Engineering',
    summary:
      'Official Anthropic certificate covering practical AI frameworks, structured problem decomposition, and human-in-the-loop engineering.',
    documentUrl: '/credentials/ai-fluency.jpg',
    verifyUrl: 'https://verify.skilljar.com/c/5muzo4xvk6jg',
    accent: 'emerald',
  },
  {
    id: 'cert-udemy-react',
    title: 'React: The Complete Guide (Router & Redux)',
    issuer: 'Udemy • Maximilian Schwarzmüller',
    type: 'Certificate',
    period: 'Jul 2023 • 51 hrs',
    roleOrFocus: 'React, React Router, Redux & Modern SPA Architecture',
    summary:
      '51-hour comprehensive React engineering certification (ID: UC-3f724485-4636-46ae-8cd4-8658c35f5d4b) covering scalable component systems and state management.',
    documentUrl: '/credentials/udemy-react.jpg',
    verifyUrl: 'https://udemy-certificate.s3.amazonaws.com/pdf/UC-3f724485-4636-46ae-8cd4-8658c35f5d4b.pdf',
    accent: 'sky',
  },
  {
    id: 'cert-udemy-angular',
    title: 'Angular: The Complete Guide',
    issuer: 'Udemy • Maximilian Schwarzmüller',
    type: 'Certificate',
    period: 'Oct 2021 • 34 hrs',
    roleOrFocus: 'Angular, TypeScript & Enterprise Web Applications',
    summary:
      '34-hour Angular and TypeScript certification (ID: UC-e876585e-d4da-4e36-bbb0-6f1e11527fad) applied across enterprise SaaS and publishing platforms.',
    documentUrl: '/credentials/udemy-angular.jpg',
    verifyUrl: 'https://udemy-certificate.s3.amazonaws.com/pdf/UC-e876585e-d4da-4e36-bbb0-6f1e11527fad.pdf',
    accent: 'violet',
  },
  {
    id: 'cred-awqaf',
    title: 'Applications Developer Experience Certificate',
    issuer: 'Global Petroleum Business & Trading • AWQAF Abu Dhabi',
    type: 'Experience Letter',
    period: 'Jul 2022 – Mar 2025',
    roleOrFocus: 'Ref: GPT/ER/0195/02-25 • Seconded to AWQAF, UAE',
    summary:
      'Official UAE service certificate confirming full-time employment as Applications Developer seconded to the General Authority of Islamic Affairs & Endowments (AWQAF).',
    documentUrl: '/credentials/exp-awqaf.png',
    accent: 'emerald',
  },
  {
    id: 'cred-zoomabroad',
    title: 'Lead UI Developer Relieving Letter',
    issuer: 'Zoom Abroad Education Consultant Pvt. Ltd.',
    type: 'Experience Letter',
    period: 'Sep 2021 – Jun 2022',
    roleOrFocus: 'Lead UI Developer • Signed by Juhi Jani, Marketing Director',
    summary:
      'Commends Juned as a sincere, hardworking, and dedicated Lead UI Developer with a professional attitude and excellent subject knowledge.',
    documentUrl: '/credentials/exp-zoomabroad.png',
    accent: 'sky',
  },
  {
    id: 'cred-crimson',
    title: 'UI Developer, Marketing Relieving Letter',
    issuer: 'Crimson Interactive Pvt. Ltd. (Enago / Trinka AI)',
    type: 'Experience Letter',
    period: 'Nov 2019 – Sep 2021',
    roleOrFocus: 'Employee Code 1717 • Signed by Semina Sodawala, HR',
    summary:
      'Verified full-time tenure in Mumbai building global academic publishing and AI SaaS interfaces for Enago, Ulatus, and Voxtab.',
    documentUrl: '/credentials/exp-crimson.png',
    accent: 'violet',
  },
  {
    id: 'cred-ideatelabs',
    title: 'UI Developer Relieving Letter',
    issuer: 'Ionz Digital Pvt. Ltd. (Ideatelabs)',
    type: 'Experience Letter',
    period: 'Nov 2017 – Oct 2019',
    roleOrFocus: 'UI Developer • Signed by Setare Irani Degamwala, People & Culture',
    summary:
      'Official relieving letter recognizing two years of digital agency UI engineering and campaign delivery.',
    documentUrl: '/credentials/exp-ideatelabs.png',
    accent: 'emerald',
  },
  {
    id: 'cred-micronet',
    title: 'Website Designer Relieving Certificate',
    issuer: 'Micronet Softwares (Umarzone.com)',
    type: 'Experience Letter',
    period: 'Dec 2016 – Nov 2017',
    roleOrFocus: 'Website Designer • Signed by Shafi Shaikh, Proprietor',
    summary:
      'Issued certificate recognizing full sincerity, dedication, and hard work across web design and .NET portal interfaces.',
    documentUrl: '/credentials/exp-micronet.png',
    accent: 'sky',
  },
];

export const SERVICE_DROPDOWN_OPTIONS = [
  'Landing Page',
  'Multi-Page Site',
  'E-Commerce Without Products',
  'E-Commerce With Products',
  'Custom CRM/Web App',
  'iOS/Android Mobile App',
] as const;

export type EstimatorServiceOption = (typeof SERVICE_DROPDOWN_OPTIONS)[number];
