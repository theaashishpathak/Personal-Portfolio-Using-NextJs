"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "@/data/projects";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";
import FilterBar from "@/components/ui/FilterBar";
import EditorialCtaRow from "@/components/ui/EditorialCtaRow";
import { EASE_OUT, SPRING_TACTILE } from "@/lib/animations";

export default function ProjectPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeId, setActiveId] = useState<number>(PROJECTS[0]?.id ?? 1);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const categoryOptions = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set("All", PROJECTS.length);
    for (const project of PROJECTS) {
      counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([label, count]) => ({
      label,
      count,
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
        <PageHeader
          compact
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
          titleMuted="Selected"
          titlePrimary="Projects"
          subtitle="Hover or select any build to inspect it live, or click through for the full engineering case study."
        />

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

        <section className="pt-6 sm:pt-7" aria-label="Project archive">
          {filteredProjects.length > 0 && activeProject ? (
            <>
              {/* DESKTOP (lg+): Split-Screen Directory (5 cols) + Sticky Live Showcase Stage (7 cols) */}
              <div className="hidden lg:grid lg:grid-cols-12 gap-7 items-start">
                <div className="lg:col-span-5 rounded-2xl border border-border-subtle bg-textured-card p-2 space-y-1 shadow-xs">
                  {filteredProjects.map((project, idx) => {
                    const isSelected = project.id === activeProject.id;
                    return (
                      <div
                        key={project.id}
                        onMouseEnter={() => setActiveId(project.id)}
                        onFocus={() => setActiveId(project.id)}
                        className="group relative"
                      >
                        {isSelected && (
                          <motion.div
                            layoutId="project-directory-active"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : SPRING_TACTILE
                            }
                            aria-hidden="true"
                            className="absolute inset-0 rounded-xl bg-surface-muted border border-accent/45 shadow-xs"
                          />
                        )}
                        <Link
                          href={`/projects/${project.slug}`}
                          className="relative z-10 flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`font-mono text-xs tabular-nums shrink-0 transition-colors ${
                                isSelected
                                  ? "text-accent font-semibold"
                                  : "text-ink-muted group-hover:text-ink-primary"
                              }`}
                            >
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <h2
                              className={`font-syne text-sm font-bold tracking-tight truncate transition-colors ${
                                isSelected
                                  ? "text-ink-primary"
                                  : "text-ink-primary/80 group-hover:text-ink-primary"
                              }`}
                            >
                              {project.title}
                            </h2>
                          </div>

                          <span
                            aria-hidden="true"
                            className={`size-7 rounded-full flex items-center justify-center shrink-0 transition-[background-color,color,transform] duration-200 ${
                              isSelected
                                ? "bg-accent/15 text-accent translate-x-0.5"
                                : "text-ink-muted group-hover:bg-surface-muted group-hover:text-ink-primary group-hover:translate-x-0.5"
                            }`}
                          >
                            <ArrowRight size={13} strokeWidth={2} />
                          </span>
                        </Link>
                      </div>
                    );
                  })}
                </div>

                {/* Sticky Live Showcase Stage (7 cols) */}
                <div className="lg:col-span-7 lg:sticky lg:top-20">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.article
                      key={activeProject.id}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion ? undefined : { opacity: 0, y: -4 }
                      }
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                      className="rounded-2xl border border-border-subtle bg-textured-card overflow-hidden shadow-sm"
                    >
                      <Link
                        href={`/projects/${activeProject.slug}`}
                        className="group relative block aspect-[16/9] max-h-[320px] w-full overflow-hidden bg-surface-muted border-b border-border-subtle"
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

                      <div className="p-5 sm:p-6">
                        <p className="font-mono text-xs text-accent font-semibold">
                          {activeProject.category} · {activeProject.industry}
                        </p>

                        <h2 className="mt-2 font-syne text-2xl font-extrabold tracking-tight text-ink-primary leading-tight">
                          {activeProject.title}
                        </h2>

                        <p className="mt-2 text-sm text-ink-muted leading-relaxed line-clamp-2">
                          {activeProject.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {activeProject.tech.map((item) => (
                            <span
                              key={item}
                              className="rounded-full border border-border-subtle bg-surface-muted px-2.5 py-0.5 text-xs font-medium text-ink-primary"
                            >
                              {item}
                            </span>
                          ))}
                        </div>

                        <div className="mt-5 pt-4 border-t border-border-subtle">
                          <Button
                            href={`/projects/${activeProject.slug}`}
                            variant="primary"
                            size="sm"
                            icon={<ArrowUpRight size={14} strokeWidth={2} />}
                          >
                            Open Case Study
                          </Button>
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
                    className="group rounded-2xl border border-border-subtle bg-textured-card overflow-hidden shadow-2xs flex flex-col"
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden bg-surface-muted border-b border-border-subtle"
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} live preview`}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover object-top"
                        quality={90}
                      />
                    </Link>

                    <div className="p-5 flex flex-col flex-1">
                      <p className="font-mono text-[11px] text-accent font-semibold tabular-nums">
                        {project.category} · {project.year}
                      </p>
                      <h2 className="mt-1 font-syne text-lg font-bold text-ink-primary leading-tight">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="hover:text-accent transition-colors"
                        >
                          {project.title}
                        </Link>
                      </h2>
                      <p className="mt-1.5 text-xs text-ink-muted leading-relaxed line-clamp-2">
                        {project.description}
                      </p>

                      <div className="mt-4 pt-3.5 border-t border-border-subtle flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-ink-muted truncate">
                          {project.displayUrl}
                        </span>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-ink-primary hover:text-accent shrink-0 transition-colors"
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
            <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-border-subtle">
              <h2 className="font-syne text-xl font-bold text-ink-primary">
                No matching projects
              </h2>
              <p className="text-sm text-ink-muted mt-1.5 max-w-sm mx-auto">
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

        <section className="mt-14 sm:mt-18">
          <EditorialCtaRow
            eyebrow="Start a Conversation"
            title="Have a project or role in mind?"
            description="Open for full-time software engineering roles and select freelance WordPress, Laravel, or Next.js builds."
            actionLabel="Let's Talk"
            href="/#contact"
          />
        </section>
      </div>
    </div>
  );
}
