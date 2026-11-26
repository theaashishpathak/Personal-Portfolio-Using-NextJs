import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2, Award, Rocket, Code2, Globe } from "lucide-react";
import { growthTimeline, achievementStats } from "@/data/achievements";

export default function HomeStatsPreview() {
  const stats = [
    { value: "3+", label: "Years Experience", detail: "Continuous Engineering", accent: "text-[#8b5cf6]" },
    { value: "20+", label: "Projects Shipped", detail: "Production Deployments", accent: "text-[#00f5a0]" },
    { value: "10+", label: "Credentials Earned", detail: "Meta, Google & FCC", accent: "text-[#00d9ff]" },
    { value: "100%", label: "Client Satisfaction", detail: "Zero-Compromise Quality", accent: "text-[#00f5a0]" },
  ];

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Spatial Atmosphere */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[radial-gradient(circle,rgba(0,217,255,0.08)_0%,transparent_70%)] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-[radial-gradient(circle,rgba(0,245,160,0.08)_0%,transparent_70%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Editorial Section Header: Varied treatment (04 — THE JOURNEY) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
          <div className="flex flex-col items-start gap-2.5">
            <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#00f5a0] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#00f5a0] animate-pulse" />
              <span>04 — THE JOURNEY &amp; MILESTONES</span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#f8fafc] uppercase leading-[0.95]">
              A Trajectory of <br />
              <span className="gradient-text-green-cyan">Continuous Growth.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
            <p className="text-sm text-[#a7b0bb] max-w-sm md:text-right font-normal">
              Every chapter represents a deliberate milestone in mastering the craft, shipping real systems, and elevating engineering standards.
            </p>
            <Link
              href="/achievements"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full liquid-glass hover:bg-[#00f5a0] text-[#f8fafc] hover:text-[#020706] border border-white/15 hover:border-[#00f5a0] text-xs font-bold transition-all duration-300 shadow-md select-none"
            >
              <span>View Full Mission Log</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* High-Contrast Integrated Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="p-5 sm:p-6 rounded-2xl liquid-glass border border-white/10 hover:border-white/25 transition-all duration-300 flex flex-col justify-between group shadow-lg"
            >
              <div className="flex items-baseline justify-between">
                <span className={`text-3xl sm:text-5xl font-black tracking-tight ${stat.accent}`}>
                  {stat.value}
                </span>
                <span className="font-mono text-[10px] text-[#66717d] uppercase tracking-wider">
                  0{idx + 1} // STAT
                </span>
              </div>
              <div className="mt-3">
                <p className="text-sm sm:text-base font-bold text-[#f8fafc] group-hover:text-white transition-colors">
                  {stat.label}
                </p>
                <p className="text-xs text-[#a7b0bb] mt-0.5">{stat.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Visual Timeline: 2021 -> 2022 -> 2023 -> 2024 -> 2025 */}
        <div className="relative mt-4 pt-6">
          {/* Central Track Line (Desktop) / Left Track Line (Mobile) */}
          <div className="absolute top-8 bottom-8 left-6 md:left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-[#00f5a0] via-[#00d9ff] to-[#8b5cf6] opacity-40 pointer-events-none" />

          <div className="space-y-8 md:space-y-12 relative">
            {growthTimeline.map((milestone, index) => {
              const isEven = index % 2 === 0;
              const isCurrent = milestone.current;

              return (
                <div
                  key={milestone.year}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? "md:flex-row-reverse" : ""
                  } gap-6 md:gap-12 group`}
                >
                  {/* Timeline Node Marker */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-10">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center font-mono text-xs font-black transition-transform duration-300 group-hover:scale-110 shadow-lg ${
                        isCurrent
                          ? "bg-[#00f5a0] text-[#020706] ring-4 ring-[#00f5a0]/30 shadow-[0_0_25px_rgba(0,245,160,0.6)]"
                          : "liquid-glass border border-white/20 text-[#f8fafc]"
                      }`}
                    >
                      {milestone.year}
                    </div>
                  </div>

                  {/* Content Card (Flanking Left or Right on Desktop, Indented on Mobile) */}
                  <div className="ml-16 md:ml-0 md:w-1/2 flex flex-col">
                    <div
                      className={`p-6 sm:p-7 rounded-3xl liquid-glass border transition-all duration-300 shadow-xl ${
                        isCurrent
                          ? "border-[#00f5a0]/40 bg-[rgba(0,245,160,0.04)] shadow-[0_10px_35px_rgba(0,245,160,0.15)]"
                          : "border-white/10 hover:border-white/25"
                      } ${isEven ? "md:mr-10 md:text-right" : "md:ml-10 md:text-left"}`}
                    >
                      <div
                        className={`flex items-center gap-2 mb-2 ${
                          isEven ? "md:justify-end" : "justify-start"
                        }`}
                      >
                        {isCurrent ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#00f5a0]/15 text-[#00f5a0] border border-[#00f5a0]/30 text-[10px] font-mono font-bold uppercase tracking-wider">
                            <Rocket size={11} />
                            Active Mission
                          </span>
                        ) : (
                          <span className="font-mono text-[10px] text-[#66717d] uppercase tracking-wider">
                            Chapter // {milestone.year}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl sm:text-2xl font-black text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors">
                        {milestone.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#a7b0bb] mt-2.5 leading-relaxed font-normal">
                        {milestone.description}
                      </p>

                      {/* Milestone Artifact Visual Indicators */}
                      <div
                        className={`flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/5 ${
                          isEven ? "md:justify-end" : "justify-start"
                        }`}
                      >
                        {milestone.year === "2021" && (
                          <>
                            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 text-[#a7b0bb] border border-white/10">HTML5/CSS3</span>
                            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 text-[#a7b0bb] border border-white/10">Modern ES6+</span>
                          </>
                        )}
                        {milestone.year === "2022" && (
                          <>
                            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 text-[#00f5a0] border border-[#00f5a0]/20">WordPress Themes</span>
                            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 text-[#00d9ff] border border-[#00d9ff]/20">WooCommerce</span>
                            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 text-[#8b5cf6] border border-[#8b5cf6]/20">PHP &amp; MySQL</span>
                          </>
                        )}
                        {milestone.year === "2023" && (
                          <>
                            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 text-[#00d9ff] border border-[#00d9ff]/20">React &amp; Next.js</span>
                            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 text-[#8b5cf6] border border-[#8b5cf6]/20">Laravel REST APIs</span>
                            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 text-[#00f5a0] border border-[#00f5a0]/20">TypeScript</span>
                          </>
                        )}
                        {milestone.year === "2024" && (
                          <>
                            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 text-[#00f5a0] border border-[#00f5a0]/20">Meta Certified</span>
                            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 text-[#00d9ff] border border-[#00d9ff]/20">20+ Production Builds</span>
                            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 text-[#8b5cf6] border border-[#8b5cf6]/20">Open Source</span>
                          </>
                        )}
                        {milestone.year === "2025" && (
                          <>
                            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#00f5a0]/15 text-[#00f5a0] border border-[#00f5a0]/40 font-bold">Spatial Glass Architecture</span>
                            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 text-[#00d9ff] border border-[#00d9ff]/20">AI Integrations</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Empty balancing column for desktop alternating rhythm */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
