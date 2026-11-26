"use client";

import React from "react";
import PageShell from "@/components/ui/PageShell";
import AboutHero from "./AboutHero";
import AboutJourney from "./AboutJourney";
import AboutSkills from "./AboutSkills";
import AboutDrivers from "./AboutDrivers";
import AboutLife from "./AboutLife";
import CTASection from "@/components/layout/CTASection";

export default function AboutPage() {
  return (
    <PageShell variant="about">
      <AboutHero />
      <AboutJourney />
      <AboutSkills />
      <AboutDrivers />
      <AboutLife />
      <CTASection
        badgeLabel="LET'S CREATE TOGETHER"
        headline={
          <>
            Have a <span className="gradient-text-green-cyan">Project</span> in Mind?
          </>
        }
        subtitle="Let's discuss how we can turn your ideas into reality."
        primaryCtaText="Get in Touch"
        primaryCtaHref="/contact-me"
        secondaryCtaText="View My Work"
        secondaryCtaHref="/projects"
      />
    </PageShell>
  );
}
