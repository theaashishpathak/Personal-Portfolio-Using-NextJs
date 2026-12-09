import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2" | "h3";
  action?: ReactNode;
  className?: string;
};

/**
 * Editorial section heading primitive enforcing readable line lengths,
 * monospace technical eyebrow labels, and consistent vertical rhythm.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Heading = "h2",
  action,
  className = "",
}: SectionHeadingProps) {
  const titleSizeClass =
    Heading === "h1"
      ? "text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.05] tracking-[-0.03em] font-semibold"
      : "text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.12] tracking-[-0.025em] font-semibold";

  return (
    <div
      className={`flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${className}`.trim()}
    >
      <div className="max-w-[65ch] space-y-3">
        {eyebrow ? (
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent-secondary uppercase">
            {eyebrow}
          </p>
        ) : null}
        <Heading className={`${titleSizeClass} text-text-primary`}>
          {title}
        </Heading>
        {description ? (
          <p className="text-base leading-[1.68] text-text-secondary sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
