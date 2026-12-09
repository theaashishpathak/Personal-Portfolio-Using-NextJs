import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Clarify user roles, requirements, constraints, and success conditions.",
  },
  {
    number: "02",
    title: "Model",
    description:
      "Plan data, routes, states, and system boundaries before implementation.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Create components, plugin logic, templates, and interfaces in maintainable units.",
  },
  {
    number: "04",
    title: "Integrate",
    description:
      "Connect APIs, CMS data, media, email, or third-party services.",
  },
  {
    number: "05",
    title: "Validate",
    description:
      "Test responsive behaviour, edge cases, permissions, performance, and SEO.",
  },
  {
    number: "06",
    title: "Improve",
    description:
      "Address feedback, remove friction, and document important decisions.",
  },
];

/**
 * Homepage Section 04 — Repeatable engineering mental model:
 * horizontal grid on desktop, vertical sequence on mobile.
 */
export function EngineeringProcess() {
  return (
    <section className="border-t border-border py-20 sm:py-24">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="04 · HOW I ENGINEER"
          title="A practical workflow from requirement to release."
          description="A working philosophy for turning real business requirements into maintainable software—not a claim that every project follows an identical formal process."
        />

        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {steps.map((step) => (
            <li
              key={step.number}
              className="flex flex-col gap-3 rounded-[20px] border border-border bg-surface p-5"
            >
              <span className="font-mono text-xs font-medium text-accent">
                {step.number}
              </span>
              <h3 className="text-base font-semibold text-text-primary">
                {step.title}
              </h3>
              <p className="text-sm leading-[1.6] text-text-secondary">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
