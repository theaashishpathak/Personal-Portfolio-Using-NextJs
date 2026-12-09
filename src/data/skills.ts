export interface Skill {
  name: string;
  level: number;
  category: string;
  logo: string;
  color: string;
  invertOnDark?: boolean;
}

export const SKILLS: Skill[] = [
  // Row 1: Frontend & UI (8 unique)
  {
    name: "React",
    level: 75,
    category: "Frontend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    color: "#61DAFB"
  },
  {
    name: "Next.js",
    level: 65,
    category: "Frontend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    color: "#ffffff",
    invertOnDark: true
  },
  {
    name: "TypeScript",
    level: 65,
    category: "Frontend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    color: "#3178C6"
  },
  {
    name: "JavaScript",
    level: 75,
    category: "Frontend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    color: "#F7DF1E"
  },
  {
    name: "Tailwind CSS",
    level: 80,
    category: "Frontend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    color: "#06B6D4"
  },
  {
    name: "HTML5",
    level: 90,
    category: "Frontend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    color: "#E34F26"
  },
  {
    name: "CSS3",
    level: 85,
    category: "Frontend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    color: "#1572B6"
  },
  {
    name: "Bootstrap",
    level: 80,
    category: "Frontend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
    color: "#7952B3"
  },

  // Row 2: WordPress, Backend & Databases (8 unique)
  {
    name: "WordPress",
    level: 90,
    category: "CMS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg",
    color: "#21759B"
  },
  {
    name: "Laravel",
    level: 75,
    category: "Backend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
    color: "#FF2D20"
  },
  {
    name: "PHP",
    level: 75,
    category: "Backend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    color: "#777BB4"
  },
  {
    name: "Node.js",
    level: 55,
    category: "Backend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    color: "#339933"
  },
  {
    name: "Python",
    level: 55,
    category: "Backend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    color: "#3776AB"
  },
  {
    name: "Flask",
    level: 60,
    category: "Backend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
    color: "#ffffff",
    invertOnDark: true
  },
  {
    name: "MySQL",
    level: 75,
    category: "Database",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    color: "#4479A1"
  },
  {
    name: "MongoDB",
    level: 50,
    category: "Database",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    color: "#47A248"
  },

  // Row 3: Mobile, Data, Cloud & Tooling (8 unique)
  {
    name: "WooCommerce",
    level: 85,
    category: "CMS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/woocommerce/woocommerce-original.svg",
    color: "#96588A"
  },
  {
    name: "Firebase",
    level: 55,
    category: "Database",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
    color: "#FFCA28"
  },
  {
    name: "Flutter",
    level: 45,
    category: "Mobile",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
    color: "#02569B"
  },
  {
    name: "Pandas",
    level: 55,
    category: "Analytics",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
    color: "#150458"
  },
  {
    name: "Power BI",
    level: 55,
    category: "Analytics",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg",
    color: "#F2C811"
  },
  {
    name: "Git",
    level: 80,
    category: "Tools",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    color: "#F05032"
  },
  {
    name: "GitHub",
    level: 80,
    category: "Tools",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    color: "#ffffff",
    invertOnDark: true
  },
  {
    name: "Postman",
    level: 75,
    category: "Tools",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
    color: "#FF6C37"
  }
];

export const SKILL_MARQUEE_ROWS: Skill[][] = [
  SKILLS.slice(0, 8),
  SKILLS.slice(8, 16),
  SKILLS.slice(16, 24)
];
