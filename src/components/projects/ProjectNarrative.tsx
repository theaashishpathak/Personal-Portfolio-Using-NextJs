import { ArrowRight } from "lucide-react";
import Link from "next/link";

import type { ProjectStory } from "@/data/newsPilot";

type ProjectNarrativeProps = {
  story: ProjectStory;
};

/**
 * Editorial case-study narrative for NewsPilot following the transformation visual.
 * Server Component rendering verified constraints, role, approach, and trade-offs.
 */
export function ProjectNarrative({ story }: ProjectNarrativeProps) {
  return (
    <div className="space-y-16 pt-6">
      <div className="grid grid-cols-1 gap-10 border-t border-unfolds-hairline pt-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <h3 className="font-mono text-xs tracking-[0.14em] text-unfolds-ink-secondary uppercase">
            The challenge
          </h3>
          <p className="max-w-[60ch] text-base leading-[1.75] text-unfolds-ink sm:text-lg">
            {story.challenge}
          </p>
        </div>

        <div className="space-y-6 lg:col-span-6">
          <h3 className="font-mono text-xs tracking-[0.14em] text-unfolds-ink-secondary uppercase">
            My role &amp; collaboration
          </h3>
          <p className="text-base font-medium text-unfolds-ink">
            {story.role}
          </p>
          <p className="max-w-[60ch] text-base leading-[1.75] text-unfolds-ink-secondary">
            {story.teamContext}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 border-t border-unfolds-hairline pt-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <h3 className="font-mono text-xs tracking-[0.14em] text-unfolds-ink-secondary uppercase">
            The approach
          </h3>
          <ol className="space-y-3">
            {story.approach.map((step, index) => (
              <li key={step} className="flex gap-4 text-sm leading-[1.65] text-unfolds-ink-secondary sm:text-base">
                <span className="font-mono text-xs font-medium text-unfolds-accent pt-1">
                  0{index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-6 lg:col-span-6">
          <h3 className="font-mono text-xs tracking-[0.14em] text-unfolds-ink-secondary uppercase">
            Engineering considerations
          </h3>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {story.considerations.map((item) => (
              <div
                key={item.label}
                className="border-t border-unfolds-hairline pt-3"
              >
                <dt className="text-sm font-semibold text-unfolds-ink">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm leading-[1.6] text-unfolds-ink-secondary">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 border-t border-unfolds-hairline pt-12 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <h3 className="font-mono text-xs tracking-[0.14em] text-unfolds-ink-secondary uppercase">
            Verified issues &amp; decisions
          </h3>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-[1.7] text-unfolds-ink-secondary sm:text-base">
            {story.verifiedChallenges.map((item) => (
              <li key={item}>{item}</li>
            ))}
            {story.verifiedDecisions.map((item) => (
              <li key={item} className="text-unfolds-ink">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <h3 className="font-mono text-xs tracking-[0.14em] text-unfolds-ink-secondary uppercase">
            What I learned &amp; trade-offs
          </h3>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-[1.7] text-unfolds-ink-secondary sm:text-base">
            {story.lessons.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6 border-t border-unfolds-hairline pt-10 sm:flex-row sm:items-center">
        <p className="font-mono text-xs text-unfolds-ink-secondary">
          PROTOTYPE COMPLETE · CONTINUE EXPLORING THE PORTFOLIO
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full border border-unfolds-hairline bg-unfolds-surface px-5 py-2.5 text-sm font-medium text-unfolds-ink transition-colors hover:border-unfolds-accent hover:text-unfolds-accent"
          >
            <span>All selected work</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-unfolds-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <span>Start a conversation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
