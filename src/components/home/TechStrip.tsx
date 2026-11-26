import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { coreTechnologies } from "@/data/skills";

export default function TechStrip() {
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-2xl bg-[rgba(8,20,18,0.7)] backdrop-blur-xl border border-white/10 p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          {/* Tech Badges List */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6 flex-grow">
            {coreTechnologies.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#a7b0bb] hover:text-[#00f5a0] transition-colors group cursor-default"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#00f5a0]/40 group-hover:bg-[#00f5a0] transition-colors" />
                <span>{tech.name}</span>
              </div>
            ))}
          </div>

          {/* Right Action / Status */}
          <Link
            href="/about"
            className="shrink-0 flex items-center gap-2 text-xs font-bold text-[#00f5a0] hover:text-[#2bfab3] bg-[#00f5a0]/10 border border-[#00f5a0]/25 px-4 py-2 rounded-full transition-all duration-300"
          >
            <span>Always learning • Always building</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
