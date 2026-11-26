"use client";

import React from "react";
import Image from "next/image";
import { Download, ArrowRight, Check, Code2, Sparkles, Quote, Terminal } from "lucide-react";
import GradientText from "@/components/ui/GradientText";
import FloatingCard from "@/components/ui/FloatingCard";

export default function AboutHero() {
  return (
    <section className="relative w-full min-h-[85vh] flex items-center justify-center pt-8 pb-16 px-4 sm:px-6 lg:px-8 overflow-visible">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Personal OS Identity Narrative */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6 z-10">
          
          {/* Editorial Label (No generic pill) */}
          <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#00f5a0] uppercase">
            <span className="w-2 h-2 rounded-full bg-[#00f5a0] animate-pulse" />
            <span>01 // DIGITAL IDENTITY &bull; PERSONAL OS</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#f8fafc] leading-[0.95] uppercase">
            More Than <br />
            Just <GradientText gradient="green-cyan">Code.</GradientText>
          </h1>

          <p className="text-base sm:text-lg text-[#a7b0bb] max-w-lg leading-relaxed font-normal">
            Hi! I&apos;m Aashish Pathak, a Software Developer who bridges engineering discipline with product intuition. I turn complex specifications into resilient, high-speed digital architectures specializing in WordPress, WooCommerce, and modern React/Next.js systems.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="/resume.pdf"
              download="Aashish_Pathak_Resume.pdf"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#00f5a0] hover:bg-[#2dfcb7] text-[#020706] font-extrabold text-sm transition-all duration-300 shadow-[0_0_35px_rgba(0,245,160,0.4)] hover:shadow-[0_0_50px_rgba(0,245,160,0.65)] hover:scale-[1.02] active:scale-[0.98] select-none cursor-pointer"
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>

            <a
              href="/contact-me"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full liquid-glass hover:bg-[rgba(12,30,26,0.85)] text-[#f8fafc] hover:border-[#00f5a0]/40 font-bold text-sm transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] select-none cursor-pointer shadow-md"
            >
              <span>Let&apos;s Connect</span>
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Open to opportunities notice */}
          <div className="pt-2 flex items-center gap-2.5 text-xs font-mono font-semibold text-[#00f5a0]">
            <span className="w-2 h-2 rounded-full bg-[#00f5a0] animate-ping" />
            <span>RUNTIME STATUS: READY FOR NEW OPPORTUNITIES</span>
          </div>

          {/* Quick Metrics Strip */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl liquid-glass border border-white/10 mt-2 shadow-lg">
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black text-[#00f5a0]">3+</span>
              <span className="text-[11px] font-medium text-[#a7b0bb]">Years Active</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black text-[#00d9ff]">20+</span>
              <span className="text-[11px] font-medium text-[#a7b0bb]">Projects Shipped</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black text-[#8b5cf6]">10+</span>
              <span className="text-[11px] font-medium text-[#a7b0bb]">Happy Clients</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black text-[#00f5a0]">100%</span>
              <span className="text-[11px] font-medium text-[#a7b0bb]">Commitment</span>
            </div>
          </div>
        </div>

        {/* Right Column: Personal Operating System Visual with Projecting Foreground Layers */}
        <div className="lg:col-span-6 relative flex items-center justify-center min-h-[500px] overflow-visible">
          
          {/* Ambient Lighting in Back */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[radial-gradient(circle,rgba(0,217,255,0.18)_0%,transparent_70%)] blur-[90px] pointer-events-none -z-10" />

          {/* Core Identity Canvas Chamber */}
          <div className="relative w-full max-w-lg aspect-square rounded-[36px] p-3.5 liquid-glass border border-white/20 shadow-[0_25px_80px_rgba(0,0,0,0.85)] flex items-center justify-center">
            
            {/* Portrait Image with Cinematic Depth Gradient */}
            <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-[#040c0a]">
              <Image
                src="/me.jpg"
                alt="Aashish Pathak"
                fill
                priority
                className="object-cover opacity-90 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020706] via-transparent to-transparent opacity-85 pointer-events-none" />

              {/* Corner Tech Brackets */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#00f5a0]/60 pointer-events-none" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#00f5a0]/60 pointer-events-none" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#00f5a0]/60 pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#00f5a0]/60 pointer-events-none" />
            </div>

            {/* FOREGROUND OBJECT 1: Floating Currently Focused On Pill (Extending Top-Left) */}
            <FloatingCard
              delay={0.2}
              yOffset={7}
              className="absolute -top-6 -left-6 max-w-[210px] !bg-[rgba(6,18,15,0.95)] !border-[#00f5a0]/40 !p-3.5 z-20 shadow-[0_15px_40px_rgba(0,0,0,0.8)] hidden sm:block"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#00f5a0] mb-2 uppercase tracking-wide">
                <Sparkles size={12} />
                <span>Active Focus</span>
              </div>
              <ul className="space-y-1 text-[11px] text-[#a7b0bb]">
                <li className="flex items-center gap-1.5">
                  <Check size={12} className="text-[#00f5a0]" />
                  <span>WordPress &amp; WooCommerce</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check size={12} className="text-[#00d9ff]" />
                  <span>React &amp; Next.js 15</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check size={12} className="text-[#8b5cf6]" />
                  <span>Custom Plugin Engines</span>
                </li>
              </ul>
            </FloatingCard>

            {/* FOREGROUND OBJECT 2: Floating Quote Pill (Extending Top-Right) */}
            <FloatingCard
              delay={0.5}
              yOffset={-8}
              className="absolute -top-4 -right-6 max-w-[200px] !bg-[rgba(10,12,24,0.95)] !border-[#8b5cf6]/40 !p-3.5 z-20 shadow-[0_15px_40px_rgba(0,0,0,0.8)] hidden sm:block"
            >
              <Quote size={15} className="text-[#a78bfa] mb-1" />
              <p className="text-[10px] italic font-serif text-[#f8fafc] leading-relaxed">
                &ldquo;Good software is not just about code, it&apos;s about solving real problems.&rdquo;
              </p>
              <p className="text-[9px] font-mono font-bold text-[#a78bfa] mt-1.5 uppercase">
                &mdash; Aashish Pathak
              </p>
            </FloatingCard>

            {/* FOREGROUND OBJECT 3: Sticky Note Ideas Checklist (Extending Bottom-Left) */}
            <FloatingCard
              delay={0.7}
              yOffset={6}
              className="absolute -bottom-6 -left-4 !bg-[#1b1c11]/95 !border-yellow-400/40 !p-3.5 z-20 shadow-[0_15px_40px_rgba(0,0,0,0.8)]"
            >
              <div className="text-[11px] font-mono text-yellow-300 space-y-0.5 font-bold">
                <div>✓ Ideas</div>
                <div>✓ Code</div>
                <div>✓ Build</div>
                <div>✓ Ship &amp; Iterate 🚀</div>
              </div>
            </FloatingCard>

            {/* FOREGROUND OBJECT 4: Meaningful Experiences (Extending Bottom-Right) */}
            <FloatingCard
              delay={0.9}
              yOffset={-6}
              className="absolute -bottom-6 -right-6 max-w-[180px] !bg-[rgba(6,18,15,0.95)] !border-[#00d9ff]/40 !p-3.5 text-right z-20 shadow-[0_15px_40px_rgba(0,0,0,0.8)] hidden sm:block"
            >
              <p className="text-[10px] font-mono font-semibold text-[#00d9ff]">
                Turning concepts into enduring digital value &rarr;
              </p>
            </FloatingCard>
          </div>

        </div>

      </div>
    </section>
  );
}
