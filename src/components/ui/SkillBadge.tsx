import React from "react";
import type { Skill } from "@/data/skills";

interface SkillBadgeProps {
  skill: Skill;
}

export default function SkillBadge({ skill }: SkillBadgeProps) {
  return (
    <div className="group/badge inline-flex items-center gap-2.5 rounded-xl sm:rounded-2xl border border-neutral-200/80 dark:border-neutral-800/90 bg-white/90 dark:bg-neutral-900/90 px-4 py-2.5 sm:px-5 sm:py-3 shadow-2xs hover:shadow-md hover:border-[#9a6b3e]/50 dark:hover:border-[#d4b483]/50 hover:-translate-y-1 hover:scale-105 transition-all duration-200 shrink-0 select-none cursor-default">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={skill.logo}
        alt=""
        aria-hidden="true"
        className={`w-4 h-4 sm:w-5 sm:h-5 object-contain transition-transform duration-200 group-hover/badge:scale-115 group-hover/badge:-rotate-6 ${
          skill.invertOnDark ? "dark:invert" : "dark:brightness-110"
        }`}
        loading="lazy"
      />
      <span className="text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200 group-hover/badge:text-neutral-950 dark:group-hover/badge:text-white transition-colors whitespace-nowrap">
        {skill.name}
      </span>
    </div>
  );
}
