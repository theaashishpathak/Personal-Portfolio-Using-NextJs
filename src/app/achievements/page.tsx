import type { Metadata } from "next";
import AchievementPage from "@/components/achievements/AchievementPage";

export const metadata: Metadata = {
  title: "Achievements & Milestones — Aashish Pathak",
  description:
    "Milestones That Keep Me Moving Forward. Verified credentials, career milestones, hackathons, and growth timeline of Aashish Pathak."
};

export default function Page() {
  return <AchievementPage />;
}
