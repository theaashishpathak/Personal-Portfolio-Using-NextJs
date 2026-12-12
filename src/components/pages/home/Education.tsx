"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, ArrowUpRight } from "lucide-react";
import { ACHIEVEMENT_HIGHLIGHTS, EDUCATION } from "@/data/education";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

export default function Education() {
  const [primaryDegree, ...priorSchooling] = EDUCATION;

  return (
    <section
      id="achievements"
      className="border-t border-neutral-200/60 dark:border-neutral-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleMuted="Education &"
          titlePrimary="Achievements"
          subtitle="Academic foundation in computer science alongside published IEEE research and certifications."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN (5 cols): Flat Hairline-Divided Recognition Ledger (No Nested Cards) */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5 rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-textured-card p-6 sm:p-7 shadow-xs"
          >
            <div className="flex items-center justify-between pb-4 border-b border-neutral-200/80 dark:border-neutral-800/80">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                <Award size={15} className="text-[#8a5d33] dark:text-[#d4b483]" />
                <span>Research &amp; Recognition</span>
              </div>
              <Link
                href="/achievements"
                className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white underline-offset-4 hover:underline transition-colors"
              >
                View all
                <ArrowUpRight size={13} />
              </Link>
            </div>

            <div className="divide-y divide-neutral-200/80 dark:divide-neutral-800/80">
              {ACHIEVEMENT_HIGHLIGHTS.map((item) => (
                <div key={item.id} className="py-4 first:pt-5 last:pb-1">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="rounded-full bg-neutral-100 dark:bg-neutral-800 px-2.5 py-0.5 text-[11px] font-medium text-neutral-700 dark:text-neutral-300">
                      {item.badge}
                    </span>
                    <span className="font-mono text-xs text-neutral-600 dark:text-neutral-400 tabular-nums">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="font-syne text-sm sm:text-base font-bold text-neutral-900 dark:text-neutral-100">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-start gap-1.5 hover:underline underline-offset-4"
                      >
                        <span>{item.title}</span>
                        <ArrowUpRight
                          size={14}
                          className="shrink-0 mt-1 text-neutral-500 dark:text-neutral-400 group-hover/link:text-neutral-900 dark:group-hover/link:text-neutral-100"
                        />
                      </a>
                    ) : (
                      item.title
                    )}
                  </h3>

                  <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN (7 cols): Primary Engineering Degree + Compact Prior Schooling Note */}
          <div className="lg:col-span-7 space-y-5">
            {primaryDegree && (
              <motion.article
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-2xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#8a5d33] dark:text-[#d4b483]">
                      {primaryDegree.level}
                    </span>
                    <h3 className="font-syne text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mt-1">
                      {primaryDegree.degree}
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                      {primaryDegree.institute} · {primaryDegree.location}
                    </p>
                  </div>

                  <span className="font-mono text-xs text-neutral-600 dark:text-neutral-400 shrink-0 sm:pt-1 tabular-nums">
                    {primaryDegree.period}
                  </span>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-5">
                  {primaryDegree.specialization} — {primaryDegree.note}
                </p>

                <div className="flex flex-wrap gap-2">
                  {primaryDegree.coreAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-neutral-100/90 dark:bg-neutral-800/90 px-3 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-300"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </motion.article>
            )}

            {priorSchooling.length > 0 && (
              <div className="rounded-2xl border border-neutral-200/70 dark:border-neutral-800/70 px-5 py-4 text-xs text-neutral-600 dark:text-neutral-400">
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-2">
                  Prior Schooling
                </p>
                <ul className="space-y-1.5">
                  {priorSchooling.map((school) => (
                    <li
                      key={school.id}
                      className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5"
                    >
                      <span>
                        <strong className="font-medium text-neutral-800 dark:text-neutral-200">
                          {school.level}
                        </strong>{" "}
                        — {school.institute}, {school.location}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums">
                        {school.period}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
