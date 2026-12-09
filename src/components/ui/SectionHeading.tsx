"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  icon?: React.ReactNode;
  titleMuted: string;
  titlePrimary: string;
  subtitle?: string;
  metaNote?: string;
  className?: string;
}

export default function SectionHeading({
  index,
  eyebrow,
  icon,
  titleMuted,
  titlePrimary,
  subtitle,
  metaNote,
  className
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={cn("mb-12 sm:mb-14 text-left", className)}
    >
      {/* Swiss Editorial Index Row with Full-Width Hairline */}
      <div className="flex items-center gap-3.5 mb-5">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-600 dark:text-neutral-400 shrink-0">
          {index && (
            <span className="text-[#9a6b3e] dark:text-[#d4b483]">{index}</span>
          )}
          {index && (
            <span className="text-neutral-300 dark:text-neutral-700">/</span>
          )}
          {icon && (
            <span className="text-[#9a6b3e] dark:text-[#d4b483]">{icon}</span>
          )}
          <span>{eyebrow}</span>
        </span>

        <span className="h-px flex-1 bg-neutral-200/80 dark:bg-neutral-800/90" />

        {metaNote && (
          <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500 shrink-0">
            {metaNote}
          </span>
        )}
      </div>

      {/* Left-Aligned Split-Tone Display H2 + Right-Aligned Subtitle on Desktop */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-10">
        <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.05]">
          <span className="text-neutral-400 dark:text-neutral-500">
            {titleMuted}{" "}
          </span>
          <span className="text-neutral-900 dark:text-neutral-100">
            {titlePrimary}
          </span>
        </h2>

        {subtitle && (
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans max-w-md lg:text-right">
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}
