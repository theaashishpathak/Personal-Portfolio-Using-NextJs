import React from "react";
import { Github, Linkedin, Mail, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ElementType> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  X: X,
  Email: Mail,
};

interface SocialLinksProps {
  variant?: "icon" | "pill";
  className?: string;
}

export default function SocialLinks({
  variant = "icon",
  className,
}: SocialLinksProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {PROFILE.socials.map((social) => {
        const Icon = ICON_MAP[social.name] ?? Mail;
        const isMail = social.href.startsWith("mailto:");

        return (
          <a
            key={social.name}
            href={social.href}
            target={isMail ? undefined : "_blank"}
            rel={isMail ? undefined : "noopener noreferrer"}
            aria-label={social.name}
            title={social.name}
            className={cn(
              "inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 border border-border-subtle bg-surface-card text-ink-muted hover:text-ink-primary hover:border-accent/60 shadow-2xs",
              variant === "icon"
                ? "size-10 rounded-xl"
                : "px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-medium gap-2"
            )}
          >
            <Icon size={15} />
            {variant === "pill" && <span>{social.name}</span>}
          </a>
        );
      })}
    </div>
  );
}
