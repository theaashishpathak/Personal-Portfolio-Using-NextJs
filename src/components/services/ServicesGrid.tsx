"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  BarChart3,
  Globe,
  ArrowUpRight,
  Sparkles,
  Clock,
  Shield,
  Cpu,
  Terminal
} from "lucide-react";

interface Service {
  id: number;
  title: string;
  subtitle: string;
  desc: string;
  icon: React.ReactNode;
  tags: string[];
  timeline: string;
  color: string;
  popular?: boolean;
}

const SERVICES: Service[] = [
  {
    id: 1,
    title: "Web Systems",
    subtitle: "Enterprise-Grade Architecture",
    desc: "High-performance React ecosystems engineered for speed, SEO, and global scalability.",
    icon: <Code2 size={22} />,
    tags: ["Next.js 15", "Payload CMS", "GSAP"],
    timeline: "14-21 Days",
    color: "#00ff88"
  },
  {
    id: 2,
    title: "Mobile Apps",
    subtitle: "Native Cross-Platform",
    desc: "Single codebase, uncompromising performance. iOS and Android via Flutter & React Native.",
    icon: <Smartphone size={22} />,
    tags: ["Flutter", "Firebase", "Native UX"],
    timeline: "30-45 Days",
    color: "#00e0ff",
    popular: true
  },
  {
    id: 3,
    title: "Data Analytics",
    subtitle: "Intelligence & Insights",
    desc: "Transforming complex data into strategic assets with custom Power BI & AI solutions.",
    icon: <BarChart3 size={22} />,
    tags: ["Predictive", "ETL", "BI"],
    timeline: "7-14 Days",
    color: "#7000ff"
  },
  {
    id: 4,
    title: "Custom CMS",
    subtitle: "Headless Management",
    desc: "Decoupled architecture for creative freedom. Secure, fast, and globally distributed.",
    icon: <Globe size={22} />,
    tags: ["Headless", "WooCommerce", "Hardened"],
    timeline: "10-14 Days",
    color: "#ffb800"
  }
];

export default function PremiumServicesGrid() {
  return (
    <section className="py-24 px-6 bg-white dark:bg-[#030303] transition-colors relative overflow-hidden">
      {/* Cinematic Grain Overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-6">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 mb-4 bg-[#00ff88]/5 border border-[#00ff88]/10 w-fit px-4 py-1.5 rounded-full"
            >
              <Terminal size={14} className="text-[#00ff88]" />
              <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
                Impactful.Development
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black tracking-tighter dark:text-white text-zinc-900 leading-none"
            >
              Execptional{" "}
              <span className="animated-gradient-text bg-clip-text text-transparent  ">
                Craft
              </span>
            </motion.h2>
          </div>
          <div className="hidden lg:block text-right">
            <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest max-w-[200px]">
              I deliver technical precision.
            </p>
          </div>
        </div>

        {/* Compact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative"
    >
      {/* Border Glow Effect */}
      <div
        className="absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${service.color}15, transparent)`
        }}
      />

      <div className="relative h-full bg-zinc-50/50 dark:bg-[#080808] border border-zinc-200 dark:border-white/[0.05] rounded-[2rem] overflow-hidden transition-all duration-500 group-hover:border-white/20 group-hover:translate-y-[-4px]">
        <div className="p-8">
          {/* Top Row */}
          <div className="flex justify-between items-start mb-8">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-white/5 shadow-sm group-hover:scale-110 transition-transform duration-500"
              style={{ color: service.color }}
            >
              {service.icon}
            </div>

            <div className="flex flex-col items-end gap-2">
              {service.popular && (
                <span className="px-2.5 py-1 rounded-full bg-[#00ff88]/10 text-[#00ff88] text-[9px] font-bold uppercase tracking-widest border border-[#00ff88]/20">
                  Core Service
                </span>
              )}
              <div className="flex gap-1.5">
                {service.tags.map((tag: string, i: number) => (
                  <span
                    key={i}
                    className="text-[9px] font-mono text-zinc-400 dark:text-zinc-500 bg-zinc-200/50 dark:bg-white/5 px-2 py-0.5 rounded-md border border-zinc-300 dark:border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Content Row */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2 tracking-tight">
              {service.title}
            </h3>
            <p className="text-[#00ff88] text-[9px] font-mono font-bold uppercase tracking-[0.2em] mb-3">
              {service.subtitle}
            </p>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed max-w-[90%]">
              {service.desc}
            </p>
          </div>

          {/* Footer Row (Slim) */}
          <div className="pt-6 border-t border-zinc-200 dark:border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Clock size={12} className="text-zinc-400" />
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                  {service.timeline}
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <Shield size={12} className="text-zinc-400" />
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                  SLA Guaranteed
                </span>
              </div>
            </div>

            <motion.button
              whileHover={{ x: 5 }}
              className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-zinc-900 dark:text-white"
            >
              Consult
              <ArrowUpRight size={16} style={{ color: service.color }} />
            </motion.button>
          </div>
        </div>

        {/* Subtle Bottom Loading Bar Decoration */}
        <div className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-zinc-400/20 to-transparent w-full opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </motion.div>
  );
}
