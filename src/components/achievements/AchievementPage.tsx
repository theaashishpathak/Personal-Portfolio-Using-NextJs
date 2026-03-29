import React from "react";
import HeroSection from "./AchievementHero";
import AchievementsSection from "./AchivementsSection";
import AchievementHero from "./AchievementHero";
import AchievementStats from "./AchievementStats";
import CertificationsSection from "./Certificationection";
import PublicationsSection from "./PublicationsSection";
import AwardsSection from "./AwardsSection";

export default function AchievementPage() {
  return (
    <>
      <AchievementHero />
      {/* <AchievementStats /> */}
      <CertificationsSection />
      <PublicationsSection />
      <AwardsSection />
    </>
  );
}
