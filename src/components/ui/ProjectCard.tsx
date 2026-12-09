"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/projects";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const visibleTech = project.tech.slice(0, 3);
  const extraCount = project.tech.length - visibleTech.length;
  const detailHref = `/projects/${project.slug}`;

  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      transition={{ delay: (index % 2) * 0.08 }}
      className="group relative flex flex-col justify-between rounded-3xl bg-white dark:bg-neutral-900/90 border border-neutral-200/80 dark:border-neutral-800 shadow-xs hover:shadow-xl hover:border-[#9a6b3e]/35 dark:hover:border-[#d4b483]/35 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
    >
      {/* Retained Browser Mockup Spotlight Stage */}
      <Link
        href={detailHref}
        className="relative block w-full overflow-hidden p-4 sm:p-5 lg:p-6 bg-textured-card border-b border-neutral-200/70 dark:border-neutral-800/80 select-none"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.45),transparent_65%)] dark:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_65%)] pointer-events-none"
        />

        {/* Floating category pill */}
        <span className="absolute top-3 right-3 z-10 inline-flex items-center px-2.5 py-1 rounded-full bg-neutral-950/75 text-white text-[11px] font-medium backdrop-blur-md shadow-md">
          {project.category}
        </span>

        {/* Browser Mockup Frame */}
        <div className="relative w-full rounded-2xl overflow-hidden border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-md">
          <div className="bg-[#f3f5f8] dark:bg-[#181b20] border-b border-neutral-200/80 dark:border-neutral-800 px-3 py-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="size-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
              <span className="size-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
              <span className="size-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            </div>
            <div className="flex-1 max-w-[220px] sm:max-w-[260px] mx-auto rounded-full bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 px-3 py-0.5 text-center font-mono text-[10px] text-neutral-400 dark:text-neutral-500 truncate">
              {project.displayUrl}
            </div>
            <div className="w-8 shrink-0" aria-hidden="true" />
          </div>

          <div className="relative w-full aspect-[16/9] overflow-hidden bg-neutral-100 dark:bg-neutral-950">
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              quality={90}
            />
          </div>
        </div>
      </Link>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        {/* Identity Row */}
        <Link href={detailHref} className="flex items-start gap-3.5 group/title">
          <div className="size-12 rounded-xl shrink-0 shadow-xs border border-neutral-200/70 dark:border-neutral-700/70 bg-white dark:bg-neutral-800 flex items-center justify-center font-syne text-sm font-extrabold text-neutral-900 dark:text-neutral-100 group-hover:scale-105 transition-transform">
            {project.monogram}
          </div>
          <div className="min-w-0">
            <h3 className="font-syne text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight truncate group-hover/title:underline underline-offset-4">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm font-medium text-neutral-500 dark:text-neutral-400 mt-0.5 truncate">
              {project.subtitle}
            </p>
          </div>
        </Link>

        {/* Description */}
        <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 line-clamp-3">
          {project.description}
        </p>

        {/* Tech Badges */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {visibleTech.map((item) => (
            <span
              key={item}
              className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200/50 dark:border-neutral-700/50"
            >
              {item}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200/60 dark:border-neutral-700/60">
              +{extraCount}
            </span>
          )}
        </div>

        {/* Card Footer Row */}
        <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <Link
              href={detailHref}
              className="inline-flex items-center gap-1.5 py-2 px-3 -ml-2 rounded-xl text-xs sm:text-sm font-bold text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <span>Case Study</span>
              <ArrowRight size={14} />
            </Link>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live site`}
                title="Live site"
                className="inline-flex items-center gap-1 py-2 px-2.5 rounded-xl text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Live</span>
                <ArrowUpRight size={14} />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code`}
                title="Source code"
                className="p-2 rounded-xl text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                <Github size={15} />
              </a>
            )}
          </div>

          <span className="font-mono text-[10px] uppercase tracking-wider text-[#9a6b3e] dark:text-[#d4b483] shrink-0">
            {project.handwrittenNote}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
