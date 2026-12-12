"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  titleMuted: string;
  titlePrimary: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeading({
  titleMuted,
  titlePrimary,
  subtitle,
  className
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={cn("mb-10 sm:mb-12 text-left", className)}
    >
      {/* Left-Aligned Split-Tone Display H2 + Right-Aligned Subtitle on Desktop */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-10 pb-6 border-b border-neutral-200/80 dark:border-neutral-800/80">
        <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.05]">
          <span className="text-neutral-500 dark:text-neutral-400">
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
