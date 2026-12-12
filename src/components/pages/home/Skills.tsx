"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

interface StackDomain {
  title: string;
  summary: string;
  items: string[];
}

const STACK_DOMAINS: StackDomain[] = [
  {
    title: "WordPress & CMS Architecture",
    summary:
      "Bespoke theme builds, custom plugins, hooks, REST endpoints, and hardened WooCommerce deployments without page-builder bloat.",
    items: [
      "WordPress",
      "Custom Themes & Plugins",
      "WooCommerce",
      "PHP",
      "Core Web Vitals & SEO"
    ]
  },
  {
    title: "Frontend & UI Engineering",
    summary:
      "Responsive, accessible interfaces built with modern component architectures, clean semantic markup, and fast client performance.",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML5 & CSS3"
    ]
  },
  {
    title: "Backend & Databases",
    summary:
      "Structured MVC applications, REST APIs, relational schema design, and caching tuned for reliability in production.",
    items: ["Laravel", "Node.js", "Python", "Flask", "MySQL", "MongoDB"]
  },
  {
    title: "Data, Mobile & Tooling",
    summary:
      "Supporting delivery workflow across analytics modeling, mobile integrations, version control, and API verification.",
    items: ["Git & GitHub", "Postman", "Firebase", "Flutter", "Power BI", "Pandas"]
  }
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-neutral-200/60 dark:border-neutral-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleMuted="Skills &"
          titlePrimary="Expertise"
          subtitle="Languages, frameworks, and core engineering capabilities I use to ship production software."
        />

        {/* Static, Scannable Editorial Capability Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 divide-neutral-200/80 dark:divide-neutral-800/80">
          {STACK_DOMAINS.map((domain, idx) => (
            <motion.div
              key={domain.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              transition={{ delay: (idx % 2) * 0.06 }}
              className={`${idx < 2 ? "pb-7 sm:pb-8 pt-2" : "pt-7 sm:pt-8 pb-1"} ${
                idx % 2 === 0
                  ? "md:pr-10 md:border-r md:border-neutral-200/80 dark:md:border-neutral-800/80"
                  : "md:pl-10"
              } ${
                idx >= 2
                  ? "md:border-t md:border-neutral-200/80 dark:md:border-neutral-800/80"
                  : ""
              }`}
            >
              <h3 className="font-syne text-lg sm:text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                {domain.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-prose">
                {domain.summary}
              </p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {domain.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215] px-3 py-1 text-xs font-medium text-neutral-800 dark:text-neutral-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
