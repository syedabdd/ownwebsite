"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";

/** Top progress bar plus a ring button (bottom right) that shows % scrolled and returns to the top. */
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  const dash = useTransform(smooth, (v) => 1 - v);
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setPercent(Math.round(v * 100));
    setVisible(v > 0.04);
  });

  return (
    <>
      <motion.div
        className="no-print fixed top-0 left-0 right-0 h-[3px] bg-primary origin-left z-[1000]"
        style={{ scaleX: smooth }}
      />
      <motion.a
        href="#top"
        aria-label="Back to top"
        className="no-print fixed bottom-5 right-5 md:bottom-8 md:right-8 z-[900] w-14 h-14 rounded-full bg-surface/80 backdrop-blur-md flex items-center justify-center text-xs font-medium text-text tabular-nums group"
        initial={false}
        animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.6, pointerEvents: visible ? "auto" : "none" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56" aria-hidden>
          <circle cx="28" cy="28" r="26" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
          <motion.circle
            cx="28"
            cy="28"
            r="26"
            fill="none"
            stroke="#FE4300"
            strokeWidth="2"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={1}
            style={{ strokeDashoffset: dash }}
          />
        </svg>
        <span className="transition-opacity duration-300 group-hover:opacity-0">{percent}%</span>
        <svg className="absolute opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 19V5m0 0l-6 6m6-6l6 6" />
        </svg>
      </motion.a>
    </>
  );
};

export default ScrollProgress;
