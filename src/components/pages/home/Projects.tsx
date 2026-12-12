"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import EditorialCtaRow from "@/components/ui/EditorialCtaRow";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

export default function Projects() {
  const [flagship, ...selectedBuilds] = FEATURED_PROJECTS;

  return (
    <section
      id="projects"
      className="border-t border-neutral-200/60 dark:border-neutral-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleMuted="Featured"
          titlePrimary="Projects"
          subtitle="Shipped Laravel, international WordPress client builds, and machine learning work — each with a full breakdown."
        />

        {/* 1. FLAGSHIP HERO SPREAD (Full-Width 12-Col Asymmetric Showcase) */}
        {flagship && (
          <motion.article
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center pb-12 sm:pb-16 border-b border-neutral-200/80 dark:border-neutral-800/80"
          >
            {/* Visual (7 cols) */}
            <Link
              href={`/projects/${flagship.slug}`}
              className="lg:col-span-7 relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950 transition-colors duration-300 group-hover:border-[#8a5d33]/50 dark:group-hover:border-[#d4b483]/45"
            >
              <Image
                src={flagship.image}
                alt={`${flagship.title} live production preview`}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                quality={90}
              />
            </Link>

            {/* Editorial Copy (5 cols) */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-600 dark:text-neutral-400">
                <span className="inline-flex items-center gap-1.5 text-[#8a5d33] dark:text-[#d4b483] font-semibold">
                  <span
                    className="size-1.5 rounded-full bg-emerald-500"
                    aria-hidden="true"
                  />
                  {flagship.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{flagship.year}</span>
                <span aria-hidden="true">·</span>
                <span>{flagship.displayUrl}</span>
              </div>

              <h3 className="mt-3 font-syne text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100 leading-[1.08]">
                <Link
                  href={`/projects/${flagship.slug}`}
                  className="hover:underline underline-offset-4"
                >
                  {flagship.title}
                </Link>
              </h3>

              <p className="mt-1.5 text-sm sm:text-base font-medium text-neutral-700 dark:text-neutral-300">
                {flagship.subtitle}
              </p>

              <p className="mt-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {flagship.description}
              </p>

              {/* Inline Tech Line */}
              <p className="mt-5 pt-4 w-full border-t border-neutral-200/70 dark:border-neutral-800/70 font-mono text-xs text-neutral-600 dark:text-neutral-400">
                {flagship.tech.join(" · ")}
              </p>

              {/* Single Clear Action */}
              <div className="mt-6">
                <Button
                  href={`/projects/${flagship.slug}`}
                  variant="primary"
                  size="md"
                >
                  View Case Study
                  <ArrowRight size={15} />
                </Button>
              </div>
            </div>
          </motion.article>
        )}

        {/* 2. SELECTED BUILDS — Hairline-Divided Editorial Rows */}
        <div className="divide-y divide-neutral-200/80 dark:divide-neutral-800/80">
          {selectedBuilds.map((project, index) => {
            const detailHref = `/projects/${project.slug}`;
            return (
              <motion.article
                key={project.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                transition={{ delay: index * 0.05 }}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center py-9 sm:py-11"
              >
                {/* Preview Thumbnail (5 cols) */}
                <Link
                  href={detailHref}
                  className="lg:col-span-5 relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950 transition-colors duration-300 group-hover:border-[#8a5d33]/50 dark:group-hover:border-[#d4b483]/45"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} live preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    quality={90}
                  />
                </Link>

                {/* Row Editorial Details (7 cols) */}
                <div className="lg:col-span-7 flex flex-col items-start">
                  <div className="w-full flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-neutral-600 dark:text-neutral-400">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[#8a5d33] dark:text-[#d4b483] font-semibold">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.industry}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>
                    <span className="text-neutral-600 dark:text-neutral-400">
                      {project.displayUrl}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-syne text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
                    <Link
                      href={detailHref}
                      className="hover:underline underline-offset-4"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-1 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
                    {project.description}
                  </p>

                  <div className="mt-5 w-full flex flex-wrap items-center justify-between gap-4">
                    <p className="font-mono text-xs text-neutral-600 dark:text-neutral-400">
                      {project.tech.slice(0, 4).join(" · ")}
                    </p>

                    <Button href={detailHref} variant="link">
                      <span>View Case Study</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* 3. FULL-WIDTH EDITORIAL EXPLORE LINK */}
        <EditorialCtaRow
          title="Explore All Projects"
          href="/projects"
          borderedBottom
        />
      </div>
    </section>
  );
}
