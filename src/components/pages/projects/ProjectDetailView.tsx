"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  FolderKanban,
  Github,
  Home,
  Layers,
  Lock,
  Quote,
  Rocket
} from "lucide-react";
import type { Project } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";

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
    <div className="flex-1 py-10 sm:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* TOP HEADER BLOCK */}
        <header className="mb-10 sm:mb-12">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-5 select-none">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                >
                  <Home size={13} />
                  <span>Home</span>
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={14} className="text-neutral-400" />
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={14} className="text-neutral-400" />
              </li>
              <li
                aria-current="page"
                className="font-semibold text-neutral-900 dark:text-neutral-100"
              >
                {project.title}
              </li>
            </ol>
          </nav>

          {/* Category Pill */}
          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 px-3.5 py-1 text-xs font-semibold text-neutral-800 dark:text-neutral-200">
              <FolderKanban size={13} />
              <span>{project.category}</span>
            </span>
          </div>

          {/* Two-Tone Split H1 */}
          <h1 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            <span className="text-neutral-900/50 dark:text-neutral-100/50">
              {project.title}{" "}
            </span>
            <span className="text-neutral-900 dark:text-neutral-100">
              Case Study &amp; Specifications
            </span>
          </h1>

          {/* Tagline */}
          <p className="mt-3 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed">
            {project.subtitle} — {project.description}
          </p>

          {/* Back Link */}
          <div className="mt-5">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to Projects</span>
            </Link>
          </div>
        </header>

        {/* UPPER 7/5 SPLIT: Interactive Browser Gallery (Left) + Identity/Specs Sidebar (Right) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start pb-12 sm:pb-16">
          {/* LEFT COLUMN (7 cols): Interactive Browser-Mockup Carousel */}
          <div className="lg:col-span-7 space-y-3">
            <div className="relative rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-textured-card p-3 sm:p-4 shadow-sm">
              {/* Browser Frame */}
              <div className="relative rounded-xl overflow-hidden border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-md">
                {/* Browser Chrome */}
                <div className="bg-[#f3f5f8] dark:bg-[#181b20] border-b border-neutral-200/80 dark:border-neutral-800 px-3 py-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="size-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                    <span className="size-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                    <span className="size-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                  </div>
                  <div className="flex-1 max-w-[260px] mx-auto rounded-full bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 px-3 py-0.5 flex items-center justify-center gap-1.5 font-mono text-[10px] text-neutral-500 dark:text-neutral-400 truncate">
                    <Lock size={10} className="shrink-0" />
                    <span className="truncate">{project.displayUrl}</span>
                  </div>
                  <div className="w-10 shrink-0" aria-hidden="true" />
                </div>

                {/* Screenshot Viewport */}
                <div className="relative aspect-[16/10] w-full bg-neutral-100 dark:bg-neutral-950 overflow-hidden">
                  <Image
                    src={slides[slideIndex].src}
                    alt={slides[slideIndex].alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover object-top"
                    quality={90}
                  />

                  {/* Slide Counter Pill */}
                  <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[11px] font-mono text-white">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    <span>
                      {slideIndex + 1} / {slides.length}
                    </span>
                  </div>

                  {/* Prev / Next Controls */}
                  {hasMultipleSlides && (
                    <>
                      <button
                        type="button"
                        onClick={prevSlide}
                        aria-label="Previous screenshot"
                        className="absolute left-3 top-1/2 -translate-y-1/2 size-9 rounded-full bg-black/70 hover:bg-black text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next screenshot"
                        className="absolute right-3 top-1/2 -translate-y-1/2 size-9 rounded-full bg-black/70 hover:bg-black text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight size={18} />
                      </button>

                      {/* Pagination Dots */}
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-md px-2.5 py-1.5">
                        {slides.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setSlideIndex(idx)}
                            aria-label={`View slide ${idx + 1}`}
                            className={`h-1.5 rounded-full transition-all cursor-pointer ${
                              idx === slideIndex
                                ? "w-5 bg-white"
                                : "w-1.5 bg-white/40 hover:bg-white/70"
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Thumbnail Strip */}
            {hasMultipleSlides && (
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {slides.map((slide, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    className={`relative w-24 aspect-[16/10] rounded-lg overflow-hidden border transition-all shrink-0 cursor-pointer ${
                      idx === slideIndex
                        ? "border-neutral-900 dark:border-white ring-2 ring-neutral-900/20 dark:ring-white/25"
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
          </div>

          {/* RIGHT COLUMN (5 cols): Identity & CTA + Specs + Motto */}
          <div className="lg:col-span-5 space-y-4">
            {/* 1. Identity & CTA Card */}
            <div className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] p-6 shadow-xs">
              <div className="flex items-start gap-4 mb-4">
                <div className="size-13 rounded-xl border border-neutral-200/80 dark:border-neutral-700/80 bg-neutral-50 dark:bg-neutral-800 flex items-center justify-center font-syne text-base font-extrabold text-neutral-900 dark:text-neutral-100 shrink-0">
                  {project.monogram}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-neutral-500 dark:text-neutral-400 mb-1">
                    <span className="uppercase font-semibold text-neutral-700 dark:text-neutral-300">
                      {project.category}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={11} />
                      {project.year}
                    </span>
                  </div>
                  <h2 className="font-syne text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
                    {project.title}
                  </h2>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 truncate">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-5">
                {project.description}
              </p>

              {/* CTA Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 px-4 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity ${
                      !project.github ? "sm:col-span-2" : ""
                    }`}
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 px-4 py-2.5 text-xs sm:text-sm font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors ${
                      !project.demo ? "sm:col-span-2" : ""
                    }`}
                  >
                    <Github size={15} />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            </div>

            {/* 2. Project Specifications Card */}
            <div className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] p-6 shadow-xs">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-neutral-100 dark:border-neutral-800/80">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                  Project Specifications
                </span>
                <span className="size-2 rounded-full bg-emerald-500" />
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-4">
                {project.specs.map((spec) => (
                  <div key={spec.label} className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-0.5">
                      {spec.label}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-neutral-100 flex items-center gap-1.5 truncate">
                      {spec.statusDot && (
                        <span className="size-1.5 rounded-full bg-emerald-500 shrink-0" />
                      )}
                      <span className="truncate">{spec.value}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Motto / Quote Callout Card */}
            <div className="rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-textured-card px-5 py-4 flex items-start gap-3">
              <Quote
                size={16}
                className="text-neutral-400 dark:text-neutral-500 shrink-0 mt-1"
              />
              <p className="text-sm italic text-neutral-700 dark:text-neutral-300 leading-relaxed">
                “{project.motto}”
              </p>
            </div>
          </div>
        </section>

        {/* LOWER 7/5 SPLIT: Case Study Narrative (Left) + Sticky Tech & Live CTA Sidebar (Right) */}
        <section className="border-t border-neutral-200/70 dark:border-neutral-800/70 pt-12 sm:pt-16 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* LEFT COLUMN (7 cols): Narrative, Key Features, System Architecture */}
            <div className="lg:col-span-7 space-y-12">
              {/* About the Project */}
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="size-8 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-neutral-700 dark:text-neutral-300">
                    <Layers size={15} />
                  </div>
                  <h2 className="font-syne text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    About the Project
                  </h2>
                </div>
                <div className="space-y-4">
                  {project.about.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Key Features & Engineering Highlights */}
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="size-8 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-neutral-700 dark:text-neutral-300">
                    <CheckCircle2 size={15} />
                  </div>
                  <h2 className="font-syne text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    Key Features &amp; Engineering Highlights
                  </h2>
                </div>
                <div className="space-y-3">
                  {project.features.map((feat) => (
                    <div
                      key={feat.title}
                      className="rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] p-4 sm:p-5 flex items-start gap-3"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-neutral-800 dark:text-neutral-200 shrink-0 mt-0.5"
                      />
                      <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
                          {feat.title}
                        </strong>{" "}
                        — {feat.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* System Architecture */}
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="size-8 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-neutral-700 dark:text-neutral-300">
                    <Cpu size={15} />
                  </div>
                  <h2 className="font-syne text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    System Architecture
                  </h2>
                </div>

                {/* High-Level Pipeline Banner */}
                <div className="rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-textured-card p-5 mb-4">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500 mb-3">
                    High-Level Architecture Pipeline
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {project.architecture.pipeline.map((stage, idx) => (
                      <React.Fragment key={stage}>
                        <span className="rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 px-3 py-1.5">
                          {stage}
                        </span>
                        {idx < project.architecture.pipeline.length - 1 && (
                          <ArrowRight
                            size={14}
                            className="text-neutral-400 shrink-0"
                          />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Architecture Pillars 2-Col Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {project.architecture.pillars.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] p-4 sm:p-5"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="size-1.5 rounded-full bg-neutral-900 dark:bg-neutral-100" />
                        <h3 className="font-syne text-sm font-bold text-neutral-900 dark:text-neutral-100">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN (5 cols, sticky): Technologies Card + Live CTA Card */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              {/* Technologies & Architecture Card */}
              <div className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] p-6 shadow-xs">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <Code2 size={17} className="text-neutral-700 dark:text-neutral-300" />
                  <h2 className="font-syne text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    Technologies &amp; Stack
                  </h2>
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4">
                  Core frameworks, languages, and tooling powering this build.
                </p>

                {/* Tag Cloud */}
                <div className="flex flex-wrap gap-1.5 pb-5 border-b border-neutral-100 dark:border-neutral-800/80">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Categorized Breakdown */}
                <div className="space-y-5 pt-5">
                  {project.techGroups.map((group) => (
                    <div key={group.label}>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500 mb-3">
                        {group.label}
                      </p>
                      <div className="divide-y divide-neutral-100 dark:divide-neutral-800/70">
                        {group.items.map((item) => (
                          <div
                            key={item.name}
                            className="py-2.5 first:pt-0 last:pb-0 grid grid-cols-12 gap-3 items-start"
                          >
                            <span className="col-span-4 text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                              {item.name}
                            </span>
                            <span className="col-span-8 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                              {item.role}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Experience CTA Card */}
              <div className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-textured-card p-6 text-center shadow-xs">
                <div className="size-11 mx-auto rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-900 dark:text-neutral-100 mb-3.5 shadow-2xs">
                  <Rocket size={18} />
                </div>
                <h3 className="font-syne text-lg font-bold text-neutral-900 dark:text-neutral-100">
                  Experience {project.title} Live
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-xs mx-auto leading-relaxed">
                  Explore the deployed build directly in your browser or inspect
                  the engineering details.
                </p>
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-sm hover:opacity-90 transition-opacity"
                  >
                    <span>Open in New Tab</span>
                    <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <Link
                    href="/#contact"
                    className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-sm hover:opacity-90 transition-opacity"
                  >
                    <span>Request Walkthrough</span>
                    <ArrowUpRight size={15} />
                  </Link>
                )}
              </div>
            </aside>
          </div>
        </section>

        {/* BOTTOM RELATED PROJECTS SECTION */}
        <section className="border-t border-neutral-200/70 dark:border-neutral-800/70 pt-12 sm:pt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-syne text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100">
                More Projects in Portfolio
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                Continue exploring other Laravel, React, ML, and WordPress
                builds.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors shrink-0"
            >
              <span>View All Projects</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2">
            {relatedProjects.map((item, idx) => (
              <ProjectCard key={item.id} project={item} index={idx} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
