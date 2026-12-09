import { ArrowDown } from "lucide-react";

/**
 * Scene 02 — Invitation / Entry gesture.
 * Bridges the Opening artifact into the engineering friction behind real systems.
 */
export function InvitationScene() {
  return (
    <section
      id="invitation"
      aria-labelledby="invitation-heading"
      className="border-t border-unfolds-hairline py-24 sm:py-32"
    >
      <div className="mx-auto w-[min(100%-32px,1360px)] sm:w-[min(100%-64px,1360px)]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-3">
            <p className="font-mono text-xs tracking-[0.14em] text-unfolds-ink-secondary uppercase">
              02 / Look closer
            </p>
            <div className="h-16 w-px bg-unfolds-hairline sm:h-24" aria-hidden="true" />
          </div>

          <div className="space-y-8 lg:col-span-9">
            <h2
              id="invitation-heading"
              className="max-w-[18ch] text-[clamp(2.4rem,6.5vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-unfolds-ink"
            >
              Every finished thing{" "}
              <span className="font-serif font-normal italic text-unfolds-accent">
                starts
              </span>{" "}
              somewhere messy.
            </h2>

            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-unfolds-hairline pt-6">
              <p className="max-w-[52ch] text-base leading-[1.65] text-unfolds-ink-secondary">
                Before an interface looks calm, there is almost always a
                tangle of legacy structures, broken references, and competing
                constraints underneath.
              </p>

              <a
                href="#friction"
                className="inline-flex items-center gap-2 rounded-full border border-unfolds-hairline bg-unfolds-surface px-5 py-2.5 text-sm font-medium text-unfolds-ink transition-colors hover:border-unfolds-accent hover:text-unfolds-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-unfolds-accent"
              >
                <span>See the friction</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
