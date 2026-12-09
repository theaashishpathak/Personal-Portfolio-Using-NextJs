import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { ProjectDiagram } from "@/components/work/ProjectDiagram";
import type { Project } from "@/types/project";

type CaseStudyLayoutProps = {
  project: Project;
  previousProject?: Project;
  nextProject?: Project;
};

/**
 * Consistent editorial case-study template separating requirements,
 * personal contribution, team context, architecture decisions, and outcomes.
 */
export function CaseStudyLayout({
  project,
  previousProject,
  nextProject,
}: CaseStudyLayoutProps) {
  const { caseStudy } = project;

  return (
    <article className="py-16 sm:py-24">
      <Container className="space-y-14">
        <div className="space-y-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all work</span>
          </Link>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accent">{project.category}</Badge>
                <Badge variant="muted" className="capitalize">
                  {project.type} · {project.status}
                </Badge>
                {project.visibility === "anonymized" ? (
                  <Badge variant="teal">Client-safe anonymised summary</Badge>
                ) : null}
              </div>

              <h1 className="text-[clamp(2.2rem,5vw,3.75rem)] leading-[1.08] font-semibold tracking-[-0.028em] text-text-primary">
                {project.title}
              </h1>

              <p className="max-w-[65ch] text-lg leading-[1.68] text-text-secondary">
                {project.summary}
              </p>

              {project.links?.live || project.links?.repository ? (
                <div className="flex flex-wrap gap-3 pt-2">
                  {project.links.live ? (
                    <Button href={project.links.live} external variant="primary">
                      <span>Visit live project</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  ) : null}
                  {project.links.repository ? (
                    <Button
                      href={project.links.repository}
                      external
                      variant="secondary"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>View GitHub profile</span>
                    </Button>
                  ) : null}
                </div>
              ) : null}
            </div>

            <aside
              aria-label="Project metadata"
              className="rounded-[20px] border border-border bg-surface p-6 lg:col-span-4"
            >
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="font-mono text-xs text-text-muted uppercase">
                    Role
                  </dt>
                  <dd className="mt-1 font-medium text-text-primary">
                    {project.role}
                  </dd>
                </div>
                {project.timeframe ? (
                  <div>
                    <dt className="font-mono text-xs text-text-muted uppercase">
                      Timeframe
                    </dt>
                    <dd className="mt-1 text-text-secondary">
                      {project.timeframe}
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt className="font-mono text-xs text-text-muted uppercase">
                    Team context
                  </dt>
                  <dd className="mt-1 text-text-secondary">
                    {project.teamContext}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-text-muted uppercase">
                    Technologies
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-surface-soft px-2 py-0.5 font-mono text-xs text-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>

          <div className="overflow-hidden rounded-[24px] border border-border bg-surface p-3 sm:p-4">
            {project.thumbnail.src ? (
              <Image
                src={project.thumbnail.src}
                alt={project.thumbnail.alt}
                width={1200}
                height={720}
                priority
                className="h-auto w-full rounded-2xl object-cover"
              />
            ) : project.thumbnail.diagram ? (
              <ProjectDiagram
                kind={project.thumbnail.diagram}
                title={project.thumbnail.alt}
              />
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <section className="space-y-3">
              <h2 className="text-2xl font-semibold text-text-primary">
                Problem &amp; context
              </h2>
              <p className="max-w-[68ch] text-base leading-[1.72] text-text-secondary">
                {caseStudy.context}
              </p>
              <p className="max-w-[68ch] text-base leading-[1.72] text-text-secondary">
                {caseStudy.problem}
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-semibold text-text-primary">
                Constraints &amp; requirements
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-base leading-[1.7] text-text-secondary">
                {caseStudy.constraints.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Card>
                <h2 className="mb-3 text-lg font-semibold text-text-primary">
                  My responsibilities
                </h2>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-[1.65] text-text-secondary">
                  {caseStudy.contribution.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Card>
              <Card>
                <h2 className="mb-3 text-lg font-semibold text-text-primary">
                  Team &amp; external inputs
                </h2>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-[1.65] text-text-secondary">
                  {caseStudy.teamProvided.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Card>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-semibold text-text-primary">
                System overview &amp; implementation decisions
              </h2>
              <p className="rounded-2xl border border-border bg-surface-soft p-4 font-mono text-sm text-text-primary">
                {caseStudy.architectureSummary}
              </p>
              <ul className="list-disc space-y-2 pl-5 text-base leading-[1.7] text-text-secondary">
                {caseStudy.decisions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-semibold text-text-primary">
                Difficult problems &amp; handling
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-base leading-[1.7] text-text-secondary">
                {caseStudy.challenges.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-semibold text-text-primary">
                Outcome &amp; learnings
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-base leading-[1.7] text-text-secondary">
                {caseStudy.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
                {caseStudy.learnings.map((item) => (
                  <li key={item} className="text-text-primary">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <nav
          aria-label="Case study pagination"
          className="grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2"
        >
          {previousProject ? (
            <Link
              href={`/work/${previousProject.slug}`}
              className="group rounded-[20px] border border-border bg-surface p-5 transition-colors hover:border-border-strong"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous case study
              </span>
              <p className="mt-2 font-semibold text-text-primary group-hover:text-accent">
                {previousProject.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/work/${nextProject.slug}`}
              className="group rounded-[20px] border border-border bg-surface p-5 text-left transition-colors hover:border-border-strong sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted sm:justify-end">
                Next case study
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <p className="mt-2 font-semibold text-text-primary group-hover:text-accent">
                {nextProject.title}
              </p>
            </Link>
          ) : null}
        </nav>

        <div className="flex flex-col justify-between gap-6 rounded-[24px] border border-border bg-surface p-8 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <h2 className="text-xl font-semibold text-text-primary">
              Want to discuss a similar system or requirement?
            </h2>
            <p className="text-sm text-text-secondary">
              I&apos;m happy to walk through architectural trade-offs or upcoming projects.
            </p>
          </div>
          <Button href="/contact" variant="primary">
            Start a conversation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </article>
  );
}
