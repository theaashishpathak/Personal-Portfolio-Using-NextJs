import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectDiagram } from "@/components/work/ProjectDiagram";
import { getFeaturedProjects } from "@/data/projects";

/**
 * Homepage Section 03 — Selected work grid with one lead case study card
 * and supporting featured projects using real screenshots or authored diagrams.
 */
export function SelectedWork() {
  const featured = getFeaturedProjects();
  const [leadProject, ...secondaryProjects] = featured;

  return (
    <section className="border-t border-border py-20 sm:py-24">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="03 · SELECTED WORK"
          title="Case studies & production proof."
          description="Real projects documenting what was required, what I personally implemented, and the engineering decisions behind each build."
          action={
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-strong"
            >
              <span>View work archive</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        {leadProject ? (
          <Card interactive className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent">{leadProject.category}</Badge>
                  <Badge variant="muted" className="capitalize">
                    {leadProject.type} · {leadProject.status}
                  </Badge>
                </div>

                <h3 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                  {leadProject.title}
                </h3>

                <p className="text-base leading-[1.68] text-text-secondary">
                  {leadProject.summary}
                </p>

                <ul className="flex flex-wrap gap-2">
                  {leadProject.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-border bg-surface-soft px-2.5 py-1 font-mono text-xs text-text-secondary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <Link
                  href={`/work/${leadProject.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-strong"
                >
                  <span>Read case study: {leadProject.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              {leadProject.thumbnail.diagram ? (
                <ProjectDiagram
                  kind={leadProject.thumbnail.diagram}
                  title={leadProject.thumbnail.alt}
                />
              ) : null}
            </div>
          </Card>
        ) : null}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {secondaryProjects.map((project) => (
            <Card
              key={project.slug}
              as="article"
              interactive
              className="flex flex-col justify-between gap-5"
            >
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
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-text-primary">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-[1.65] text-text-secondary">
                    {project.summary}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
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
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
