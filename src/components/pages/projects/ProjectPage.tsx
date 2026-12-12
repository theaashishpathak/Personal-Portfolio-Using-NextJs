"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PROJECTS, type Project } from "@/data/projects";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";
import FilterBar from "@/components/ui/FilterBar";
import EditorialCtaRow from "@/components/ui/EditorialCtaRow";

export default function ProjectPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeId, setActiveId] = useState<number>(PROJECTS[0]?.id ?? 1);

  const categoryOptions = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set("All", PROJECTS.length);
    for (const project of PROJECTS) {
      counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([label, count]) => ({
      label,
      count
    }));
  }, []);

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesQuery =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.industry.toLowerCase().includes(query) ||
        project.displayUrl.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tech.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [search, selectedCategory]);

  const activeProject: Project | undefined =
    filteredProjects.find((p) => p.id === activeId) ?? filteredProjects[0];

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("All");
  };

  return (
    <div className="flex-1 py-6 sm:py-10">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Streamlined Editorial Header */}
        <PageHeader
          compact
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Projects" }
          ]}
          titleMuted="Selected"
          titlePrimary="Projects"
          subtitle="Hover or select any build to preview it live — click through for the full architecture and engineering breakdown."
        />

        {/* Compact Unified Filter & Search Bar */}
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          searchId="project-search"
          searchPlaceholder="Search projects, domains, stack..."
          searchAriaLabel="Search projects"
          categories={categoryOptions}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          filterGroupLabel="Filter projects by category"
        />

        {/* Interactive Studio Archive */}
        <section className="pt-6 sm:pt-7" aria-label="Project archive">
          {filteredProjects.length > 0 && activeProject ? (
            <>
              {/* DESKTOP (lg+): Split-Screen Directory (5 cols) + Sticky Live Showcase Stage (7 cols) */}
              <div className="hidden lg:grid lg:grid-cols-12 gap-7 items-start">
                {/* Left Column: Compact Unified Project Directory */}
                <div className="lg:col-span-5 space-y-1.5">
                  {filteredProjects.map((project, idx) => {
                    const isSelected = project.id === activeProject.id;
                    return (
                      <div
                        key={project.id}
                        onMouseEnter={() => setActiveId(project.id)}
                        onFocus={() => setActiveId(project.id)}
                        className={`group rounded-xl border transition-all duration-200 ${
                          isSelected
                            ? "border-[#8a5d33]/70 dark:border-[#d4b483]/60 bg-white dark:bg-[#121215] shadow-xs"
                            : "border-neutral-200/70 dark:border-neutral-800/70 bg-white/50 dark:bg-[#121215]/45 hover:border-neutral-300 dark:hover:border-neutral-700 hover:bg-white dark:hover:bg-[#121215]"
                        }`}
                      >
                        <Link
                          href={`/projects/${project.slug}`}
                          className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span
                                className={`font-mono text-[11px] tabular-nums ${
                                  isSelected
                                    ? "text-[#8a5d33] dark:text-[#d4b483] font-semibold"
                                    : "text-neutral-500 dark:text-neutral-400"
                                }`}
                              >
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <h2 className="font-syne text-sm font-bold tracking-tight text-neutral-900 dark:text-neutral-100 truncate">
                                {project.title}
                              </h2>
                            </div>
                            <p className="mt-0.5 font-mono text-[11px] text-neutral-600 dark:text-neutral-400 truncate">
                              {project.category} · {project.displayUrl}
                            </p>
                          </div>

                          <ArrowRight
                            size={14}
                            className={`shrink-0 transition-transform ${
                              isSelected
                                ? "text-[#8a5d33] dark:text-[#d4b483] translate-x-0.5"
                                : "text-neutral-400 dark:text-neutral-500 group-hover:translate-x-0.5 group-hover:text-neutral-900 dark:group-hover:text-neutral-100"
                            }`}
                          />
                        </Link>
                      </div>
                    );
                  })}
                </div>

                {/* Right Column: Sticky Framed Showcase Stage Card (Viewport-Fitted) */}
                <div className="lg:col-span-7 lg:sticky lg:top-20">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.article
                      key={activeProject.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: "easeOut" }}
                      className="rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#121215] overflow-hidden shadow-sm"
                    >
                      {/* Live Preview Image */}
                      <Link
                        href={`/projects/${activeProject.slug}`}
                        className="group relative block aspect-[16/9] max-h-[320px] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-950 border-b border-neutral-200/80 dark:border-neutral-800/80"
                      >
                        <Image
                          src={activeProject.image}
                          alt={`${activeProject.title} live preview`}
                          fill
                          priority
                          sizes="(max-width: 1280px) 58vw, 680px"
                          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                          quality={90}
                        />
                      </Link>

                      {/* Framed Details Body */}
                      <div className="p-5 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-neutral-600 dark:text-neutral-400">
                          <span className="inline-flex items-center gap-1.5 text-[#8a5d33] dark:text-[#d4b483] font-semibold">
                            <span
                              className="size-1.5 rounded-full bg-emerald-500"
                              aria-hidden="true"
                            />
                            {activeProject.category} · {activeProject.industry}
                          </span>
                          <span>{activeProject.displayUrl}</span>
                        </div>

                        <h2 className="mt-2 font-syne text-2xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
                          {activeProject.title}
                        </h2>
                        <p className="mt-0.5 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                          {activeProject.subtitle}
                        </p>

                        <p className="mt-2.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-2">
                          {activeProject.description}
                        </p>

                        {/* Stack Pills */}
                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {activeProject.tech.map((item) => (
                            <span
                              key={item}
                              className="rounded-full border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-2.5 py-0.5 text-xs font-medium text-neutral-800 dark:text-neutral-200"
                            >
                              {item}
                            </span>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="mt-4 pt-4 border-t border-neutral-200/80 dark:border-neutral-800/80 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <Button
                              href={`/projects/${activeProject.slug}`}
                              variant="primary"
                              size="sm"
                            >
                              Open Case Study
                              <ArrowRight size={14} />
                            </Button>
                            {activeProject.demo && (
                              <Button
                                href={activeProject.demo}
                                external
                                variant="secondary"
                                size="sm"
                              >
                                Visit Live
                                <ArrowUpRight size={14} />
                              </Button>
                            )}
                          </div>

                          {activeProject.github && (
                            <a
                              href={activeProject.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${activeProject.title} source code`}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                            >
                              <Github size={15} />
                              <span>Source</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  </AnimatePresence>
                </div>
              </div>

              {/* MOBILE & TABLET (< lg): Compact Framed Cards Grid */}
              <div className="grid lg:hidden grid-cols-1 sm:grid-cols-2 gap-5">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#121215] overflow-hidden shadow-2xs flex flex-col"
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-950 border-b border-neutral-200/80 dark:border-neutral-800/80"
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} live preview`}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover object-top"
                        quality={85}
                      />
                    </Link>

                    <div className="p-5 flex flex-col flex-1">
                      <p className="font-mono text-[11px] text-[#8a5d33] dark:text-[#d4b483] font-semibold">
                        {project.category} · {project.year}
                      </p>
                      <h2 className="mt-1 font-syne text-lg font-bold text-neutral-900 dark:text-neutral-100 leading-tight">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="hover:underline underline-offset-4"
                        >
                          {project.title}
                        </Link>
                      </h2>
                      <p className="mt-1.5 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-2">
                        {project.description}
                      </p>

                      <div className="mt-4 pt-3.5 border-t border-neutral-200/80 dark:border-neutral-800/80 flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-neutral-600 dark:text-neutral-400 truncate">
                          {project.displayUrl}
                        </span>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-900 dark:text-neutral-100 shrink-0"
                        >
                          <span>Case Study</span>
                          <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-800">
              <h2 className="font-syne text-xl font-bold text-neutral-900 dark:text-neutral-100">
                No matching projects
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1.5 max-w-sm mx-auto">
                Try adjusting your search query or switching back to all
                categories.
              </p>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={resetFilters}
                className="mt-5"
              >
                Reset filters
              </Button>
            </div>
          )}
        </section>

        {/* Full-Width Editorial Closing CTA Row */}
        <section className="mt-14 sm:mt-18">
          <EditorialCtaRow
            eyebrow="Start a Conversation"
            title="Have a project or role in mind?"
            href="/#contact"
          />
        </section>
      </div>
    </div>
  );
}
