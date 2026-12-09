import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGrid } from "@/components/work/ProjectGrid";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work | Aashish Pathak",
  description:
    "Selected work, WordPress engineering, custom plugins, CMS migrations, and React applications by Aashish Pathak.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="WORK ARCHIVE"
          title="Selected work, engineering decisions and things I've built."
          description="Filter by engineering discipline. Client engagements with confidentiality boundaries are presented as anonymised architectural summaries."
          as="h1"
        />

        <ProjectGrid projects={projects} />
      </Container>
    </section>
  );
}
