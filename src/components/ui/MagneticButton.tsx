"use client";

import Link from "next/link";
import { type ReactNode, useRef, useState } from "react";

type MagneticButtonProps = {
  children: ReactNode;
  href: string;
  external?: boolean;
  className?: string;
};

/**
 * Subtle directional pointer-responsive CTA for high-intent actions.
 * Remains completely stable on touch devices and reduced-motion setups.
 */
export function MagneticButton({
  children,
  href,
  external = false,
  className = "",
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handlePointerMove(event: React.PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse" || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = ref.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.16;
    setOffset({
      x: Math.max(-8, Math.min(8, dx)),
      y: Math.max(-6, Math.min(6, dy)),
    });
  }

  function handlePointerLeave() {
    setOffset({ x: 0, y: 0 });
  }

  const classes = `inline-flex items-center justify-center gap-2.5 rounded-2xl bg-accent-strong px-6 py-3.5 text-sm font-medium text-white shadow-xs transition-[transform,background-color] duration-150 ease-out hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${className}`.trim();

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  if (external || href.startsWith("mailto:")) {
    return (
      <a
        ref={ref}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={style}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      ref={ref}
      href={href}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={style}
      className={classes}
    >
      {children}
    </Link>
  );
}
