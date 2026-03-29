"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Smartphone,
  Database,
  Cloud,
  Cpu,
  Sparkles,
  Zap,
  Terminal
} from "lucide-react";

const CATEGORIES = [
  {
    id: "programming",
    label: "Programming",
    icon: <Code2 size={18} />,
    skills: [
      {
        name: "JavaScript",
        level: "Intermediate",
        xp: 75,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
      },
      {
        name: "Java",
        level: "Intermediate",
        xp: 70,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
      },
      {
        name: "Python",
        level: "Beginner",
        xp: 40,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
      }
    ]
  },
  {
    id: "frontend",
    label: "Frontend & CMS",
    icon: <Layout size={18} />,
    skills: [
      {
        name: "React.js",
        level: "Intermediate",
        xp: 85,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
      },
      {
        name: "WordPress",
        level: "Proficient",
        xp: 95,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg"
      },
      {
        name: "HTML5/CSS3",
        level: "Advanced",
        xp: 98,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
      }
    ]
  },
  {
    id: "backend",
    label: "Backend & API",
    icon: <Server size={18} />,
    skills: [
      {
        name: "Node.js",
        level: "Intermediate",
        xp: 65,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
      },
      {
        name: "REST APIs",
        level: "Advanced",
        xp: 88,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg"
      },
      {
        name: "MongoDB",
        level: "Exploring",
        xp: 45,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
      }
    ]
  },
  {
    id: "mobile",
    label: "Mobile Dev",
    icon: <Smartphone size={18} />,
    skills: [
      {
        name: "Flutter",
        level: "Intermediate",
        xp: 80,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg"
      },
      {
        name: "Dart",
        level: "Intermediate",
        xp: 75,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg"
      }
    ]
  },
  {
    id: "data",
    label: "Data & AI",
    icon: <Database size={18} />,
    skills: [
      {
        name: "Power BI",
        level: "Intermediate",
        xp: 60,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg"
      },
      {
        name: "Pandas",
        level: "Beginner",
        xp: 50,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
      }
    ]
  },
  {
    id: "cloud",
    label: "Cloud & Tools",
    icon: <Cloud size={18} />,
    skills: [
      {
        name: "AWS",
        level: "Familiar",
        xp: 35,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg"
      },
      {
        name: "Git",
        level: "Advanced",
        xp: 92,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
      }
    ]
  }
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState(CATEGORIES[0].id);

  return (
    <section
      id="tech-stack"
      className="relative py-32 bg-white dark:bg-[#030303] overflow-hidden transition-colors duration-500"
    >
      {/* --- LAYER 1: AMBIENT DEPTH --- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-[#00ff88]/5 dark:bg-[#00ff88]/10 rounded-full blur-[160px] opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:40px_40px] opacity-40" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* SECTION HEADER */}
        <div className="text-center mb-24">
          {/* <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 mb-6"
          >
            <Cpu size={14} className="text-[#00ff88] animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
              Technical Infrastructure
            </span>
          </motion.div> */}

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 mb-4 bg-[#00ff88]/5 border border-[#00ff88]/10 w-fit px-4 py-1.5 rounded-full"
          >
            <Terminal size={14} className="text-[#00ff88]" />
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
              System.Professional_History
            </span>
          </motion.div>
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter dark:text-white text-zinc-900 leading-none">
            Tech{" "}
            <span className="animated-gradient-text bg-clip-text text-transparent italic">
              Stack
            </span>
          </h2>
        </div>

        {/* --- CATEGORY TABS (Slick Pill) --- */}
        <div className="flex flex-wrap justify-center gap-3 mb-20">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`group relative flex items-center gap-2 px-6 py-3.5 rounded-2xl text-xs font-bold transition-all ${
                activeTab === cat.id
                  ? "text-white"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              }`}
            >
              {activeTab === cat.id && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-[#09090b] dark:bg-[#00ff88] rounded-2xl -z-10 shadow-2xl dark:shadow-[#00ff88]/20"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span
                className={`transition-colors ${activeTab === cat.id ? "text-white" : "text-[#00ff88]"}`}
              >
                {cat.icon}
              </span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* --- SKILLS GRID --- */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {CATEGORIES.find((c) => c.id === activeTab)?.skills.map(
                (skill, idx) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="group relative h-full"
                  >
                    {/* The Card */}
                    <div className="relative h-full p-8 rounded-[2.5rem] bg-white dark:bg-[#09090b] border border-zinc-200 dark:border-white/5 overflow-hidden transition-all duration-500 group-hover:border-[#00ff88]/30 shadow-sm group-hover:shadow-2xl group-hover:shadow-[#00ff88]/5">
                      {/* Background "Scanning" Light Effect */}
                      <div className="absolute top-0 left-[-100%] group-hover:left-[200%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 dark:via-[#00ff88]/5 to-transparent skew-x-[35deg] transition-all duration-1000 pointer-events-none" />

                      {/* Header: Logo & Badge */}
                      <div className="flex items-start justify-between mb-8">
                        <div className="w-14 h-14 p-3 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-100 dark:border-white/10 shadow-inner flex items-center justify-center">
                          <img
                            src={skill.logo}
                            alt={skill.name}
                            className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
                          />
                        </div>
                        <div className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10">
                          <span className="text-[10px] font-black uppercase tracking-widest text-[#009e60] dark:text-[#00ff88]">
                            {skill.level}
                          </span>
                        </div>
                      </div>

                      {/* Skill Info */}
                      <h3 className="text-2xl font-black dark:text-white text-zinc-900 tracking-tight mb-2">
                        {skill.name}
                      </h3>

                      <div className="flex items-center gap-2 mb-8 text-zinc-400 dark:text-zinc-500 text-xs font-bold uppercase tracking-tighter">
                        <Zap size={12} className="text-[#00ff88]" />
                        Core Proficiency
                      </div>

                      {/* Progress Visualizer */}
                      <div className="space-y-3">
                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-zinc-400">
                          <span>XP Progress</span>
                          <span className="text-[#00ff88]">{skill.xp}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-zinc-100 dark:bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.xp}%` }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-[#009e60] to-[#00ff88] rounded-full"
                          />
                        </div>
                      </div>

                      {/* Floating Decorative Elements */}
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Sparkles size={16} className="text-[#00ff88]/30" />
                      </div>
                    </div>
                  </motion.div>
                )
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
