"use client";

import React from "react";
import PageShell from "@/components/ui/PageShell";
import HomeHero from "./HomeHero";
import TechStrip from "./TechStrip";
import FeaturedProjects from "./FeaturedProjects";
import HomeAboutPreview from "./HomeAboutPreview";
import HomeServicesPreview from "./HomeServicesPreview";
import HomeStatsPreview from "./HomeStatsPreview";
import CTASection from "@/components/layout/CTASection";

export default function HomePage() {
  return (
    <PageShell variant="home">
      <HomeHero />
      <TechStrip />
      <FeaturedProjects />
      <HomeAboutPreview />
      <HomeServicesPreview />
      <HomeStatsPreview />
      <CTASection
        badgeLabel="LET'S BUILD TOGETHER"
        headline={
          <>
            Let&apos;s Build <span className="gradient-text-green-cyan">Something Amazing</span> Together.
          </>
        }
        subtitle="Have a project in mind or just want to say hi? I'd love to hear from you."
        primaryCtaText="Contact Me"
        primaryCtaHref="/contact-me"
        secondaryCtaText="Download Resume"
        secondaryCtaHref="/resume.pdf"
      />
    </PageShell>
  );
}
