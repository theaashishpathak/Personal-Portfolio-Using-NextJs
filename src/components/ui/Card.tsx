import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  interactive?: boolean;
  as?: "div" | "article" | "section" | "aside";
};

/**
 * Surface container primitive with consistent border, radius, and optional hover emphasis.
 */
export function Card({
  children,
  id,
  className = "",
  interactive = false,
  as: Component = "div",
}: CardProps) {
  const interactiveClasses = interactive
    ? "transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-border-strong"
    : "";

  return (
    <Component
      id={id}
      className={`rounded-[20px] border border-border bg-surface p-6 ${interactiveClasses} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
