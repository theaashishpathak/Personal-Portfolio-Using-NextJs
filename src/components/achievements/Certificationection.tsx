"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Calendar,
  ExternalLink,
  ShieldCheck,
  Zap,
  Globe,
  Cpu,
  Verified,
  ArrowRight,
  Hexagon
} from "lucide-react";

const CERTIFICATIONS = [
  {
    id: 1,
    title: "Python Basic Certification",
    issuer: "HackerRank",
    date: "2023",
    credentialId: "HR-8F7G9H2J",
    skills: ["Data Structures", "Algorithms"],
    size: "large", // Bento size logic
    color: "#2ec866",
    icon: <Cpu size={24} />
  },
  {
    id: 2,
    title: "Advanced Python",
    issuer: "Coursera",
    date: "2024",
    credentialId: "CS-9K8H7G",
    skills: ["Design Patterns"],
    size: "small",
    color: "#0056d2",
    icon: <Zap size={20} />
  },
  {
    id: 3,
    title: "WordPress Expert",
    issuer: "WP Academy",
    date: "2024",
    credentialId: "WP-7G6F5D",
    skills: ["Architecture"],
    size: "small",
    color: "#21759b",
    icon: <Globe size={20} />
  },
  {
    id: 4,
    title: "Full Stack Development",
    issuer: "Meta",
    date: "2024",
    credentialId: "MT-4V3N2M",
    skills: ["React", "Node.js"],
    size: "medium",
    color: "#0668E1",
    icon: <Hexagon size={24} />
  }
];

export default function BentoCertifications() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    setMousePos({ x: clientX - left, y: clientY - top });
  };

  return (
    <section className="py-32 px-6 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white uppercase italic">
              Verified <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-800 px-2 not-italic">
                Expertise
              </span>
            </h2>
          </motion.div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-full md:h-[600px]">
          {CERTIFICATIONS.map((cert) => (
            <motion.div
              key={cert.id}
              onMouseMove={handleMouseMove}
              whileHover={{ scale: 0.99 }}
              className={`group relative rounded-[2rem] p-8 overflow-hidden border border-white/10 bg-zinc-900/20 backdrop-blur-xl flex flex-col justify-between
                ${cert.size === "large" ? "md:col-span-2 md:row-span-2" : ""}
                ${cert.size === "medium" ? "md:col-span-2 md:row-span-1" : ""}
                ${cert.size === "small" ? "md:col-span-1 md:row-span-1" : ""}
              `}
            >
              {/* Dynamic Spotlight Effect */}
              <div
                className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, ${cert.color}15, transparent 40%)`
                }}
              />

              {/* Top Section */}
              <div className="relative z-10 flex justify-between items-start">
                <div
                  className="p-3 rounded-2xl border border-white/10 bg-black/50 text-white group-hover:scale-110 transition-transform duration-500"
                  style={{ color: cert.color }}
                >
                  {cert.icon}
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-mono text-zinc-500 tracking-widest">
                    {cert.date}
                  </span>
                  <Verified
                    size={14}
                    className="text-[#00ff88] mt-1 opacity-50"
                  />
                </div>
              </div>

              {/* Bottom Section */}
              <div className="relative z-10">
                <div className="mb-4">
                  <h3
                    className={`font-bold text-white leading-tight mb-2 
                    ${cert.size === "large" ? "text-3xl md:text-5xl" : "text-xl"}
                  `}
                  >
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[10px] font-black uppercase tracking-[0.2em]"
                      style={{ color: cert.color }}
                    >
                      {cert.issuer}
                    </span>
                  </div>
                </div>

                {/* Skills/Details (Visible only on Large/Medium) */}
                {cert.size !== "small" && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] px-2 py-1 bg-white/5 rounded-md text-zinc-400 font-bold border border-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="text-[9px] font-mono text-zinc-600">
                    ID: {cert.credentialId}
                  </div>
                  <motion.button className="p-2 rounded-full bg-white/5 text-white hover:bg-white hover:text-black transition-colors">
                    <ArrowRight size={14} />
                  </motion.button>
                </div>
              </div>

              {/* Decorative Subtle Background Text */}
              <div className="absolute -bottom-4 -right-4 text-7xl font-black text-white/[0.02] pointer-events-none select-none uppercase italic">
                {cert.issuer}
              </div>
            </motion.div>
          ))}

          {/* Special "Contact Me" Bento Box */}
          {/* <motion.div
            whileHover={{ scale: 0.99 }}
            className=" rounded-[2rem] bg-[#00ff88] p-8 flex flex-col justify-between group cursor-pointer"
          >
            <div className="flex justify-between items-start">
              <ShieldCheck size={32} className="text-black" />
              <ExternalLink
                size={16}
                className="text-black/40 group-hover:text-black transition-colors"
              />
            </div>
            <div>
              <h4 className="text-black font-black text-xl leading-none">
                View All <br /> Certificates
              </h4>
              <p className="text-black/60 text-[10px] font-bold mt-2 uppercase">
                24+ Verified badges
              </p>
            </div>
          </motion.div> */}
        </div>

        {/* Trust Bar */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-12 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
          <span className="text-white font-black text-xl tracking-tighter italic">
            HackerRank
          </span>
          <span className="text-white font-black text-xl tracking-tighter italic">
            COURSERA
          </span>
          <span className="text-white font-black text-xl tracking-tighter italic">
            META
          </span>
          <span className="text-white font-black text-xl tracking-tighter italic">
            GOOGLE
          </span>
        </div>
      </div>
    </section>
  );
}
