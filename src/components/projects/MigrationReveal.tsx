"use client";

import { useState } from "react";

type SequenceStep = {
  id: string;
  number: string;
  label: string;
  summary: string;
  sourceState: {
    title: string;
    items: string[];
  };
  mappingNote: string;
  destinationState: {
    title: string;
    items: string[];
  };
};

const sequenceSteps: SequenceStep[] = [
  {
    id: "understand",
    number: "01",
    label: "Understand",
    summary:
      "Inspect the original WordPress content environment and identify which entities depend on one another.",
    sourceState: {
      title: "WordPress source environment",
      items: ["Posts (wp_posts)", "Categories (wp_terms)", "Users (wp_users)", "Media attachments", "Translation links"],
    },
    mappingNote: "Audit entity dependencies before exporting any records.",
    destinationState: {
      title: "Target Laravel requirements",
      items: ["Author attribution", "Category hierarchy", "Local media paths", "Coherent post routes", "Preserved SEO fields"],
    },
  },
  {
    id: "map",
    number: "02",
    label: "Map",
    summary:
      "Establish an explicit mapping layer connecting WordPress records to NewsPilot models while resolving primary-key conflicts.",
    sourceState: {
      title: "Source keys & metadata",
      items: ["Legacy wp_users.ID", "Taxonomy term_id", "Attachment GUID URLs", "wp_postmeta SEO fields"],
    },
    mappingNote: "Map legacy IDs → new primary keys without breaking foreign-key links.",
    destinationState: {
      title: "Mapped Laravel models",
      items: ["users.id (reconciled)", "categories.id + slug", "media records", "posts + seo_meta"],
    },
  },
  {
    id: "move",
    number: "03",
    label: "Move",
    summary:
      "Follow a strict dependency sequence so parent records exist before dependent articles are written.",
    sourceState: {
      title: "Sequential extraction",
      items: ["1. Export Users", "2. Export Categories", "3. Copy Media assets", "4. Export Posts"],
    },
    mappingNote: "Illustrative sequence: Users → Categories → Media → Posts.",
    destinationState: {
      title: "Ordered destination import",
      items: ["1. Seed/map Users", "2. Insert Categories", "3. Store Media locally", "4. Attach Posts"],
    },
  },
  {
    id: "reconstruct",
    number: "04",
    label: "Reconstruct",
    summary:
      "Rebuild post-to-author, post-to-category, and inline media references inside the Laravel destination structure.",
    sourceState: {
      title: "Legacy references",
      items: ["Hardcoded wp-content/uploads URLs", "Shortcode / block markup", "Language-specific permalinks"],
    },
    mappingNote: "Rewrite inline image URLs to point to local NewsPilot storage.",
    destinationState: {
      title: "Reconstructed NewsPilot content",
      items: ["Local storage media URLs", "Normalized post body", "Aligned translation routes"],
    },
  },
  {
    id: "preserve",
    number: "05",
    label: "Preserve",
    summary:
      "Validate what must remain intact across cutover: integrity, relationships, media, translations, slugs, and SEO.",
    sourceState: {
      title: "Pre-migration checklist",
      items: ["Content integrity", "Relational links", "Media references", "Translations", "Slugs & SEO metadata"],
    },
    mappingNote: "Verify records, routes, and asset resolution in target environment.",
    destinationState: {
      title: "Verified target state",
      items: ["No orphaned posts", "Resolved local images", "Coherent multilingual URLs", "Intact SEO metadata"],
    },
  },
];

/**
 * Interactive source-to-destination transformation for NewsPilot.
 * Combines a keyboard-accessible 5-step sequence with a range comparison control.
 * Explicitly labelled as a conceptual mapping.
 */
export function MigrationReveal() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [splitPercent, setSplitPercent] = useState(50);

  const current = sequenceSteps[activeIndex] ?? sequenceSteps[0];

  return (
    <div className="space-y-8 rounded-[24px] border border-unfolds-hairline bg-unfolds-surface p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col justify-between gap-4 border-b border-unfolds-hairline pb-6 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-unfolds-hairline bg-unfolds-canvas px-3 py-1 font-mono text-[11px] text-unfolds-ink-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-unfolds-signal" aria-hidden="true" />
            Conceptual mapping — simplified structural model, not a literal database schema
          </span>
          <h3 className="text-xl font-semibold text-unfolds-ink sm:text-2xl">
            WordPress → Laravel NewsPilot transformation
          </h3>
        </div>

        <div className="w-full max-w-[260px] space-y-1.5">
          <label
            htmlFor="migration-compare-slider"
            className="flex justify-between font-mono text-[11px] text-unfolds-ink-secondary"
          >
            <span>Source focus</span>
            <span>Destination focus</span>
          </label>
          <input
            id="migration-compare-slider"
            type="range"
            min={15}
            max={85}
            value={splitPercent}
            onChange={(event) => setSplitPercent(Number(event.target.value))}
            aria-label="Compare WordPress source state and Laravel destination state"
            className="w-full accent-unfolds-accent"
          />
        </div>
      </div>

      {/* 5-step accessible sequence selector */}
      <div
        role="tablist"
        aria-label="Migration transformation sequence"
        className="grid grid-cols-2 gap-2 sm:grid-cols-5"
      >
        {sequenceSteps.map((step, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(index)}
              className={`flex flex-col items-start gap-1 rounded-xl border px-3.5 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-unfolds-accent ${
                isSelected
                  ? "border-unfolds-accent bg-unfolds-accent text-white"
                  : "border-unfolds-hairline bg-unfolds-canvas text-unfolds-ink hover:border-unfolds-accent/60"
              }`}
            >
              <span className="font-mono text-[11px] opacity-80">
                {step.number}
              </span>
              <span className="text-sm font-medium">{step.label}</span>
            </button>
          );
        })}
      </div>

      {/* Conceptual Source → Mapping → Destination panel */}
      <div aria-live="polite" className="space-y-6">
        <p className="max-w-[68ch] text-base leading-[1.65] text-unfolds-ink-secondary">
          {current.summary}
        </p>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
          <div
            style={{ opacity: splitPercent > 75 ? 0.65 : 1 }}
            className="rounded-2xl border border-unfolds-hairline bg-unfolds-canvas p-5 transition-opacity lg:col-span-5"
          >
            <p className="font-mono text-[11px] tracking-[0.1em] text-unfolds-ink-secondary uppercase">
              Source · {current.sourceState.title}
            </p>
            <ul className="mt-4 space-y-2">
              {current.sourceState.items.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-unfolds-hairline bg-unfolds-surface px-3 py-2 font-mono text-xs text-unfolds-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-unfolds-accent/50 bg-unfolds-canvas/60 p-4 text-center lg:col-span-2">
            <span className="font-mono text-[11px] font-medium text-unfolds-accent uppercase">
              Mapping layer
            </span>
            <p className="text-xs leading-[1.5] text-unfolds-ink-secondary">
              {current.mappingNote}
            </p>
          </div>

          <div
            style={{ opacity: splitPercent < 25 ? 0.65 : 1 }}
            className="rounded-2xl border border-unfolds-accent/40 bg-unfolds-canvas p-5 transition-opacity lg:col-span-5"
          >
            <p className="font-mono text-[11px] tracking-[0.1em] text-unfolds-accent uppercase">
              Destination · {current.destinationState.title}
            </p>
            <ul className="mt-4 space-y-2">
              {current.destinationState.items.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-unfolds-hairline bg-unfolds-surface px-3 py-2 font-mono text-xs text-unfolds-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
