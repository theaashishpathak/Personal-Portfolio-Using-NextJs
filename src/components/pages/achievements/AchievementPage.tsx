"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/achievements";
import PageHeader from "@/components/ui/PageHeader";
import EditorialCtaRow from "@/components/ui/EditorialCtaRow";
import Button from "@/components/ui/Button";

export default function AchievementPage() {
  return (
    <div className="flex-1 py-6 sm:py-10">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          compact
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Achievements" },
          ]}
          titleMuted="Awards, Research"
          titlePrimary="& Certifications"
          subtitle="Peer-reviewed IEEE research, industry recognition, and verified technical certifications earned across engineering and analytics."
        />

        <section className="pt-8 sm:pt-10" aria-label="Achievements catalog">
          <div className="grid gap-6 sm:gap-7 grid-cols-1 md:grid-cols-2">
            {ACHIEVEMENTS.map((item) => {
              const hasFooter = Boolean(item.link || item.doi || item.credentialId);

              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl bg-textured-card border border-border-subtle p-6 sm:p-7 hover:border-accent/55 transition-colors duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-xs font-semibold text-accent">
                        {item.category}
                      </span>
                      <span className="font-mono text-xs text-ink-muted tabular-nums">
                        {item.year}
                      </span>
                    </div>

                    <h2 className="font-syne text-xl font-bold tracking-tight text-ink-primary leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-ink-muted">
                      {item.issuer}
                    </p>

                    <p className="mt-3.5 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>

                  {hasFooter && (
                    <div className="mt-6 pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
                      {item.link ? (
                        <Button
                          href={item.link}
                          external
                          variant="secondary"
                          size="sm"
                          icon={<ArrowUpRight size={14} strokeWidth={2} />}
                        >
                          {item.linkLabel ?? "Verify Credential"}
                        </Button>
                      ) : (
                        <span className="font-mono text-xs text-ink-muted">
                          ID: {item.credentialId}
                        </span>
                      )}

                      {item.link && (item.doi || item.credentialId) && (
                        <span className="font-mono text-[11px] text-ink-muted truncate">
                          {item.doi
                            ? `DOI: ${item.doi}`
                            : `ID: ${item.credentialId}`}
                        </span>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-14 sm:mt-18">
          <EditorialCtaRow
            eyebrow="Start a Conversation"
            title="Interested in working together?"
            description="Available for full-time product engineering teams and custom client builds."
            actionLabel="Get in Touch"
            href="/#contact"
          />
        </section>
      </div>
    </div>
  );
}
