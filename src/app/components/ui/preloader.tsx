"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import { useSite } from "./providers";

const NAME = "SYED ABDULLAH";
const WIPE = [0.76, 0, 0.24, 1] as const;

/** Intro screen: counts to 100, then two panels wipe upward to reveal the site. */
const Preloader = () => {
  const { setReady } = useSite();
  const [done, setDone] = useState(false);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.style.overflow = "hidden";

    const controls = animate(0, 100, {
      duration: reduce ? 0.2 : 1.9,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        if (countRef.current) countRef.current.textContent = String(Math.round(v)).padStart(3, "0");
        if (barRef.current) barRef.current.style.transform = `scaleX(${v / 100})`;
      },
      onComplete: () => {
        setDone(true);
        document.documentElement.style.overflow = "";
        // Let the wipe get going before the hero starts animating in
        setTimeout(() => setReady(true), reduce ? 0 : 350);
      },
    });

    return () => {
      controls.stop();
      document.documentElement.style.overflow = "";
    };
  }, [setReady]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div key="preloader" className="preloader no-print fixed inset-0 z-[5000]" exit={{ opacity: 1 }} transition={{ duration: 1.3 }}>
          {/* Orange panel trails the black one */}
          <motion.div
            className="absolute inset-0 bg-primary"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.95, delay: 0.14, ease: WIPE }}
          />
          <motion.div
            className="absolute inset-0 bg-bg flex flex-col justify-between p-6 sm:p-10"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.95, ease: WIPE }}
          >
            <div className="flex items-center justify-between text-xs sm:text-sm uppercase tracking-[0.3em] text-secondary">
              <span>Portfolio</span>
              <span>© {new Date().getFullYear()}</span>
            </div>

            <div className="overflow-hidden">
              <p className="flex flex-wrap text-[11vw] sm:text-[8vw] font-semibold leading-none tracking-tighter text-text" aria-label={NAME}>
                {NAME.split("").map((ch, i) => (
                  <motion.span
                    key={i}
                    aria-hidden
                    className={`inline-block ${i > 4 ? "text-primary" : ""}`}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </motion.span>
                ))}
              </p>
            </div>

            <div>
              <div className="flex items-end justify-between mb-4">
                <span className="text-xs sm:text-sm uppercase tracking-[0.3em] text-secondary">Loading experience</span>
                <span ref={countRef} className="text-5xl sm:text-7xl font-semibold tabular-nums text-text leading-none">
                  000
                </span>
              </div>
              <div className="h-px w-full bg-white/15">
                <div ref={barRef} className="h-full bg-primary origin-left" style={{ transform: "scaleX(0)" }} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
