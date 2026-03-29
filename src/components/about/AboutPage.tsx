import React from "react";
import AboutHero from "./AboutHero";
import Skills from "./Skills";
import EducationSection from "./EducationSection";
import Experience from "./Experience";
import SkillsSection from "./SkillsSection";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Experience />
      <SkillsSection />
      {/* <Skills /> */}
      <EducationSection />
    </>
  );
}
