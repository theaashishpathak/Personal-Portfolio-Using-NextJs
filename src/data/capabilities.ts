import type { Capability, EvidenceLevel } from "@/types/capability";

export const evidenceLevelLabels: Record<EvidenceLevel, string> = {
  "production-experience": "Production experience",
  "applied-project": "Applied project experience",
  developing: "Currently developing",
};

export const capabilities: Capability[] = [
  {
    slug: "cms-wordpress-engineering",
    number: "01",
    title: "CMS & WordPress Engineering",
    summary:
      "Custom themes, plugin integration, builder-based implementation, WooCommerce, and multilingual workflows.",
    evidenceLevel: "production-experience",
    technologies: ["WordPress", "PHP", "WooCommerce", "Elementor / Divi", "WPML"],
    proofProjectSlug: "production-wordpress-delivery",
    proofProjectTitle: "Production WordPress Delivery Collection",
    evidence: [
      "Custom WordPress theme and template implementation across client sites.",
      "Plugin integration and custom plugin development for business requirements.",
      "Elementor, Divi, and WPBakery implementation where appropriate.",
      "WooCommerce customisation and product-page behaviour.",
      "WPML and translation workflows with SEO metadata and URL preservation.",
    ],
  },
  {
    slug: "custom-plugin-feature-engineering",
    number: "02",
    title: "Custom Plugin & Feature Engineering",
    summary:
      "Reusable plugin structure, admin CRUD workflows, validation, service availability, and custom UI.",
    evidenceLevel: "production-experience",
    technologies: ["PHP", "WordPress Hooks", "Admin CRUD", "MySQL", "JavaScript"],
    proofProjectSlug: "healthcare-appointment-plugin",
    proofProjectTitle: "Healthcare Appointment Booking Plugin",
    evidence: [
      "Plugin structure with clear separation of admin and visitor concerns.",
      "Admin CRUD interfaces for categories, doctors, services, and enquiries.",
      "Form handling, input validation, and structured workflow states.",
      "Reusable gallery layouts and configurable editor controls.",
      "Capability checks, nonces, sanitization, and escaping where implemented.",
    ],
  },
  {
    slug: "frontend-engineering",
    number: "03",
    title: "Frontend Engineering",
    summary:
      "JavaScript, React, Next.js App Router, TypeScript foundations, component-driven UI, and responsive layouts.",
    evidenceLevel: "applied-project",
    technologies: ["JavaScript", "React", "Next.js", "TypeScript", "Tailwind CSS"],
    proofProjectSlug: "music-store-react",
    proofProjectTitle: "Music Store (React)",
    evidence: [
      "React component composition, state management, and audio preview controls.",
      "Third-party API integration with explicit loading, empty, and error states.",
      "Next.js App Router and TypeScript page composition (actively developing).",
      "Tailwind CSS mobile-first responsive layouts and accessible controls.",
    ],
  },
  {
    slug: "integration-reliability",
    number: "04",
    title: "Integration & Reliability",
    summary:
      "CMS migration workflows, API integrations, MySQL data handling, SEO continuity, and performance care.",
    evidenceLevel: "production-experience",
    technologies: ["PHP / Laravel", "MySQL", "REST APIs", "SEO Continuity", "Caching"],
    proofProjectSlug: "newspilot-cms-migration",
    proofProjectTitle: "NewsPilot: WordPress to Laravel CMS Migration",
    evidence: [
      "WordPress-to-Laravel entity mapping across users, categories, media, and posts.",
      "Handling primary key conflicts, media URL references, and translation routes.",
      "SEO continuity across slugs, metadata, and structured content.",
      "Performance improvements via caching and careful CSS/JS loading.",
    ],
  },
];
