"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Search, ArrowUpRight, Github, Lock, Sparkles, RotateCw, Code2, Layers } from "lucide-react";
import { projectsData } from "@/data/projects";
import { ProjectCategory } from "@/types/portfolio";
import TechBadge from "@/components/ui/TechBadge";

const categories: ProjectCategory[] = [
  "All",
  "WordPress",
  "React",
  "Next.js",
  "Laravel",
  "Plugins",
  "Other"
];

export default function ProjectsGallery() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"latest" | "featured">("latest");
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" ||
        project.category === selectedCategory ||
        (selectedCategory === "Plugins" && project.tags.includes("Plugin"));

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.tags.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const sortedProjects = useMemo(() => {
    if (sortBy === "featured") {
      return [...filteredProjects].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return filteredProjects;
  }, [filteredProjects, sortBy]);

  const visibleProjects = sortedProjects.slice(0, visibleCount);

  return (
    <section id="project-gallery" className="w-full py-16 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        
        {/* Controls: Search Bar + Filter Pills + Sort */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 p-4 sm:p-5 rounded-[28px] liquid-glass border border-white/10 shadow-lg">
          {/* Search Box */}
          <div className="relative w-full lg:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#66717d]" size={18} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search product archive..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm text-[#f8fafc] placeholder-[#66717d] focus:outline-none focus:border-[#00f5a0]/50 transition-colors"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full lg:w-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setVisibleCount(6);
                }}
                className={`px-4 py-2 rounded-full text-xs font-mono font-bold transition-all duration-200 select-none ${
                  selectedCategory === category
                    ? "bg-[#00f5a0] text-[#020706] shadow-[0_0_20px_rgba(0,245,160,0.4)]"
                    : "bg-white/5 text-[#a7b0bb] hover:text-[#f8fafc] hover:bg-white/10 border border-white/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 shrink-0 text-xs font-mono text-[#a7b0bb]">
            <span>SORT:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "latest" | "featured")}
              className="bg-white/5 border border-white/10 text-[#f8fafc] rounded-full px-3 py-1.5 focus:outline-none cursor-pointer"
            >
              <option value="latest" className="bg-[#081512] text-white">Latest Builds</option>
              <option value="featured" className="bg-[#081512] text-white">Keynote First</option>
            </select>
          </div>
        </div>

        {/* Projects Gallery Grid with Asymmetry */}
        {visibleProjects.length === 0 ? (
          <div className="text-center py-20 p-8 rounded-3xl liquid-glass border border-white/10">
            <p className="text-lg font-bold text-[#f8fafc]">No matching projects in archive</p>
            <p className="text-sm text-[#a7b0bb] mt-2">
              Try adjusting your query or resetting category filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-6 px-6 py-2.5 rounded-full bg-[#00f5a0] text-[#020706] text-xs font-bold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visibleProjects.map((project, idx) => {
              const isDominant = idx === 0 && selectedCategory === "All";

              return (
                <div
                  key={project.id}
                  id={project.id}
                  className={`group rounded-[32px] liquid-glass border p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-xl ${
                    project.featured
                      ? "border-[#00f5a0]/30 hover:border-[#00f5a0]/60 bg-[rgba(0,245,160,0.02)]"
                      : "border-white/10 hover:border-white/25"
                  } ${isDominant ? "md:col-span-2 lg:col-span-2" : ""}`}
                >
                  <div>
                    {/* Thumbnail Showcase */}
                    <div className={`relative w-full rounded-2xl overflow-hidden bg-[#040c0a] border border-white/5 mb-5 ${
                      isDominant ? "h-64 sm:h-72" : "h-52"
                    }`}>
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#020706] via-transparent to-transparent opacity-60 pointer-events-none" />

                      {/* Featured Tag */}
                      {project.featured && (
                        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00f5a0] text-[#020706] text-[10px] font-mono font-black tracking-wide shadow-md">
                          <Sparkles size={11} />
                          <span>KEYNOTE</span>
                        </div>
                      )}

                      <span className="absolute top-3 right-3 px-3 py-0.5 rounded-full bg-[#020706]/80 backdrop-blur-md border border-white/10 text-[10px] font-mono text-[#00d9ff]">
                        {project.category}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-xl sm:text-2xl font-black text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors leading-tight">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#a7b0bb] mt-2.5 line-clamp-3 leading-relaxed font-normal">
                      {project.description}
                    </p>

                    {/* Metric Tag if present */}
                    {project.metrics && (
                      <div className="mt-3.5 p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-[#00d9ff] flex items-center gap-2">
                        <Code2 size={14} />
                        <span>{project.metrics}</span>
                      </div>
                    )}

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.tags.map((tag) => (
                        <TechBadge key={tag} name={tag} size="sm" />
                      ))}
                    </div>
                  </div>

                  {/* Card Action Buttons */}
                  <div className="pt-6 mt-6 border-t border-white/5 grid grid-cols-2 gap-3">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#00f5a0]/15 hover:bg-[#00f5a0] text-[#00f5a0] hover:text-[#020706] border border-[#00f5a0]/30 text-xs font-bold transition-all duration-200"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <span className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white/5 text-[#66717d] border border-white/5 text-xs font-mono font-medium">
                        <span>Internal Demo</span>
                      </span>
                    )}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-[#f8fafc] border border-white/10 text-xs font-bold transition-all duration-200"
                      >
                        <Github size={14} />
                        <span>Code</span>
                      </a>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white/5 text-[#66717d] border border-white/5 text-xs font-mono font-semibold">
                        <Lock size={12} />
                        <span>Private Repo</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Load More Button */}
        {visibleCount < sortedProjects.length && (
          <div className="flex justify-center pt-6">
            <button
              onClick={() => setVisibleCount((prev) => prev + 3)}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full liquid-glass hover:bg-[#00f5a0] text-[#f8fafc] hover:text-[#020706] border border-white/15 hover:border-[#00f5a0] text-xs font-bold transition-all duration-300 shadow-md cursor-pointer select-none"
            >
              <span>Load More Archive Builds</span>
              <RotateCw size={14} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
