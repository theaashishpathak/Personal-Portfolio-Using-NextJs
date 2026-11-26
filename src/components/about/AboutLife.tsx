import React from "react";
import { Headphones, FileText, Plane, Gamepad2, Camera } from "lucide-react";
import { outsideOfWork } from "@/data/skills";

export default function AboutLife() {
  const icons = [
    <Headphones key="1" className="text-[#00f5a0]" size={22} />,
    <FileText key="2" className="text-[#00d9ff]" size={22} />,
    <Plane key="3" className="text-[#8b5cf6]" size={22} />,
    <Gamepad2 key="4" className="text-[#00f5a0]" size={22} />,
    <Camera key="5" className="text-[#00d9ff]" size={22} />
  ];

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
          <div className="flex flex-col items-start gap-2.5">
            <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#00d9ff] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#00d9ff]" />
              <span>05 // LIFE OUTSIDE CODE</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#f8fafc] uppercase leading-[0.95]">
              Human Elements <br />
              <span className="gradient-text-green-cyan">&amp; Perspective.</span>
            </h2>
          </div>

          <p className="text-sm text-[#a7b0bb] max-w-sm md:text-right font-normal">
            When I step away from the keyboard, curiosity continues in other forms: sonic focus playlists, tech explorations, and outdoor resets.
          </p>
        </div>

        {/* Asymmetric Personal Mosaic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 items-stretch">
          
          {/* Card 1: Music (4 cols) */}
          <div className="lg:col-span-4 p-7 rounded-[28px] liquid-glass border border-white/10 hover:border-[#00f5a0]/40 transition-all duration-300 flex flex-col justify-between group shadow-lg">
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-2xl bg-[#00f5a0]/15 border border-[#00f5a0]/30 group-hover:scale-110 transition-transform">
                {icons[0]}
              </div>
              <span className="text-[10px] font-mono text-[#00f5a0] tracking-wider uppercase">Focus Flow</span>
            </div>
            <div className="mt-6">
              <h4 className="text-xl font-bold text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors">
                {outsideOfWork[0].title}
              </h4>
              <p className="text-xs sm:text-sm text-[#a7b0bb] mt-2 leading-relaxed">
                {outsideOfWork[0].description}
              </p>
            </div>
          </div>

          {/* Card 2: Tech Blogs & Deep Work (4 cols) */}
          <div className="lg:col-span-4 p-7 rounded-[28px] liquid-glass border border-white/10 hover:border-[#00d9ff]/40 transition-all duration-300 flex flex-col justify-between group shadow-lg">
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-2xl bg-[#00d9ff]/15 border border-[#00d9ff]/30 group-hover:scale-110 transition-transform">
                {icons[1]}
              </div>
              <span className="text-[10px] font-mono text-[#00d9ff] tracking-wider uppercase">Intellectual Fuel</span>
            </div>
            <div className="mt-6">
              <h4 className="text-xl font-bold text-[#f8fafc] group-hover:text-[#00d9ff] transition-colors">
                {outsideOfWork[1].title}
              </h4>
              <p className="text-xs sm:text-sm text-[#a7b0bb] mt-2 leading-relaxed">
                {outsideOfWork[1].description}
              </p>
            </div>
          </div>

          {/* Card 3: Travel & Perspective (4 cols) */}
          <div className="lg:col-span-4 p-7 rounded-[28px] liquid-glass border border-white/10 hover:border-[#8b5cf6]/40 transition-all duration-300 flex flex-col justify-between group shadow-lg">
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-2xl bg-[#8b5cf6]/15 border border-[#8b5cf6]/30 group-hover:scale-110 transition-transform">
                {icons[2]}
              </div>
              <span className="text-[10px] font-mono text-[#8b5cf6] tracking-wider uppercase">Exploration</span>
            </div>
            <div className="mt-6">
              <h4 className="text-xl font-bold text-[#f8fafc] group-hover:text-[#8b5cf6] transition-colors">
                {outsideOfWork[2].title}
              </h4>
              <p className="text-xs sm:text-sm text-[#a7b0bb] mt-2 leading-relaxed">
                {outsideOfWork[2].description}
              </p>
            </div>
          </div>

          {/* Card 4: Gaming & Strategy (6 cols) */}
          <div className="lg:col-span-6 p-7 rounded-[28px] liquid-glass border border-white/10 hover:border-[#00f5a0]/40 transition-all duration-300 flex flex-col justify-between group shadow-lg">
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-2xl bg-[#00f5a0]/15 border border-[#00f5a0]/30 group-hover:scale-110 transition-transform">
                {icons[3]}
              </div>
              <span className="text-[10px] font-mono text-[#00f5a0] tracking-wider uppercase">Strategic Reflexes</span>
            </div>
            <div className="mt-6">
              <h4 className="text-xl font-bold text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors">
                {outsideOfWork[3].title}
              </h4>
              <p className="text-xs sm:text-sm text-[#a7b0bb] mt-2 leading-relaxed">
                {outsideOfWork[3].description}
              </p>
            </div>
          </div>

          {/* Card 5: Photography & Visual Design (6 cols) */}
          <div className="lg:col-span-6 p-7 rounded-[28px] liquid-glass border border-white/10 hover:border-[#00d9ff]/40 transition-all duration-300 flex flex-col justify-between group shadow-lg">
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-2xl bg-[#00d9ff]/15 border border-[#00d9ff]/30 group-hover:scale-110 transition-transform">
                {icons[4]}
              </div>
              <span className="text-[10px] font-mono text-[#00d9ff] tracking-wider uppercase">Visual Geometry</span>
            </div>
            <div className="mt-6">
              <h4 className="text-xl font-bold text-[#f8fafc] group-hover:text-[#00d9ff] transition-colors">
                {outsideOfWork[4].title}
              </h4>
              <p className="text-xs sm:text-sm text-[#a7b0bb] mt-2 leading-relaxed">
                {outsideOfWork[4].description}
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
