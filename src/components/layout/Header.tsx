"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X, ArrowUpRight, Code2 } from "lucide-react";
import { navigationItems } from "@/data/navigation";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileMenuOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    }
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5a0] rounded-xl p-1"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-[rgba(8,20,18,0.85)] border border-white/10 group-hover:border-[#00f5a0]/50 transition-all duration-300 shadow-md">
            <Code2 className="w-5 h-5 text-[#00f5a0] group-hover:scale-110 transition-transform duration-300" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#00f5a0] animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-extrabold tracking-tight text-[#f8fafc] group-hover:text-[#00f5a0] transition-colors uppercase">
              Aashish Pathak
            </span>
            <span className="text-[10px] font-medium text-[#66717d] tracking-wide">
              Software Developer
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Pill */}
        <nav
          aria-label="Main Navigation"
          className={`hidden md:flex items-center gap-1 p-1.5 rounded-full border transition-all duration-300 ${
            scrolled
              ? "bg-[rgba(8,20,18,0.85)] backdrop-blur-2xl border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
              : "bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border-white/10"
          }`}
        >
          {navigationItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 text-xs font-semibold rounded-full transition-all duration-300 ${
                  active
                    ? "text-[#00f5a0] bg-[rgba(0,245,160,0.1)] border border-[#00f5a0]/30 shadow-[0_0_15px_rgba(0,245,160,0.2)]"
                    : "text-[#a7b0bb] hover:text-[#f8fafc] hover:bg-white/5 border border-transparent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Theme Toggle + Let's Talk CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          {mounted && (
            <button
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="p-2.5 rounded-full bg-[rgba(8,20,18,0.7)] border border-white/10 hover:border-white/20 text-[#a7b0bb] hover:text-[#00f5a0] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5a0]"
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          )}

          <Link
            href="/contact-me"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-[#020706] bg-[#00f5a0] hover:bg-[#2bfab3] hover:shadow-[0_0_20px_rgba(0,245,160,0.4)] transition-all duration-300 select-none"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight size={15} />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="md:hidden p-2.5 rounded-full bg-[rgba(8,20,18,0.7)] border border-white/10 text-[#f8fafc] focus:outline-none"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-3 p-5 rounded-3xl bg-[rgba(8,20,18,0.95)] backdrop-blur-2xl border border-white/15 shadow-2xl flex flex-col gap-2"
          >
            {navigationItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-3 text-sm font-semibold rounded-2xl transition-all duration-200 ${
                    active
                      ? "text-[#00f5a0] bg-[rgba(0,245,160,0.12)] border border-[#00f5a0]/30"
                      : "text-[#a7b0bb] hover:text-[#f8fafc] hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 border-t border-white/10 mt-2">
              <Link
                href="/contact-me"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-bold text-[#020706] bg-[#00f5a0] hover:bg-[#2bfab3] transition-all select-none shadow-md"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
