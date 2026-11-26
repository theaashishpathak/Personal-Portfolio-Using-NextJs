import type { Metadata } from "next";
import AboutPage from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About Me — Aashish Pathak | Software Developer",
  description:
    "More Than Just Code. Discover Aashish Pathak's background, journey, engineering philosophy, skills, and personal operating system."
};

export default function Page() {
  return <AboutPage />;
}
