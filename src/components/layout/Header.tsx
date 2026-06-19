"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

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
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const logoSrc = darkMode ? "/logo-dark.png" : "/logo-light.png";

  // Avoid SSR/client logo+theme mismatch flash
  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  // Scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Theme control
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  const capsuleClasses = (extra = "") =>
    `flex items-center rounded-full border transition-all duration-500 ${
      scrolled
        ? "bg-white/90 dark:bg-[#09090b]/90 backdrop-blur-md shadow-xl shadow-zinc-900/5 dark:shadow-black/40 border-zinc-200 dark:border-[#00ff88]/20"
        : "bg-white dark:bg-[#09090b] shadow-lg shadow-zinc-900/5 dark:shadow-none border-zinc-100 dark:border-transparent"
    } ${extra}`;

  return (
    <header className="sticky top-0 left-0 w-full z-50 px-4 md:px-12 transition-all duration-500 pt-6">
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-4">
        {/* LEFT CAPSULE */}
        <div className={capsuleClasses("gap-8 px-6 py-2.5")}>
          {/* LOGO */}
          <Link href="/" className="flex items-center group shrink-0">
            {mounted ? (
              <Image
                src={logoSrc}
                alt="Aashish Pathak Logo"
                width={100}
                height={36}
                className="object-contain h-9 w-auto transition-opacity duration-300"
                priority
              />
            ) : (
              <div className="h-9 w-[100px]" aria-hidden />
            )}
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-6 border-l border-zinc-200 dark:border-zinc-800 pl-8">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                
                <a
  key={item.name}
  href={item.href}
  aria-current={active ? "page" : undefined}
  className={`relative flex items-center gap-2 text-[15px] font-semibold tracking-tight transition-colors whitespace-nowrap py-1 ${
    active
      ? "text-emerald-600 dark:text-[#00ff88]"
      : "text-zinc-600 dark:text-white hover:text-emerald-600 dark:hover:text-[#00ff88]"
  }`}
>
  {active && (
    <motion.span
      layoutId="nav-active-dot"
      className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-[#00ff88]"
      transition={{
        type: "spring",
        stiffness: 380,
        damping: 30,
      }}
    />
  )}

  {item.name}
</a>
              );
            })}
          </nav>
        </div>

        {/* RIGHT CAPSULE */}
        <div className={capsuleClasses("gap-2 px-3 py-2")}>
          {/* Contact Us — desktop only */}
          <a
            href="/contact-me"
            className={`hidden xl:flex px-4 text-[15px] font-bold transition-colors ${
              isActive("/contact-me")
                ? "text-emerald-600 dark:text-[#00ff88]"
                : "text-zinc-900 dark:text-white hover:text-emerald-600 dark:hover:text-[#00ff88]"
            }`}
          >
            CONTACT ME
          </a>

          {/* Hire Me — desktop only */}
          <a
            href="mailto:mr.aashishpathak.official@gmail.com"
            className="hidden xl:flex items-center gap-2 px-6 py-2.5 rounded-full text-[13px] font-bold transition-transform bg-[#00ff88] dark:bg-gradient-to-br dark:from-[#009e60] dark:to-[#00ff88] text-black dark:text-[#09090b] hover:scale-[1.03] active:scale-[0.97] shadow-[0_0_20px_-6px_rgba(0,255,136,0.6)]"
          >
            HIRE ME
            <ArrowUpRight size={14} strokeWidth={3} />
          </a>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            className="relative p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {darkMode ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="block"
                >
                  <Sun size={18} className="text-[#00ff88]" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="block"
                >
                  <Moon size={18} className="text-zinc-600" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="lg:hidden p-2 text-zinc-900 dark:text-white"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE NAV */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden mt-4 overflow-hidden bg-white dark:bg-[#09090b] rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl"
          >
            <nav className="flex flex-col p-6 gap-1">
              {navItems.map((item, i) => {
                const active = isActive(item.href);
                return (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-2.5 py-2.5 text-lg font-bold transition-colors ${
                      active
                        ? "text-emerald-600 dark:text-[#00ff88]"
                        : "text-zinc-900 dark:text-white hover:text-emerald-600 dark:hover:text-[#00ff88]"
                    }`}
                  >
                    {active && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-[#00ff88]" />
                    )}
                    {item.name}
                  </motion.a>
                );
              })}
              <div className="h-px bg-zinc-100 dark:bg-zinc-800 my-3" />
              <a
                href="/contact-us"
                onClick={() => setMenuOpen(false)}
                className="text-emerald-600 dark:text-[#00ff88] font-bold py-1"
              >
                CONTACT US
              </a>
              <a
                href="mailto:mr.aashishpathak.official@gmail.com"
                className="flex items-center justify-center gap-2 mt-3 px-6 py-3 rounded-full text-sm font-bold bg-[#00ff88] dark:bg-linear-to-br dark:from-[#009e60] dark:to-[#00ff88] text-black dark:text-[#09090b]"
              >
                HIRE ME
                <ArrowUpRight size={14} strokeWidth={3} />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
