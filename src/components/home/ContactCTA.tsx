import { ArrowRight, Mail } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

/**
 * Homepage Section 07 — Closing contact call to action with direct email fallback.
 */
export function ContactCTA() {
  return (
    <section className="border-t border-border py-20 sm:py-24">
      <Container>
        <div className="rounded-[24px] border border-border bg-surface p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="07 · CONTACT"
              title="Have a problem worth engineering?"
              description="I'm interested in building useful web experiences, improving existing systems and collaborating on thoughtful products."
            />

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Button href="/contact" variant="primary" size="lg">
                Start a conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href={`mailto:${profile.email}`}
                variant="secondary"
                size="lg"
              >
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                Email me
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
