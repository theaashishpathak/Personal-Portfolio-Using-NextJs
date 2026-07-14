// app/ServicesSection.tsx
"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Smartphone,
  BarChart3,
  Globe,
  ArrowRight,
  Sparkles,
  Zap,
  Shield,
  Terminal,
  CodeSquare
} from "lucide-react";

const SERVICES = [
  {
    icon: Code2,
    title: "Custome Web Development",
    description:
      "High-performance web applications built with cutting-edge technology",
    gradient: "from-[#00ff88]/20 to-transparent",
    color: "#00ff88",
    iconBg: "#00ff88"
  },
  {
    icon: Globe,
    title: "CMS & E-Commerce Solutions",
    description: "Custom WordPress development that scales with your business",

    gradient: "from-[#00e0ff]/20 to-transparent",
    color: "#00e0ff",
    iconBg: "#00e0ff"
  },
  {
    icon: CodeSquare,
    title: "Plugin Development",
    description: "Highly customised plugin development and Customisations",
    gradient: "from-[#7000ff]/20 to-transparent",
    color: "#7000ff",
    iconBg: "#7000ff"
  }
];

export default function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative py-20 *:px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00ff88]/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 mb-4 bg-[#00ff88]/5 border border-[#00ff88]/10 w-fit px-4 py-1.5 rounded-full"
          >
            <Terminal size={14} className="text-[#00ff88]" />
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
              System.Services
            </span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter dark:text-white text-zinc-900 leading-none">
            What I{" "}
            <span className="animated-gradient-text bg-clip-text text-transparent ">
              Offer
            </span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="relative group"
            >
              {/* Animated Border */}
              {/* <motion.div
                animate={{
                  opacity: hoveredIndex === index ? 1 : 0
                }}
                className="absolute -inset-px bg-gradient-to-r from-[#00ff88] to-[#00e0ff] rounded-md blur-sm"
              /> */}

              <div className="relative p-8 rounded-2xl bg-white dark:bg-[#09090b] border border-zinc-200 dark:border-white/10 hover:border-transparent transition-all h-full">
                {/* Icon */}
                <motion.div
                  animate={{
                    rotateY: hoveredIndex === index ? 180 : 0
                  }}
                  transition={{ duration: 0.6 }}
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: `${service.color}15` }}
                >
                  <service.icon size={28} style={{ color: service.color }} />
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3 dark:text-white">
                  {service.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6">
                  {service.description}
                </p>

                {/* Features */}
                {/* <div className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-2 text-xs text-zinc-500"
                    >
                      <div className="w-1 h-1 rounded-full bg-[#00ff88]" />
                      {feature}
                    </motion.div>
                  ))}
                </div> */}

                {/* CTA */}
                <motion.a
                  href="#contact"
                  animate={{
                    x: hoveredIndex === index ? 5 : 0
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#00ff88]"
                >
                  Learn More <ArrowRight size={14} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
