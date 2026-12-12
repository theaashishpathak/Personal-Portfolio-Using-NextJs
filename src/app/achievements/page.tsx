import type { Metadata } from "next";
import React from "react";
import AchievementPage from "@/components/pages/achievements/AchievementPage";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: `Achievements | ${PROFILE.name}`,
  description:
    "Peer-reviewed IEEE research, industry recognition, and verified technical certifications by Aashish Pathak."
};

export default function page() {
  return <AchievementPage />;
}
