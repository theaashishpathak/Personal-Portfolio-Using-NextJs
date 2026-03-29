// app/SkillsSection.tsx
"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Code,
  Database,
  Cloud,
  Smartphone,
  Layout,
  BarChart,
  Zap,
  Shield,
  Terminal
} from "lucide-react";

// const SKILLS = [
//   {
//     name: "React",
//     level: 70,
//     category: "Frontend",
//     icon: Layout,
//     color: "#00ff88"
//   },
//   {
//     name: "Next.js",
//     level: 60,
//     category: "Frontend",
//     icon: Layout,
//     color: "#00e0ff"
//   },

//   {
//     name: "Node.js",
//     level: 50,
//     category: "Backend",
//     icon: Code,
//     color: "#00ff88"
//   },
//   {
//     name: "Python",
//     level: 30,
//     category: "Backend",
//     icon: Code,
//     color: "#00e0ff"
//   },

//   {
//     name: "MongoDB",
//     level: 45,
//     category: "Database",
//     icon: Database,
//     color: "#ffb800"
//   },
//   {
//     name: "WordPress",
//     level: 85,
//     category: "CMS",
//     icon: Layout,
//     color: "#00ff88"
//   },
//   {
//     name: "Power BI",
//     level: 45,
//     category: "Analytics",
//     icon: BarChart,
//     color: "#7000ff"
//   }
// ];
const SKILLS = [
  {
    name: "React",
    level: 70,
    category: "Frontend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    color: "#00ff88"
  },
  {
    name: "Next.js",
    level: 60,
    category: "Frontend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    color: "#00e0ff"
  },

  {
    name: "Tailwind CSS",
    level: 75,
    category: "Frontend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    color: "#06B6D4"
  },
  {
    name: "Node.js",
    level: 50,
    category: "Backend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    color: "#00ff88"
  },
  {
    name: "Python",
    level: 30,
    category: "Backend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    color: "#00e0ff"
  },
  {
    name: "JavaScript",
    level: 70,
    category: "Frontend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    color: "#F7DF1E"
  },
  {
    name: "MongoDB",
    level: 45,
    category: "Database",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    color: "#ffb800"
  },

  {
    name: "WordPress",
    level: 85,
    category: "CMS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg",
    color: "#00ff88"
  },
  {
    name: "Power BI",
    level: 45,
    category: "Analytics",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/powerbi/powerbi-original.svg",
    color: "#7000ff"
  },
  {
    name: "Git",
    level: 75,
    category: "Tools",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    color: "#F05032"
  }
];
const CATEGORIES = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "CMS",
  "Analytics",

  "Tools"
];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const filteredSkills =
    activeCategory === "All"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#00ff88]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#00e0ff]/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-3xl" />

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:40px_40px] opacity-30" />
      </div>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 mb-4 bg-[#00ff88]/5 border border-[#00ff88]/10 w-fit px-4 py-1.5 rounded-full"
          >
            <Terminal size={14} className="text-[#00ff88]" />
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
              System.PROFESSIONAL_HISTORY
            </span>
          </motion.div>
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter dark:text-white text-zinc-900 leading-none">
            Technical{" "}
            <span className="animated-gradient-text bg-clip-text text-transparent italic">
              Skill
            </span>
          </h2>
        </div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-[#00ff88] text-black"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-[#00ff88]/20"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onHoverStart={() => setHoveredSkill(skill.name)}
              onHoverEnd={() => setHoveredSkill(null)}
              className="relative group"
            >
              <motion.div
                animate={{
                  scale: hoveredSkill === skill.name ? 1.05 : 1
                }}
                className="relative p-5 rounded-xl bg-white dark:bg-[#09090b] border border-zinc-200 dark:border-white/10 hover:border-[#00ff88]/30 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: `${skill.color}15` }}
                  >
                    <img
                      src={skill.logo}
                      alt={skill.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="font-semibold dark:text-white">
                    {skill.name}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="relative h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.05 }}
                    className="absolute inset-0 rounded-full"
                    style={{ background: skill.color }}
                  />
                </div>
                <div className="text-right text-xs text-zinc-500 mt-1">
                  {skill.level}%
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
