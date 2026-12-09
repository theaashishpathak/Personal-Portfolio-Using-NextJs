import type { Metadata } from "next";

import { CapabilityCard } from "@/components/capabilities/CapabilityCard";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { capabilities } from "@/data/capabilities";

export const metadata: Metadata = {
  title: "Capabilities | Aashish Pathak",
  description:
    "Evidence-led engineering capabilities across WordPress, custom plugins, frontend development, and CMS migrations.",
  alternates: {
    canonical: "/capabilities",
  },
};

export default function CapabilitiesPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="space-y-12">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="CAPABILITIES"
            title="Technical disciplines grounded in project evidence."
            description="Instead of arbitrary skill percentages, each capability below is labelled by how it has been used—production client delivery, applied projects, or active learning—and linked to a supporting case study."
            as="h1"
          />

          <div className="flex flex-wrap gap-3 rounded-2xl border border-border bg-surface p-4 text-xs text-text-secondary">
            <span className="inline-flex items-center gap-2">
              <Badge variant="teal">Production experience</Badge>
              <span>Used on real client or production work</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Badge variant="accent">Applied project experience</Badge>
              <span>Used in a personal or demonstrable project</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {capabilities.map((capability) => (
            <CapabilityCard key={capability.slug} capability={capability} />
          ))}
        </div>
      </Container>
    </section>
  );
}
