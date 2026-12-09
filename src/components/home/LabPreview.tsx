import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const labDemos = [
  {
    id: "cms-migration-map",
    title: "CMS Migration Map",
    label: "Interactive simulation",
    description:
      "Explore how WordPress source entities (Users → Categories → Media → Posts) map to a Laravel / NewsPilot application, including media storage and SEO considerations.",
    flow: ["Users", "Categories", "Media", "Posts"],
  },
  {
    id: "booking-workflow-explorer",
    title: "Plugin Workflow Explorer",
    label: "Interactive workflow model",
    description:
      "Step through a simplified healthcare appointment booking workflow comparing Visitor states against WordPress Admin review states using mock data.",
    flow: ["Service", "Doctor", "Availability", "Enquiry", "Admin"],
  },
];

/**
 * Homepage Section 06 — Preview of the two Engineering Lab interactive simulations.
 */
export function LabPreview() {
  return (
    <section className="border-t border-border py-20 sm:py-24">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="06 · ENGINEERING LAB"
          title="Interactive models of how systems connect."
          description="Focused, client-side simulations illustrating migration dependencies and plugin state flows. Labelled clearly as interactive models, not live production backends."
          action={
            <Link
              href="/lab"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-strong"
            >
              <span>Open Engineering Lab</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {labDemos.map((demo) => (
            <Card key={demo.id} interactive className="flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <Badge variant="muted">{demo.label}</Badge>
                <h3 className="text-xl font-semibold text-text-primary">
                  {demo.title}
                </h3>
                <p className="text-sm leading-[1.65] text-text-secondary sm:text-base">
                  {demo.description}
                </p>
              </div>

              <div className="space-y-4 border-t border-border pt-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {demo.flow.map((node, index) => (
                    <span key={node} className="inline-flex items-center gap-1.5">
                      <span className="rounded-md border border-border bg-surface-soft px-2 py-1 font-mono text-[11px] text-text-primary">
                        {node}
                      </span>
                      {index < demo.flow.length - 1 ? (
                        <span className="font-mono text-xs text-text-muted" aria-hidden="true">
                          →
                        </span>
                      ) : null}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/lab#${demo.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-strong"
                >
                  <span>Explore {demo.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
