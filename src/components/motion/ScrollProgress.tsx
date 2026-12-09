"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Subtle top hairline scroll-progress indicator.
 * Hidden when reduced motion is preferred.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });
  const prefersReducedMotion = useReducedMotion();
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isMounted || prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-accent via-accent-secondary to-accent"
    />
  );
}
