import { MigrationReveal } from "@/components/projects/MigrationReveal";
import { ProjectNarrative } from "@/components/projects/ProjectNarrative";
import { newsPilotStory } from "@/data/newsPilot";

/**
 * Scene 04 — NewsPilot project transformation and readable case-study narrative.
 */
export function NewsPilotScene() {
  return (
    <section
      id="newspilot"
      aria-labelledby="newspilot-heading"
      className="border-t border-unfolds-hairline py-24 sm:py-32"
    >
      <div className="mx-auto w-[min(100%-32px,1360px)] space-y-14 sm:w-[min(100%-64px,1360px)]">
        {/* Editorial project opening */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-5 lg:col-span-8">
            <p className="font-mono text-xs tracking-[0.14em] text-unfolds-accent uppercase">
              04 / First project transformation · {newsPilotStory.title}
            </p>
            <h2
              id="newspilot-heading"
              className="text-[clamp(2.3rem,5.5vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-unfolds-ink"
            >
              {newsPilotStory.statement}
            </h2>
            <p className="max-w-[54ch] text-lg leading-[1.6] text-unfolds-ink-secondary">
              {newsPilotStory.summary}
            </p>
          </div>

          <dl className="space-y-3 border-t border-unfolds-hairline pt-4 font-mono text-xs lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <div>
              <dt className="text-unfolds-ink-secondary uppercase">Type</dt>
              <dd className="mt-0.5 text-unfolds-ink">{newsPilotStory.type}</dd>
            </div>
            <div>
              <dt className="text-unfolds-ink-secondary uppercase">
                Source → Destination
              </dt>
              <dd className="mt-0.5 text-unfolds-ink">
                {newsPilotStory.sourceSystem} → {newsPilotStory.destinationSystem}
              </dd>
            </div>
            <div>
              <dt className="text-unfolds-ink-secondary uppercase">
                Areas explored
              </dt>
              <dd className="mt-0.5 text-unfolds-ink">
                {newsPilotStory.areas.join(" · ")}
              </dd>
            </div>
          </dl>
        </div>

        <MigrationReveal />
        <ProjectNarrative story={newsPilotStory} />
      </div>
    </section>
  );
}
