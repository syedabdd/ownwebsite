"use client";

import { motion } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  duration?: number;
};

/** Fades + slides its children in the first time they scroll into view. */
export const Reveal = ({ children, className, delay = 0, y = 32, x = 0, duration = 0.9 }: RevealProps) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y, x }}
    whileInView={{ opacity: 1, y: 0, x: 0 }}
    viewport={{ once: true, margin: "0px 0px -80px 0px" }}
    transition={{ duration, delay, ease: EASE }}
  >
    {children}
  </motion.div>
);

type TextRevealProps = {
  text: string;
  className?: string;
  delay?: number;
  /** animate on mount instead of when scrolled into view */
  immediate?: boolean;
};

/** Each word rises out of a clipping mask, one after another. */
export const TextReveal = ({ text, className, delay = 0, immediate = false }: TextRevealProps) => {
  const words = text.split(" ");
  // The in-view trigger lives on the (unclipped) wrapper: the words themselves start
  // hidden behind their masks, where an IntersectionObserver would never see them.
  return (
    <motion.span
      className={`inline-block ${className ?? ""}`}
      aria-label={text}
      initial="hidden"
      {...(immediate
        ? { animate: "show" }
        : { whileInView: "show", viewport: { once: true, margin: "0px 0px -60px 0px" } })}
      transition={{ staggerChildren: 0.08, delayChildren: delay }}
    >
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] pr-[0.04em]"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "115%" },
              show: { y: 0, transition: { duration: 0.95, ease: EASE } },
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};
