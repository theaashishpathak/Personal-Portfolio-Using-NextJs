import type { Metadata } from "next";

import { BookingWorkflow } from "@/components/lab/BookingWorkflow";
import { MigrationMap } from "@/components/lab/MigrationMap";
import { TextReveal } from "@/components/motion/TextReveal";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Engineering Lab | Aashish Pathak",
  description:
    "Interactive demonstrations of WordPress-to-Laravel CMS migration mapping and custom appointment booking workflows.",
  alternates: {
    canonical: "/lab",
  },
};

export default function LabPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="space-y-14">
        <div className="max-w-[65ch] space-y-4">
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent-secondary uppercase">
            ENGINEERING LAB
          </p>
          <TextReveal
            lines={[
              "Interactive",
              "demonstrations of",
              "how systems fit",
              "together.",
            ]}
            as="h1"
            className="text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-text-primary"
          />
          <p className="text-base leading-[1.68] text-text-secondary sm:text-lg">
            Client-side models illustrating real engineering workflows—clearly
            labelled as simulations using mock or simplified data.
          </p>
        </div>

        <div className="space-y-10">
          <MigrationMap />
          <BookingWorkflow />
        </div>
      </Container>
    </section>
  );
}
