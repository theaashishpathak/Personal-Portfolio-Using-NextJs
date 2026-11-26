import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, ShoppingCart, Code2, Puzzle, Zap, ShieldCheck, Check, Sparkles, Workflow } from "lucide-react";
import { servicesData } from "@/data/services";

export default function ServicesOffer() {
  const wpService = servicesData[0];          // WordPress Development
  const wooService = servicesData[1];         // WooCommerce Development
  const webDevService = servicesData[2];      // Custom Web Development
  const pluginService = servicesData[3];      // Plugin Development
  const perfService = servicesData[4];        // Speed & SEO Optimization
  const maintenanceService = servicesData[5]; // Maintenance & Support

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
          <div className="flex flex-col items-start gap-2.5">
            <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#00f5a0] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#00f5a0]" />
              <span>02 // WORKSHOP CAPABILITIES &amp; SPECIFICATIONS</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#f8fafc] uppercase leading-[0.95]">
              Engineered For <br />
              <span className="gradient-text-green-cyan">Scale &amp; Precision.</span>
            </h2>
          </div>

          <p className="text-sm text-[#a7b0bb] max-w-sm md:text-right font-normal">
            No bloated page-builders or brittle templates. Every deliverable is purpose-built, performance-audited, and ready for production.
          </p>
        </div>

        {/* WORKSHOP WORKFLOW CONNECTOR PIPELINE */}
        <div className="p-4 sm:p-5 rounded-2xl liquid-glass border border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#a7b0bb] shadow-md">
          <div className="flex items-center gap-2 text-[#00f5a0] font-bold">
            <Workflow size={16} />
            <span>WORKSHOP PIPELINE:</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#f8fafc]">01 Architecture</span>
            <span className="text-[#66717d]">&rarr;</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#f8fafc]">02 Custom Code</span>
            <span className="text-[#66717d]">&rarr;</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#f8fafc]">03 Speed &amp; Security Audit</span>
            <span className="text-[#66717d]">&rarr;</span>
          </div>
          <div className="flex items-center gap-2 text-[#00d9ff] font-bold">
            <span>04 Production Deploy</span>
          </div>
        </div>

        {/* ASYMMETRIC WORKSHOP LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* 1. DOMINANT WORKSHOP STATION: WordPress & WooCommerce Architecture (6 cols) */}
          <div
            id="wordpress-dev"
            className="lg:col-span-6 rounded-[32px] liquid-glass border border-[#00f5a0]/40 p-8 sm:p-10 flex flex-col justify-between group hover:border-[#00f5a0]/70 transition-all duration-300 shadow-2xl relative overflow-hidden bg-[rgba(0,245,160,0.02)]"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(circle,rgba(0,245,160,0.12)_0%,transparent_70%)] pointer-events-none -z-10" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3.5 rounded-2xl bg-[#00f5a0]/15 text-[#00f5a0] border border-[#00f5a0]/30 group-hover:scale-110 transition-transform">
                  <Globe size={28} />
                </div>
                <span className="px-3.5 py-1 rounded-full bg-[#00f5a0]/15 border border-[#00f5a0]/40 text-xs font-mono font-bold text-[#00f5a0] uppercase tracking-wider">
                  Primary Specialty
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors leading-tight">
                {wpService.title} &amp; eCommerce
              </h3>

              <p className="text-sm text-[#a7b0bb] mt-3 leading-relaxed font-normal">
                {wpService.description} From bespoke block themes to frictionless WooCommerce checkouts, built with clean PHP, minimal plugin dependencies, and high Core Web Vitals scores.
              </p>

              {/* Highlights Checklist */}
              <div className="mt-6 space-y-2.5">
                {wpService.highlights?.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-xs text-[#f8fafc] font-medium">
                    <Check size={14} className="text-[#00f5a0] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
                {wooService.highlights?.slice(0, 2).map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-xs text-[#00d9ff] font-medium">
                    <Check size={14} className="text-[#00d9ff] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mt-6">
                {[...wpService.tags, ...wooService.tags.slice(0, 2)].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#a7b0bb]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-mono text-[#66717d]">FULL-CYCLE DEPLOYMENT</span>
              <Link
                href="/contact-me"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00f5a0] hover:text-[#2dfcb7] transition-colors"
              >
                <span>Request Workshop Quote</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          {/* 2. MEDIUM WORKSHOP STATIONS (6 cols: 2 Stacked Cards) */}
          <div className="lg:col-span-6 flex flex-col gap-6 justify-between">
            
            {/* Medium Station 1: Custom Web Development (React / Next.js) */}
            <div
              id="custom-web-dev"
              className="rounded-[32px] liquid-glass border border-white/15 p-7 sm:p-8 flex flex-col justify-between group hover:border-[#00d9ff]/50 transition-all duration-300 shadow-xl flex-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-[#00d9ff]/15 text-[#00d9ff] border border-[#00d9ff]/30 group-hover:scale-110 transition-transform">
                    <Code2 size={24} />
                  </div>
                  <span className="text-[11px] font-mono text-[#00d9ff] uppercase font-bold tracking-wider">
                    Full-Stack Modern
                  </span>
                </div>

                <h4 className="text-xl sm:text-2xl font-black text-[#f8fafc] group-hover:text-[#00d9ff] transition-colors">
                  {webDevService.title}
                </h4>

                <p className="text-xs sm:text-sm text-[#a7b0bb] mt-2.5 leading-relaxed font-normal">
                  {webDevService.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {webDevService.tags.map((tag) => (
                    <span key={tag} className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#a7b0bb]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                <span className="text-[#66717d]">REACT &bull; NEXT.JS &bull; LARAVEL</span>
                <Link href="/contact-me" className="text-[#00d9ff] hover:underline flex items-center gap-1">
                  <span>Build Next.js App</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Medium Station 2: Speed Engineering & Core Web Vitals */}
            <div
              id="performance-seo"
              className="rounded-[32px] liquid-glass border border-white/15 p-7 sm:p-8 flex flex-col justify-between group hover:border-[#8b5cf6]/50 transition-all duration-300 shadow-xl flex-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-[#8b5cf6]/15 text-[#8b5cf6] border border-[#8b5cf6]/30 group-hover:scale-110 transition-transform">
                    <Zap size={24} />
                  </div>
                  <span className="text-[11px] font-mono text-[#8b5cf6] uppercase font-bold tracking-wider">
                    Optimization Engine
                  </span>
                </div>

                <h4 className="text-xl sm:text-2xl font-black text-[#f8fafc] group-hover:text-[#8b5cf6] transition-colors">
                  {perfService.title}
                </h4>

                <p className="text-xs sm:text-sm text-[#a7b0bb] mt-2.5 leading-relaxed font-normal">
                  {perfService.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {perfService.tags.map((tag) => (
                    <span key={tag} className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#a7b0bb]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                <span className="text-[#66717d]">CORE WEB VITALS &bull; 90+ LIGHTHOUSE</span>
                <Link href="/contact-me" className="text-[#8b5cf6] hover:underline flex items-center gap-1">
                  <span>Audit Speed</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

          </div>
        </div>

        {/* 3. SUPPORTING WORKSHOP SERVICES STRIP (2 Balanced Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          
          {/* Plugin Development */}
          <div
            id="plugin-dev"
            className="p-7 rounded-[28px] liquid-glass border border-white/10 hover:border-[#00f5a0]/40 transition-all duration-300 flex items-start gap-5 group shadow-lg"
          >
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform shrink-0">
              <Puzzle size={24} className="text-[#00f5a0]" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-[#00f5a0] uppercase tracking-wider font-bold">
                Supporting Lab
              </span>
              <h4 className="text-xl font-bold text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors mt-1">
                {pluginService.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#a7b0bb] mt-2 leading-relaxed">
                {pluginService.description}
              </p>
            </div>
          </div>

          {/* Maintenance & Support */}
          <div
            id="maintenance-support"
            className="p-7 rounded-[28px] liquid-glass border border-white/10 hover:border-[#00d9ff]/40 transition-all duration-300 flex items-start gap-5 group shadow-lg"
          >
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform shrink-0">
              <ShieldCheck size={24} className="text-[#00d9ff]" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-[#00d9ff] uppercase tracking-wider font-bold">
                Ongoing Reliability
              </span>
              <h4 className="text-xl font-bold text-[#f8fafc] group-hover:text-[#00d9ff] transition-colors mt-1">
                {maintenanceService.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#a7b0bb] mt-2 leading-relaxed">
                {maintenanceService.description}
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
