"use client";

import React from "react";
import PageShell from "@/components/ui/PageShell";
import ContactHero from "./ContactHero";
import ContactHub from "./ContactHub";
import ContactMap from "./ContactMap";
import CTASection from "@/components/layout/CTASection";

export default function ContactUsPage() {
  return (
    <PageShell variant="contact">
      <ContactHero />
      <ContactHub />
      <ContactMap />
      <CTASection
        badgeLabel="READY TO COLLABORATE?"
        headline={
          <>
            Have an Idea? <span className="gradient-text-green-cyan">Let&apos;s Make It Happen.</span>
          </>
        }
        subtitle="Great things happen when ideas meet the right people. I'm just one message away!"
        primaryCtaText="Let's Talk"
        primaryCtaHref="/contact-me"
        secondaryCtaText="View My Work"
        secondaryCtaHref="/projects"
      />
    </PageShell>
  );
}
