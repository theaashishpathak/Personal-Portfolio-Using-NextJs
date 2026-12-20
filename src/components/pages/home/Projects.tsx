"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS, PROJECTS, type Project } from "@/data/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import MagneticButton from "@/components/ui/MagneticButton";
import EditorialCtaRow from "@/components/ui/EditorialCtaRow";
import { EASE_OUT, SPRING_TACTILE } from "@/lib/animations";

interface StackingProjectCardProps {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}

function StackingProjectCard({
  project,
  index,
  total,
  progress,
  reducedMotion,
}: StackingProjectCardProps) {
  const isLast = index === total - 1;
  const start = index / total;
  const end = 1;
  const targetScale = isLast ? 1 : 1 - (total - 1 - index) * 0.035;

  const scale = useTransform(progress, [start, end], [1, targetScale]);
  const topOffset = 84 + index * 22;

  return (
    <div
      style={{ top: `${topOffset}px`, zIndex: index + 1 }}
      className="lg:sticky mb-8 lg:mb-14 last:mb-0"
    >
      <motion.article
        style={reducedMotion ? undefined : { scale }}
        className="group isolate origin-top rounded-2xl border border-border-subtle bg-[#111216] bg-textured-card shadow-2xl hover:border-accent/55 transition-colors duration-300 overflow-hidden will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Screenshot Stage (7 cols, borderless, zero fake browser chrome) */}
          <Link
            href={`/projects/${project.slug}`}
            className="lg:col-span-7 relative block aspect-[16/10] lg:aspect-auto lg:min-h-[380px] w-full overflow-hidden bg-surface-muted border-b lg:border-b-0 lg:border-r border-border-subtle"
          >
            <Image
              src={project.image}
              alt={`${project.title} live production preview`}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              quality={90}
            />
          </Link>

          {/* Editorial Specification Column (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
                <span className="text-accent font-semibold">
                  {project.category}
                </span>
                <span className="tabular-nums">{project.year}</span>
              </div>

              <h3 className="mt-3 font-syne text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-primary leading-[1.08]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="hover:text-accent transition-colors"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="mt-1.5 text-sm font-medium text-ink-primary/80">
                {project.subtitle}
              </p>

              <p className="mt-3.5 text-sm text-ink-muted leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="space-y-4">
              <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
                <span className="truncate">{project.displayUrl}</span>
                <span>{project.tech.slice(0, 3).join(" · ")}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton>
                  <Button
                    href={`/projects/${project.slug}`}
                    variant="primary"
                    size="md"
                    icon={<ArrowUpRight size={15} strokeWidth={2} />}
                  >
                    View Case Study
                  </Button>
                </MagneticButton>

                {project.demo && (
                  <Button
                    href={project.demo}
                    external
                    variant="secondary"
                    size="sm"
                    icon={<ArrowUpRight size={13} strokeWidth={2} />}
                  >
                    Live
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const stackRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);

  const archiveProjects = PROJECTS.filter((p) => !p.featured);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  // Cursor-following preview coordinates for Act 2 archive ledger
  const cursorX = useMotionValue(-400);
  const cursorY = useMotionValue(-400);
  const smoothX = useSpring(cursorX, SPRING_TACTILE);
  const smoothY = useSpring(cursorY, SPRING_TACTILE);

  const handleLedgerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === "touch") return;
    cursorX.set(e.clientX + 24);
    cursorY.set(e.clientY - 110);
  };

  return (
    <section
      id="projects"
      className="border-t border-border-subtle py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleMuted="Selected"
          titlePrimary="Shipped Work"
          subtitle="Production Laravel builds, international WordPress platforms, and ML products engineered for speed and longevity."
        />

        {/* ACT 1: Sticky Stacking Flagship Showcase */}
        <div ref={stackRef} className="relative">
          {FEATURED_PROJECTS.map((project, index) => (
            <StackingProjectCard
              key={project.id}
              project={project}
              index={index}
              total={FEATURED_PROJECTS.length}
              progress={scrollYProgress}
              reducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        {/* ACT 2: Interactive Hover-Preview Archive Ledger */}
        {archiveProjects.length > 0 && (
          <div
            className="mt-20 sm:mt-24"
            onPointerMove={handleLedgerPointerMove}
            onPointerLeave={() => setHoveredProject(null)}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-border-subtle">
              <h3 className="font-syne text-xl sm:text-2xl font-bold tracking-tight text-ink-primary">
                Production Archive Ledger
              </h3>
              <p className="font-mono text-xs text-ink-muted tabular-nums">
                {archiveProjects.length} additional builds · hover to preview
              </p>
            </div>

            <div className="divide-y divide-border-subtle border-b border-border-subtle">
              {archiveProjects.map((project) => {
                const isRowActive = hoveredProject?.id === project.id;
                return (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    onMouseEnter={() => setHoveredProject(project)}
                    onFocus={() => setHoveredProject(project)}
                    onBlur={() => setHoveredProject(null)}
                    className={`group grid grid-cols-1 md:grid-cols-12 items-baseline gap-2 md:gap-4 py-4 sm:py-5 px-2 -mx-2 rounded-lg transition-colors duration-150 ${
                      isRowActive
                        ? "bg-surface-muted/75"
                        : "hover:bg-surface-muted/50"
                    }`}
                  >
                    <span className="md:col-span-1 font-mono text-xs text-ink-muted tabular-nums">
                      {project.year}
                    </span>

                    <div className="md:col-span-5 min-w-0">
                      <span className="font-syne text-base sm:text-lg font-bold tracking-tight text-ink-primary group-hover:text-accent transition-colors">
                        {project.title}
                      </span>
                      <span className="block sm:inline sm:ml-2.5 text-xs text-ink-muted">
                        {project.subtitle}
                      </span>
                    </div>

                    <span className="md:col-span-3 text-xs text-ink-muted">
                      {project.industry}
                    </span>

                    <span className="md:col-span-3 flex items-center md:justify-end gap-1.5 font-mono text-xs text-ink-muted group-hover:text-ink-primary transition-colors">
                      <span className="truncate">{project.displayUrl}</span>
                      <ArrowUpRight
                        size={14}
                        className="shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Closing Canonical CTA Banner */}
        <div className="mt-12 sm:mt-14">
          <EditorialCtaRow
            eyebrow="Full Catalog"
            title={`Explore all ${PROJECTS.length} shipped projects`}
            description="Filter by stack, preview live screenshots, and read full engineering breakdowns."
            actionLabel="Browse Archive"
            href="/projects"
          />
        </div>
      </div>

      {/* Desktop Cursor-Following Framed Screenshot Preview */}
      {!prefersReducedMotion && (
        <AnimatePresence>
          {hoveredProject && (
            <motion.div
              key={hoveredProject.slug}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              style={{ x: smoothX, y: smoothY }}
              aria-hidden="true"
              className="hidden lg:block fixed top-0 left-0 z-50 w-72 pointer-events-none rounded-xl border border-border-subtle bg-surface-card shadow-2xl overflow-hidden will-change-transform"
            >
              <div className="relative aspect-[16/10] w-full bg-surface-muted">
                <Image
                  src={hoveredProject.image}
                  alt=""
                  fill
                  sizes="288px"
                  className="object-cover object-top"
                  quality={75}
                />
              </div>
              <div className="px-3 py-2 border-t border-border-subtle flex items-center justify-between gap-2 font-mono text-[10px] text-ink-muted">
                <span className="truncate text-ink-primary font-medium">
                  {hoveredProject.displayUrl}
                </span>
                <span className="text-accent shrink-0">
                  {hoveredProject.category}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </section>
  );
}
