"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Github,
  ExternalLink,
  Code2,
  Globe,
  Terminal,
  Layers,
  Sparkles,
  ArrowUpRight
} from "lucide-react";

// Featured Engineering Projects
const ENGINEERING_PROJECTS = [
  {
    title: "ShowMyBooks",
    type: "Machine Learning / Fullstack",
    desc: "Personalized book recommendation engine using collaborative filtering and content-based reading patterns.",
    tech: ["Python", "Flask", "Scikit-learn", "Pandas", "JavaScript"],
    link: "https://showmybooks.onrender.com/",
    github: "https://github.com/AashishPathak1/ShowMyBooks",
    img: "/Images/Frame 9.png",
    color: "#00ff88"
  },
  {
    title: "Life Expectancy Analysis",
    type: "Data Science / Business Intelligence",
    desc: "Advanced Power BI dashboard analyzing socioeconomic indicators via DAX modeling and global data cleaning.",
    tech: ["Power BI", "DAX", "Data Modeling", "Analytics"],
    link: "#",
    github: "https://github.com/AashishPathak1/life-Expectancy-Report",
    img: "/Images/Frame 8.png",
    color: "#00e0ff"
  }
];

// WordPress Projects (Showcasing scale)
const WORDPRESS_PROJECTS = [
  { name: "vai.media", build: "Build #194", link: "https://vai.media" },
  { name: "wallstfunding.com", build: "Build #056", link: "#" },
  { name: "mediacohesion.com", build: "Build #065", link: "#" },
  { name: "kayennconsulting.com", build: "Build #051", link: "#" },
  { name: "projectity.com", build: "Build #105", link: "#" },
  { name: "intuneinstruments.com", build: "Build #143", link: "#" },
  { name: "Go Electric Motors", build: "Build #200", link: "#" },
  { name: "fidecath.com", build: "Build #216", link: "#" }
  // Add as many as you want here
];

export default function Projects() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax elements
  const bgTextX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const floatY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section
      ref={containerRef}
      id="projects"
      className="relative py-32 bg-white dark:bg-[#030303] overflow-hidden transition-colors"
    >
      {/* --- LAYER 1: PARALLAX BACKGROUND TEXT --- */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.03] dark:opacity-[0.05] z-0">
        <motion.h2
          style={{ x: bgTextX }}
          className="text-[25vw] font-black uppercase tracking-tighter text-stroke whitespace-nowrap"
        >
          DEVELOPMENT — ENGINEERING — WORDPRESS —
        </motion.h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* SECTION HEADER */}
        <div className="mb-20">
          {/* <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 mb-4"
          >
            <Terminal size={18} className="text-[#00ff88]" />
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
              Project.Manifest_v2
            </span>
          </motion.div> */}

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
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter dark:text-white text-zinc-900 leading-none mb-6">
            Featured <br />
            <span className="animated-gradient-text bg-clip-text text-transparent italic">
              Engineering.
            </span>
          </h2>
        </div>

        {/* --- LAYER 2: FEATURED ENGINEERING CARDS --- */}
        <div className="grid lg:grid-cols-2 gap-12 mb-32">
          {ENGINEERING_PROJECTS.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="relative rounded-[2.5rem] bg-zinc-50 dark:bg-[#09090b] border border-zinc-200 dark:border-white/5 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-[#00ff88]/5 hover:-translate-y-2">
                {/* Image Well */}
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    src={proj.img}
                    alt={proj.title}
                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                </div>

                {/* Content */}
                <div className="p-8 md:p-10 relative">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-black dark:bg-[#00ff88] text-white dark:text-black text-[9px] font-black uppercase tracking-widest">
                      {proj.type}
                    </span>
                  </div>
                  <h3 className="text-3xl font-black dark:text-white text-zinc-900 mb-4 group-hover:text-[#00ff88] transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium leading-relaxed mb-8">
                    {proj.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-10">
                    {proj.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono dark:text-zinc-500 text-zinc-400"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6">
                    <a
                      href={proj.github}
                      className="flex items-center gap-2 text-xs font-black uppercase tracking-widest dark:text-white text-zinc-900 hover:text-[#00ff88] transition-colors"
                    >
                      <Github size={16} strokeWidth={3} /> Code
                    </a>
                    <a
                      href={proj.link}
                      className="flex items-center gap-2 text-xs font-black uppercase tracking-widest dark:text-white text-zinc-900 hover:text-[#00ff88] transition-colors"
                    >
                      <Globe size={16} strokeWidth={3} /> Launch
                    </a>
                  </div>
                </div>

                {/* 3D Glass Accent */}
                <div className="absolute top-6 right-6 p-3 rounded-full bg-white/10 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all">
                  <Sparkles size={18} className="text-[#00ff88]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- LAYER 3: WORDPRESS CLOUD GRID --- */}
        <div className="mt-40">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h3 className="text-4xl md:text-5xl font-black tracking-tighter dark:text-white text-zinc-900">
                CMS <span className="animated-gradient-text">Deployment</span>
              </h3>
              <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest mt-2">
                Scale: 20+ Production Sites
              </p>
            </div>
            <a
              href="#"
              className="flex items-center gap-2 text-xs font-black uppercase tracking-widest dark:text-[#00ff88] text-[#009e60] hover:translate-x-2 transition-transform"
            >
              View All WordPress Logs <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WORDPRESS_PROJECTS.map((site, i) => (
              <motion.a
                key={i}
                href={site.link}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="group relative p-6 rounded-3xl bg-zinc-50 dark:bg-[#09090b] border border-zinc-200 dark:border-white/5 transition-all hover:border-[#00ff88]/30 hover:scale-[1.02]"
              >
                <div className="flex items-center justify-between mb-4">
                  <Globe
                    size={18}
                    className="text-zinc-500 group-hover:text-[#00ff88] transition-colors"
                  />
                  <div className="text-[10px] font-mono dark:text-zinc-600 text-zinc-400">
                    {site.build}
                  </div>
                </div>
                <h4 className="text-sm font-black dark:text-white text-zinc-900 uppercase tracking-tight group-hover:text-[#00ff88] transition-colors">
                  {site.name}
                </h4>
                <div className="mt-4 h-[1px] w-full bg-zinc-200 dark:bg-white/5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[#00ff88] -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Parallax Floating Element */}
      <motion.div
        style={{ y: floatY }}
        className="absolute bottom-40 left-10 opacity-10 dark:opacity-20 hidden lg:block"
      >
        <Layers size={300} strokeWidth={0.5} className="text-[#00ff88]" />
      </motion.div>
    </section>
  );
}
