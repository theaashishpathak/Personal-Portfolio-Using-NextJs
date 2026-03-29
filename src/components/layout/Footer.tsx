"use client";
import React from "react";
import { Github, Linkedin, Twitter, ArrowUp, Zap } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative pt-20 pb-10 bg-zinc-50 dark:bg-[#030303] transition-colors border-t border-zinc-200 dark:border-white/5 overflow-hidden">
      {/* Background Text */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 text-[20vw] font-black dark:text-white/[0.02] text-black/[0.02] select-none pointer-events-none whitespace-nowrap">
        AASHISH PATHAK
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* TOP ROW */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-20">
          <div>
            <h2 className="text-3xl font-black dark:text-white text-zinc-900 tracking-tighter mb-4">
              Aashish{" "}
              <span className="animated-gradient-text bg-clip-text text-transparent italic">
                Pathak
              </span>
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-sm text-sm font-medium leading-relaxed">
              Crafting high-performance digital solutions at the intersection of
              Engineering and Intelligence. Available for worldwide
              collaboration.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            {[
              { icon: <Github size={20} />, label: "GitHub" },
              { icon: <Linkedin size={20} />, label: "LinkedIn" },
              { icon: <Twitter size={20} />, label: "X" }
            ].map((social, i) => (
              <button
                key={i}
                className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 hover:border-[#00ff88] transition-all text-zinc-400 hover:text-[#00ff88]"
              >
                {social.icon}
              </button>
            ))}
          </div>
        </div>

        {/* BOTTOM ROW: STATS & INFO */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-y border-zinc-200 dark:border-white/5 mb-10">
          {[
            { label: "Status", value: "Available" },
            { label: "Region", value: "Noida, IN" },
            { label: "Vibe", value: "Elite Developer" },
            { label: "Stack", value: "Next.js / ML" }
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">
                {stat.label}
              </p>
              <p className="text-sm font-bold dark:text-white text-zinc-900">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-600 font-mono text-[10px] uppercase tracking-widest">
            <Zap size={14} className="text-[#00ff88]" />
            Built with Next.js, Framer Motion & Pure Passion
          </div>

          <p className="text-zinc-500 dark:text-zinc-600 font-mono text-[10px] uppercase tracking-widest">
            © 2025 AASHISH PATHAK. ALL RIGHTS RESERVED.
          </p>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-3 px-5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-[10px] font-black uppercase tracking-widest dark:text-white text-zinc-900 hover:border-[#00ff88] transition-all shadow-sm"
          >
            Back to Top
            <ArrowUp
              size={14}
              className="group-hover:-translate-y-1 transition-transform text-[#00ff88]"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
