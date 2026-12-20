"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
} from "lucide-react";
import type { Project } from "@/data/projects";
import Button from "@/components/ui/Button";
import MagneticButton from "@/components/ui/MagneticButton";
import PageHeader from "@/components/ui/PageHeader";
import { EASE_OUT, VIEWPORT_ONCE } from "@/lib/animations";

interface ProjectDetailViewProps {
  project: Project;
  nextProject: Project;
}

export default function ProjectDetailView({
  project,
  nextProject,
}: ProjectDetailViewProps) {
  const heroStageRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [slideIndex, setSlideIndex] = useState(0);
  const [nextHovered, setNextHovered] = useState(false);

  const slides =
    project.screenshots.length > 0
      ? project.screenshots
      : [{ src: project.image, alt: project.title }];
  const hasMultipleSlides = slides.length > 1;

  const { scrollYProgress } = useScroll({
    target: heroStageRef,
    offset: ["start end", "end start"],
  });

  // Subtle scroll-zoom on Act 1 hero screenshot (1.04 -> 1)
  const heroScale = useTransform(scrollYProgress, [0, 0.7], [1.04, 1]);

  const prevSlide = () =>
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setSlideIndex((prev) => (prev + 1) % slides.length);

  // Pin only the essential specs in Act 2 left rail
  const essentialSpecs = project.specs.slice(0, 4);

  return (
    <article className="flex-1 py-8 sm:py-14">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ACT 1: CLEAN STAGE: Header + Full-Width Scroll-Zoom Screenshot */}
        <PageHeader
          bordered={false}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Projects", href: "/projects" },
            { label: project.title },
          ]}
          titlePrimary={project.title}
          subtitle={project.subtitle}
          description={project.description}
          actions={
            <>
              {project.demo && (
                <MagneticButton>
                  <Button
                    href={project.demo}
                    external
                    variant="primary"
                    size="md"
                    icon={<ArrowUpRight size={15} strokeWidth={2} />}
                  >
                    Visit Live Site
                  </Button>
                </MagneticButton>
              )}
              {project.github && (
                <Button
                  href={project.github}
                  external
                  variant="secondary"
                  size="md"
                  icon={<Github size={15} strokeWidth={2} />}
                >
                  Source Code
                </Button>
              )}
            </>
          }
        />

        <section
          ref={heroStageRef}
          aria-label="Project visual showcase"
          className="relative pt-4 pb-12 sm:pb-16"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface-muted">
            <motion.div
              style={prefersReducedMotion ? undefined : { scale: heroScale }}
              className="absolute inset-0 will-change-transform"
            >
              <Image
                src={slides[slideIndex].src}
                alt={slides[slideIndex].alt}
                fill
                priority
                sizes="(max-width: 1152px) 100vw, 1152px"
                className="object-cover object-top"
                quality={90}
              />
            </motion.div>

            {hasMultipleSlides && (
              <>
                <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 px-2.5 py-1 text-xs font-mono text-white tabular-nums">
                  {slideIndex + 1} / {slides.length}
                </div>
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous screenshot"
                  className="absolute left-3 top-1/2 -translate-y-1/2 size-10 rounded-full bg-black/70 hover:bg-black text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next screenshot"
                  className="absolute right-3 top-1/2 -translate-y-1/2 size-10 rounded-full bg-black/70 hover:bg-black text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-ink-muted">
            <span>{project.displayUrl}</span>
            <span className="text-accent">{project.handwrittenNote}</span>
          </div>
        </section>

        {/* ACT 2: STICKY LEFT SPEC RAIL (4 cols) + FOCUSED STORY (8 cols) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start py-12 sm:py-16 border-t border-border-subtle">
          {/* LEFT PINNED ESSENTIAL SPEC RAIL (4 cols) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="pb-4 border-b border-border-subtle">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent font-semibold">
                Project Dossier
              </p>
            </div>

            <dl className="divide-y divide-border-subtle border-b border-border-subtle">
              {essentialSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-3.5 flex items-baseline justify-between gap-4"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted shrink-0">
                    {spec.label}
                  </dt>
                  <dd className="text-sm font-semibold text-ink-primary text-right">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Core Stack */}
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-3">
                Core Stack
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border-subtle bg-surface-card px-3 py-1 text-xs font-medium text-ink-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Direct Action Link */}
            <div className="pt-2">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-ink-muted hover:text-accent transition-colors"
              >
                <span>Build something similar</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </aside>

          {/* RIGHT FOCUSED ENGINEERING STORY (8 cols) */}
          <div className="lg:col-span-8 space-y-14">
            {/* 2.1 Overview */}
            <div>
              <h2 className="font-syne text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-primary mb-5">
                Overview
              </h2>
              <div className="space-y-4 max-w-[65ch]">
                {project.about.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base sm:text-[1.0625rem] text-ink-primary/85 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              {project.motto && (
                <blockquote className="mt-7 pl-4 border-l-2 border-accent text-base italic text-ink-muted max-w-[62ch]">
                  “{project.motto}”
                </blockquote>
              )}
            </div>

            {/* 2.2 Key Engineering Highlights (Numbered Hairline Rows) */}
            <div>
              <h2 className="font-syne text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-primary mb-5">
                Key Engineering Highlights
              </h2>
              <ol className="divide-y divide-border-subtle border-y border-border-subtle">
                {project.features.map((feat, idx) => (
                  <motion.li
                    key={feat.title}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 12 }
                    }
                    whileInView={
                      prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                    }
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.06,
                      ease: EASE_OUT,
                    }}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <span className="sm:col-span-1 font-mono text-xs text-accent font-semibold tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="sm:col-span-11">
                      <h3 className="font-syne text-base sm:text-lg font-bold text-ink-primary">
                        {feat.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-ink-muted leading-relaxed max-w-[62ch]">
                        {feat.description}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>

            {/* 2.3 Architecture Pipeline (Animated Horizontal Step-Flow) */}
            <div>
              <h2 className="font-syne text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-primary mb-5">
                Architecture Pipeline
              </h2>

              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pb-8 mb-8 border-b border-border-subtle">
                {project.architecture.pipeline.map((stage, idx) => (
                  <motion.li
                    key={stage}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 12 }
                    }
                    whileInView={
                      prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                    }
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: EASE_OUT,
                    }}
                    className="relative rounded-xl border border-border-subtle bg-textured-card p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] text-accent font-semibold tabular-nums">
                      <span>Step {String(idx + 1).padStart(2, "0")}</span>
                      {idx < project.architecture.pipeline.length - 1 && (
                        <ArrowRight
                          size={13}
                          className="text-ink-muted hidden sm:inline"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <span className="font-syne text-sm font-bold text-ink-primary leading-snug">
                      {stage}
                    </span>
                  </motion.li>
                ))}
              </ol>

              {/* Borderless 2×2 Architecture Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {project.architecture.pillars.map((pillar) => (
                  <div key={pillar.title}>
                    <h3 className="font-syne text-sm sm:text-base font-bold text-ink-primary">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ACT 3: NEXT PROJECT CURTAIN */}
        <section
          aria-label="Next project"
          className="pt-8 border-t border-border-subtle"
        >
          <div className="flex items-center justify-between gap-4 mb-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink-primary transition-colors"
            >
              <ArrowLeft size={13} />
              <span>All Projects</span>
            </Link>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent font-semibold">
              Next Case Study
            </span>
          </div>

          <Link
            href={`/projects/${nextProject.slug}`}
            onMouseEnter={() => setNextHovered(true)}
            onMouseLeave={() => setNextHovered(false)}
            onFocus={() => setNextHovered(true)}
            onBlur={() => setNextHovered(false)}
            className="group relative block rounded-2xl border border-border-subtle bg-textured-card hover:border-accent/60 p-6 sm:p-9 transition-colors overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs text-ink-muted tabular-nums">
                  {nextProject.category} · {nextProject.year} ·{" "}
                  {nextProject.displayUrl}
                </p>
                <h2 className="mt-2 font-syne text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink-primary group-hover:text-accent transition-colors leading-[1.05]">
                  {nextProject.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-ink-muted">
                  {nextProject.subtitle}
                </p>
              </div>

              <div className="lg:col-span-5 flex items-center justify-between lg:justify-end gap-5">
                <AnimatePresence initial={false}>
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            scale: nextHovered ? 1.03 : 1,
                            opacity: nextHovered ? 1 : 0.88,
                          }
                    }
                    transition={{ duration: 0.3, ease: EASE_OUT }}
                    className="relative w-44 sm:w-56 aspect-[16/10] rounded-xl overflow-hidden border border-border-subtle bg-surface-muted shrink-0"
                  >
                    <Image
                      src={nextProject.image}
                      alt={`${nextProject.title} preview`}
                      fill
                      sizes="224px"
                      className="object-cover object-top"
                      quality={90}
                    />
                  </motion.div>
                </AnimatePresence>

                <span className="size-12 rounded-full border border-border-subtle flex items-center justify-center text-ink-primary group-hover:bg-ink-primary group-hover:text-surface-page group-hover:border-ink-primary transition-all shrink-0">
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </div>
          </Link>
        </section>
      </div>
    </article>
  );
}
