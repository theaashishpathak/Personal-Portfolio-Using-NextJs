import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudyLayout } from "@/components/work/CaseStudyLayout";
import { getProjectBySlug, projects } from "@/data/projects";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Case Study Not Found | Aashish Pathak",
    };
  }

  return {
    title: `${project.title} — Case Study | Aashish Pathak`,
    description: project.summary,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const previousProject = index > 0 ? projects[index - 1] : undefined;
  const nextProject =
    index < projects.length - 1 ? projects[index + 1] : undefined;

  return (
    <CaseStudyLayout
      project={project}
      previousProject={previousProject}
      nextProject={nextProject}
    />
  );
}
