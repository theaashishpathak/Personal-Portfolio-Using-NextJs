"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Download,
  GithubIcon,
  Linkedin,
  X,
  ExternalLink,
  Code2,
  Cpu
} from "lucide-react";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // const scrollToNextSection = () => {
  //   const nextSection = document.getElementById("experience");
  //   if (nextSection) {
  //     nextSection.scrollIntoView({
  //       behavior: "smooth",
  //       block: "start"
  //     });
  //   }
  // };

  // Background text moves faster for parallax depth
  const textX = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen  w-full bg-white dark:bg-[#030303] transition-colors duration-500"
    >
      {/* Add wrapper div with margin-top to push content below header */}
      <div className="flex items-center justify-center min-h-screen pt-20 md:pt-0">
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
          {/* LEFT COLUMN: Info & CTA (6 Cols) */}
          <div className="lg:col-span-6 flex flex-col items-start order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
              <span className="text-xs  animated-gradient-text font-bold uppercase tracking-widest text-[#009e60] dark:text-[#00ff88]">
                Available for Freelance
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-6xl lg:text-7xl font-black font-syne dark:text-white text-zinc-900 leading-[1] tracking-tighter"
            >
              From Concept to launch{" "}
              <span className="animated-gradient-text bg-clip-text text-transparent ">
                Seamlessly
              </span>
            </motion.h1>

            <p className="border-l-4 mt-8 text-lg text-zinc-500 dark:text-zinc-400 max-w-md leading-relaxed border-[#00ff88] pl-4 italic">
              Software Developer focused on WordPress and modern web
              technologies, delivering fast, scalable, and production-ready
              websites.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/contact-us"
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
            <div className="hidden xl:flex flex-col gap-8 absolute -left-20 top-1/2  items-center">
              {/* <div className="w-[1px]  bg-gradient-to-t from-[#00ff88] to-transparent opacity-20" /> */}
              <a
                href="https://github.com/AashishPathak1"
                aria-label="GitHub — opens in new tab"
                className="dark:text-white/30 text-zinc-400 hover:text-[#00ff88] transition-colors"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href="https://linkedin.com/in/aashish-pathak"
                aria-label="LinkedIn — opens in new tab"
                className="dark:text-white/30 text-zinc-400 hover:text-[#00ff88] transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: The Layered Frame (6 Cols) */}
          <div className="lg:col-span-6 relative flex justify-center items-center order-1 lg:order-2 overflow-visible">
            {/* THE IMAGE CARD */}
            <motion.div
              initial={{ opacity: 0, rotate: 5, scale: 0.9 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative w-[300px] h-[400px] md:w-[400px] md:h-[500px] bg-zinc-100 dark:bg-zinc-900 p-3 rounded-2xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-white/10 overflow-visible"
            >
              <div className="w-full h-full rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-800">
                <img
                  src="/vector image.jpg"
                  alt="Aashish Pathak"
                  className="w-full h-full object-cover transition-all duration-700"
                />
              </div>

              {/* FLOATING INSIGHT CARDS */}
              {/* Card 1: Skill */}
              <motion.div
                className="absolute -top-8 -right-10 p-4 rounded-2xl bg-white dark:bg-[#111] border border-zinc-200 dark:border-zinc-800 shadow-xl animate-float z-[60]"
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
                      WordPress / MERN
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Status */}
              <motion.div
                className="absolute -bottom-6 -left-10 p-4 rounded-2xl bg-white dark:bg-[#111] border border-zinc-200 dark:border-zinc-800 shadow-xl animate-float z-[60]"
                style={{ animationDelay: "0s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#00e0ff]/10 rounded-lg text-[#00c2ff]">
                    <Cpu size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-zinc-400">
                      Exploring
                    </p>
                    <p className="text-sm font-bold dark:text-white text-zinc-900">
                      Next / Node.js
                    </p>
                  </div>
                </div>
              </motion.div>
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
          className="absolute bottom-25 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-zinc-500">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-zinc-400 rounded-full flex justify-center">
              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-1 h-2 bg-[#00ff88] rounded-full mt-2"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
