"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import { PROFILE } from "@/data/profile";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  isActive: (href: string) => boolean;
}

export default function MobileNav({ open, onClose, isActive }: MobileNavProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id="mobile-nav-drawer"
          initial={{ opacity: 0, y: -8, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -8, height: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="md:hidden mt-3 mx-auto max-w-5xl overflow-hidden rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-xl shadow-xl"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col p-5 gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    active
                      ? "bg-neutral-900/[0.07] text-neutral-900 dark:bg-white/[0.10] dark:text-neutral-100 ring-1 ring-inset ring-neutral-900/10 dark:ring-white/10"
                      : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/60 hover:text-neutral-900 dark:hover:text-neutral-100"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            <div className="h-px bg-neutral-200/70 dark:bg-neutral-800 my-2.5" />

            <Link
              href="/#contact"
              onClick={onClose}
              className="flex items-center justify-center gap-2.5 pl-5 pr-2 py-2 min-h-[44px] rounded-full bg-ink-primary text-surface-page text-sm font-semibold"
            >
              <span>Let&apos;s Talk</span>
              <span
                aria-hidden="true"
                className="size-7 rounded-full bg-black/12 flex items-center justify-center"
              >
                <ArrowUpRight size={14} strokeWidth={2} />
              </span>
            </Link>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full border border-border-subtle bg-surface-card text-ink-primary text-sm font-medium mt-1.5"
            >
              Resume
            </a>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
