// app/projects/ProjectHero.tsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { Globe, Sparkles, ArrowDown, Layout, Zap, Shield } from "lucide-react";

export default function ProjectHero() {
  return (
    <section className="relative  flex items-center justify-center px-4 pt-12 pb-12 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#00ff88]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#00e0ff]/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex max-w-[230px] items-center gap-2 px-3 py-1 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
            <span className="text-xs   text-center animated-gradient-text font-bold uppercase tracking-widest text-[#009e60] dark:text-[#00ff88]">
              Completed Projects
            </span>
          </motion.div>
          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6">
            Code
            <span className="bg-gradient-to-r from-[#009e60] via-[#00ff88] to-[#00e0ff] bg-clip-text text-transparent">
              .
            </span>{" "}
            <span className="bg-gradient-to-r from-[#009e60] via-[#00ff88] to-[#00e0ff] bg-clip-text text-transparent">
              Deploy
            </span>
            {"."} Iterate
            <span className="bg-gradient-to-r from-[#009e60] via-[#00ff88] to-[#00e0ff] bg-clip-text text-transparent">
              .
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto mb-8">
            Every project has a challenge, a process, and a breakthrough.
          </p>

        
        </motion.div>
      </div>
    </section>
  );
}
