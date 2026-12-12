"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface Dot {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  strength: number;
}

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const isDarkRef = useRef(true);

  useEffect(() => {
    isDarkRef.current = resolvedTheme !== "light";
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const section = canvas.closest("section");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: Dot[] = [];
    const ripples: Ripple[] = [];
    let rafId = 0;
    let isVisible = true;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      parallaxX: 0,
      parallaxY: 0
    };

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const spacing = width < 640 ? 34 : 38;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * spacing;
          const by = offsetY + r * spacing;
          dots.push({
            baseX: bx,
            baseY: by,
            x: bx,
            y: by,
            vx: 0,
            vy: 0,
            phase: (c * 0.35 + r * 0.45) % (Math.PI * 2)
          });
        }
      }
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!isVisible) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        ripples.push({ x, y, radius: 0, strength: 1 });
        if (ripples.length > 3) ripples.shift();
      }
    };

    const drawStaticGrid = () => {
      if (width === 0 || height === 0) return;
      const isDark = isDarkRef.current;
      const baseRgb = isDark ? "161, 161, 170" : "82, 82, 91";
      const baseAlpha = isDark ? 0.2 : 0.18;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = `rgba(${baseRgb}, ${baseAlpha})`;
      for (let i = 0; i < dots.length; i++) {
        ctx.beginPath();
        ctx.arc(dots[i].baseX, dots[i].baseY, 1.15, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const onResize = () => {
      buildGrid();
      if (prefersReducedMotion) drawStaticGrid();
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(canvas);
    onResize();

    if (prefersReducedMotion) {
      return () => {
        resizeObserver.disconnect();
      };
    }

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true
    });
    section?.addEventListener("pointerleave", handlePointerLeave, {
      passive: true
    });

    const INTERACTION_RADIUS = 165;
    const LINK_DISTANCE = 92;

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (!isVisible || width === 0 || height === 0) return;

      const t = now * 0.0012;
      const isDark = isDarkRef.current;

      // Brand-matched colors: Warm Sand (#d4b483) in dark, Burnished Bronze (#8a5d33) in light
      const baseRgb = isDark ? "161, 161, 170" : "82, 82, 91";
      const accentRgb = isDark ? "212, 180, 131" : "138, 93, 51";

      ctx.clearRect(0, 0, width, height);

      // Advance click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].radius += 6.5;
        ripples[i].strength *= 0.965;
        if (ripples[i].strength < 0.03) {
          ripples.splice(i, 1);
        }
      }

      // Smooth pointer parallax offset for the dot field
      const targetParallaxX = pointer.active
        ? ((width / 2 - pointer.x) / width) * 18
        : 0;
      const targetParallaxY = pointer.active
        ? ((height / 2 - pointer.y) / height) * 14
        : 0;
      pointer.parallaxX += (targetParallaxX - pointer.parallaxX) * 0.06;
      pointer.parallaxY += (targetParallaxY - pointer.parallaxY) * 0.06;

      const activeDots: Array<{ x: number; y: number; weight: number }> = [];

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        // Gentle ambient wave + subtle cursor parallax
        const waveX = Math.cos(t + d.phase) * 1.8 + pointer.parallaxX;
        const waveY = Math.sin(t * 0.9 + d.phase) * 1.8 + pointer.parallaxY;

        let targetX = d.baseX + waveX;
        let targetY = d.baseY + waveY;
        let weight = 0;

        // Magnetic pull toward cursor
        if (pointer.active) {
          const dx = pointer.x - d.baseX;
          const dy = pointer.y - d.baseY;
          const dist = Math.hypot(dx, dy);

          if (dist < INTERACTION_RADIUS && dist > 0.001) {
            const influence = 1 - dist / INTERACTION_RADIUS;
            const eased = influence * influence;
            targetX += dx * eased * 0.28;
            targetY += dy * eased * 0.28;
            weight = Math.max(weight, eased);
          }
        }

        // Click ripple displacement
        for (let r = 0; r < ripples.length; r++) {
          const rip = ripples[r];
          const dx = d.baseX - rip.x;
          const dy = d.baseY - rip.y;
          const dist = Math.hypot(dx, dy);
          const band = Math.abs(dist - rip.radius);
          if (band < 48 && dist > 0.001) {
            const wave = (1 - band / 48) * rip.strength;
            targetX += (dx / dist) * wave * 12;
            targetY += (dy / dist) * wave * 12;
            weight = Math.max(weight, wave * 0.85);
          }
        }

        // Smooth spring integration
        d.vx = (d.vx + (targetX - d.x) * 0.14) * 0.76;
        d.vy = (d.vy + (targetY - d.y) * 0.14) * 0.76;
        d.x += d.vx;
        d.y += d.vy;

        // Balanced symmetrical base opacity around centered typography
        const baseAlpha = isDark ? 0.2 : 0.18;

        if (weight > 0.04) {
          activeDots.push({ x: d.x, y: d.y, weight });
        }

        const radius = 1.15 + weight * 1.65;
        ctx.beginPath();
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
        if (weight > 0.08) {
          ctx.fillStyle = `rgba(${accentRgb}, ${Math.min(0.95, baseAlpha + weight * 0.78)})`;
        } else {
          ctx.fillStyle = `rgba(${baseRgb}, ${baseAlpha})`;
        }
        ctx.fill();
      }

      // Draw crisp sand-bronze constellation hairlines between nearby active dots
      if (activeDots.length > 1) {
        ctx.lineWidth = 0.85;
        for (let i = 0; i < activeDots.length; i++) {
          const a = activeDots[i];
          for (let j = i + 1; j < activeDots.length; j++) {
            const b = activeDots[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < LINK_DISTANCE) {
              const alpha =
                (1 - dist / LINK_DISTANCE) *
                Math.min(a.weight, b.weight) *
                (isDark ? 0.55 : 0.48);
              if (alpha > 0.02) {
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.strokeStyle = `rgba(${accentRgb}, ${alpha})`;
                ctx.stroke();
              }
            }
          }
        }
      }

      // Subtle warm radial glow right under the pointer
      if (pointer.active) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          150
        );
        glow.addColorStop(
          0,
          `rgba(${accentRgb}, ${isDark ? 0.12 : 0.09})`
        );
        glow.addColorStop(1, `rgba(${accentRgb}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 150, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      section?.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full [mask-image:radial-gradient(ellipse_85%_80%_at_50%_50%,black_45%,transparent_100%)]"
    />
  );
}
