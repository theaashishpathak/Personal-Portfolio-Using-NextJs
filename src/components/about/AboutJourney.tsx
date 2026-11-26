import React from "react";
import Image from "next/image";
import { ArrowRight, Quote, Compass, Sparkles } from "lucide-react";
import GlassButton from "@/components/ui/GlassButton";

export default function AboutJourney() {
  const steps = [
    {
      period: "2021 – 2022",
      title: "Foundations & Curiosity",
      badge: "CHAPTER 01",
      description:
        "Started my journey in web development, mastering HTML, CSS, JavaScript, responsive UI design systems, and dissecting WordPress theme customization mechanics."
    },
    {
      period: "2022 – 2023",
      title: "Real-World Engineering",
      badge: "CHAPTER 02",
      description:
        "Delivered production client solutions, engineered bespoke WordPress themes, built custom PHP plugins, and modeled robust WooCommerce checkout workflows."
    },
    {
      period: "2023 – Present",
      title: "Scaling Modern Horizons",
      badge: "ACTIVE CHAPTER",
      description:
        "Architecting modern full-stack web applications with React, Next.js, and TypeScript. Engineering high-performance headless pipelines and contributing to open source."
    }
  ];

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Editorial Section Header (No generic pill) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
          <div className="flex flex-col items-start gap-2.5">
            <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#00d9ff] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#00d9ff]" />
              <span>02 // THE JOURNEY &amp; EVOLUTION</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#f8fafc] uppercase leading-[0.95]">
              A Path of Continuous <br />
              <span className="gradient-text-green-cyan">Mastery.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
            <p className="text-sm text-[#a7b0bb] max-w-sm md:text-right font-normal">
              From crafting initial stylesheets to deploying resilient full-stack systems, every year has leveled up my architectural rigor.
            </p>
            <a
              href="/resume.pdf"
              download="Aashish_Pathak_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full liquid-glass hover:bg-[#00f5a0] text-[#f8fafc] hover:text-[#020706] border border-white/15 hover:border-[#00f5a0] text-xs font-bold transition-all duration-300 shadow-md select-none"
            >
              <span>Download Detailed CV</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>

        {/* 3 Step Timeline Bento with Visual Progression */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {steps.map((step, idx) => (
            <div
              key={step.period}
              className={`p-7 sm:p-8 rounded-[32px] liquid-glass border transition-all duration-300 flex flex-col justify-between group shadow-xl ${
                idx === 2
                  ? "border-[#00f5a0]/40 bg-[rgba(0,245,160,0.03)]"
                  : "border-white/10 hover:border-white/25"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className={`text-[11px] font-mono font-bold px-3 py-1 rounded-full ${
                    idx === 2
                      ? "bg-[#00f5a0]/15 text-[#00f5a0] border border-[#00f5a0]/30"
                      : "bg-white/5 text-[#a7b0bb] border border-white/10"
                  }`}>
                    {step.period}
                  </span>
                  <span className="text-[10px] font-mono tracking-widest text-[#66717d]">
                    {step.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors leading-tight">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#a7b0bb] mt-3 leading-relaxed font-normal">
                  {step.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-[#66717d]">
                <div className="flex items-center gap-1.5 text-[#00d9ff]">
                  <Compass size={13} />
                  <span>STEP 0{idx + 1}</span>
                </div>
                <span>{idx === 2 ? "CURRENT FOCUS" : "COMPLETED"}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Panoramic Horizon Quote Banner */}
        <div className="relative rounded-[32px] overflow-hidden border border-white/15 p-8 sm:p-12 liquid-glass flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-[#081512]/90 via-[#0c241e]/70 to-[#081512]/90 pointer-events-none" />
          
          <div className="flex items-start gap-5 z-10 max-w-2xl">
            <div className="p-3.5 rounded-2xl bg-[#00f5a0]/15 text-[#00f5a0] border border-[#00f5a0]/30 shrink-0 hidden sm:block">
              <Quote size={26} />
            </div>
            <div>
              <blockquote className="text-lg sm:text-xl font-medium text-[#f8fafc] italic leading-relaxed">
                &ldquo;Every project is a chance to learn something new, solve an actual pain point, and create real leverage.&rdquo;
              </blockquote>
              <p className="text-xs font-mono font-bold text-[#00f5a0] mt-3 tracking-widest uppercase">
                &mdash; AASHISH PATHAK // PHILOSOPHY
              </p>
            </div>
          </div>

          <div className="z-10 text-left md:text-right shrink-0">
            <span className="text-xs font-mono text-[#a7b0bb] uppercase tracking-wider block">
              Continuous Trajectory
            </span>
            <span className="text-sm font-black text-[#00d9ff]">
              Big Dreams &bull; Relentless Execution
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
