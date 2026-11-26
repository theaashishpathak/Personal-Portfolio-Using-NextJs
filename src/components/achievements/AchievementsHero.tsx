"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Download,
  Check,
  Sparkles,
  Trophy,
  BookOpen,
  Users,
  Star,
} from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";
import GlassButton from "@/components/ui/GlassButton";
import FloatingCard from "@/components/ui/FloatingCard";

export default function AchievementsHero() {
  return (
    <section className="relative w-full min-h-[85vh] flex items-center justify-center pt-8 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Mission Log Headlines */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6 z-10">
          <SectionLabel label="ACHIEVEMENTS" variant="green" />

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#f8fafc] leading-[1.05]">
            Milestones <br />
            That Keep Me <br />
            <GradientText gradient="green-cyan">Moving Forward.</GradientText>
          </h1>

          <p className="text-base sm:text-lg text-[#a7b0bb] max-w-lg leading-relaxed">
            A journey of continuous learning, problem-solving, and building
            impactful solutions. Every milestone here represents a step towards
            a bigger dream.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <GlassButton
              href="/projects"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            >
              View My Work
            </GlassButton>

            <GlassButton
              href="/resume.pdf"
              variant="secondary"
              size="lg"
              icon={<Download size={16} />}
              download="Aashish_Pathak_Resume.pdf"
            >
              Download Resume
            </GlassButton>
          </div>

          {/* Quick Metrics Bar */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border border-white/10 mt-4">
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black text-[#00f5a0]">
                20+
              </span>
              <span className="text-[11px] font-medium text-[#a7b0bb]">
                Projects Completed
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black text-[#00d9ff]">
                10+
              </span>
              <span className="text-[11px] font-medium text-[#a7b0bb]">
                Certifications
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black text-[#8b5cf6]">
                5+
              </span>
              <span className="text-[11px] font-medium text-[#a7b0bb]">
                Hackathons/Events
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black text-[#00f5a0]">
                3+
              </span>
              <span className="text-[11px] font-medium text-[#a7b0bb]">
                Years Experience
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Mission Log Workspace Scene */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          <div className="relative w-full max-w-lg aspect-square rounded-3xl p-3 bg-gradient-to-tr from-[#081412] to-[rgba(12,30,26,0.6)] border border-white/15 shadow-[0_20px_70px_rgba(0,0,0,0.8)] flex items-center justify-center overflow-hidden">
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-black/40">
              <Image
                src="/vector image.jpg"
                alt="Aashish Pathak Milestones"
                fill
                priority
                className="object-cover opacity-85 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020706] via-transparent to-transparent opacity-80" />
            </div>

            {/* Floating Badge 1: Small Steps Big Progress */}
            <FloatingCard
              delay={0.2}
              yOffset={7}
              className="absolute top-4 left-4 max-w-[170px] !bg-[#081714]/95 !border-[#00f5a0]/30 !p-3 hidden sm:block"
            >
              <p className="text-xs font-serif italic text-[#00f5a0]">
                &ldquo;Small Steps
              </p>
              <p className="text-xs font-serif italic text-[#f8fafc]">
                Big Progress&rdquo;
              </p>
            </FloatingCard>

            {/* Floating Badge 2: Five Step Cycle Checklist */}
            <FloatingCard
              delay={0.6}
              yOffset={-8}
              className="absolute top-4 right-4 max-w-[160px] !bg-[#0b1b17]/95 !border-[#00d9ff]/30 !p-3 hidden sm:block"
            >
              <div className="text-[10px] space-y-1 text-[#a7b0bb]">
                <div className="flex items-center gap-1 text-[#00f5a0] font-semibold">
                  <Check size={11} /> Learn
                </div>
                <div className="flex items-center gap-1 text-[#00d9ff] font-semibold">
                  <Check size={11} /> Build
                </div>
                <div className="flex items-center gap-1 text-[#8b5cf6] font-semibold">
                  <Check size={11} /> Solve
                </div>
                <div className="flex items-center gap-1 text-[#00f5a0] font-semibold">
                  <Check size={11} /> Improve
                </div>
                <div className="flex items-center gap-1 text-[#38bdf8] font-semibold">
                  <Check size={11} /> Repeat
                </div>
              </div>
            </FloatingCard>

            {/* Floating Badge 3: Dream Learn Achieve */}
            <FloatingCard
              delay={0.4}
              yOffset={6}
              className="absolute bottom-6 left-6 !bg-[#151222]/95 !border-[#8b5cf6]/30 !p-3"
            >
              <p className="text-[11px] font-bold text-[#c4b5fd]">
                Dream &bull; Learn
              </p>
              <p className="text-[10px] text-[#a7b0bb]">
                Achieve &bull; Repeat 😊
              </p>
            </FloatingCard>

            {/* Floating Badge 4: Better Code Bigger Ideas */}
            <FloatingCard
              delay={0.8}
              yOffset={-6}
              className="absolute bottom-6 right-6 !bg-[#081512]/95 !border-white/20 !p-3 hidden sm:flex flex-col gap-0.5 text-right text-[10px] font-semibold text-[#a7b0bb]"
            >
              <span className="text-[#00f5a0]">Better Code</span>
              <span className="text-[#00d9ff]">Bigger Ideas</span>
              <span className="text-[#8b5cf6]">Real Impact</span>
            </FloatingCard>
          </div>
        </div>
      </div>
    </section>
  );
}
