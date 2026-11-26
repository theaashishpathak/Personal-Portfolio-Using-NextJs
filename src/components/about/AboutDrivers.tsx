import React from "react";
import { Lightbulb, BookOpen, Rocket, Users, Sparkles } from "lucide-react";
import { whatDrivesMe } from "@/data/skills";

export default function AboutDrivers() {
  const icons = [
    <Lightbulb key="1" className="text-yellow-400" size={24} />,
    <BookOpen key="2" className="text-[#00d9ff]" size={24} />,
    <Rocket key="3" className="text-[#8b5cf6]" size={24} />,
    <Users key="4" className="text-[#00f5a0]" size={24} />
  ];

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
          <div className="flex flex-col items-start gap-2.5">
            <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#00f5a0] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#00f5a0]" />
              <span>04 // CORE DRIVERS &amp; PRINCIPLES</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#f8fafc] uppercase leading-[0.95]">
              What Fuels <br />
              <span className="gradient-text-green-cyan">The Work.</span>
            </h2>
          </div>

          <p className="text-sm text-[#a7b0bb] max-w-sm md:text-right font-normal">
            Engineering isn&apos;t just typing syntax; it&apos;s having the stamina to learn fast, communicate clearly, and take genuine pride in code quality.
          </p>
        </div>

        {/* Asymmetric Composition: Dominant Lead Principle (5 cols) + 3 Supporting Pillars (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Dominant Principle Card */}
          <div className="lg:col-span-5 rounded-[32px] liquid-glass border border-[#00f5a0]/40 p-8 sm:p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden bg-[rgba(0,245,160,0.02)]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(circle,rgba(0,245,160,0.12)_0%,transparent_70%)] pointer-events-none -z-10" />

            <div>
              <div className="p-3.5 w-fit rounded-2xl bg-[#00f5a0]/15 text-[#00f5a0] border border-[#00f5a0]/30 mb-6">
                <Sparkles size={28} />
              </div>

              <span className="text-xs font-mono font-bold text-[#00f5a0] uppercase tracking-wider">
                ANCHOR PHILOSOPHY
              </span>

              <h3 className="text-2xl sm:text-3xl font-black text-[#f8fafc] mt-2 leading-tight">
                {whatDrivesMe[0].title}
              </h3>

              <p className="text-sm sm:text-base text-[#a7b0bb] mt-4 leading-relaxed font-normal">
                {whatDrivesMe[0].description}
              </p>
            </div>

            <div className="pt-8 mt-6 border-t border-white/10 font-mono text-xs text-[#66717d]">
              FOUNDATION // CONSTANT ITERATION
            </div>
          </div>

          {/* 3 Supporting Pillars Stacked */}
          <div className="lg:col-span-7 flex flex-col gap-4 justify-between">
            {whatDrivesMe.slice(1).map((driver, idx) => (
              <div
                key={driver.title}
                className="p-6 sm:p-7 rounded-[24px] liquid-glass border border-white/10 hover:border-white/25 transition-all duration-300 flex items-start gap-5 group shadow-lg flex-1"
              >
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 shrink-0 group-hover:scale-110 transition-transform">
                  {icons[idx + 1]}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors">
                    {driver.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#a7b0bb] mt-1.5 leading-relaxed font-normal">
                    {driver.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
