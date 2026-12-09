import { ArrowDownRight } from "lucide-react";

import { HeroArtifact } from "@/components/experience/HeroArtifact";

/**
 * Scene 01 — Opening / Hero.
 * Art-directed asymmetrical composition with oversized display typography,
 * editorial marginalia, custom system artifact, and an understated exploration cue.
 */
export function OpeningScene() {
  return (
    <section
      id="opening"
      aria-labelledby="opening-headline"
      className="relative flex min-h-[calc(100svh-72px)] flex-col justify-between py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto flex w-[min(100%-32px,1360px)] flex-1 flex-col justify-between gap-12 sm:w-[min(100%-64px,1360px)]">
        {/* Top editorial marginalia */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 font-mono text-xs tracking-[0.1em] text-unfolds-ink-secondary uppercase">
          <span>Software Developer</span>
          <span>WordPress · PHP · Frontend Engineering</span>
        </div>

        {/* Main asymmetrical composition */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="relative z-10 space-y-6 lg:col-span-7">
            <h1
              id="opening-headline"
              className="text-[clamp(3.3rem,10.5vw,8.75rem)] leading-[0.94] font-semibold tracking-[-0.04em] text-unfolds-ink"
            >
              Ideas don&apos;t{" "}
              <span className="font-serif font-normal italic text-unfolds-accent">
                build
              </span>{" "}
              themselves.
            </h1>

            <p className="max-w-[44ch] text-[clamp(1.05rem,1.4vw,1.3rem)] leading-[1.55] text-unfolds-ink-secondary">
              I make digital things work—from custom web experiences to the
              systems behind them.
            </p>
          </div>

          <div className="lg:col-span-5">
            <HeroArtifact />
          </div>
        </div>

        {/* Understated exploration cue */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-unfolds-hairline pt-6">
          <a
            href="#invitation"
            className="group inline-flex items-center gap-2.5 text-sm font-medium text-unfolds-ink transition-colors hover:text-unfolds-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-unfolds-accent"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-unfolds-hairline bg-unfolds-surface transition-colors group-hover:border-unfolds-accent">
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>Explore the work</span>
          </a>

          <a
            href="#newspilot"
            className="font-mono text-xs text-unfolds-ink-secondary underline-offset-4 transition-colors hover:text-unfolds-ink hover:underline"
          >
            Skip to 04 / NewsPilot transformation
          </a>
        </div>
      </div>
    </section>
  );
}
