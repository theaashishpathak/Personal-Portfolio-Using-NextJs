export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyShort: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  tech: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "mobrilz-jr-dev",
    role: "Jr. Software Developer",
    company: "Mobrilz Pvt. Ltd.",
    companyShort: "MB",
    period: "May 2025 — Present",
    location: "Noida, India",
    current: true,
    summary:
      "Leading end-to-end delivery of custom WordPress builds and modern web interfaces for international clients.",
    highlights: [
      "Designed, developed, and launched 25+ production-ready WordPress websites with custom themes and tailored plugin functionality.",
      "Engineered modular WordPress plugins, custom hooks, and admin workflows while optimizing Core Web Vitals, security, and SEO.",
      "Built full-stack web features using Laravel, PHP, JavaScript, and responsive modern CSS architectures."
    ],
    tech: ["WordPress", "PHP", "Laravel", "JavaScript", "HTML5", "CSS3", "Git"]
  },
  {
    id: "mobrilz-intern",
    role: "Software Developer Intern",
    company: "Mobrilz Pvt. Ltd.",
    companyShort: "MB",
    period: "Feb 2025 — May 2025",
    location: "Noida, India",
    current: false,
    summary:
      "Collaborated with senior engineers on live mobile and web deliverables in an agile workflow.",
    highlights: [
      "Implemented application features, resolved production bugs, and supported QA across live Flutter and WordPress projects.",
      "Integrated Firebase services and assisted with release verification and deployment checklists.",
      "Transitioned to full-time Jr. Software Developer following internship performance."
    ],
    tech: ["Flutter", "WordPress", "Firebase", "Dart", "Git"]
  }
];
