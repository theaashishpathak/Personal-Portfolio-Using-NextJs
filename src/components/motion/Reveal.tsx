"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type ReactNode, useSyncExternalStore } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

const emptySubscribe = () => () => {};

/**
 * One-time subtle section entrance animation (fade + small vertical shift)
 * that keeps SSR and initial client hydration identical and respects
 * `prefers-reduced-motion`.
 */
export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isMounted || prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.34, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
