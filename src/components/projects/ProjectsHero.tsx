"use client";

import React from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, Check, Code2, Sparkles, FolderGit2 } from "lucide-react";
import GradientText from "@/components/ui/GradientText";
import FloatingCard from "@/components/ui/FloatingCard";

export default function ProjectsHero() {
  const scrollToGallery = () => {
    document.getElementById("project-gallery")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full min-h-[85vh] flex items-center justify-center pt-8 pb-16 px-4 sm:px-6 lg:px-8 overflow-visible">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Product Archive / Gallery Headline */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6 z-10">
          
          {/* Editorial Section Label */}
          <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#00f5a0] uppercase">
            <span className="w-2 h-2 rounded-full bg-[#00f5a0] animate-pulse" />
            <span>01 // PRODUCT GALLERY &bull; DIGITAL ARCHIVE</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#f8fafc] leading-[0.95] uppercase">
            Ideas Built. <br />
            Skills Applied. <br />
            <GradientText gradient="green-cyan">Real Impact.</GradientText>
          </h1>

          <p className="text-base sm:text-lg text-[#a7b0bb] max-w-lg leading-relaxed font-normal">
            A curated showcase of production client builds, custom WordPress platforms, and modern full-stack web applications engineered for speed, clean architecture, and business conversion.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              onClick={scrollToGallery}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#00f5a0] hover:bg-[#2dfcb7] text-[#020706] font-extrabold text-sm transition-all duration-300 shadow-[0_0_35px_rgba(0,245,160,0.4)] hover:shadow-[0_0_50px_rgba(0,245,160,0.65)] hover:scale-[1.02] active:scale-[0.98] select-none cursor-pointer"
            >
              <ArrowDown size={17} />
              <span>Explore Gallery</span>
            </button>

            <a
              href="/contact-me"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full liquid-glass hover:bg-[rgba(12,30,26,0.85)] text-[#f8fafc] hover:border-[#00f5a0]/40 font-bold text-sm transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] select-none cursor-pointer shadow-md"
            >
              <span>Discuss a Build</span>
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Quick Metrics Bar */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl liquid-glass border border-white/10 mt-3 shadow-lg">
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black text-[#00f5a0]">20+</span>
              <span className="text-[11px] font-medium text-[#a7b0bb]">Projects Shipped</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black text-[#00d9ff]">5+</span>
              <span className="text-[11px] font-medium text-[#a7b0bb]">Core Stacks</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black text-[#8b5cf6]">100%</span>
              <span className="text-[11px] font-medium text-[#a7b0bb]">Hands-on Work</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black text-[#00f5a0]">&infin;</span>
              <span className="text-[11px] font-medium text-[#a7b0bb]">Continuous Growth</span>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Product Archive Chamber */}
        <div className="lg:col-span-6 relative flex items-center justify-center min-h-[500px] overflow-visible">
          
          {/* Ambient Lighting in Back */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[radial-gradient(circle,rgba(0,245,160,0.18)_0%,transparent_70%)] blur-[90px] pointer-events-none -z-10" />

          {/* Main Visual Chamber */}
          <div className="relative w-full max-w-lg aspect-square rounded-[36px] p-3.5 liquid-glass border border-white/20 shadow-[0_25px_80px_rgba(0,0,0,0.85)] flex items-center justify-center">
            <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-[#040c0a]">
              <Image
                src="/MusicStore.png"
                alt="Aashish Pathak Product Archive"
                fill
                priority
                className="object-cover opacity-85 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020706] via-transparent to-transparent opacity-80 pointer-events-none" />

              {/* Corner Tech Brackets */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#00f5a0]/60 pointer-events-none" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#00f5a0]/60 pointer-events-none" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#00f5a0]/60 pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#00f5a0]/60 pointer-events-none" />
            </div>

            {/* FOREGROUND OBJECT 1: Floating Turning Ideas Card */}
            <FloatingCard
              delay={0.2}
              yOffset={7}
              className="absolute -top-6 -left-6 max-w-[190px] !bg-[rgba(6,18,15,0.95)] !border-[#00f5a0]/40 !p-3.5 z-20 shadow-[0_15px_40px_rgba(0,0,0,0.8)] hidden sm:block"
            >
              <p className="text-xs font-mono font-bold text-[#00f5a0] uppercase">Turning Ideas</p>
              <p className="text-[11px] text-[#a7b0bb] mt-0.5">Into Production &rarr;</p>
            </FloatingCard>

            {/* FOREGROUND OBJECT 2: Checklist */}
            <FloatingCard
              delay={0.6}
              yOffset={-8}
              className="absolute -top-4 -right-6 max-w-[190px] !bg-[rgba(6,18,15,0.95)] !border-[#00d9ff]/40 !p-3 z-20 shadow-[0_15px_40px_rgba(0,0,0,0.8)] hidden sm:block"
            >
              <div className="text-[11px] space-y-1 text-[#a7b0bb]">
                <div className="flex items-center gap-1.5 text-[#00f5a0] font-semibold">
                  <Check size={12} /> Real Projects
                </div>
                <div className="flex items-center gap-1.5 text-[#00d9ff] font-semibold">
                  <Check size={12} /> Real Experience
                </div>
                <div className="flex items-center gap-1.5 text-[#8b5cf6] font-semibold">
                  <Check size={12} /> Real Growth
                </div>
              </div>
            </FloatingCard>

            {/* FOREGROUND OBJECT 3: Build Learn Deploy Cycle */}
            <FloatingCard
              delay={0.4}
              yOffset={6}
              className="absolute -bottom-6 -left-4 !bg-[rgba(6,18,15,0.95)] !border-white/20 !p-3.5 flex items-center gap-3 z-20 shadow-[0_15px_40px_rgba(0,0,0,0.8)]"
            >
              <div className="p-2 rounded-xl bg-[#00f5a0]/15 text-[#00f5a0]">
                <Code2 size={20} />
              </div>
              <div className="text-left font-mono">
                <p className="text-[10px] text-[#66717d] uppercase">Cycle</p>
                <p className="text-xs font-bold text-[#f8fafc]">Build &bull; Learn &bull; Deploy</p>
              </div>
            </FloatingCard>

            {/* FOREGROUND OBJECT 4: Tech Stack List */}
            <FloatingCard
              delay={0.8}
              yOffset={-6}
              className="absolute -bottom-6 -right-6 !bg-[rgba(6,18,15,0.95)] !border-[#00f5a0]/40 !p-3 hidden sm:flex flex-col gap-0.5 text-right text-[11px] font-mono font-bold text-[#a7b0bb] z-20 shadow-[0_15px_40px_rgba(0,0,0,0.8)]"
            >
              <span className="text-[#00f5a0]">Next.js</span>
              <span className="text-[#00d9ff]">WordPress</span>
              <span className="text-[#8b5cf6]">Laravel</span>
            </FloatingCard>
          </div>

        </div>

      </div>
    </section>
  );
}
