"use client";

import { ArrowUp } from "lucide-react";

/**
 * Accessible back-to-top control integrated into the closing footer.
 */
export function BackToTopButton() {
  function handleScrollTop() {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2 font-mono text-xs text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      <span>Back to top</span>
      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}
