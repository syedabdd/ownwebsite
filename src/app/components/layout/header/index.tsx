"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Logo from "../logo";
import { EASE } from "../../ui/reveal";

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

const DownloadIcon = () => (
  <svg className="btn-icon-down btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 4v12m0 0l-5-5m5 5l5-5M5 20h14" />
  </svg>
);

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);

    // Highlight the section currently under the top third of the screen
    const line = window.innerHeight * 0.35;
    let current = "";
    for (const item of NAV) {
      const el = document.getElementById(item.id);
      if (el && el.getBoundingClientRect().top <= line) current = item.id;
    }
    setActive((prev) => (prev === current ? prev : current));
  });

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <motion.header
      className="navbar fixed top-0 left-0 z-[999] w-full px-3 sm:px-5 pointer-events-none"
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: EASE }}
    >
      <div
        className={`pointer-events-auto relative mx-auto flex items-center justify-between gap-4 rounded-full border transition-all duration-700 ease-expo ${
          scrolled
            ? "mt-3 max-w-4xl bg-white/75 backdrop-blur-xl border-black/5 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.18)] py-2 pl-2 pr-2"
            : "mt-5 max-w-[78rem] bg-white/0 border-transparent py-2 pl-2 pr-2"
        }`}
      >
        <Logo size={scrolled ? 44 : 56} />

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative px-4 py-2 text-[15px] font-medium rounded-full transition-colors duration-300 ${
                active === item.id ? "text-white" : "text-ink/70 hover:text-ink"
              }`}
            >
              {active === item.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadPDF}
            className={`btn btn-outline bg-white/60 transition-all duration-700 ease-expo ${
              scrolled ? "py-3 px-5 text-sm" : "py-3.5 px-5 sm:px-6 text-sm sm:text-base"
            }`}
          >
            <span className="hidden sm:inline">Download</span> Resume
            <DownloadIcon />
          </button>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden relative w-11 h-11 rounded-full bg-ink text-white flex items-center justify-center"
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
              className="md:hidden absolute top-full left-0 right-0 mt-2 rounded-3xl bg-white/95 backdrop-blur-xl border border-black/5 shadow-xl p-3 flex flex-col"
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
                    active === item.id ? "bg-softGray text-primary" : "text-ink"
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
