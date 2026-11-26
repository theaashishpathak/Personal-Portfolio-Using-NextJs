import React from "react";

interface GradientTextProps {
  children: React.ReactNode;
  gradient?: "green-cyan" | "cyan-blue" | "blue-purple" | "rainbow";
  className?: string;
}

export default function GradientText({
  children,
  gradient = "green-cyan",
  className = ""
}: GradientTextProps) {
  const gradientClass =
    gradient === "cyan-blue"
      ? "gradient-text-cyan-blue"
      : gradient === "blue-purple"
      ? "gradient-text-blue-purple"
      : gradient === "rainbow"
      ? "gradient-text-rainbow"
      : "gradient-text-green-cyan";

  return <span className={`${gradientClass} ${className}`}>{children}</span>;
}
