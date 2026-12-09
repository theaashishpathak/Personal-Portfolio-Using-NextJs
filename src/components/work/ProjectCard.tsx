import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ProjectDiagram } from "@/components/work/ProjectDiagram";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
};

/**
 * Reusable project archive card displaying real screenshots or authored
 * system diagrams, role/status metadata, and a descriptive case-study link.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card as="article" interactive className="flex flex-col justify-between gap-5">
      <div className="space-y-4">
        <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-surface-soft">
          {project.thumbnail.src ? (
            <Image
              src={project.thumbnail.src}
              alt={project.thumbnail.alt}
              width={800}
              height={500}
              className="h-full w-full object-cover"
            />
          ) : project.thumbnail.diagram ? (
            <ProjectDiagram
              kind={project.thumbnail.diagram}
              title={project.thumbnail.alt}
            />
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent">{project.category}</Badge>
          <Badge variant="muted" className="capitalize">
            {project.type} · {project.status}
          </Badge>
          {project.visibility === "anonymized" ? (
            <Badge variant="muted">Client-safe summary</Badge>
          ) : null}
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-text-primary">
            {project.title}
          </h2>
          <p className="text-sm leading-[1.65] text-text-secondary">
            {project.summary}
          </p>
        </div>

        <ul className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-border bg-surface-soft px-2 py-0.5 font-mono text-[11px] text-text-secondary"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-border pt-4">
        <Link
          href={`/work/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-strong"
        >
          <span>Read case study: {project.title}</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
