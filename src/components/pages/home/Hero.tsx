"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { PROFILE } from "@/data/profile";
import Button from "@/components/ui/Button";
import SocialLinks from "@/components/ui/SocialLinks";
import { DEFAULT_TRANSITION } from "@/lib/animations";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-[calc(100vh-5.25rem)] flex items-center py-8 sm:py-10"
    >
      {/* Theme-aware architectural developer backdrops */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        <Image
          src="/images/hero-dev-bg-light.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right block dark:hidden opacity-90"
        />
        <Image
          src="/images/hero-dev-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right hidden dark:block opacity-85"
        />
        {/* Adaptive gradient overlays for crisp text contrast in both light & dark modes */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#fafafa] via-[#fafafa]/70 to-transparent dark:from-[#09090b] dark:via-[#09090b]/75 dark:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#fafafa] via-transparent to-[#fafafa]/50 dark:from-[#09090b] dark:via-transparent dark:to-[#09090b]/50" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={DEFAULT_TRANSITION}
          className="max-w-2xl flex flex-col items-start"
        >
          {/* Monospace Engineering Kicker */}
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400 mb-3 flex items-center gap-2">
            <span className="text-[#9a6b3e] dark:text-[#d4b483]">~/</span>
            <span>
              {PROFILE.name} · {PROFILE.location}
            </span>
          </p>

          {/* Balanced Display H1 */}
          <h1 className="font-syne text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight leading-[1.06] text-neutral-900 dark:text-neutral-100">
            <span className="text-neutral-400 dark:text-neutral-500 block">
              {PROFILE.headlineLead}
            </span>
            <span>
              {PROFILE.headlineTail.replace(/\.$/, "")}
              <span className="text-[#9a6b3e] dark:text-[#d4b483]">.</span>
            </span>
          </h1>

          {/* Concise Bio */}
          <p className="mt-5 text-sm sm:text-base lg:text-lg text-neutral-600 dark:text-neutral-400 max-w-xl leading-relaxed font-sans">
            {PROFILE.summary}
          </p>

          {/* Primary & Secondary Actions */}
          <div className="flex flex-wrap items-center gap-3.5 mt-7">
            <Button href="/#contact" variant="primary" size="lg">
              Get in Touch
              <ArrowRight size={16} />
            </Button>
            <Button
              href={PROFILE.resumeUrl}
              external
              variant="secondary"
              size="lg"
            >
              <Download size={16} />
              Download Resume
            </Button>
          </div>

          {/* Social Row */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <SocialLinks variant="icon" />
            <span className="hidden sm:inline-block h-5 w-px bg-neutral-200 dark:bg-neutral-800" />
            <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
              {PROFILE.stackSummary}
            </span>
          </div>

          {/* Clickable Scroll Indicator */}
          <a
            href="#about"
            className="group hidden lg:inline-flex items-center gap-3 mt-10 text-xs text-neutral-400 dark:text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors"
          >
            <span className="inline-flex items-center justify-center w-4 h-6 rounded-full border border-neutral-300 dark:border-neutral-700 group-hover:border-neutral-900 dark:group-hover:border-neutral-300 transition-colors">
              <span className="w-1 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500 group-hover:bg-neutral-900 dark:group-hover:bg-neutral-200 animate-bounce" />
            </span>
            <span>Scroll to explore</span>
            <span className="h-px w-16 bg-neutral-200 dark:bg-neutral-800 group-hover:w-20 group-hover:bg-neutral-400 dark:group-hover:bg-neutral-600 transition-all" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
