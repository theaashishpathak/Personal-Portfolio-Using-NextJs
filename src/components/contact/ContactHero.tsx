"use client";

import React from "react";
import Image from "next/image";
import {
  Clock,
  Briefcase,
  Sparkles,
  MessageSquare,
  Code2,
  Globe,
} from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";
import FloatingCard from "@/components/ui/FloatingCard";

export default function ContactHero() {
  return (
    <section className="relative w-full min-h-[75vh] flex items-center justify-center pt-8 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Communication Hub Headline */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6 z-10">
          <SectionLabel label="GET IN TOUCH" variant="green" />

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#f8fafc] leading-[1.05]">
            Let&apos;s Build <br />
            Something <br />
            <GradientText gradient="green-cyan">Amazing Together.</GradientText>
          </h1>

          <p className="text-base sm:text-lg text-[#a7b0bb] max-w-lg leading-relaxed">
            Have a project in mind, a question, or just want to say hello?
            I&apos;d love to hear from you. Whether it&apos;s a freelance
            opportunity, collaboration, or a tech discussion &mdash; my inbox is
            always open!
          </p>

          {/* 3 Quick Value Stats */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border border-white/10 mt-2">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#00f5a0]/15 text-[#00f5a0]">
                <Clock size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-[#f8fafc]">
                  Quick Response
                </p>
                <p className="text-[10px] text-[#66717d]">Within 24 hours</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#00d9ff]/15 text-[#00d9ff]">
                <Briefcase size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-[#f8fafc]">Open To</p>
                <p className="text-[10px] text-[#66717d]">
                  Freelance / Projects
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#8b5cf6]/15 text-[#8b5cf6]">
                <Sparkles size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-[#f8fafc]">Impact Focus</p>
                <p className="text-[10px] text-[#66717d]">Ideas Into Reality</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Communication Hub Scene */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          <div className="relative w-full max-w-lg aspect-square rounded-3xl p-3 bg-gradient-to-tr from-[#081412] to-[rgba(12,30,26,0.6)] border border-white/15 shadow-[0_20px_70px_rgba(0,0,0,0.8)] flex items-center justify-center overflow-hidden">
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-black/40">
              <Image
                src="/vector image.jpg"
                alt="Aashish Pathak Communication Hub"
                fill
                priority
                className="object-cover opacity-85 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020706] via-transparent to-transparent opacity-80" />
            </div>

            {/* Floating Badge 1: Good Ideas Start With Conversation */}
            <FloatingCard
              delay={0.2}
              yOffset={7}
              className="absolute top-4 left-4 max-w-[190px] !bg-[#081714]/95 !border-[#00f5a0]/30 !p-3.5 hidden sm:block"
            >
              <p className="text-xs font-serif italic text-[#00f5a0]">
                &ldquo;Good Ideas
              </p>
              <p className="text-xs font-serif italic text-[#f8fafc]">
                Start with a Conversation&rdquo;
              </p>
            </FloatingCard>

            {/* Floating Badge 2: Collaboration keywords */}
            <FloatingCard
              delay={0.6}
              yOffset={-8}
              className="absolute top-4 right-4 max-w-[150px] !bg-[#0b1b17]/95 !border-[#00d9ff]/30 !p-3 hidden sm:block"
            >
              <div className="text-[10px] space-y-1 text-[#a7b0bb]">
                <div className="text-[#00f5a0] font-semibold">Code</div>
                <div className="text-[#00d9ff] font-semibold">Discuss</div>
                <div className="text-[#8b5cf6] font-semibold">Collaborate</div>
                <div className="text-[#f8fafc] font-semibold">
                  Grow Together
                </div>
              </div>
            </FloatingCard>

            {/* Floating Badge 3: Coffee Mug */}
            <FloatingCard
              delay={0.4}
              yOffset={6}
              className="absolute bottom-6 left-6 !bg-[#131122]/95 !border-[#8b5cf6]/30 !p-3.5 flex items-center gap-3"
            >
              <div className="p-2 rounded-xl bg-[#8b5cf6]/20 text-[#a78bfa]">
                <MessageSquare size={18} />
              </div>
              <div className="text-left">
                <p className="text-[10px] uppercase font-bold text-[#a78bfa]">
                  Connect
                </p>
                <p className="text-xs font-bold text-[#f8fafc]">
                  Inbox Always Open
                </p>
              </div>
            </FloatingCard>

            {/* Floating Badge 4: Design Develop Deploy Grow */}
            <FloatingCard
              delay={0.8}
              yOffset={-6}
              className="absolute bottom-6 right-6 !bg-[#081512]/95 !border-white/20 !p-3 hidden sm:flex flex-col gap-0.5 text-right text-[10px] font-semibold text-[#a7b0bb]"
            >
              <span className="text-[#00f5a0]">Design</span>
              <span className="text-[#00d9ff]">Develop</span>
              <span className="text-[#8b5cf6]">Deploy</span>
              <span className="text-[#f8fafc]">Grow</span>
            </FloatingCard>
          </div>
        </div>
      </div>
    </section>
  );
}
