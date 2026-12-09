import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "newspilot-cms-migration",
    title: "NewsPilot: WordPress to Laravel CMS Migration",
    summary:
      "Moving a content platform between systems while protecting the content model, media references, translations, and search visibility.",
    category: "Integration & Migration",
    type: "internal",
    status: "shipped",
    role: "WordPress & Migration Developer",
    teamContext: "Collaborative engineering effort alongside backend team",
    featured: true,
    technologies: ["WordPress", "PHP", "Laravel", "MySQL", "SEO Metadata"],
    thumbnail: {
      alt: "Diagram illustrating entity migration from WordPress to Laravel NewsPilot",
      diagram: "migration-map",
    },
    visibility: "anonymized",
    caseStudy: {
      context:
        "A publishing platform needed its existing WordPress content—users, categories, media, and posts—migrated into a Laravel-based NewsPilot application without losing relationships or URL structure.",
      problem:
        "Direct table exports broke relational integrity due to duplicate primary keys, missing destination tables, hardcoded WordPress media URLs, and differing language/route behaviour.",
      constraints: [
        "Preserve author, category, and post relationships across differing database schemas.",
        "Maintain existing slugs, SEO metadata, and multilingual route behaviour.",
        "Prevent broken image references after moving away from WordPress media paths.",
      ],
      contribution: [
        "Mapped source WordPress entities (users, categories, media, posts) to target NewsPilot models.",
        "Identified dependency order so parent records existed before dependent posts were imported.",
        "Investigated and resolved duplicate primary key conflicts and missing table assumptions.",
        "Planned media reference handling to transition from external WordPress URLs to local storage.",
      ],
      teamProvided: [
        "Target Laravel / NewsPilot application schema and destination route conventions.",
        "Hosting environment and deployment coordination.",
      ],
      architectureSummary:
        "Ordered dependency pipeline: Users → Categories → Media → Posts, with ID mapping and slug/metadata preservation checks at each stage.",
      decisions: [
        "Enforced strict entity import order (users and taxonomies before media and posts) instead of parallel table dumps.",
        "Separated media asset migration from post body rewriting so image paths could be verified independently.",
      ],
      challenges: [
        "Duplicate primary keys between legacy WordPress records and seeded Laravel tables.",
        "Image references inside post content still pointing to legacy WordPress upload URLs.",
        "Language and route mismatches affecting translated post resolution.",
      ],
      outcomes: [
        "Established a repeatable entity-mapping sequence protecting authors, categories, media, and post relationships.",
        "Documented validation checks for slugs, metadata, and media asset paths prior to cutover.",
      ],
      learnings: [
        "Dry-run ID-mapping tables and automated post-import link audits catch broken media and slug regressions early.",
      ],
    },
  },
  {
    slug: "healthcare-appointment-plugin",
    title: "Healthcare Appointment Booking Plugin",
    summary:
      "Turning a multi-step healthcare booking requirement into manageable WordPress workflows for both visitors and administrators.",
    category: "Plugins",
    type: "client",
    status: "shipped",
    role: "WordPress Plugin Developer",
    teamContext: "Custom plugin built for a healthcare client site",
    featured: true,
    technologies: ["WordPress", "PHP", "MySQL", "Admin CRUD", "JavaScript"],
    thumbnail: {
      alt: "Workflow diagram showing visitor booking steps and admin review states",
      diagram: "booking-workflow",
    },
    visibility: "anonymized",
    caseStudy: {
      context:
        "A healthcare site needed visitors to browse services and doctors, check availability, and submit appointment enquiries—while giving clinic staff a structured WordPress admin interface.",
      problem:
        "Generic contact forms could not model relationships between service categories, doctors, availability windows, and enquiry statuses.",
      constraints: [
        "Keep administration inside familiar WordPress admin screens without external SaaS dependencies.",
        "Separate visitor booking flow from internal staff review and availability management.",
      ],
      contribution: [
        "Designed and implemented custom WordPress plugin structure for categories, doctors, services, and enquiries.",
        "Built admin CRUD workflows for managing doctors, service offerings, and availability rules.",
        "Implemented the frontend booking/enquiry flow with validation states.",
      ],
      teamProvided: [
        "Clinical service requirements, branding direction, and WordPress hosting setup.",
      ],
      architectureSummary:
        "Modular WordPress plugin separating public booking UI, availability lookup, and admin CRUD management screens.",
      decisions: [
        "Modelled categories, doctors, and services as distinct managed entities rather than flat form dropdowns.",
        "Built dedicated enquiry status tracking so staff could review and follow up cleanly.",
      ],
      challenges: [
        "Keeping service-to-doctor associations and availability checks clear on both mobile and desktop.",
        "Ensuring admin edits immediately reflected in visitor-facing selection steps.",
      ],
      outcomes: [
        "Delivered an integrated WordPress booking and enquiry workflow tailored to clinic operations.",
        "Reduced manual back-and-forth by capturing service, doctor, and preferred slot context upfront.",
      ],
      learnings: [
        "Modelling admin and visitor states side-by-side early prevents validation mismatches later.",
      ],
    },
  },
  {
    slug: "flexible-gallery-plugin",
    title: "Flexible Media Gallery Plugin",
    summary:
      "Reusable WordPress gallery plugin giving content editors configurable layouts with responsive output across themes.",
    category: "Plugins",
    type: "client",
    status: "shipped",
    role: "WordPress Plugin Developer",
    teamContext: "Built for reusable content editing across client pages",
    featured: true,
    technologies: ["WordPress", "PHP", "CSS Grid", "JavaScript", "Responsive UI"],
    thumbnail: {
      alt: "Diagram showing configurable gallery layout modes and responsive breakpoints",
      diagram: "gallery-layout",
    },
    visibility: "anonymized",
    caseStudy: {
      context:
        "Content editors needed a consistent way to publish image galleries across pages without relying on rigid theme shortcodes or heavy third-party gallery bundles.",
      problem:
        "Existing theme galleries broke aspect ratios on mobile and offered limited layout control for editors.",
      constraints: [
        "Keep markup lightweight and compatible with the site's active WordPress theme.",
        "Ensure predictable responsive wrapping across mobile, tablet, and desktop.",
      ],
      contribution: [
        "Built the plugin configuration interface for selecting layout options and media items.",
        "Implemented responsive CSS grid/flex output with clean aspect-ratio handling.",
        "Tested edge cases including uneven image counts and varied image orientations.",
      ],
      teamProvided: [
        "Editorial layout requirements and target theme environment.",
      ],
      architectureSummary:
        "Lightweight WordPress plugin pairing editor configuration controls with theme-compatible responsive gallery templates.",
      decisions: [
        "Used native CSS Grid and clean semantic figure/image markup instead of heavy JS masonry libraries.",
        "Scoped plugin styles carefully to avoid bleeding into unrelated theme elements.",
      ],
      challenges: [
        "Handling mixed portrait and landscape uploads without causing layout shifts.",
      ],
      outcomes: [
        "Provided editors with a reusable gallery workflow and consistent responsive presentation.",
      ],
      learnings: [
        "Explicitly documenting theme/builder compatibility boundaries makes plugin maintenance much smoother.",
      ],
    },
  },
  {
    slug: "music-store-react",
    title: "Music Store (React)",
    summary:
      "Searchable music discovery web application built around the iTunes Search API with genre filtering, pagination, and 30-second audio previews.",
    category: "Frontend",
    type: "personal",
    status: "shipped",
    role: "Frontend Developer",
    teamContext: "Solo personal project",
    featured: true,
    technologies: ["React", "JavaScript", "iTunes Search API", "CSS", "Audio API"],
    thumbnail: {
      src: "/MusicStore.png",
      alt: "Screenshot of the Music Store React application showing search, genre tabs, and track cards",
    },
    links: {
      repository: "https://github.com/AashishPathak1",
    },
    visibility: "public",
    caseStudy: {
      context:
        "Built as a focused frontend engineering project to practice API-driven React state, asynchronous search handling, and interactive media playback.",
      problem:
        "Third-party search APIs return varied track metadata and require careful handling of loading, empty, error, and single-active-audio states.",
      constraints: [
        "Frontend-only architecture consuming the public iTunes Search API.",
        "Only one 30-second preview track should play at a time.",
      ],
      contribution: [
        "Implemented search input, genre tab filtering, and paginated track results.",
        "Built audio preview playback state so starting a new track pauses any active preview.",
        "Designed responsive track cards with explicit loading, empty, and error feedback.",
      ],
      teamProvided: [
        "Solo implementation; track metadata and preview streams provided by the public iTunes Search API.",
      ],
      architectureSummary:
        "Component-driven React UI managing query state, genre filters, pagination slices, and a single shared audio preview controller.",
      decisions: [
        "Normalised API responses before rendering cards to handle missing artwork or preview URLs safely.",
        "Separated search/filter controls from track list presentation for cleaner state updates.",
      ],
      challenges: [
        "Preventing overlapping audio playback when users switch genres or paginate while a preview is playing.",
      ],
      outcomes: [
        "Shipped a working React music discovery interface demonstrating API integration and state management.",
      ],
      learnings: [
        "Modelling loading, empty, and error states from the start keeps async UI predictable.",
      ],
    },
  },
  {
    slug: "production-wordpress-delivery",
    title: "Production WordPress Delivery Collection",
    summary:
      "Selected client-facing WordPress implementations covering custom pages, builder workflows, WooCommerce setup, and responsive QA.",
    category: "WordPress",
    type: "client",
    status: "shipped",
    role: "Jr. Software Developer",
    timeframe: "May 2025 — Present",
    teamContext: "Delivered at Mobrilz Pvt. Ltd. with design and QA teams",
    featured: false,
    technologies: ["WordPress", "PHP", "Elementor", "Divi", "WooCommerce", "WPML"],
    thumbnail: {
      alt: "Overview diagram of WordPress client delivery pipeline from build to QA",
      diagram: "wordpress-delivery",
    },
    visibility: "anonymized",
    caseStudy: {
      context:
        "Across agency and client engagements, requirements ranged from marketing sites and multilingual builds to WooCommerce storefronts and custom feature extensions.",
      problem:
        "Client timelines require turning varied designs and business workflows into reliable, responsive WordPress sites without sacrificing maintainability.",
      constraints: [
        "Respect client confidentiality and NDA boundaries for internal details.",
        "Deliver consistent responsive behaviour and clean editor handoff.",
      ],
      contribution: [
        "Implemented page templates, custom PHP/CSS/JS enhancements, and plugin configurations.",
        "Configured WooCommerce product behaviour, WPML multilingual structures, and SEO metadata.",
        "Executed cross-browser and mobile responsive QA prior to launch.",
      ],
      teamProvided: [
        "UI/UX designs, client content, and project management coordination.",
      ],
      architectureSummary:
        "Standardised WordPress delivery workflow combining theme/builder foundations with targeted custom PHP and frontend enhancements.",
      decisions: [
        "Used native WordPress hooks and child-theme/plugin boundaries rather than modifying core or parent theme files.",
      ],
      challenges: [
        "Balancing visual fidelity from design handoffs with fast, clean asset loading.",
      ],
      outcomes: [
        "Consistent production delivery across multiple client industries and site architectures.",
      ],
      learnings: [
        "Repeatable QA checklists for mobile breakpoints, forms, and metadata prevent last-minute launch surprises.",
      ],
    },
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
