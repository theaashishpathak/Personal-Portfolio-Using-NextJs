export interface EducationItem {
  id: string;
  level: string;
  degree: string;
  specialization: string;
  period: string;
  institute: string;
  location: string;
  coreAreas: string[];
  note: string;
}

export interface AchievementHighlight {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  year: string;
  href?: string;
}

export const EDUCATION: EducationItem[] = [
  {
    id: "btech-cse",
    level: "Graduation",
    degree: "B.Tech — Computer Science & Engineering",
    specialization: "Data Science Specialization",
    period: "2021 — 2025",
    institute: "R.D. Engineering College",
    location: "Ghaziabad, India",
    coreAreas: ["Data Structures", "Algorithms", "Web Development"],
    note: "Built strong foundations in software engineering, machine learning, and real-world problem solving."
  },
  {
    id: "class-xii",
    level: "Senior Secondary (Class XII)",
    degree: "Higher Secondary Education",
    specialization: "PCMB Stream",
    period: "2019 — 2021",
    institute: "D.A.V Senior Secondary School",
    location: "New Delhi, India",
    coreAreas: ["Mathematics", "Physics", "Chemistry", "Biology"],
    note: "Developed analytical rigor and structured problem-solving through core sciences."
  },
  {
    id: "class-x",
    level: "Secondary (Class X)",
    degree: "Secondary Education",
    specialization: "General Science",
    period: "2017 — 2019",
    institute: "S.S International Senior Secondary School",
    location: "Sector 62, Noida",
    coreAreas: ["Science", "Mathematics", "Computer Fundamentals"],
    note: "Sparked early curiosity in computing and logical thinking."
  }
];

export const ACHIEVEMENT_HIGHLIGHTS: AchievementHighlight[] = [
  {
    id: "ieee-plotnap",
    badge: "IEEE Publication",
    title: "A Partitioned IoT Node Assignment Protocol (PloTNAP)",
    subtitle: "Published at IEEE MRIE 2025 · Best Research Paper",
    year: "2025",
    href: "https://ieeexplore.ieee.org/abstract/document/11156776"
  },
  {
    id: "mobrilz-excellence",
    badge: "Industry Recognition",
    title: "Excellence in Development",
    subtitle: "Mobrilz Pvt. Ltd. · Large-scale WordPress ecosystems",
    year: "2025"
  },
  {
    id: "capgemini-analytics",
    badge: "Certification",
    title: "Campus to Corporate — Data Analytics",
    subtitle: "Capgemini · Power BI & DAX Modeling",
    year: "2024"
  }
];
