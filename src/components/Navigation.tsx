"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "#hero", label: "Universe" },
  { href: "#ide", label: "IDE" },
  { href: "#about", label: "About" },
  { href: "#achievements", label: "Achievements" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const ids = NAV_LINKS.map((l) => l.href.slice(1));
      let current = "#hero";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) current = `#${id}`;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={`flex w-full items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? "border border-white/10 bg-[#090a0c]/82 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              : "border border-white/5 bg-[#090a0c]/40 backdrop-blur-md"
          }`}
        >
          {/* Brand mark */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 font-display text-base font-extrabold tracking-[0.14em] text-[#f5f7f2] sm:text-lg"
          >
            <span className="flex h-2.5 w-2.5 rounded-full bg-[#B8FF3B] shadow-[0_0_16px_rgba(184,255,59,0.9)] transition-transform group-hover:scale-125" />
            {PROFILE.brand}
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition ${
                    isActive
                      ? "text-[#050506]"
                      : "text-[#b6bcb1] hover:text-[#f5f7f2]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#B8FF3B]"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-full border border-[#B8FF3B]/45 bg-[#B8FF3B]/10 px-4 py-1.5 text-xs font-semibold text-[#B8FF3B] transition hover:bg-[#B8FF3B] hover:text-[#050506] sm:inline-flex"
            >
              Connect
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-[#f5f7f2] transition hover:border-[#B8FF3B] hover:text-[#B8FF3B] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-4 mt-2 rounded-3xl border border-white/10 bg-[#0b0d10]/95 p-5 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    active === link.href
                      ? "bg-[#B8FF3B] text-[#050506]"
                      : "text-[#d5dbd0] hover:bg-white/5 hover:text-[#f5f7f2]"
                  }`}
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4 opacity-70" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
