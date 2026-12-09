"use client";

import { usePointerMotion } from "@/hooks/usePointerMotion";

/**
 * Art-directed layered system artifact representing source structures,
 * transformation planes, and assembled output. Built with CSS/SVG only.
 */
export function HeroArtifact() {
  const offset = usePointerMotion(10);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mx-auto aspect-[4/4.2] w-full max-w-[440px] select-none"
    >
      {/* Back wireframe plane */}
      <div
        style={{
          transform: `translate3d(${offset.x * -0.45}px, ${offset.y * -0.45}px, 0)`,
        }}
        className="absolute inset-6 rounded-2xl border border-unfolds-hairline bg-unfolds-surface/50 transition-transform duration-300 ease-out"
      >
        <div className="flex items-center justify-between border-b border-unfolds-hairline px-4 py-2.5 font-mono text-[10px] tracking-[0.14em] text-unfolds-ink-secondary uppercase">
          <span>SYS // LAYER 01</span>
          <span>WP_SOURCE</span>
        </div>
        <div className="grid grid-cols-3 gap-2 p-4 opacity-60">
          <div className="h-10 border border-unfolds-hairline" />
          <div className="col-span-2 h-10 border border-unfolds-hairline" />
          <div className="col-span-2 h-16 border border-unfolds-hairline" />
          <div className="h-16 border border-unfolds-hairline" />
        </div>
      </div>

      {/* Middle transformation plane */}
      <div
        style={{
          transform: `translate3d(${offset.x * 0.35}px, ${offset.y * 0.35}px, 0)`,
        }}
        className="absolute top-14 right-2 bottom-12 left-12 rounded-2xl border border-unfolds-ink/25 bg-unfolds-surface shadow-sm transition-transform duration-200 ease-out"
      >
        <div className="flex items-center justify-between border-b border-unfolds-hairline px-4 py-2.5 font-mono text-[10px] tracking-[0.14em] text-unfolds-ink-secondary uppercase">
          <span>MAP // RELATIONAL</span>
          <span className="inline-flex items-center gap-1.5 text-unfolds-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-unfolds-accent" />
            ACTIVE
          </span>
        </div>

        <svg
          viewBox="0 0 280 180"
          className="h-[calc(100%-38px)] w-full p-4"
          fill="none"
        >
          <path
            d="M24 36 H112 L152 76 H252"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="1.25"
          />
          <path
            d="M24 92 H104 L148 132 H252"
            stroke="var(--unfolds-accent)"
            strokeWidth="1.5"
          />
          <path
            d="M24 146 H92 L134 92 H252"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeDasharray="4 4"
            strokeWidth="1.25"
          />
          <circle cx="24" cy="36" r="4" fill="currentColor" fillOpacity="0.5" />
          <circle cx="24" cy="92" r="4.5" fill="var(--unfolds-accent)" />
          <circle cx="24" cy="146" r="4" fill="currentColor" fillOpacity="0.4" />
          <rect
            x="244"
            y="68"
            width="16"
            height="16"
            rx="3"
            fill="var(--unfolds-signal)"
          />
          <rect
            x="244"
            y="124"
            width="16"
            height="16"
            rx="3"
            stroke="var(--unfolds-accent)"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Foreground signal anchor */}
      <div
        style={{
          transform: `translate3d(${offset.x * 0.8}px, ${offset.y * 0.8}px, 0)`,
        }}
        className="absolute bottom-3 left-2 flex items-center gap-3 rounded-xl border border-unfolds-hairline bg-unfolds-surface px-4 py-3 shadow-md transition-transform duration-150 ease-out"
      >
        <span
          className="h-3 w-3 rounded-xs bg-unfolds-signal"
          aria-hidden="true"
        />
        <div className="font-mono text-[11px] leading-tight">
          <p className="font-medium text-unfolds-ink">STRUCTURE → SYSTEM</p>
          <p className="text-unfolds-ink-secondary">01 / UNFOLDING</p>
        </div>
      </div>
    </div>
  );
}
