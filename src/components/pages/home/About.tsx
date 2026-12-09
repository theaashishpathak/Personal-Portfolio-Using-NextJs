"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, User } from "lucide-react";
import { PROFILE } from "@/data/profile";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

const FOCUS_PILLARS = [
  "Custom WP Themes",
  "WP Plugin Development",
  "Laravel & Full-Stack",
  "React & Next.js",
  "Performance & SEO"
];

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-neutral-200/60 dark:border-neutral-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About"
          icon={<User size={13} />}
          titleMuted="A Bit"
          titlePrimary="About Me"
          metaNote="Profile"
          subtitle="Focused on shipping clean, fast, and maintainable web experiences."
        />

        {/* Open Editorial Split (No heavy outer box) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT: Editorial Portrait Frame + Location Tag */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none rounded-3xl overflow-hidden border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-100 dark:bg-neutral-900 shadow-lg">
              <Image
                src={PROFILE.avatar}
                alt={PROFILE.name}
                fill
                sizes="(max-width: 1024px) 90vw, 440px"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Floating bottom caption */}
              <div className="absolute bottom-4 inset-x-4 flex items-center justify-between gap-2 rounded-2xl bg-black/55 backdrop-blur-md border border-white/15 px-4 py-2.5 text-white">
                <div>
                  <p className="font-syne text-sm font-bold leading-tight">
                    {PROFILE.name}
                  </p>
                  <p className="text-[11px] text-neutral-300">
                    {PROFILE.role}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-mono text-neutral-200">
                  <MapPin size={11} />
                  Noida, IN
                </span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Editorial Copy + Bento Stats + Focus Pillars */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            transition={{ delay: 0.08 }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
          >
            <h3 className="font-syne text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 leading-snug">
              Engineering reliable web products with an eye for speed, craft,
              and maintainability.
            </h3>

            <div className="space-y-4">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <blockquote className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-textured-card px-5 py-4 text-sm sm:text-base italic text-neutral-800 dark:text-neutral-200">
              <p>“{PROFILE.quote}”</p>
              <footer className="mt-2 font-hand not-italic text-xl text-[#9a6b3e] dark:text-[#d4b483] text-right">
                — {PROFILE.name}
              </footer>
            </blockquote>

            {/* Bento Stat Cards */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-1">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-[#121215] p-4 sm:p-5 flex flex-col justify-between shadow-2xs"
                >
                  <span className="font-sans text-lg sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 whitespace-nowrap tabular-nums">
                    {stat.value}
                  </span>
                  <span className="text-[11px] sm:text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Focus Pillars */}
            <div className="pt-2">
              <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-3">
                Core Focus
              </p>
              <div className="flex flex-wrap gap-2">
                {FOCUS_PILLARS.map((pillar) => (
                  <span
                    key={pillar}
                    className="rounded-full border border-neutral-200/90 dark:border-neutral-800 bg-neutral-100/70 dark:bg-neutral-900/70 px-3.5 py-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    {pillar}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
