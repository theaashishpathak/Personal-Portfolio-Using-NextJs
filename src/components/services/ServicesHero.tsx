"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, Check, ShieldCheck, Clock, Code2, Rocket, Wrench } from "lucide-react";
import GradientText from "@/components/ui/GradientText";
import FloatingCard from "@/components/ui/FloatingCard";

export default function ServicesHero() {
  return (
    <section className="relative w-full min-h-[85vh] flex items-center justify-center pt-8 pb-16 px-4 sm:px-6 lg:px-8 overflow-visible">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Digital Workshop Headlines */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6 z-10">
          
          {/* Editorial Section Label */}
          <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#00f5a0] uppercase">
            <span className="w-2 h-2 rounded-full bg-[#00f5a0] animate-pulse" />
            <span>01 // DIGITAL WORKSHOP &bull; DEV LAB</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#f8fafc] leading-[0.95] uppercase">
            Building <br />
            Ideas Into <br />
            <GradientText gradient="green-cyan">Real Solutions.</GradientText>
          </h1>

          <p className="text-base sm:text-lg text-[#a7b0bb] max-w-lg leading-relaxed font-normal">
            A bespoke engineering workshop providing end-to-end development: from custom WordPress and WooCommerce setups to high-concurrency modern React web applications with relentless performance.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href="/contact-me"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#00f5a0] hover:bg-[#2dfcb7] text-[#020706] font-extrabold text-sm transition-all duration-300 shadow-[0_0_35px_rgba(0,245,160,0.4)] hover:shadow-[0_0_50px_rgba(0,245,160,0.65)] hover:scale-[1.02] active:scale-[0.98] select-none cursor-pointer"
            >
              <span>Initiate Workshop Build</span>
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full liquid-glass hover:bg-[rgba(12,30,26,0.85)] text-[#f8fafc] hover:border-[#00f5a0]/40 font-bold text-sm transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] select-none cursor-pointer shadow-md"
            >
              <Play size={13} className="fill-[#00f5a0] text-[#00f5a0]" />
              <span>Inspect Past Builds</span>
            </Link>
          </div>

          {/* 3 Value Pillars */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl liquid-glass border border-white/10 mt-3 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#00f5a0]/15 text-[#00f5a0]">
                <Code2 size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-[#f8fafc]">Clean Code</p>
                <p className="text-[10px] text-[#66717d]">Zero Bloat Architecture</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#00d9ff]/15 text-[#00d9ff]">
                <Clock size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-[#f8fafc]">On-Time</p>
                <p className="text-[10px] text-[#66717d]">Transparent Milestones</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#8b5cf6]/15 text-[#8b5cf6]">
                <ShieldCheck size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-[#f8fafc]">Support</p>
                <p className="text-[10px] text-[#66717d]">Continuous Reliability</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Digital Workshop Scene Chamber */}
        <div className="lg:col-span-6 relative flex items-center justify-center min-h-[500px] overflow-visible">
          
          {/* Ambient Lighting in Back */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[radial-gradient(circle,rgba(0,217,255,0.18)_0%,transparent_70%)] blur-[90px] pointer-events-none -z-10" />

          {/* Main Visual Chamber */}
          <div className="relative w-full max-w-lg aspect-square rounded-[36px] p-3.5 liquid-glass border border-white/20 shadow-[0_25px_80px_rgba(0,0,0,0.85)] flex items-center justify-center">
            <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-[#040c0a]">
              <Image
                src="/vector image.jpg"
                alt="Aashish Pathak Digital Workshop"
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

            {/* FOREGROUND OBJECT 1: Floating Value Statement */}
            <FloatingCard
              delay={0.2}
              yOffset={7}
              className="absolute -top-6 -left-6 max-w-[190px] !bg-[rgba(6,18,15,0.95)] !border-[#00f5a0]/40 !p-3.5 z-20 shadow-[0_15px_40px_rgba(0,0,0,0.8)] hidden sm:block"
            >
              <p className="text-[11px] font-mono font-bold text-[#00f5a0] uppercase">Idea + Skills =</p>
              <p className="text-xs font-serif italic text-[#f8fafc] mt-0.5">Real Production Impact</p>
            </FloatingCard>

            {/* FOREGROUND OBJECT 2: Workshop Stages */}
            <FloatingCard
              delay={0.6}
              yOffset={-8}
              className="absolute -top-4 -right-6 max-w-[160px] !bg-[rgba(6,18,15,0.95)] !border-[#00d9ff]/40 !p-3 z-20 shadow-[0_15px_40px_rgba(0,0,0,0.8)] hidden sm:block"
            >
              <div className="text-[10px] font-mono space-y-1 text-[#a7b0bb]">
                <div className="flex items-center gap-1.5 text-[#00f5a0] font-semibold">
                  <Check size={11} /> 01 Architecture
                </div>
                <div className="flex items-center gap-1.5 text-[#00d9ff] font-semibold">
                  <Check size={11} /> 02 Code Delivery
                </div>
                <div className="flex items-center gap-1.5 text-[#8b5cf6] font-semibold">
                  <Check size={11} /> 03 Performance
                </div>
                <div className="flex items-center gap-1.5 text-[#00f5a0] font-semibold">
                  <Check size={11} /> 04 Deployment
                </div>
              </div>
            </FloatingCard>

            {/* FOREGROUND OBJECT 3: Let's Build Something Great */}
            <FloatingCard
              delay={0.4}
              yOffset={6}
              className="absolute -bottom-6 -left-4 !bg-[rgba(10,12,24,0.95)] !border-[#8b5cf6]/40 !p-3.5 flex items-center gap-3 z-20 shadow-[0_15px_40px_rgba(0,0,0,0.8)]"
            >
              <div className="p-2 rounded-xl bg-[#8b5cf6]/20 text-[#a78bfa]">
                <Rocket size={20} />
              </div>
              <div className="text-left font-mono">
                <p className="text-[10px] uppercase font-bold text-[#a78bfa]">WORKSHOP ACTIVE</p>
                <p className="text-xs font-bold text-[#f8fafc]">Let&apos;s Build 🚀</p>
              </div>
            </FloatingCard>

            {/* FOREGROUND OBJECT 4: Tech stack */}
            <FloatingCard
              delay={0.8}
              yOffset={-6}
              className="absolute -bottom-6 -right-6 !bg-[rgba(6,18,15,0.95)] !border-[#00f5a0]/40 !p-3 hidden sm:flex flex-col gap-0.5 text-right text-[11px] font-mono font-bold text-[#a7b0bb] z-20 shadow-[0_15px_40px_rgba(0,0,0,0.8)]"
            >
              <span className="text-[#00f5a0]">WordPress</span>
              <span className="text-[#00d9ff]">React</span>
              <span className="text-[#8b5cf6]">Laravel</span>
            </FloatingCard>
          </div>

        </div>

      </div>
    </section>
  );
}
