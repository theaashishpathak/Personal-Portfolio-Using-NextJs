import { AchievementItem, TimelineMilestone, StatItem } from "@/types/portfolio";

export const achievementStats: StatItem[] = [
  { value: "3+", label: "Years of Experience", description: "Hands-on engineering" },
  { value: "20+", label: "Projects Completed", description: "Client & personal builds" },
  { value: "10+", label: "Certifications", description: "Recognized credentials" },
  { value: "5+", label: "Hackathons & Events", description: "Collaborative building" },
  { value: "100%", label: "Continuous Learning", description: "Dedication to mastery" }
];

export const growthTimeline: TimelineMilestone[] = [
  {
    year: "2021",
    title: "Started My Journey",
    description: "Explored web development and mastered fundamentals of HTML, CSS, JavaScript, and responsive design systems."
  },
  {
    year: "2022",
    title: "Built Real Projects",
    description: "Engineered and deployed multiple WordPress themes, custom WooCommerce stores, and lightweight PHP plugins for clients."
  },
  {
    year: "2023",
    title: "Expanded Modern Stack",
    description: "Deep-dived into modern JavaScript frameworks: React, Next.js, TypeScript, Tailwind CSS, and Laravel full-stack architectures."
  },
  {
    year: "2024",
    title: "Professional Client Growth",
    description: "Delivered production client solutions, implemented enterprise headless workflows, and actively contributed to open source."
  },
  {
    year: "2025",
    title: "Exploring Bigger Horizons",
    description: "Pushing boundaries with spatial UI systems, AI integrations, performance engineering, and scalable web apps.",
    current: true
  }
];

export const certificationsData: AchievementItem[] = [
  {
    id: "meta-frontend",
    title: "Meta Front-End Developer",
    category: "certification",
    issuer: "Meta (Coursera)",
    year: "2024",
    description: "Comprehensive certification covering React, responsive UI design, version control, and frontend architecture.",
    verifyUrl: "https://coursera.org",
    iconName: "meta"
  },
  {
    id: "fcc-javascript",
    title: "JavaScript Algorithms & Data Structures",
    category: "certification",
    issuer: "freeCodeCamp",
    year: "2023",
    description: "In-depth validation of algorithmic problem solving, OOP, functional programming, and ES6+ standards.",
    verifyUrl: "https://freecodecamp.org",
    iconName: "javascript"
  },
  {
    id: "udemy-react",
    title: "React - The Complete Guide",
    category: "certification",
    issuer: "Udemy",
    year: "2023",
    description: "Mastery of React hooks, state management, Next.js App Router, animation, and performance optimization.",
    verifyUrl: "https://udemy.com",
    iconName: "react"
  },
  {
    id: "udemy-php",
    title: "PHP for Web Development",
    category: "certification",
    issuer: "Udemy",
    year: "2022",
    description: "Deep dive into object-oriented PHP, MySQL database modeling, secure authentication, and REST APIs.",
    verifyUrl: "https://udemy.com",
    iconName: "php"
  },
  {
    id: "google-seo",
    title: "Technical SEO Fundamentals",
    category: "certification",
    issuer: "Google (Coursera)",
    year: "2024",
    description: "Search engine indexing, Core Web Vitals optimization, structured data schemas, and page speed auditing.",
    verifyUrl: "https://coursera.org",
    iconName: "google"
  }
];

export const recognitionData: AchievementItem[] = [
  {
    id: "client-appreciation",
    title: "Client Appreciation",
    category: "recognition",
    issuer: "Freelance Clients",
    year: "2024",
    description: "Received outstanding client praise for delivering high-performance WordPress themes on time with zero bugs.",
    iconName: "trophy"
  },
  {
    id: "hackathon-participation",
    title: "Hackathon Participation",
    category: "hackathon",
    issuer: "Tech Community",
    year: "2023",
    description: "Collaborated in 48-hour development sprints building web applications and rapid prototypes with multidisciplinary teams.",
    iconName: "users"
  },
  {
    id: "open-source-contribution",
    title: "Open Source Contribution",
    category: "recognition",
    issuer: "GitHub Community",
    year: "2023",
    description: "Published and maintained open-source repositories and utility libraries for the developer community.",
    iconName: "github"
  },
  {
    id: "featured-project",
    title: "Featured Projects Showcase",
    category: "milestone",
    issuer: "Portfolio & Community",
    year: "2024",
    description: "Selected projects recognized for clean code quality, responsive aesthetic presentation, and real-world utility.",
    iconName: "star"
  }
];
