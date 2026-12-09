"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Gauge, Layers, Puzzle } from "lucide-react";
import { SKILL_MARQUEE_ROWS, type Skill } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";
import SkillBadge from "@/components/ui/SkillBadge";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

const ROW_CLASSES = [
  "skill-marquee-row-1",
  "skill-marquee-row-2",
  "skill-marquee-row-3"
];

const CAPABILITIES = [
  {
    icon: Puzzle,
    title: "Custom WP Themes & Plugins",
    description:
      "Bespoke WordPress theme architecture, custom plugins, hooks, REST endpoints, and tailored admin workflows built without bloat."
  },
  {
    icon: Code2,
    title: "Full-Stack Web Apps",
    description:
      "Production applications engineered with Laravel, React, Next.js, and Node.js — structured for scalability and maintainability."
  },
  {
    icon: Gauge,
    title: "Performance, SEO & Security",
    description:
      "Core Web Vitals tuning, caching strategies, technical SEO structure, and hardened production deployments."
  }
];

function MarqueeRow({
  skills,
  animationClass
}: {
  skills: Skill[];
  animationClass: string;
}) {
  // Single seamless wrap (2 sets total, > container width per set so no item repeats on screen)
  const track = [...skills, ...skills];

  return (
    <div className="w-full overflow-hidden py-1.5">
      <div className={`gap-3.5 pr-3.5 ${animationClass}`}>
        {track.map((skill, idx) => (
          <SkillBadge key={`${skill.name}-${idx}`} skill={skill} />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-neutral-200/60 dark:border-neutral-800/60 py-16 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Tech Stack"
          icon={<Layers size={13} />}
          titleMuted="Skills &"
          titlePrimary="Expertise"
          metaNote="Always Learning"
          subtitle="Languages, frameworks, and core engineering capabilities I use to ship production software."
        />

        {/* 3 GPU-Composited Infinite Marquee Rows */}
        <div className="space-y-3 marquee-mask">
          {SKILL_MARQUEE_ROWS.map((row, rowIdx) => (
            <MarqueeRow
              key={rowIdx}
              skills={row}
              animationClass={ROW_CLASSES[rowIdx % ROW_CLASSES.length]}
            />
          ))}
        </div>

        {/* Compact 3-Column Capabilities Strip */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {CAPABILITIES.map(({ icon: Icon, title, description }, idx) => (
            <motion.div
              key={title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              transition={{ delay: idx * 0.07 }}
              className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-[#121215] p-5 sm:p-6 shadow-2xs hover:border-neutral-300 dark:hover:border-neutral-700 hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="size-10 rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center text-neutral-800 dark:text-neutral-200 mb-4">
                <Icon size={18} />
              </div>
              <h3 className="font-syne text-base sm:text-lg font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mb-2">
                {title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
