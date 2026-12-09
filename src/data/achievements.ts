export type AchievementCategory = "Publication" | "Awards" | "Certifications";

export interface AchievementItem {
  id: string;
  category: AchievementCategory;
  monogram: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  tags: string[];
  note: string;
  credentialId?: string;
  doi?: string;
  link?: string;
  linkLabel?: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ieee-plotnap",
    category: "Publication",
    monogram: "IE",
    title: "A Partitioned IoT Node Assignment Protocol (PloTNAP)",
    issuer: "IEEE MRIE 2025 · International Conference",
    year: "2025",
    description:
      "Co-authored a sharding protocol for IoT & Blockchain networks achieving 10,000 TPS on a 1,000-node testbed with sub-100ms latency.",
    tags: ["Blockchain", "IoT", "Sharding", "Distributed Systems"],
    note: "Best Research Paper",
    doi: "10.1109/MRIE.2024.11156776",
    link: "https://ieeexplore.ieee.org/abstract/document/11156776",
    linkLabel: "Read on IEEE Xplore"
  },
  {
    id: "award-mobrilz",
    category: "Awards",
    monogram: "MB",
    title: "Excellence in Development",
    issuer: "Mobrilz Private Limited",
    year: "2025",
    description:
      "Recognized for driving technical excellence, performance optimization, and reliable delivery across large-scale client WordPress ecosystems.",
    tags: ["WordPress", "Performance", "Client Delivery"],
    note: "Industry recognition"
  },
  {
    id: "award-capgemini",
    category: "Awards",
    monogram: "CG",
    title: "Campus to Corporate — Data Analytics",
    issuer: "Capgemini",
    year: "2024",
    description:
      "Completed Capgemini's intensive Campus to Corporate Data Analytics program with Grade B across BI modeling and analytics projects.",
    tags: ["Data Analytics", "Power BI", "DAX"],
    note: "Grade B distinction"
  },
  {
    id: "cert-capgemini-da",
    category: "Certifications",
    monogram: "DA",
    title: "Data Analytics Certification",
    issuer: "Capgemini",
    year: "2024",
    description:
      "Verified certification covering business intelligence workflows, Power BI dashboards, DAX calculations, and structured data storytelling.",
    tags: ["Power BI", "DAX", "BI Reporting"],
    credentialId: "G-2024-G4142-0001",
    note: "Verified credential"
  },
  {
    id: "cert-wordpress-mobrilz",
    category: "Certifications",
    monogram: "WP",
    title: "WordPress Developer",
    issuer: "Mobrilz Pvt. Ltd.",
    year: "2025",
    description:
      "Certified in custom WordPress architecture, theme customization, security best practices, and scalable production deployments.",
    tags: ["WordPress", "PHP", "Web Performance"],
    note: "Production certified"
  },
  {
    id: "cert-hackerrank-python",
    category: "Certifications",
    monogram: "PY",
    title: "Python (Basic)",
    issuer: "HackerRank",
    year: "2023",
    description:
      "Verified assessment covering Python fundamentals, scalar types, collections, modularity, and algorithmic problem solving.",
    tags: ["Python", "Data Structures", "Algorithms"],
    credentialId: "D958B2038BDF",
    note: "HackerRank verified"
  },
  {
    id: "cert-hackerrank-ps",
    category: "Certifications",
    monogram: "PS",
    title: "Problem Solving (Basic)",
    issuer: "HackerRank",
    year: "2023",
    description:
      "Verified assessment testing core data structures, logical decomposition, and time/space-efficient algorithmic reasoning.",
    tags: ["Problem Solving", "Algorithms", "Logic"],
    credentialId: "244CAEAEC6D5",
    note: "HackerRank verified"
  }
];
