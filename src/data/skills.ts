export interface TechItem {
  name: string;
  category: "frontend" | "backend" | "cms" | "database" | "tools";
  icon: string;
  badge?: string;
}

export const coreTechnologies: TechItem[] = [
  { name: "WordPress", category: "cms", icon: "wordpress" },
  { name: "PHP", category: "backend", icon: "php" },
  { name: "JavaScript", category: "frontend", icon: "javascript" },
  { name: "React", category: "frontend", icon: "react" },
  { name: "Next.js", category: "frontend", icon: "nextjs" },
  { name: "MySQL", category: "database", icon: "mysql" },
  { name: "WooCommerce", category: "cms", icon: "woocommerce" },
  { name: "Elementor", category: "cms", icon: "elementor" },
  { name: "Tailwind CSS", category: "frontend", icon: "tailwind" },
  { name: "Laravel", category: "backend", icon: "laravel" },
  { name: "Git", category: "tools", icon: "git" },
  { name: "Docker", category: "tools", icon: "docker" }
];

export const whatDrivesMe = [
  {
    title: "Problem Solving",
    description: "I enjoy breaking down complex problems and finding simple, elegant solutions.",
    icon: "lightbulb"
  },
  {
    title: "Continuous Learning",
    description: "Always curious to explore new technologies, tools, and improve my craft.",
    icon: "book"
  },
  {
    title: "Building Impact",
    description: "Creating useful products that solve real-world problems and deliver business results.",
    icon: "rocket"
  },
  {
    title: "Collaboration",
    description: "Working with high-caliber teams, sharing knowledge, and growing together.",
    icon: "users"
  }
];

export const outsideOfWork = [
  {
    title: "Music",
    description: "Keeps me focused and energized during deep work sessions.",
    icon: "headphones"
  },
  {
    title: "Tech & Research",
    description: "Love reading about new technologies, architectures, and emerging AI tools.",
    icon: "file-text"
  },
  {
    title: "Travel",
    description: "Exploring new places, cultures, and gaining fresh perspectives.",
    icon: "plane"
  },
  {
    title: "Games",
    description: "A fun way to relax, recharge, and enjoy creative world-building.",
    icon: "gamepad-2"
  },
  {
    title: "Photography",
    description: "Capturing moments and perspectives from everyday life.",
    icon: "camera"
  }
];
