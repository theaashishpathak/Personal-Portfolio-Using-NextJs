"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  ExternalLink,
  Zap,
  Shield,
  BarChart3,
  ArrowUpRight,
  Layout,
  Terminal
} from "lucide-react";

const WORDPRESS_PROJECTS = [
  {
    id: 1,
    name: "VAI Media",
    domain: "vai.media",
    category: "Media & Publishing",
    description:
      "High-performance media website with optimized loading speeds and custom theme development.",
    features: ["Custom Theme", "Speed Optimized", "SEO Ready"],
    metrics: { speed: "92", satisfaction: "100", traffic: "+45%" },
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    hoverColor: "#10b981"
  },
  {
    id: 2,
    name: "Wall St Funding",
    domain: "wallstfunding.com",
    category: "Financial Services",
    description:
      "Secure financial services website with investment portfolio management and client portals.",
    features: ["SSL Security", "Client Portal", "Management"],
    metrics: { speed: "88", satisfaction: "100", traffic: "+30%" },
    gradient: "from-blue-500/20 via-indigo-500/10 to-transparent",
    hoverColor: "#3b82f6"
  },
  {
    id: 3,
    name: "Media Cohesion",
    domain: "mediacohesion.com",
    category: "Marketing Agency",
    description:
      "Dynamic marketing agency website with campaign tracking and analytics integration.",
    features: ["Analytics", "Lead Gen", "CRM Sync"],
    metrics: { speed: "91", satisfaction: "95", traffic: "+60%" },
    gradient: "from-purple-500/20 via-pink-500/10 to-transparent",
    hoverColor: "#a855f7"
  },
  {
    id: 4,
    name: "Kayenn Consulting",
    domain: "kayennconsulting.com",
    category: "Business Consulting",
    description:
      "Professional consulting website with lead generation and service showcases.",
    features: ["Lead Forms", "Service Catalog", "Automation"],
    metrics: { speed: "94", satisfaction: "100", traffic: "+25%" },
    gradient: "from-orange-500/20 via-red-500/10 to-transparent",
    hoverColor: "#f97316"
  },
  {
    id: 5,
    name: "Projectity",
    domain: "projectity.com",
    category: "SaaS Platform",
    description:
      "Project management tool showcase with interactive demos and knowledge base.",
    features: ["Product Demo", "Dashboard", "API Sync"],
    metrics: { speed: "89", satisfaction: "98", traffic: "+55%" },
    gradient: "from-indigo-500/20 via-blue-500/10 to-transparent",
    hoverColor: "#6366f1"
  },
  {
    id: 6,
    name: "Intune Instruments",
    domain: "intuneinstruments.com",
    category: "Medical Equipment",
    description:
      "Medical equipment catalog with RFQ system and technical documentation.",
    features: ["Product Catalog", "RFQ System", "Dealer Portal"],
    metrics: { speed: "87", satisfaction: "100", traffic: "+35%" },
    gradient: "from-green-500/20 via-emerald-500/10 to-transparent",
    hoverColor: "#22c55e"
  }
];

export default function WordPressGrid() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="py-24 px-4 bg-[#030303] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Premium Header */}

        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 mb-4 bg-[#00ff88]/5 border border-[#00ff88]/10 w-fit px-4 py-1.5 rounded-full"
          >
            <Terminal size={14} className="text-[#00ff88] animate-pulse" />
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
              System.premium_solutions
            </span>
          </motion.div>
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter dark:text-white text-zinc-900 leading-none">
            Digital{" "}
            <span className="animated-gradient-text bg-clip-text text-transparent italic">
              Craftsmanship
            </span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WORDPRESS_PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative"
            >
              {/* Card Glow Background */}
              <div
                className="absolute -inset-2 rounded-[2rem] bg-gradient-to-b opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"
                style={{
                  background: `radial-gradient(circle at center, ${project.hoverColor}30 0%, transparent 70%)`
                }}
              />

              <div className="relative h-full flex flex-col bg-zinc-900/40 border border-white/10 backdrop-blur-md rounded-[1.5rem] overflow-hidden transition-all duration-500 group-hover:border-white/20 group-hover:bg-zinc-900/60">
                {/* Browser Mockup Header */}
                <div className="px-4 py-3 border-b border-white/5 bg-white/5 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 group-hover:bg-red-500/40 transition-colors" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/20 group-hover:bg-amber-500/40 transition-colors" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/20 group-hover:bg-emerald-500/40 transition-colors" />
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-black/20 border border-white/5">
                    <Globe size={10} className="text-zinc-500" />
                    <span className="text-[10px] text-zinc-500 font-mono tracking-tight">
                      {project.domain}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="text-zinc-600 group-hover:text-white transition-colors"
                  />
                </div>

                {/* Content Area */}
                <div className="p-8 flex-1 flex flex-col">
                  {/* Category Tag */}
                  <div className="mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-800 pb-1">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold text-white mb-3 group-hover:text-emerald-400 transition-colors duration-300">
                    {project.name}
                  </h3>

                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Feature Tags */}
                  <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                    {project.features.map((feature, i) => (
                      <span
                        key={i}
                        className="text-[10px] px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-zinc-300 font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Metrics Dashboard UI */}
                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5">
                    <MetricItem
                      icon={<Zap size={14} />}
                      value={project.metrics.speed}
                      label="Lighthouse"
                      hoverColor={project.hoverColor}
                      isHovered={hoveredId === project.id}
                    />
                    <MetricItem
                      icon={<Shield size={14} />}
                      value={project.metrics.satisfaction + "%"}
                      label="Success"
                      hoverColor={project.hoverColor}
                      isHovered={hoveredId === project.id}
                    />
                    <MetricItem
                      icon={<BarChart3 size={14} />}
                      value={project.metrics.traffic}
                      label="Growth"
                      hoverColor={project.hoverColor}
                      isHovered={hoveredId === project.id}
                    />
                  </div>
                </div>

                {/* Bottom Accent Line */}
                <div
                  className="h-1 w-0 group-hover:w-full transition-all duration-700 ease-out"
                  style={{ backgroundColor: project.hoverColor }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MetricItem({ icon, value, label, hoverColor, isHovered }: any) {
  return (
    <div className="flex flex-col items-start gap-1">
      <div
        className="flex items-center gap-1.5 transition-colors duration-300"
        style={{ color: isHovered ? hoverColor : "#71717a" }}
      >
        {icon}
        <span className="text-sm font-bold text-white">{value}</span>
      </div>
      <span className="text-[9px] uppercase tracking-wider text-zinc-600 font-bold">
        {label}
      </span>
    </div>
  );
}
