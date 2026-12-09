"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useSyncExternalStore } from "react";

import { EASE_OUT_EXPO, MOTION_DURATION, VIEWPORT_ONCE } from "@/lib/motion";

type TextRevealProps = {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
};

const emptySubscribe = () => () => {};

/**
 * Progressive line-by-line typographic reveal that keeps SSR and initial
 * client hydration identical and renders immediately under reduced motion.
 */
export function TextReveal({
  lines,
  as: Tag = "h2",
  className = "",
}: TextRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isMounted || prefersReducedMotion) {
    return (
      <Tag className={className}>
        {lines.map((line, index) => (
          <span key={`${line}-${index}`} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={{ opacity: 0, y: "28%" }}
            whileInView={{ opacity: 1, y: "0%" }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: MOTION_DURATION.reveal,
              delay: index * 0.07,
              ease: EASE_OUT_EXPO,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
