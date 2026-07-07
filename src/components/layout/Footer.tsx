"use client";
import React, { useEffect, useState } from "react";
import { Github, Linkedin, Twitter, ArrowUp, Zap, Mail, X } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const SOCIALS = [
  {
    icon: <Github size={19} />,
    label: "GitHub",
    href: "https://github.com/AashishPathak1"
  },
  {
    icon: <Linkedin size={19} />,
    label: "LinkedIn",
    href: "https://linkedin.com/in/aashish-pathak"
  },
  {
    icon: <X size={19} />,
    label: "X",
    href: "https://x.com/"
  },
  {
    icon: <Mail size={19} />,
    label: "Email",
    href: "mailto:mr.aashishpathak.official@gmail.com"
  }
];

function useISTClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(new Date());
      setTime(formatted);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return time;
}

export default function Footer() {
  const istTime = useISTClock();
  const year = new Date().getFullYear();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative pt-20 pb-10 bg-zinc-50 dark:bg-[#030303] transition-colors border-t border-zinc-200 dark:border-white/5 overflow-hidden">
      {/* Ambient glow to match site language */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[40rem] h-[20rem] bg-emerald-500/[0.06] dark:bg-[#00ff88]/[0.06] blur-[100px] rounded-full pointer-events-none" />

      {/* Background wordmark */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[28%] text-[18vw] leading-none font-black dark:text-white/[0.025] text-black/[0.025] select-none pointer-events-none whitespace-nowrap tracking-tighter">
        AASHISH
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* TOP ROW */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 dark:bg-[#00ff88] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-[#00ff88]" />
              </span>
              <span className="font-mono text-[10px] font-black uppercase tracking-[0.3em] text-emerald-600 dark:text-[#00ff88]">
                Available for work
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black dark:text-white text-zinc-900 tracking-tighter ">
              Aashish{" "}
              <span className="bg-gradient-to-r from-emerald-500 via-emerald-400 to-cyan-400 dark:from-[#00ff88] dark:via-emerald-300 dark:to-cyan-300 bg-clip-text text-transparent">
                Pathak
              </span>
            </h2>
           
          </div>

          <div className="flex flex-wrap gap-3">
            {SOCIALS.map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                title={social.label}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.94 }}
                className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 hover:border-emerald-500 dark:hover:border-[#00ff88] hover:shadow-[0_0_20px_-4px_rgba(0,255,136,0.35)] transition-all text-zinc-400 hover:text-emerald-600 dark:hover:text-[#00ff88]"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* TERMINAL STATUS LINE */}
        <div className="rounded-2xl border border-zinc-200 dark:border-white/5 bg-white/60 dark:bg-zinc-900/40 backdrop-blur-sm mb-10 overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-3 border-b border-zinc-200 dark:border-white/5">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
            </div>
            <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-600 ml-2 tracking-wider">
              status.sh
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-6 py-6">
            {[
              { label: "Status", value: "Online", live: true },
              { label: "Region", value: "Noida, IN" },
              { label: "Local Time", value: istTime || "—", mono: true },
              { label: "Stack", value: "Next.js / React Js / WordPress" }
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-600 mb-1.5">
                  {stat.label}
                </p>
                <p
                  className={`text-sm font-bold dark:text-white text-zinc-900 flex items-center gap-2 ${stat.mono ? "font-mono tabular-nums" : ""
                    }`}
                >
                  {stat.live && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-[#00ff88]" />
                  )}
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM ROW */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-2">
          <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-600 font-mono text-[10px] uppercase tracking-widest order-3 md:order-2">
            <Zap size={13} className="text-emerald-600 dark:text-[#00ff88]" />
            Built with
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-red-500 inline-block"
            >
              ❤
            </motion.span>
            by
            <Github size={13} className="text-zinc-400 dark:text-zinc-500" />
            <span className="text-zinc-700 dark:text-zinc-300 font-bold">theaashishpathak</span>
          </div>


          <p className="text-zinc-500 dark:text-zinc-600 font-mono text-[10px] uppercase tracking-widest order-3 md:order-2">
            © {year} Aashish Pathak. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-3 px-5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-[10px] font-black uppercase tracking-widest dark:text-white text-zinc-900 hover:border-emerald-500 dark:hover:border-[#00ff88] transition-all shadow-sm order-1 md:order-3"
          >
            Back to Top
            <ArrowUp
              size={14}
              className="group-hover:-translate-y-1 transition-transform text-emerald-600 dark:text-[#00ff88]"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
