"use client";

import React from "react";
import Link from "next/link";
import RevealText from "@/components/ui/RevealText";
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
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        compact ? "pb-5 sm:pb-6" : "pb-7 sm:pb-9",
        bordered && "border-b border-border-subtle",
        className
      )}
    >
      <nav aria-label="Breadcrumb" className={compact ? "mb-3" : "mb-5"}>
        <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={`${crumb.label}-${idx}`}>
                <li>
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-ink-primary transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? "page" : undefined}
                      className="font-semibold text-ink-primary"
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
              "font-syne font-extrabold tracking-tight leading-[1.04]",
              compact ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
            )}
          >
            <RevealText immediate>
              {titleMuted && (
                <span className="text-ink-muted">{titleMuted} </span>
              )}
              <span className="text-ink-primary">{titlePrimary}</span>
            </RevealText>
          </h1>

          {actions && subtitle && (
            <p className="mt-3 text-base sm:text-lg font-medium text-ink-primary/85">
              {subtitle}
            </p>
          )}

          {description && (
            <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed">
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
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-md lg:text-right">
              {subtitle}
            </p>
          )
        )}
      </div>
    </header>
  );
}
