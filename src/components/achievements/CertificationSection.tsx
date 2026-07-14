"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Verified, Cpu, Zap, Globe, Hexagon, Terminal } from "lucide-react";

const CERTIFICATIONS = [
  {
    id: 1,
    title: "Python Basic",
    issuer: "HackerRank",
    date: "2023",
    credentialId: "D958B2038BDF",
    skills: ["Data Structures", "Algorithms"],
    size: "large",
    color: "#2ec866",
    icon: <Cpu size={24} />
  },
  {
    id: 2,
    title: "Problem Solving Basic",
    issuer: "Hackerrank",
    date: "2023",
    credentialId: "244CAEAEC6D5",
    skills: ["Problem Solving"],
    size: "small",
    color: "#0056d2",
    icon: <Zap size={20} />
  },
  {
    id: 3,
    title: "WordPress Developer",
    issuer: "Mobrilz",
    date: "2025",
    credentialId: "",
    skills: ["Impactful Development"],
    size: "small",
    color: "#21759b",
    icon: <Globe size={20} />
  },
  {
    id: 4,
    title: "Data Analytics",
    issuer: "Capgemini",
    date: "2024",
    credentialId: "G-2024-G4142-0001",
    skills: ["Power BI", "DAX"],
    size: "medium",
    color: "#0668E1",
    icon: <Hexagon size={24} />
  }
];

export default function CertificationSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    setMousePos({ x: clientX - left, y: clientY - top });
  };

  return (
    <section className="py-32 px-6 bg-white dark:bg-black transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto">
       

        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-6">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 mb-4 bg-[#00ff88]/5 border border-[#00ff88]/10 w-fit px-4 py-1.5 rounded-full"
            >
              <Terminal size={14} className="text-[#00ff88]" />
              <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
                Impactful.Development
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black tracking-tighter dark:text-white text-zinc-900 leading-none"
            >
              Verified {" "}
              <span className="animated-gradient-text bg-clip-text text-transparent  ">
                Expertise
              </span>
            </motion.h2>
          </div>
          <div className="hidden lg:block text-right">
            <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest max-w-[200px]">
              College to Corporate
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-full md:h-[600px]">
          {CERTIFICATIONS.map((cert) => (
            <motion.div
              key={cert.id}
              onMouseMove={handleMouseMove}
              whileHover={{ scale: 0.99 }}
              className={`group relative rounded-[2rem] p-8 overflow-hidden border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900/20 backdrop-blur-xl flex flex-col justify-between shadow-sm dark:shadow-none
                ${cert.size === "large" ? "md:col-span-2 md:row-span-2" : ""}
                ${cert.size === "medium" ? "md:col-span-2 md:row-span-1" : ""}
                ${cert.size === "small" ? "md:col-span-1 md:row-span-1" : ""}
              `}
            >
              {/* Adaptive Spotlight */}
              <div
                className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 dark:group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, ${cert.color}15, transparent 40%)`
                }}
              />

              <div className="relative z-10 flex justify-between items-start">
                <div
                  className="p-3 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-black/50 transition-transform duration-500 group-hover:scale-110 shadow-sm dark:shadow-none"
                  style={{ color: cert.color }}
                >
                  {cert.icon}
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-mono text-zinc-400 tracking-widest">
                    {cert.date}
                  </span>
                  <Verified
                    size={14}
                    className="text-emerald-500 mt-1 opacity-50"
                  />
                </div>
              </div>

              <div className="relative z-10">
                <div className="mb-4">
                  <h3
                    className={`font-bold text-zinc-900 dark:text-white leading-tight mb-2 ${cert.size === "large" ? "text-3xl md:text-5xl" : "text-xl"}`}
                  >
                    {cert.title}
                  </h3>
                  <span
                    className="text-[10px] font-black uppercase tracking-[0.2em]"
                    style={{ color: cert.color }}
                  >
                    {cert.issuer}
                  </span>
                </div>

                {cert.size !== "small" && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] px-2 py-1 bg-zinc-100 dark:bg-white/5 rounded-md text-zinc-500 dark:text-zinc-400 font-bold border border-zinc-200 dark:border-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-white/5">
                  <div className="text-[9px] font-mono text-zinc-400">
                    ID: {cert.credentialId}
                  </div>
                  <button
                    type="button"
                    aria-label={`View ${cert.title} certification`}
                    className="p-2 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-black hover:bg-emerald-500 transition-colors"
                  >
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* Adaptive Background Text */}
              <div className="absolute -bottom-4 -right-4 text-7xl font-black text-black/[0.03] dark:text-white/[0.02] pointer-events-none select-none uppercase italic">
                {cert.issuer}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
