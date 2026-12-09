"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

type MigrationEntity = {
  id: string;
  order: string;
  source: string;
  target: string;
  purpose: string;
  relationships: string;
  considerations: string[];
  dependsOn: string;
  pathY: number;
};

const entities: MigrationEntity[] = [
  {
    id: "users",
    order: "01",
    source: "wp_users / wp_usermeta",
    target: "users (Laravel)",
    purpose: "Author accounts and editorial attribution for migrated content.",
    relationships: "Referenced by Posts as author_id.",
    considerations: [
      "Reconcile existing user IDs against seeded Laravel records to avoid primary-key collisions.",
      "Map WordPress role metadata to NewsPilot permissions cleanly.",
    ],
    dependsOn: "None — imported first so author foreign keys resolve.",
    pathY: 28,
  },
  {
    id: "categories",
    order: "02",
    source: "wp_terms / wp_term_taxonomy",
    target: "categories (Laravel)",
    purpose: "Content taxonomy, navigation grouping, and archive URLs.",
    relationships: "Hierarchical parent-child terms linked to Posts.",
    considerations: [
      "Preserve category slugs so archive URLs remain consistent.",
      "Import parent categories before child categories.",
    ],
    dependsOn: "None — imported before Posts so category assignments succeed.",
    pathY: 64,
  },
  {
    id: "media",
    order: "03",
    source: "wp_posts (attachment) / uploads/",
    target: "media + local storage",
    purpose: "Featured images and inline media assets referenced by articles.",
    relationships: "Linked to Posts via featured media and inline content URLs.",
    considerations: [
      "Copy media assets into local NewsPilot storage instead of leaving hotlinks to legacy WordPress URLs.",
      "Rewrite embedded upload paths during post content transformation.",
    ],
    dependsOn: "Users (uploader attribution) where tracked.",
    pathY: 100,
  },
  {
    id: "posts",
    order: "04",
    source: "wp_posts / wp_postmeta",
    target: "posts + seo_meta (Laravel)",
    purpose: "Published articles, slugs, translations, and SEO metadata.",
    relationships: "Depends on Users (author), Categories (taxonomy), and Media (assets).",
    considerations: [
      "Verify slug uniqueness and translation route mapping across languages.",
      "Map SEO title, meta description, and canonical fields without losing search visibility.",
    ],
    dependsOn: "01 Users, 02 Categories, and 03 Media.",
    pathY: 136,
  },
];

/**
 * Engineering Lab Demo 01 — Living relational CMS Migration Map.
 * Highlights active/hovered node connections, dims unrelated nodes,
 * and shows live phase status across SOURCE → MAPPING → SYSTEM.
 */
export function MigrationMap() {
  const [selectedId, setSelectedId] = useState<string>("posts");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [showDependencies, setShowDependencies] = useState<boolean>(true);

  const activeId = hoveredId ?? selectedId;
  const selected =
    entities.find((entity) => entity.id === selectedId) ?? entities[0];

  return (
    <Card id="cms-migration-map" className="space-y-6 p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="muted">Interactive simulation</Badge>
            <Badge variant="teal">
              Phase {selected.order} · {selected.id.toUpperCase()}
            </Badge>
          </div>
          <h2 className="text-2xl font-semibold text-text-primary">
            Demo 01 — CMS Migration Map
          </h2>
          <p className="max-w-[65ch] text-sm leading-[1.65] text-text-secondary">
            Hover or select an entity node to trace how it flows from WordPress
            through the mapping layer into Laravel NewsPilot. Conceptual model,
            not an automated pipeline.
          </p>
        </div>

        <button
          type="button"
          aria-pressed={showDependencies}
          onClick={() => setShowDependencies((prev) => !prev)}
          className={`shrink-0 rounded-xl border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
            showDependencies
              ? "border-accent bg-accent-strong text-white"
              : "border-border-strong bg-surface-soft text-text-primary hover:border-accent"
          }`}
        >
          {showDependencies ? "Hide dependencies" : "Show dependencies"}
        </button>
      </div>

      {/* Living relational SVG strip */}
      <div className="rounded-2xl border border-border bg-surface-soft p-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-text-muted uppercase">
          <span>SOURCE</span>
          <span className="text-accent">MAPPING</span>
          <span className="text-accent-secondary">SYSTEM</span>
        </div>
        <svg
          viewBox="0 0 640 164"
          className="h-28 w-full sm:h-36"
          role="img"
          aria-label="Relational mapping paths from WordPress source entities to Laravel NewsPilot"
        >
          {entities.map((entity) => {
            const isHighlighted = entity.id === activeId;
            return (
              <g key={entity.id}>
                <path
                  d={`M 36 ${entity.pathY} C 220 ${entity.pathY}, 420 82, 604 ${entity.pathY}`}
                  fill="none"
                  stroke={
                    isHighlighted ? "var(--accent)" : "var(--border-strong)"
                  }
                  strokeWidth={isHighlighted ? 2.5 : 1.25}
                  strokeOpacity={isHighlighted ? 1 : 0.45}
                  className="transition-all duration-300"
                />
                <circle
                  cx={36}
                  cy={entity.pathY}
                  r={isHighlighted ? 6 : 4}
                  fill={isHighlighted ? "var(--accent)" : "var(--text-muted)"}
                  className="transition-all duration-200"
                />
                <circle
                  cx={604}
                  cy={entity.pathY}
                  r={isHighlighted ? 6 : 4}
                  fill={
                    isHighlighted
                      ? "var(--accent-secondary)"
                      : "var(--text-muted)"
                  }
                  className="transition-all duration-200"
                />
              </g>
            );
          })}
          <circle
            cx={320}
            cy={82}
            r={16}
            fill="var(--surface)"
            stroke="var(--accent)"
            strokeWidth={2}
          />
          <circle cx={320} cy={82} r={5} fill="var(--accent-secondary)" />
        </svg>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div
          role="listbox"
          aria-label="Migration entities"
          className="space-y-2.5 lg:col-span-5"
        >
          {entities.map((entity) => {
            const isSelected = entity.id === selected.id;
            const isActive = entity.id === activeId;
            return (
              <button
                key={entity.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => setSelectedId(entity.id)}
                onMouseEnter={() => setHoveredId(entity.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
                  isSelected
                    ? "border-accent bg-surface-soft opacity-100"
                    : isActive
                      ? "border-border-strong bg-surface opacity-100"
                      : "border-border bg-surface opacity-70 hover:opacity-100"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                      {isSelected ? (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                      ) : null}
                      <span
                        className={`relative inline-flex h-2 w-2 rounded-full ${
                          isSelected ? "bg-accent" : "bg-text-muted"
                        }`}
                      />
                    </span>
                    <span className="font-mono text-xs font-medium text-accent">
                      {entity.order}
                    </span>
                    <span className="text-sm font-semibold text-text-primary capitalize">
                      {entity.id}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-text-muted">
                    {entity.source} → {entity.target}
                  </p>
                </div>
                <span className="font-mono text-xs text-accent-secondary">
                  {isSelected ? "Selected" : "Inspect"}
                </span>
              </button>
            );
          })}
        </div>

        <div
          aria-live="polite"
          className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-surface-soft p-5 sm:p-6 lg:col-span-7"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
              <span className="font-mono text-xs font-medium text-accent">
                STEP {selected.order} · {selected.id.toUpperCase()}
              </span>
              <span className="font-mono text-xs text-text-muted">
                {selected.source} → {selected.target}
              </span>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base font-semibold text-text-primary">
                Purpose &amp; relationships
              </h3>
              <p className="text-sm leading-[1.65] text-text-secondary">
                {selected.purpose} {selected.relationships}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-semibold text-text-primary">
                Migration considerations
              </h3>
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-[1.65] text-text-secondary">
                {selected.considerations.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </div>

          {showDependencies ? (
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="font-mono text-xs font-medium text-accent-secondary uppercase">
                Dependency order
              </p>
              <p className="mt-1 text-sm text-text-primary">
                {selected.dependsOn}
              </p>
              <p className="mt-2 font-mono text-xs text-text-muted">
                Sequence: 01 Users → 02 Categories → 03 Media → 04 Posts
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
