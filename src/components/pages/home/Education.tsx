"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, ArrowUpRight, GraduationCap } from "lucide-react";
import { ACHIEVEMENT_HIGHLIGHTS, EDUCATION } from "@/data/education";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

export default function Education() {
  return (
    <section
      id="achievements"
      className="border-t border-neutral-200/60 dark:border-neutral-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Credentials"
          icon={<GraduationCap size={13} />}
          titleMuted="Education &"
          titlePrimary="Achievements"
          metaNote="Verified"
          subtitle="Academic foundation in computer science alongside published IEEE research and certifications."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN (5 cols): Verified Achievements & Research Summary */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5 rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-textured-card p-6 sm:p-7 shadow-xs"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                <Award size={15} />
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

            <div className="space-y-4">
              {ACHIEVEMENT_HIGHLIGHTS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-neutral-200/70 dark:border-neutral-800/80 bg-white/90 dark:bg-neutral-900/80 p-4 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="rounded-full bg-neutral-100 dark:bg-neutral-800 px-2.5 py-0.5 text-[10px] font-semibold text-neutral-700 dark:text-neutral-300">
                      {item.badge}
                    </span>
                    <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500">
                      {item.year}
                    </span>
                  </div>

                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-start gap-1.5 font-syne text-sm sm:text-base font-bold text-neutral-900 dark:text-neutral-100 hover:underline underline-offset-4"
                    >
                      <span>{item.title}</span>
                      <ArrowUpRight
                        size={14}
                        className="shrink-0 mt-1 text-neutral-400 group-hover/link:text-neutral-900 dark:group-hover/link:text-neutral-100"
                      />
                    </a>
                  ) : (
                    <h3 className="font-syne text-sm sm:text-base font-bold text-neutral-900 dark:text-neutral-100">
                      {item.title}
                    </h3>
                  )}

                  <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN (7 cols): Vertical Stack of Education Cards */}
          <div className="lg:col-span-7 space-y-4">
            {EDUCATION.map((item, idx) => (
              <motion.article
                key={item.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                transition={{ delay: idx * 0.08 }}
                className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-[#121215] p-5 sm:p-6 shadow-2xs hover:-translate-y-1 hover:shadow-md hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                      {item.level}
                    </span>
                    <h3 className="font-syne text-lg sm:text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mt-0.5">
                      {item.degree}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-0.5">
                      {item.institute} · {item.location}
                    </p>
                  </div>

                  <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 shrink-0 sm:pt-1">
                    {item.period}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                  {item.specialization} — {item.note}
                </p>

                <div className="flex flex-wrap gap-2">
                  {item.coreAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-neutral-100/90 dark:bg-neutral-800/90 px-3 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-300"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
