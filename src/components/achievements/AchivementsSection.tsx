"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  FileText,
  Building,
  Calendar,
  ShieldCheck,
  ExternalLink,
  Search,
  Zap,
  CheckCircle2,
  Terminal
} from "lucide-react";

const ACHIEVEMENTS = [
  {
    type: "Certification",
    title: "Python Basic Certificate",
    issuer: "HackerRank",
    date: "Issued Dec 2023",
    desc: "Demonstrated proficiency in Python fundamentals, including advanced data structures, complex algorithms, and efficient problem-solving.",
    skills: [
      "Data Structures",
      "Algorithms",
      "OOP Concepts",
      "Code Optimization"
    ],
    link: "https://www.hackerrank.com/certificates/...",
    img: "/Images/certificate1.jpg",
    accent: "#00ff88"
  },
  {
    type: "Research Publication",
    title: "IEEE Conference Paper",
    issuer: "IEEE MRIE 2025",
    date: "Published 2024",
    desc: "Research paper: “A Partitioned IoT Node Assignment Protocol (PloTNAP)”. Introduced a sharding protocol achieving 10,000 TPS on a 1000-node testbed.",
    skills: [
      "Blockchain",
      "IoT Systems",
      "Sharding Protocols",
      "Fault-Tolerance"
    ],
    link: "https://ieeexplore.ieee.org/abstract/document/11156776",
    img: "/Images/ieee-research-paper.png",
    accent: "#00e0ff"
  }
];

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative py-32 bg-white dark:bg-[#030303] overflow-hidden transition-colors"
    >
      {/* LAYER 1: AMBIENT BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00ff88]/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* SECTION HEADER */}
        <div className="flex flex-col mb-20">
          {/* <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 mb-4 bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 w-fit px-4 py-1.5 rounded-full"
          >
            <ShieldCheck size={14} className="text-[#00ff88]" />
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
              Verified.Credentials_v4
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
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter dark:text-white text-zinc-900 leading-none">
            Achieve
            <span className="animated-gradient-text bg-clip-text text-transparent italic">
              ments
            </span>
          </h2>
        </div>

        {/* ACHIEVEMENTS GRID */}
        <div className="grid grid-cols-1 gap-12">
          {ACHIEVEMENTS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative flex flex-col lg:flex-row gap-10 items-center p-8 md:p-12 rounded-[3rem] bg-zinc-50 dark:bg-[#09090b] border border-zinc-200 dark:border-white/5 transition-all duration-500 hover:border-[#00ff88]/30"
            >
              {/* LEFT: THE VISUAL PREVIEW (Glass Frame) */}
              <div className="w-full lg:w-1/3 aspect-[4/3] relative group/preview">
                <div className="absolute -inset-2 bg-gradient-to-tr from-[#00ff88]/20 to-[#00e0ff]/20 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative h-full w-full rounded-[1.5rem] overflow-hidden border border-zinc-200 dark:border-white/10 shadow-2xl">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover grayscale-[40%] group-hover/preview:grayscale-0 transition-all duration-700 group-hover/preview:scale-110"
                  />
                  {/* Overlay Button */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/preview:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <a
                      href={item.link}
                      target="_blank"
                      className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-black text-xs uppercase tracking-widest"
                    >
                      <Search size={16} /> View Proof
                    </a>
                  </div>
                </div>
              </div>

              {/* RIGHT: THE TECHNICAL SPECS */}
              <div className="w-full lg:w-2/3 flex flex-col">
                {/* Header Meta */}
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-black dark:bg-[#00ff88] text-white dark:text-black font-black text-[9px] uppercase tracking-widest">
                    <Award size={12} />
                    {item.type}
                  </div>
                  <div className="flex items-center gap-2 text-zinc-500 font-mono text-xs italic">
                    <Calendar size={14} />
                    {item.date}
                  </div>
                </div>

                <h3 className="text-3xl md:text-4xl font-black dark:text-white text-zinc-900 mb-4 tracking-tight leading-tight">
                  {item.title}
                </h3>

                <div className="flex items-center gap-2 text-[#009e60] dark:text-[#00ff88] font-bold text-sm mb-6">
                  <Building size={16} />
                  {item.issuer}
                </div>

                <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed mb-8 max-w-3xl">
                  {item.desc}
                </p>

                {/* Technical Skills Earned */}
                <div className="mb-10">
                  <span className="text-[10px] font-black uppercase text-zinc-400 tracking-[0.3em] block mb-4">
                    Validated_Skills
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-xs font-bold dark:text-zinc-300 text-zinc-600 transition-colors hover:border-[#00ff88]/50"
                      >
                        <CheckCircle2 size={12} className="text-[#00ff88]" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Row */}
                <div className="mt-auto flex items-center justify-between pt-8 border-t border-zinc-200 dark:border-white/5">
                  <a
                    href={item.link}
                    target="_blank"
                    className="group flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] dark:text-white text-zinc-900"
                  >
                    Launch Verification
                    <ExternalLink
                      size={16}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  </a>

                  <div className="flex items-center gap-2 opacity-50">
                    <span className="font-mono text-[10px] uppercase">
                      Record_Hash:
                    </span>
                    <span className="font-mono text-[10px] truncate w-24">
                      0x4F...776
                    </span>
                  </div>
                </div>
              </div>

              {/* Decorative Background Icon */}
              <div className="absolute bottom-10 right-10 opacity-[0.02] dark:opacity-[0.03] group-hover:opacity-10 transition-opacity">
                <Zap size={200} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
