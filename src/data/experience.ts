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
    period: "May 2025 - Present",
    location: "Noida, India",
    current: true,
    summary:
      "Leading end-to-end delivery of custom WordPress builds and modern web interfaces for international clients.",
    highlights: [
      "Created, designed and delivered over 25 production WordPress-based sites, each with custom themes and functional aspects that were tailored to individual clients needs, all of which had responsive UI components and great UX features.",
      "Designed, built and delivered WordPress plugins along with other features such as admin workflow enhancements while providing performance boost, basic SEO and improved website security.",
      "Implemented integrations of third-party APIs, WooCommerce-based websites and custom functionality.",
    ],
    tech: ["WordPress", "PHP", "Laravel", "JavaScript", "HTML5", "CSS3", "Git"],
  },
  {
    id: "mobrilz-intern",
    role: "Software Developer Intern",
    company: "Mobrilz Pvt. Ltd.",
    companyShort: "MB",
    period: "Feb 2025 - May 2025",
    location: "Noida, India",
    current: false,
    summary:
      "Collaborated with seniors on live mobile and web deliverables in an agile workflow.",
    highlights: [
      "Developed features in applications to solve bugs; assisted with QA procedures for Flutter and WordPress apps development.",
      "Implemented services from Firebase, and assisted with the overall software development process.",
      "Engaged in the development process with actual project and received hands-on experience in development environment and processes.",
    ],
    tech: ["Flutter", "WordPress", "Firebase", "Dart", "Git"],
  },
];
