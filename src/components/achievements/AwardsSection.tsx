"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Medal,
  Star,
  ExternalLink,
  Award,
  Zap,
  Globe,
  Binary,
  Download,
  Terminal
} from "lucide-react";

const AWARDS = [
  {
    id: 1,
    title: "Best Research Paper",
    event: "IEEE MRIE 2025 Conference",
    date: "2024",
    description:
      "Architecting IoT & Blockchain integration for secure industrial data ecosystems.",
    label: "International Publication",
    icon: <Binary size={24} />,
    color: "#00ff88", // Emerald
    bgGradient: "from-[#00ff88]/20 to-transparent"
  },
  {
    id: 2,
    title: "Top Performer - Python",
    event: "HackerRank Global",
    date: "2023",
    description:
      "Ranked in the top percentile among 10,000+ engineers in algorithmic complexity.",
    label: "Global Ranking",
    icon: <Zap size={24} />,
    color: "#00e0ff", // Cyan
    bgGradient: "from-[#00e0ff]/20 to-transparent"
  },
  {
    id: 3,
    title: "Excellence in Development",
    event: "Mobrilz Private Limited",
    date: "2024",
    description:
      "Recognized for driving technical excellence in large-scale WordPress ecosystems.",
    label: "Industry Recognition",
    icon: <Star size={24} />,
    color: "#7000ff", // Purple
    bgGradient: "from-[#7000ff]/20 to-transparent"
  }
];

export default function AwardsSection() {
  return (
    <section className="py-32 px-6 bg-white dark:bg-[#030303] relative overflow-hidden">
      {/* Aesthetic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-500/10 blur-[120px] rounded-full" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* SECTION HEADER */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 mb-4 bg-[#00ff88]/5 border border-[#00ff88]/10 w-fit px-4 py-1.5 rounded-full mx-auto"
          >
            <Terminal size={14} className="text-[#00ff88]" />
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
              System.Scholary_Work
            </span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter dark:text-white text-zinc-900 leading-none">
            Awards &{" "}
            <span className="animated-gradient-text bg-clip-text text-transparent ">
              Honours
            </span>
          </h2>
        </div>

        {/* AWARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AWARDS.map((award, index) => (
            <motion.div
              key={award.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* The "Trophy Case" Card */}
              <div className="relative h-full p-8 rounded-[2.5rem] bg-zinc-50 dark:bg-[#080808] border border-zinc-200 dark:border-white/[0.05] overflow-hidden transition-all duration-500 hover:border-zinc-400 dark:hover:border-white/20 hover:-translate-y-2">
                {/* Individual Color Glow */}
                <div
                  className={`absolute -top-24 -right-24 w-48 h-48 blur-[60px] opacity-0 group-hover:opacity-20 transition-opacity duration-700 rounded-full`}
                  style={{ backgroundColor: award.color }}
                />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Card Header */}
                  <div className="flex justify-between items-start mb-12">
                    <div
                      className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-white/10 shadow-xl group-hover:rotate-6 transition-transform duration-500"
                      style={{ color: award.color }}
                    >
                      {award.icon}
                    </div>
                    <span className="font-mono text-[10px] text-zinc-400 font-bold uppercase tracking-tighter">
                      [{award.date}]
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2 leading-tight">
                      {award.title}
                    </h3>
                    <p
                      className="text-[10px] font-mono font-bold uppercase tracking-widest mb-4 opacity-70"
                      style={{ color: award.color }}
                    >
                      {award.event}
                    </p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      {award.description}
                    </p>
                  </div>

                  {/* Metadata Stamp */}
                  <div className="mt-auto pt-6 border-t border-zinc-200 dark:border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-1.5 h-1.5 rounded-full animate-pulse"
                        style={{ backgroundColor: award.color }}
                      />
                      <span className="text-[9px] font-black uppercase tracking-widest text-zinc-400">
                        {award.label}
                      </span>
                    </div>
                    <ExternalLink
                      size={14}
                      className="text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors"
                    />
                  </div>
                </div>

                {/* Aesthetic Numbering */}
                <span className="absolute bottom-4 right-8 text-7xl font-black text-zinc-900 dark:text-white opacity-[0.02] pointer-events-none group-hover:opacity-[0.05] transition-opacity">
                  0{award.id}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* PREMIUM RESUME CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-20 flex flex-col items-center"
        >
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#00ff88] via-[#00e0ff] to-[#7000ff] rounded-full blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>
            <a
              href="/resume.pdf"
              download
              className="relative flex items-center gap-4 px-10 py-5 bg-white dark:bg-black rounded-full text-zinc-900 dark:text-white transition-all duration-300"
            >
              <span className="text-sm font-black uppercase tracking-[0.3em]">
                Download Full Resume
              </span>
              <div className="h-8 w-px bg-zinc-200 dark:bg-white/10 mx-2" />
              <Download size={20} className="animate-bounce" />
            </a>
          </div>
          <p className="mt-6 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
            Last Updated: Jan 2025 • Verified Credentials
          </p>
        </motion.div>
      </div>
    </section>
  );
}
