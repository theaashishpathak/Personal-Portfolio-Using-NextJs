"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/achievements";
import PageHeader from "@/components/ui/PageHeader";
import FilterBar from "@/components/ui/FilterBar";
import EditorialCtaRow from "@/components/ui/EditorialCtaRow";
import Button from "@/components/ui/Button";

export default function AchievementPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categoryOptions = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set("All", ACHIEVEMENTS.length);
    for (const item of ACHIEVEMENTS) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([label, count]) => ({
      label,
      count
    }));
  }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return ACHIEVEMENTS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.issuer.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tags.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [search, selectedCategory]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failures silently in restricted contexts
    }
  };

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("All");
  };

  return (
    <div className="flex-1 py-6 sm:py-10">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Standardized Page Header */}
        <PageHeader
          compact
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Achievements" }
          ]}
          titleMuted="Awards, Research"
          titlePrimary="& Certifications"
          subtitle="Peer-reviewed IEEE research, industry recognition, and verified technical certifications earned across engineering and analytics."
        />

        {/* Standardized Hairline Filter & Search Bar */}
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          searchId="achievements-search"
          searchPlaceholder="Search publications, awards, tags..."
          searchAriaLabel="Search achievements"
          categories={categoryOptions}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          filterGroupLabel="Filter achievements by category"
        />

        {/* Interactive Catalog */}
        <section className="pt-8 sm:pt-10" aria-label="Achievements catalog">
          {filtered.length > 0 ? (
            <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-[#121215] border border-neutral-200/90 dark:border-neutral-800 p-6 sm:p-7 shadow-2xs hover:border-[#8a5d33]/50 dark:hover:border-[#d4b483]/45 transition-colors duration-200"
                >
                  <div>
                    {/* Top Meta Bar */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="font-mono text-xs font-semibold text-[#8a5d33] dark:text-[#d4b483]">
                        {item.category}
                      </span>
                      <span className="font-mono text-xs text-neutral-600 dark:text-neutral-400 tabular-nums">
                        {item.year}
                      </span>
                    </div>

                    {/* Identity Row */}
                    <div className="flex items-start gap-3.5">
                      <div className="size-11 rounded-xl shrink-0 border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center font-syne text-sm font-extrabold text-neutral-900 dark:text-neutral-100">
                        {item.monogram}
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-syne text-lg sm:text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 leading-snug">
                          {item.title}
                        </h2>
                        <p className="text-xs sm:text-sm font-medium text-neutral-600 dark:text-neutral-400 mt-0.5">
                          {item.issuer}
                        </p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {item.description}
                    </p>

                    {/* Credential ID or DOI */}
                    {(item.doi || item.credentialId) && (
                      <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-neutral-50 dark:bg-neutral-950/70 border border-neutral-200/80 dark:border-neutral-800 px-3.5 py-2">
                        <span className="font-mono text-xs text-neutral-600 dark:text-neutral-400 truncate">
                          {item.doi
                            ? `DOI: ${item.doi}`
                            : `ID: ${item.credentialId}`}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              item.id,
                              item.doi ?? item.credentialId ?? ""
                            )
                          }
                          aria-label="Copy identifier"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white shrink-0 cursor-pointer"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check size={12} />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={12} />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    {/* Tags */}
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-800/90 text-neutral-700 dark:text-neutral-300 border border-neutral-200/60 dark:border-neutral-700/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 pt-4 border-t border-neutral-200/80 dark:border-neutral-800/80 flex items-center justify-between gap-3">
                    {item.link ? (
                      <Button href={item.link} external variant="link">
                        <span>{item.linkLabel ?? "View Credential"}</span>
                        <ArrowUpRight size={15} />
                      </Button>
                    ) : (
                      <span className="text-xs font-mono text-neutral-600 dark:text-neutral-400 tabular-nums">
                        Verified · {item.year}
                      </span>
                    )}

                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#8a5d33] dark:text-[#d4b483] shrink-0">
                      {item.note}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-800">
              <h2 className="font-syne text-xl font-bold text-neutral-900 dark:text-neutral-100">
                No matching achievements
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1.5 max-w-sm mx-auto">
                Try clearing your search or selecting another category.
              </p>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={resetFilters}
                className="mt-5"
              >
                Reset filters
              </Button>
            </div>
          )}
        </section>

        {/* Standardized Full-Width Editorial Closing CTA Row */}
        <section className="mt-14 sm:mt-18">
          <EditorialCtaRow
            eyebrow="Start a Conversation"
            title="Interested in working together?"
            href="/#contact"
          />
        </section>
      </div>
    </div>
  );
}
