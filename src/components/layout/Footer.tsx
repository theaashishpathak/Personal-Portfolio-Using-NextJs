"use client";

import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail, ArrowUp, Code2 } from "lucide-react";
import { navigationItems } from "@/data/navigation";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-white/10 bg-[rgba(2,7,6,0.9)] backdrop-blur-xl py-12 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[rgba(8,20,18,0.85)] border border-white/10 group-hover:border-[#00f5a0]/50 transition-colors">
              <Code2 className="w-5 h-5 text-[#00f5a0]" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm font-extrabold tracking-tight text-[#f8fafc] uppercase">
                Aashish Pathak
              </span>
              <span className="text-[10px] font-medium text-[#66717d]">
                Software Developer
              </span>
            </div>
          </Link>

          {/* Quick Nav Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-6">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-semibold text-[#a7b0bb] hover:text-[#00f5a0] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Social Icons & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/AashishPathak1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-[#a7b0bb] hover:text-[#00f5a0] hover:border-[#00f5a0]/40 transition-colors"
            >
              <Github size={16} />
            </a>
            <a
              href="https://linkedin.com/in/aashish-pathak"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-[#a7b0bb] hover:text-[#00f5a0] hover:border-[#00f5a0]/40 transition-colors"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="mailto:aashishpathak.dev@gmail.com"
              aria-label="Email Aashish"
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-[#a7b0bb] hover:text-[#00f5a0] hover:border-[#00f5a0]/40 transition-colors"
            >
              <Mail size={16} />
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-2.5 rounded-full bg-[#00f5a0]/10 border border-[#00f5a0]/30 text-[#00f5a0] hover:bg-[#00f5a0] hover:text-[#020706] transition-colors ml-2"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Availability */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#66717d]">
          <p>© {new Date().getFullYear()} Aashish Pathak. All rights reserved.</p>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00f5a0] animate-pulse" />
            <span className="text-[#a7b0bb] font-medium">
              Available for freelance • Let&apos;s build something amazing!
            </span>
          </div>

          <p className="font-mono text-[11px] text-[#66717d] tracking-wider">
            Code. Create. Contribute. Repeat.
          </p>
        </div>
      </div>
    </footer>
  );
}
