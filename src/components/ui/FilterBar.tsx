"use client";

import React, { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, X } from "lucide-react";
import { SPRING_TACTILE } from "@/lib/animations";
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
  className,
}: FilterBarProps) {
  const pillId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  // Press "/" to quickly focus search from anywhere on the page
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const isEditable =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;
      if (isEditable) return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleClear = () => {
    onSearchChange("");
    inputRef.current?.focus();
  };

  return (
    <div
      className={cn(
        "py-5 border-b border-border-subtle flex flex-col lg:flex-row lg:items-center justify-between gap-4",
        className,
      )}
    >
      {/* Tactile Pill Search Bar (Matches Pill Header & Buttons) */}
      <div className="group relative flex items-center w-full lg:max-w-sm rounded-full border border-border-subtle bg-surface-card pl-2 pr-2 py-1.5 shadow-[inset_0_1px_0_oklch(1_0_0/0.04)] hover:border-ink-muted/60 focus-within:border-accent/80 focus-within:ring-2 focus-within:ring-accent/20 transition-[border-color,box-shadow] duration-200">
        <span
          aria-hidden="true"
          className="size-8 rounded-full bg-surface-muted flex items-center justify-center text-ink-muted group-focus-within:bg-accent/15 group-focus-within:text-accent transition-colors shrink-0"
        >
          <Search size={14} strokeWidth={2} />
        </span>

        <input
          ref={inputRef}
          id={searchId}
          name="q"
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              if (search) {
                onSearchChange("");
              } else {
                inputRef.current?.blur();
              }
            }
          }}
          placeholder={searchPlaceholder}
          aria-label={searchAriaLabel}
          className="w-full bg-transparent px-3 py-1 text-sm text-ink-primary placeholder:text-ink-muted/80 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
        />

        <div className="shrink-0 flex items-center pr-1">
          <AnimatePresence mode="wait" initial={false}>
            {search ? (
              <motion.button
                key="clear"
                type="button"
                onClick={handleClear}
                aria-label="Clear search"
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.75 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  prefersReducedMotion ? undefined : { opacity: 0, scale: 0.75 }
                }
                transition={{ duration: 0.14 }}
                className="size-7 rounded-full bg-surface-muted text-ink-muted hover:text-ink-primary hover:bg-border-subtle/70 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={13} strokeWidth={2.2} />
              </motion.button>
            ) : (
              <motion.kbd
                key="hint"
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="hidden sm:inline-flex items-center justify-center size-6 rounded-full border border-border-subtle bg-surface-muted/80 font-mono text-[10px] font-semibold text-ink-muted select-none"
              >
                /
              </motion.kbd>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div
        role="group"
        aria-label={filterGroupLabel}
        className="flex flex-wrap items-center gap-1.5"
      >
        {categories.map(({ label, count }) => {
          const active = selectedCategory === label;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={active}
              onClick={() => onCategoryChange(label)}
              className={cn(
                "relative inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[38px] rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer",
                active
                  ? "text-surface-page"
                  : "border border-border-subtle bg-surface-card text-ink-muted hover:border-ink-muted/60 hover:text-ink-primary",
              )}
            >
              {active && (
                <motion.span
                  layoutId={`filter-pill-${pillId}`}
                  transition={
                    prefersReducedMotion ? { duration: 0 } : SPRING_TACTILE
                  }
                  className="absolute inset-0 rounded-full bg-ink-primary -z-0"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{label}</span>
              {typeof count === "number" && (
                <span
                  className={cn(
                    "relative z-10 font-mono text-[10px] tabular-nums",
                    active ? "text-surface-page/75" : "text-ink-muted",
                  )}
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
