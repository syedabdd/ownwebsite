"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

type SiteState = { ready: boolean; setReady: (v: boolean) => void };

const SiteContext = createContext<SiteState>({ ready: true, setReady: () => {} });

/** `ready` flips to true when the intro preloader has finished. */
export const useSite = () => useContext(SiteContext);

let lenisInstance: Lenis | null = null;

/** Smooth-scroll to a section id (or the top) from anywhere, e.g. the command palette. */
export const scrollToTarget = (hash: string) => {
  const target = hash === "#top" || hash === "#" ? null : (document.querySelector(hash) as HTMLElement | null);
  if (lenisInstance) {
    if (target) lenisInstance.scrollTo(target, { offset: -70 });
    else lenisInstance.scrollTo(0);
    return;
  }
  if (target) target.scrollIntoView();
  else window.scrollTo(0, 0);
};

/**
 * Global client providers:
 *  - Lenis gives the whole page inertia-based smooth scrolling (started once the intro is done)
 *  - in-page anchor links (#about, #work…) glide instead of jumping
 *  - MotionConfig makes every framer-motion animation respect "reduce motion"
 */
const Providers = ({ children }: { children: React.ReactNode }) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ready) return;

    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href") || "";
      if (hash !== "#" && hash !== "#top" && !document.querySelector(hash)) return;
      e.preventDefault();
      scrollToTarget(hash);
    };
    document.addEventListener("click", onClick);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    if (!reduceMotion) {
      const lenis = new Lenis({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisInstance = lenis;
      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("click", onClick);
      lenisInstance?.destroy();
      lenisInstance = null;
    };
  }, [ready]);

  return (
    <SiteContext.Provider value={{ ready, setReady }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SiteContext.Provider>
  );
};

export default Providers;
