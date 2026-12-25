"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Logo from "../logo";
import { EASE } from "../../ui/reveal";
import { useSite } from "../../ui/providers";
import { OPEN_PALETTE_EVENT } from "../../ui/command-palette";

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

const Header = () => {
  const { ready } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 40);
    // Slide away while scrolling down, come back on the way up
    setHidden(latest > 500 && latest > previous && !menuOpen);

    const line = window.innerHeight * 0.35;
    let current = "";
    for (const item of NAV) {
      const el = document.getElementById(item.id);
      if (el && el.getBoundingClientRect().top <= line) current = item.id;
    }
    setActive((prev) => (prev === current ? prev : current));
  });

  const openPalette = () => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));

  return (
    <motion.header
      className="navbar fixed top-0 left-0 z-[999] w-full px-3 sm:px-5 pointer-events-none"
      initial={{ y: -110, opacity: 0 }}
      animate={ready ? { y: hidden ? -110 : 0, opacity: hidden ? 0 : 1 } : { y: -110, opacity: 0 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <div
        className={`pointer-events-auto relative mx-auto flex items-center justify-between gap-4 rounded-full border p-2 transition-all duration-700 ease-expo ${
          scrolled
            ? "mt-3 max-w-4xl bg-surface/70 backdrop-blur-xl border-white/10 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]"
            : "mt-5 max-w-[78rem] bg-transparent border-transparent"
        }`}
      >
        <Logo size={scrolled ? 44 : 52} />

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative px-4 py-2 text-[15px] font-medium rounded-full transition-colors duration-300 ${
                active === item.id ? "text-white" : "text-text/60 hover:text-text"
              }`}
            >
              {active === item.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={openPalette}
            aria-label="Open command menu"
            className="hidden sm:flex items-center gap-2 h-11 rounded-full border border-white/15 bg-white/5 pl-4 pr-2 text-sm text-secondary transition-colors duration-300 hover:text-text hover:border-primary"
          >
            Menu
            <kbd className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-text">Ctrl K</kbd>
          </button>
          <button onClick={() => window.print()} className="btn btn-primary h-11 px-5 text-sm">
            Resume
            <svg className="btn-icon btn-icon-down" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 4v12m0 0l-5-5m5 5l5-5M5 20h14" />
            </svg>
          </button>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden relative w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <motion.span
              className="absolute w-4.5 h-0.5 bg-white rounded-full"
              animate={menuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
              transition={{ duration: 0.4, ease: EASE }}
            />
            <motion.span
              className="absolute w-4.5 h-0.5 bg-white rounded-full"
              animate={menuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
              transition={{ duration: 0.4, ease: EASE }}
            />
          </button>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              className="md:hidden absolute top-full left-0 right-0 mt-2 rounded-3xl bg-surface/95 backdrop-blur-xl border border-white/10 shadow-2xl p-3 flex flex-col"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              {NAV.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-3 rounded-2xl text-lg font-medium ${
                    active === item.id ? "bg-primary text-white" : "text-text"
                  }`}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.04 * i, ease: EASE }}
                >
                  {item.label}
                </motion.a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;
