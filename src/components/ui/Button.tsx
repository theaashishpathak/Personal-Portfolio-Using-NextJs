import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "link";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps =
  | (BaseProps &
      React.ButtonHTMLAttributes<HTMLButtonElement> & {
        href?: undefined;
        external?: undefined;
      })
  | (BaseProps & {
      href: string;
      external?: boolean;
      target?: string;
      rel?: string;
      onClick?: () => void;
    });

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-ink-primary text-surface-page hover:opacity-92 shadow-xs hover:shadow-md",
  secondary:
    "bg-surface-card text-ink-primary border border-border-subtle hover:border-ink-muted/70 hover:bg-surface-muted/75",
  ghost:
    "text-ink-muted hover:text-ink-primary hover:bg-surface-muted/65",
  link:
    "text-ink-primary hover:text-accent px-0 py-0",
};

const ICON_BADGE_VARIANT: Record<Exclude<ButtonVariant, "link">, string> = {
  primary: "bg-black/12 text-surface-page",
  secondary: "bg-white/10 text-ink-primary",
  ghost: "bg-surface-muted text-ink-primary",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs gap-2 min-h-[38px]",
  md: "px-5 py-2.5 text-sm gap-2.5 min-h-[44px]",
  lg: "px-6 py-3 text-sm gap-3 min-h-[48px]",
};

const SIZE_WITH_ICON_CLASSES: Record<ButtonSize, string> = {
  sm: "pl-4 pr-1.5 py-1.5 text-xs gap-2.5 min-h-[38px]",
  md: "pl-5 pr-2 py-2 text-sm gap-3 min-h-[44px]",
  lg: "pl-6 pr-2 py-2 text-sm gap-3.5 min-h-[48px]",
};

const ICON_BADGE_SIZE: Record<ButtonSize, string> = {
  sm: "size-6",
  md: "size-7",
  lg: "size-8",
};

export default function Button({
  variant = "primary",
  size = "md",
  icon,
  className,
  children,
  ...rest
}: ButtonProps) {
  const isLinkVariant = variant === "link";
  const hasBadgeIcon = !isLinkVariant && Boolean(icon);

  const classes = cn(
    "group/btn inline-flex items-center justify-center font-semibold tracking-[-0.01em] transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-55 disabled:pointer-events-none cursor-pointer select-none whitespace-nowrap",
    !isLinkVariant && "rounded-full active:scale-[0.97]",
    isLinkVariant
      ? "gap-1.5 text-sm"
      : hasBadgeIcon
      ? SIZE_WITH_ICON_CLASSES[size]
      : SIZE_CLASSES[size],
    VARIANT_CLASSES[variant],
    className
  );

  const content = isLinkVariant ? (
    children
  ) : (
    <>
      <span>{children}</span>
      {hasBadgeIcon && (
        <span
          aria-hidden="true"
          className={cn(
            "rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5",
            ICON_BADGE_SIZE[size],
            ICON_BADGE_VARIANT[variant]
          )}
        >
          {icon}
        </span>
      )}
    </>
  );

  if ("href" in rest && rest.href) {
    const { href, external, target, rel, onClick } = rest;
    if (external || href.startsWith("mailto:") || href.endsWith(".pdf")) {
      return (
        <a
          href={href}
          target={target ?? (href.startsWith("mailto:") ? undefined : "_blank")}
          rel={
            rel ??
            (href.startsWith("mailto:") ? undefined : "noopener noreferrer")
          }
          onClick={onClick}
          className={classes}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} onClick={onClick} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      className={classes}
    >
      {content}
    </button>
  );
}
