"use client";
import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const navItems = [
  { name: "HOME", href: "/" },
  { name: "ABOUT ME", href: "/about" },
  { name: "PROJECTS", href: "/projects" },
  { name: "ACHIEVEMENTS", href: "/achievements" },
  { name: "SERVICES", href: "/services" }
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const logoSrc = darkMode ? "/logo-dark.png" : "/logo-light.png";

  // Scroll Effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Theme Control
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <header className="sticky top-0 left-0 w-full z-50 px-4 md:px-12 transition-all duration-500 pt-6">
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-4">
        {/* LEFT CAPSULE */}
        <div
          className={`flex items-center gap-8 px-6 py-2.5 rounded-full border transition-all duration-500 
          ${
            scrolled
              ? "bg-white/90 dark:bg-[#09090b]/90 backdrop-blur-md shadow-xl border-[#00ff88]/20"
              : "bg-white dark:bg-[#09090b] shadow-lg border-transparent"
          }`}
        >
          {/* LOGO */}
          {/* <a href="/" className="flex items-center gap-2 group shrink-0"> */}
          {/* <div className="w-3 h-3 rounded-full bg-linear-to-tr from-[#009e60] via-[#00ff88] to-[#00e0ff] flex items-center justify-center shadow-[0_0_15px_#00ff8866]" />
            <span className="text-[22px] font-bold tracking-tighter dark:text-white text-[#09090b]">
              Aashish{" "}
              <span className="bg-gradient-to-r from-[#009e60] via-[#00ff88] to-[#00e0ff] bg-clip-text text-transparent">
                Pathak
              </span>
            </span> */}

          <a href="/" className="flex items-center group shrink-0">
            <Image
              src={logoSrc}
              alt="Aashish Pathak Logo"
              width={100}
              height={100}
              className="object-contain transition-opacity duration-300"
              priority
            />
          </a>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-6 border-l border-zinc-200 dark:border-zinc-800 pl-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-[16px] font-semibold tracking-tight dark:text-white text-zinc-600   dark:hover:text-[#00ff88] transition-colors whitespace-nowrap"
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>

        {/* RIGHT CAPSULE */}
        <div
          className={`flex items-center gap-2 px-3 py-2 rounded-full border transition-all duration-500
          ${
            scrolled
              ? "bg-white/90 dark:bg-[#09090b]/90 backdrop-blur-md shadow-xl border-[#00ff88]/20"
              : "bg-white dark:bg-[#09090b] shadow-lg border-transparent"
          }`}
        >
          {/* Contact Us — desktop only */}
          <a
            href="/contact-us"
            className="hidden xl:flex px-4 text-[16px] font-bold dark:text-white hover:text-[#00ff88] text-zinc-900 hover:opacity-70 transition-opacity"
          >
            CONTACT US
          </a>

          {/* Hire Me — desktop only */}
          {/* bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 */}
          {/* bg-gradient-to-br from-[#ff7e5f] to-[#feb47b] */}
          <a
            href="mailto:mr.aashishpathak.official@gmail.com"
            className="hidden xl:flex items-center gap-2 px-6 py-2.5 rounded-full text-[13px] font-bold transition-all bg-[#00ff88] dark:bg-gradient-to-br from-[#009e60]  to-[#00ff88] text-black dark:text-[#09090b] hover:scale-[1.03] active:scale-[0.97]"
          >
            HIRE ME
            <ArrowUpRight size={14} strokeWidth={3} />
          </a>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            {darkMode ? (
              <Sun size={18} className="text-[#00ff88]" />
            ) : (
              <Moon size={18} className="text-zinc-600" />
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-zinc-900 dark:text-white"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE NAV */}
      <div
        className={`lg:hidden mt-4 overflow-hidden transition-all duration-500 ease-in-out bg-white dark:bg-[#09090b] rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl ${
          menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col p-6 gap-4">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-lg font-bold dark:text-white text-zinc-900 hover:text-[#00ff88] transition-colors"
            >
              {item.name}
            </a>
          ))}
          <div className="h-px bg-zinc-100 dark:bg-zinc-800 my-2" />
          <a href="/contact-us" className="text-[#00ff88] font-bold">
            CONTACT US
          </a>
        </nav>
      </div>
    </header>
  );
}
