"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Download, Code2, Sparkles, Send } from "lucide-react";
import GradientText from "@/components/ui/GradientText";
import GlassButton from "@/components/ui/GlassButton";

interface CTASectionProps {
  badgeLabel?: string;
  headline?: React.ReactNode;
  subtitle?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
}

export default function CTASection({
  badgeLabel = "LET'S CONNECT",
  headline,
  subtitle = "Have an ambitious idea, need high-performance web architecture, or want to collaborate? Let's turn your vision into production-ready software.",
  primaryCtaText = "Start a Conversation",
  primaryCtaHref = "/contact-me",
  secondaryCtaText = "Download Resume",
  secondaryCtaHref = "/resume.pdf"
}: CTASectionProps) {
  return (
    <section className="relative w-full py-28 px-4 sm:px-6 lg:px-8 overflow-visible">
      {/* Massive Cinematic Ambient Environment Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[900px] h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(0,245,160,0.18)_0%,rgba(0,217,255,0.12)_40%,transparent_75%)] blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto relative overflow-visible">
        
        {/* PHYSICAL PROJECTION OBJECT 1: Floating Mechanical Keycap / 3D Code Switch Extending Above Top-Right Border */}
        <div className="absolute -top-12 right-6 sm:-top-14 sm:right-16 z-30 pointer-events-none select-none">
          <div className="relative group">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-br from-[#0e2a23] via-[#091b17] to-[#040c0a] border-2 border-[#00f5a0] p-4 flex flex-col items-center justify-center shadow-[0_20px_60px_rgba(0,245,160,0.4)] transform rotate-12 group-hover:rotate-0 transition-transform duration-500">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#00f5a0]/20 border border-[#00f5a0] flex items-center justify-center text-[#00f5a0]">
                <Code2 className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <span className="mt-2 text-[10px] sm:text-xs font-mono font-black tracking-widest text-[#00f5a0] uppercase">
                &lt;SHIP /&gt;
              </span>
            </div>

            {/* Glowing Refraction Core */}
            <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#00d9ff] blur-md opacity-80 animate-pulse" />
          </div>
        </div>

        {/* PHYSICAL PROJECTION OBJECT 2: Floating Status Indicator extending beyond Left Border */}
        <div className="absolute -bottom-6 left-6 sm:left-12 z-30 pointer-events-none select-none hidden sm:flex items-center gap-3 px-4 py-2 rounded-2xl liquid-glass border border-[#00f5a0]/40 shadow-[0_15px_35px_rgba(0,0,0,0.8)] backdrop-blur-xl">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f5a0] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00f5a0]" />
          </span>
          <span className="text-xs font-mono font-bold text-[#f8fafc]">
            Status: Ready to Deploy
          </span>
        </div>

        {/* Main Cinematic Glass Chamber */}
        <div className="relative rounded-[36px] bg-[rgba(6,18,15,0.85)] backdrop-blur-3xl border border-white/20 p-8 sm:p-14 lg:p-20 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.9)] overflow-hidden">
          
          {/* Subtle Technical Grid in Chamber Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-8 flex flex-col items-start gap-5">
              {/* Varied Section Tag: No generic pill */}
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#00f5a0] uppercase">
                <span className="w-2 h-2 rounded-full bg-[#00f5a0]" />
                <span>{badgeLabel}</span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#f8fafc] leading-[0.95] uppercase">
                {headline || (
                  <>
                    Let&apos;s Build <br />
                    Something <GradientText gradient="green-cyan">Extraordinary.</GradientText>
                  </>
                )}
              </h2>

              <p className="text-sm sm:text-base text-[#a7b0bb] max-w-xl leading-relaxed font-normal">
                {subtitle}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-3">
                <Link
                  href={primaryCtaHref}
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#00f5a0] hover:bg-[#2dfcb7] text-[#020706] font-extrabold text-sm transition-all duration-300 shadow-[0_0_35px_rgba(0,245,160,0.4)] hover:shadow-[0_0_50px_rgba(0,245,160,0.65)] hover:scale-[1.02] active:scale-[0.98] select-none cursor-pointer"
                >
                  <Send size={16} />
                  <span>{primaryCtaText}</span>
                </Link>

                <a
                  href={secondaryCtaHref}
                  download="Aashish_Pathak_Resume.pdf"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full liquid-glass hover:bg-[rgba(12,30,26,0.85)] text-[#f8fafc] hover:border-[#00f5a0]/40 font-bold text-sm transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] select-none cursor-pointer shadow-md"
                >
                  <Download size={16} />
                  <span>{secondaryCtaText}</span>
                </a>
              </div>
            </div>

            {/* Right Atmospheric Quote & Telemetry */}
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center text-left lg:text-right pt-6 lg:pt-0 border-t lg:border-t-0 border-white/10">
              <div className="space-y-3 font-mono">
                <p className="text-xs text-[#00f5a0] tracking-widest uppercase font-bold">
                  // DIGITAL HUB
                </p>
                <p className="text-sm text-[#f8fafc] font-medium leading-relaxed italic font-serif">
                  &ldquo;Great code solves problems. Exceptional engineering creates lasting leverage.&rdquo;
                </p>
                <div className="pt-2 text-[11px] text-[#66717d]">
                  LAT: 28.6139° N &bull; LON: 77.2090° E
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
