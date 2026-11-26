import React from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import { growthTimeline } from "@/data/achievements";
import { ArrowRight, Sparkles } from "lucide-react";

export default function AchievementsTimeline() {
  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col items-start gap-3">
            <SectionLabel label="MY JOURNEY" variant="green" />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#f8fafc]">
              A Timeline of Growth
            </h2>
            <p className="text-sm sm:text-base text-[#a7b0bb] max-w-xl">
              Key milestones that have shaped my journey and continuous
              evolution as a developer.
            </p>
          </div>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[rgba(8,20,18,0.7)] hover:bg-[#00f5a0] text-[#f8fafc] hover:text-[#020706] border border-white/15 hover:border-[#00f5a0] text-xs font-bold transition-all duration-300 shadow-md select-none shrink-0"
          >
            <span>View Full Timeline</span>
            <ArrowRight size={15} />
          </a>
        </div>

        {/* 5 Milestone Cards connected with a horizontal line */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {growthTimeline.map((item) => (
            <div
              key={item.year}
              className="p-5 rounded-3xl bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border border-white/10 hover:border-[#00f5a0]/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-black font-mono text-[#00f5a0] px-3 py-1 rounded-full bg-[#00f5a0]/10 border border-[#00f5a0]/30">
                    {item.year}
                  </span>
                  <div
                    className={`w-2 h-2 rounded-full ${
                      item.current
                        ? "bg-[#00d9ff] animate-ping"
                        : "bg-[#00f5a0]"
                    }`}
                  />
                </div>

                <h3 className="text-base font-bold text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-[#a7b0bb] mt-2.5 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {item.current && (
                <div className="mt-4 pt-3 border-t border-white/5 text-[10px] font-bold text-[#00d9ff] uppercase tracking-wider">
                  Active Mission
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Annotation */}
        <div className="flex items-center justify-end gap-2 text-xs font-serif italic text-[#a7b0bb]">
          <Sparkles size={14} className="text-[#00f5a0]" />
          <span>Still Learning... Still Building... ✍️</span>
        </div>
      </div>
    </section>
  );
}
