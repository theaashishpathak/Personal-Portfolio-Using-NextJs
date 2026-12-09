export type EvidenceLevel =
  | "production-experience"
  | "applied-project"
  | "developing";

export type Capability = {
  slug: string;
  number: string;
  title: string;
  summary: string;
  evidenceLevel: EvidenceLevel;
  technologies: string[];
  proofProjectSlug: string;
  proofProjectTitle: string;
  evidence: string[];
};
