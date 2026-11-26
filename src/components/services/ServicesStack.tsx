import React from "react";
import { Sparkles } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { coreTechnologies } from "@/data/skills";

export default function ServicesStack() {
  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col items-start gap-3">
          <SectionLabel label="TECHNOLOGIES I WORK WITH" variant="green" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#f8fafc]">
            Tools of the Trade
          </h2>
          <p className="text-sm sm:text-base text-[#a7b0bb] max-w-xl">
            Battle-tested frameworks, languages, and development environments I
            use daily.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {coreTechnologies.map((tech) => (
            <div
              key={tech.name}
              className="p-5 rounded-2xl bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border border-white/10 hover:border-[#00f5a0]/40 transition-all duration-300 flex flex-col items-center text-center justify-center gap-2 group"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xs font-black text-[#00f5a0] group-hover:scale-110 transition-transform">
                {tech.name.substring(0, 2).toUpperCase()}
              </div>
              <span className="text-xs font-bold text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        {/* Annotation */}
        <div className="flex items-center justify-end gap-2 text-xs font-serif italic text-[#a7b0bb]">
          <Sparkles size={14} className="text-[#00f5a0]" />
          <span>Tools I Love to Work With ✍️</span>
        </div>
      </div>
    </section>
  );
}
