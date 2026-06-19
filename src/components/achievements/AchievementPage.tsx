import React from "react";
import AchievementHero from "./AchievementHero";
import PublicationsSection from "./PublicationsSection";
import AwardsSection from "./AwardsSection";
import CertificationSection from "./CertificationSection";

export default function AchievementPage() {
  return (
    <>
      <AchievementHero />
      <CertificationSection />
      <PublicationsSection />
      <AwardsSection />
    </>
  );
}
