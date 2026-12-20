"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface RevealTextProps {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
  innerClassName?: string;
}

export default function RevealText({
  children,
  delay = 0,
  immediate = false,
  className,
  innerClassName,
}: RevealTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <span className={cn("block", className)}>
        <span className={cn("block", innerClassName)}>{children}</span>
      </span>
    );
  }

  const shouldReveal = immediate || isInView;

  return (
    <span
      ref={containerRef}
      className={cn("block overflow-hidden py-[0.04em] -my-[0.04em]", className)}
    >
      <motion.span
        initial={{ y: "100%", opacity: 0 }}
        animate={shouldReveal ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
        transition={{ duration: 0.55, delay, ease: EASE_OUT }}
        className={cn("block will-change-transform", innerClassName)}
      >
        {children}
      </motion.span>
    </span>
  );
}
