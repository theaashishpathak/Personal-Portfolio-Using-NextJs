"use client";

import React from "react";
import { motion } from "framer-motion";

interface FloatingCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  speed?: "slow" | "fast";
  yOffset?: number;
}

export default function FloatingCard({
  children,
  className = "",
  delay = 0,
  yOffset = 8
}: FloatingCardProps) {
  return (
    <motion.div
      animate={{
        y: [-yOffset, yOffset, -yOffset],
        rotate: [-0.5, 0.5, -0.5]
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
        delay
      }}
      className={`rounded-2xl bg-[rgba(8,20,18,0.8)] backdrop-blur-2xl border border-white/15 p-4 shadow-2xl ${className}`}
    >
      {children}
    </motion.div>
  );
}
