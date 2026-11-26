"use client";

import React from "react";
import PageShell from "@/components/ui/PageShell";
import ServicesHero from "./ServicesHero";
import ServicesOffer from "./ServicesOffer";
import ServicesProcess from "./ServicesProcess";
import ServicesStack from "./ServicesStack";
import CTASection from "@/components/layout/CTASection";

export default function ServicePage() {
  return (
    <PageShell variant="services">
      <ServicesHero />
      <ServicesOffer />
      <ServicesProcess />
      <ServicesStack />
      <CTASection
        badgeLabel="READY TO START?"
        headline={
          <>
            Let&apos;s <span className="gradient-text-green-cyan">Build</span> Something Amazing Together.
          </>
        }
        subtitle="Have a project in mind or just want to discuss an idea? I'd love to hear from you."
        primaryCtaText="Let's Talk"
        primaryCtaHref="/contact-me"
        secondaryCtaText="Download Resume"
        secondaryCtaHref="/resume.pdf"
      />
    </PageShell>
  );
}
