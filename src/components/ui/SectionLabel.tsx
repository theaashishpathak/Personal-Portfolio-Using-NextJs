import React from "react";

interface SectionLabelProps {
  label: string;
  variant?: "green" | "cyan" | "purple";
  className?: string;
  pulse?: boolean;
}

export default function SectionLabel({
  label,
  variant = "green",
  className = "",
  pulse = true
}: SectionLabelProps) {
  const dotColor =
    variant === "cyan"
      ? "bg-[#00d9ff]"
      : variant === "purple"
      ? "bg-[#8b5cf6]"
      : "bg-[#00f5a0]";

  const borderColor =
    variant === "cyan"
      ? "border-[#00d9ff]/25"
      : variant === "purple"
      ? "border-[#8b5cf6]/25"
      : "border-[#00f5a0]/25";

  const textColor =
    variant === "cyan"
      ? "text-[#00d9ff]"
      : variant === "purple"
      ? "text-[#a78bfa]"
      : "text-[#00f5a0]";

  const bgGradient =
    variant === "cyan"
      ? "bg-[rgba(0,217,255,0.06)]"
      : variant === "purple"
      ? "bg-[rgba(139,92,246,0.06)]"
      : "bg-[rgba(0,245,160,0.06)]";

  return (
    <div
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border ${borderColor} ${bgGradient} backdrop-blur-md ${className}`}
    >
      <span className="relative flex h-2 w-2">
        {pulse && (
          <span
            className={`animate-ping absolute inline-flex h-full w-full rounded-full ${dotColor} opacity-75`}
          />
        )}
        <span className={`relative inline-flex rounded-full h-2 w-2 ${dotColor}`} />
      </span>
      <span
        className={`text-[11px] font-bold tracking-widest uppercase ${textColor}`}
      >
        {label}
      </span>
    </div>
  );
}
