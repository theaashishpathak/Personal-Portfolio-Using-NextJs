"use client";

import React from "react";
import { ArrowRight, FolderKanban } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import Button from "@/components/ui/Button";

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-neutral-200/60 dark:border-neutral-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Selected Work"
          icon={<FolderKanban size={13} />}
          titleMuted="Featured"
          titlePrimary="Projects"
          metaNote="Case Studies"
          subtitle="Flagship Laravel, React, machine learning, and data analytics builds — each with a full case study."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button
            href="/projects"
            variant="secondary"
            size="lg"
            className="rounded-full px-7"
          >
            View All Projects &amp; WordPress Builds
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
