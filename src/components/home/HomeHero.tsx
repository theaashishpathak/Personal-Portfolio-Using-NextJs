"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, Check, Sparkles } from "lucide-react";
import GradientText from "@/components/ui/GradientText";
import FloatingCard from "@/components/ui/FloatingCard";

export default function HomeHero() {
  return (
    <section className="relative w-full min-h-[92vh] flex items-center justify-center pt-6 pb-20 px-4 sm:px-6 lg:px-8 overflow-visible">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-4 items-center">
        {/* Left Column: Monumental Command Center Typography & CTAs */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6 z-10">
          {/* Subtle Live Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#00f5a0]/10 border border-[#00f5a0]/30 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f5a0] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00f5a0]" />
            </span>
            <span className="text-[11px] font-mono font-bold tracking-widest text-[#00f5a0] uppercase">
              Available For Freelance
            </span>
          </div>

          {/* Monumental Headline */}
          <div className="relative w-full">
            <h1 className="text-6xl sm:text-7xl md:text-8xl xl:text-9xl font-black tracking-tighter text-[#f8fafc] leading-[0.9] uppercase">
              Turning <br />
              Ideas Into <br />
              <GradientText gradient="green-cyan">Impact</GradientText>
            </h1>

            {/* Hand-drawn sticky note annotation */}
            <div className="absolute top-2 right-2 sm:right-10 hidden sm:flex flex-col items-center rotate-6 pointer-events-none select-none z-20">
              <span className="font-handwriting text-sm sm:text-base text-[#00f5a0] bg-[#020706]/85 px-3 py-1 rounded-lg border border-[#00f5a0]/40 shadow-lg backdrop-blur-md">
                Code &bull; Design &bull; Build &bull; Repeat
              </span>
              <svg
                className="w-8 h-8 text-[#00f5a0] -rotate-45 mt-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 14c4 4 10 4 14 0M18 14l-2-6M18 14l-6-2" />
              </svg>
            </div>
          </div>

          <p className="text-base sm:text-lg text-[#a7b0bb] max-w-lg leading-relaxed font-normal">
            Software Developer focused on WordPress and modern web technologies,
            delivering fast, scalable, and production-ready websites.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href="/contact-me"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#00f5a0] hover:bg-[#2dfcb7] text-[#020706] font-extrabold text-sm transition-all duration-300 shadow-[0_0_35px_rgba(0,245,160,0.45)] hover:shadow-[0_0_50px_rgba(0,245,160,0.65)] hover:scale-[1.02] active:scale-[0.98] select-none cursor-pointer"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full liquid-glass hover:bg-[rgba(12,30,26,0.85)] text-[#f8fafc] hover:border-[#00f5a0]/40 font-bold text-sm transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] select-none cursor-pointer shadow-md"
            >
              <span>View My Work</span>
              <Play size={13} className="fill-[#00f5a0] text-[#00f5a0]" />
            </Link>
          </div>

          {/* Social Proof + Quick Metric Strip */}
          <div className="w-full pt-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2 overflow-hidden">
                <div className="inline-block h-8 w-8 rounded-full ring-2 ring-[#020706] bg-[#00f5a0]/30 border border-[#00f5a0] flex items-center justify-center text-[10px] font-bold text-white">
                  AP
                </div>
                <div className="inline-block h-8 w-8 rounded-full ring-2 ring-[#020706] bg-[#00d9ff]/30 border border-[#00d9ff] flex items-center justify-center text-[10px] font-bold text-white">
                  CL
                </div>
                <div className="inline-block h-8 w-8 rounded-full ring-2 ring-[#020706] bg-[#8b5cf6]/30 border border-[#8b5cf6] flex items-center justify-center text-[10px] font-bold text-white">
                  WP
                </div>
                <div className="inline-block h-8 w-8 rounded-full ring-2 ring-[#020706] bg-[#00f5a0]/30 border border-[#00f5a0] flex items-center justify-center text-[10px] font-bold text-white">
                  JS
                </div>
              </div>
              <span className="text-xs font-semibold text-[#a7b0bb]">
                Happy Clients Worldwide
              </span>
            </div>

            {/* Quick 4-column Stat Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl liquid-glass divide-y sm:divide-y-0 sm:divide-x divide-white/10 shadow-lg">
              <div className="flex flex-col sm:pr-3">
                <span className="text-2xl sm:text-3xl font-black text-[#00f5a0]">
                  20+
                </span>
                <span className="text-[11px] font-medium text-[#a7b0bb]">
                  Projects Completed
                </span>
              </div>
              <div className="flex flex-col sm:px-3 pt-2 sm:pt-0">
                <span className="text-2xl sm:text-3xl font-black text-[#00d9ff]">
                  10+
                </span>
                <span className="text-[11px] font-medium text-[#a7b0bb]">
                  Happy Clients
                </span>
              </div>
              <div className="flex flex-col sm:px-3 pt-2 sm:pt-0">
                <span className="text-2xl sm:text-3xl font-black text-[#8b5cf6]">
                  3+
                </span>
                <span className="text-[11px] font-medium text-[#a7b0bb]">
                  Years Experience
                </span>
              </div>
              <div className="flex flex-col sm:pl-3 pt-2 sm:pt-0">
                <span className="text-2xl sm:text-3xl font-black text-[#00f5a0]">
                  100%
                </span>
                <span className="text-[11px] font-medium text-[#a7b0bb]">
                  Commitment
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Layered Spatial 3D Scene (Background, Midground, Subject, Foreground) */}
        <div className="lg:col-span-6 relative flex items-center justify-center min-h-[500px] lg:min-h-[620px] overflow-visible">
          {/* LAYER 1: BACKGROUND LIGHT & NEON */}
          <div className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full bg-[#00d9ff]/15 blur-[120px] pointer-events-none -z-10" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#00f5a0]/15 blur-[120px] pointer-events-none -z-10" />

          {/* Glowing Wall Neon Signature in Background */}
          <div className="absolute -top-4 left-8 font-handwriting text-3xl sm:text-4xl font-bold text-[#00d9ff] neon-glow-cyan pointer-events-none select-none -rotate-6 z-0 opacity-90">
            Aashish Pathak
          </div>

          {/* LAYER 2: MIDGROUND & SUBJECT (The Immersive Digital Workspace) */}
          <div className="relative w-full max-w-[560px] h-[490px] sm:h-[560px] rounded-[32px] overflow-hidden liquid-glass border border-white/15 p-2.5 shadow-[0_30px_100px_rgba(0,0,0,0.9)] z-10 flex items-center justify-center group">
            {/* Subject Image with Environment Mask */}
            <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-[#030907]">
              <Image
                src="/vector image.jpg"
                alt="Aashish Pathak Command Center"
                fill
                priority
                className="object-cover opacity-90 scale-100 group-hover:scale-105 transition-transform duration-700"
              />
              {/* Cinematic Vignette Over Subject */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#020706] via-transparent to-[#020706]/40" />

              {/* Integrated Desk Callouts */}
              {/* Discipline Board Top Right */}
              <div className="absolute top-5 right-5 p-2.5 rounded-xl bg-[#081512]/90 backdrop-blur-md border border-white/15 text-right hidden sm:block">
                <p className="text-[10px] font-bold text-[#c4b5fd]">
                  Discipline today
                </p>
                <p className="text-[9px] text-[#a7b0bb]">
                  A better tomorrow 📈
                </p>
              </div>

              {/* Fueled By Coffee Bottom Left */}
              <div className="absolute bottom-5 left-5 p-3 rounded-2xl liquid-glass border border-white/20 flex items-center gap-2.5">
                <span className="text-xl">☕</span>
                <div className="text-left font-mono">
                  <p className="text-[9px] uppercase tracking-wider text-[#00f5a0]">
                    Fueled By
                  </p>
                  <p className="text-xs font-bold text-[#f8fafc]">
                    Coffee &bull; Code
                  </p>
                </div>
              </div>

              {/* Book Stack Callout Bottom Right */}
              <div className="absolute bottom-5 right-5 p-2.5 rounded-xl liquid-glass border border-white/15 text-right hidden sm:block">
                <p className="text-[10px] font-semibold text-[#a7b0bb]">
                  Learn &bull; Improve &bull; Repeat
                </p>
              </div>
            </div>
          </div>

          {/* LAYER 3: FOREGROUND OBJECTS (Breaking Beyond Container Boundaries) */}

          {/* Overlapping Floating Code Symbol (Mid-air Foreground) */}
          <div className="absolute top-1/2 -left-6 -translate-y-1/2 p-4 rounded-2xl liquid-glass border-2 border-[#00f5a0]/50 text-[#00f5a0] shadow-[0_10px_35px_rgba(0,245,160,0.3)] animate-spatial-float-slow z-20 hidden sm:block">
            <span className="font-mono text-2xl font-black">&lt;/&gt;</span>
          </div>

          {/* Overlapping Checklist Floating Card extending top-left */}
          <FloatingCard
            delay={0.2}
            yOffset={8}
            className="absolute -top-6 -left-8 max-w-[210px] !p-4 !bg-[rgba(6,18,15,0.95)] !border-[#00f5a0]/40 z-20 shadow-[0_15px_40px_rgba(0,0,0,0.8)] hidden md:block"
          >
            <div className="text-xs space-y-1.5 text-[#f8fafc] font-medium">
              <div className="flex items-center gap-2 text-[#00f5a0] font-semibold">
                <Check size={14} /> Real Projects
              </div>
              <div className="flex items-center gap-2 text-[#00d9ff] font-semibold">
                <Check size={14} /> Real Experience
              </div>
              <div className="flex items-center gap-2 text-[#8b5cf6] font-semibold">
                <Check size={14} /> Real Growth
              </div>
            </div>
          </FloatingCard>

          {/* Overlapping Vertical Tech Stack Pill extending off bottom-right */}
          <FloatingCard
            delay={0.7}
            yOffset={-8}
            className="absolute -bottom-6 -right-6 !p-3.5 !bg-[rgba(6,18,15,0.95)] !border-[#00d9ff]/40 z-20 shadow-[0_15px_40px_rgba(0,0,0,0.8)] hidden md:flex flex-col gap-2 text-right font-mono text-xs font-bold"
          >
            <span className="text-[#00f5a0] hover:scale-105 transition-transform">
              Next.js
            </span>
            <span className="text-[#00d9ff] hover:scale-105 transition-transform">
              WordPress
            </span>
            <span className="text-[#8b5cf6] hover:scale-105 transition-transform">
              Laravel
            </span>
            <span className="text-[#00f5a0] hover:scale-105 transition-transform">
              React
            </span>
          </FloatingCard>

          {/* Refraction Sphere Glass Ornament */}
          <div className="absolute -bottom-8 left-16 w-14 h-14 rounded-full bg-gradient-to-tr from-[#00d9ff]/40 to-[#8b5cf6]/40 blur-[1px] border border-white/20 shadow-2xl animate-pulse pointer-events-none z-20 hidden sm:block" />
        </div>
      </div>
    </section>
  );
}
