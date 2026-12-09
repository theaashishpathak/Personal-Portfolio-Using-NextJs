"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { ThemeToggle } from "@/components/shell/ThemeToggle";
import { profile } from "@/data/profile";

const prototypeLinks = [
  { label: "Work", href: "/work" },
  { label: "Experiments", href: "/lab" },
  { label: "About", href: "/about" },
];

/**
 * Minimal top navigation integrated directly into the Architectural Canvas /
 * Digital Instrument surface rather than enclosed in a heavy navbar card.
 */
export function PrototypeNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = "hidden";
      closeRef.current?.focus();
    } else {
      document.body.style.overflow = "";
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
      }
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="relative z-30 border-b border-unfolds-hairline">
      <div className="mx-auto flex h-[72px] w-[min(100%-32px,1360px)] items-center justify-between gap-4 sm:w-[min(100%-64px,1360px)]">
        <Link
          href="/"
          className="inline-flex items-center gap-3 text-sm font-medium tracking-tight text-unfolds-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-unfolds-accent"
        >
          <span className="font-mono text-xs font-medium text-unfolds-accent">
            {profile.monogram}
          </span>
          <span>{profile.name}</span>
        </Link>

        <div className="flex items-center gap-6">
          <nav aria-label="Primary" className="hidden items-center gap-7 sm:flex">
            {prototypeLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-unfolds-ink-secondary transition-colors hover:text-unfolds-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-unfolds-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <ThemeToggle />

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-unfolds-hairline bg-unfolds-surface text-unfolds-ink sm:hidden"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Prototype navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-unfolds-canvas p-6 sm:hidden"
        >
          <div className="flex items-center justify-between border-b border-unfolds-hairline pb-4">
            <span className="font-mono text-xs tracking-[0.14em] text-unfolds-ink-secondary uppercase">
              {profile.name}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-unfolds-hairline bg-unfolds-surface text-unfolds-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="space-y-4">
            {prototypeLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-unfolds-hairline py-3 text-2xl font-medium text-unfolds-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="font-mono text-xs text-unfolds-ink-secondary">
            WordPress · PHP · Frontend Engineering
          </p>
        </div>
      ) : null}
    </header>
  );
}
