import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { evidenceLevelLabels } from "@/data/capabilities";
import type { Capability } from "@/types/capability";

type CapabilityCardProps = {
  capability: Capability;
};

/**
 * Evidence-led capability panel linking each technical discipline to its
 * honest experience tier and supporting case study.
 */
export function CapabilityCard({ capability }: CapabilityCardProps) {
  const isProduction = capability.evidenceLevel === "production-experience";

  return (
    <Card id={capability.slug} className="flex flex-col justify-between gap-6 p-6 sm:p-8">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs font-medium text-text-muted">
            {capability.number}
          </span>
          <Badge variant={isProduction ? "teal" : "accent"}>
            {evidenceLevelLabels[capability.evidenceLevel]}
          </Badge>
        </div>

        <div className="space-y-2.5">
          <h2 className="text-2xl font-semibold text-text-primary">
            {capability.title}
          </h2>
          <p className="max-w-[65ch] text-base leading-[1.68] text-text-secondary">
            {capability.summary}
          </p>
        </div>

        <div className="space-y-2.5">
          <p className="font-mono text-xs font-medium text-text-muted uppercase">
            Evidence &amp; practices
          </p>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-[1.65] text-text-secondary sm:text-base">
            {capability.evidence.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <ul className="flex flex-wrap gap-2 pt-1">
          {capability.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-lg border border-border bg-surface-soft px-2.5 py-1 font-mono text-xs text-text-secondary"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-border pt-4">
        <Link
          href={`/work/${capability.proofProjectSlug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-strong"
        >
          <span>Supporting case study: {capability.proofProjectTitle}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
