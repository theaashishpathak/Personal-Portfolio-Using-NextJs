import { Github, Linkedin, Mail } from "lucide-react";
import type { Metadata } from "next";

import { ModernContactForm } from "@/components/contact/ModernContactForm";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { IconLink } from "@/components/ui/IconLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";

export const metadata: Metadata = {
  title: "Contact | Aashish Pathak",
  description:
    "Contact Aashish Pathak for WordPress engineering, custom plugins, React/Next.js projects, or software development roles.",
  alternates: {
    canonical: "/contact",
  },
};

function getIcon(label: string) {
  switch (label) {
    case "GitHub":
      return <Github className="h-4 w-4" />;
    case "LinkedIn":
      return <Linkedin className="h-4 w-4" />;
    default:
      return <Mail className="h-4 w-4" />;
  }
}

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="CONTACT"
          title="Start a conversation."
          description="Interested in discussing a software development role, custom WordPress engineering, or a frontend build? Send a message below or use a direct channel."
          as="h1"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ModernContactForm />
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <Card className="space-y-4">
              <p className="font-mono text-xs font-medium text-text-muted uppercase">
                Direct email
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="block break-all text-base font-medium text-accent hover:text-accent-strong hover:underline"
              >
                {profile.email}
              </a>
              <p className="text-sm leading-[1.6] text-text-secondary">
                Direct email is always available if you prefer not to use the
                form or if the mail relay is temporarily unavailable.
              </p>
            </Card>

            <Card className="space-y-4">
              <p className="font-mono text-xs font-medium text-text-muted uppercase">
                Profiles
              </p>
              <div className="flex flex-wrap gap-2.5">
                {socials.map((social) => (
                  <IconLink
                    key={social.label}
                    href={social.href}
                    label={social.label}
                    external={social.external}
                    icon={getIcon(social.label)}
                    showLabel
                  />
                ))}
              </div>
            </Card>
          </aside>
        </div>
      </Container>
    </section>
  );
}
