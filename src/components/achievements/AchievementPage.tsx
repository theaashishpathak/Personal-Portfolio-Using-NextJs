"use client";

import React from "react";
import PageShell from "@/components/ui/PageShell";
import AchievementsHero from "./AchievementsHero";
import AchievementsHighlights from "./AchievementsHighlights";
import AchievementsTimeline from "./AchievementsTimeline";
import AchievementsCerts from "./AchievementsCerts";
import AchievementsRecognition from "./AchievementsRecognition";
import CTASection from "@/components/layout/CTASection";

export default function AchievementPage() {
  return (
    <PageShell variant="achievements">
      <AchievementsHero />
      <AchievementsHighlights />
      <AchievementsTimeline />
      <AchievementsCerts />
      <AchievementsRecognition />
      <CTASection
        badgeLabel="LET'S BUILD TOGETHER"
        headline={
          <>
            More <span className="gradient-text-green-cyan">Milestones</span> Ahead.
          </>
        }
        subtitle="I'm always open to new opportunities, collaborations, and exciting projects."
        primaryCtaText="Let's Connect"
        primaryCtaHref="/contact-me"
        secondaryCtaText="Download Resume"
        secondaryCtaHref="/resume.pdf"
      />
    </PageShell>
  );
}
