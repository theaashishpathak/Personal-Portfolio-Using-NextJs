import React from "react";
import { ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";
import MagneticButton from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

interface EditorialCtaRowProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  href: string;
  borderedBottom?: boolean;
  className?: string;
}

export default function EditorialCtaRow({
  eyebrow,
  title,
  description,
  actionLabel = "View All",
  href,
  className,
}: EditorialCtaRowProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-border-subtle bg-textured-card px-7 py-8 sm:px-10 sm:py-10 shadow-[inset_0_1px_0_oklch(1_0_0/0.06),0_18px_50px_oklch(0_0_0/0.22)] hover:border-accent/55 transition-colors duration-300",
        className
      )}
    >
      {/* Subtle warm Sand-Bronze radial spotlight behind the CTA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(520px_circle_at_88%_50%,color-mix(in_oklch,var(--accent)_15%,transparent),transparent_68%)] opacity-85 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="min-w-0 max-w-xl">
          {eyebrow && (
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent font-semibold mb-2">
              {eyebrow}
            </p>
          )}
          <h3 className="font-syne text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-primary leading-tight text-balance">
            {title}
          </h3>
          {description && (
            <p className="mt-2 text-sm text-ink-muted leading-relaxed text-pretty">
              {description}
            </p>
          )}
        </div>

        <MagneticButton className="self-start sm:self-center shrink-0">
          <Button
            href={href}
            variant="primary"
            size="lg"
            icon={<ArrowUpRight size={15} strokeWidth={2} />}
          >
            {actionLabel}
          </Button>
        </MagneticButton>
      </div>
    </div>
  );
}
