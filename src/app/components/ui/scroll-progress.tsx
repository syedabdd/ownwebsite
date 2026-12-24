"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin bar at the very top that fills as the page is scrolled. */
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      className="no-print fixed top-0 left-0 right-0 h-[3px] bg-primary origin-left z-[1000]"
      style={{ scaleX }}
    />
  );
};

export default ScrollProgress;
