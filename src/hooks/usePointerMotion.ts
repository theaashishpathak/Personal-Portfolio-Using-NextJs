"use client";

import { useEffect, useState } from "react";

type PointerOffset = {
  x: number;
  y: number;
};

/**
 * Lightweight pointer offset hook for desktop fine-pointer devices.
 * Automatically stays at { x: 0, y: 0 } on touch devices or when reduced motion is preferred.
 */
export function usePointerMotion(maxOffset = 10): PointerOffset {
  const [offset, setOffset] = useState<PointerOffset>({ x: 0, y: 0 });

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");

    if (reducedMotion.matches || !finePointer.matches) {
      return;
    }

    let frameId = 0;

    const handlePointerMove = (event: PointerEvent) => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const nx = (event.clientX / window.innerWidth - 0.5) * 2;
        const ny = (event.clientY / window.innerHeight - 0.5) * 2;
        setOffset({
          x: Number((nx * maxOffset).toFixed(2)),
          y: Number((ny * maxOffset).toFixed(2)),
        });
      });
    };

    const handlePointerLeave = () => {
      cancelAnimationFrame(frameId);
      setOffset({ x: 0, y: 0 });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [maxOffset]);

  return offset;
}
