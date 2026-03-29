// app/services/ProcessSection.tsx - Simplified Version
"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Palette,
  Code,
  Rocket,
  CheckCircle,
  ArrowRight,
  MessageSquare,
  FileCheck,
  GitBranch,
  Clock
} from "lucide-react";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Strategy",
    icon: Search,
    shortDesc: "Understanding your vision",
    description:
      "We start with a deep-dive conversation to understand your goals, target audience, and technical requirements.",
    deliverables: [
      "Requirements documentation",
      "Technical specifications",
      "Project timeline",
      "Milestone planning"
    ],
    duration: "2-3 days",
    color: "#00ff88"
  },
  {
    step: "02",
    title: "Design & Prototype",
    icon: Palette,
    shortDesc: "Visualizing the solution",
    description:
      "Creating wireframes and interactive prototypes that bring your vision to life.",
    deliverables: [
      "Wireframes & mockups",
      "Interactive prototype",
      "Design system",
      "User flow diagrams"
    ],
    duration: "3-5 days",
    color: "#00e0ff"
  },
  {
    step: "03",
    title: "Development & Testing",
    icon: Code,
    shortDesc: "Building with precision",
    description:
      "Agile development with regular updates. Each feature is thoroughly tested.",
    deliverables: [
      "Functional product",
      "Code documentation",
      "QA test reports",
      "Performance optimization"
    ],
    duration: "2-6 weeks",
    color: "#7000ff"
  },
  {
    step: "04",
    title: "Launch & Support",
    icon: Rocket,
    shortDesc: "Going live with confidence",
    description: "Smooth deployment with monitoring and post-launch support.",
    deliverables: [
      "Production deployment",
      "Analytics setup",
      "Knowledge transfer",
      "30-day free support"
    ],
    duration: "1-2 days",
    color: "#ffb800"
  }
];

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 mb-4">
            <GitBranch size={16} className="text-[#00ff88]" />
            <span className="text-sm font-mono text-[#00ff88]">How I Work</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
            My Process
          </h2>
        </motion.div>

        {/* Vertical Timeline - Simple Stack */}
        <div className="space-y-8">
          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-4"
            >
              {/* Step Number */}
              <div className="shrink-0">
                <div
                  className="w-12 h-12 rounded-full border-2 flex items-center justify-center bg-white dark:bg-[#09090b]"
                  style={{ borderColor: step.color }}
                >
                  <span
                    className="text-sm font-bold"
                    style={{ color: step.color }}
                  >
                    {step.step}
                  </span>
                </div>
                {index < PROCESS_STEPS.length - 1 && (
                  <div className="w-px h-full bg-gradient-to-b from-[#00ff88] to-transparent mx-auto my-2" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-8">
                <div className="p-5 rounded-xl bg-white dark:bg-[#09090b] border border-zinc-200 dark:border-white/10">
                  <div className="flex items-center gap-2 mb-3">
                    <step.icon size={18} style={{ color: step.color }} />
                    <h3 className="font-bold">{step.title}</h3>
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                    {step.description}
                  </p>
                  <div className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-[#00ff88]/10 text-[#00ff88] text-xs mb-3">
                    <Clock size={10} />
                    {step.duration}
                  </div>

                  <button
                    onClick={() =>
                      setActiveStep(activeStep === index ? null : index)
                    }
                    className="text-xs text-[#00ff88] flex items-center gap-1"
                  >
                    {activeStep === index ? "Show less" : "View deliverables"}
                    <ArrowRight
                      size={10}
                      className={activeStep === index ? "rotate-90" : ""}
                    />
                  </button>

                  <AnimatePresence>
                    {activeStep === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 pt-3 border-t border-zinc-200 dark:border-white/10"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {step.deliverables.map((item, i) => (
                            <div
                              key={i}
                              className="flex items-center gap-2 text-xs"
                            >
                              <CheckCircle
                                size={10}
                                className="text-[#00ff88]"
                              />
                              {item}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-8 p-4 rounded-xl bg-[#00ff88]/10 border border-[#00ff88]/20 text-center"
        >
          <p className="text-sm">
            ✓ 100% satisfaction guarantee • Free consultation • 24hr response
          </p>
        </motion.div>
      </div>
    </section>
  );
}
