import { ArrowRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

import { TextReveal } from "@/components/motion/TextReveal";
import { BackToTopButton } from "@/components/shell/BackToTopButton";
import { Container } from "@/components/ui/Container";
import { IconLink } from "@/components/ui/IconLink";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { primaryNavigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";

function getSocialIcon(label: string) {
  switch (label) {
    case "GitHub":
      return <Github className="h-4 w-4" />;
    case "LinkedIn":
      return <Linkedin className="h-4 w-4" />;
    default:
      return <Mail className="h-4 w-4" />;
  }
}

/**
 * Closing editorial footer ("End of the system. Start of something else.")
 * featuring an oversized closing prompt, magnetic contact CTA, verified links,
 * and integrated back-to-top control.
 */
export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface/65 py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[540px] -translate-x-1/2 rounded-full bg-accent/10 blur-[110px]"
      />

      <Container className="relative space-y-14">
        {/* Closing statement */}
        <div className="flex flex-col justify-between gap-8 border-b border-border pb-12 lg:flex-row lg:items-end">
          <div className="space-y-4">
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-accent-secondary uppercase">
              LET&apos;S MAKE IT WORK.
            </p>
            <TextReveal
              lines={["Have something", "worth building?"]}
              as="h2"
              className="text-[clamp(2.2rem,5vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-text-primary"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <MagneticButton href="/contact">
              <span>Start a conversation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-12 items-center gap-2 rounded-2xl border border-border-strong bg-surface px-5 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Email directly</span>
            </a>
          </div>
        </div>

        {/* Links & identity */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="space-y-3 md:col-span-6">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-border-strong bg-surface font-mono text-xs font-semibold text-accent">
                {profile.monogram}
              </span>
              <span className="text-base font-semibold text-text-primary">
                {profile.name}
              </span>
            </div>
            <p className="max-w-[54ch] text-sm leading-[1.65] text-text-secondary">
              {profile.positioning}
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-text-muted uppercase">
              Pages
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm md:grid-cols-1">
              {primaryNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-text-secondary transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:col-span-3">
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-text-muted uppercase">
              Connect
            </p>
            <div className="flex flex-wrap gap-2">
              {socials.map((social) => (
                <IconLink
                  key={social.label}
                  href={social.href}
                  label={social.label}
                  external={social.external}
                  icon={getSocialIcon(social.label)}
                  showLabel
                />
              ))}
              <IconLink
                href={profile.resumePath}
                label={profile.resumeLabel}
                external
                icon={<FileText className="h-4 w-4" />}
                showLabel
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {profile.name}. {profile.codename}.
          </p>
          <BackToTopButton />
        </div>
      </Container>
    </footer>
  );
}
