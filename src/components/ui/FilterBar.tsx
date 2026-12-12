"use client";

import React from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FilterCategoryOption {
  label: string;
  count?: number;
}

interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  searchId: string;
  searchPlaceholder: string;
  searchAriaLabel: string;
  categories: FilterCategoryOption[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  filterGroupLabel: string;
  className?: string;
}

export default function FilterBar({
  search,
  onSearchChange,
  searchId,
  searchPlaceholder,
  searchAriaLabel,
  categories,
  selectedCategory,
  onCategoryChange,
  filterGroupLabel,
  className
}: FilterBarProps) {
  return (
    <div
      className={cn(
        "py-4 border-b border-neutral-200/80 dark:border-neutral-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4",
        className
      )}
    >
      <div className="relative w-full lg:max-w-xs">
        <Search
          size={15}
          aria-hidden="true"
          className="absolute left-0 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400 pointer-events-none"
        />
        <input
          id={searchId}
          name="q"
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchAriaLabel}
          className="w-full bg-transparent border-b border-neutral-300 dark:border-neutral-700 ps-6 pe-2 py-2 text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-500 dark:placeholder:text-neutral-500 focus-visible:outline-none focus-visible:border-[#8a5d33] dark:focus-visible:border-[#d4b483] focus-visible:shadow-[0_1px_0_0_var(--accent)] transition-colors"
        />
      </div>

      <div
        role="group"
        aria-label={filterGroupLabel}
        className="flex flex-wrap items-center gap-2"
      >
        {categories.map(({ label, count }) => {
          const active = selectedCategory === label;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={active}
              onClick={() => onCategoryChange(label)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950"
                  : "border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#121215] text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600 hover:text-neutral-900 dark:hover:text-neutral-100"
              }`}
            >
              <span>{label}</span>
              {typeof count === "number" && (
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    active
                      ? "text-neutral-300 dark:text-neutral-600"
                      : "text-neutral-500 dark:text-neutral-400"
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
