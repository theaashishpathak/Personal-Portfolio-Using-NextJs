import React from "react";
import { coreTechnologies } from "@/data/skills";
import { Sparkles, Layers, Cpu, Code2, Globe, Database, Terminal } from "lucide-react";

export default function AboutSkills() {
  const primaryStack = [
    { name: "WordPress & WooCommerce", desc: "Custom theme engineering, Gutenberg blocks, bespoke PHP plugins & REST integrations", level: "Primary Specialty", accent: "text-[#00f5a0]", border: "border-[#00f5a0]/40" },
    { name: "React & Next.js 15", desc: "High-performance App Router, Server Components, TypeScript & responsive spatial interfaces", level: "Modern Framework", accent: "text-[#00d9ff]", border: "border-[#00d9ff]/40" },
    { name: "Laravel & Modern PHP", desc: "Object-oriented backend services, MySQL schema modeling & secure REST APIs", level: "Full-Stack Backend", accent: "text-[#8b5cf6]", border: "border-[#8b5cf6]/40" },
  ];

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
          <div className="flex flex-col items-start gap-2.5">
            <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#8b5cf6] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#8b5cf6]" />
              <span>03 // ARCHITECTURAL TOOLKIT</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#f8fafc] uppercase leading-[0.95]">
              Technologies <br />
              <span className="gradient-text-green-cyan">&amp; Core Stacks.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2 shrink-0 font-mono text-xs text-[#a7b0bb]">
            <span>ENGINEERING RUNTIME</span>
            <span className="text-[#00f5a0] font-bold">12+ PROVEN TOOLS</span>
          </div>
        </div>

        {/* 1. Primary Dominant Stack (3 Asymmetric Featured Bento Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {primaryStack.map((stack) => (
            <div
              key={stack.name}
              className={`p-7 sm:p-8 rounded-[32px] liquid-glass border ${stack.border} transition-all duration-300 flex flex-col justify-between group shadow-xl hover:-translate-y-1`}
            >
              <div>
                <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/5 border border-white/10 ${stack.accent}`}>
                  {stack.level}
                </span>

                <h3 className="text-2xl font-black text-[#f8fafc] mt-4 group-hover:text-[#00f5a0] transition-colors">
                  {stack.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#a7b0bb] mt-2.5 leading-relaxed font-normal">
                  {stack.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#66717d]">
                <span>PRODUCTION-READY</span>
                <span className={stack.accent}>VERIFIED</span>
              </div>
            </div>
          ))}
        </div>

        {/* 2. Secondary Ecosystem Grid with Varied Weights */}
        <div className="flex flex-col gap-4">
          <span className="text-xs font-mono font-bold text-[#66717d] uppercase tracking-wider">
            Supporting Technologies &amp; Workflow Utilities
          </span>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5">
            {coreTechnologies.map((tech) => (
              <div
                key={tech.name}
                className="p-4 rounded-2xl liquid-glass border border-white/10 hover:border-[#00f5a0]/40 transition-all duration-300 flex flex-col items-center text-center justify-center gap-2 group hover:scale-[1.02] shadow-md"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xs font-mono font-black text-[#00f5a0] group-hover:scale-110 transition-transform">
                  {tech.name.substring(0, 2).toUpperCase()}
                </div>
                <span className="text-xs font-bold text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors truncate w-full">
                  {tech.name}
                </span>
                <span className="text-[9px] font-mono uppercase text-[#66717d]">
                  {tech.category}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Philosophy Annotation */}
        <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs font-mono text-[#a7b0bb]">
          <span className="text-[#00f5a0] font-bold">TOOLKIT STATUS: OPERATIONAL</span>
          <span className="italic font-serif">Always Learning &bull; Always Shipping &bull; Zero Bloat</span>
        </div>

      </div>
    </section>
  );
}
