import React from "react";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glow?: "none" | "green" | "cyan" | "purple";
  hoverEffect?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  glow = "none",
  hoverEffect = true,
  ...props
}: GlassCardProps) {
  const glowStyles = {
    none: "",
    green: "hover:shadow-[0_10px_35px_-10px_rgba(0,245,160,0.2)] hover:border-[#00f5a0]/40",
    cyan: "hover:shadow-[0_10px_35px_-10px_rgba(0,217,255,0.2)] hover:border-[#00d9ff]/40",
    purple: "hover:shadow-[0_10px_35px_-10px_rgba(139,92,246,0.2)] hover:border-[#8b5cf6]/40"
  };

  const hoverClasses = hoverEffect
    ? "transition-all duration-300 hover:-translate-y-1 hover:bg-[rgba(12,30,26,0.78)]"
    : "";

  return (
    <div
      className={`relative rounded-2xl bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border border-white/10 p-6 ${hoverClasses} ${glowStyles[glow]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
