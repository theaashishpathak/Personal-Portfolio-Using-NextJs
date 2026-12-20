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
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={cn("mb-10 sm:mb-14 text-left", className)}
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-10 pb-6 border-b border-border-subtle">
        <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.04]">
          <span className="text-ink-muted">{titleMuted} </span>
          <span className="text-ink-primary">{titlePrimary}</span>
        </h2>

        {subtitle && (
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed font-sans max-w-md lg:text-right">
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}
