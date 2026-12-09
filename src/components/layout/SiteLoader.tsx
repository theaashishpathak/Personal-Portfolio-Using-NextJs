"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/profile";

export default function SiteLoader() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#09090b] text-white select-none"
    >
      {/* Circular Monochrome Ink Portrait */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.86 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative size-28 sm:size-32 rounded-full overflow-hidden bg-white ring-1 ring-white/20 shadow-[0_0_50px_-10px_rgba(255,255,255,0.2)]"
      >
        <Image
          src={PROFILE.headerAvatar}
          alt={PROFILE.name}
          fill
          priority
          sizes="128px"
          className="object-cover object-top"
        />
      </motion.div>

      {/* Tracked Uppercase Name & Role */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.12 }}
        className="mt-6 text-center px-4"
      >
        <p className="font-syne text-sm sm:text-base font-bold uppercase tracking-[0.35em] text-white">
          {PROFILE.name}
        </p>
        <p className="mt-2 font-sans text-[10px] sm:text-xs font-medium uppercase tracking-[0.28em] text-neutral-500">
          {PROFILE.role}
        </p>
      </motion.div>

      {/* Subtle Minimalist Progress Line */}
      <div className="mt-6 w-28 h-[2px] rounded-full bg-neutral-800 overflow-hidden">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full bg-white"
        />
      </div>
    </motion.div>
  );
}
