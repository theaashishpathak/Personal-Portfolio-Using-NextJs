"use client";

import React from "react";
import { motion } from "framer-motion";
import { EASE_OUT, VIEWPORT_ONCE } from "@/lib/animations";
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
  return (
    <span className={cn("block", className)}>
      <motion.span
        initial={{ y: 12, opacity: 0 }}
        animate={immediate ? { y: 0, opacity: 1 } : undefined}
        whileInView={immediate ? undefined : { y: 0, opacity: 1 }}
        viewport={immediate ? undefined : VIEWPORT_ONCE}
        transition={{ duration: 0.5, delay, ease: EASE_OUT }}
        className={cn("block", innerClassName)}
      >
        {children}
      </motion.span>
    </span>
  );
}
