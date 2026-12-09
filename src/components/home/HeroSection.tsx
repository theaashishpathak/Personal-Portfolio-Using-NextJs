import { ArrowRight, FileText } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";

const proofStrip = [
  "WordPress & PHP",
  "Custom plugin development",
  "React / Next.js",
  "Production delivery",
];

const systemNodes = [
  { step: "01", label: "Request", detail: "User action, route & intent" },
  { step: "02", label: "Interface", detail: "Accessible React / PHP templates" },
  { step: "03", label: "Logic", detail: "Validation, hooks & state rules" },
  { step: "04", label: "Data", detail: "MySQL schemas, APIs & media" },
  { step: "05", label: "Delivery", detail: "Responsive, verified output" },
];

/**
 * Homepage Section 01 — Hero identity, positioning, CTAs, proof strip,
 * and authored Request → Delivery system composition.
 */
export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 lg:py-28">
      {/* Subtle single ambient gradient behind hero composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[520px] rounded-full bg-accent/8 blur-3xl"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-5">
              <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent-secondary uppercase">
                {profile.eyebrow}
              </p>

              <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-text-primary">
                {profile.headline}
              </h1>

              <p className="max-w-[60ch] text-base leading-[1.7] text-text-secondary sm:text-lg">
                From custom WordPress functionality and business workflows to
                modern React interfaces, I turn practical requirements into
                reliable, thoughtfully built digital products.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Button href="/work" variant="primary" size="lg">
                Explore selected work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                href={profile.resumePath}
                external
                variant="secondary"
                size="lg"
              >
                <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                View résumé
              </Button>

              <Link
                href="/contact"
                className="inline-flex h-12 items-center px-3 text-sm font-medium text-text-secondary underline-offset-4 transition-colors hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                Let&apos;s talk
              </Link>
            </div>

            <ul
              aria-label="Core engineering focus"
              className="flex flex-wrap gap-2.5 pt-2"
            >
              {proofStrip.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-xs text-text-secondary"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div
              role="img"
              aria-label="System flow diagram: Request to Interface, Logic, Data, and Delivery"
              className="rounded-[24px] border border-border bg-surface p-6 shadow-xs"
            >
              <div className="mb-5 flex items-center justify-between border-b border-border pb-3.5">
                <span className="font-mono text-xs font-medium text-text-primary">
                  {profile.codename}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent-secondary">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent-secondary"
                    aria-hidden="true"
                  />
                  System Architecture
                </span>
              </div>

              <ol className="space-y-3">
                {systemNodes.map((node, index) => (
                  <li
                    key={node.step}
                    className="flex items-center justify-between gap-4 rounded-xl border border-border bg-surface-soft px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-medium text-accent">
                        {node.step}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-text-primary">
                          {node.label}
                        </p>
                        <p className="text-xs text-text-secondary">
                          {node.detail}
                        </p>
                      </div>
                    </div>
                    {index < systemNodes.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-text-muted"
                      >
                        ↓
                      </span>
                    ) : (
                      <span className="rounded-md border border-accent-secondary/30 bg-accent-secondary/10 px-2 py-0.5 font-mono text-[11px] text-accent-secondary">
                        Shipped
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
