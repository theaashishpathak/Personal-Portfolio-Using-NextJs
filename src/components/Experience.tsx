"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Terminal,
  Code2,
  Briefcase,
  Calendar,
  ChevronRight,
  Share2
} from "lucide-react";

// Tech stack data with brand colors for the "Ignite" effect
const TECH_STACK = {
  Flutter: {
    color: "#02569B",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg"
  },
  WordPress: {
    color: "#21759B",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg"
  },
  PHP: {
    color: "#777BB4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg"
  },
  Git: {
    color: "#F05032",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
  },
  Dart: {
    color: "#0175C2",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg"
  },
  Firebase: {
    color: "#FFCA28",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg"
  }
};

const EXPERIENCES = [
  {
    role: "Jr. Software Developer",
    company: "Mobrilz Pvt. Ltd.",
    date: "MAY 2025 — PRESENT",
    description:
      "Architecting high-performance cross-platform mobile solutions and engineering custom WordPress ecosystems for global clients.",
    tech: ["Flutter", "Dart", "WordPress", "PHP", "Git"]
  },
  {
    role: "Software Developer Intern",
    company: "Mobrilz Pvt. Ltd.",
    date: "FEB 2025 — MAY 2025",
    description:
      "Accelerated from zero to contributing member in Flutter workflows, assisting senior engineers in production-ready deployments.",
    tech: ["Flutter", "WordPress", "Firebase", "Git"]
  }
];

export default function Experience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Background Parallax
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <section
      ref={containerRef}
      id="experience"
      className="relative py-32 overflow-hidden bg-white dark:bg-[#030303] transition-colors duration-500"
    >
      {/* --- LAYER 1: ADVANCED PARALLAX BACKGROUND --- */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <motion.div
          style={{ y: y1 }}
          className="absolute top-20 left-[10%] opacity-10 dark:opacity-20"
        >
          <Share2 size={300} strokeWidth={0.5} className="text-[#00ff88]" />
        </motion.div>
        <motion.div
          style={{ y: y2 }}
          className="absolute bottom-20 right-[5%] opacity-10 dark:opacity-20"
        >
          <Code2 size={250} strokeWidth={0.5} className="text-[#00e0ff]" />
        </motion.div>
        {/* Subtle Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* SECTION HEADER */}
        <div className="flex flex-col mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 mb-4 bg-[#00ff88]/5 border border-[#00ff88]/10 w-fit px-4 py-1.5 rounded-full"
          >
            <Terminal size={14} className="text-[#00ff88]" />
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
              System.Professional_History
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black tracking-tighter dark:text-white text-zinc-900"
          >
            Work{" "}
            <span className="animated-gradient-text bg-clip-text text-transparent">
              Experience
            </span>
          </motion.h2>
        </div>

        {/* TIMELINE */}
        <div className="relative space-y-12">
          {/* Main vertical line */}
          <div className="absolute left-0 md:left-12 top-0 bottom-0 w-px bg-zinc-200 dark:bg-zinc-800" />

          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative pl-10 md:pl-32"
            >
              {/* Timeline Node */}
              <div className="absolute left-[-4px] md:left-[43px] top-10 w-2.5 h-2.5 rounded-full bg-white dark:bg-black border-2 border-[#00ff88] z-20 shadow-[0_0_10px_#00ff88]" />

              {/* THE CARD */}
              <div className="group relative bg-zinc-50 dark:bg-[#09090b] border border-zinc-200 dark:border-zinc-800 p-8 md:p-10 rounded-[2.5rem] transition-all duration-500 hover:border-[#00ff88]/20 hover:shadow-2xl hover:shadow-[#00ff88]/5 overflow-hidden">
                {/* Background Decorator */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#00ff88]/5 rounded-full blur-3xl group-hover:bg-[#00ff88]/10 transition-colors" />

                <div className="relative z-10">
                  {/* Card Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                    <div>
                      <h3 className="text-3xl font-black dark:text-white text-zinc-900 tracking-tight mb-2 uppercase">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-3 text-[#009e60] dark:text-[#00ff88] font-bold text-sm">
                        <Briefcase size={16} />
                        {exp.company}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-5 py-2 rounded-2xl bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 shadow-sm">
                      <Calendar size={14} className="text-zinc-400" />
                      <span className="text-[11px] font-black tracking-widest text-zinc-500 dark:text-zinc-400">
                        {exp.date}
                      </span>
                    </div>
                  </div>

                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg mb-10 max-w-4xl">
                    {exp.description}
                  </p>

                  {/* TECH STACK - THE IMPRESSIVE PART */}
                  <div className="flex flex-wrap gap-4">
                    {exp.tech.map((name) => {
                      const techInfo =
                        TECH_STACK[name as keyof typeof TECH_STACK];
                      return (
                        <motion.div
                          key={name}
                          whileHover={{ y: -5, scale: 1.05 }}
                          className="relative group/tag cursor-default"
                        >
                          {/* Inner Content */}
                          <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 transition-all duration-300 group-hover/tag:border-transparent">
                            <img
                              src={techInfo?.icon}
                              alt={name}
                              className="w-5 h-5 grayscale group-hover/tag:grayscale-0 transition-all duration-300"
                            />
                            <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 group-hover/tag:text-white transition-colors">
                              {name}
                            </span>
                          </div>

                          {/* The "Ignite" Background (Only visible on hover) */}
                          <div
                            className="absolute inset-0 rounded-2xl opacity-0 group-hover/tag:opacity-100 transition-opacity duration-300 -z-10 blur-md"
                            style={{ backgroundColor: techInfo?.color + "44" }} // Low opacity color
                          />
                          <div
                            className="absolute inset-0 rounded-2xl opacity-0 group-hover/tag:opacity-100 transition-opacity duration-300 -z-10"
                            style={{ backgroundColor: techInfo?.color }}
                          />
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Floating Action Arrow */}
                <div className="absolute bottom-10 right-10 p-3 rounded-full bg-zinc-200 dark:bg-white/5 text-zinc-400 group-hover:bg-[#00ff88] group-hover:text-black transition-all duration-500">
                  <ChevronRight size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
