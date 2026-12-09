"use client";

import { ArrowDownRight } from "lucide-react";
import { useState } from "react";

const fragments = [
  {
    id: "01",
    text: "Content trapped in an old structure.",
    offsetClass: "lg:translate-x-0",
  },
  {
    id: "02",
    text: "Data that needs to move without losing relationships.",
    offsetClass: "lg:translate-x-16",
  },
  {
    id: "03",
    text: "Media that no longer maps correctly.",
    offsetClass: "lg:translate-x-6",
  },
  {
    id: "04",
    text: "Translations and URLs that must remain coherent.",
    offsetClass: "lg:translate-x-24",
  },
  {
    id: "05",
    text: "Existing SEO value that cannot be casually discarded.",
    offsetClass: "lg:translate-x-10",
  },
];

/**
 * Scene 03 — The friction / Project setup.
 * Asymmetric typographic problem fragments that align into structural order
 * via user toggle or natural continuation into the NewsPilot transformation.
 */
export function FrictionScene() {
  const [resolved, setResolved] = useState(false);

  return (
    <section
      id="friction"
      aria-labelledby="friction-heading"
      className="border-t border-unfolds-hairline bg-unfolds-surface/55 py-24 sm:py-32"
    >
      <div className="mx-auto w-[min(100%-32px,1360px)] space-y-14 sm:w-[min(100%-64px,1360px)]">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.14em] text-unfolds-ink-secondary uppercase">
              03 / The friction
            </p>
            <h2
              id="friction-heading"
              className="text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-unfolds-ink"
            >
              When a platform outgrows its{" "}
              <span className="font-serif font-normal italic">schema</span>.
            </h2>
          </div>

          <button
            type="button"
            aria-pressed={resolved}
            onClick={() => setResolved((prev) => !prev)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-unfolds-accent ${
              resolved
                ? "border-unfolds-accent bg-unfolds-accent text-white"
                : "border-unfolds-hairline bg-unfolds-surface text-unfolds-ink hover:border-unfolds-accent"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                resolved ? "bg-unfolds-signal" : "bg-unfolds-accent"
              }`}
              aria-hidden="true"
            />
            <span>{resolved ? "Structure aligned" : "Align the fragments"}</span>
          </button>
        </div>

        <ol className="relative space-y-6 border-l border-unfolds-hairline pl-6 sm:pl-10">
          {fragments.map((fragment) => (
            <li
              key={fragment.id}
              className={`transition-transform duration-300 ease-out ${
                resolved ? "translate-x-0" : fragment.offsetClass
              }`}
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
                <span className="font-mono text-xs font-medium text-unfolds-accent">
                  {fragment.id}
                </span>
                <p
                  className={`text-[clamp(1.35rem,3vw,2.5rem)] leading-[1.18] tracking-[-0.025em] transition-colors duration-200 ${
                    resolved
                      ? "font-medium text-unfolds-ink"
                      : "font-normal text-unfolds-ink-secondary"
                  }`}
                >
                  {fragment.text}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-unfolds-hairline pt-6">
          <p className="font-mono text-xs text-unfolds-ink-secondary">
            ILLUSTRATIVE PROBLEM FRAMING → NEXT: VERIFIED CASE STUDY
          </p>
          <a
            href="#newspilot"
            className="inline-flex items-center gap-2 text-sm font-medium text-unfolds-ink transition-colors hover:text-unfolds-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-unfolds-accent"
          >
            <span>See the transformation: NewsPilot</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
