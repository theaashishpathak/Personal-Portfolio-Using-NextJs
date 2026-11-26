import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Code2,
  ExternalLink,
} from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import TechBadge from "@/components/ui/TechBadge";
import { projectsData } from "@/data/projects";

export default function FeaturedProjects() {
  const leadProject = projectsData[0]; // Healthcare Booking
  const projectTwo = projectsData[1]; // Music Store
  const projectThree = projectsData[2]; // Personal Portfolio
  const projectFour = projectsData[3]; // NewsPilot

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col items-start gap-3">
            <SectionLabel label="FEATURED PROJECTS" variant="green" />
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#f8fafc]">
              Real Projects. <br />
              <span className="gradient-text-green-cyan">Real Results.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#a7b0bb] max-w-xl">
              A curated selection of work showcasing end-to-end architecture,
              performance engineering, and scalable full-stack development.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full liquid-glass hover:bg-[#00f5a0] text-[#f8fafc] hover:text-[#020706] border border-white/15 hover:border-[#00f5a0] text-xs font-bold transition-all duration-300 shadow-md select-none shrink-0"
          >
            <span>View All Projects</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Bento Grid Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Card 1: Dominant Featured Lead (7 cols on LG) */}
          <div className="lg:col-span-7 rounded-3xl liquid-glass border border-white/15 p-6 sm:p-8 flex flex-col justify-between group hover:border-[#00f5a0]/50 transition-all duration-300 shadow-xl">
            <div>
              {/* Category & Featured Badge */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00f5a0] text-[#020706] text-[11px] font-black tracking-wide shadow-md">
                  <Sparkles size={12} />
                  <span>FEATURED CASE STUDY</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-bold text-[#00f5a0]">
                  {leadProject.category}
                </span>
              </div>

              {/* Large Image Showcase */}
              <div className="relative w-full h-56 sm:h-72 rounded-2xl overflow-hidden bg-[#040c0a] border border-white/10 mb-6">
                <Image
                  src={leadProject.image}
                  alt={leadProject.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020706] via-transparent to-transparent opacity-60" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors leading-tight">
                {leadProject.title}
              </h3>

              <p className="text-sm text-[#a7b0bb] mt-3 leading-relaxed">
                {leadProject.fullDescription || leadProject.description}
              </p>

              {/* Metrics Highlight */}
              {leadProject.metrics && (
                <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/5 text-xs font-semibold text-[#00d9ff] flex items-center gap-2">
                  <Code2 size={16} />
                  <span>{leadProject.metrics}</span>
                </div>
              )}

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5 mt-5">
                {leadProject.tags.map((tag) => (
                  <TechBadge key={tag} name={tag} size="sm" />
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-bold text-[#66717d]">
                Role: {leadProject.role}
              </span>

              <a
                href={leadProject.liveUrl || `/projects#${leadProject.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00f5a0] hover:bg-[#2cfbb5] text-[#020706] text-xs font-extrabold transition-all duration-200 shadow-md"
              >
                <span>Live Demo</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* Right Column: Stacked Bento Cards (5 cols on LG) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Card 2: Music Store */}
            <div className="rounded-3xl liquid-glass border border-white/15 p-6 flex flex-col justify-between group hover:border-[#00d9ff]/50 transition-all duration-300 shadow-lg flex-1">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#00d9ff]/15 border border-[#00d9ff]/30 text-[11px] font-bold text-[#00d9ff]">
                    {projectTwo.category}
                  </span>
                  <a
                    href={projectTwo.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-full text-[#a7b0bb] hover:text-[#00d9ff] transition-colors"
                  >
                    <ArrowUpRight size={17} />
                  </a>
                </div>

                <div className="relative w-full h-36 rounded-xl overflow-hidden bg-[#040c0a] border border-white/10 mb-4">
                  <Image
                    src={projectTwo.image}
                    alt={projectTwo.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <h4 className="text-lg font-bold text-[#f8fafc] group-hover:text-[#00d9ff] transition-colors">
                  {projectTwo.title}
                </h4>

                <p className="text-xs text-[#a7b0bb] mt-1.5 line-clamp-2 leading-relaxed">
                  {projectTwo.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-3">
                  {projectTwo.tags.slice(0, 3).map((tag) => (
                    <TechBadge key={tag} name={tag} size="sm" />
                  ))}
                </div>
              </div>
            </div>

            {/* Card 3: Personal Portfolio */}
            <div className="rounded-3xl liquid-glass border border-white/15 p-6 flex flex-col justify-between group hover:border-[#8b5cf6]/50 transition-all duration-300 shadow-lg flex-1">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#8b5cf6]/15 border border-[#8b5cf6]/30 text-[11px] font-bold text-[#a78bfa]">
                    {projectThree.category}
                  </span>
                  <a
                    href={projectThree.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-full text-[#a7b0bb] hover:text-[#a78bfa] transition-colors"
                  >
                    <ArrowUpRight size={17} />
                  </a>
                </div>

                <div className="relative w-full h-36 rounded-xl overflow-hidden bg-[#040c0a] border border-white/10 mb-4">
                  <Image
                    src={projectThree.image}
                    alt={projectThree.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <h4 className="text-lg font-bold text-[#f8fafc] group-hover:text-[#a78bfa] transition-colors">
                  {projectThree.title}
                </h4>

                <p className="text-xs text-[#a7b0bb] mt-1.5 line-clamp-2 leading-relaxed">
                  {projectThree.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-3">
                  {projectThree.tags.slice(0, 3).map((tag) => (
                    <TechBadge key={tag} name={tag} size="sm" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 4: Horizontal Banner Migration Project */}
        <div className="rounded-3xl liquid-glass border border-white/15 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-[#00f5a0]/40 transition-all duration-300 shadow-xl">
          <div className="flex items-center gap-6 max-w-2xl">
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-[#040c0a] border border-white/10 shrink-0">
              <Image
                src={projectFour.image}
                alt={projectFour.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div>
              <span className="px-3 py-1 rounded-full bg-[#ea580c]/15 border border-[#ea580c]/30 text-[10px] font-bold text-[#ea580c] uppercase">
                {projectFour.category} Enterprise Case
              </span>
              <h4 className="text-xl font-bold text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors mt-2">
                {projectFour.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#a7b0bb] mt-1.5 leading-relaxed">
                {projectFour.description}
              </p>
            </div>
          </div>

          <Link
            href="/projects#newspilot-migration"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-[#00f5a0] text-[#f8fafc] hover:text-[#020706] border border-white/10 text-xs font-bold transition-all duration-200 shrink-0"
          >
            <span>Explore Case Study</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
