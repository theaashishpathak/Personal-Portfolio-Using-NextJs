import type { ExperienceItem } from "@/types/experience";

export const experiences: ExperienceItem[] = [
  {
    role: "Jr. Software Developer",
    company: "Mobrilz Pvt. Ltd.",
    timeframe: "May 2025 — Present",
    current: true,
    summary:
      "Working across WordPress implementation, custom functionality, plugin and theme development, and modern frontend work. Contributing to client-facing projects from implementation through refinement and delivery.",
    responsibilities: [
      "Built and delivered production WordPress websites across varied client requirements.",
      "Developed custom WordPress plugins and business workflows in PHP and JavaScript.",
      "Handled responsive implementation, performance tuning, and deployment support.",
      "Collaborated on CMS migrations, third-party integrations, and SEO continuity.",
    ],
    technologies: ["WordPress", "PHP", "JavaScript", "MySQL", "HTML5 / CSS3", "Git"],
  },
  {
    role: "Software Developer Intern",
    company: "Mobrilz Pvt. Ltd.",
    timeframe: "Feb 2025 — May 2025",
    summary:
      "Worked alongside senior developers on live client projects, contributing feature implementation, bug fixes, QA verification, and deployment support across WordPress and Flutter.",
    responsibilities: [
      "Implemented UI and feature updates alongside senior engineering guidance.",
      "Assisted with bug triage, cross-device QA, and release preparation.",
      "Gained production workflow exposure with Git and client delivery cycles.",
    ],
    technologies: ["WordPress", "Flutter", "Firebase", "Git"],
  },
];

export const workingPrinciples = [
  {
    title: "Understand the workflow first",
    description:
      "Clarify user roles, data boundaries, and edge cases before writing the component.",
  },
  {
    title: "Prefer maintainable code",
    description:
      "Choose clear, readable structure over unnecessary abstraction that slows future changes.",
  },
  {
    title: "Responsiveness is part of the feature",
    description:
      "Design mobile, tablet, and keyboard behaviour as core requirements, not final polish.",
  },
  {
    title: "Verify in the browser",
    description:
      "Test real states, theme contrast, and edge cases in the browser—not only in the editor.",
  },
] as const;
