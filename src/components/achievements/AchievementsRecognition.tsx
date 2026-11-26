import React from "react";
import { Trophy, Users, Github, Star, Sparkles } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { recognitionData } from "@/data/achievements";

export default function AchievementsRecognition() {
  const icons = [
    <Trophy key="1" className="text-yellow-400" size={22} />,
    <Users key="2" className="text-[#00d9ff]" size={22} />,
    <Github key="3" className="text-[#8b5cf6]" size={22} />,
    <Star key="4" className="text-[#00f5a0]" size={22} />
  ];

  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col items-start gap-3">
          <SectionLabel label="RECOGNITION" variant="green" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#f8fafc]">
            Achievements &amp; Recognition
          </h2>
          <p className="text-sm sm:text-base text-[#a7b0bb] max-w-xl">
            Milestones, collaborative hackathons, and community contributions that inspire
            ongoing growth.
          </p>
        </div>

        {/* 4 Recognition Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recognitionData.map((item, idx) => (
            <div
              key={item.id}
              className="p-6 rounded-3xl bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {icons[idx]}
                  </div>
                  <span className="text-xs font-mono font-bold text-[#a7b0bb]">
                    {item.year}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-[#a7b0bb] mt-2.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quote Accent */}
        <div className="flex items-center justify-end gap-2 text-xs font-serif italic text-[#a7b0bb]">
          <Sparkles size={14} className="text-[#00f5a0]" />
          <span>&ldquo;Recognition is motivation to do more.&rdquo;</span>
        </div>
      </div>
    </section>
  );
}
