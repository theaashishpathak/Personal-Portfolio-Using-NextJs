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
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-900 dark:bg-neutral-100 text-neutral-50 dark:text-neutral-950 text-sm font-semibold"
            >
              Let&apos;s Talk
              <ArrowUpRight size={15} />
            </Link>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 text-sm font-medium mt-1"
            >
              Resume
            </a>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
