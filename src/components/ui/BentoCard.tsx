import React from "react";

interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  colSpan?: 1 | 2 | 3;
  rowSpan?: 1 | 2;
}

export default function BentoCard({
  children,
  className = "",
  colSpan = 1,
  rowSpan = 1,
  ...props
}: BentoCardProps) {
  const colSpanClasses = {
    1: "lg:col-span-1",
    2: "lg:col-span-2",
    3: "lg:col-span-3"
  };

  const rowSpanClasses = {
    1: "row-span-1",
    2: "row-span-2"
  };

  return (
    <div
      className={`relative p-6 sm:p-7 rounded-3xl bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border border-white/10 hover:border-[#00f5a0]/40 transition-all duration-300 hover:shadow-[0_12px_40px_-15px_rgba(0,245,160,0.18)] flex flex-col justify-between overflow-hidden ${colSpanClasses[colSpan]} ${rowSpanClasses[rowSpan]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
