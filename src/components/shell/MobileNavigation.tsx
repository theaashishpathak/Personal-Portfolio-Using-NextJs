"use client";

import { ArrowUpRight, FileText, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { ThemeToggle } from "@/components/shell/ThemeToggle";
import { primaryNavigation } from "@/data/navigation";
import { profile } from "@/data/profile";

type MobileNavigationProps = {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
};

/**
 * Accessible mobile navigation drawer with Escape handling, body scroll lock,
 * and focus management back to the menu trigger.
 */
export function MobileNavigation({
  isOpen,
  onClose,
  pathname,
  triggerRef,
}: MobileNavigationProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = "";
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
      }
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, triggerRef]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <nav
        aria-label="Primary mobile"
        className="fixed inset-y-0 right-0 flex w-[min(100%-32px,360px)] flex-col justify-between border-l border-border bg-surface-raised p-6 shadow-xl"
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <span className="font-mono text-xs font-medium tracking-[0.12em] text-text-muted uppercase">
              Navigation
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-text-primary transition-colors hover:border-border-strong hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <ul className="space-y-1.5">
            {primaryNavigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      active
                        ? "bg-surface-soft text-accent"
                        : "text-text-primary hover:bg-surface-soft"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <span
                        className="h-2 w-2 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="space-y-4 border-t border-border pt-5">
          <a
            href={profile.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex w-full items-center justify-between rounded-xl border border-border-strong bg-surface-soft px-4 py-3 text-sm font-medium text-text-primary transition-colors hover:border-accent"
          >
            <span className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
              View {profile.resumeLabel}
            </span>
            <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
          </a>

          <div className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-2.5">
            <span className="text-sm text-text-secondary">Appearance</span>
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </div>
  );
}
