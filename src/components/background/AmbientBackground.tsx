"use client";

import { usePointerMotion } from "@/hooks/usePointerMotion";

/**
 * Persistent multi-layer atmospheric background across the portfolio:
 * 01 Technical architectural grid
 * 02 Slow ambient accent & teal light fields
 * 03 Subtle desktop pointer-responsive depth
 */
export function AmbientBackground() {
  const offset = usePointerMotion(12);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Layer 01: Subtle technical grid */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 25%, #000 45%, transparent 100%)",
        }}
      />

      {/* Layer 02 & 03: Ambient light fields with subtle pointer depth */}
      <div
        style={{
          transform: `translate3d(${offset.x * -0.5}px, ${offset.y * -0.5}px, 0)`,
        }}
        className="absolute -top-48 left-[12%] h-[460px] w-[460px] rounded-full bg-accent/10 blur-[120px] transition-transform duration-300 ease-out"
      />
      <div
        style={{
          transform: `translate3d(${offset.x * 0.45}px, ${offset.y * 0.45}px, 0)`,
        }}
        className="absolute top-[42%] -right-32 h-[420px] w-[420px] rounded-full bg-accent-secondary/10 blur-[120px] transition-transform duration-300 ease-out"
      />
    </div>
  );
}
