import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  titleMuted?: string;
  titlePrimary: string;
  subtitle?: string;
  description?: string;
  actions?: React.ReactNode;
  compact?: boolean;
  bordered?: boolean;
  className?: string;
}

export default function PageHeader({
  breadcrumbs,
  titleMuted,
  titlePrimary,
  subtitle,
  description,
  actions,
  compact = false,
  bordered = true,
  className
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        compact ? "pb-5 sm:pb-6" : "pb-7 sm:pb-9",
        bordered && "border-b border-neutral-200/80 dark:border-neutral-800/80",
        className
      )}
    >
      <nav
        aria-label="Breadcrumb"
        className={compact ? "mb-3" : "mb-5"}
      >
        <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-600 dark:text-neutral-400">
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={`${crumb.label}-${idx}`}>
                <li>
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? "page" : undefined}
                      className="font-semibold text-neutral-900 dark:text-neutral-100"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
                {!isLast && <li aria-hidden="true">/</li>}
              </React.Fragment>
            );
          })}
        </ol>
      </nav>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-10">
        <div className={actions ? "max-w-2xl" : undefined}>
          <h1
            className={cn(
              "font-syne font-extrabold tracking-tight leading-[1.05]",
              compact
                ? "text-3xl sm:text-4xl"
                : "text-4xl sm:text-5xl"
            )}
          >
            {titleMuted && (
              <span className="text-neutral-500 dark:text-neutral-400">
                {titleMuted}{" "}
              </span>
            )}
            <span className="text-neutral-900 dark:text-neutral-100">
              {titlePrimary}
            </span>
          </h1>

          {actions && subtitle && (
            <p className="mt-3 text-base sm:text-lg font-medium text-neutral-700 dark:text-neutral-300">
              {subtitle}
            </p>
          )}

          {description && (
            <p className="mt-2.5 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {actions ? (
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {actions}
          </div>
        ) : (
          subtitle && (
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-md lg:text-right">
              {subtitle}
            </p>
          )
        )}
      </div>
    </header>
  );
}
