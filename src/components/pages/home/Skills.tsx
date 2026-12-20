"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "@/data/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import { EASE_OUT, SPRING_TACTILE } from "@/lib/animations";

interface StackDomain {
  id: string;
  shortLabel: string;
  title: string;
  summary: string;
  items: string[];
  matchProject: (project: Project) => boolean;
}

const STACK_DOMAINS: StackDomain[] = [
  {
    id: "wordpress",
    shortLabel: "WordPress & CMS",
    title: "WordPress & CMS Architecture",
    summary:
      "I have developed multiple bespoke WordPress environments with a specific emphasis on adaptability, efficiency, and usability. Examples of the different types of work I have done in WordPress are from themes to WooCommerce and API based projects.",
    items: [
      "WordPress",
      "Custom Themes & Plugins",
      "WooCommerce",
      "Core Web Vitals & SEO",
    ],
    matchProject: (p) => Boolean(p.isWordPress),
  },
  {
    id: "frontend",
    shortLabel: "Frontend & UI Engineering",
    title: "Frontend & UI Engineering",
    summary:
      "I project accessible websites which work on any browser and device. I use modern stack of JavaScript and design systems, and project components with a clear architecture to be useful.",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML5 & CSS3",
    ],
    matchProject: (p) =>
      p.tech.some((t) => ["React", "JavaScript", "Blade", "CSS3"].includes(t)),
  },
  {
    id: "backend",
    shortLabel: "Backend & Databases",
    title: "Backend & Databases",
    summary:
      "I project strong backs and REST APIs as well as databases for a system that is stable and scalable.",
    items: ["Laravel", "Node.js", "Python", "Flask", "MySQL", "MongoDB"],
    matchProject: (p) =>
      p.category === "Laravel" ||
      p.category === "Machine Learning" ||
      p.tech.some((t) => ["Laravel", "Flask", "MySQL", "Python"].includes(t)),
  },
  {
    id: "analytics",
    shortLabel: "Data & Tooling",
    title: "Data, Mobile & Tooling",
    summary:
      "In addition to writing code, I did some data science in the process while using different tools.",
    items: ["Git & GitHub", "Postman", "Firebase", "Power BI", "Pandas"],
    matchProject: (p) =>
      p.category === "Data Analytics" ||
      p.category === "Machine Learning" ||
      p.tech.some((t) => ["Power BI", "Pandas", "DAX", "SQL"].includes(t)),
  },
];

export default function Skills() {
  const [activeId, setActiveId] = useState<string>(STACK_DOMAINS[0].id);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const activeDomain =
    STACK_DOMAINS.find((d) => d.id === activeId) ?? STACK_DOMAINS[0];

  const matchingProjects = useMemo(
    () => PROJECTS.filter(activeDomain.matchProject).slice(0, 4),
    [activeDomain],
  );

  return (
    <section
      id="skills"
      className="border-t border-border-subtle py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleMuted="Capabilities &"
          titlePrimary="Shipped Proof"
          subtitle="From custom CMS architectures to full-stack applications, explore the technologies, engineering practices, and production projects behind my work."
        />

        {/* Interactive 4-Domain Capability Switcher */}
        <div
          role="tablist"
          aria-label="Engineering capability domains"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 pb-6 border-b border-border-subtle"
        >
          {STACK_DOMAINS.map((domain) => {
            const selected = domain.id === activeDomain.id;
            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                id={`tab-${domain.id}`}
                aria-selected={selected}
                aria-controls={`panel-${domain.id}`}
                onClick={() => setActiveId(domain.id)}
                className={`relative px-4 py-3 min-h-[46px] rounded-xl text-left transition-colors cursor-pointer ${
                  selected
                    ? "text-surface-page"
                    : "border border-border-subtle bg-surface-card text-ink-muted hover:text-ink-primary hover:border-ink-muted/60"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="capability-active-tab"
                    transition={
                      prefersReducedMotion ? { duration: 0 } : SPRING_TACTILE
                    }
                    className="absolute inset-0 rounded-xl bg-ink-primary"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 block font-syne text-sm font-bold tracking-tight truncate">
                  {domain.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Capability Details + Linked Production Projects */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeDomain.id}
            role="tabpanel"
            id={`panel-${activeDomain.id}`}
            aria-labelledby={`tab-${activeDomain.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          >
            {/* Left (6 cols): Summary & Tool Stack */}
            <div className="lg:col-span-6 space-y-5">
              <h3 className="font-syne text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-primary">
                {activeDomain.title}
              </h3>

              <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-[54ch]">
                {activeDomain.summary}
              </p>

              <ul className="pt-2 flex flex-wrap gap-2">
                {activeDomain.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border-subtle bg-surface-card px-3.5 py-1.5 text-xs font-medium text-ink-primary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right (6 cols): Matching Shipped projects Ledger */}
            <div className="lg:col-span-6">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-border-subtle">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent font-semibold">
                  Verified in Production
                </span>
                <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                  {matchingProjects.length}{" "}
                  {matchingProjects.length === 1 ? "project" : "projects"}
                </span>
              </div>

              <div className="divide-y divide-border-subtle border-b border-border-subtle">
                {matchingProjects.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    className="group flex items-center justify-between gap-4 py-3.5 px-2 -mx-2 rounded-lg hover:bg-surface-muted/60 transition-colors"
                  >
                    <p className="font-syne text-base font-bold text-ink-primary group-hover:text-accent transition-colors truncate min-w-0">
                      {project.title}
                    </p>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
