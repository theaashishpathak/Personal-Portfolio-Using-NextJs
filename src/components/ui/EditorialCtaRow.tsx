import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface EditorialCtaRowProps {
  eyebrow?: string;
  title: string;
  href: string;
  borderedBottom?: boolean;
  className?: string;
}

export default function EditorialCtaRow({
  eyebrow,
  title,
  href,
  borderedBottom = false,
  className
}: EditorialCtaRowProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex items-center justify-between gap-6 py-6 sm:py-7 border-t border-neutral-200/80 dark:border-neutral-800/80 hover:border-[#8a5d33]/60 dark:hover:border-[#d4b483]/50 transition-colors",
        borderedBottom && "border-b",
        className
      )}
    >
      <div>
        {eyebrow && (
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8a5d33] dark:text-[#d4b483] mb-1">
            {eyebrow}
          </p>
        )}
        <span className="block font-syne text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 group-hover:text-[#8a5d33] dark:group-hover:text-[#d4b483] transition-colors">
          {title}
        </span>
      </div>

      <span className="size-11 rounded-full border border-neutral-300 dark:border-neutral-700 flex items-center justify-center text-neutral-900 dark:text-neutral-100 group-hover:bg-neutral-900 group-hover:text-white group-hover:border-neutral-900 dark:group-hover:bg-neutral-100 dark:group-hover:text-neutral-950 dark:group-hover:border-neutral-100 transition-all shrink-0">
        <ArrowRight
          size={17}
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}
