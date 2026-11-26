import React from "react";
import { ArrowUpRight, ArrowRight, Award } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { certificationsData } from "@/data/achievements";

export default function AchievementsCerts() {
  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col items-start gap-3">
            <SectionLabel label="CERTIFICATIONS" variant="green" />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#f8fafc]">
              My Certifications
            </h2>
            <p className="text-sm sm:text-base text-[#a7b0bb] max-w-xl">
              Courses and verified credentials that have strengthened my core
              engineering skills and architectural discipline.
            </p>
          </div>

          <a
            href="https://linkedin.com/in/aashish-pathak"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[rgba(8,20,18,0.7)] hover:bg-[#00f5a0] text-[#f8fafc] hover:text-[#020706] border border-white/15 hover:border-[#00f5a0] text-xs font-bold transition-all duration-300 shadow-md select-none shrink-0"
          >
            <span>View All Credentials</span>
            <ArrowRight size={15} />
          </a>
        </div>

        {/* 5 Cert Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {certificationsData.map((cert) => (
            <div
              key={cert.id}
              className="p-6 rounded-3xl bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#00f5a0]">
                    <Award size={20} />
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#a7b0bb]">
                    {cert.year}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors leading-snug">
                  {cert.title}
                </h3>

                <p className="text-[11px] font-semibold text-[#00d9ff] mt-2">
                  {cert.issuer}
                </p>

                <p className="text-xs text-[#a7b0bb] mt-2 line-clamp-3 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              {cert.verifyUrl && (
                <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] text-[#66717d]">Verified</span>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#a7b0bb] hover:text-[#00f5a0] transition-colors"
                    aria-label={`Verify ${cert.title}`}
                  >
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
