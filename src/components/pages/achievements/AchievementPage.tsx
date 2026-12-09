"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  ChevronRight,
  Copy,
  Search,
  SlidersHorizontal,
  Sparkles
} from "lucide-react";
import { ACHIEVEMENTS } from "@/data/achievements";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

export default function AchievementPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = useMemo(
    () => ["All", ...new Set(ACHIEVEMENTS.map((a) => a.category))],
    []
  );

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

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("All");
  };

  return (
    <div className="flex-1 py-10 sm:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header / Hero Banner */}
        <header className="mb-10 sm:mb-14 max-w-3xl text-start">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 select-none">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
              <li>
                <Link
                  href="/"
                  className="font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5 text-neutral-400 dark:text-neutral-600" />
              </li>
              <li
                aria-current="page"
                className="font-semibold text-neutral-900 dark:text-neutral-100"
              >
                Achievements
              </li>
            </ol>
          </nav>

          {/* Eyebrow Pill */}
          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-1 text-xs font-semibold text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700 shadow-2xs">
              <Award size={13} />
              <span>Credentials &amp; Research</span>
            </span>
          </div>

          {/* Split-Tone H1 */}
          <h1 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            <span className="text-neutral-900/50 dark:text-neutral-100/50">
              Awards, Research{" "}
            </span>
            <span className="text-neutral-900 dark:text-neutral-100">
              &amp; Certifications
            </span>
          </h1>

          <p className="mt-3.5 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
            Peer-reviewed IEEE research, industry recognition, and verified
            technical certifications earned across engineering and analytics.
          </p>
        </header>

        {/* Interactive Catalog */}
        <section className="space-y-8" aria-label="Achievements catalog">
          {/* Filter & Search Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-sm">
            <div className="relative flex-1 max-w-md">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search publications, awards, or credentials..."
                aria-label="Search achievements"
                className="w-full ps-10 pe-4 py-2 text-xs sm:text-sm rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-500/40 transition-all"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <SlidersHorizontal
                size={14}
                className="text-neutral-400 shrink-0 mr-1"
                aria-hidden="true"
              />
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 shadow-xs"
                        : "bg-neutral-100 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Editorial Card Grid */}
          {filtered.length > 0 ? (
            <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2">
              {filtered.map((item, idx) => (
                <motion.article
                  key={item.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  transition={{ delay: (idx % 2) * 0.06 }}
                  className="group flex flex-col justify-between rounded-3xl bg-white dark:bg-neutral-900/90 border border-neutral-200/80 dark:border-neutral-800 p-6 sm:p-7 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div>
                    {/* Top Meta Bar */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200/60 dark:border-neutral-700/60">
                        {item.category}
                      </span>
                      <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
                        {item.year}
                      </span>
                    </div>

                    {/* Identity Row */}
                    <div className="flex items-start gap-3.5">
                      <div className="size-12 rounded-xl shrink-0 shadow-xs border border-neutral-200/70 dark:border-neutral-700/70 bg-neutral-50 dark:bg-neutral-800 flex items-center justify-center font-syne text-sm font-extrabold text-neutral-900 dark:text-neutral-100 group-hover:scale-105 transition-transform">
                        {item.monogram}
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-syne text-lg sm:text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 leading-snug">
                          {item.title}
                        </h2>
                        <p className="text-xs sm:text-sm font-medium text-neutral-500 dark:text-neutral-400 mt-0.5">
                          {item.issuer}
                        </p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="mt-4 text-xs sm:text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {item.description}
                    </p>

                    {/* Credential ID or DOI */}
                    {(item.doi || item.credentialId) && (
                      <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl bg-neutral-50 dark:bg-neutral-950/70 border border-neutral-200/70 dark:border-neutral-800 px-3.5 py-2">
                        <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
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
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white shrink-0 cursor-pointer"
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
                          className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200/50 dark:border-neutral-700/50"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between gap-3">
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 py-1.5 px-3 -ml-2 rounded-xl text-xs sm:text-sm font-bold text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                      >
                        <span>{item.linkLabel ?? "View Credential"}</span>
                        <ArrowUpRight size={15} />
                      </a>
                    ) : (
                      <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500">
                        Verified · {item.year}
                      </span>
                    )}

                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#9a6b3e] dark:text-[#d4b483] shrink-0">
                      {item.note}
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 rounded-3xl border border-dashed border-neutral-300 dark:border-neutral-800">
              <Award
                size={28}
                className="mx-auto text-neutral-400 dark:text-neutral-500 mb-3"
              />
              <h3 className="font-syne text-lg font-bold text-neutral-800 dark:text-neutral-200">
                No matching achievements
              </h3>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-sm mx-auto">
                Try clearing your search or selecting another category.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 px-4 py-2 rounded-xl text-xs font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </section>

        {/* Bottom CTA Card */}
        <section className="mt-16 sm:mt-24 p-8 sm:p-10 rounded-3xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-center max-w-2xl mx-auto shadow-xs">
          <div className="size-11 mx-auto rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-neutral-900 dark:text-neutral-100 mb-4 shadow-2xs">
            <Sparkles size={18} />
          </div>
          <h2 className="font-syne text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Interested in working together?
          </h2>
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 max-w-md mx-auto leading-relaxed">
            Explore my selected builds or reach out directly to discuss your
            next web engineering project.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs sm:text-sm font-semibold shadow-md hover:scale-[1.03] active:scale-[0.97] transition-all"
            >
              Get in Touch
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 text-xs sm:text-sm font-semibold hover:bg-white dark:hover:bg-neutral-800 transition-colors"
            >
              Browse Projects
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
