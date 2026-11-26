import React from "react";

interface AmbientGlowProps {
  color?: "green" | "cyan" | "purple" | "blue";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export default function AmbientGlow({
  color = "green",
  size = "md",
  className = ""
}: AmbientGlowProps) {
  const colorMap = {
    green: "from-[#00f5a0]/15 to-transparent",
    cyan: "from-[#00d9ff]/15 to-transparent",
    purple: "from-[#8b5cf6]/15 to-transparent",
    blue: "from-[#4f7cff]/15 to-transparent"
  };

  const sizeMap = {
    sm: "w-64 h-64 blur-3xl",
    md: "w-96 h-96 blur-[110px]",
    lg: "w-[500px] h-[500px] blur-[140px]",
    xl: "w-[750px] h-[750px] blur-[180px]"
  };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full bg-gradient-radial ${colorMap[color]} ${sizeMap[size]} opacity-70 -z-10 ${className}`}
    />
  );
}
