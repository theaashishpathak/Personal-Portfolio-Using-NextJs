import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Code2, Globe, Zap, ShieldCheck, ShoppingCart, Check } from "lucide-react";
import { servicesData } from "@/data/services";

export default function HomeServicesPreview() {
  const dominantService = servicesData[0]; // WordPress Development
  const serviceTwo = servicesData[2];       // Custom Web Dev
  const serviceThree = servicesData[4];     // Performance & SEO
  const serviceFour = servicesData[5];      // Maintenance & Support

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        
        {/* Editorial Section Header: Varied treatment (03 // DIGITAL WORKSHOP) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
          <div className="flex flex-col items-start gap-2.5">
            <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#8b5cf6] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#8b5cf6]" />
              <span>03 // DIGITAL WORKSHOP</span>
            </div>
            
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#f8fafc] uppercase leading-[0.95]">
              Crafting Real <br />
              <span className="gradient-text-green-cyan">Solutions.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
            <p className="text-sm text-[#a7b0bb] max-w-sm md:text-right">
              From bespoke CMS architectures to high-concurrency web apps, built with speed and precision.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full liquid-glass hover:bg-[#00f5a0] text-[#f8fafc] hover:text-[#020706] border border-white/15 hover:border-[#00f5a0] text-xs font-bold transition-all duration-300 shadow-md select-none"
            >
              <span>Explore Workshop</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Asymmetric Workshop Bento Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Dominant Workshop Service: WordPress & eCommerce (6 cols on LG) */}
          <div className="lg:col-span-6 rounded-[32px] liquid-glass border border-white/15 p-8 sm:p-10 flex flex-col justify-between group hover:border-[#00f5a0]/50 transition-all duration-300 shadow-2xl relative overflow-hidden">
            {/* Ambient inner glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(circle,rgba(0,245,160,0.1)_0%,transparent_70%)] pointer-events-none -z-10" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3.5 rounded-2xl bg-[#00f5a0]/15 text-[#00f5a0] border border-[#00f5a0]/30 group-hover:scale-110 transition-transform">
                  <Globe size={28} />
                </div>
                <span className="px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-bold text-[#00f5a0] uppercase">
                  Primary Specialty
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors leading-tight">
                {dominantService.title} &amp; WooCommerce
              </h3>

              <p className="text-sm text-[#a7b0bb] mt-3 leading-relaxed">
                {dominantService.description}
              </p>

              {/* Workflow Highlights Checklist */}
              <div className="mt-6 space-y-2.5">
                {dominantService.highlights?.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-xs text-[#f8fafc] font-medium">
                    <Check size={14} className="text-[#00f5a0] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mt-6">
                {dominantService.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#a7b0bb]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-mono text-[#66717d]">
                TAILORED DEPLOYMENT
              </span>
              <Link
                href="/services#wordpress-dev"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00f5a0] hover:text-[#2dfcb7] transition-colors"
              >
                <span>Read Workshop Specs</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          {/* Right Column: 3 Medium & Supporting Services (6 cols on LG) */}
          <div className="lg:col-span-6 flex flex-col gap-5 justify-between">
            
            {/* Service 2: Custom Web Development */}
            <div className="rounded-[24px] liquid-glass border border-white/15 p-6 sm:p-7 flex flex-col justify-between group hover:border-[#00d9ff]/40 transition-all duration-300 shadow-xl flex-1">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-[#00d9ff]/15 text-[#00d9ff] border border-[#00d9ff]/30 group-hover:scale-110 transition-transform">
                    <Code2 size={22} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#f8fafc] group-hover:text-[#00d9ff] transition-colors">
                      {serviceTwo.title}
                    </h4>
                    <p className="text-xs text-[#a7b0bb] mt-1 leading-relaxed max-w-md">
                      {serviceTwo.description}
                    </p>
                  </div>
                </div>
                <Link
                  href="/services#custom-web-dev"
                  className="p-2 text-[#66717d] group-hover:text-[#00d9ff] transition-colors shrink-0"
                >
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>

            {/* Service 3: Performance & Technical SEO */}
            <div className="rounded-[24px] liquid-glass border border-white/15 p-6 sm:p-7 flex flex-col justify-between group hover:border-[#8b5cf6]/40 transition-all duration-300 shadow-xl flex-1">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-[#8b5cf6]/15 text-[#8b5cf6] border border-[#8b5cf6]/30 group-hover:scale-110 transition-transform">
                    <Zap size={22} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#f8fafc] group-hover:text-[#8b5cf6] transition-colors">
                      {serviceThree.title}
                    </h4>
                    <p className="text-xs text-[#a7b0bb] mt-1 leading-relaxed max-w-md">
                      {serviceThree.description}
                    </p>
                  </div>
                </div>
                <Link
                  href="/services#performance-seo"
                  className="p-2 text-[#66717d] group-hover:text-[#8b5cf6] transition-colors shrink-0"
                >
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>

            {/* Service 4: Maintenance & 24/7 Security */}
            <div className="rounded-[24px] liquid-glass border border-white/15 p-6 sm:p-7 flex flex-col justify-between group hover:border-[#00f5a0]/40 transition-all duration-300 shadow-xl flex-1">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-[#00f5a0]/15 text-[#00f5a0] border border-[#00f5a0]/30 group-hover:scale-110 transition-transform">
                    <ShieldCheck size={22} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors">
                      {serviceFour.title}
                    </h4>
                    <p className="text-xs text-[#a7b0bb] mt-1 leading-relaxed max-w-md">
                      {serviceFour.description}
                    </p>
                  </div>
                </div>
                <Link
                  href="/services#maintenance-support"
                  className="p-2 text-[#66717d] group-hover:text-[#00f5a0] transition-colors shrink-0"
                >
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
