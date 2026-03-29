import React from "react";
import Hero from "./Hero";
import SkillsSection from "./SkillsSection";
import ProjectsShowcase from "./ProjectShowcase";
import ServicesSection from "./SevicesSection";
import CTASection from "./CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <ProjectsShowcase />
      <SkillsSection />
      {/* <TestimonialsSection /> */}
      <CTASection />
    </>
  );
}
