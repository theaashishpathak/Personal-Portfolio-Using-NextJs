import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { capabilities, evidenceLevelLabels } from "@/data/capabilities";

/**
 * Homepage Section 02 — Four core engineering capabilities with honest
 * evidence levels and links to supporting project case studies.
 */
export function CapabilityPreview() {
  return (
    <section className="border-t border-border py-20 sm:py-24">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="02 · ENGINEERING CAPABILITIES"
          title="Disciplines backed by shipped work."
          description="Production WordPress and PHP engineering forms the core of my delivery experience, complemented by applied React and Next.js frontend projects."
          action={
            <Link
              href="/capabilities"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-strong"
            >
              <span>All capabilities</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {capabilities.map((cap) => {
            const isProduction = cap.evidenceLevel === "production-experience";
            return (
              <Card key={cap.slug} interactive className="flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-text-muted">
                      {cap.number}
                    </span>
                    <Badge variant={isProduction ? "teal" : "accent"}>
                      {evidenceLevelLabels[cap.evidenceLevel]}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-text-primary">
                      {cap.title}
                    </h3>
                    <p className="text-sm leading-[1.65] text-text-secondary sm:text-base">
                      {cap.summary}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {cap.technologies.map((tech) => (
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
                    href={`/work/${cap.proofProjectSlug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-text-primary transition-colors hover:text-accent"
                  >
                    <span>Proof: {cap.proofProjectTitle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
