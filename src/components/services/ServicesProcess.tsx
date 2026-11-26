import React from "react";
import {
  Lightbulb,
  FileText,
  Code2,
  Cog,
  Rocket,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { processSteps } from "@/data/services";

export default function ServicesProcess() {
  const icons = [
    <Lightbulb key="1" className="text-yellow-400" size={24} />,
    <FileText key="2" className="text-[#00d9ff]" size={24} />,
    <Code2 key="3" className="text-[#00f5a0]" size={24} />,
    <Cog key="4" className="text-[#8b5cf6]" size={24} />,
    <Rocket key="5" className="text-pink-400" size={24} />,
  ];

  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col items-start gap-3">
          <SectionLabel label="HOW I WORK" variant="green" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#f8fafc]">
            A{" "}
            <span className="gradient-text-green-cyan">
              Simple &amp; Transparent
            </span>{" "}
            Process
          </h2>
          <p className="text-sm sm:text-base text-[#a7b0bb] max-w-xl">
            From idea to launch, I follow a disciplined engineering process to
            ensure reliable, high-impact outcomes.
          </p>
        </div>

        {/* 5 Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {processSteps.map((step, idx) => (
            <div
              key={step.step}
              className="p-6 rounded-3xl bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border border-white/10 hover:border-[#00f5a0]/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {icons[idx]}
                  </div>
                  <span className="text-sm font-mono font-black text-[#00f5a0]">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors">
                  {step.title}
                </h3>

                <p className="text-xs text-[#a7b0bb] mt-2 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {idx < 4 && (
                <div className="hidden lg:flex justify-end pt-4 text-[#66717d]">
                  <ArrowRight size={14} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Annotation */}
        <div className="flex items-center justify-end gap-2 text-xs font-serif italic text-[#a7b0bb]">
          <Sparkles size={14} className="text-[#00f5a0]" />
          <span>From Idea to Impact ✍️</span>
        </div>
      </div>
    </section>
  );
}
