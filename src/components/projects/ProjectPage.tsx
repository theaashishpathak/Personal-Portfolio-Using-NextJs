"use client";

import React from "react";
import PageShell from "@/components/ui/PageShell";
import ProjectsHero from "./ProjectsHero";
import ProjectsGallery from "./ProjectsGallery";
import CTASection from "@/components/layout/CTASection";

export default function ProjectPage() {
  return (
    <PageShell variant="projects">
      <ProjectsHero />
      <ProjectsGallery />
      <CTASection
        badgeLabel="LET'S BUILD TOGETHER"
        headline={
          <>
            Have a <span className="gradient-text-green-cyan">Project</span> in Mind?
          </>
        }
        subtitle="I'd love to hear about your ideas and explore how we can build something amazing together."
        primaryCtaText="Let's Talk"
        primaryCtaHref="/contact-me"
        secondaryCtaText="Download Resume"
        secondaryCtaHref="/resume.pdf"
      />
    </PageShell>
  );
}
