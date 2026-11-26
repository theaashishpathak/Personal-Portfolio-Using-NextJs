import React from "react";
import Link from "next/link";
import { ArrowRight, Code2, Layers, Cpu, Wrench, Quote, BookOpen, Sparkles } from "lucide-react";

export default function HomeAboutPreview() {
  const capabilities = [
    { title: "Clean Code", icon: <Code2 className="text-[#00f5a0]" size={20} /> },
    { title: "Scalable Solutions", icon: <Layers className="text-[#00d9ff]" size={20} /> },
    { title: "Modern Technologies", icon: <Cpu className="text-[#8b5cf6]" size={20} /> },
    { title: "Problem Solver", icon: <Wrench className="text-[#00f5a0]" size={20} /> }
  ];

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        
        {/* Editorial Section Header */}
        <div className="flex items-center gap-3 font-mono text-xs font-bold tracking-widest text-[#00d9ff] uppercase border-b border-white/5 pb-4">
          <span className="w-2 h-2 rounded-full bg-[#00d9ff]" />
          <span>02 // IDENTITY &amp; PHILOSOPHY</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: Identity Block (4 cols on LG) */}
          <div className="lg:col-span-4 rounded-[32px] liquid-glass border border-white/15 p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="flex flex-col items-start gap-3">
              <span className="text-xs font-mono font-bold text-[#00f5a0] tracking-wider uppercase">
                Behind the Screen
              </span>
              
              <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-[#f8fafc] leading-[0.95] uppercase">
                More Than <br />
                Just <span className="gradient-text-green-cyan">Code.</span>
              </h2>
              
              <p className="text-sm text-[#a7b0bb] leading-relaxed mt-2 font-normal">
                I&apos;m Aashish Pathak, a software developer driven by curiosity and the thrill
                of turning complex business concepts into clean, reliable, and production-ready
                web platforms.
              </p>
              
              <p className="text-xs text-[#66717d] leading-relaxed">
                Specialized in custom WordPress architecture, WooCommerce workflows, and modern
                React/Next.js systems with zero bloat.
              </p>
            </div>

            <div className="pt-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#00f5a0] hover:bg-[#2dfcb7] text-[#020706] text-xs font-black transition-all duration-300 shadow-[0_0_25px_rgba(0,245,160,0.35)] select-none cursor-pointer"
              >
                <span>Read Full Story</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Middle Column: 4 Capability Pillars (3 cols on LG) */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            {capabilities.map((cap) => (
              <div
                key={cap.title}
                className="p-5 rounded-2xl liquid-glass border border-white/15 hover:border-[#00f5a0]/40 transition-all duration-300 flex items-center gap-4 group shadow-md"
              >
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                  {cap.icon}
                </div>
                <span className="text-sm font-bold text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors">
                  {cap.title}
                </span>
              </div>
            ))}
          </div>

          {/* Right Column: Quote & Intellectual Fuel Bookshelf (5 cols on LG) */}
          <div className="lg:col-span-5 relative rounded-[32px] overflow-hidden border border-white/15 p-7 sm:p-8 flex flex-col justify-between liquid-glass shadow-2xl bg-[rgba(6,18,15,0.7)]">
            
            {/* Top: Quote block */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-2xl bg-[#00f5a0]/15 text-[#00f5a0] border border-[#00f5a0]/30">
                  <Quote size={20} />
                </div>
                <span className="font-mono text-[10px] text-[#66717d] uppercase tracking-wider">
                  ENGINEERING PHILOSOPHY
                </span>
              </div>

              <blockquote className="text-base sm:text-lg font-medium text-[#f8fafc] italic leading-relaxed">
                &ldquo;Good software is not just about code, it&apos;s about solving real problems and creating value.&rdquo;
              </blockquote>

              <p className="mt-2.5 text-xs font-mono font-bold text-[#00f5a0] tracking-wider uppercase">
                &mdash; AASHISH PATHAK
              </p>
            </div>

            {/* Middle: 2 Books that shaped thinking */}
            <div className="my-5 pt-4 border-t border-white/10">
              <p className="text-[11px] font-mono text-[#a7b0bb] uppercase tracking-wider mb-3 flex items-center gap-2">
                <BookOpen size={13} className="text-[#00d9ff]" />
                <span>Books that shaped my thinking:</span>
              </p>

              <div className="grid grid-cols-2 gap-3">
                {/* Book 1 */}
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#00f5a0]/40 transition-all flex flex-col justify-between group">
                  <div>
                    <span className="text-[9px] font-mono text-[#00f5a0] uppercase tracking-wider">Core Craft</span>
                    <h5 className="text-xs font-bold text-[#f8fafc] mt-1 group-hover:text-[#00f5a0] transition-colors leading-tight">
                      Clean Code
                    </h5>
                    <p className="text-[10px] text-[#66717d] mt-0.5">Robert C. Martin</p>
                  </div>
                  <div className="mt-2.5 flex items-center gap-1 text-[10px] text-yellow-400">
                    <span>★</span>
                    <span className="font-mono text-[#a7b0bb]">4.8 / 5</span>
                  </div>
                </div>

                {/* Book 2 */}
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#00d9ff]/40 transition-all flex flex-col justify-between group">
                  <div>
                    <span className="text-[9px] font-mono text-[#00d9ff] uppercase tracking-wider">Pragmatic</span>
                    <h5 className="text-xs font-bold text-[#f8fafc] mt-1 group-hover:text-[#00d9ff] transition-colors leading-tight">
                      Pragmatic Dev
                    </h5>
                    <p className="text-[10px] text-[#66717d] mt-0.5">Hunt &amp; Thomas</p>
                  </div>
                  <div className="mt-2.5 flex items-center gap-1 text-[10px] text-yellow-400">
                    <span>★</span>
                    <span className="font-mono text-[#a7b0bb]">4.9 / 5</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom: Signature Tag */}
            <div className="pt-2 flex items-center justify-between text-xs font-mono">
              <span className="text-[#66717d]">CONTINUOUS EDUCATION</span>
              <span className="font-handwriting text-sm text-[#00d9ff]">
                Big Dreams &bull; Small Steps
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
