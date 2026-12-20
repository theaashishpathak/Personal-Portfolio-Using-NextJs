export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export interface ProjectSpec {
  label: string;
  value: string;
  statusDot?: boolean;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectTechGroup {
  label: string;
  items: Array<{ name: string; role: string }>;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  monogram: string;
  category: string;
  year: string;
  industry: string;
  description: string;
  about: string[];
  motto: string;
  image: string;
  screenshots: ProjectScreenshot[];
  displayUrl: string;
  handwrittenNote: string;
  tech: string[];
  specs: ProjectSpec[];
  features: ProjectFeature[];
  architecture: {
    pipeline: string[];
    pillars: Array<{ title: string; description: string }>;
  };
  techGroups: ProjectTechGroup[];
  featured?: boolean;
  isWordPress?: boolean;
  github?: string;
  demo?: string;
}

function createWordPressProject(config: {
  id: number;
  slug: string;
  title: string;
  domain: string;
  monogram: string;
  industry: string;
  subtitle: string;
  description: string;
  handwrittenNote: string;
  motto: string;
  image: string;
  year: string;
  featured?: boolean;
  highlights: [string, string, string];
}): Project {
  const liveUrl = `https://${config.domain}`;
  const { year } = config;

  return {
    id: config.id,
    slug: config.slug,
    title: config.title,
    subtitle: config.subtitle,
    monogram: config.monogram,
    category: "WordPress",
    year,
    industry: config.industry,
    description: config.description,
    about: [
      `${config.title} (${config.domain}) is a custom production WordPress website engineered for ${config.industry.toLowerCase()}, combining a refined visual layout with fast page loads and an intuitive editorial workflow.`,
      "Built with clean responsive templates, structured SEO metadata, security hardening, and performance caching so the client team can publish updates independently without sacrificing Core Web Vitals.",
    ],
    motto: config.motto,
    image: config.image,
    screenshots: [
      { src: config.image, alt: `${config.title} live homepage screenshot` },
    ],
    displayUrl: config.domain,
    handwrittenNote: config.handwrittenNote,
    tech: ["WordPress", "PHP", "JavaScript", "CSS3", "SEO"],
    specs: [
      { label: "Category", value: "WordPress CMS" },
      { label: "Release", value: year },
      { label: "Status", value: "Live in Production", statusDot: true },
      { label: "Industry", value: config.industry },
      { label: "Platform", value: "WordPress / PHP" },
      { label: "Optimization", value: "Core Web Vitals & SEO" },
    ],
    features: [
      {
        title: config.highlights[0],
        description:
          "Tailored section templates and responsive layout structure aligned with the brand's visual identity.",
      },
      {
        title: config.highlights[1],
        description:
          "Asset minification, image optimization, and server-side caching tuned for fast mobile and desktop loads.",
      },
      {
        title: config.highlights[2],
        description:
          "Clean CMS fields, semantic HTML hierarchy, and hardened WordPress configuration for long-term reliability.",
      },
    ],
    architecture: {
      pipeline: [
        "Brand Discovery",
        "Custom Theme Build",
        "Speed & SEO Tuning",
        "Production Launch",
      ],
      pillars: [
        {
          title: "Modular Theme Templates",
          description:
            "Reusable section blocks allowing non-technical editors to update copy and media safely.",
        },
        {
          title: "Performance & Caching",
          description:
            "Deferred scripts, compressed media, and page caching for consistently fast TTFB and LCP.",
        },
        {
          title: "Technical SEO Foundation",
          description:
            "Clean URL structure, structured headings, meta tags, and XML sitemaps configured out of the box.",
        },
        {
          title: "Security & Maintenance",
          description:
            "Hardened endpoints, minimal plugin footprint, and automated backup routines.",
        },
      ],
    },
    techGroups: [
      {
        label: "Frontend & Styling",
        items: [
          {
            name: "HTML5 & CSS3",
            role: "Responsive layout grid, custom typography, and accessible semantic markup.",
          },
          {
            name: "JavaScript",
            role: "Interactive navigation, smooth transitions, and lightweight UI enhancements.",
          },
        ],
      },
      {
        label: "CMS & Backend",
        items: [
          {
            name: "WordPress & PHP",
            role: "Custom templates, hooks, and tailored content management workflows.",
          },
          {
            name: "SEO & Caching",
            role: "Schema metadata, asset optimization, and production caching.",
          },
        ],
      },
    ],
    featured: config.featured,
    isWordPress: true,
    demo: liveUrl,
  };
}

export const PROJECTS: Project[] = [
  {
    id: 12,
    slug: "ruipro",
    title: "RUIPRO",
    subtitle: "Custom WordPress Brand Showcase & Optical AV Catalog",
    monogram: "RP",
    category: "WordPress",
    year: "2026",
    industry: "Optical AV Hardware",
    description:
      "Bespoke custom WordPress theme for RUIPRO (ruipro.com) migrating off legacy Avada to a fast 18-product fiber-optic AV showcase aligned with ruipro.store.",
    about: [
      "RUIPRO (ruipro.com), a SUNIIN Technology brand specializing in 8K 48Gbps fiber-optic HDMI and armored DisplayPort cables, needed a complete redesign aligned with its official Shopify storefront (ruipro.store). Following an interactive UI/UX prototype phase, I led the architectural migration away from the legacy Avada page builder to a lightweight custom WordPress theme.",
      "The production WordPress site serves exclusively as a high-speed brand and product showcase across 18 products in 4 categories, with direct outbound Shop on Official Store links to ruipro.store, reusable no-code content sections, an on-page compliance certificate viewer, 17 migrated news articles, and routed distributor and support inquiries.",
    ],
    motto:
      "Lightweight custom WordPress engineering built to match an international hardware brand's speed and precision.",
    image: "/projects/ruipro.png",
    screenshots: [
      {
        src: "/projects/ruipro.png",
        alt: "RUIPRO official brand showcase homepage",
      },
    ],
    displayUrl: "ruipro.com",
    handwrittenNote: "Custom theme, zero Avada bloat",
    tech: ["WordPress", "Custom Theme", "PHP", "JavaScript", "SEO"],
    specs: [
      { label: "Category", value: "Custom WordPress Theme" },
      { label: "Release", value: "2026" },
      { label: "Status", value: "Live in Production", statusDot: true },
      { label: "Industry", value: "Optical AV Hardware" },
      { label: "Catalog", value: "18 Products · 4 Categories" },
      { label: "Migration", value: "Avada to Custom Theme" },
    ],
    features: [
      {
        title: "Avada to Bespoke Custom WordPress Theme",
        description:
          "Replaced heavy Fusion Builder scripts and shortcodes with a lean custom theme aligned to ruipro.store typography (DM Sans + Inter), clean square-edged styling, and fast Core Web Vitals.",
      },
      {
        title: "18-Product Catalog Routed to Official Store",
        description:
          "Imported 18 products via Shopify CSV across HDMI Cables, DisplayPort Cables, Modules, and Accessories, replacing cart and pricing clutter with direct Shop on Official Store links to ruipro.store and a 2-column mobile grid.",
      },
      {
        title: "No-Code Modular Sections & Compliance Viewer",
        description:
          "Built independent per-product backend fields (available lengths, optional directional installation notices) and reusable image-and-text sections editors can add, reorder, or hide without coding, plus a blurred on-page preview modal for HDMI Forum ATC, CE, RoHS, FCC, REACH, and ISO9001 certificates.",
      },
      {
        title: "Zero-Duplicate News Migration & Support Routing",
        description:
          "Migrated 17 published WordPress XML articles preserving original dates, 4 news categories, matched imagery, and YouTube embeds while keeping drafts unpublished, and configured Contact Us and Distributor inquiries directly to support@ruipro.com.",
      },
    ],
    architecture: {
      pipeline: [
        "Interactive UI Prototype",
        "Custom WordPress Theme",
        "CSV & XML Migration",
        "Production Launch",
      ],
      pillars: [
        {
          title: "Zero Page-Builder Bloat",
          description:
            "Custom semantic templates loading only essential CSS and JavaScript for crisp mobile and desktop load times.",
        },
        {
          title: "Shopify Storefront Alignment",
          description:
            "Clean brand-to-commerce separation routing every purchase CTA to its exact matching product page on ruipro.store.",
        },
        {
          title: "Independent Backend Control",
          description:
            "Self-contained product specs, optional notice blocks, and reusable sections manageable by the client team without developer help.",
        },
        {
          title: "Content Integrity & Routing",
          description:
            "Deduplicated XML news import with preserved publication dates, categories, and direct support@ruipro.com form routing.",
        },
      ],
    },
    techGroups: [
      {
        label: "CMS & Custom Theme",
        items: [
          {
            name: "WordPress & PHP",
            role: "Bespoke theme architecture, independent product fields, reusable section blocks, and XML/CSV migration.",
          },
          {
            name: "Performance & SEO",
            role: "Clean semantic HTML5 hierarchy, compressed assets, HTTPS, and zero page-builder overhead.",
          },
        ],
      },
      {
        label: "Frontend & Commerce Routing",
        items: [
          {
            name: "DM Sans & Inter UI System",
            role: "Responsive desktop, tablet, and 2-column mobile product layouts matching ruipro.store.",
          },
          {
            name: "Official Store Integration",
            role: "Outbound ruipro.store product links, YouTube review embeds, and on-page certificate preview modal.",
          },
        ],
      },
    ],
    featured: true,
    isWordPress: true,
    demo: "https://ruipro.com",
  },
  {
    id: 1,
    slug: "sturdyguyss",
    title: "SturdyGuys",
    subtitle: "Full-Stack Laravel Web Platform",
    monogram: "SG",
    category: "Laravel",
    year: "2026",
    industry: "Web Platform & Commerce",
    description:
      "Production Laravel web application built for sturdyguyss.com featuring modular MVC architecture, dynamic catalog & service workflows, and responsive Blade UI.",
    about: [
      "SturdyGuys (sturdyguyss.com) is my flagship full-stack Laravel build, engineered from the ground up with clean MVC architecture, structured database migrations, and a fast server-rendered frontend.",
      "The platform streamlines content management, customer inquiries, and dynamic pages through a secure admin dashboard while keeping page loads crisp across desktop and mobile devices.",
    ],
    motto:
      "Engineered in Laravel for reliability, speed, and clean maintainability.",
    image: "/projects/sturdyguyss.png",
    screenshots: [
      {
        src: "/projects/sturdyguyss.png",
        alt: "SturdyGuys live homepage screenshot",
      },
    ],
    displayUrl: "sturdyguyss.com",
    handwrittenNote: "Featured Laravel build",
    tech: ["Laravel", "PHP", "MySQL", "Blade", "JavaScript"],
    specs: [
      { label: "Category", value: "Full-Stack Laravel" },
      { label: "Release", value: "2026" },
      { label: "Status", value: "Live in Production", statusDot: true },
      { label: "Industry", value: "Web Platform" },
      { label: "Backend", value: "Laravel / PHP / MySQL" },
      { label: "Frontend", value: "Blade / Tailwind / JS" },
    ],
    features: [
      {
        title: "Modular Laravel MVC Architecture",
        description:
          "Clean separation of routes, controllers, Eloquent models, and reusable Blade components for effortless maintenance.",
      },
      {
        title: "Dynamic Admin & Content Workflows",
        description:
          "Authenticated dashboard enabling real-time management of listings, inquiries, and site content with validation.",
      },
      {
        title: "Optimized Database & Caching",
        description:
          "Indexed MySQL schemas, eager-loaded Eloquent queries, and route/view caching for consistently fast response times.",
      },
      {
        title: "Responsive Production UI",
        description:
          "Mobile-first layouts with clean typography, accessible forms, and SEO-friendly semantic routing.",
      },
    ],
    architecture: {
      pipeline: [
        "HTTP Request",
        "Middleware & Validation",
        "Laravel Controller & Eloquent",
        "Cached Blade View",
      ],
      pillars: [
        {
          title: "Eloquent ORM & Migrations",
          description:
            "Version-controlled MySQL schemas with clean model relationships and query optimization.",
        },
        {
          title: "Authentication & Security",
          description:
            "CSRF protection, input validation, role-guarded admin routes, and secure session handling.",
        },
        {
          title: "Blade Component System",
          description:
            "Reusable server-rendered UI components keeping templates DRY and consistent across pages.",
        },
        {
          title: "Production Deployment",
          description:
            "Environment-isolated config, optimized autoloader, and cached routes/views in production.",
        },
      ],
    },
    techGroups: [
      {
        label: "Backend & Data",
        items: [
          {
            name: "Laravel & PHP",
            role: "Routing, middleware, controllers, validation, and server-side business logic.",
          },
          {
            name: "MySQL",
            role: "Relational data persistence with indexed tables and Eloquent ORM.",
          },
        ],
      },
      {
        label: "Frontend Technologies",
        items: [
          {
            name: "Blade Templates",
            role: "Modular server-rendered views with layout inheritance and partials.",
          },
          {
            name: "JavaScript & CSS",
            role: "Responsive styling, form interactions, and smooth UI states.",
          },
        ],
      },
    ],
    featured: true,
    demo: "https://sturdyguyss.com",
  },
  {
    id: 2,
    slug: "showmybooks",
    title: "ShowMyBooks",
    subtitle: "AI Book Recommendation Engine",
    monogram: "SB",
    category: "Machine Learning",
    year: "2024",
    industry: "EdTech & Recommendations",
    description:
      "AI-powered book recommendation engine using collaborative filtering and content-based retrieval across 10,000+ titles in under 200ms.",
    about: [
      "ShowMyBooks is a machine learning web application that helps readers discover relevant titles from a catalog of 10,000+ books using cosine similarity and collaborative filtering.",
      "The Flask backend serves precomputed similarity matrices so recommendations return in under 200ms with an 85% relevance accuracy rate.",
    ],
    motto: "Turning reader behavior into instant, accurate book discovery.",
    image: "/projects/showmybooks.png",
    screenshots: [
      {
        src: "/projects/showmybooks.png",
        alt: "ShowMyBooks recommendation interface",
      },
    ],
    displayUrl: "showmybooks.onrender.com",
    handwrittenNote: "85% match accuracy",
    tech: ["Python", "Flask", "Scikit-learn", "Pandas"],
    specs: [
      { label: "Category", value: "Machine Learning" },
      { label: "Release", value: "2024" },
      { label: "Status", value: "Live Demo", statusDot: true },
      { label: "Catalog Size", value: "10,000+ Books" },
      { label: "Backend", value: "Python / Flask" },
      { label: "Latency", value: "<200ms / query" },
    ],
    features: [
      {
        title: "Collaborative Filtering Pipeline",
        description:
          "Computes user-item rating similarity to surface books loved by readers with overlapping tastes.",
      },
      {
        title: "Sub-200ms Inference",
        description:
          "Precomputed serialized similarity matrices keep query lookups instant without retraining per request.",
      },
      {
        title: "Curated Top-50 Discovery",
        description:
          "Weighted popularity ranking balances rating volume and average score to avoid noisy outliers.",
      },
    ],
    architecture: {
      pipeline: [
        "Dataset Cleaning (Pandas)",
        "Similarity Matrix (Scikit-learn)",
        "Flask Inference API",
        "Responsive Web UI",
      ],
      pillars: [
        {
          title: "Data Preprocessing",
          description:
            "Deduplicated titles, normalized author strings, and filtered low-signal rating noise.",
        },
        {
          title: "Cosine Similarity Engine",
          description:
            "Vectorized matrix lookup returning top-N nearest books in milliseconds.",
        },
        {
          title: "Lightweight Flask Server",
          description:
            "Clean routes serving both ranked popularity charts and personalized lookups.",
        },
        {
          title: "Cloud Deployment",
          description:
            "Deployed on Render with reproducible Python dependency pinning.",
        },
      ],
    },
    techGroups: [
      {
        label: "ML & Backend",
        items: [
          {
            name: "Python & Pandas",
            role: "Dataset cleaning, pivot tables, and feature preparation.",
          },
          {
            name: "Scikit-learn",
            role: "Cosine similarity computation for collaborative filtering.",
          },
          {
            name: "Flask",
            role: "Lightweight web server and template rendering.",
          },
        ],
      },
    ],
    featured: true,
    github: "https://github.com/theaashishpathak/ShowMyBooks",
    demo: "https://showmybooks.onrender.com/",
  },
  {
    id: 3,
    slug: "music-store",
    title: "Music Store",
    subtitle: "React Music Discovery App",
    monogram: "MS",
    category: "React Web App",
    year: "2024",
    industry: "Media & Entertainment",
    description:
      "Music discovery web app powered by the iTunes Search API with genre filtering, 30-second audio previews, and saved favorites.",
    about: [
      "Music Store is a fast React single-page application integrating directly with the iTunes Search API for instant artist, album, and track discovery.",
      "Users can browse curated genres, listen to 30-second audio previews with single-active playback control, and persist their favorite tracks locally.",
    ],
    motto: "Instant audio discovery with zero login friction.",
    image: "/projects/music-store.png",
    screenshots: [
      { src: "/projects/music-store.png", alt: "Music Store discovery grid" },
    ],
    displayUrl: "music-store-free-itunes.netlify.app",
    handwrittenNote: "94 Lighthouse score",
    tech: ["React", "React Router", "Axios", "iTunes API"],
    specs: [
      { label: "Category", value: "React Web App" },
      { label: "Release", value: "2024" },
      { label: "Status", value: "Live on Netlify", statusDot: true },
      { label: "Lighthouse", value: "94 Performance" },
      { label: "Data Source", value: "iTunes Search API" },
      { label: "Persistence", value: "localStorage" },
    ],
    features: [
      {
        title: "Real-Time Search & Genre Filtering",
        description:
          "Debounced Axios queries fetch live track metadata and album art across genres.",
      },
      {
        title: "30-Second Audio Preview Player",
        description:
          "Inline preview playback ensures only one track plays at a time with clean play/pause state.",
      },
      {
        title: "Skeleton Loading & Favorites",
        description:
          "Smooth loading placeholders and persistent localStorage bookmarks for instant revisits.",
      },
    ],
    architecture: {
      pipeline: [
        "Search / Genre Input",
        "Axios API Request",
        "Normalized Track State",
        "Audio Preview & Favorites",
      ],
      pillars: [
        {
          title: "Client-Side Routing",
          description:
            "React Router navigation separating home discovery, genre views, and saved favorites.",
        },
        {
          title: "API Abstraction",
          description:
            "Centralized Axios client with graceful error states and empty-query handling.",
        },
        {
          title: "Local Persistence",
          description:
            "Favorites synced automatically to browser localStorage with zero backend overhead.",
        },
        {
          title: "Static Edge Delivery",
          description:
            "Hosted on Netlify CDN for fast global asset delivery and 99.9% uptime.",
        },
      ],
    },
    techGroups: [
      {
        label: "Frontend Technologies",
        items: [
          {
            name: "React & React Router",
            role: "Component architecture, state management, and client-side routing.",
          },
          {
            name: "Axios & iTunes API",
            role: "Asynchronous search queries and audio preview metadata.",
          },
        ],
      },
    ],
    featured: false,
    github: "https://github.com/theaashishpathak/Music-Store-New-Version",
    demo: "https://music-store-free-itunes.netlify.app",
  },
  {
    id: 4,
    slug: "life-expectancy",
    title: "Life Expectancy Analysis",
    subtitle: "WHO Global Health BI Dashboard",
    monogram: "LE",
    category: "Data Analytics",
    year: "2024",
    industry: "Public Health & BI",
    description:
      "Interactive Power BI analytics report examining WHO health and socioeconomic indicators across 200+ countries using DAX modeling.",
    about: [
      "Life Expectancy Analysis transforms multi-year World Health Organization datasets into an interactive executive Power BI dashboard spanning 200+ countries.",
      "Custom DAX measures correlate GDP, healthcare expenditure, immunization rates, and schooling with life expectancy trends across developed and developing nations.",
    ],
    motto: "Turning global health datasets into clear, actionable insight.",
    image: "/projects/life-expectancy-report.jpg",
    screenshots: [
      {
        src: "/projects/life-expectancy-report.jpg",
        alt: "Life Expectancy Power BI dashboard",
      },
    ],
    displayUrl: "github.com/theaashishpathak/life-Expectancy-Report",
    handwrittenNote: "200+ countries",
    tech: ["Power BI", "DAX", "SQL", "Data Modeling"],
    specs: [
      { label: "Category", value: "Data Analytics" },
      { label: "Release", value: "2024" },
      { label: "Status", value: "Open Repository", statusDot: true },
      { label: "Coverage", value: "200+ Countries" },
      { label: "BI Tool", value: "Microsoft Power BI" },
      { label: "Modeling", value: "Star Schema & DAX" },
    ],
    features: [
      {
        title: "Interactive Regional Slicers",
        description:
          "Filter global trends by region, income bracket, development status, and year range.",
      },
      {
        title: "Custom DAX KPI Measures",
        description:
          "Year-over-year delta calculations, rolling averages, and correlation indicators.",
      },
      {
        title: "Clean Star-Schema Data Model",
        description:
          "Normalized dimension and fact tables prepared via SQL and Power Query.",
      },
    ],
    architecture: {
      pipeline: [
        "WHO Raw CSV / SQL",
        "Power Query Cleaning",
        "Star Schema & DAX",
        "Interactive BI Report",
      ],
      pillars: [
        {
          title: "Data Hygiene",
          description:
            "Handled missing indicators and standardized country codes across multi-year records.",
        },
        {
          title: "DAX Measure Layer",
          description:
            "Dynamic KPIs recalculating smoothly across cross-filtered visuals.",
        },
        {
          title: "Visual Hierarchy",
          description:
            "Choropleth world maps paired with comparative bar and trend charts.",
        },
        {
          title: "Reproducible Documentation",
          description:
            "Versioned workbook and SQL preparation notes published on GitHub.",
        },
      ],
    },
    techGroups: [
      {
        label: "Analytics Stack",
        items: [
          {
            name: "Power BI & DAX",
            role: "Interactive dashboards, custom measures, and cross-filtering.",
          },
          {
            name: "SQL & Power Query",
            role: "Data extraction, cleaning, and star-schema modeling.",
          },
        ],
      },
    ],
    featured: false,
    github: "https://github.com/theaashishpathak/life-Expectancy-Report",
  },

  // --- Highlighted WordPress Client Projects ---
  createWordPressProject({
    id: 5,
    slug: "latens-and-forma",
    title: "Latens & Forma",
    year: "2026",
    domain: "latensandforma.com",
    monogram: "LF",
    industry: "Architecture & Design",
    subtitle: "Transdisciplinary Design Studio, Zurich",
    description:
      "Refined WordPress portfolio and studio website crafted for Latens & Forma with gallery-focused layouts, crisp typography, and responsive precision.",
    handwrittenNote: "Studio showcase",
    motto: "Minimalist digital presence built to let architectural work lead.",
    image: "/projects/latens-and-forma.png",
    featured: true,
    highlights: [
      "Gallery-First Studio Layouts",
      "High-Resolution Image Optimization",
      "Editorial CMS Workflow",
    ],
  }),
  createWordPressProject({
    id: 6,
    slug: "factor-two-capital",
    title: "Factor Two Capital",
    year: "2026",
    domain: "factortwocapital.com",
    monogram: "F2",
    industry: "Finance & Investment",
    subtitle: "Fixed Income & Capital Advisory Website",
    description:
      "High-trust corporate WordPress website for Factor Two Capital featuring clear service architecture, fast load speeds, and clean lead capture.",
    handwrittenNote: "Fintech & capital",
    motto:
      "Clarity and institutional credibility translated into a crisp web experience.",
    image: "/projects/factor-two-capital.png",
    featured: true,
    highlights: [
      "Structured Corporate Architecture",
      "Fast Core Web Vitals Tuning",
      "Secure Lead-Capture Flows",
    ],
  }),
  createWordPressProject({
    id: 7,
    slug: "ecosef",
    title: "Ecosef",
    year: "2026",
    domain: "ecosef.eu",
    monogram: "EC",
    industry: "Commercial Equipment",
    subtitle: "European Commercial Kitchen Platform",
    description:
      "Modern European WordPress build for Ecosef showcasing commercial frying efficiency solutions with structured product blocks, mobile responsiveness, and SEO.",
    handwrittenNote: "European build",
    motto:
      "Clean engineering supporting a smarter commercial product experience.",
    image: "/projects/ecosef.png",
    highlights: [
      "Structured Product & CTA Pages",
      "Mobile-First Responsive Grid",
      "European SEO & Accessibility",
    ],
  }),
  createWordPressProject({
    id: 8,
    slug: "van-heugten-bouw",
    title: "Van Heugten Bouw",
    year: "2026",
    domain: "vanheugtenbouw.nl",
    monogram: "VH",
    industry: "Construction & Engineering",
    subtitle: "Dutch Construction & Build Portfolio",
    description:
      "Custom WordPress site for Van Heugten Bouw highlighting residential and commercial construction projects with structured project galleries and inquiry flows.",
    handwrittenNote: "Dutch build craft",
    motto: "Solid digital foundations mirroring real-world craftsmanship.",
    image: "/projects/van-heugten-bouw.png",
    highlights: [
      "Project Portfolio Showcase",
      "Fast Asset Delivery",
      "Client-Friendly CMS Editing",
    ],
  }),
  createWordPressProject({
    id: 9,
    slug: "mesencell",
    title: "MesenCell",
    year: "2026",
    domain: "mesencell.com",
    monogram: "MC",
    industry: "Biotech & Healthcare",
    subtitle: "Biotechnology & Regenerative Medicine Site",
    description:
      "Clean, authoritative WordPress web presence for MesenCell presenting clinical and scientific information with structured readability and security.",
    handwrittenNote: "Biotech & health",
    motto: "Communicating complex science with visual calm and precision.",
    image: "/projects/mesencell.png",
    highlights: [
      "Clear Scientific Content Hierarchy",
      "Hardened Security & Performance",
      "Responsive Cross-Device Layout",
    ],
  }),
  createWordPressProject({
    id: 10,
    slug: "insurance-pinti",
    title: "Insurance Pinti",
    year: "2026",
    domain: "insurancepinti.com",
    monogram: "IP",
    industry: "Insurance & Advisory",
    subtitle: "Client-Focused Insurance Services Portal",
    description:
      "Conversion-oriented WordPress site for Insurance Pinti with clear coverage breakdowns, streamlined quote request forms, and fast mobile navigation.",
    handwrittenNote: "Insurance advisory",
    motto:
      "Simplifying coverage decisions through clean UX and clear structure.",
    image: "/projects/insurance-pinti.png",
    highlights: [
      "Streamlined Quote Request Flows",
      "Coverage Comparison Layouts",
      "SEO-Ready Service Pages",
    ],
  }),
  createWordPressProject({
    id: 11,
    slug: "motorized-bicycle-for-sale",
    title: "Motorized Bicycle For Sale",
    year: "2026",
    domain: "motorizedbicycleforsale.com",
    monogram: "MB",
    industry: "E-Commerce & Mobility",
    subtitle: "Custom E-Commerce Storefront",
    description:
      "WordPress & WooCommerce storefront built for Motorized Bicycle For Sale with structured product listings, responsive browsing, and checkout optimization.",
    handwrittenNote: "WooCommerce store",
    motto: "Fast product discovery built for smooth online conversions.",
    image: "/projects/motorized-bicycle-for-sale.png",
    highlights: [
      "Structured Product Catalog",
      "Mobile Checkout Optimization",
      "Performance & Cache Tuning",
    ],
  }),
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
