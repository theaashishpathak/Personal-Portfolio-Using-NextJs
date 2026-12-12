"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { NAV_ITEMS } from "@/data/navigation";
import { PROFILE } from "@/data/profile";
import MobileNav from "./MobileNav";

const TRACKED_SECTIONS = [
  "home",
  "about",
  "experience",
  "projects",
  "achievements",
] as const;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  // Zero-reflow IntersectionObserver scroll-spy for homepage sections
  useEffect(() => {
    if (pathname !== "/") return;

    const elements = TRACKED_SECTIONS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0,
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMenuOpen(false));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  const isActive = (href: string) => {
    if (pathname === "/") {
      if (href === "/") return activeSection === "home";
      if (href === "/#about") return activeSection === "about";
      if (href === "/#experience") return activeSection === "experience";
      if (href === "/projects") return activeSection === "projects";
      if (href === "/achievements") return activeSection === "achievements";
      return false;
    }

    if (href === "/") return false;
    if (href.startsWith("/#")) return false;
    return pathname?.startsWith(href) ?? false;
  };

  const toggleTheme = () => setTheme(isDark ? "light" : "dark");

  return (
    <header className="sticky top-0 left-0 w-full z-50 px-4 sm:px-6 lg:px-8 pt-4 pb-2">
      {/* Subtle 2.5px warm sand scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#9a6b3e] dark:bg-[#d4b483] origin-left z-[60] pointer-events-none"
      />

      {/* Permanent floating pill header */}
      <div className="mx-auto max-w-6xl flex items-center justify-between rounded-full bg-white/85 dark:bg-neutral-900/85 backdrop-blur-xl border border-neutral-200/80 dark:border-neutral-800/90 shadow-lg ring-1 ring-black/5 dark:ring-white/5 px-4 sm:px-5 py-2">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100 rounded-full"
        >
          <div className="relative size-8 rounded-full overflow-hidden border border-neutral-200 dark:border-neutral-700 bg-white shrink-0">
            <Image
              src={PROFILE.headerAvatar}
              alt={PROFILE.name}
              fill
              sizes="32px"
              className="object-cover object-top"
              priority
            />
          </div>
          <span className="font-syne text-base font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100">
            {PROFILE.firstName}
            <span className="text-[#9a6b3e] dark:text-[#d4b483]">.</span>
          </span>
        </Link>

        {/* Desktop Nav (no leading dot on active item) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  active
                    ? "bg-neutral-900/[0.07] text-neutral-900 dark:bg-white/[0.10] dark:text-neutral-100 ring-1 ring-inset ring-neutral-900/10 dark:ring-white/10 font-semibold"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100/70 dark:hover:bg-neutral-800/60"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted
                ? isDark
                  ? "Switch to light mode"
                  : "Switch to dark mode"
                : "Toggle theme"
            }
            title={
              mounted
                ? isDark
                  ? "Switch to light mode"
                  : "Switch to dark mode"
                : "Toggle theme"
            }
            className="size-10 rounded-full border border-neutral-200/80 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 flex items-center justify-center text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors cursor-pointer"
          >
            {mounted ? (
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun size={15} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon size={15} />
                  </motion.span>
                )}
              </AnimatePresence>
            ) : (
              <span className="size-3.5" aria-hidden />
            )}
          </button>

          {/* Primary Pill CTA */}
          <Link
            href="/#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-neutral-900 dark:bg-neutral-100 text-neutral-50 dark:text-neutral-950 px-4 py-1.5 text-xs font-semibold hover:opacity-90 active:scale-[0.98] transition-all whitespace-nowrap"
          >
            Let&apos;s Talk
            <ArrowUpRight size={14} />
          </Link>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden size-10 rounded-full border border-neutral-200/80 dark:border-neutral-800 flex items-center justify-center text-neutral-900 dark:text-neutral-100 cursor-pointer"
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      <MobileNav
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        isActive={isActive}
      />
    </header>
  );
}
