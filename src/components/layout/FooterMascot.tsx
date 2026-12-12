"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";

const DEV_QUIPS = [
  "$ git push origin main ✓",
  "// 0 errors, 0 warnings",
  "$ wp plugin activate magic",
  "// thanks for visiting!"
];

export default function FooterMascot() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [quipIndex, setQuipIndex] = useState(0);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const shouldReveal = mounted && (prefersReducedMotion || isInView);

  const cycleQuip = () => {
    setQuipIndex((prev) => (prev + 1) % DEV_QUIPS.length);
  };

  return (
    <div
      ref={containerRef}
      className="hidden xl:flex flex-col items-end absolute right-6 bottom-0 z-20 pointer-events-none select-none"
    >
      {/* Interactive mini terminal bubble */}
      <motion.div
        initial={false}
        animate={
          hovered
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 6, scale: 0.94 }
        }
        transition={{ duration: 0.2 }}
        className="mb-1.5 mr-3 rounded-xl rounded-br-xs border border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-md px-3 py-1.5 font-mono text-[11px] text-neutral-800 dark:text-neutral-200 shadow-lg whitespace-nowrap flex items-center gap-2"
      >
        <span className="size-1.5 rounded-full bg-[#9a6b3e] dark:bg-[#d4b483] shrink-0" />
        <span>{DEV_QUIPS[quipIndex]}</span>
      </motion.div>

      {/* Editorial manga-style ink developer illustration */}
      <motion.button
        type="button"
        aria-label="Cycle developer note"
        onClick={cycleQuip}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        initial={false}
        animate={
          shouldReveal
            ? { y: hovered ? -6 : 2, opacity: 1 }
            : { y: 56, opacity: 0 }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 180, damping: 24, mass: 0.9 }
        }
        className="pointer-events-auto relative w-28 h-28 lg:w-32 lg:h-32 mb-2 dark:mb-0 rounded-full dark:rounded-none overflow-hidden bg-[#09090b] dark:bg-transparent ring-2 ring-neutral-200 dark:ring-0 shadow-md dark:shadow-none cursor-pointer will-change-transform"
      >
        <Image
          src="/images/footer-dev-avatar.jpg"
          alt=""
          fill
          sizes="144px"
          className="object-cover object-bottom dark:object-contain dark:mix-blend-lighten"
        />
      </motion.button>
    </div>
  );
}
