"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface GlassButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "cyan";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  target?: string;
  rel?: string;
  download?: boolean | string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export default function GlassButton({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  icon,
  iconPosition = "right",
  target,
  rel,
  download,
  disabled = false,
  type = "button"
}: GlassButtonProps) {
  const sizeClasses = {
    sm: "px-4 py-2 text-xs font-semibold gap-1.5",
    md: "px-6 py-3 text-sm font-bold gap-2",
    lg: "px-8 py-3.5 text-base font-bold gap-2.5"
  };

  const variantClasses = {
    primary:
      "bg-[#00f5a0] text-[#020706] hover:bg-[#2bfab3] hover:shadow-[0_0_25px_rgba(0,245,160,0.45)] border border-[#00f5a0]",
    cyan:
      "bg-[#00d9ff] text-[#020706] hover:bg-[#3de2ff] hover:shadow-[0_0_25px_rgba(0,217,255,0.45)] border border-[#00d9ff]",
    secondary:
      "bg-[rgba(8,20,18,0.7)] text-[#f8fafc] border border-white/15 hover:border-[#00f5a0]/50 hover:bg-[rgba(12,30,26,0.9)] backdrop-blur-md shadow-sm",
    ghost:
      "bg-transparent text-[#a7b0bb] hover:text-white hover:bg-white/5 border border-transparent"
  };

  const content = (
    <>
      {icon && iconPosition === "left" && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span className="shrink-0">{icon}</span>}
    </>
  );

  const baseClasses = `inline-flex items-center justify-center rounded-full transition-all duration-300 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  if (href) {
    const isExternal = href.startsWith("http") || href.endsWith(".pdf");
    if (isExternal) {
      return (
        <motion.a
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          href={href}
          target={target || "_blank"}
          rel={rel || "noopener noreferrer"}
          download={download}
          className={baseClasses}
        >
          {content}
        </motion.a>
      );
    }
    return (
      <Link href={href} passHref legacyBehavior>
        <motion.a
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className={baseClasses}
        >
          {content}
        </motion.a>
      </Link>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {content}
    </motion.button>
  );
}
