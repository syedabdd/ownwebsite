"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { scrollToTarget } from "./providers";

export const OPEN_PALETTE_EVENT = "open-command-palette";
export const EMAIL = "abdullahsyed574@gmail.com";

type Command = { id: string; label: string; hint: string; group: string; run: () => void | Promise<void> };

/** Ctrl/⌘ + K quick menu: jump to a section, copy the email, open socials, print the resume. */
const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const commands: Command[] = useMemo(() => {
    const go = (hash: string) => () => scrollToTarget(hash);
    const link = (url: string) => () => {
      window.open(url, "_blank", "noopener,noreferrer");
    };
    return [
      { id: "top", label: "Home", hint: "Go to", group: "Navigate", run: go("#top") },
      { id: "about", label: "About", hint: "Go to", group: "Navigate", run: go("#about") },
      { id: "experience", label: "Experience", hint: "Go to", group: "Navigate", run: go("#experience") },
      { id: "skills", label: "Skills & Education", hint: "Go to", group: "Navigate", run: go("#education") },
      { id: "work", label: "Selected Works", hint: "Go to", group: "Navigate", run: go("#work") },
      { id: "contact", label: "Contact", hint: "Go to", group: "Navigate", run: go("#contact") },
      {
        id: "copy-email",
        label: "Copy email address",
        hint: "Action",
        group: "Actions",
        run: async () => {
          try {
            await navigator.clipboard.writeText(EMAIL);
            setToast("Email copied");
          } catch {
            setToast(EMAIL);
          }
          setTimeout(() => setToast(""), 2200);
        },
      },
      { id: "resume", label: "Download PDF resume", hint: "Action", group: "Actions", run: () => setTimeout(() => window.print(), 250) },
      { id: "github", label: "Open GitHub", hint: "Link", group: "Links", run: link("https://github.com/syedabdd") },
      { id: "linkedin", label: "Open LinkedIn", hint: "Link", group: "Links", run: link("https://www.linkedin.com/in/syed-abdullah-20228227b/") },
      { id: "whatsapp", label: "Chat on WhatsApp", hint: "Link", group: "Links", run: link("https://wa.me/919570026142") },
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.group}`.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        close();
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, [close]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 30);
  }, [open]);

  const runCommand = (cmd?: Command) => {
    if (!cmd) return;
    close();
    cmd.run();
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runCommand(filtered[active]);
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="no-print fixed inset-0 z-[3000] flex items-start justify-center px-4 pt-[14vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            data-lenis-prevent
          >
            <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={close} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command menu"
              className="spin-border relative w-full max-w-xl rounded-3xl bg-surface shadow-[0_40px_120px_-20px_rgba(254,67,0,0.45)]"
              initial={{ opacity: 0, y: -24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-3 px-5 border-b border-line">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-secondary shrink-0" aria-hidden>
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" />
                </svg>
                <input
                  ref={inputRef}
                  id="command-search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onInputKey}
                  placeholder="Type a command or search…"
                  aria-label="Search commands"
                  className="w-full bg-transparent py-5 text-lg text-text placeholder:text-secondary/70 focus:outline-none"
                />
                <kbd className="text-[11px] text-secondary border border-line rounded-md px-1.5 py-0.5">ESC</kbd>
              </div>

              <ul className="max-h-[46vh] overflow-y-auto p-2" role="listbox">
                {filtered.length === 0 && <li className="px-4 py-6 text-center text-secondary">No results. Try &quot;work&quot; or &quot;email&quot;.</li>}
                {filtered.map((cmd, i) => (
                  <li key={cmd.id} role="option" aria-selected={i === active}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(i)}
                      onClick={() => runCommand(cmd)}
                      className={`relative w-full flex items-center justify-between gap-4 rounded-2xl px-4 py-3 text-left transition-colors duration-200 ${
                        i === active ? "text-white" : "text-text/80"
                      }`}
                    >
                      {i === active && (
                        <motion.span
                          layoutId="cmd-active"
                          className="absolute inset-0 rounded-2xl bg-primary/90"
                          transition={{ type: "spring", stiffness: 500, damping: 38 }}
                        />
                      )}
                      <span className="relative z-10 font-medium">{cmd.label}</span>
                      <span className={`relative z-10 text-xs uppercase tracking-widest ${i === active ? "text-white/80" : "text-secondary"}`}>
                        {cmd.hint}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-4 px-5 py-3 border-t border-line text-[11px] text-secondary">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span className="ml-auto">Ctrl / ⌘ + K</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="no-print fixed bottom-8 left-1/2 z-[3100] rounded-full bg-white text-ink px-5 py-3 text-sm font-medium shadow-2xl"
            initial={{ opacity: 0, y: 30, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            role="status"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CommandPalette;
