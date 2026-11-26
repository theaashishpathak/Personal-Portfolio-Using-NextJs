import type { Metadata } from "next";
import ProjectPage from "@/components/projects/ProjectPage";

export const metadata: Metadata = {
  title: "Projects — Aashish Pathak | Product Archive",
  description:
    "Ideas Built. Skills Applied. Real Impact. Browse featured WordPress plugins, React applications, Next.js platforms, and full-stack solutions."
};

export default function Page() {
  return <ProjectPage />;
}
