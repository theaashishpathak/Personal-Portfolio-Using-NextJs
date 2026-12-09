"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  FolderKanban,
  Globe,
  Search,
  SlidersHorizontal,
  Sparkles
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";

export default function ProjectPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...new Set(PROJECTS.map((p) => p.category))],
    []
  );

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesQuery =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.displayUrl.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tech.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [search, selectedCategory]);

  const engineeringProjects = filteredProjects.filter((p) => !p.isWordPress);
  const wordpressProjects = filteredProjects.filter((p) => p.isWordPress);

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("All");
  };

  return (
    <div className="flex-1 py-10 sm:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header / Hero Banner */}
        <header className="mb-10 sm:mb-14 max-w-3xl text-start">
          <nav aria-label="Breadcrumb" className="mb-6 select-none">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
              <li>
                <Link
                  href="/"
                  className="font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5 text-neutral-400 dark:text-neutral-600" />
              </li>
              <li
                aria-current="page"
                className="font-semibold text-neutral-900 dark:text-neutral-100"
              >
                Projects
              </li>
            </ol>
          </nav>

          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-1 text-xs font-semibold text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700 shadow-2xs">
              <FolderKanban size={13} />
              <span>Projects Archive</span>
            </span>
          </div>

          <h1 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            <span className="text-neutral-900/50 dark:text-neutral-100/50">
              Selected{" "}
            </span>
            <span className="text-neutral-900 dark:text-neutral-100">
              Projects &amp; Case Studies
            </span>
          </h1>

          <p className="mt-3.5 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
            Full-stack Laravel, React, machine learning, analytics, and custom
            WordPress client builds — click any project to read its full case
            study.
          </p>
        </header>

        {/* Interactive Catalog */}
        <section className="space-y-12" aria-label="Project catalog">
          {/* Filter & Search Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-sm">
            <div className="relative flex-1 max-w-md">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects, domains, or stack..."
                aria-label="Search projects"
                className="w-full ps-10 pe-4 py-2 text-xs sm:text-sm rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-500/40 transition-all"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <SlidersHorizontal
                size={14}
                className="text-neutral-400 shrink-0 mr-1"
                aria-hidden="true"
              />
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 shadow-xs"
                        : "bg-neutral-100 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProjects.length > 0 ? (
            <>
              {/* Featured & Full-Stack Engineering Grid */}
              {engineeringProjects.length > 0 && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-syne text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                      Featured &amp; Engineering Builds
                    </h2>
                    <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
                      {engineeringProjects.length} projects
                    </span>
                  </div>
                  <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2">
                    {engineeringProjects.map((project, index) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        index={index}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* WordPress Client Projects Grid (Distinct Editorial Variant) */}
              {wordpressProjects.length > 0 && (
                <div
                  className={
                    engineeringProjects.length > 0
                      ? "pt-10 border-t border-neutral-200/70 dark:border-neutral-800/70 space-y-5"
                      : "space-y-5"
                  }
                >
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-1">
                        <Globe size={13} />
                        Production Client Delivery
                      </span>
                      <h2 className="font-syne text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                        WordPress Client Projects
                      </h2>
                    </div>
                    <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
                      {wordpressProjects.length} featured client builds
                    </span>
                  </div>

                  <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2">
                    {wordpressProjects.map((project, index) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        index={index}
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16 px-4 rounded-3xl border border-dashed border-neutral-300 dark:border-neutral-800">
              <FolderKanban
                size={28}
                className="mx-auto text-neutral-400 dark:text-neutral-500 mb-3"
              />
              <h3 className="font-syne text-lg font-bold text-neutral-800 dark:text-neutral-200">
                No matching projects
              </h3>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-sm mx-auto">
                Try adjusting your search query or switching back to all
                categories.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 px-4 py-2 rounded-xl text-xs font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </section>

        {/* Bottom CTA Card */}
        <section className="mt-16 sm:mt-24 p-8 sm:p-10 rounded-3xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-center max-w-2xl mx-auto shadow-xs">
          <div className="size-11 mx-auto rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-neutral-900 dark:text-neutral-100 mb-4 shadow-2xs">
            <Sparkles size={18} />
          </div>
          <h2 className="font-syne text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Have a project in mind?
          </h2>
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 max-w-md mx-auto leading-relaxed">
            Let&apos;s build a fast, maintainable Laravel, React, or WordPress
            solution tailored to your goals.
          </p>
          <Link
            href="/#contact"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs sm:text-sm font-semibold shadow-md hover:scale-[1.03] active:scale-[0.97] transition-all"
          >
            Start a Conversation
            <ArrowRight size={15} />
          </Link>
        </section>
      </div>
    </div>
  );
}
