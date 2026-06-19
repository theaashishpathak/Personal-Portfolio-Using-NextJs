"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Palette,
  Code,
  Rocket,
  CheckCircle2,
  ArrowRight,
  GitBranch,
  Clock,
  ChevronDown,
  Activity,
  Terminal
} from "lucide-react";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Strategy",
    icon: Search,
    shortDesc: "Architecting the vision.",
    description:
      "Deep-dive analysis to align your business goals with technical feasibility and market demands.",
    deliverables: ["Tech Specs", "User Personas", "Project Map"],
    duration: "2-3 Days",
    color: "#00ff88",
    bg: "rgba(0, 255, 136, 0.05)"
  },
  {
    step: "02",
    title: "Design & Prototype",
    icon: Palette,
    shortDesc: "Visualizing the system.",
    description:
      "High-fidelity prototypes and design systems built for seamless user experiences.",
    deliverables: ["UI/UX Design", "Interactive Prototypes", "Design System"],
    duration: "3-5 Days",
    color: "#00e0ff",
    bg: "rgba(0, 224, 255, 0.05)"
  },
  {
    step: "03",
    title: "Development & QA",
    icon: Code,
    shortDesc: "Engineering excellence.",
    description:
      "Clean, scalable code execution with rigorous automated testing and performance tuning.",
    deliverables: ["Clean Codebase", "API Docs", "QA Reports"],
    duration: "2-6 Weeks",
    color: "#7000ff",
    bg: "rgba(112, 0, 255, 0.05)"
  },
  {
    step: "04",
    title: "Launch & Support",
    icon: Rocket,
    shortDesc: "Deployment & Growth.",
    description:
      "Zero-downtime deployment followed by proactive monitoring and continuous optimization.",
    deliverables: ["Cloud Setup", "Analytics", "Post-Launch SLA"],
    duration: "1-2 Days",
    color: "#ffb800",
    bg: "rgba(255, 184, 0, 0.05)"
  }
];

export default function ProcessSection() {
  const [expandedStep, setExpandedStep] = useState<number | null>(0);

  return (
    <section className="py-32 px-6 bg-white dark:bg-[#030303] relative overflow-hidden">
      {/* Background Noise & Blur */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 mb-4 bg-[#00ff88]/5 border border-[#00ff88]/10 w-fit px-4 py-1.5 rounded-full mx-auto"
          >
            <Terminal size={14} className="text-[#00ff88]" />
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
              System.Execution
            </span>
          </motion.div>
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter dark:text-white text-zinc-900 leading-none">
            WorkFlow 
          </h2>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical Line Decoration */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-zinc-200 via-zinc-800 to-transparent dark:from-white/10 dark:via-white/5 dark:to-transparent" />

          <div className="space-y-12">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Step Number Indicator */}
                <div className="relative z-20 flex-shrink-0">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white dark:bg-zinc-900 border-2 transition-all duration-500 shadow-xl"
                    style={{
                      borderColor:
                        expandedStep === index ? step.color : "transparent",
                      boxShadow:
                        expandedStep === index
                          ? `0 0 20px ${step.color}30`
                          : "none"
                    }}
                  >
                    <step.icon size={20} style={{ color: step.color }} />
                  </div>
                  <span className="absolute -top-4 -right-4 text-[10px] font-mono font-bold text-zinc-400">
                    {step.step}
                  </span>
                </div>

                {/* Content Card */}
                <div
                  className={`flex-1 w-full group cursor-pointer`}
                  onClick={() =>
                    setExpandedStep(expandedStep === index ? null : index)
                  }
                >
                  <div className="relative p-6 md:p-8 rounded-[2rem] bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/5 backdrop-blur-xl transition-all duration-500 hover:border-white/20">
                    {/* Background Watermark Number */}
                    <span className="absolute right-8 top-4 text-8xl font-black opacity-[0.03] dark:opacity-[0.05] pointer-events-none select-none">
                      {step.step}
                    </span>

                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
                            {step.title}
                          </h3>
                          <p className="text-[#00ff88] text-[10px] font-mono uppercase tracking-widest mt-1">
                            {step.shortDesc}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 text-zinc-400">
                          <Clock size={14} />
                          <span className="text-xs font-bold uppercase">
                            {step.duration}
                          </span>
                        </div>
                      </div>

                      <AnimatePresence>
                        {expandedStep === index && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-6">
                              {step.description}
                            </p>

                            <div className="flex flex-wrap gap-2">
                              {step.deliverables.map((item, i) => (
                                <div
                                  key={i}
                                  className="flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-200 dark:bg-white/5 border border-zinc-300 dark:border-white/10 text-[10px] font-bold text-zinc-600 dark:text-zinc-300"
                                >
                                  <CheckCircle2
                                    size={10}
                                    style={{ color: step.color }}
                                  />
                                  {item}
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="flex items-center justify-between mt-2 pt-4 border-t border-zinc-200 dark:border-white/5">
                        <span className="text-[9px] font-mono uppercase text-zinc-400">
                          {expandedStep === index
                            ? "Click to collapse"
                            : "Click for details"}
                        </span>
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-500 ${expandedStep === index ? "rotate-180" : ""}`}
                          style={{ color: step.color }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Global CTA Status */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-24 py-6 px-8 rounded-3xl bg-zinc-900 dark:bg-white flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative group"
        >
          <div className="absolute inset-0 bg-[#00ff88] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 pointer-events-none" />

          <div className="relative z-10 flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
            <p className="text-xs font-black uppercase tracking-widest text-white dark:text-black">
              Ready to initialize your project?
            </p>
          </div>

          <button className="relative z-10 flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 dark:bg-black/10 text-white dark:text-black font-bold text-xs uppercase tracking-[0.2em] hover:scale-105 transition-transform">
            Get Started <ArrowRight size={14} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
