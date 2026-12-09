"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { type ReactNode, useRef, useSyncExternalStore } from "react";

type ParallaxProps = {
  children: ReactNode;
  offset?: number;
  className?: string;
};

const emptySubscribe = () => () => {};

/**
 * Lightweight scroll-linked vertical parallax wrapper for decorative depth layers.
 * Automatically renders statically when reduced motion is preferred.
 */
export function Parallax({
  children,
  offset = 32,
  className = "",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (!isMounted || prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
