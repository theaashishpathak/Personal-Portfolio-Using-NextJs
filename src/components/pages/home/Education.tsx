"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Award, ArrowUpRight } from "lucide-react";
import { ACHIEVEMENT_HIGHLIGHTS, EDUCATION } from "@/data/education";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

export default function Education() {
  const [primaryDegree, ...priorSchooling] = EDUCATION;
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <section
      id="achievements"
      className="border-t border-border-subtle py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleMuted="Education &"
          titlePrimary="Achievements"
          subtitle="Academic foundation in computer science alongside published IEEE research and certifications."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN (5 cols): Flat Hairline-Divided Recognition Ledger */}
          <motion.div
            variants={fadeUp}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5 rounded-3xl border border-border-subtle bg-textured-card p-6 sm:p-7 shadow-xs"
          >
            <div className="flex items-center justify-between pb-4 border-b border-border-subtle">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-ink-primary">
                <Award size={15} className="text-accent" />
                <span>Research &amp; Recognition</span>
              </div>
              <Link
                href="/achievements"
                className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted hover:text-accent underline-offset-4 hover:underline transition-colors"
              >
                View all
                <ArrowUpRight size={13} />
              </Link>
            </div>

            <div className="divide-y divide-border-subtle">
              {ACHIEVEMENT_HIGHLIGHTS.map((item) => (
                <div key={item.id} className="py-4 first:pt-5 last:pb-1">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="rounded-full bg-surface-muted px-2.5 py-0.5 text-[11px] font-medium text-ink-primary">
                      {item.badge}
                    </span>
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="font-syne text-sm sm:text-base font-bold text-ink-primary">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-start gap-1.5 hover:text-accent transition-colors"
                      >
                        <span>{item.title}</span>
                        <ArrowUpRight
                          size={14}
                          className="shrink-0 mt-1 text-ink-muted group-hover/link:text-accent"
                        />
                      </a>
                    ) : (
                      item.title
                    )}
                  </h3>

                  <p className="mt-1 text-xs text-ink-muted leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN (7 cols): Primary Engineering Degree + Prior Schooling */}
          <div className="lg:col-span-7 space-y-5">
            {primaryDegree && (
              <motion.article
                variants={fadeUp}
                initial={prefersReducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="rounded-3xl border border-border-subtle bg-textured-card p-6 sm:p-8 shadow-2xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold">
                      {primaryDegree.level}
                    </span>
                    <h3 className="font-syne text-xl sm:text-2xl font-bold tracking-tight text-ink-primary mt-1">
                      {primaryDegree.degree}
                    </h3>
                    <p className="text-sm text-ink-muted mt-1">
                      {primaryDegree.institute} · {primaryDegree.location}
                    </p>
                  </div>

                  <span className="font-mono text-xs text-ink-muted shrink-0 sm:pt-1 tabular-nums">
                    {primaryDegree.period}
                  </span>
                </div>

                <p className="text-sm text-ink-muted leading-relaxed mb-5">
                  {primaryDegree.specialization}. {primaryDegree.note}
                </p>

                <div className="flex flex-wrap gap-2">
                  {primaryDegree.coreAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-border-subtle bg-surface-muted px-3 py-1 text-xs font-medium text-ink-primary"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </motion.article>
            )}

            {priorSchooling.length > 0 && (
              <div className="rounded-2xl border border-border-subtle bg-textured-card px-5 py-4 text-xs text-ink-muted">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-2">
                  Prior Schooling
                </p>
                <ul className="space-y-1.5">
                  {priorSchooling.map((school) => (
                    <li
                      key={school.id}
                      className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5"
                    >
                      <span>
                        <strong className="font-medium text-ink-primary">
                          {school.level}
                        </strong>{" "}
                        · {school.institute}, {school.location}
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
