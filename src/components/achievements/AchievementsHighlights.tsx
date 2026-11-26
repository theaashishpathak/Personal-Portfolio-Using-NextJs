import React from "react";
import { GraduationCap, Code2, FileText, Users, Star } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";

export default function AchievementsHighlights() {
  const highlights = [
    {
      value: "3+",
      label: "Years of Experience",
      icon: <GraduationCap className="text-[#00f5a0]" size={24} />
    },
    {
      value: "20+",
      label: "Projects Completed",
      icon: <Code2 className="text-[#00d9ff]" size={24} />
    },
    {
      value: "10+",
      label: "Certifications & Courses",
      icon: <FileText className="text-[#8b5cf6]" size={24} />
    },
    {
      value: "5+",
      label: "Hackathons & Events",
      icon: <Users className="text-[#00f5a0]" size={24} />
    },
    {
      value: "100%",
      label: "Continuous Learning",
      icon: <Star className="text-yellow-400" size={24} />
    }
  ];

  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col items-start gap-3">
          <SectionLabel label="KEY HIGHLIGHTS" variant="green" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#f8fafc]">
            Quick Highlights
          </h2>
          <p className="text-sm sm:text-base text-[#a7b0bb] max-w-xl">
            A snapshot of what I&apos;ve achieved so far in my engineering journey.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="p-6 rounded-3xl bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col items-center text-center justify-between gap-4 group"
            >
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>

              <div>
                <span className="text-2xl sm:text-3xl font-black text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors">
                  {item.value}
                </span>
                <p className="text-xs font-semibold text-[#a7b0bb] mt-1.5 leading-snug">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
