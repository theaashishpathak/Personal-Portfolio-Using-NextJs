"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

const PROOF_COLUMNS = [
  {
    label: "Shipped",
    headline: "25+ Live Sites"
  },
  {
    label: "Research",
    headline: "IEEE MRIE 2025",
    href: "https://ieeexplore.ieee.org/abstract/document/11156776"
  },
  {
    label: "Core Stack",
    headline: "Full-Stack Web"
  }
] as const;

export default function About() {
  const [leadParagraph, supportingParagraph] = PROFILE.aboutParagraphs;

  return (
    <section
      id="about"
      className="border-t border-neutral-200/60 dark:border-neutral-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleMuted="A Bit"
          titlePrimary="About Me"
          subtitle="Engineering reliable web products with an eye for speed, craft, and maintainability."
        />

        {/* Balanced 4 / 8 Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* LEFT (4 cols): Clean Unframed Portrait */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-4 max-w-sm lg:max-w-none"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-900">
              <Image
                src={PROFILE.avatar}
                alt={PROFILE.name}
                fill
                sizes="(max-width: 1024px) 90vw, 360px"
                className="object-cover object-top"
              />
            </div>
          </motion.div>

          {/* RIGHT (8 cols): Top-Aligned Greeting + Cohesive Prose + Left-Anchored Quote + Proof Strip */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            transition={{ delay: 0.06 }}
            className="lg:col-span-8 flex flex-col justify-between gap-6"
          >
            {/* Greeting + Cohesive Bio */}
            <div className="space-y-5">
              <h3 className="font-syne text-3xl sm:text-[2rem] font-extrabold tracking-tight leading-none text-neutral-900 dark:text-neutral-100">
                Hey, I&apos;m {PROFILE.firstName}
                <span className="text-[#8a5d33] dark:text-[#d4b483]">.</span>
              </h3>

              <div className="space-y-4 max-w-[58ch]">
                {leadParagraph && (
                  <p className="text-base sm:text-[1.0625rem] text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    {leadParagraph}
                  </p>
                )}

                {supportingParagraph && (
                  <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {supportingParagraph}
                  </p>
                )}
              </div>

              {/* Quiet Left-Anchored Quote + Handwritten Sign-Off */}
              <blockquote className="pt-2 max-w-[58ch]">
                <p className="text-base italic text-neutral-800 dark:text-neutral-200 leading-relaxed">
                  “{PROFILE.quote}”
                </p>
                <p className="mt-1.5 font-hand text-2xl text-[#8a5d33] dark:text-[#d4b483]">
                  — {PROFILE.name}
                </p>
              </blockquote>
            </div>

            {/* Crisp 3-Column Proof Strip (Locked to Portrait Bottom Edge) */}
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-neutral-200/80 dark:border-neutral-800/80">
              {PROOF_COLUMNS.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a5d33] dark:text-[#d4b483]">
                    {item.label}
                  </dt>
                  <dd className="font-sans text-base sm:text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 tabular-nums">
                    {"href" in item && item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#8a5d33] dark:hover:text-[#d4b483] transition-colors"
                      >
                        <span>{item.headline}</span>
                        <ArrowUpRight size={14} className="shrink-0" />
                      </a>
                    ) : (
                      item.headline
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
