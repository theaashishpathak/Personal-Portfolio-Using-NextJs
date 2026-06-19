import React from "react";
import AboutHero from "./AboutHero";
import EducationSection from "./EducationSection";
import Experience from "./Experience";
import SkillsSection from "./SkillsSection";
import FAQ from "./FAQ";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Experience />
      <SkillsSection />
      {/* <Skills /> */}
      <EducationSection />
      <FAQ/>
    </>
  );
}
