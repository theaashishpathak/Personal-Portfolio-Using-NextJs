import React from "react";

interface TechBadgeProps {
  name: string;
  icon?: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "md";
}

export default function TechBadge({
  name,
  icon,
  active = false,
  onClick,
  className = "",
  size = "md"
}: TechBadgeProps) {
  const isClickable = !!onClick;

  const sizeClasses =
    size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-3.5 py-1.5 text-xs";

  const stateClasses = active
    ? "bg-[#00f5a0] text-[#020706] font-bold border-[#00f5a0] shadow-[0_0_15px_rgba(0,245,160,0.3)]"
    : "bg-[rgba(255,255,255,0.04)] text-[#a7b0bb] hover:text-[#f8fafc] hover:bg-white/10 border-white/10";

  return (
    <span
      onClick={onClick}
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable ? 0 : undefined}
      className={`inline-flex items-center gap-1.5 rounded-full border transition-all duration-200 select-none ${
        isClickable ? "cursor-pointer" : "cursor-default"
      } ${sizeClasses} ${stateClasses} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{name}</span>
    </span>
  );
}
