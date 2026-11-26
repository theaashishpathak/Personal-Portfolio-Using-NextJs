import React from "react";
import { Globe, MapPin, ArrowRight, Sparkles } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import GlassButton from "@/components/ui/GlassButton";

export default function ContactMap() {
  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl bg-[rgba(8,20,18,0.7)] backdrop-blur-2xl border border-white/15 p-8 sm:p-12 overflow-hidden shadow-2xl">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[radial-gradient(circle,rgba(0,217,255,0.12)_0%,transparent_70%)] pointer-events-none -z-10" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 flex flex-col items-start gap-4">
              <SectionLabel label="MY LOCATION" variant="green" />
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#f8fafc]">
                Based in India <br />
                <span className="gradient-text-green-cyan">
                  Working Worldwide
                </span>
              </h2>
              <p className="text-sm text-[#a7b0bb] leading-relaxed max-w-lg">
                I&apos;m currently based in India, but I collaborate with
                founders, agencies, and companies across North America, Europe,
                Asia, and worldwide. Time zones are just numbers when
                there&apos;s a great idea!
              </p>

              <div className="pt-2">
                <GlassButton
                  href="https://maps.google.com/?q=India"
                  variant="secondary"
                  size="md"
                  icon={<ArrowRight size={15} />}
                >
                  View on Maps
                </GlassButton>
              </div>
            </div>

            {/* Right Spatial Map Visualization */}
            <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
              <div className="relative w-full aspect-[16/9] max-h-72 rounded-2xl bg-[rgba(4,12,10,0.8)] border border-white/10 p-6 flex items-center justify-center overflow-hidden">
                {/* Simulated Stylized Grid World Network */}
                <div className="absolute inset-0 bg-spatial-grid opacity-40" />

                {/* Concentric Signal Rings from India Pin */}
                <div className="relative flex items-center justify-center">
                  <span className="absolute w-24 h-24 rounded-full bg-[#00f5a0]/15 animate-ping" />
                  <span className="absolute w-14 h-14 rounded-full bg-[#00d9ff]/25" />

                  {/* Glowing Location Pin Card */}
                  <div className="relative z-10 px-4 py-2.5 rounded-2xl bg-[rgba(8,20,18,0.9)] backdrop-blur-xl border border-[#00f5a0]/40 shadow-xl flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-[#00f5a0]/20 text-[#00f5a0]">
                      <MapPin size={16} />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-bold text-[#f8fafc]">India</p>
                      <p className="text-[10px] font-mono text-[#00f5a0]">
                        (GMT +5:30)
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3D Globe Ornament Top Right */}
                <div className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 border border-white/10 text-[#00d9ff]">
                  <Globe size={20} />
                </div>
              </div>

              {/* Annotation */}
              <div className="mt-4 flex items-center gap-2 text-xs font-serif italic text-[#a7b0bb]">
                <Sparkles size={13} className="text-[#00f5a0]" />
                <span>Different Locations &bull; Same Passion ✍️</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
