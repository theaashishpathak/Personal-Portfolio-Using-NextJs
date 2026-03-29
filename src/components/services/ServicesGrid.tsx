"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Smartphone,
  BarChart3,
  Globe,
  CheckCircle2,
  ArrowRight,
  Clock,
  Shield,
  Sparkles,
  Zap,
  ChevronRight
} from "lucide-react";

const SERVICES = [
  {
    id: 1,
    title: "Web Systems",
    subtitle: "Enterprise-Grade Development",
    desc: "Architecting high-performance React ecosystems that convert visitors into lifelong customers. Focused on speed, SEO, and scalability.",
    icon: <Code2 size={24} />,
    features: [
      "Next.js 15 Architecture",
      "Payload CMS / Sanity",
      "Advanced GSAP Motion"
    ],
    pricing: { starter: "499", pro: "999" },
    timeline: "14-21 Days",
    color: "#00ff88",
    gradient: "from-emerald-500/20 to-transparent"
  },
  {
    id: 2,
    title: "Mobile Apps",
    subtitle: "Native Cross-Platform",
    desc: "Single codebase, uncompromising performance. We build iOS and Android applications using Flutter and React Native for rapid deployment.",
    icon: <Smartphone size={24} />,
    features: [
      "Biometric Auth",
      "Offline Synchronization",
      "Push Notification Logic"
    ],
    pricing: { starter: "799", pro: "1499" },
    timeline: "30-45 Days",
    color: "#00e0ff",
    gradient: "from-blue-500/20 to-transparent",
    popular: true
  },
  {
    id: 3,
    title: "Data Analytics",
    subtitle: "Intelligence & Insights",
    desc: "Transforming messy data into strategic assets. Custom Power BI and SQL solutions that reveal growth opportunities in real-time.",
    icon: <BarChart3 size={24} />,
    features: [
      "Predictive Modeling",
      "Automated ETL Pipelines",
      "Executive Dashboards"
    ],
    pricing: { starter: "299", pro: "599" },
    timeline: "7-14 Days",
    color: "#7000ff",
    gradient: "from-purple-500/20 to-transparent"
  },
  {
    id: 4,
    title: "Custom CMS",
    subtitle: "Headless Content Management",
    desc: "Decoupled architecture for total creative freedom. Manage your content globally from a single, secure, and lightning-fast interface.",
    icon: <Globe size={24} />,
    features: [
      "Headless WordPress",
      "WooCommerce Engine",
      "Security Hardening"
    ],
    pricing: { starter: "199", pro: "499" },
    timeline: "10-14 Days",
    color: "#ffb800",
    gradient: "from-amber-500/20 to-transparent"
  }
];

export default function ServicesGrid() {
  return (
    <section className="py-32 px-6 bg-[#030303] relative overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-[#00ff88]/5 to-transparent blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Premium Header */}
        <div className="relative z-10 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8">
              <Sparkles size={12} className="text-[#00ff88]" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-400">
                Our Expertise
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-8">
              Premium{" "}
              <span className="text-zinc-500 italic font-light">Digital</span>{" "}
              Services
            </h2>
            <p className="text-zinc-500 max-w-2xl text-lg leading-relaxed">
              We don't just build features; we engineer business outcomes
              through meticulous design and cutting-edge technical stacks.
            </p>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: any; index: number }) {
  const [activeTier, setActiveTier] = useState<"starter" | "pro">("pro");

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative"
    >
      {/* Background Glow */}
      <div
        className={`absolute -inset-1 bg-gradient-to-br ${service.gradient} rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
      />

      <div className="relative bg-zinc-900/40 backdrop-blur-3xl border border-white/10 rounded-[2rem] overflow-hidden flex flex-col h-full">
        {/* Top Section */}
        <div className="p-10 flex-1">
          <div className="flex justify-between items-start mb-12">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10 bg-white/5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
              style={{ color: service.color }}
            >
              {service.icon}
            </div>
            {service.popular && (
              <span className="px-3 py-1 rounded-full bg-[#00ff88] text-black text-[9px] font-black uppercase tracking-widest shadow-[0_0_20px_rgba(0,255,136,0.3)]">
                Most Popular
              </span>
            )}
          </div>

          <div className="space-y-4 mb-10">
            <h3 className="text-3xl font-bold text-white tracking-tight leading-none">
              {service.title}
            </h3>
            <p className="text-[#00ff88] font-mono text-[10px] uppercase tracking-[0.2em] font-bold">
              {service.subtitle}
            </p>
            <p className="text-zinc-400 leading-relaxed text-sm max-w-sm">
              {service.desc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.features.map((f: string, i: number) => (
              <div key={i} className="flex items-center gap-3 group/item">
                <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center transition-colors group-hover/item:bg-[#00ff88]/20">
                  <CheckCircle2
                    size={10}
                    className="text-zinc-600 group-hover/item:text-[#00ff88]"
                  />
                </div>
                <span className="text-xs text-zinc-500 group-hover/item:text-zinc-300 transition-colors font-medium">
                  {f}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Pricing / CTA Section */}
        <div className="p-2 border-t border-white/5 bg-white/[0.02]">
          <div className="bg-zinc-950/50 rounded-[1.5rem] p-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-4">
              {/* Tier Switcher */}
              <div className="flex bg-black/40 p-1 rounded-xl w-fit border border-white/5">
                <button
                  onClick={() => setActiveTier("starter")}
                  className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                    activeTier === "starter"
                      ? "bg-zinc-800 text-white shadow-xl"
                      : "text-zinc-600 hover:text-zinc-400"
                  }`}
                >
                  Starter
                </button>
                <button
                  onClick={() => setActiveTier("pro")}
                  className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                    activeTier === "pro"
                      ? "bg-zinc-800 text-white shadow-xl"
                      : "text-zinc-600 hover:text-zinc-400"
                  }`}
                >
                  Professional
                </button>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-zinc-500 text-sm">$</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeTier}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-4xl font-bold text-white tracking-tighter"
                  >
                    {service.pricing[activeTier]}
                  </motion.span>
                </AnimatePresence>
                <span className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest">
                  Base Price
                </span>
              </div>
            </div>

            <div className="flex flex-col items-end gap-4">
              <div className="flex items-center gap-6 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                <div className="flex items-center gap-2">
                  <Clock size={12} className="text-zinc-700" />
                  <span>{service.timeline}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield size={12} className="text-zinc-700" />
                  <span>Post-Support</span>
                </div>
              </div>

              <button className="w-full md:w-auto px-8 py-4 rounded-xl bg-white text-black text-xs font-black uppercase tracking-widest hover:bg-[#00ff88] transition-all flex items-center justify-center gap-3 group/btn shadow-[0_10px_30px_rgba(255,255,255,0.05)]">
                Start Project
                <ChevronRight
                  size={14}
                  className="group-hover/btn:translate-x-1 transition-transform"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
