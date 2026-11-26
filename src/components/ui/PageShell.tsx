import React from "react";
import BackgroundSystem from "./BackgroundSystem";

interface PageShellProps {
  children: React.ReactNode;
  variant?: "home" | "about" | "projects" | "achievements" | "services" | "contact";
  className?: string;
}

export default function PageShell({
  children,
  variant = "home",
  className = ""
}: PageShellProps) {
  return (
    <div className={`relative min-h-screen w-full overflow-x-hidden pt-24 pb-16 ${className}`}>
      <BackgroundSystem variant={variant} />
      {children}
    </div>
  );
}
