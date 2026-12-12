import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "link";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  pill?: boolean;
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
    "bg-neutral-900 text-neutral-50 hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200 shadow-xs hover:shadow-md",
  secondary:
    "bg-white text-neutral-900 border border-neutral-200/90 hover:border-neutral-300 hover:bg-neutral-50 dark:bg-[#121215] dark:text-neutral-100 dark:border-neutral-800 dark:hover:border-neutral-700 dark:hover:bg-neutral-800/80 shadow-2xs",
  ghost:
    "text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-neutral-100 dark:hover:bg-neutral-800/70",
  link:
    "text-neutral-900 dark:text-neutral-100 hover:text-[#8a5d33] dark:hover:text-[#d4b483] px-0 py-0"
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs gap-1.5",
  md: "px-5 py-2.5 text-sm gap-2",
  lg: "px-6 py-3 text-sm gap-2"
};

export default function Button({
  variant = "primary",
  size = "md",
  pill = false,
  className,
  children,
  ...rest
}: ButtonProps) {
  const isLinkVariant = variant === "link";
  const classes = cn(
    "inline-flex items-center justify-center font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8a5d33] dark:focus-visible:outline-[#d4b483] disabled:opacity-55 disabled:pointer-events-none cursor-pointer",
    !isLinkVariant && "active:scale-[0.98]",
    !isLinkVariant && (pill ? "rounded-full" : "rounded-xl"),
    isLinkVariant ? "gap-1.5 text-sm" : SIZE_CLASSES[size],
    VARIANT_CLASSES[variant],
    className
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
          {children}
        </a>
      );
    }

    return (
      <Link href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      className={classes}
    >
      {children}
    </button>
  );
}
