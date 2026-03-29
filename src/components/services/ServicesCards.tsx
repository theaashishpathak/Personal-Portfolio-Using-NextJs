"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  BarChart3,
  Globe,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Terminal,
  Zap
} from "lucide-react";

const SERVICES = [
  {
    title: "Premium Web Development",
    desc: "High-performance, SEO-optimized web applications built with the modern stack for maximum speed and conversion.",
    icon: <Code2 className="text-[#00ff88]" size={28} />,
    features: [
      "React / Next.js Architecture",
      "Tailwind Design Systems",
      "API Integration",
      "Performance Tuning"
    ],
    startingAt: "$499",
    color: "from-[#00ff88]/20"
  },
  {
    title: "Cross-Platform Mobile",
    desc: "Beautiful, native-performance iOS and Android applications developed from a single codebase for faster delivery.",
    icon: <Smartphone className="text-[#00e0ff]" size={28} />,
    features: [
      "Flutter / Dart Development",
      "Firebase Integration",
      "App Store Deployment",
      "Custom UI/UX"
    ],
    startingAt: "$799",
    color: "from-[#00e0ff]/20"
  },
  {
    title: "Data Intelligence & BI",
    desc: "Transforming raw data into actionable insights with professional dashboards that drive business decisions.",
    icon: <BarChart3 className="text-[#7000ff]" size={28} />,
    features: [
      "Power BI Dashboards",
      "DAX & Data Modeling",
      "Predictive Analytics",
      "Custom Reporting"
    ],
    startingAt: "$299",
    color: "from-[#7000ff]/20"
  },
  {
    title: "CMS & E-commerce",
    desc: "Fully manageable, scalable WordPress or Wix solutions tailored for businesses that need to move fast.",
    icon: <Globe className="text-[#ffb800]" size={28} />,
    features: [
      "Custom WP Themes",
      "WooCommerce Setup",
      "Speed Optimization",
      "Security Hardening"
    ],
    startingAt: "$199",
    color: "from-[#ffb800]/20"
  }
];

export default function ServicesCards() {
  return (
    <section
      id="services"
      className="relative py-32 bg-white dark:bg-[#030303] overflow-hidden transition-colors"
    >
      {/* --- LAYER 1: THE BACKGROUND SCANNER --- */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:40px_40px] opacity-40" />
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#00ff88]/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#00e0ff]/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* SECTION HEADER */}
        <div className="flex flex-col items-center text-center mb-24">
          {/* <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 text-[#009e60] dark:text-[#00ff88] text-[10px] font-black uppercase tracking-[0.4em] mb-6"
          >
            <Terminal size={14} />
            Service.Catalog_2025
          </motion.div> */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 mb-4 bg-[#00ff88]/5 border border-[#00ff88]/10 w-fit px-4 py-1.5 rounded-full"
          >
            <Terminal size={14} className="text-[#00ff88]" />
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
              System.Professional_History
            </span>
          </motion.div>
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter dark:text-white text-zinc-900 leading-none">
            Elite{" "}
            <span className="animated-gradient-text bg-clip-text text-transparent italic">
              Solutions
            </span>
          </h2>
          <p className="mt-8 text-zinc-500 dark:text-zinc-400 max-w-2xl text-lg font-medium">
            Helping brands and startups scale through technical excellence,
            data-driven strategies, and precision engineering.
          </p>
        </div>

        {/* SERVICES BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              {/* The Card */}
              <div className="relative h-full p-8 md:p-12 rounded-[3rem] bg-zinc-50 dark:bg-[#09090b] border border-zinc-200 dark:border-white/5 overflow-hidden transition-all duration-500 hover:border-[#00ff88]/30 hover:shadow-2xl hover:shadow-[#00ff88]/5">
                {/* Background Glow */}
                <div
                  className={`absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br ${service.color} to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
                />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Icon & Pricing Header */}
                  <div className="flex items-start justify-between mb-10">
                    <div className="p-5 rounded-[2rem] bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-white/10 shadow-inner group-hover:scale-110 transition-transform duration-500">
                      {service.icon}
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">
                        Starting At
                      </p>
                      <p className="text-3xl font-black dark:text-white text-zinc-900">
                        {service.startingAt}
                      </p>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-3xl font-black dark:text-white text-zinc-900 mb-4 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium leading-relaxed mb-8 flex-grow">
                    {service.desc}
                  </p>

                  {/* Feature Checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {service.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2
                          size={16}
                          className="text-[#00ff88] shrink-0"
                        />
                        <span className="text-xs font-bold dark:text-zinc-300 text-zinc-600 whitespace-nowrap">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button className="flex items-center justify-between w-full px-8 py-4 rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-black font-black text-xs uppercase tracking-[0.2em] group-hover:bg-[#00ff88] group-hover:text-black transition-all duration-300">
                    Get Started
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-6 right-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Zap
                    size={100}
                    strokeWidth={0.5}
                    className="text-white/[0.03] dark:text-white/[0.02]"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* BOTTOM PROCESS STRIP */}
        <div className="mt-20 p-8 rounded-[2.5rem] bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/5 flex flex-wrap justify-center gap-12 items-center">
          {[
            { label: "Discovery", step: "01" },
            { label: "Design", step: "02" },
            { label: "Development", step: "03" },
            { label: "Deployment", step: "04" }
          ].map((p, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="font-mono text-[10px] text-[#00ff88] font-bold">
                {p.step}
              </span>
              <span className="text-xs font-black uppercase tracking-widest dark:text-white text-zinc-900">
                {p.label}
              </span>
              {i !== 3 && (
                <div className="hidden md:block w-8 h-px bg-zinc-300 dark:bg-zinc-800" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
