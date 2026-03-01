"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Download,
  Github,
  Linkedin,
  Twitter,
  ExternalLink,
  Code2,
  Cpu,
  Sparkles
} from "lucide-react";

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Background text moves faster for parallax depth
  const textX = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-white dark:bg-[#030303] transition-colors duration-500 pt-20"
    >
      {/* LAYER 1: Background Parallax Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <motion.h2
          style={{ x: textX }}
          className="text-[20vw] font-black uppercase tracking-tighter text-stroke whitespace-nowrap opacity-70"
        >
          Aashish
        </motion.h2>
      </div>

      {/* LAYER 2: Main Content Grid */}
      <div className="relative z-10 max-w-7xl w-full px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* LEFT COLUMN: Info & CTA (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col items-start order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#009e60] dark:text-[#00ff88]">
              Available for Hire
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-6xl md:text-8xl font-black dark:text-white text-zinc-900 leading-[0.9] tracking-tighter"
          >
            CREATING
            <span className="animate-pathak-sync bg-clip-text text-transparent italic">
              DIGITAL
            </span>{" "}
            EXPERIENCE.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-lg text-zinc-500 dark:text-zinc-400 max-w-md leading-relaxed"
          >
            Computer Science student focusing on the intersection of{" "}
            <span className="dark:text-white text-black font-medium underline decoration-[#00ff88]">
              Machine Learning
            </span>{" "}
            and{" "}
            <span className="dark:text-white text-black font-medium underline decoration-[#00e0ff]">
              Modern Web Tech
            </span>
            .
          </motion.p>

          <div className="flex flex-wrap gap-4 mt-10">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-8 py-4 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-sm flex items-center gap-2 shadow-2xl"
            >
              Start a Project <ExternalLink size={16} />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/resume.pdf"
              className="px-8 py-4 rounded-full border border-zinc-200 dark:border-zinc-800 dark:text-white text-zinc-900 font-bold text-sm flex items-center gap-2 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
            >
              Resume <Download size={16} />
            </motion.a>
          </div>

          {/* Vertical Social Sidebar (Hidden on mobile, visible on LG) */}
          <div className="hidden xl:flex flex-col gap-8 absolute -left-20 top-1/2 -translate-y-1/2 items-center">
            <div className="w-[1px] h-20 bg-gradient-to-t from-[#00ff88] to-transparent opacity-20" />
            <a
              href="#"
              className="dark:text-white/30 text-zinc-400 hover:text-[#00ff88] transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href="#"
              className="dark:text-white/30 text-zinc-400 hover:text-[#00ff88] transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="#"
              className="dark:text-white/30 text-zinc-400 hover:text-[#00ff88] transition-colors"
            >
              <Twitter size={20} />
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: The Layered Frame (7 Cols) */}
        <div className="lg:col-span-7 relative flex justify-center items-center order-1 lg:order-2">
          {/* THE IMAGE CARD */}
          <motion.div
            initial={{ opacity: 0, rotate: 5, scale: 0.9 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-[300px] h-[400px] md:w-[400px] md:h-[500px] bg-zinc-100 dark:bg-zinc-900 p-3 rounded-2xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-white/10"
          >
            <div className="w-full h-full rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-800">
              <img
                src="/me.jpg"
                alt="Aashish Pathak"
                className="w-full h-full object-cover  transition-all duration-700"
              />
            </div>

            {/* FLOATING INSIGHT CARDS */}
            {/* Card 1: Skill */}
            <motion.div
              className="absolute -top-10 -right-12 p-4 rounded-2xl bg-white dark:bg-[#111] border border-zinc-200 dark:border-zinc-800 shadow-xl animate-float"
              style={{ animationDelay: "1s" }}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#00ff88]/10 rounded-lg text-[#009e60] dark:text-[#00ff88]">
                  <Code2 size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-zinc-400">
                    Main Focus
                  </p>
                  <p className="text-sm font-bold dark:text-white text-zinc-900">
                    React / Next.js
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Status */}
            <motion.div
              className="absolute -bottom-6 -left-12 p-4 rounded-2xl bg-white dark:bg-[#111] border border-zinc-200 dark:border-zinc-800 shadow-xl animate-float"
              style={{ animationDelay: "0s" }}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#00e0ff]/10 rounded-lg text-[#00c2ff]">
                  <Cpu size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-zinc-400">
                    Studying
                  </p>
                  <p className="text-sm font-bold dark:text-white text-zinc-900">
                    Machine Learning
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Card 3: Experience Decorator */}
            <div className="absolute top-1/2 -right-30 w-45 h-12 bg-white dark:bg-[#111] rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center shadow-lg text-[#00ff88]">
              <div className="inline-flex gap-2">
                <Sparkles size={20} />
                <p className="text-sm font-bold dark:text-white text-zinc-900">
                  1+ Year Experience
                </p>
                <br />
                <p className="text-sm font-bold dark:text-white text-zinc-900"></p>
              </div>
            </div>
          </motion.div>

          {/* Abstract Geometric Accents */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00ff88]/20 rounded-full blur-[100px] -z-10" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00e0ff]/20 rounded-full blur-[100px] -z-10" />
        </div>
      </div>

      {/* BOTTOM DECORATOR: Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#00ff88] to-transparent" />
        <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">
          Scroll Down
        </span>
      </motion.div>
    </section>
  );
}
