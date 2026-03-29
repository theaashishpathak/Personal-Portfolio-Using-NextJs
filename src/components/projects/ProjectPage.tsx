// app/projects/page.tsx
import React from "react";
import ProjectHero from "./ProjectHero";
import ProjectStats from "./ProjectStats";
import WordPressShowcase from "./WordpressShowcase";
import CtaSection from "./CtaSection";

export default function ProjectPage() {
  return (
    <>
      <ProjectHero />
      <ProjectStats />
      <WordPressShowcase />
      <CtaSection />
    </>
  );
}
