"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/profile";
import SocialLinks from "@/components/ui/SocialLinks";
import FooterMascot from "./FooterMascot";

const FOOTER_SECTION_LINKS = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Experience", href: "/#experience" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Achievements", href: "/#achievements" },
  { name: "Contact", href: "/#contact" },
];

function useISTClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: PROFILE.timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
      setTime(formatted);
    };
    update();
    const interval = setInterval(update, 30000);
    return () => clearInterval(interval);
  }, []);

  return time;
}

export default function Footer() {
  const istTime = useISTClock();
  const year = new Date().getFullYear();
  const footerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });

  const parallaxX = useTransform(smoothProgress, [0, 1], ["-3%", "3%"]);
  const parallaxY = useTransform(smoothProgress, [0, 1], [12, 0]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer
      ref={footerRef}
      className="relative bg-neutral-100/80 dark:bg-[#09090b] text-neutral-900 dark:text-neutral-100 border-t border-neutral-200/80 dark:border-neutral-800/80 pt-20 sm:pt-28 pb-12 overflow-hidden transition-colors duration-300"
    >
      {/* Subtle monochrome top radial glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[38rem] h-[16rem] bg-neutral-900/[0.03] dark:bg-white/[0.04] blur-3xl rounded-full pointer-events-none"
      />

      {/* Parallax Full-Name Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-2 sm:bottom-1 flex items-center justify-center overflow-hidden px-4 py-1"
      >
        <motion.span
          style={
            prefersReducedMotion ? undefined : { x: parallaxX, y: parallaxY }
          }
          className="font-syne text-[10.5vw] sm:text-[9.5vw] font-extrabold uppercase tracking-tight leading-[1.18] text-neutral-900/[0.04] dark:text-white/[0.032] whitespace-nowrap will-change-transform"
        >
          Aashish
        </motion.span>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Status pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200/90 dark:border-neutral-800 bg-white/85 dark:bg-neutral-900/80 px-3.5 py-1 text-[11px] font-medium text-neutral-700 dark:text-neutral-300 mb-6 shadow-2xs">
          <span className="relative flex size-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
          </span>
          <span>{PROFILE.availability}</span>
        </div>

        {/* Wordmark & Tagline */}
        <div className="mb-8">
          <Link
            href="/#home"
            className="font-syne text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white hover:opacity-85 transition-opacity"
          >
            {PROFILE.name}
          </Link>
          <p className="mt-2.5 text-sm text-neutral-600 dark:text-neutral-400 font-sans">
            {PROFILE.role} · {PROFILE.location}
          </p>
        </div>

        {/* Section-ID Navigation Links */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-3 mb-9 text-sm text-neutral-600 dark:text-neutral-400"
        >
          {FOOTER_SECTION_LINKS.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Social Links (Theme-aware) */}
        <SocialLinks variant="icon" className="justify-center mb-8" />

        {/* Minimalist Sign-off */}
        <div className="pt-8 border-t border-neutral-200/80 dark:border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p className="font-mono uppercase tracking-[0.2em] text-[10px]">
            End of the line {istTime ? `· ${istTime} IST` : ""}
          </p>

          <p className="font-light text-neutral-600 dark:text-neutral-400">
            © {year} {PROFILE.name}. Crafted with care.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors cursor-pointer"
          >
            Back to top
            <ArrowUp size={13} />
          </button>
        </div>
      </div>

      {/* Editorial peeking developer illustration */}
      <FooterMascot />
    </footer>
  );
}
