"use client";

import { useEffect, useState } from "react";

const scenes = [
  { id: "opening", number: "01", label: "Opening" },
  { id: "invitation", number: "02", label: "Invitation" },
  { id: "friction", number: "03", label: "Friction" },
  { id: "newspilot", number: "04", label: "NewsPilot" },
];

/**
 * Compact chapter indicator allowing keyboard, screen reader, and pointer
 * visitors to orient themselves and jump directly to any scene.
 */
export function SceneNavigation() {
  const [activeId, setActiveId] = useState<string>("opening");

  useEffect(() => {
    const elements = scenes
      .map((scene) => document.getElementById(scene.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Narrative chapters"
      className="fixed right-4 bottom-4 z-30 hidden rounded-2xl border border-unfolds-hairline bg-unfolds-surface/90 p-2 backdrop-blur-md md:block lg:right-8 lg:bottom-8"
    >
      <ol className="flex items-center gap-1">
        {scenes.map((scene) => {
          const isActive = activeId === scene.id;
          return (
            <li key={scene.id}>
              <a
                href={`#${scene.id}`}
                aria-current={isActive ? "step" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-unfolds-accent ${
                  isActive
                    ? "bg-unfolds-ink text-unfolds-canvas"
                    : "text-unfolds-ink-secondary hover:text-unfolds-ink"
                }`}
              >
                <span>{scene.number}</span>
                <span>{scene.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
