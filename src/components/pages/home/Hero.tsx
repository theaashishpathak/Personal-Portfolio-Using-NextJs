"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { PROFILE } from "@/data/profile";
import Button from "@/components/ui/Button";
import SocialLinks from "@/components/ui/SocialLinks";
import HeroCanvas from "./HeroCanvas";
import { DEFAULT_TRANSITION } from "@/lib/animations";

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Layered scroll parallax: canvas drifts slower while foreground rises cleanly
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden min-h-[calc(100vh-5.25rem)] flex items-center justify-center py-12 sm:py-16"
    >
      {/* Parallax Cursor-Tracking Magnetic Dot-Matrix & Constellation Canvas */}
      <motion.div
        aria-hidden="true"
        style={mounted ? { y: bgY } : undefined}
        className="pointer-events-none absolute -inset-y-12 inset-x-0 will-change-transform"
      >
        <HeroCanvas />
      </motion.div>

      {/* Centered Editorial Content with Scroll Parallax */}
      <motion.div
        style={mounted ? { y: contentY, opacity: contentOpacity } : undefined}
        className="relative z-10 mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={DEFAULT_TRANSITION}
          className="flex flex-col items-center text-center"
        >
          {/* Centered Display H1 */}
          <h1 className="font-syne text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.025em] leading-[1.05] text-neutral-900 dark:text-neutral-100">
            <span className="text-neutral-500 dark:text-neutral-400 block">
              {PROFILE.headlineLead}
            </span>
            <span>
              {PROFILE.headlineTail.replace(/\.$/, "")}
              <span className="text-[#8a5d33] dark:text-[#d4b483]">.</span>
            </span>
          </h1>

          {/* Centered Concise Bio */}
          <p className="mt-5 text-sm sm:text-base lg:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed font-sans">
            {PROFILE.summary}
          </p>

          {/* Centered Primary & Secondary Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 mt-8">
            <Button
              href="/#contact"
              variant="primary"
              size="lg"
              icon={<ArrowUpRight size={15} strokeWidth={2} />}
            >
              Get in Touch
            </Button>
            <Button
              href={PROFILE.resumeUrl}
              external
              variant="secondary"
              size="lg"
              icon={<Download size={15} strokeWidth={2} />}
            >
              Download Resume
            </Button>
          </div>

          {/* Centered Socials & Stack */}
          <div className="mt-8 flex flex-col items-center gap-3.5">
            <SocialLinks variant="icon" className="justify-center" />
            <span className="text-xs font-mono text-neutral-600 dark:text-neutral-400">
              {PROFILE.stackSummary}
            </span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
