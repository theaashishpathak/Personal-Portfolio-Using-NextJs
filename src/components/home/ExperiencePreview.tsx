import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/data/experience";

/**
 * Homepage Section 05 — Current role and career summary with verified dates.
 */
export function ExperiencePreview() {
  const [currentRole] = experiences;

  if (!currentRole) {
    return null;
  }

  return (
    <section className="border-t border-border py-20 sm:py-24">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="05 · EXPERIENCE"
          title="Production delivery in practice."
          action={
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-strong"
            >
              <span>Full experience &amp; approach</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <Card className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            <Badge variant="teal">Current role</Badge>
            <h3 className="text-xl font-semibold text-text-primary sm:text-2xl">
              {currentRole.role}
            </h3>
            <p className="text-sm font-medium text-text-secondary">
              {currentRole.company}
            </p>
            <p className="font-mono text-xs text-text-muted">
              {currentRole.timeframe}
            </p>
          </div>

          <div className="space-y-5 lg:col-span-8">
            <p className="max-w-[65ch] text-base leading-[1.7] text-text-secondary">
              {currentRole.summary}
            </p>
            <ul className="flex flex-wrap gap-2">
              {currentRole.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-border bg-surface-soft px-2.5 py-1 font-mono text-xs text-text-secondary"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </Container>
    </section>
  );
}
