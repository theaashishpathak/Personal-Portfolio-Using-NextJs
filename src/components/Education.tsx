

import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  Binary,
  CheckCircle2,
  School,
  Landmark,
  Terminal
} from "lucide-react";

const EDUCATION_DATA = [
  {
    id: "01",
    type: "Graduation",
    title: "B.Tech - Computer Science & Engineering",
    specialization: "Data Science",
    year: "2021 — 2025",
    institute: "R.D. Engineering College",
    location: "Ghaziabad, India",
    status: "Completed",
    icon: <Binary className="w-6 h-6" />
  },
  {
    id: "02",
    type: "Intermediate School",
    title: "Secondary Senior Education",
    specialization: "PCMB (Physics, Chem, Math, Bio)",
    year: "2019 — 2021",
    institute: "D.A.V Senior Secondary School",
    location: "New Delhi, India",
    status: "Completed",
    icon: <Landmark className="w-6 h-6" />
  },
  {
    id: "03",
    type: "High School",
    title: "Secondary Education",
    specialization: "General Sciences",
    year: "2017 — 2019",
    institute: "S.S International School",
    location: "Anil Vihar, India",
    status: "Completed",
    icon: <School className="w-6 h-6" />
  }
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-32 overflow-hidden bg-white dark:bg-[#030303] transition-colors duration-500"
    >
      {/* --- LAYER 1: DEVELOPER BACKGROUND --- */}
      <div className="absolute inset-0 pointer-events-none opacity-5 dark:opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(90deg,rgba(0,255,136,0.1)_1px,transparent_1px),linear-gradient(0deg,rgba(0,255,136,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-6">
          <div className="flex-1">
            {/* <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 mb-4"
            >
              <GraduationCap size={20} className="text-[#00ff88]" />
              <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
                Academic.Repository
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
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-black tracking-tighter dark:text-white text-zinc-900 leading-none"
            >
              Edu
              <span className="animated-gradient-text bg-clip-text text-transparent italic">
                cation
              </span>
            </motion.h2>
          </div>
          <div className="hidden lg:block text-right">
            <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest max-w-[200px]">
              Formal training & technical foundation
            </p>
          </div>
        </div>

        {/* EDUCATION GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EDUCATION_DATA.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              {/* Giant Background Number */}
              <span className="absolute -top-12 -left-4 text-8xl font-black text-zinc-100 dark:text-zinc-900/40 select-none z-0 transition-colors group-hover:text-[#00ff88]/10">
                {item.id}
              </span>

              {/* CARD COMPONENT */}
              <div className="relative z-10 h-full flex flex-col bg-zinc-50 dark:bg-[#09090b] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 transition-all duration-500 hover:border-[#00ff88]/30 hover:shadow-2xl hover:shadow-[#00ff88]/5">
                {/* Status Indicator */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-white/5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                      {item.year}
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-[#00ff88]/10 text-[#00ff88]">
                    {item.icon}
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1">
                  <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#009e60] dark:text-[#00ff88] mb-2">
                    {item.type}
                  </h4>
                  <h3 className="text-2xl font-black dark:text-white text-zinc-900 leading-tight mb-4 group-hover:tracking-tight transition-all">
                    {item.title}
                  </h3>
                  <p className="text-sm font-bold text-zinc-500 dark:text-zinc-400 italic mb-6">
                    {item.specialization}
                  </p>

                  <div className="flex items-start gap-3 p-4 rounded-2xl bg-zinc-100 dark:bg-white/5 border border-transparent dark:border-white/5">
                    <BookOpen
                      size={16}
                      className="shrink-0 mt-1 text-zinc-400"
                    />
                    <p className="text-xs font-medium leading-relaxed dark:text-zinc-300 text-zinc-600">
                      {item.institute} <br />
                      <span className="text-[10px] opacity-60 uppercase">
                        {item.location}
                      </span>
                    </p>
                  </div>
                </div>

                {/* "TERMINAL" FOOTER */}
                <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#00ff88]" />
                    <span className="text-[11px] font-bold uppercase tracking-widest dark:text-zinc-500 text-zinc-400">
                      Status: {item.status}
                    </span>
                  </div>
                  <div className="text-[10px] font-mono text-zinc-300 dark:text-zinc-700">
                    sys.commit_final
                  </div>
                </div>

                {/* Hover Glow Accent */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#00ff88]/0 via-transparent to-[#00ff88]/0 group-hover:from-[#00ff88]/5 transition-all duration-500 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Decorative Elements */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-20 -right-20 opacity-10 dark:opacity-20 hidden lg:block"
        >
          <Binary size={400} strokeWidth={0.5} className="text-[#00ff88]" />
        </motion.div>
      </div>
    </section>
  );
}
