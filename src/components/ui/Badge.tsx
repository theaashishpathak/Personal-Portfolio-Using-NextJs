import type { ReactNode } from "react";

type BadgeVariant = "default" | "accent" | "teal" | "muted";

type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

const variantClasses: Record<BadgeVariant, string> = {
  default: "border-border bg-surface-soft text-text-secondary",
  accent: "border-accent/30 bg-accent/10 text-accent",
  teal: "border-accent-secondary/30 bg-accent-secondary/10 text-accent-secondary",
  muted: "border-border bg-surface text-text-muted",
};

/**
 * Compact semantic pill for project status, evidence level, and technology tags.
 */
export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs font-medium ${variantClasses[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
