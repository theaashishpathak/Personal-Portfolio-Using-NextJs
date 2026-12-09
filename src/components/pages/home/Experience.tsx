"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { EXPERIENCES } from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-neutral-200/60 dark:border-neutral-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          icon={<Briefcase size={13} />}
          titleMuted="Work"
          titlePrimary="Experience"
          metaNote="Timeline"
          subtitle="Shipping production websites and real-world software in collaborative engineering teams."
        />

        {/* Vertical Left-Rail Timeline */}
        <div className="relative max-w-4xl mx-auto">
          <div
            aria-hidden="true"
            className="absolute left-4 sm:left-5 top-2 bottom-2 w-px bg-neutral-200 dark:bg-neutral-800"
          />

          <div className="space-y-6 sm:space-y-8">
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                transition={{ delay: index * 0.1 }}
                className="relative pl-12 sm:pl-14"
              >
                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className={`absolute left-2 sm:left-3 top-6 size-4 rounded-full border-2 flex items-center justify-center ${
                    exp.current
                      ? "border-neutral-900 dark:border-neutral-100 bg-neutral-900 dark:bg-neutral-100"
                      : "border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#09090b]"
                  }`}
                >
                  {exp.current && (
                    <span className="size-1.5 rounded-full bg-white dark:bg-neutral-950" />
                  )}
                </div>

                {/* Experience Card */}
                <article
                  className={`rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 p-5 sm:p-6 transition-all duration-300 hover:translate-x-0.5 hover:border-neutral-300 dark:hover:border-neutral-700 hover:shadow-md ${
                    exp.current
                      ? "bg-white/95 dark:bg-[#121215] shadow-xs"
                      : "bg-white/70 dark:bg-neutral-900/60"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="size-10 rounded-xl border border-neutral-200/90 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center font-syne text-xs font-extrabold text-neutral-800 dark:text-neutral-200 shrink-0">
                        {exp.companyShort}
                      </div>
                      <div>
                        <h3 className="font-syne text-lg sm:text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                          {exp.role}
                        </h3>
                        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                          {exp.company} · {exp.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-center">
                      {exp.current && (
                        <span className="rounded-full bg-neutral-900 dark:bg-neutral-100 text-neutral-50 dark:text-neutral-950 px-2.5 py-0.5 text-[10px] font-semibold">
                          Current
                        </span>
                      )}
                      <span className="text-xs sm:text-sm font-mono text-neutral-500 dark:text-neutral-400">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-5 list-disc pl-4 marker:text-neutral-400 dark:marker:text-neutral-600">
                    {exp.highlights.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-neutral-100/90 dark:bg-neutral-800/90 px-3 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
