"use client";

import { useState } from "react";

import { ProjectCard } from "@/components/work/ProjectCard";
import type { Project, ProjectCategory } from "@/types/project";

type FilterOption = "All" | ProjectCategory;

const filterOptions: FilterOption[] = [
  "All",
  "WordPress",
  "Plugins",
  "Frontend",
  "Integration & Migration",
];

type ProjectGridProps = {
  projects: Project[];
};

/**
 * Client-side category filter and responsive project grid without layout-shifting animations.
 */
export function ProjectGrid({ projects }: ProjectGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div
        role="group"
        aria-label="Filter projects by discipline"
        className="flex flex-wrap gap-2"
      >
        {filterOptions.map((option) => {
          const isSelected = selectedCategory === option;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedCategory(option)}
              className={`rounded-xl border px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
                isSelected
                  ? "border-accent bg-accent-strong text-white"
                  : "border-border bg-surface text-text-secondary hover:border-border-strong hover:bg-surface-soft hover:text-text-primary"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-[20px] border border-border bg-surface p-8 text-center">
          <p className="text-base text-text-secondary">
            No projects match the selected category yet.
          </p>
        </div>
      )}
    </div>
  );
}
