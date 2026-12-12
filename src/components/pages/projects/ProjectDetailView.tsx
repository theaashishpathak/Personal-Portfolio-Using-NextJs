"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github
} from "lucide-react";
import type { Project } from "@/data/projects";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";

interface ProjectDetailViewProps {
  project: Project;
  relatedProjects: Project[];
}

export default function ProjectDetailView({
  project,
  relatedProjects
}: ProjectDetailViewProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const slides =
    project.screenshots.length > 0
      ? project.screenshots
      : [{ src: project.image, alt: project.title }];
  const hasMultipleSlides = slides.length > 1;

  const prevSlide = () =>
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setSlideIndex((prev) => (prev + 1) % slides.length);

  return (
    <article className="flex-1 py-10 sm:py-16">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* 1. STREAMLINED EDITORIAL HEADER */}
        <PageHeader
          bordered={false}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Projects", href: "/projects" },
            { label: project.title }
          ]}
          titlePrimary={project.title}
          subtitle={project.subtitle}
          description={project.description}
          actions={
            <>
              {project.demo && (
                <Button href={project.demo} external variant="primary" size="md">
                  Visit Live Site
                  <ArrowUpRight size={15} />
                </Button>
              )}
              {project.github && (
                <Button
                  href={project.github}
                  external
                  variant="secondary"
                  size="md"
                >
                  <Github size={15} />
                  Source Code
                </Button>
              )}
            </>
          }
        />

        {/* 2. HORIZONTAL SPECIFICATION STRIP */}
        <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-4 py-6 border-y border-neutral-200/80 dark:border-neutral-800/80">
          {project.specs.map((spec) => (
            <div key={spec.label} className="min-w-0">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                {spec.label}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-neutral-900 dark:text-neutral-100 leading-snug flex items-start gap-1.5">
                {spec.statusDot && (
                  <span
                    className="size-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5"
                    aria-hidden="true"
                  />
                )}
                <span>{spec.value}</span>
              </dd>
            </div>
          ))}
        </dl>

        {/* 3. CLEAN FULL-WIDTH VISUAL STAGE */}
        <section aria-label="Project preview" className="py-10 sm:py-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950">
            <Image
              src={slides[slideIndex].src}
              alt={slides[slideIndex].alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover object-top"
              quality={90}
            />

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

          <div className="mt-3 flex items-center justify-between gap-4 font-mono text-xs text-neutral-600 dark:text-neutral-400">
            <span>{project.displayUrl}</span>
            <span>{project.handwrittenNote}</span>
          </div>

          {hasMultipleSlides && (
            <div className="mt-4 flex items-center gap-2.5 overflow-x-auto pb-1">
              {slides.map((slide, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`View screenshot ${idx + 1}`}
                  className={`relative w-24 aspect-[16/10] rounded-lg overflow-hidden border transition-all shrink-0 cursor-pointer ${
                    idx === slideIndex
                      ? "border-[#8a5d33] dark:border-[#d4b483] ring-1 ring-[#8a5d33]/40 dark:ring-[#d4b483]/40"
                      : "border-neutral-200 dark:border-neutral-800 opacity-65 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="96px"
                    className="object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* 4. BREATHING-ROOM CASE STUDY BODY (8 / 4 Split, Zero Nested Cards) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start pt-4 pb-16 sm:pb-20 border-t border-neutral-200/80 dark:border-neutral-800/80">
          {/* LEFT READING SPINE (8 cols) */}
          <div className="lg:col-span-8 space-y-12 pt-8">
            {/* Overview */}
            <div>
              <h2 className="font-syne text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mb-4">
                Overview
              </h2>
              <div className="space-y-4 max-w-[65ch]">
                {project.about.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base text-neutral-700 dark:text-neutral-300 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              {project.motto && (
                <blockquote className="mt-6 pt-5 border-t border-neutral-200/70 dark:border-neutral-800/70 text-base italic text-neutral-800 dark:text-neutral-200 max-w-[65ch]">
                  “{project.motto}”
                </blockquote>
              )}
            </div>

            {/* What Was Built */}
            <div>
              <h2 className="font-syne text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mb-4">
                What Was Built
              </h2>
              <ul className="divide-y divide-neutral-200/80 dark:divide-neutral-800/80 border-y border-neutral-200/80 dark:border-neutral-800/80">
                {project.features.map((feat) => (
                  <li key={feat.title} className="py-4">
                    <h3 className="font-syne text-base font-bold text-neutral-900 dark:text-neutral-100">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-[65ch]">
                      {feat.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Architecture & Flow */}
            <div>
              <h2 className="font-syne text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mb-5">
                Architecture
              </h2>

              {/* Clean Typographic Pipeline Flow */}
              <div className="pb-6 mb-6 border-b border-neutral-200/80 dark:border-neutral-800/80">
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-3">
                  System Flow
                </p>
                <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  {project.architecture.pipeline.map((stage, idx) => (
                    <React.Fragment key={stage}>
                      <li className="rounded-lg border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#121215] px-3 py-1.5">
                        {stage}
                      </li>
                      {idx < project.architecture.pipeline.length - 1 && (
                        <li aria-hidden="true">
                          <ArrowRight
                            size={14}
                            className="text-[#8a5d33] dark:text-[#d4b483] shrink-0"
                          />
                        </li>
                      )}
                    </React.Fragment>
                  ))}
                </ol>
              </div>

              {/* Borderless 2×2 Hairline-Divided Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {project.architecture.pillars.map((pillar) => (
                  <div key={pillar.title}>
                    <h3 className="font-syne text-sm sm:text-base font-bold text-neutral-900 dark:text-neutral-100">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT STICKY TECHNICAL LEDGER (4 cols) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 pt-8">
            <div className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-[#121215] p-6">
              <h2 className="font-syne text-lg font-bold text-neutral-900 dark:text-neutral-100 pb-4 border-b border-neutral-200/80 dark:border-neutral-800/80">
                Stack Breakdown
              </h2>

              <div className="space-y-6 pt-5">
                {project.techGroups.map((group) => (
                  <div key={group.label}>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8a5d33] dark:text-[#d4b483] mb-3">
                      {group.label}
                    </p>
                    <dl className="space-y-3">
                      {group.items.map((item) => (
                        <div key={item.name}>
                          <dt className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                            {item.name}
                          </dt>
                          <dd className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                            {item.role}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-neutral-200/80 dark:border-neutral-800/80 flex flex-col gap-2.5">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between text-sm font-semibold text-neutral-900 dark:text-neutral-100 hover:text-[#8a5d33] dark:hover:text-[#d4b483] transition-colors"
                  >
                    <span>Open live build</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-between text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                >
                  <span>Discuss a similar project</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </aside>
        </section>

        {/* 5. QUIET RELATED PROJECTS FOOTER */}
        <section className="border-t border-neutral-200/80 dark:border-neutral-800/80 pt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
            <h2 className="font-syne text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
              More Projects
            </h2>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors"
            >
              <span>All Projects</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedProjects.map((item) => (
              <Link
                key={item.id}
                href={`/projects/${item.slug}`}
                className="group block"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950 transition-colors group-hover:border-[#8a5d33]/50 dark:group-hover:border-[#d4b483]/45">
                  <Image
                    src={item.image}
                    alt={`${item.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    quality={85}
                  />
                </div>
                <div className="mt-3.5 flex items-baseline justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-neutral-600 dark:text-neutral-400">
                      {item.category} · {item.year}
                    </p>
                    <h3 className="mt-1 font-syne text-xl font-bold text-neutral-900 dark:text-neutral-100 group-hover:underline underline-offset-4 truncate">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400 truncate">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    size={16}
                    className="shrink-0 text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 group-hover:translate-x-0.5 transition-all"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
