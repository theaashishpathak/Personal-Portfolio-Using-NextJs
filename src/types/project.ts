export type ProjectStatus = "shipped" | "in-progress" | "experiment";

export type ProjectType = "client" | "personal" | "internal" | "experiment";

export type ProjectCategory =
  | "WordPress"
  | "Plugins"
  | "Frontend"
  | "Integration & Migration";

export type ProjectDiagramKind =
  | "migration-map"
  | "booking-workflow"
  | "gallery-layout"
  | "wordpress-delivery";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  type: ProjectType;
  status: ProjectStatus;
  role: string;
  timeframe?: string;
  teamContext: string;
  featured: boolean;
  technologies: string[];
  thumbnail: {
    src?: string;
    alt: string;
    diagram?: ProjectDiagramKind;
  };
  links?: {
    live?: string;
    repository?: string;
  };
  visibility: "public" | "anonymized";
  caseStudy: {
    context: string;
    problem: string;
    constraints: string[];
    contribution: string[];
    teamProvided: string[];
    architectureSummary: string;
    decisions: string[];
    challenges: string[];
    outcomes: string[];
    learnings: string[];
  };
};
