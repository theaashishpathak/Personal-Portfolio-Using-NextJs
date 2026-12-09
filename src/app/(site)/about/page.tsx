import { ArrowRight, Download, FileText } from "lucide-react";
import type { Metadata } from "next";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences, workingPrinciples } from "@/data/experience";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About & Experience | Aashish Pathak",
  description:
    "Background, professional experience at Mobrilz Pvt. Ltd., working principles, and résumé of Aashish Pathak.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-24">
      <Container className="space-y-20">
        <section className="space-y-8">
          <SectionHeading
            eyebrow="ABOUT"
            title="Engineering practical systems behind the interface."
            as="h1"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <p className="max-w-[65ch] text-lg leading-[1.72] text-text-primary">
                I&apos;m a software developer who enjoys turning practical
                requirements into well-structured web experiences. My work has
                centred on WordPress, PHP and custom functionality, with a
                growing focus on React and Next.js for modern frontend
                applications.
              </p>
              <p className="max-w-[65ch] text-base leading-[1.72] text-text-secondary">
                I care about the details behind the interface: data, workflows,
                responsiveness, integrations, performance and maintainability.
                Whether building a custom WordPress plugin, migrating content
                across platforms, or composing a React UI, I aim for code that
                remains understandable long after launch.
              </p>
            </div>

            <Card className="flex flex-col justify-between gap-5 lg:col-span-4">
              <div className="space-y-2">
                <p className="font-mono text-xs font-medium text-text-muted uppercase">
                  Résumé
                </p>
                <h2 className="text-lg font-semibold text-text-primary">
                  {profile.name} — CV
                </h2>
                <p className="text-sm leading-[1.6] text-text-secondary">
                  Full summary of production WordPress work, internship
                  experience, and technical stack.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Button href={profile.resumePath} external variant="primary" size="sm">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  View résumé
                </Button>
                <a
                  href={profile.resumePath}
                  download="Aashish-Pathak-Resume.pdf"
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border-strong bg-surface px-3.5 text-sm font-medium text-text-primary transition-colors hover:bg-surface-soft"
                >
                  <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                  Download PDF
                </a>
              </div>
            </Card>
          </div>
        </section>

        <section aria-labelledby="experience-heading" className="space-y-8 border-t border-border pt-16">
          <SectionHeading
            eyebrow="EXPERIENCE"
            title="Professional timeline."
            description="Roles, responsibilities, and production delivery experience."
          />

          <div className="space-y-5">
            {experiences.map((item) => (
              <Card key={`${item.role}-${item.timeframe}`} className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12">
                <div className="space-y-2 lg:col-span-4">
                  {item.current ? (
                    <Badge variant="teal">Current role</Badge>
                  ) : (
                    <Badge variant="muted">Previous role</Badge>
                  )}
                  <h3 className="text-xl font-semibold text-text-primary">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-text-secondary">
                    {item.company}
                  </p>
                  <p className="font-mono text-xs text-text-muted">
                    {item.timeframe}
                  </p>
                </div>

                <div className="space-y-4 lg:col-span-8">
                  <p className="max-w-[65ch] text-base leading-[1.7] text-text-secondary">
                    {item.summary}
                  </p>
                  <ul className="list-disc space-y-1.5 pl-5 text-sm leading-[1.65] text-text-secondary">
                    {item.responsibilities.map((resp) => (
                      <li key={resp}>{resp}</li>
                    ))}
                  </ul>
                  <ul className="flex flex-wrap gap-2 pt-1">
                    {item.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-lg border border-border bg-surface-soft px-2.5 py-1 font-mono text-xs text-text-secondary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section aria-labelledby="principles-heading" className="space-y-8 border-t border-border pt-16">
          <SectionHeading
            eyebrow="WORKING PRINCIPLES"
            title="How I approach implementation."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {workingPrinciples.map((principle, index) => (
              <Card key={principle.title} className="space-y-2.5">
                <span className="font-mono text-xs font-medium text-accent">
                  0{index + 1}
                </span>
                <h3 className="text-lg font-semibold text-text-primary">
                  {principle.title}
                </h3>
                <p className="text-sm leading-[1.65] text-text-secondary sm:text-base">
                  {principle.description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        <div className="flex flex-col justify-between gap-6 rounded-[24px] border border-border bg-surface p-8 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold text-text-primary">
              Explore the work behind these capabilities
            </h2>
            <p className="text-sm text-text-secondary">
              Review case studies or reach out directly to discuss a project.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/work" variant="secondary">
              View selected work
            </Button>
            <Button href="/contact" variant="primary">
              Get in touch
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
