"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/lib/animations";
import RevealText from "@/components/ui/RevealText";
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
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <div ref={containerRef} className={cn("mb-10 sm:mb-14 text-left", className)}>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-10 pb-6 border-b border-border-subtle">
        <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.04]">
          <RevealText immediate={isInView}>
            <span className="text-ink-muted">{titleMuted} </span>
            <span className="text-ink-primary">{titlePrimary}</span>
          </RevealText>
        </h2>

        {subtitle && (
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={
              prefersReducedMotion || isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 10 }
            }
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
            className="text-sm sm:text-base text-ink-muted leading-relaxed font-sans max-w-md lg:text-right"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  );
}
