import React from "react";

interface StatCardProps {
  value: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  variant?: "green" | "cyan" | "purple";
  className?: string;
}

export default function StatCard({
  value,
  label,
  description,
  icon,
  variant = "green",
  className = ""
}: StatCardProps) {
  const accentColor =
    variant === "cyan"
      ? "text-[#00d9ff]"
      : variant === "purple"
      ? "text-[#8b5cf6]"
      : "text-[#00f5a0]";

  return (
    <div
      className={`relative p-5 rounded-2xl bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 ${className}`}
    >
      <div className="flex items-center justify-between gap-3 mb-2">
        <span className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${accentColor}`}>
          {value}
        </span>
        {icon && (
          <div className="p-2 rounded-xl bg-white/5 text-[#a7b0bb] border border-white/5">
            {icon}
          </div>
        )}
      </div>
      <p className="text-xs sm:text-sm font-semibold text-[#f8fafc]">{label}</p>
      {description && (
        <p className="text-[11px] text-[#66717d] mt-1">{description}</p>
      )}
    </div>
  );
}
