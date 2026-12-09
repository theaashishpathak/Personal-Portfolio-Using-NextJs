import Link from "next/link";
import type { ReactNode } from "react";

type IconLinkProps = {
  href: string;
  label: string;
  icon: ReactNode;
  external?: boolean;
  className?: string;
  showLabel?: boolean;
};

/**
 * Accessible link with icon and optional visible label, handling internal vs external URLs safely.
 */
export function IconLink({
  href,
  label,
  icon,
  external = false,
  className = "",
  showLabel = false,
}: IconLinkProps) {
  const baseClasses =
    "inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm font-medium text-text-secondary transition-colors duration-150 hover:border-border-strong hover:bg-surface-soft hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

  if (external || href.startsWith("mailto:") || href.endsWith(".pdf")) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-label={showLabel ? undefined : label}
        title={label}
        className={`${baseClasses} ${className}`.trim()}
      >
        <span aria-hidden="true" className="shrink-0">
          {icon}
        </span>
        {showLabel ? <span>{label}</span> : null}
      </a>
    );
  }

  return (
    <Link
      href={href}
      aria-label={showLabel ? undefined : label}
      title={label}
      className={`${baseClasses} ${className}`.trim()}
    >
      <span aria-hidden="true" className="shrink-0">
        {icon}
      </span>
      {showLabel ? <span>{label}</span> : null}
    </Link>
  );
}
