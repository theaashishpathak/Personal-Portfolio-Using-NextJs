import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "header" | "footer" | "main";
};

/**
 * Shared layout container aligned to the blueprint's 1240px max-width grid
 * with fluid side gutters on mobile and desktop.
 */
export function Container({
  children,
  className = "",
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component
      className={`mx-auto w-[min(100%-32px,1240px)] sm:w-[min(100%-48px,1240px)] ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
