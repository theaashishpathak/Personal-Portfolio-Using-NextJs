import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="max-w-2xl space-y-8 rounded-[24px] border border-border bg-surface p-8 sm:p-10">
          <SectionHeading
            eyebrow="404 · PAGE NOT FOUND"
            title="This route doesn't exist."
            description="The page you requested may have moved or is not part of the current portfolio."
            as="h1"
          />
          <div className="flex flex-wrap gap-3">
            <Button href="/" variant="primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to home
            </Button>
            <Button href="/work" variant="secondary">
              Explore selected work
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
